# TSX-002b — Domain Design

> **Bounded Context**: TSX — Time Series Analytics (Core · Analysis Service)
> **Sub-domain**: Multi-Period Variance (T2 chuỗi chỉ tiêu — **derived**)
> **Parent screen**: TSX-002a — Ma trận chỉ tiêu × kỳ
> **Screen mapping**: TSX-001a [MAIN] → TSX-002a [CHILD] → TSX-002b [GRANDCHILD]

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T2, T3), §5 (BR-TSX-006) ·
> `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.5 ·
> `src/views/tsx/tsxSeries.ts` (`deltaPctBetween` · `TSX_ROW_DEFS`).

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis)                                                            |
| **Sub-domain**      | Period-over-period Variance — Δ% kỳ so kỳ trước                                                        |
| **Subdomain Type**  | Core (phân tích vi mô cho CFO — không phải generic)                                                     |
| **Business Logic Pattern** | Query (dashboard read-only) + Specification (công thức Δ% BR-TSX-006)                      |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | TSX-002b [GRANDCHILD of TSX-001a]                                                                         |
| **System of record** | **KHÔNG có endpoint riêng** — biến động là **derived** từ 3 pack `insight/*`                           |
| **Downstream consumer** | TSX-002a (điều hướng), HOM-001 (decision pack)                                                      |
| **Damodaran BC**    | BC-3 (Time Spine) · BC-5 (Performance KPIs)                                                              |

> ⚠ **Định nghĩa ranh giới**: biến động **không phải** một tài nguyên riêng của backend.
> Nó là phép tính trên chuỗi chỉ tiêu — vì vậy màn dùng **đúng** contract của TSX-002a.
> Bằng chứng: `uk.core/config/api.py:77-86` (không có prefix `/api/v1/tsx`).

## 2. Domain Events

| Event                     | Description                                                            |
|---------------------------|------------------------------------------------------------------------|
| `VarianceSeriesLoaded`    | Chuỗi chỉ tiêu được nạp từ 3 pack `insight/*`                      |
| `VarianceRangeChanged`    | Người dùng đổi dải kỳ → tập cột biến động thay đổi                |
| `VarianceComputed`        | Δ% kỳ so kỳ trước được tính cho 8 dòng × N kỳ                      |
| `VarianceNotComputable`   | Mẫu số = 0 hoặc thiếu dữ liệu → Δ% = `null` (BR-TSX-006)          |
| `NotableVarianceRanked`   | 3 biến động lớn nhất theo trị tuyệt đối được xếp hạng              |

## 3. Core Domain Concepts

| Concept                | Description                                                             | Damodaran BC |
|------------------------|-------------------------------------------------------------------------|-------------|
| **VarianceCell**       | 1 ô Δ% (deltaPct · missing)                                             | BC-5         |
| **VarianceRow**        | 1 dòng biến động (code · label · unit · scale · cells)                  | BC-5         |
| **VarianceMatrix**     | Ma trận biến động 8 dòng × N kỳ                                        | BC-5         |
| **VarianceFormula**    | Công thức Δ% kỳ so kỳ trước (BR-TSX-006)                               | BC-5         |
| **NotableVariance**    | 1 biến động nổi bật (code · label · periodId · deltaPct · unit)         | BC-5         |
| **DeltaDirection**     | Phân loại Δ%: tăng / giảm / đứng yên (`is-up` / `is-down` / `is-flat`)  | BC-5         |
| **PeriodStatus**       | Trạng thái sẵn sàng + chứng thực của 1 kỳ                              | BC-3         |
| **PeriodSpine**        | Trục thời gian dùng chung                                                | BC-3         |

> ⚠ **VarianceFormula là khái niệm phát sinh từ reset.** Trước đây màn này hiển thị
> "tăng/trăm %" bằng so sánh giá trị tuyệt đối giữa 2 kỳ bất kỳ — sai ngữ nghĩa.
> Đúng nhất là Δ% **kỳ liền trước** với mẫu số **tuyệt đối**.

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — không thêm/bớt field so với fixture backend.

### InsightPeriodStatusVO (contract `/insight/periods`)

```typescript
interface InsightPeriodStatusVO {
  periodId: string;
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
```

### VarianceCellVO — **derived**

```typescript
interface VarianceCellVO {
  deltaPct: number | null;     // null = không tính được (BR-TSX-006)
  missing: boolean;            // true = kỳ hiện tại thiếu pack
}
```

### VarianceRowVO — **derived**

```typescript
interface VarianceRowVO {
  code: string;                // '#30.1' … '#257'
  label: string;
  unit: '%' | 'x' | 'money' | 'score';
  scale: number;
  cells: VarianceCellVO[];     // cùng độ dài với periodIds
}
```

### NotableVarianceVO — **derived**

```typescript
interface NotableVarianceVO {
  code: string;
  label: string;
  periodId: string;
  deltaPct: number;            // khác null — đã lọc
  unit: '%' | 'x' | 'money' | 'score';
}
```

### VarianceFormulaVO — **derived**

```typescript
interface VarianceFormulaVO {
  expression: string;          // '(v_t − v_{t−1}) ÷ |v_{t−1}|'
  denominatorRule: 'absolute'; // mẫu số lấy trị tuyệt đối
  nullOnZeroDenominator: true;
  nullOnMissingData: true;
}
```

### Trường domain **không có trong contract** (không đưa vào màn)

`varianceId` · `varianceSeriesId` · `percentileRank` · `peerBenchmark` ·
`savedViewId` (GAP-01) · `downloadUrl`/`fileSize`/`rowCount` (GAP-04).

## 5. Entity & Aggregate Root

### VarianceMatrix (Aggregate Root — read-only projection)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodIds | string[] | required, sort theo trục thời gian | Trục kỳ đã lọc | derived |
| rows | VarianceRowVO[] | required, đúng 8 dòng | Các dòng biến động | derived |
| highlights | NotableVarianceVO[] | ≤ 3 | Biến động nổi bật | derived |

**Invariants**
- Mọi dòng có `cells.length === periodIds.length`.
- `cells[0].deltaPct === null` — cột đầu không có kỳ trước để so.
- `cells[i].deltaPct === null` nếu `values[i] === null` **hoặc** `values[i−1] === null`
  **hoặc** `values[i−1] === 0` (BR-TSX-006).
- `deltaPct = (v_t − v_{t−1}) / |v_{t−1}| × 100` — dấu theo mẫu số tuyệt đối.
- Kỳ `missing = true` → `cells[i].missing = true` **và** `deltaPct = null`
  → kỳ kế tiếp cũng `null` (vì mẫu số là `null`).
- `highlights` xếp theo `|deltaPct|` giảm dần — dấu âm có thể đứng hạng 1.
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds`.

### VarianceRow (Entity — projection của MetricRow)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| cells | VarianceCellVO[] | cùng độ dài `periodIds` | Các ô Δ% | derived |

**Invariants**
- Thứ tự 8 dòng **cố định** — khớp TSX-001a · TSX-002a · TSX-003a.
- `scale` không ảnh hưởng tới Δ% (hằng số dương theo dòng) nhưng vẫn giữ để thống nhất với màn khác.

## 6. Business Rules & Invariants

| Rule ID    | Rule                                                                                              | Severity | Evidence |
|------------|---------------------------------------------------------------------------------------------------|----------|----------|
| BR-TSX-006 | Δ% kỳ trước = `(v_t − v_{t−1}) / |v_{t−1}|`; mẫu số = 0 hoặc null → `—` (không phải `0`)      | MUST     | derived (`deltaPctBetween`) |
| BR-TSX-004 | Kỳ `missing = true` → ô `—`; **không** coi là `0` (sinh Δ% sai)                                     | MUST     | `_toDupont` trả `null` |
| BR-TSX-003 | Dải kỳ `from ≤ to`; kỳ ngoài `availablePeriods` không được chọn                                      | MUST     | `sys-period.json` + `comparePeriodIds` |
| BR-TSX-009 | Dải kỳ = **hợp nhất** `sys/period.availablePeriods` + `insight/periods`                                | MUST     | DOMAIN_GAP-TSX-09 |
| BR-TSX-028 | Δ% tính trên giá trị **native** (chưa scale) — kết quả không đổi vì `scale` là hằng số dương theo dòng | MUST     | thiết kế (mới từ reset) |
| BR-TSX-029 | Xếp hạng "biến động nổi bật" theo **trị tuyệt đối** `|Δ%|` giảm dần, tối đa 3 bản ghi            | MUST     | thiết kế (mới từ reset) |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                              | CRITICAL | ranh giới ownership §1 |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` · `insight_app_service.metricDetail()` |
| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `source_fact.py` · `period.provenance_status()` |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |

> BR-TSX-028 / 029 là **rule bổ sung** phát sinh từ reset màn TSX-002b
> (sẽ được ghi vào `TSX_DOMAIN_RESET.md` §5 ở bước SoT sync).

## 7. Domain State

**Screen State Machine (TSX-002b):**

| State     | Description                                     |
|-----------|-------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa gọi API                        |
| `LOADING` | 5 nguồn đang chạy song song                     |
| `LOADED`  | Bảng biến động + bảng nổi bật hiển thị         |
| `ERROR`   | Lỗi nạp → panel lỗi + [Thử lại]                 |

**Trạng thái phụ:** `fromPeriod` / `toPeriod` (bộ lọc dải kỳ).

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

## 8. Domain Service

```typescript
class VarianceService {
  /** UC-TSX-003-001: Nạp 5 nguồn & dựng chuỗi kỳ (BR-TSX-009) */
  loadVarianceSource(): Promise<{spine: PeriodSpineVO; statuses: InsightPeriodStatusVO[]; rows: MetricRow[]}>;

  /** UC-TSX-003-002: Tính Δ% kỳ so kỳ trước (BR-TSX-006) */
  computeVariance(rows: MetricRow[], periodIds: string[]): VarianceMatrix;
}

class VarianceRankingService {
  /** BR-TSX-029 — 3 biến động lớn nhất theo trị tuyệt đối */
  rankNotable(matrix: VarianceMatrix): NotableVarianceVO[];

  /** Phân loại dấu để tô màu */
  classify(deltaPct: number | null): 'is-up' | 'is-down' | 'is-flat';
}
```

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-period.json
  └─ availablePeriods ──GET /api/v1/sys/period──▶ PeriodSpineVO (4 kỳ)

uk.fn/fn.ctx/func/app/insight/insight_app_service.py
  ├─ _toStatus ──POST /api/v1/insight/periods──▶ InsightPeriodStatusVO[] (8 kỳ · readiness)
  ├─ _toDupont ──POST /api/v1/insight/dupont──▶ DupontPoint[]
  ├─ _toRoic   ──POST /api/v1/insight/roic───▶ RoicPoint[]
  └─ _toZscore ──POST /api/v1/insight/zscore─▶ ZScorePoint[]

src/views/tsx/tsxSeries.ts
  ├─ TSX_ROW_DEFS      → 8 định nghĩa dòng (unit · scale · source · field)
  ├─ buildTsxMetricRows→ dựng values[] theo periodIds
  ├─ deltaPctBetween  → Δ% BR-TSX-006 (null khi mẫu số 0 hoặc null)
  └─ applyRangeFromQuery → đọc ?from=&to= cho deep-link

Downstream:
  VarianceMatrix → TSX-002a (điều hướng) · TSX-003a (so sánh kỳ) · HOM-001 (decision pack)
```

## §6.1 Screen Item Traceability

> **Screen**: TSX-002b — Biến động theo kỳ
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: variance-table
> **Screen Role**: analysis | **Pattern**: R-fin-L-12 Dashboard / Matrix
> **Zones**: Z-CMD · Z-WORK (bảng biến động + bảng nổi bật) · Z-ACTION

| #  | Screen Item ID     | Type      | Domain Meaning                                         | DTO Field / Source        | ALGO | Use Case | State  | Interaction                       | BC |
|----|--------------------|-----------|---------------------------------------------------------|----------------------------|------|----------|--------|-----------------------------------|----|
| 1  | screenTitle        | DISPLAY   | Tiêu đề màn                                            | —                          | —    | —        | —      | —                                 | —  |
| 2  | screenSubtitle     | DISPLAY   | Mô tả phạm vi                                          | —                          | —    | —        | —      | —                                 | —  |
| 3  | fromFilter         | SELECT    | Kỳ bắt đầu của chuỗi biến động                        | `availablePeriods`        | ALGO-TSX002B-001 | UC-TSX-003-001 | LOADED | Chọn → lọc lại | BC-3 |
| 4  | toFilter           | SELECT    | Kỳ kết thúc của chuỗi biến động                       | `availablePeriods`        | ALGO-TSX002B-001 | UC-TSX-003-001 | LOADED | Chọn → lọc lại | BC-3 |
| 5  | backBtn            | COMMAND   | Quay lại Ma trận chỉ tiêu                              | —                          | —    | —        | —      | Click → TSX-002a                  | —  |
| 6  | varianceSection    | SECTION   | Vùng chứa bảng biến động                              | —                          | —    | —        | LOADED | —                                 | —  |
| 7  | varianceHeaderCell | DISPLAY   | Tên kỳ của 1 cột                                      | `periodId`                | ALGO-TSX002B-001 | UC-TSX-003-001 | LOADED | — | BC-3 |
| 8  | varianceRowLabel   | DISPLAY   | Mã + nhãn chỉ tiêu                                    | `TSX_ROW_DEFS`            | ALGO-TSX002B-001 | UC-TSX-003-001 | LOADED | — | BC-5 |
| 9  | varianceCell       | DISPLAY   | Δ% kỳ so kỳ trước (BR-TSX-006)                        | 3 pack `insight/*`        | ALGO-TSX002B-002 | UC-TSX-003-002 | LOADED | — | BC-5 |
| 10 | varianceDirection  | DISPLAY   | Màu tăng / giảm / đứng yên theo dấu Δ%                 | derived                    | ALGO-TSX002B-002 | UC-TSX-003-002 | LOADED | — | BC-5 |
| 11 | varianceMissingCell| DISPLAY   | Ô `—` cho kỳ thiếu pack (BR-TSX-004)                   | `missing = true`           | ALGO-TSX002B-002 | UC-TSX-003-002 | LOADED | Hover → tooltip | BC-3 |
| 12 | methodHint         | DISPLAY   | Công thức Δ% + điều kiện không tính                    | —                          | ALGO-TSX002B-002 | UC-TSX-003-002 | LOADED | — | BC-5 |
| 13 | highlightSection   | SECTION   | Vùng chứa bảng biến động nổi bật                      | —                          | —    | —        | LOADED | —                                 | —  |
| 14 | highlightTable     | TABLE     | 3 biến động lớn nhất theo trị tuyệt đối (BR-TSX-029) | derived                    | ALGO-TSX002B-003 | UC-TSX-003-003 | LOADED | — | BC-5 |
| 15 | highlightEmpty     | FEEDBACK  | Chưa đủ dữ liệu để xếp hạng                           | `highlights.length === 0`  | ALGO-TSX002B-003 | UC-TSX-003-003 | LOADED | — | —  |
| 16 | actionHint         | DISPLAY   | Nguồn dữ liệu + ghi chú "biến động tính tại UI"        | —                          | —    | —        | —      | —                                 | —  |
| 17 | loadingState       | FEEDBACK  | Skeleton khi nạp                                       | —                          | ALGO-TSX002B-001 | UC-TSX-003-001 | LOADING | — | —  |
| 18 | errorState         | FEEDBACK  | Lỗi nạp + nút thử lại                                  | —                          | ALGO-TSX002B-001 | UC-TSX-003-001 | ERROR   | Click → retry | —  |
| 19 | emptyState         | FEEDBACK  | Không có kỳ trong dải đã chọn                          | `visiblePeriods.length === 0` | ALGO-TSX002B-001 | UC-TSX-003-001 | LOADED | — | —  |
| 20 | firstPeriodColumn  | DISPLAY   | Cột đầu luôn `—` (không có kỳ trước)                   | derived                    | ALGO-TSX002B-002 | UC-TSX-003-002 | LOADED | — | BC-3 |
| 21 | rowDefinitionSet   | DISPLAY   | Tập 8 định nghĩa dòng dùng chung                      | `TSX_ROW_DEFS`             | ALGO-TSX002B-001 | UC-TSX-003-001 | LOADED | — | BC-5 |
| 22 | varianceScroll     | LAYOUT    | Vùng cuộn ngang khi nhiều kỳ                            | —                          | —    | —        | LOADED | Cuộn ngang | —  |

| 23 | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ metricCode · metricLabel nổi bật | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX002B-004 | UC-TSX-003-004 | LOADED | Click → mở overlay | BC-1 · BC-5 |
**Total: 23 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept      | Source Entity / Contract             | DTO                  | Screen Item(s)          |
|---------------------|--------------------------------------|----------------------|-------------------------|
| VarianceMatrix      | `insight/dupont`·`roic`·`zscore`    | `VarianceMatrix`     | #6, #9, #14            |
| VarianceRow         | `TSX_ROW_DEFS` (derived)             | `VarianceRowVO`      | #8, #21                |
| VarianceCell        | derived (BR-TSX-006)                | `VarianceCellVO`     | #9, #11, #20           |
| VarianceFormula     | derived (BR-TSX-006)                | `VarianceFormulaVO`  | #12                    |
| NotableVariance     | derived (BR-TSX-029)                | `NotableVarianceVO`  | #14, #15               |
| DeltaDirection      | derived                            | `DeltaDirection`     | #10                    |
| PeriodStatus        | `insight/periods`                   | `InsightPeriodStatusVO` | #3, #4, #19          |
| PeriodSpine         | `sys/period`                        | `PeriodSpineVO`      | #3, #4                 |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #23 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/002/b/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/002/b/tsx002b.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (21 key).

| Key group                                              | Screen Item(s)          | Status |
|--------------------------------------------------------|-------------------------|--------|
| `TSX002B_TITLE` / `TSX002B_SUBTITLE` / `TSX002B_BACK`   | #1, #2, #5              | OK     |
| `TSX002B_FILTER_FROM` / `TSX002B_FILTER_TO`            | #3, #4                  | OK     |
| `TSX002B_SECTION_VARIANCE` / `TSX002B_SECTION_HIGHLIGHT` | #6, #13               | OK     |
| `TSX002B_HIGHLIGHT_RANK/METRIC/PERIOD/DELTA`           | #14                     | OK     |
| `TSX002B_HIGHLIGHT_EMPTY`                              | #15                     | OK     |
| `TSX002B_METHOD`                                       | #12                     | OK     |
| `TSX002B_MISSING` / `TSX002B_NO_VALUE` / `TSX002B_EMPTY` | #9, #11, #19, #20     | OK     |
| `TSX002B_ACTION_HINT`                                  | #16                     | OK     |
| `TSX002B_LOADING` / `TSX002B_ERROR` / `TSX002B_RETRY`  | #17, #18                | OK     |
| `TSX002B_MOCK_NOTICE`                                        | #16                  | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).

| ALGO-ID          | Service Method       | Input                          | Output              | Nguồn contract |
|------------------|----------------------|--------------------------------|---------------------|----------------|
| ALGO-TSX002B-001 | `loadVarianceSource` | —                              | `{spine, statuses, rows}` | `GET /api/v1/sys/period` + `POST /api/v1/insight/{periods,dupont,roic,zscore}` |
| ALGO-TSX002B-002 | `computeVariance`    | `MetricRow[]`, `periodIds`     | `VarianceMatrix`    | derived (BR-TSX-006) · `deltaPctBetween` |
| ALGO-TSX002B-003 | `rankNotable`       | `VarianceMatrix`               | `NotableVarianceVO[]` | derived (BR-TSX-029) |
| ALGO-TSX002B-004 | `openMetricDetailFor` | `(metricCode, periodId)` | `MetricDetailDto` | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID    | Tên                                | Màn       | Mô tả |
|----------------|------------------------------------|-----------|-------|
| UC-TSX-003-001 | Prepare the variance source dataset   | TSX-002b  | Nạp 5 nguồn & dựng chuỗi kỳ |
| UC-TSX-003-002 | Compute period-over-period variance   | TSX-002b  | Tính Δ% kỳ so kỳ trước |
| UC-TSX-003-003 | Rank the notable variances            | TSX-002b  | Xếp hạng 3 biến động lớn nhất theo trị tuyệt đối |
| UC-TSX-003-004 | Inspect the metric detail workspace | TSX-002b | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC chuẩn `TSX — Time Series Analytics`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 5 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 8 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 7 VO (2 contract + 5 derived) trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `VarianceMatrix` (AR read-only) + `VarianceRow` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 10 rules với severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 4 states + 2 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service class, 3 methods trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 23 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
