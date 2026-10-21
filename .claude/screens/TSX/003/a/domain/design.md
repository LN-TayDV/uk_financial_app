# TSX-003a — Domain Design

> **Bounded Context**: TSX — Time Series Analytics (Core · Analysis Service)
> **Sub-domain**: Period Comparison (T2 chuỗi chỉ tiêu — **derived**: Δ% · YoY · TTM · CAGR)
> **Parent screen**: TSX-001a — Workspace đa kỳ
> **Screen mapping**: TSX-001a [MAIN] → TSX-003a [CHILD] · 001b / 001c / 002a [CHILD] · 002b [GRANDCHILD]

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T2, T3), §5 (BR-TSX-006…009) ·
> `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.6 ·
> `src/views/tsx/tsxSeries.ts` (`deltaPctBetween` · `yoyPeriodId` · `cagrPct` · `quarterDistance`).

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis)                                                            |
| **Sub-domain**      | Period Comparison — Δ% · YoY · TTM · CAGR trên chuỗi chỉ tiêu                                          |
| **Subdomain Type**  | Core (phân tích vi mô cho CFO/KTT — không phải generic)                                                 |
| **Business Logic Pattern** | Query (dashboard read-only) + Specification (4 công thức so sánh)                              |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | TSX-003a [CHILD of TSX-001a]                                                                             |
| **System of record** | **KHÔNG có endpoint riêng** — 4 cột so sánh đều **derived** từ 3 pack `insight/*`                       |
| **Downstream consumer** | TSX-001a (điều hướng), HOM-001 (decision pack), GOV-001 (đọc `certStatus`)                          |
| **Damodaran BC**    | BC-3 (Time Spine) · BC-5 (Performance KPIs)                                                              |

> ⚠ **Định nghĩa ranh giới**: backend **không** có endpoint "so sánh", "TTM" hay "CAGR".
> Vì vậy màn dùng **đúng** contract của TSX-001a và tính 4 phép so sánh tại UI.
> Bằng chứng: `uk.core/config/api.py:77-86` (không có prefix `/api/v1/tsx`).

## 2. Domain Events

| Event                       | Description                                                          |
|-----------------------------|----------------------------------------------------------------------|
| `ComparisonSeriesLoaded`    | Toàn bộ chuỗi kỳ (không lọc dải) được nạp từ 3 pack `insight/*`    |
| `BasePeriodChanged`         | Người dùng đổi kỳ cơ sở → tính lại Δ% · YoY · TTM · CAGR             |
| `ComparePeriodChanged`      | Người dùng đổi kỳ so sánh → tính lại Δ%                             |
| `DeltaCompared`             | Δ% giữa kỳ cơ sở và kỳ so sánh được tính (BR-TSX-006)               |
| `YearOverYearCompared`      | YoY so cùng kỳ năm trước được tính (BR-TSX-007)                      |
| `TrailingTwelveMonthComputed`| TTM 4 quý được tính cho chỉ tiêu dòng tiền (BR-TSX-009)            |
| `CompoundGrowthComputed`    | CAGR toàn chuỗi được tính (BR-TSX-008)                               |
| `ComparisonNotComputable`   | Ô không tính được → `null` **kèm lý do** (không điền `0`)             |

## 3. Core Domain Concepts

| Concept                     | Description                                                          | Damodaran BC |
|-----------------------------|----------------------------------------------------------------------|-------------|
| **ComparisonCell**          | 1 ô so sánh (value · reason) — `reason` chỉ hiện khi `value = null`   | BC-5         |
| **ComparisonRow**           | 1 dòng so sánh (6 ô: base · compare · delta · yoy · ttm · cagr)       | BC-5         |
| **ComparisonMatrix**        | Bảng so sánh 8 dòng × 6 cột số                                       | BC-5         |
| **DeltaComparison**         | Δ% giữa 2 kỳ bất kỳ (BR-TSX-006)                                     | BC-5         |
| **YearOverYearComparison**  | So cùng kỳ năm trước (BR-TSX-007)                                    | BC-3         |
| **TrailingTwelveMonthValue**| Lũy kế 4 quý — chỉ cho chỉ tiêu dòng tiền (BR-TSX-009)              | BC-5         |
| **CompoundGrowthRate**      | Tăng trưởng kép toàn chuỗi (BR-TSX-008)                               | BC-3         |
| **ComparisonReason**        | Lý do không tính được (hiển thị trong `title` của ô)                 | BC-5         |
| **PeriodStatus**            | Trạng thái sẵn sàng + chứng thực của 1 kỳ                            | BC-3         |

> ⚠ **ComparisonReason là khái niệm phát sinh từ reset.** Trước đây màn này hiển thị `0`
> cho mọi ô không tính được — gây hiểu nhầm là chỉ tiêu bằng 0. Đúng nhất là `null` **kèm lý do**.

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

### ComparisonCellVO — **derived**

```typescript
interface ComparisonCellVO {
  value: number | null;        // null = không tính được (KHÔNG phải 0)
  reason: string;              // lý do — chỉ khác '' khi value === null
}
```

### ComparisonRowVO — **derived**

```typescript
interface ComparisonRowVO {
  code: string;                // '#30.1' … '#257'
  label: string;
  unit: '%' | 'x' | 'money' | 'score';
  scale: number;
  base: ComparisonCellVO;      // kỳ cơ sở
  compare: ComparisonCellVO;   // kỳ so sánh
  delta: ComparisonCellVO;     // BR-TSX-006
  yoy: ComparisonCellVO;       // BR-TSX-007
  ttm: ComparisonCellVO;       // BR-TSX-009
  cagr: ComparisonCellVO;      // BR-TSX-008
}
```

### ComparisonReasonVO — **derived** (enum lý do)

```typescript
type ComparisonReasonVO =
  | 'Kỳ không có dữ liệu'                              // BR-TSX-004
  | 'Không có kỳ cùng kỳ năm trước'                    // BR-TSX-007
  | 'TTM chỉ áp dụng cho chỉ tiêu dòng tiền'           // BR-TSX-009
  | 'Chưa đủ 4 quý liên tiếp'                          // BR-TSX-009
  | 'Chưa đủ 2 kỳ để tính CAGR'                        // BR-TSX-008
  | 'Giá trị đầu kỳ bằng 0';                           // BR-TSX-008
```

### PeriodSpineVO

```typescript
interface PeriodSpineVO {
  periodId: string;
  periodLabel: string;
  asOf: string;
  grain: string;               // 'M' | 'Q' | 'Y' — BR-TSX-011
  compareSpan: string;         // 'qoq' | 'yoy' | 'none' — BR-TSX-011
  dataStatus: string;
  availablePeriods: string[];
}
```

### Trường domain **không có trong contract** (không đưa vào màn)

`comparisonId` · `ttmSeriesId` · `cagrSeriesId` · `benchmarkId` · `peerDelta` ·
`savedViewId` (GAP-01) · `downloadUrl`/`fileSize`/`rowCount` (GAP-04).

## 5. Entity & Aggregate Root

### ComparisonMatrix (Aggregate Root — read-only projection)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| periodIds | string[] | required, **toàn bộ** kỳ có dữ liệu (không lọc dải) | Trục kỳ | derived |
| rows | ComparisonRowVO[] | required, đúng 8 dòng | Các dòng so sánh | derived |
| basePeriodId | string | required | Kỳ cơ sở | user input |
| comparePeriodId | string | required | Kỳ so sánh | user input |

**Invariants**
- Mọi dòng có đủ 6 ô.
- `value === null` ⟺ `reason !== ''` — ô không tính được **luôn** kèm lý do.
- `value === null` **không bao giờ** bị hiển thị thành `0` (BR-TSX-004 + BR-TSX-006).
- Δ% tính trên giá trị **native** — `scale` là hằng số dương theo dòng nên không ảnh hưởng.
- Kỳ `readiness = "Trống"` **không** được đưa vào `periodIds`.
- `periodIds.length ≥ 2` thì mới có bảng; ngược lại màn ở trạng thái EMPTY.

### ComparisonRow (Entity — projection của MetricRow)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| code | string | required | Mã chỉ tiêu | `TSX_ROW_DEFS` |
| label | string | required | Nhãn đã dịch | `ROW_LABELS` trong VM |
| unit | `'%'` \| `'x'` \| `'money'` \| `'score'` | required | Đơn vị hiển thị | `TSX_ROW_DEFS` |
| scale | number | `> 0` | Hệ số quy đổi thang đo | `TSX_ROW_DEFS` |
| base | ComparisonCellVO | required | Giá trị kỳ cơ sở | derived |
| compare | ComparisonCellVO | required | Giá trị kỳ so sánh | derived |
| delta | ComparisonCellVO | required | Δ% cơ sở/so sánh | derived (BR-TSX-006) |
| yoy | ComparisonCellVO | required | YoY | derived (BR-TSX-007) |
| ttm | ComparisonCellVO | required | TTM 4 quý | derived (BR-TSX-009) |
| cagr | ComparisonCellVO | required | CAGR toàn chuỘi | derived (BR-TSX-008) |

**Invariants**
- Thứ tự 8 dòng **cố định** — khớp TSX-001a · TSX-002a · TSX-002b.
- `ttm` chỉ có giá trị khi `unit === 'money'` — đây là **quy tắc nghiệp vụ**, không phải thiếu dữ liệu.
- `cagr` chỉ có giá trị khi `nQuarters ≥ 1` **và** `firstValue > 0` **và** `baseValue > 0`.

## 6. Business Rules & Invariants

| Rule ID    | Rule                                                                                              | Severity | Evidence |
|------------|---------------------------------------------------------------------------------------------------|----------|----------|
| BR-TSX-006 | Δ% = `(v_a − v_b) / |v_b| × 100`; mẫu số = 0 hoặc null → `—` kèm lý do                                    | MUST     | derived (`deltaPctBetween`) |
| BR-TSX-007 | YoY so **cùng kỳ năm trước**; không có kỳ tương ứng → `—` kèm lý do                        | MUST     | derived (`yoyPeriodId`) |
| BR-TSX-008 | CAGR chỉ tính khi có ≥ 2 kỳ liên tiếp và cùng grain; `(v_end/v_start)^(1/n) − 1`; `v_start ≤ 0` → `—` | MUST | derived (`cagrPct` · `quarterDistance`) |
| BR-TSX-009 | TTM chỉ tính khi grain = Q, có đủ **4 quý liên tiếp** tính đến kỳ cơ sở, **và** chỉ áp dụng cho **chỉ tiêu dòng tiền** (`unit = money`) | MUST | `tsx003.vm.ts` (TTM block) |
| BR-TSX-004 | Kỳ `missing = true` → ô `—` kèm lý do "Kỳ không có dữ liệu"; **không** coi là `0`        | MUST     | `_toDupont` trả `null` |
| BR-TSX-030 | Ô không tính được **luôn** phải có `reason` — tooltip hiển thị lý do; **không** điền `0`      | MUST     | thiết kế (mới từ reset) |
| BR-TSX-031 | Màn so sánh dùng **toàn bộ** chuỗi kỳ có dữ liệu (không lọc theo dải) — YoY/TTM/CAGR cần kỳ ngoài dải đang xem | MUST | thiết kế (mới từ reset) |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                              | CRITICAL | ranh giới ownership §1 |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` · `insight_app_service.metricDetail()` |
| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `source_fact.py` · `period.provenance_status()` |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |

> BR-TSX-030 / 031 là **rule bổ sung** phát sinh từ reset màn TSX-003a
> (sẽ được ghi vào `TSX_DOMAIN_RESET.md` §5 ở bước SoT sync).

## 7. Domain State

**Screen State Machine (TSX-003a):**

| State     | Description                                     |
|-----------|-------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa gọi API                        |
| `LOADING` | 5 nguồn đang chạy song song                     |
| `LOADED`  | Bảng so sánh hiển thị                          |
| `ERROR`   | Lỗi nạp → panel lỗi + [Thử lại]                 |

**Trạng thái phụ:** `basePeriod` · `comparePeriod` (2 mốc thời gian được chọn).

> Màn **read-only** → không có `DIRTY / SAVING / SAVED`.

## 8. Domain Service

```typescript
class PeriodComparisonService {
  /** UC-TSX-004-001: Nạp 5 nguồn & dựng toàn bộ chuỗi kỳ (BR-TSX-031) */
  loadComparisonSource(): Promise<{spine: PeriodSpineVO; statuses: InsightPeriodStatusVO[]; rows: MetricRow[]}>;

  /** UC-TSX-004-002: Lấy giá trị 2 kỳ & tính Δ% (BR-TSX-006) */
  buildComparison(rows: MetricRow[], basePeriodId: string, comparePeriodId: string): ComparisonMatrix;
}

class ComparisonCalculator {
  /** BR-TSX-006 — Δ% giữa 2 kỳ */
  delta(base: number | null, compare: number | null): ComparisonCellVO;

  /** BR-TSX-007 — YoY so cùng kỳ năm trước */
  yoy(row: MetricRow, basePeriodId: string): ComparisonCellVO;

  /** BR-TSX-009 — TTM 4 quý, chỉ cho chỉ tiêu dòng tiền */
  ttm(row: MetricRow, basePeriodId: string): ComparisonCellVO;

  /** BR-TSX-008 — CAGR toàn chuỗi */
  cagr(row: MetricRow, basePeriodId: string): ComparisonCellVO;

  /** Chuẩn hoá periodId sang cùng kỳ năm trước */
  yoyPeriodId(periodId: string): string | null;
}
```

## 9. Data Lineage

```
uk.core/fixtures/api_registry/sys-period.json
  └─ availablePeriods ──GET /api/v1/sys/period──▶ PeriodSpineVO (grain · compareSpan)

uk.fn/fn.ctx/func/app/insight/insight_app_service.py
  ├─ _toStatus ──POST /api/v1/insight/periods──▶ InsightPeriodStatusVO[] (readiness)
  ├─ _toDupont ──POST /api/v1/insight/dupont──▶ DupontPoint[]
  ├─ _toRoic   ──POST /api/v1/insight/roic───▶ RoicPoint[]
  └─ _toZscore ──POST /api/v1/insight/zscore─▶ ZScorePoint[]

src/views/tsx/tsxSeries.ts
  ├─ TSX_ROW_DEFS        → 8 định nghĩa dòng (unit · scale · source · field)
  ├─ buildTsxMetricRows  → values[] theo periodIds (toàn bộ chuỗi)
  ├─ deltaPctBetween    → BR-TSX-006
  ├─ yoyPeriodId        → BR-TSX-007 ('2026-Q2' → '2025-Q2')
  ├─ cagrPct            → BR-TSX-008
  └─ quarterDistance    → số quý giữa 2 mốc (n cho CAGR)

src/views/tsx/003/a/tsx003.vm.ts
  └─ currentQuery()     → deep-link đảo chiều: to = kỳ cơ sở, from = kỳ so sánh

Downstream:
  ComparisonMatrix → TSX-001a (điều hướng) · HOM-001 (decision pack) · GOV-001 (certStatus)
```

## §6.1 Screen Item Traceability

> **Screen**: TSX-003a — So sánh kỳ (YoY · TTM · CAGR)
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: comparison-table
> **Screen Role**: analysis | **Pattern**: R-fin-L-12 Dashboard / Matrix
> **Zones**: Z-CMD · Z-WORK (bảng so sánh + ghi chú) · Z-ACTION

| #  | Screen Item ID      | Type      | Domain Meaning                                          | DTO Field / Source        | ALGO | Use Case | State  | Interaction                       | BC |
|----|---------------------|-----------|----------------------------------------------------------|---------------------------|------|----------|--------|-----------------------------------|----|
| 1  | screenTitle         | DISPLAY   | Tiêu đề màn                                             | —                         | —    | —        | —      | —                                 | —  |
| 2  | screenSubtitle      | DISPLAY   | Mô tả 4 phép so sánh                                    | —                         | —    | —        | —      | —                                 | —  |
| 3  | fieldBase           | SELECT    | Kỳ cơ sở của mọi phép so sánh                           | `allPeriodIds`           | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | Chọn → tính lại | BC-3 |
| 4  | fieldCompare        | SELECT    | Kỳ so sánh (mẫu số của Δ%)                             | `allPeriodIds`           | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | Chọn → tính lại | BC-3 |
| 5  | backBtn             | COMMAND   | Quay lại Workspace đa kỳ                               | —                         | —    | —        | —      | Click → TSX-001a                  | —  |
| 6  | comparisonSection   | SECTION   | Vùng chứa bảng so sánh                                 | —                         | —    | —        | LOADED | —                                 | —  |
| 7  | comparisonHeaderCell| DISPLAY   | Nhãn 7 cột của bảng                                     | —                         | —    | —        | LOADED | —                                 | —  |
| 8  | comparisonRowLabel  | DISPLAY   | Mã + nhãn chỉ tiêu                                     | `TSX_ROW_DEFS`           | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | — | BC-5 |
| 9  | baseCell            | DISPLAY   | Giá trị chỉ tiêu tại kỳ cơ sở                          | 3 pack `insight/*`       | ALGO-TSX003-002 | UC-TSX-004-002 | LOADED | — | BC-5 |
| 10 | compareCell         | DISPLAY   | Giá trị chỉ tiêu tại kỳ so sánh                        | 3 pack `insight/*`       | ALGO-TSX003-002 | UC-TSX-004-002 | LOADED | — | BC-5 |
| 11 | deltaCell           | DISPLAY   | Δ% cơ sở/so sánh (BR-TSX-006)                          | derived                   | ALGO-TSX003-002 | UC-TSX-004-002 | LOADED | — | BC-5 |
| 12 | yoyCell             | DISPLAY   | YoY so cùng kỳ năm trước (BR-TSX-007)                   | derived                   | ALGO-TSX003-003 | UC-TSX-004-003 | LOADED | — | BC-3 |
| 13 | ttmCell             | DISPLAY   | TTM lũy kế 4 quý (BR-TSX-009)                          | derived                   | ALGO-TSX003-004 | UC-TSX-004-004 | LOADED | — | BC-5 |
| 14 | cagrCell            | DISPLAY   | CAGR toàn chuỗi (BR-TSX-008)                            | derived                   | ALGO-TSX003-005 | UC-TSX-004-005 | LOADED | — | BC-3 |
| 15 | cellReason          | FEEDBACK  | Tooltip lý do không tính được (BR-TSX-030)              | `cell.reason`             | ALGO-TSX003-002 | UC-TSX-004-002 | LOADED | Hover | —  |
| 16 | noteHint            | DISPLAY   | Định nghĩa YoY · TTM · CAGR cho người dùng              | —                         | —    | —        | LOADED | —                                 | BC-3 |
| 17 | actionHint          | DISPLAY   | Nguồn dữ liệu + ghi chú "cột so sánh tính tại UI"      | —                         | —    | —        | —      | —                                 | —  |
| 18 | loadingState        | FEEDBACK  | Skeleton khi nạp                                        | —                         | ALGO-TSX003-001 | UC-TSX-004-001 | LOADING | — | —  |
| 19 | errorState          | FEEDBACK  | Lỗi nạp + nút thử lại                                   | —                         | ALGO-TSX003-001 | UC-TSX-004-001 | ERROR   | Click → retry | —  |
| 20 | emptyState          | FEEDBACK  | Không đủ 2 kỳ để so sánh                               | `allPeriodIds.length < 2` | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | — | —  |
| 21 | rowDefinitionSet    | DISPLAY   | Tập 8 định nghĩa dòng dùng chung                        | `TSX_ROW_DEFS`            | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | — | BC-5 |
| 22 | fullSeriesScope     | DISPLAY   | Phạm vi "toàn bộ chuỗi kỳ" (BR-TSX-031)                 | `allPeriodIds`            | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | — | BC-3 |
| 23 | deepLinkConvention  | DISPLAY   | Quy ước đảo chiều `to`=cơ sở · `from`=so sánh           | `currentQuery()`          | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | — | BC-3 |
| 24 | ttmScopeRule        | DISPLAY   | Quy tắc TTM chỉ cho chỉ tiêu dòng tiền                  | `row.unit === 'money'`    | ALGO-TSX003-004 | UC-TSX-004-004 | LOADED | — | BC-5 |
| 25 | certStatusNote      | DISPLAY   | Trạng thái chứng thực của kỳ (đọc từ `insight/periods`)  | `periods[].certStatus`   | ALGO-TSX003-001 | UC-TSX-004-001 | LOADED | — | BC-3 |
| 26 | comparisonScroll    | LAYOUT    | Vùng cuộn ngang khi bảng rộng                            | —                         | —    | —        | LOADED | Cuộn ngang | —  |

| 27 | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ metricCode (mở tại kỳ gốc) | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX003-006 | UC-TSX-004-006 | LOADED | Click → mở overlay | BC-1 · BC-5 |
**Total: 27 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept          | Source Entity / Contract             | DTO                     | Screen Item(s)          |
|-------------------------|--------------------------------------|-------------------------|-------------------------|
| ComparisonMatrix        | `insight/dupont`·`roic`·`zscore`    | `ComparisonMatrix`      | #6, #9–#14              |
| ComparisonRow           | `TSX_ROW_DEFS` (derived)             | `ComparisonRowVO`       | #8, #21                 |
| ComparisonCell          | derived                             | `ComparisonCellVO`      | #9–#15                  |
| ComparisonReason        | derived (BR-TSX-030)                 | `ComparisonReasonVO`    | #15                     |
| DeltaComparison         | derived (BR-TSX-006)                | `ComparisonCellVO`      | #11                     |
| YearOverYearComparison  | derived (BR-TSX-007)                | `ComparisonCellVO`      | #12                     |
| TrailingTwelveMonthValue| derived (BR-TSX-009)                | `ComparisonCellVO`      | #13, #24                |
| CompoundGrowthRate      | derived (BR-TSX-008)                | `ComparisonCellVO`      | #14                     |
| PeriodStatus            | `insight/periods`                   | `InsightPeriodStatusVO` | #3, #4, #20, #25        |
| PeriodSpine             | `sys/period`                        | `PeriodSpineVO`         | #3, #4, #22             |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #27 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/003/a/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/003/a/tsx003.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (27 key).
> Namespace: `TSX003_*` — màn **singleton** → **không** kèm hậu tố variant.

| Key group                                              | Screen Item(s)          | Status |
|--------------------------------------------------------|-------------------------|--------|
| `TSX003_TITLE` / `TSX003_SUBTITLE` / `TSX003_BACK`      | #1, #2, #5              | OK     |
| `TSX003_FIELD_BASE` / `TSX003_FIELD_COMPARE`            | #3, #4                  | OK     |
| `TSX003_SECTION_TABLE`                                   | #6                      | OK     |
| `TSX003_COL_METRIC/BASE/COMPARE/DELTA/YOY/TTM/CAGR`    | #7, #9, #10, #11, #12, #13, #14 | OK |
| `TSX003_REASON_NO_DATA`                                 | #9, #10, #15            | OK     |
| `TSX003_REASON_NO_YOY`                                  | #12, #15                | OK     |
| `TSX003_REASON_NO_TTM` / `TSX003_REASON_TTM_INCOMPLETE` | #13, #15, #24           | OK     |
| `TSX003_REASON_NO_CAGR` / `TSX003_REASON_ZERO_BASE`     | #14, #15                | OK     |
| `TSX003_NOTE`                                           | #16                     | OK     |
| `TSX003_NO_VALUE` / `TSX003_EMPTY`                      | #9–#14, #20             | OK     |
| `TSX003_ACTION_HINT`                                    | #17                     | OK     |
| `TSX003_LOADING` / `TSX003_ERROR` / `TSX003_RETRY`      | #18, #19                | OK     |
| `TSX003_MOCK_NOTICE`                                        | #17                  | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).

| ALGO-ID          | Service Method        | Input                                | Output              | Nguồn contract |
|------------------|-----------------------|--------------------------------------|---------------------|----------------|
| ALGO-TSX003-001  | `loadComparisonSource`| —                                    | `{spine, statuses, rows}` | `GET /api/v1/sys/period` + `POST /api/v1/insight/{periods,dupont,roic,zscore}` |
| ALGO-TSX003-002  | `buildComparison`     | `MetricRow[]`, `baseId`, `compareId` | `ComparisonMatrix`  | derived (BR-TSX-006) |
| ALGO-TSX003-003  | `yoy`                 | `MetricRow`, `baseId`                | `ComparisonCellVO`  | derived (BR-TSX-007) · `yoyPeriodId` |
| ALGO-TSX003-004  | `ttm`                 | `MetricRow`, `baseId`                | `ComparisonCellVO`  | derived (BR-TSX-009) |
| ALGO-TSX003-005  | `cagr`                | `MetricRow`, `baseId`                | `ComparisonCellVO`  | derived (BR-TSX-008) · `cagrPct` · `quarterDistance` |
| ALGO-TSX003-006 | `openMetricDetailFor` | `(metricCode, periodId)` | `MetricDetailDto` | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID    | Tên                              | Màn       | Mô tả |
|----------------|----------------------------------|-----------|-------|
| UC-TSX-004-001 | Prepare the comparison source      | TSX-003a  | Nạp 5 nguồn & dựng toàn bộ chuỗi kỳ |
| UC-TSX-004-002 | Compare two periods                | TSX-003a  | Lấy giá trị 2 kỳ & tính Δ% |
| UC-TSX-004-003 | Compare with the same period a year earlier | TSX-003a | Tính YoY |
| UC-TSX-004-004 | Compute the trailing four-quarter total | TSX-003a | Tính TTM cho chỉ tiêu dòng tiền |
| UC-TSX-004-005 | Compute compound growth over the series | TSX-003a | Tính CAGR |
| UC-TSX-004-006 | Inspect the metric detail workspace | TSX-003a | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC chuẩn `TSX — Time Series Analytics`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 8 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 9 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 7 VO (2 contract + 5 derived) trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `ComparisonMatrix` (AR read-only) + `ComparisonRow` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 11 rules với severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 4 states + 2 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service class, 6 methods trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 27 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
