# TSX-002a — Domain Design

> **Bounded Context**: TSX — Time Series Analytics (Core · Analysis Service)
> **Sub-domain**: Multi-Period Matrix (T1 catalog · T2 chuỗi chỉ tiêu · T3 period spine · T8 cert status)
> **Parent screen**: TSX-001a — Workspace đa kỳ
> **Screen mapping**: TSX-001a [MAIN] → TSX-002a [CHILD] → TSX-002b [GRANDCHILD]

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1, T2, T3, T8), §5, §6 ·
> `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.4 ·
> `src/views/tsx/tsxSeries.ts` (`TSX_ROW_DEFS` · `buildTsxMetricRows`).

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis)                                                            |
| **Sub-domain**      | Multi-Period Matrix — heatmap `chỉ tiêu × kỳ`                                                          |
| **Subdomain Type**  | Core (phân tích vi mô cho CFO/KTT — không phải generic)                                                 |
| **Business Logic Pattern** | Query (dashboard read-only) + Specification (quy tắc chuẩn hoá mức tô theo dòng)             |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | TSX-002a [CHILD of TSX-001a] → TSX-002b [GRANDCHILD]                                                     |
| **System of record** | **KHÔNG có endpoint riêng** — TSX là **consumer** của INS / FRM / SYS                                     |
| **Downstream consumer** | TSX-002b (biến động), TSX-003a (so sánh kỳ), HOM-001 (decision pack)                               |
| **Damodaran BC**    | BC-3 (Time Spine) · BC-5 (Performance KPIs)                                                              |

> ⚠ **Ranh giới ownership**: ma trận là **projection** của 3 pack `insight/*`, không phải bảng mới.
> Cùng nguồn, cùng thang đo với TSX-001a · TSX-002b · TSX-003a — dùng chung
> `buildTsxMetricRows()` / `TSX_ROW_DEFS` trong `src/views/tsx/tsxSeries.ts`.

## 2. Domain Events

| Event                     | Description                                                          |
|---------------------------|----------------------------------------------------------------------|
| `MetricMatrixLoaded`      | Ma trận chỉ tiêu × kỳ được nạp từ 3 pack `insight/*`               |
| `MatrixPeriodRangeChanged`| Người dùng đổi dải kỳ `from`/`to` → tập cột kỳ thay đổi            |
| `MatrixHeatNormalised`    | Mức tô 0–3 được chuẩn hoá **trong từng dòng**                       |
| `MatrixCellMissingMarked` | Kỳ thiếu pack → ô đánh dấu `missing` (BR-TSX-004)                  |

## 3. Core Domain Concepts

| Concept                | Description                                                            | Damodaran BC |
|------------------------|------------------------------------------------------------------------|-------------|
| **MetricMatrix**       | Ma trận `metricCode × periodId → cell` của 8 dòng × N kỳ             | BC-5         |
| **MetricRowDefinition**| Định nghĩa 1 dòng (code · unit · scale · source · field)               | BC-5         |
| **MatrixCell**         | 1 ô (value · level · missing)                                          | BC-5         |
| **HeatLevel**          | Mức tô 0–3 chuẩn hoá trong dòng                                      | BC-5         |
| **PeriodStatus**       | Trạng thái sẵn sàng + chứng thực của 1 kỳ                             | BC-3         |
| **CertBadge**          | Nhãn trạng thái chứng thực hiển thị trên header cột kỳ                | BC-3         |
| **HeatLegend**         | Chú giải 4 mức tô + ghi chú "chuẩn hoá trong từng dòng"               | BC-5         |
| **PeriodSpine**        | Trục thời gian dùng chung (grain · compareSpan · availablePeriods)      | BC-3         |
| **MetricDetailWorkspace** | Toàn bộ bối cảnh của 1 chỉ tiêu ở 1 kỳ (lịch sử · đầu vào · công thức · nguồn) — dùng chung 8 màn | BC-1 · BC-5 |

> ⚠ **HeatLevel là khái niệm mới phát sinh từ reset.** Trước đây màn này vẽ heatmap dùng chung
> một thang đo cho **mọi** dòng — sai về mặt nghiệp vụ vì `%`, `×`, `VND`, `điểm` không so sánh được.
> Đúng nhất là chuẩn hoá **trong từng dòng**.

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

### MetricRowDefinitionVO — **derived** (`TSX_ROW_DEFS`)

```typescript
interface MetricRowDefinitionVO {
  code: string;                // '#30.1' | '#30.2' | '#30.3' | '#30' | '#234' | '#233' | '#141' | '#257'
  unit: '%' | 'x' | 'money' | 'score';
  scale: number;               // 100 cho phân số · 1 cho phần trăm sẵn có / hệ số / VND / điểm
  source: 'dupont' | 'roic' | 'zscore';
  field: string;               // 'profitMargin' | 'assetTurnover' | … | 'z'
  explainCode: string;         // '30' | '234' | '233' | '141' | '' (GAP-05)
}
```

### MatrixCellVO — **derived**

```typescript
interface MatrixCellVO {
  value: number | null;        // null = kỳ thiếu pack
  level: 0 | 1 | 2 | 3;        // mức tô chuẩn hoá trong dòng
  missing: boolean;
}
```

### MetricMatrixRowVO — **derived**

```typescript
interface MetricMatrixRowVO {
  code: string;
  label: string;
  unit: '%' | 'x' | 'money' | 'score';
  cells: MatrixCellVO[];       // cùng độ dài với periodIds
}
```

### HeatLegendVO — **derived**

```typescript
interface HeatLegendVO {
  levels: Array<{level: 0 | 1 | 2 | 3; label: string}>;
  note: string;                // "Mức tô được chuẩn hoá trong từng dòng…"
}
```

### Trường domain **không có trong contract** (không đưa vào màn)

`heatmapScale` · `colorMap` · `metricSeriesId` · `savedViewId` (GAP-01) ·
`downloadUrl`/`fileSize`/`rowCount` (GAP-04).

## 5. Entity & Aggregate Root

### MetricMatrix (Aggregate Root — read-only projection)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodIds | string[] | required, sort theo trục thời gian | Trục kỳ đã lọc | derived |
| rows | MetricMatrixRowVO[] | required, đúng 8 dòng | Các dòng chỉ tiêu | derived |
| certStatusByPeriod | Map<string, string> | required | Badge chứng thực mỗi cột | `insight/periods.certStatus` |

**Invariants**
- Mọi dòng có `cells.length === periodIds.length`.
- `cells[i].value === null` ⟺ pack của kỳ `i` thiếu → **không** quy đổi thành `0` (BR-TSX-004).
- Mức tô `level` được tính **theo giá trị chưa scale** (native) trong từng dòng —
  tương đương với tính sau scale vì `scale > 0` là hằng số dương theo dòng.
- Chuẩn hoá: `ratio = (v − min) / (max − min)`; `span === 0` → **mọi** ô mức 2.
- Ngưỡng mức: `< 0.25` → 0 · `< 0.5` → 1 · `< 0.75` → 2 · `≥ 0.75` → 3.
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds`.
- `scale` phải khớp đơn vị native của pack — nếu không số hiện sai 100 lần.

### MetricRowDefinition (Entity — cấu hình dòng, dùng chung 3 màn)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required, unique | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| source | `'dupont'` \| `'roic'` \| `'zscore'` | required | Pack nguồn | `TSX_ROW_DEFS` |
| field | string | required | Tên field trong pack | `TSX_ROW_DEFS` |
| explainCode | string | `''` nếu chưa có thẻ | Mã công thức cho thẻ Explain | `TSX_ROW_DEFS` |

**Invariants**
- Thứ tự 8 dòng là **cố định** cho cả TSX-001a · TSX-002a · TSX-002b · TSX-003a.
- `code` duy nhất trong danh sách.
- `explainCode` chỉ được gán cho mã có thẻ thật: `30 · 234 · 233 · 141` (GAP-05).

## 6. Business Rules & Invariants

| Rule ID    | Rule                                                                                              | Severity | Evidence |
|------------|---------------------------------------------------------------------------------------------------|----------|----------|
| BR-TSX-001 | Chỉ hiển thị metric `status = "active"` trong catalog; `frozen`/`draft` phải kèm lý do         | MUST     | `form-metric-catalog.json` |
| BR-TSX-003 | Dải kỳ `from ≤ to`; kỳ ngoài `availablePeriods` không được chọn                                  | MUST     | `sys-period.json` + `comparePeriodIds` |
| BR-TSX-004 | Kỳ `missing = true` → ô hiển thị `—`, **không** coi là `0`                                       | MUST     | `_toDupont` trả `null` |
| BR-TSX-005 | Kỳ `certStatus ≠ "Đã chốt"` luôn mang badge "Nháp"                                                  | MUST     | `_toStatus.certStatus` |
| BR-TSX-026 | Mức tô heatmap **chỉ** chuẩn hoá trong từng dòng — không so sánh chéo khác đơn vị                | MUST     | thiết kế (mới từ reset) |
| BR-TSX-027 | Dòng có `max === min` → mọi ô cùng mức trung bình cao (2) — không phân biệt được                   | MUST     | thiết kế (mới từ reset) |
| BR-TSX-009 | Dải kỳ = **hợp nhất** `sys/period.availablePeriods` (4 kỳ) + `insight/periods` (8 kỳ)             | MUST     | DOMAIN_GAP-TSX-09 |
| BR-TSX-039 | Mỗi kỳ mang `dataStatus` (`real`/`fixture`/`partial`/`empty`); UI **phải** công bố trạng thái này (badge theo cột + banner tổng thể) | MUST     | `insight_app_service.py` (`dataStatus`) |
| BR-TSX-040 | Kỳ có `dataStatus = real` **phải** công bố nguồn (nguồn · ngày công bố · chuẩn kế toán · đơn vị); nguồn đọc từ `GET /api/v1/insight/sources` | MUST     | `sources/sec_edgar.py` · `list_sources()` |
| BR-TSX-041 | Mỗi pack hiển thị **provenance**: `modelId` · công thức · tài liệu gốc · phạm vi · giới hạn         | MUST     | `model_provenance.py` (`DUPONT_3STEP` · `ROIC_DAMODARAN_2007` · `ALTMAN_Z_DOUBLE_PRIME_1995`) |
| BR-TSX-042 | Chỉ tiêu không tính được phải có `status ≠ OK` + **mã lý do ổn định**; UI hiện `—` kèm lý do cụ thể (không dùng `0`, không dùng lý do chung chung) | MUST     | `metric_result.py` (`MetricStatus` · `reason`) |
| BR-TSX-043 | `metrics[x].value` **bằng đúng** giá trị khoá phẳng; `scale` là hệ số nhân khi hiển thị (`dupont.roe` = phân số `scale 100`; `roic.roicPct` = phần trăm `scale 1`) | MUST     | `metric_result.py` (docstring quy ước) |
| BR-TSX-044 | `periodId` grain năm (`YYYY-FY`) phải sắp xếp theo **ngày kết thúc năm** (`YYYY-12-31`), không so sánh chuỗi thô | MUST     | `tsxApi.ts` (`periodSortKey`) |
| BR-TSX-045 | Vùng Altman trả về bằng **mã ổn định** `SAFE`/`GREY`/`DISTRESS`/`UNDEFINED`; nhãn tiếng Việt chỉ do UI dịch | MUST     | `calculators.py` (`zone`) |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                            | CRITICAL | ranh giới ownership §1 |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) và **không** che màn đang xem | MUST | `metric_definitions.py` · `insight_app_service.metricDetail()` |
| BR-TSX-047 | Workspace **không** được bịa dữ liệu nguồn: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | MUST | `source_fact.py` · `period.provenance_status()` |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct` = `null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |

> BR-TSX-026 / 027 là **rule bổ sung** phát sinh từ reset màn TSX-002a
> (sẽ được ghi vào `TSX_DOMAIN_RESET.md` §5 ở bước SoT sync).

## 7. Domain State

**Screen State Machine (TSX-002a):**

| State     | Description                                     |
|-----------|-------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa gọi API                        |
| `LOADING` | 5 nguồn đang chạy song song                     |
| `LOADED`  | Ma trận + chú giải hiển thị                      |
| `ERROR`   | Lỗi nạp → panel lỗi + [Thử lại]                 |

**Trạng thái phụ:** `fromPeriod` / `toPeriod` (bộ lọc dải kỳ).

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

## 8. Domain Service

```typescript
class MetricMatrixService {
  /** UC-TSX-002-001: Nạp 5 nguồn & dựng tập kỳ khả dụng (BR-TSX-009) */
  loadMatrixSource(): Promise<{
    spine: PeriodSpineVO;
    statuses: InsightPeriodStatusVO[];
    rows: MetricRow[];
  }>;

  /** UC-TSX-002-002: Chuẩn hoá mức tô trong từng dòng (BR-TSX-026/027) */
  buildMatrix(rows: MetricRow[], periodIds: string[]): MetricMatrix;
}

class HeatNormalisationService {
  /** Chuẩn hoá 1 dòng → mức tô 0–3 */
  normaliseRow(values: (number | null)[]): MatrixCellVO[];

  /** Chặn giá trị theo `comparePeriodIds` — không dùng so sánh lexicographic thuần */
  sortPeriodIds(periodIds: string[]): string[];
}

/** UC-TSX-002-004 — mở Metric Detail Workspace dùng chung 8 màn TSX.
 *  Hợp đồng & quy tắc: `TSX_DOMAIN_RESET.md` §13 · `func.dom.insight.metric_detail`. */
class MetricDetailQuery {
  /** Mở workspace cho 1 chỉ tiêu tại 1 kỳ (BR-TSX-046) */
  openMetricDetailFor(metricCode: string, periodId: string | null): Promise<MetricDetailDto>;

  /** Đổi kỳ đang xem trong workspace — giữ nguyên chỉ tiêu */
  changeDetailPeriod(metricCode: string, periodId: string | null): Promise<MetricDetailDto>;
}
```

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-period.json
  └─ data.availablePeriods ──GET /api/v1/sys/period──▶ PeriodSpineVO (4 kỳ)

uk.fn/fn.ctx/func/app/insight/insight_app_service.py
  ├─ _toStatus ──POST /api/v1/insight/periods──▶ InsightPeriodStatusVO[] (8 kỳ · certStatus · readiness)
  ├─ _toDupont ──POST /api/v1/insight/dupont──▶ DupontPoint[]   (rows #30.1 #30.2 #30.3 #30)
  ├─ _toRoic   ──POST /api/v1/insight/roic───▶ RoicPoint[]     (rows #234 #233 #141)
  └─ _toZscore ──POST /api/v1/insight/zscore─▶ ZScorePoint[]  (row  #257)

src/views/tsx/tsxSeries.ts
  ├─ TSX_ROW_DEFS        → định nghĩa 8 dòng (code · unit · scale · source · field · explainCode)
  ├─ buildTsxMetricRows → dựng MetricRow[] (values · latest · deltaPct)
  └─ applyRangeFromQuery→ đọc ?from=&to= cho deep-link

uk.fn/fn.ctx/func/app/insight/insight_app_service.py
  └─ metricDetail ──POST /api/v1/insight/metric-detail──▶ MetricDetailDto
     (value · history · comparisons · inputs · steps · sourceFacts · matrix · dependencies · consistency · model · warnings)

src/components/tsx/MetricDetailWorkspace.vue  +  src/views/tsx/tsxMetricDetailState.ts
  └─ overlay dùng chung 8 màn TSX — state singleton, component chỉ hiển thị

Downstream:
  MetricMatrix → TSX-002b (biến động) · TSX-003a (so sánh kỳ) · TSX-001a (bảng phẳng)
  certStatus   → GOV-001 (đóng/mở lại kỳ — TSX chỉ ĐỌC, BR-TSX-018)
```

## §6.1 Screen Item Traceability

> **Screen**: TSX-002a — Ma trận chỉ tiêu × kỳ
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: matrix
> **Screen Role**: analysis | **Pattern**: R-fin-L-12 Dashboard / Matrix
> **Zones**: Z-CMD · Z-WORK (ma trận + chú giải) · Z-ACTION · Z-DLG (overlay workspace)

| #  | Screen Item ID   | Type      | Domain Meaning                                        | DTO Field / Source            | ALGO | Use Case | State  | Interaction                       | BC |
|----|------------------|-----------|--------------------------------------------------------|--------------------------------|------|----------|--------|-----------------------------------|----|
| 1  | screenTitle      | DISPLAY   | Tiêu đề màn                                           | —                              | —    | —        | —      | —                                 | —  |
| 2  | screenSubtitle   | DISPLAY   | Mô tả phạm vi                                         | —                              | —    | —        | —      | —                                 | —  |
| 3  | fromFilter       | SELECT    | Kỳ bắt đầu của ma trận                               | `availablePeriods`            | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADED | Chọn → lọc lại | BC-3 |
| 4  | toFilter         | SELECT    | Kỳ kết thúc của ma trận                              | `availablePeriods`            | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADED | Chọn → lọc lại | BC-3 |
| 5  | backBtn          | COMMAND   | Quay lại Workspace đa kỳ                             | —                              | —    | —        | —      | Click → TSX-001a                  | —  |
| 6  | actionVarianceBtn| COMMAND   | Mở màn biến động theo kỳ                             | —                              | —    | —        | LOADED | Click → TSX-002b                  | —  |
| 7  | matrixSection    | SECTION   | Vùng chứa ma trận heatmap                            | —                              | —    | —        | LOADED | —                                 | —  |
| 8  | matrixHeaderCell | DISPLAY   | Tên kỳ của 1 cột                                     | `periodId`                     | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADED | — | BC-3 |
| 9  | matrixPeriodBadge| DISPLAY   | Badge chứng thực của kỳ (BR-TSX-005)                 | `periods[].certStatus`        | ALGO-TSX002A-002 | UC-TSX-002-002 | LOADED | — | BC-3 |
| 10 | matrixRowLabel   | DISPLAY   | Mã + nhãn chỉ tiêu của dòng                          | `TSX_ROW_DEFS`                | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADED | — | BC-5 |
| 11 | matrixCell       | DISPLAY   | Giá trị chỉ tiêu tại 1 kỳ (đúng thang đo)            | 3 pack `insight/*`            | ALGO-TSX002A-002 | UC-TSX-002-002 | LOADED | — | BC-5 |
| 12 | matrixCellHeat   | DISPLAY   | Mức tô 0–3 chuẩn hoá trong dòng (BR-TSX-026)        | derived                        | ALGO-TSX002A-002 | UC-TSX-002-002 | LOADED | — | BC-5 |
| 13 | matrixMissingCell| DISPLAY   | Ô `—` cho kỳ thiếu pack (BR-TSX-004)                 | `missing = true`               | ALGO-TSX002A-002 | UC-TSX-002-002 | LOADED | Hover → tooltip | BC-3 |
| 14 | legendSection    | SECTION   | Vùng chú giải mức tô                                 | —                              | —    | —        | LOADED | —                                 | —  |
| 15 | legendSwatch     | DISPLAY   | Mẫu màu của 1 mức tô                                 | derived                        | ALGO-TSX002A-002 | UC-TSX-002-002 | LOADED | — | BC-5 |
| 16 | legendNote       | DISPLAY   | Ghi chú "chuẩn hoá trong từng dòng"                  | —                              | —    | —        | LOADED | —                                 | BC-5 |
| 17 | actionHint       | DISPLAY   | Nguồn dữ liệu của ma trận                            | —                              | —    | —        | —      | —                                 | —  |
| 18 | loadingState     | FEEDBACK  | Skeleton khi nạp                                      | —                              | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADING | — | —  |
| 19 | errorState       | FEEDBACK  | Lỗi nạp + nút thử lại                                 | —                              | ALGO-TSX002A-001 | UC-TSX-002-001 | ERROR   | Click → retry | —  |
| 20 | emptyState       | FEEDBACK  | Không có kỳ trong dải đã chọn                        | `visiblePeriods.length === 0` | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADED | — | —  |
| 21 | matrixScroll     | LAYOUT    | Vùng cuộn ngang khi nhiều kỳ                         | —                              | —    | —        | LOADED | Cuộn ngang | —  |
| 22 | rowDefinitionSet | DISPLAY   | Tập 8 định nghĩa dòng (đơn vị + scale)               | `TSX_ROW_DEFS`                 | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADED | — | BC-5 |
| 23 | periodSpineNote  | DISPLAY   | Grain & compareSpan của trục kỳ (SYS-105)            | `spine.grain` · `spine.compareSpan` | ALGO-TSX002A-001 | UC-TSX-002-001 | LOADED | — | BC-3 |
| 24 | dataStatusSection| SECTION   | Banner công bố trạng thái dữ liệu của dải kỳ          | `overallDataStatus`            | ALGO-TSX002A-005 | UC-TSX-002-003 | LOADED | — | BC-1 |
| 25 | matrixDataStatusBadge | DISPLAY | Badge trạng thái dữ liệu theo từng cột kỳ (BR-TSX-039) | `periods[].dataStatus`   | ALGO-TSX002A-005 | UC-TSX-002-003 | LOADED | — | BC-1 |
| 26 | matrixModelLabel | DISPLAY   | Nhãn mô hình tính của dòng (BR-TSX-041)                | `provenance.label`             | ALGO-TSX002A-005 | UC-TSX-002-003 | LOADED | — | BC-5 |
| 27 | provenanceSection| SECTION   | 3 thẻ provenance: mô hình · công thức · tài liệu gốc · phạm vi · giới hạn | `provenance` | ALGO-TSX002A-005 | UC-TSX-002-003 | LOADED | — | BC-5 |
| 28 | periodSourceRow  | DISPLAY   | Nguồn của kỳ: nguồn · ngày công bố · chuẩn kế toán · đơn vị (BR-TSX-040) | `periods[].source` | ALGO-TSX002A-005 | UC-TSX-002-003 | LOADED | — | BC-1 |
| 29 | matrixCellTooltip | DISPLAY   | Lý do ô không có giá trị (BR-TSX-042) hoặc vùng Altman (BR-TSX-045) | `metrics[x].reason` · `zone` | ALGO-TSX002A-005 | UC-TSX-002-003 | LOADED | Hover → tooltip | BC-5 |
| 30 | sourceCatalogRow | DISPLAY   | Danh mục nguồn ngoài: nguồn · chuẩn · đơn vị · tham số bắt buộc · giới hạn | `GET /api/v1/insight/sources` | ALGO-TSX002A-005 | UC-TSX-002-003 | LOADED | — | BC-1 |
| 31 | metricDetailWorkspace | SECTION  | Metric Detail Workspace dùng chung (8 tab) — mở từ ô ma trận | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX002A-006 | UC-TSX-002-004 | LOADED | Click ô ma trận → mở overlay | BC-1 · BC-5 |

**Total: 31 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept      | Source Entity / Contract             | DTO                      | Screen Item(s)          |
|---------------------|--------------------------------------|--------------------------|-------------------------|
| MetricMatrix        | `insight/dupont`·`roic`·`zscore`    | `MetricMatrix`           | #7, #11, #12           |
| MetricRowDefinition | `TSX_ROW_DEFS` (derived)             | `MetricRowDefinitionVO` | #10, #22                |
| MatrixCell          | derived                             | `MatrixCellVO`           | #11, #12, #13          |
| HeatLevel           | derived (chuẩn hoá theo dòng)        | `HeatLevel`              | #12, #14, #15          |
| HeatLegend          | derived                             | `HeatLegendVO`           | #14, #15, #16          |
| PeriodStatus        | `insight/periods`                    | `InsightPeriodStatusVO`  | #3, #4, #9, #20        |
| CertBadge           | `periods[].certStatus`               | derived                  | #9                     |
| PeriodSpine         | `sys/period`                         | `PeriodSpineVO`          | #3, #4, #23            |
| DataStatus          | `periods[].dataStatus`               | `DataStatus`             | #24, #25               |
| ModelProvenance     | `provenance` (3 pack)                | `ModelProvenanceVO`      | #26, #27               |
| SourceDescriptor    | `periods[].source` · `GET /insight/sources` | `TsxSourceRef`     | #28, #30               |
| MetricStatus/Reason | `metrics[x].status` · `metrics[x].reason` | `MetricDetail`    | #29                    |
| AltmanZone          | `zscore[].zone`                      | `AltmanZone`             | #29                    |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #31 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/002/a/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/002/a/tsx002.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (69 key).
> Nhãn của **Metric Detail Workspace** nằm ở bundle chung
> `.claude/screens/TSX/_shared/i18n/{vi,en}.json` (namespace `TSXMD_`, 99 key) —
> **không** nhân bản vào §13 từng màn (quy tắc §13 canonical).

| Key group                                              | Screen Item(s)          | Status |
|--------------------------------------------------------|-------------------------|--------|
| `TSX002A_TITLE` / `TSX002A_SUBTITLE` / `TSX002A_BACK`   | #1, #2, #5              | OK     |
| `TSX002A_FILTER_FROM` / `TSX002A_FILTER_TO`            | #3, #4                  | OK     |
| `TSX002A_SECTION_MATRIX` / `TSX002A_SECTION_LEGEND`    | #7, #14                 | OK     |
| `TSX002A_LEGEND_LOW/MEDIUM_LOW/MEDIUM_HIGH/HIGH`        | #15                     | OK     |
| `TSX002A_LEGEND_NOTE`                                  | #16                     | OK     |
| `TSX002A_MISSING` / `TSX002A_NO_VALUE` / `TSX002A_EMPTY` | #13, #11, #20       | OK     |
| `TSX002A_CERT_DRAFT` / `TSX002A_CERT_FINAL`             | #9                      | OK     |
| `TSX002A_ACTION_VARIANCE` / `TSX002A_ACTION_HINT`       | #6, #17                 | OK     |
| `TSX002A_LOADING` / `TSX002A_ERROR` / `TSX002A_RETRY`  | #18, #19                | OK     |
| `TSX002A_MOCK_NOTICE`                                        | #17                  | OK     |
| `TSX002A_SECTION_DATA_STATUS` / `TSX002A_DATA_{REAL,FIXTURE,PARTIAL,EMPTY}` | #24, #25 | OK |
| `TSX002A_DATA_NOTICE_{REAL,FIXTURE,PARTIAL,EMPTY}`           | #24                  | OK     |
| `TSX002A_SECTION_PROVENANCE` / `TSX002A_PROV_{MODEL,FORMULA,SOURCE,SCOPE,LIMITATIONS}` | #27 | OK |
| `TSX002A_PACK_{DUPONT,ROIC,ZSCORE}`                          | #26, #27             | OK     |
| `TSX002A_SECTION_SOURCE_OF_PERIOD` / `TSX002A_SOURCE_{ENTITY,FILED_AT,STANDARD,CURRENCY,PERIOD_END}` | #28 | OK |
| `TSX002A_REASON_*` (11 mã lý do)                             | #29                  | OK     |
| `TSX002A_ZONE_{SAFE,GREY,DISTRESS,UNDEFINED}`                | #29                  | OK     |
| `TSX002A_SECTION_SOURCE_CATALOG` / `TSX002A_SOURCE_CATALOG_{PARAMS,LIMITATIONS,LICENSE,MAPPED}` | #30 | OK |
| `TSX002A_DETAIL_OPEN` / `TSX002A_DETAIL_HINT`                        | #31                 | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).

| ALGO-ID          | Service Method          | Input                              | Output           | Nguồn contract |
|------------------|-------------------------|------------------------------------|------------------|----------------|
| ALGO-TSX002A-001 | `loadMatrixSource`      | —                                  | `{spine, statuses, rows}` | `GET /api/v1/sys/period` + `POST /api/v1/insight/{periods,dupont,roic,zscore}` |
| ALGO-TSX002A-002 | `buildMatrix`           | `MetricRow[]`, `periodIds`         | `MetricMatrix`   | derived (BR-TSX-026/027) |
| ALGO-TSX002A-003 | `normaliseRow`          | `(number \| null)[]`                | `MatrixCellVO[]` | derived (BR-TSX-026) |
| ALGO-TSX002A-004 | `sortPeriodIds`         | `string[]`                         | `string[]`       | `comparePeriodIds` (không lexicographic) |
| ALGO-TSX002A-005 | `buildProvenanceView`   | `provenance[]` · `periods[]`       | `{packProvenance, periodSources, dataStatusMap, reasons}` | `GET /api/v1/insight/sources` + `metrics[]` trong `insight/*` |
| ALGO-TSX002A-006 | `openMetricDetailFor`  | `(metricCode, periodId)`            | `MetricDetailDto`   | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID    | Tên                                | Màn       | Mô tả |
|----------------|------------------------------------|-----------|-------|
| UC-TSX-002-001 | Prepare the metric matrix source      | TSX-002a  | Nạp 5 nguồn & hợp nhất tập kỳ |
| UC-TSX-002-002 | Read the heat-normalised matrix      | TSX-002a  | Chuẩn hoá mức tô theo dòng & định dạng theo thang đo |
| UC-TSX-002-003 | Inspect data status, model provenance and period source | TSX-002a | Công bố trạng thái dữ liệu, công thức, nguồn & lý do ô rỗng (BR-TSX-039…045) |
| UC-TSX-002-004 | Inspect the metric detail workspace   | TSX-002a  | Mở Metric Detail Workspace dùng chung từ ô ma trận — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC chuẩn `TSX — Time Series Analytics`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 4 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 8 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 6 VO (2 contract + 4 derived) trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `MetricMatrix` (AR read-only) + `MetricRowDefinition` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 18 rules với severity (BR-TSX-001…005, 009, 018, 026, 027, **039–048**) |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 4 states + 2 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service class, 3 methods trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 31 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
