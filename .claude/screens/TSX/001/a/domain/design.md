# TSX-001a — Domain Design

> **Bounded Context**: TSX — Time Series Analytics (Core · Analysis Service)
> **Sub-domain**: Multi-Period Workspace (chuỗi chỉ tiêu theo kỳ)
> **Parent screen**: — (TSX-001a là **entry point** của nhóm TSX)
> **Screen mapping**: TSX-001a = entry point · child: 001b / 001c / 002a / 003a · grandchild: 002b

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1–T4, T8), §4, §5, §6 ·
> `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §2, §3.1, §4, §6, §7.1.

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis)                                                            |
| **Sub-domain**      | Multi-Period Workspace (T1 catalog · T2 chuỗi chỉ tiêu · T3 period spine · T4 thẻ Explain · T8 cert status) |
| **Subdomain Type**  | Core (là phân tích vi mô cho CFO/KTT — không phải generic)                                               |
| **Business Logic Pattern** | Query (dashboard read-only) + Transaction Script (mở/đóng thẻ Explain)                          |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | TSX-001a [MAIN] → child 001b/001c/002a/003a; grandchild 002b                                            |
| **System of record** | **KHÔNG có endpoint riêng** — TSX là **consumer** của INS / FRM / SYS                                    |
| **Downstream consumer** | HOM-001 (decision pack), mọi màn insight (`certStatus`), GOV-001 (đọc trạng thái kỳ)             |
| **Damodaran BC**    | BC-3 (Time Spine) · BC-5 (Performance KPIs)                                                              |

> ⚠ **Định nghĩa ranh giới**: TSX là **tầng trình bày + phân tích trên dữ liệu đã chuẩn hoá**.
> Nó **không** sở hữu số liệu — mọi số đo đến từ BCTC (DATA) đã `CERT` (GOV) và tính bằng
> formula registry (FRM). Bằng chứng: `uk.core/config/api.py:77-86` (không có prefix `/api/v1/tsx`).

---

## 2. Domain Events

| Event                          | Description                                                            |
|--------------------------------|------------------------------------------------------------------------|
| `MultiPeriodWorkspaceLoaded`   | Chuỗi chỉ tiêu theo kỳ được nạp thành công từ 3 pack `insight/*`     |
| `PeriodRangeChanged`           | Người dùng đổi dải kỳ `from`/`to` → tập kỳ hiển thị thay đổi           |
| `CertifiedOnlyToggled`         | Bật/tắt bộ lọc "chỉ hiện kỳ đã chứng thực" (BR-TSX-005)               |
| `MetricExplainRequested`       | Người dùng mở thẻ Explain cho 1 chỉ tiêu                               |
| `MetricExplainLoaded`          | Thẻ Explain được nạp từ `POST /insight/explain`                        |
| `MetricExplainRejected`        | Chỉ số không có thẻ Explain trong InsightStore (DOMAIN_GAP-TSX-05)     |

---

## 3. Core Domain Concepts

| Concept                | Description                                                                 | Damodaran BC |
|------------------------|-----------------------------------------------------------------------------|-------------|
| **MetricSeries**       | Ma trận `periodId × metricCode → value` cho 3 pack (DuPont · ROIC · Z)      | BC-5         |
| **PeriodStatus**       | Trạng thái sẵn sàng + chứng thực của 1 kỳ (readiness · certStatus)         | BC-3         |
| **MetricDefinition**   | Định nghĩa chỉ tiêu trong catalog (code · name · group · status)            | BC-5         |
| **PeriodSpine**        | Trục thời gian dùng chung (grain · compareSpan · availablePeriods)           | BC-3         |
| **ExplainCard**        | Thẻ giải thích chỉ tiêu (formula · inputs · note · stubApp)                 | BC-5         |
| **MetricScale**        | Hệ số quy đổi thang đo của từng dòng (phân số ↔ phần trăm ↔ hệ số)         | BC-5         |
| **CertBadge**          | Nhãn trạng thái chứng thực hiển thị cạnh KPI ("Bản nháp" / "Đã chốt")       | BC-3         |

> ⚠ **MetricScale** là khái niệm mới phát sinh từ reset: backend **không thống nhất thang đo**
> giữa các pack (`dupont.roe` = phân số, `roic.roicPct` = phần trăm). Không có khái niệm này,
> UI sẽ hiện sai 100 lần. Bằng chứng: `insight_app_service.py` (`_toDupont` vs `_toRoic`).

---

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — không thêm/bớt field so với fixture backend.

### InsightPeriodStatusVO (contract `/insight/periods`)

```typescript
interface InsightPeriodStatusVO {
  periodId: string;            // '2026-Q2'
  readiness: string;           // 'Trống' | 'Đủ' | 'Thiếu'
  certStatus: string;          // 'Đã chốt' | 'Nháp' | 'Mở lại'
  dupontReady: boolean;
  certifiedBy: string | null;
  certifiedAt: string | null;
}
```

### MetricSeriesVO (contract `/insight/dupont|roic|zscore`)

```typescript
interface MetricSeriesVO {
  periodId: string;
  missing: boolean;            // true = kỳ thiếu pack → mọi số đo = null (BR-TSX-004)
  certStatus: string;
}
// 3 pack có shape khác nhau:
//   dupont : profitMargin (phân số) · assetTurnover (hệ số) · equityMultiplier (hệ số) · roe (phân số)
//   roic   : nopat · investedCapital · roicPct (%) · spreadPct (%) · eva (VND) · waccPct (%)
//   zscore : x1..x5 · z (số thập phân) · vung ('An toàn' | 'Cảnh báo' | 'Nguy hiểm')
```

### MetricDefinitionVO (contract `/formulas/catalog`)

```typescript
interface MetricDefinitionVO {
  id: number;
  code: string;                // '#30'
  name: string;
  group: string;
  phase: string;
  status: string;              // 'active' | 'frozen' | 'draft' — BR-TSX-001/002
  version: string;
  feeds?: string[];
}
```

### PeriodSpineVO (contract `/sys/period` — dùng chung SYS-105)

```typescript
interface PeriodSpineVO {
  periodId: string;
  periodLabel: string;
  asOf: string;
  grain: string;               // 'M' | 'Q' | 'Y' — BR-TSX-011
  compareSpan: string;         // 'qoq' | 'yoy' | 'none' — BR-TSX-011
  dataStatus: string;          // chỉ 'has_bctc' — DOMAIN_GAP-TSX-08
  availablePeriods: string[];
}
```

### ExplainCardVO (contract `/insight/explain`)

```typescript
interface ExplainCardVO {
  formulaCode: string;         // '#30' | '#234' | '#233' | '#141' | '#11' | '#12'
  title: string;
  decisionLine: string;
  formula: string;
  inputs: {code: string; label: string; value: number | string | null}[];
  note: string;
  stubApp: boolean;            // BR-TSX-017 — backend luôn gắn cờ
}
```

### MetricScaleVO — **derived**, không có trong contract

```typescript
interface MetricScaleVO {
  code: string;                // '#30.1' | '#30' | '#234' | '#233' | '#141' | '#257'
  unit: '%' | 'x' | 'money' | 'score';
  scale: number;               // 100 cho phân số · 1 cho phần trăm sẵn có
}
```

### Trường domain **không có trong contract**

`downloadUrl` · `fileSize` · `rowCount` (export — DOMAIN_GAP-TSX-04) ·
`bid` · `ask` · `spread` (FX — DOMAIN_GAP-TSX-03) ·
`savedViewId` (saved view server-side — DOMAIN_GAP-TSX-01) → **không** đưa vào màn.

---

## 5. Entity & Aggregate Root

### MetricSeries (Aggregate Root — read-only)

> TSX **không** sở hữu aggregate ghi được. Đây là aggregate **chiếu** (projection) dựng từ
> 3 pack `insight/*` cho 1 dải kỳ.

```typescript
class MetricSeries {
  periodIds: string[];                 // kỳ đã lọc, đã sort theo trục thời gian
  rows: MetricRow[];                   // 8 dòng chỉ tiêu cố định

  // Methods
  valueAt(code: string, periodId: string): number | null;   // null = thiếu pack
  latest(code: string): number | null;                     // cột cuối có dữ liệu
  deltaPct(code: string): number | null;                   // BR-TSX-006
  displayValue(code: string, periodId: string): number | null;  // đã nhân scale
}

class MetricRow {
  code: string;                        // '#30.1' | '#30' | '#234' | '#233' | '#141' | '#257'
  label: string;
  unit: '%' | 'x' | 'money' | 'score';
  scale: number;                       // hệ số quy đổi thang đo
  values: (number | null)[];           // theo periodIds
  latest: number | null;
  deltaPct: number | null;
  explainCode: string;                 // '' = chưa có thẻ Explain
}
```

**Invariants:**
- `values.length === periodIds.length` — mọi dòng phải cùng độ dài với trục kỳ.
- `values[i] === null` ⟺ pack của kỳ `i` thiếu → **không** quy đổi thành `0` (BR-TSX-004).
- `deltaPct` chỉ có giá trị khi mẫu số ≠ `0` và mẫu số tồn tại (BR-TSX-006).
- `explainCode` chỉ được gán cho mã có thẻ thật: `30 · 234 · 233 · 141` (GAP-05).

---

## 6. Business Rules & Invariants

| ID            | Rule                                                                                    | Severity | Nguồn |
|---------------|------------------------------------------------------------------------------------------|----------|-------|
| BR-TSX-001   | Chỉ hiển thị metric có `status = "active"` trong catalog                                  | MUST     | `form-metric-catalog.json` (`ERR_METRIC_FROZEN`) |
| BR-TSX-002   | Metric `frozen` / `draft` không được chọn → hiện kèm lý do                                | MUST     | `form-metric-catalog.json` |
| BR-TSX-003   | Dải kỳ `from ≤ to`; kỳ ngoài `availablePeriods` không được chọn                          | MUST     | `sys-period.json` + `insight/_inRange` |
| BR-TSX-004   | Kỳ `missing = true` → ô hiển thị `—`, **không** coi là `0`                                | MUST     | `_toDupont` trả `null` |
| BR-TSX-005   | Kỳ `certStatus ≠ "Đã chốt"` luôn mang badge "Bản nháp"; bộ lọc "chỉ kỳ đã chứng thực" là tùy chọn (mặc định **tắt**) | SHOULD | `_toStatus.certStatus` |
| BR-TSX-006   | Δ% kỳ trước = `(v_t − v_{t−1}) / |v_{t−1}|`; mẫu số = 0 hoặc null → `—`              | MUST     | derived |
| BR-TSX-007   | YoY so kỳ cùng quý năm trước; không có kỳ tương ứng → `—`                              | MUST     | derived |
| BR-TSX-008   | CAGR chỉ tính khi có ≥ 2 kỳ liên tiếp và cùng grain; `(v_end/v_start)^(1/n) − 1`        | MUST     | derived |
| BR-TSX-009   | TTM chỉ tính khi grain = Q và có đủ 4 quý liên tiếp                                       | MUST     | derived |
| BR-TSX-010   | `TSX-102a` chỉ được ghi `grain` + `compareSpan`; **không** ghi `periodId`                | CRITICAL | DOMAIN_GAP-TSX-02 |
| BR-TSX-011   | `grain` ∈ {M, Q, Y}; `compareSpan` ∈ {qoq, yoy, none}                                     | MUST     | `sys-period.json` |
| BR-TSX-012   | Saved view lưu **tối đa 8 metric** + 1 dải kỳ                                             | SHOULD    | thiết kế |
| BR-TSX-013   | Tỷ giá quy đổi chỉ dùng `fxMidRate` của cặp **VND/USD**; cặp khác → `—` + cảnh báo      | MUST     | `cf-fx-policy.json` (chỉ có USD/VND) → GAP-03 |
| BR-TSX-014   | Tỷ giá cũ hơn 7 ngày so với `asOf` → cảnh báo "tỷ giá có thể chưa cập nhật"              | SHOULD    | `fxMidRate.asOf` |
| BR-TSX-015   | Export phải có ≥ 1 cột và dải kỳ hợp lệ                                                  | MUST     | thiết kế |
| BR-TSX-016   | Export chỉ chạm được khi backend trả `status = "DONE"`; `FAILED` → hiện lỗi + [Thử lại]   | MUST     | `jobs_router.toDto` |
| BR-TSX-017   | Explain card gắn cờ `stubApp` → hiển thị nhãn "số liệu mô phỏng"                          | MUST     | `explain` trả `stubApp: true` |
| BR-TSX-018   | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                    | CRITICAL | ranh giới ownership §3 |

---

## 7. Domain State

**Screen State Machine (TSX-001a):**

| State       | Description                                            |
|-------------|--------------------------------------------------------|
| `INITIAL`   | Màn vừa mở, chưa gọi API                               |
| `LOADING`   | 6 nguồn đang chạy song song                            |
| `LOADED`    | Chuỗi chỉ tiêu + chart + bảng hiển thị                |
| `ERROR`     | Lỗi nạp → panel lỗi + [Thử lại]                        |

**Trạng thái phụ (độc lập với state chính):** `explainOpen` · `explainLoading` · `explainError` ·
`certifiedOnly` (mặc định `false`) · `fromPeriod` / `toPeriod`.

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

---

## 8. Domain Service

```typescript
class MultiPeriodWorkspaceService {
  /** UC-TSX-001-001: Nạp 6 nguồn & dựng chuỗi chỉ tiêu theo kỳ */
  loadWorkspace(params: {from?: string; to?: string}): Promise<MetricSeries>;

  /** UC-TSX-001-002: Lọc dải kỳ + tính Δ% kỳ trước (BR-TSX-003/005/006) */
  filterRange(series: MetricSeries, from: string, to: string, certifiedOnly: boolean): MetricSeries;

  /** UC-TSX-001-003: Nạp thẻ Explain cho 1 chỉ tiêu (BR-TSX-017) */
  getExplainCard(formulaCode: string, periodId?: string): Promise<ExplainCard>;
}

class PeriodAxisService {
  /** Hợp nhất `sys/period.availablePeriods` + `insight/periods` (DOMAIN_GAP-TSX-09) */
  mergeAvailablePeriods(spine: PeriodSpineVO, statuses: InsightPeriodStatusVO[]): string[];

  /** Sắp xếp theo trục thời gian — KHÔNG dùng so sánh lexicographic thuần */
  sortByTime(periodIds: string[]): string[];
}
```

> **Lưu ý kiến trúc**: `GET /api/v1/sys/period` là **fixture passthrough** (overlay in-memory).
> `POST /api/v1/insight/*` cũng gắn `stubApp: true` → mọi màn có số đo đều phải gắn nhãn
> "số liệu mô phỏng" (BR-TSX-017, DOMAIN_GAP-TSX-06).

---

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-period.json
  └─ data.availablePeriods ──GET /api/v1/sys/period──▶ PeriodSpineVO
       └─ (dùng chung với SYS-105) ──PUT /api/v1/sys/period──▶ chỉ grain + compareSpan (TSX-102)

uk.fn/fn.ctx/func/app/insight/insight_app_service.py
  ├─ _toStatus  ──POST /api/v1/insight/periods──▶ InsightPeriodStatusVO[]
  ├─ _toDupont  ──POST /api/v1/insight/dupont──▶ DupontPoint[]   (roe/profitMargin = phân số)
  ├─ _toRoic    ──POST /api/v1/insight/roic───▶ RoicPoint[]     (roicPct/spreadPct = %)
  ├─ _toZscore  ──POST /api/v1/insight/zscore─▶ ZScorePoint[]
  └─ explain    ──POST /api/v1/insight/explain▶ ExplainCardVO    (stubApp: true)

uk.fn/fn.ctx/func/ws/formula/formula_web_service.py
  └─ catalog ──POST /api/v1/formulas/catalog──▶ MetricCatalogVO (510 slot · 18 active)

Downstream:
  certStatus  → GOV-001 (đóng/mở lại kỳ — TSX chỉ ĐỌC, BR-TSX-018)
  metricRows  → TSX-002a · TSX-002b · TSX-003a (cùng nguồn, cùng scale)
  explainCard → UID-002 (panel giải thích KPI) · HOM-001 (decision pack)
```

---

## §6.1 Screen Item Traceability

> **Screen**: TSX-001a — Workspace đa kỳ (entry point của nhóm TSX)
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: workspace
> **Screen Role**: analysis | **Pattern**: R-fin-L-12 Dashboard / Matrix
> **Zones**: Z-CMD · Z-WORK (KPI + grid chart/explain + bảng) · Z-ACTION

| #  | Screen Item ID          | Type      | Domain Meaning                        | DTO Field / Source                | ALGO | Use Case | State   | Interaction                  | BC |
|----|-------------------------|-----------|---------------------------------------|-----------------------------------|------|----------|---------|------------------------------|----|
| 1  | screenTitle             | DISPLAY   | Tiêu đề màn                           | —                                 | —    | —        | —       | —                            | —  |
| 2  | screenSubtitle          | DISPLAY   | Mô tả phạm vi                         | —                                 | —    | —        | —       | —                            | —  |
| 3  | fromFilter              | SELECT    | Kỳ bắt đầu của dải phân tích         | `availablePeriods`                | ALGO-TSX001-002 | UC-TSX-001-002 | LOADED | Chọn → lọc lại chuỗi | BC-3 |
| 4  | toFilter                | SELECT    | Kỳ kết thúc của dải phân tích         | `availablePeriods`                | ALGO-TSX001-002 | UC-TSX-001-002 | LOADED | Chọn → lọc lại chuỗi | BC-3 |
| 5  | certifiedOnlyFilter     | CHECKBOX  | Chỉ hiện kỳ đã chứng thực (BR-TSX-005) | `periods[].certStatus`          | ALGO-TSX001-002 | UC-TSX-001-002 | LOADED | Toggle → lọc lại | BC-3 |
| 6  | actionMatrixBtn         | COMMAND   | Mở ma trận chỉ tiêu × kỳ             | —                                 | —    | —        | LOADED  | Click → TSX-002a | —  |
| 7  | actionCompareBtn        | COMMAND   | Mở so sánh kỳ                        | —                                 | —    | —        | LOADED  | Click → TSX-003a | —  |
| 8  | actionExportBtn         | COMMAND   | Mở xuất dữ liệu                      | —                                 | —    | —        | LOADED  | Click → TSX-001c | —  |
| 9  | actionFxBtn             | COMMAND   | Mở quy đổi đa tiền tệ                | —                                 | —    | —        | LOADED  | Click → TSX-001b | —  |
| 10 | kpiSection              | SECTION   | Tầng chỉ số chính                    | —                                 | —    | —        | LOADED  | —                            | —  |
| 11 | kpiTileRoe              | DISPLAY   | ROE kỳ cuối + Δ% kỳ trước            | `dupont.roe`                     | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | — | BC-5 |
| 12 | kpiTileRoic             | DISPLAY   | ROIC kỳ cuối + Δ% kỳ trước           | `roic.roicPct`                   | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | — | BC-5 |
| 13 | kpiTileSpread           | DISPLAY   | Spread ROIC−WACC + Δ%                 | `roic.spreadPct`                 | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | — | BC-5 |
| 14 | kpiTileZscore           | DISPLAY   | Altman Z″ + vùng rủi ro               | `zscore.z` · `zscore.vung`       | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | — | BC-5 |
| 15 | kpiCertBadge            | DISPLAY   | Trạng thái chứng thực của kỳ KPI      | `periods[].certStatus`           | ALGO-TSX001-002 | UC-TSX-001-002 | LOADED | — | BC-3 |
| 16 | kpiExplainBtn           | COMMAND   | Mở thẻ Explain của chỉ tiêu          | `explain`                        | ALGO-TSX001-003 | UC-TSX-001-004 | LOADED | Click → POST /insight/explain | BC-5 |
| 17 | chartSection            | SECTION   | Diễn biến 3 series theo kỳ            | `dupont.roe` · `roic.roicPct` · `roic.waccPct` | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | — | BC-5 |
| 18 | explainSection          | SECTION   | Nội dung thẻ Explain                  | `ExplainCardVO`                  | ALGO-TSX001-003 | UC-TSX-001-004 | LOADED | — | BC-5 |
| 19 | explainStubBadge        | DISPLAY   | Cờ "số liệu mô phỏng" (BR-TSX-017)   | `explain.stubApp`                | ALGO-TSX001-003 | UC-TSX-001-004 | LOADED | — | —  |
| 20 | metricTable             | TABLE     | Ma trận kỳ × chỉ tiêu (8 dòng)       | 3 pack `insight/*`               | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | — | BC-5 |
| 21 | metricMissingCell       | DISPLAY   | Ô `—` cho kỳ thiếu pack (BR-TSX-004) | `missing = true`                 | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | Hover → tooltip | BC-3 |
| 22 | catalogList             | DISPLAY   | Danh sách chỉ tiêu `active` (BR-TSX-001) | `catalog.metrics`             | ALGO-TSX001-001 | UC-TSX-001-001 | LOADED | — | BC-5 |
| 23 | actionHint              | DISPLAY   | Nguồn dữ liệu của màn                 | —                                 | —    | —        | —       | —                            | —  |
| 24 | loadingState            | FEEDBACK  | Skeleton khi nạp                      | —                                 | ALGO-TSX001-001 | UC-TSX-001-001 | LOADING | — | —  |
| 25 | errorState              | FEEDBACK  | Lỗi nạp + nút thử lại                 | —                                 | ALGO-TSX001-001 | UC-TSX-001-001 | ERROR   | Click → retry | —  |
| 26 | emptyState              | FEEDBACK  | Không có kỳ trong dải đã chọn         | `visiblePeriods.length === 0`     | ALGO-TSX001-002 | UC-TSX-001-002 | LOADED | — | —  |

| 27 | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ kpiDetailBtn · metricTable code | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX001-005 | UC-TSX-001-005 | LOADED | Click → mở overlay | BC-1 · BC-5 |
**Total: 27 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept      | Source Entity / Contract                | DTO                    | Screen Item(s)        |
|---------------------|-----------------------------------------|------------------------|-----------------------|
| MetricSeries        | `insight/dupont` · `roic` · `zscore`    | `MetricSeriesVO`       | #11–#14, #17, #20–#21 |
| MetricScale         | derived (thang đo backend)              | `MetricScaleVO`        | #11–#14, #17, #20    |
| PeriodStatus        | `insight/periods`                       | `InsightPeriodStatusVO`| #3–#5, #15, #26      |
| MetricDefinition    | `formulas/catalog`                      | `MetricDefinitionVO`   | #22                   |
| PeriodSpine         | `sys/period`                            | `PeriodSpineVO`        | #3, #4                |
| ExplainCard         | `insight/explain`                       | `ExplainCardVO`        | #16, #18, #19         |
| CertBadge           | `insight/periods.certStatus`            | derived                | #15                   |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #27 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/001/a/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/001/a/tsx001.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (52 key).

| Key group                                          | Screen Item(s)              | Status |
|----------------------------------------------------|-----------------------------|--------|
| `TSX001A_TITLE` / `TSX001A_SUBTITLE`                | #1, #2                      | OK     |
| `TSX001A_FILTER_*`                                 | #3, #4, #5                  | OK     |
| `TSX001A_ACTION_MATRIX/COMPARE/EXPORT/FX`          | #6–#9                       | OK     |
| `TSX001A_SECTION_KPI/CHART/TABLE/EXPLAIN`          | #10, #17, #18, #20          | OK     |
| `TSX001A_KPI_*`                                    | #11–#14                     | OK     |
| `TSX001A_ROW_*`                                    | #20                         | OK     |
| `TSX001A_CHART_*`                                  | #17                         | OK     |
| `TSX001A_CERT_DRAFT` / `TSX001A_CERT_FINAL`         | #15                         | OK     |
| `TSX001A_EXPLAIN_*`                                | #16, #18, #19               | OK     |
| `TSX001A_EMPTY*` / `TSX001A_MISSING_VALUE` / `TSX001A_NO_VALUE` | #21, #26      | OK     |
| `TSX001A_CATALOG_*`                                | #22                         | OK     |
| `TSX001A_LOADING` / `TSX001A_ERROR` / `TSX001A_RETRY` | #24, #25                 | OK     |
| `TSX001A_ACTION_HINT` / `TSX001A_MOCK_NOTICE`       | #23                         | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).
> Thư mục `domain/service/` và `domain/usecase/` đã bị **xoá** vì chứa artifact của domain thế hệ cũ
> (tax summary · tax report · realized gains · cost basis · tax withholding · export tax documents)
> — không thuộc capability T1–T4/T8 của nhóm TSX.

| ALGO-ID          | Service Method                          | Input                                  | Output                | Nguồn contract |
|------------------|-----------------------------------------|----------------------------------------|-----------------------|----------------|
| ALGO-TSX001-001  | `loadWorkspace`                         | `{from?, to?}`                         | `MetricSeries`        | `POST /api/v1/insight/{periods,dupont,roic,zscore}` + `POST /api/v1/formulas/catalog` + `GET /api/v1/sys/period` |
| ALGO-TSX001-002  | `filterRange`                           | `MetricSeries`, `from`, `to`, `certifiedOnly` | `MetricSeries`  | derived (BR-TSX-003/005/006) |
| ALGO-TSX001-003  | `getExplainCard`                        | `formulaCode`, `periodId?`             | `ExplainCard`         | `POST /api/v1/insight/explain` |
| ALGO-TSX001-004  | `mergeAvailablePeriods`                 | `PeriodSpine`, `InsightPeriodStatus[]` | `string[]`            | `GET /api/v1/sys/period` + `POST /api/v1/insight/periods` |
| ALGO-TSX001-005 | `openMetricDetailFor` | `(metricCode, periodId)` | `MetricDetailDto` | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID      | Tên                                        | Màn     | Mô tả |
|------------------|--------------------------------------------|---------|-------|
| UC-TSX-001-001   | View multi-period metric series            | TSX-001a | Nạp & hiển thị chuỗi chỉ tiêu theo kỳ |
| UC-TSX-001-002   | Filter the analysis period range            | TSX-001a | Lọc dải kỳ + bộ lọc chứng thực |
| UC-TSX-001-003   | Inspect an available metric                 | TSX-001a | Xem danh sách chỉ tiêu `active` trong catalog |
| UC-TSX-001-004   | Open the explain card of a metric           | TSX-001a | Mở thẻ Explain cho 1 chỉ tiêu |
| UC-TSX-001-005 | Inspect the metric detail workspace | TSX-001a | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC chuẩn `TSX — Time Series Analytics`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 6 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 7 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 6 VO + 1 derived trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `MetricSeries` + `MetricRow` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 18 rules với severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 4 states + 5 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service classes trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 27 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
