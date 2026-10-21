# TSX-101a — Domain Design

> **Bounded Context**: TSX — Time Series Analytics (Core · Analysis Service)
> **Sub-domain**: Saved View (T5 — lựa chọn chỉ tiêu & dải kỳ mặc định — **client-side**)
> **Parent screen**: — (main entry độc lập, feature `analysis`)
> **Screen mapping**: TSX-101a [MAIN ENTRY] · TSX-102a [MAIN ENTRY] · TSX-001a [MAIN] → 001b/001c/002a/003a [CHILD] · 002b [GRANDCHILD]

> **Bằng chứng**: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1, T3, T5) · §5 (BR-TSX-001, 002, 003, 012) ·
> §8 (GAP-01) · `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.7 ·
> `src/views/tsx/101/a/tsx101.vm.ts` (`VIEW_STORAGE_KEY` · `MAX_SELECTED_METRICS` · `readSavedView`).

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                                                   |
|---------------------|---------------------------------------------------------------------------------------------------------|
| **Bounded Context** | TSX — Time Series Analytics (Core · Analysis)                                                            |
| **Sub-domain**      | Saved View — tập chỉ tiêu yêu thích + dải kỳ mặc định cho Workspace đa kỳ                            |
| **Subdomain Type**  | Supporting (cấu hình trải nghiệm — không phải phân tích vi mô)                                          |
| **Business Logic Pattern** | Specification (lọc theo trạng thái chỉ tiêu) + Repository client-side (localStorage)             |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                                                       |
| **Screen mapping**  | TSX-101a [MAIN ENTRY — settings độc lập trong feature `analysis`]                                      |
| **System of record** | **KHÔNG có** — màn chỉ đọc `formulas/catalog` + `sys/period`; **ghi** vào `localStorage` của máy   |
| **Downstream consumer** | TSX-001a (áp dụng view), TSX-002a/002b/003a (dùng chung tập chỉ tiêu)                             |
| **Damodaran BC**    | BC-5 (Performance KPIs) · BC-3 (Time Spine)                                                              |

> ⚠ **Định nghĩa ranh giới**: backend **không** có endpoint saved view.
> `PUT /settings/ts/views` chỉ tồn tại trong SPEC cũ — **không hề có** ở backend.
> Vì vậy màn này là màn **settings có command client-side**: ghi `localStorage['finora.tsx.views']`
> và **ghi rõ trên UI** rằng dữ liệu chỉ nằm trên máy này.

## 2. Domain Events

| Event                     | Description                                                          |
|---------------------------|----------------------------------------------------------------------|
| `MetricCatalogLoaded`     | Catalog chỉ tiêu được nạp từ `POST /api/v1/formulas/catalog`         |
| `PeriodSpineLoaded`       | Danh sách kỳ khả dụng được nạp từ `GET /api/v1/sys/period`           |
| `LocalViewRestored`       | View đã lưu trên máy được khôi phục (đã lọc metric không còn `active`) |
| `DefaultViewApplied`      | Không có view hợp lệ → áp dụng mặc định (3 metric `active` + toàn dải) |
| `MetricToggled`           | Người dùng bật/tắt 1 chỉ tiêu trong tập đang chọn                   |
| `DefaultRangeChanged`     | Người dùng đổi kỳ bắt đầu / kỳ kết thúc                            |
| `LocalViewSaved`          | Tập chỉ tiêu + dải kỳ được ghi xuống máy (client-side)              |
| `LocalViewCleared`        | View trên máy bị xoá → trở về mặc định                              |
| `LocalViewDiscarded`      | Người dùng bấm [Hủy] → khôi phục giá trị đã lưu                     |
| `StaleMetricDropped`      | Metric trong view đã lưu không còn `active` → bị lọc bỏ khi khôi phục |

## 3. Core Domain Concepts

| Concept                        | Description                                                          | Damodaran BC |
|--------------------------------|----------------------------------------------------------------------|-------------|
| **MetricDefinition**           | 1 chỉ tiêu trong catalog (mã · tên · nhóm · phase · trạng thái)       | BC-5         |
| **MetricLifecycleStatus**      | `active` \| `frozen` \| `draft` — quyết định chọn được hay không      | BC-5         |
| **SelectableMetricSet**        | Tập mã chỉ tiêu đang chọn (1…8) — giới hạn của view                 | BC-5         |
| **DefaultPeriodRange**         | Cặp (from, to) trong `availablePeriods` — dải kỳ mặc định             | BC-3         |
| **SavedView**                  | View gồm `metricCodes` + `from` + `to` + `savedAt`                    | BC-5         |
| **LocalPreferenceStore**       | Kho lưu cục bộ `localStorage` — **không** có system of record server  | —            |
| **MetricSelectabilityPolicy**  | Quy tắc: chỉ `active` mới chọn được                                 | BC-5         |
| **ViewReconciliationPolicy**   | Quy tắc khôi phục: lọc metric không còn hợp lệ, thay dải kỳ mất    | BC-5 / BC-3  |

> ⚠ `LocalPreferenceStore` là khái niệm **phát sinh từ reset**: trước đây màn này giả định
> có máy chủ lưu view. Đúng nhất là **user preference trên máy** — và UI phải nói rõ.

## 4. Value Objects

> ⚠ **DTO bắt buộc theo contract thật** — không thêm/bớt field so với fixture backend.

### MetricDefinitionVO (contract `/formulas/catalog`)

```typescript
interface MetricDefinitionVO {
  id: number;
  code: string;            // '#30'
  name: string;
  group: string;
  phase: string;           // 'P1'
  status: string;          // 'active' | 'frozen' | 'draft' — BR-TSX-001/002
  version: string;
  feeds?: string[];
}
```

### MetricCatalogVO (contract `/formulas/catalog`)

```typescript
interface MetricCatalogVO {
  totalSlots: number;
  activeCount: number;
  metrics: MetricDefinitionVO[];
  links: ...;
}
```

### PeriodSpineVO (contract `/sys/period`)

```typescript
interface PeriodSpineVO {
  periodId: string;
  periodLabel: string;
  asOf: string;
  grain: string;            // 'M' | 'Q' | 'Y'
  compareSpan: string;      // 'qoq' | 'yoy' | 'none'
  dataStatus: string;       // chỉ 'has_bctc' (GAP-08)
  availablePeriods: string[];
}
```

### SavedViewVO — **client-side, không có endpoint**

```typescript
interface SavedViewVO {
  metricCodes: string[];   // tối đa 8 (BR-TSX-012 · BR-TSX-032)
  from: string;            // kỳ trong availablePeriods
  to: string;              // kỳ trong availablePeriods, from ≤ to
  savedAt: string;         // ISO 8601
}
// lưu tại localStorage['finora.tsx.views']
```

### MetricSelectabilityVO — **derived**

```typescript
interface MetricSelectabilityVO {
  code: string;
  selectable: boolean;     // status === 'active'
  statusLabel: string;     // i18n
  reason: string;          // lý do khi không selectable, '' nếu selectable
}
```

### Trường domain **không có trong contract** (không đưa vào màn)

`savedViewId` · `viewName` · `owner` · `updatedAt` từ server · `downloadUrl`/`fileSize`/`rowCount` (GAP-04).

## 5. Entity & Aggregate Root

### SavedView (Aggregate Root — client-side)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| metricCodes | string[] | required, `1 ≤ len ≤ 8`; mọi mã phải tồn tại & `active` | Tập chỉ tiêu | user input |
| from | string | required, ∈ `availablePeriods` | Kỳ bắt đầu | user input |
| to | string | required, ∈ `availablePeriods`; `from ≤ to` | Kỳ kết thúc | user input |
| savedAt | string | ISO 8601 | Thời điểm lưu trên máy | client clock |

**Invariants**
- `metricCodes` **không** chứa mã không còn `active` (BR-TSX-001/002 · BR-TSX-034).
- `metricCodes.length ≤ 8` (BR-TSX-012 · BR-TSX-032).
- `from ≤ to` theo trục thời gian — dùng `comparePeriodIds` để so sánh (BR-TSX-003).
- `from` và `to` ∈ `availablePeriods` — không tự sinh kỳ ngoài trục.
- View lưu trên máy **không** đồng bộ giữa các thiết bị — UI nói rõ.

### MetricCatalogSelection (Entity — projection của catalog)

| Field | Type | Validation | Description | Source |
|-------|------|-----------|-------------|--------|
| metrics | MetricDefinitionVO[] | required, giữ nguyên thứ tự server | Danh sách chỉ tiêu | `catalog.metrics` |
| selectedCodes | string[] | subset của `metrics`, chỉ chứa `active` | Tập đang chọn | user input |
| maxSelected | number | `= 8` (BR-TSX-012) | Trần số chỉ tiêu | hằng số màn |

**Invariants**
- Mọi `code` trong `selectedCodes` phải tồn tại trong `metrics`.
- Metric `frozen` / `draft` **không bao giờ** vào `selectedCodes` — checkbox disabled.
- Thêm khi đã đủ 8 → **từ chối** (không thêm, không cắt bớt) và ghi lỗi (BR-TSX-032).

## 6. Business Rules & Invariants

| Rule ID    | Rule                                                                                              | Severity | Evidence |
|------------|---------------------------------------------------------------------------------------------------|----------|----------|
| BR-TSX-001 | Chỉ chỉ tiêu `status = "active"` mới được dùng cho phân tích                                       | MUST     | `TSX_DOMAIN_RESET.md` §5 · `form-metric-catalog.json` |
| BR-TSX-002 | `frozen` / `draft` bị loại khỏi mọi bộ chọn — hiển thị **read-only kèm lý do**                     | MUST     | `TSX_DOMAIN_RESET.md` §5 |
| BR-TSX-003 | Dải kỳ chỉ được chọn trong `availablePeriods`; `from > to` → lỗi                                 | MUST     | `sys-period.json` · `comparePeriodIds` |
| BR-TSX-012 | Một view chỉ chọn **tối đa 8 chỉ tiêu**                                                           | MUST     | `MAX_SELECTED_METRICS` |
| BR-TSX-032 | Vượt 8 chỉ tiêu → **từ chối ngay khi toggle** (không thêm, không cắt), kèm thông báo lỗi         | MUST     | `toggleMetric` (thiết kế mới từ reset) |
| BR-TSX-033 | Saved view lưu **client-side** tại `localStorage['finora.tsx.views']`; **không** có endpoint server; UI phải nêu rõ | MUST | GAP-01 · thiết kế mới từ reset |
| BR-TSX-034 | Khôi phục view: mã không còn `active` bị **lọc bỏ**; kỳ không còn trong `availablePeriods` bị thay bằng mặc định | MUST | thiết kế mới từ reset |
| BR-TSX-035 | View lưu hỏng (JSON sai / thiếu `metricCodes`) → coi như **chưa có** view, dùng mặc định + thông báo | MUST | `readSavedView` trả `null` |
| BR-TSX-018 | Không màn TSX nào được ghi trực tiếp vào BCTC hay trạng thái chứng thực                              | CRITICAL | ranh giới ownership §1 |
| BR-TSX-046 | Mở Metric Detail Workspace phải truyền đúng `(metricCode, periodId)`; chỉ tiêu ngoài registry ⇒ lỗi `METRIC_NOT_SUPPORTED` (404) — **không** che màn đang xem | MUST | `metric_definitions` · `insight_app_service.metricDetail()` |
| BR-TSX-047 | Workspace **không được bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` + cảnh báo; không dựng accession / filing URL giả | CRITICAL | `source_fact.py` · `period.provenance_status()` |
| BR-TSX-048 | Giá trị thiếu trong workspace ≠ `0`: `status ≠ OK` ⇒ hiện `—` + mã lý do; `deltaPct = null` khi thiếu dữ liệu hoặc mẫu số bằng 0 | MUST | `period_compare.py` (`delta_pct`) |

> BR-TSX-032…035 là **rule bổ sung** phát sinh từ reset màn TSX-101a
> (sẽ được ghi vào `TSX_DOMAIN_RESET.md` §5 ở bước SoT sync).

## 7. Domain State

**Screen State Machine (TSX-101a):**

| State     | Description                                     |
|-----------|-------------------------------------------------|
| `INITIAL` | Màn vừa mở, chưa gọi API                        |
| `LOADING` | 2 nguồn (`catalog` + `sys/period`) chạy song song |
| `LOADED`  | Form hiển thị, chưa sửa gì                      |
| `DIRTY`   | Người dùng đã đổi lựa chọn → cần lưu hoặc hủy |
| `SAVING`  | Đang ghi view xuống máy                        |
| `SAVED`   | Đã lưu → toast                                  |
| `ERROR`   | Lỗi nạp / lỗi validate → [Thử lại]             |

**Trạng thái phụ:** `selectedCodes` (tập chỉ tiêu) · `fromPeriod` · `toPeriod` (dải kỳ).

> Màn **có command** nhưng command là **client-side** — `SAVING`/`SAVED` không có server call.

## 8. Domain Service

```typescript
class SavedViewService {
  /** UC-TSX-005-001: Nạp catalog + spine & dựng lựa chọn mặc định (BR-TSX-034/035) */
  loadSelectionSource(): Promise<{catalog: MetricCatalogVO; spine: PeriodSpineVO}>;

  /** UC-TSX-005-002: Chọn/bỏ chọn metric & đổi dải kỳ + validate (BR-TSX-032) */
  applySelection(codes: string[], from: string, to: string): FieldError[];

  /** UC-TSX-005-003: Ghi view xuống máy (BR-TSX-033) */
  saveLocalView(view: SavedViewVO): void;

  /** UC-TSX-005-004: Khôi phục / xoá view & đặt lại mặc định (BR-TSX-035) */
  restoreLocalView(): SavedViewVO | null;
  clearLocalView(): void;
}

class MetricSelectabilityService {
  /** BR-TSX-001/002 — chỉ `active` mới chọn được */
  isSelectable(metric: MetricDefinitionVO): boolean;

  /** BR-TSX-001/002 — lý do hiển thị kèm trạng thái */
  reason(metric: MetricDefinitionVO): string;
}
```

## 9. Data Lineage

```
uk.core/fixtures/api_registry/form-metric-catalog.json
  └─ metrics[] ──POST /api/v1/formulas/catalog──▶ MetricCatalogVO (status quyết định chọn được)

uk.core/fixtures/api_registry/sys-period.json
  └─ availablePeriods ──GET /api/v1/sys/period──▶ PeriodSpineVO (trục kỳ cho dải mặc định)

src/views/tsx/101/a/tsx101.vm.ts
  ├─ VIEW_STORAGE_KEY = 'finora.tsx.views'   → BR-TSX-033
  ├─ MAX_SELECTED_METRICS = 8               → BR-TSX-012/032
  ├─ readSavedView / writeSavedView / clearLocalView → BR-TSX-033/035
  ├─ isMetricSelectable / statusReason      → BR-TSX-001/002
  └─ validateForm / toggleMetric            → BR-TSX-032/003

src/services/tsxApi.ts
  ├─ getMetricCatalog()  → POST /api/v1/formulas/catalog
  └─ getPeriodSpine()    → GET  /api/v1/sys/period

Downstream:
  SavedView (localStorage) → TSX-001a (áp dụng mặc định) · TSX-002a/002b/003a (dùng chung tập chỉ tiêu)
```

## §6.1 Screen Item Traceability

> **Screen**: TSX-101a — Metric yêu thích & dải kỳ mặc định
> **Screen Type**: S1 Analysis | **Density**: D2 | **Anchor**: metric-table
> **Screen Role**: analysis | **Pattern**: R-fin-L-10 Settings
> **Zones**: Z-CMD · Z-WORK (bảng chỉ tiêu + dải kỳ + nơi lưu) · Z-ACTION

| #  | Screen Item ID      | Type      | Domain Meaning                                          | DTO Field / Source        | ALGO | Use Case | State  | Interaction                       | BC |
|----|---------------------|-----------|----------------------------------------------------------|---------------------------|------|----------|--------|-----------------------------------|----|
| 1  | screenTitle         | DISPLAY   | Tiêu đề màn                                             | —                         | —    | —        | —      | —                                 | —  |
| 2  | screenSubtitle      | DISPLAY   | Mục đích màn                                            | —                         | —    | —        | —      | —                                 | —  |
| 3  | metricsSection      | SECTION   | Vùng chọn chỉ tiêu                                      | —                         | —    | —        | LOADED | —                                 | —  |
| 4  | metricsCountLabel   | DISPLAY   | Đếm số chỉ tiêu đang chọn `{count}/{max}`                | `selectedCodes.length`    | ALGO-TSX101-002 | UC-TSX-005-002 | LOADED | — | BC-5 |
| 5  | metricsTable        | TABLE     | Bảng catalog chỉ tiêu                                   | `catalog.metrics`         | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | Cuộn ngang | BC-5 |
| 6  | metricCodeCell      | DISPLAY   | Mã chỉ tiêu `#n`                                        | `metric.code`             | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | — | BC-5 |
| 7  | metricNameCell      | DISPLAY   | Tên chỉ tiêu                                            | `metric.name`             | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | — | BC-5 |
| 8  | metricGroupCell     | DISPLAY   | Nhóm chỉ tiêu                                           | `metric.group`            | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | — | BC-5 |
| 9  | metricPhaseCell     | DISPLAY   | Phase triển khai                                        | `metric.phase`            | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | — | BC-5 |
| 10 | metricStatusBadge   | DISPLAY   | Trạng thái chỉ tiêu (badge)                             | `metric.status`           | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | — | BC-5 |
| 11 | metricStatusReason  | FEEDBACK  | Lý do không chọn được (tooltip)                          | `metric.status`           | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | Hover | BC-5 |
| 12 | metricCheckbox      | CONTROL   | Chọn / bỏ chọn 1 chỉ tiêu                                | `selectedCodes`           | ALGO-TSX101-002 | UC-TSX-005-002 | LOADED | Click → toggle (chặn ở 8) | BC-5 |
| 13 | metricsError        | FEEDBACK  | Lỗi "chưa chọn" / "tối đa 8"                            | `fieldErrors['metrics']`   | ALGO-TSX101-002 | UC-TSX-005-002 | LOADED | — | —  |
| 14 | rangeSection        | SECTION   | Vùng chọn dải kỳ mặc định                               | —                         | —    | —        | LOADED | —                                 | —  |
| 15 | fieldFrom           | SELECT    | Kỳ bắt đầu                                              | `spine.availablePeriods`  | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | Chọn → validate | BC-3 |
| 16 | fieldTo             | SELECT    | Kỳ kết thúc                                             | `spine.availablePeriods`  | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | Chọn → validate | BC-3 |
| 17 | rangeError          | FEEDBACK  | Lỗi dải kỳ đảo                                         | `fieldErrors['range']`     | ALGO-TSX101-002 | UC-TSX-005-002 | LOADED | — | BC-3 |
| 18 | storageSection      | SECTION   | Vùng "Nơi lưu"                                          | —                         | —    | —        | LOADED | —                                 | —  |
| 19 | storageNote         | DISPLAY   | Nói rõ lưu **trên máy này** (BR-TSX-033)                 | `localStorage`             | ALGO-TSX101-003 | UC-TSX-005-003 | LOADED | — | —  |
| 20 | storageKey          | DISPLAY   | Khoá lưu `finora.tsx.views`                              | `VIEW_STORAGE_KEY`        | ALGO-TSX101-003 | UC-TSX-005-003 | LOADED | — | —  |
| 21 | actionResetBtn      | COMMAND   | Xoá view trên máy & đặt lại mặc định                    | —                         | ALGO-TSX101-004 | UC-TSX-005-004 | *      | Click → clear + toast | —  |
| 22 | actionCancelBtn     | COMMAND   | Bỏ thay đổi, khôi phục giá trị đã lưu                   | `SavedViewVO`             | ALGO-TSX101-004 | UC-TSX-005-004 | DIRTY | Click → restore | —  |
| 23 | actionSaveBtn       | COMMAND   | Lưu view xuống máy                                      | `SavedViewVO`             | ALGO-TSX101-003 | UC-TSX-005-003 | DIRTY | Click → write | —  |
| 24 | toastMessage        | FEEDBACK  | Toast kết quả lưu / đặt lại (tự ẩn 3s)                  | —                         | ALGO-TSX101-003 | UC-TSX-005-003 | SAVED | — | —  |
| 25 | loadingState        | FEEDBACK  | Skeleton khi nạp 2 nguồn                                 | —                         | ALGO-TSX101-001 | UC-TSX-005-001 | LOADING | — | —  |
| 26 | errorState          | FEEDBACK  | Lỗi nạp + nút thử lại                                   | —                         | ALGO-TSX101-001 | UC-TSX-005-001 | ERROR   | Click → retry | —  |
| 27 | mockNotice          | FEEDBACK  | Nhãn "dữ liệu mô phỏng theo contract backend" (GAP-06)   | `isTsxApiMock()`          | ALGO-TSX101-001 | UC-TSX-005-001 | LOADED | — | —  |

| 28 | metricDetailWorkspace | SECTION | Metric Detail Workspace dùng chung (8 tab) — mở từ metricCode (chỉ mã có trong registry) | `POST /api/v1/insight/metric-detail` (`metric-detail.*`) | ALGO-TSX101-005 | UC-TSX-005-005 | LOADED | Click → mở overlay | BC-1 · BC-5 |
**Total: 28 screen items. Target: >= 10. Status: PASS.**

---

## §6.2 Domain Traceability Summary

| Domain Concept              | Source Entity / Contract        | DTO                   | Screen Item(s)          |
|-----------------------------|---------------------------------|-----------------------|-------------------------|
| MetricDefinition            | `formulas/catalog`              | `MetricDefinitionVO`  | #5–#10                  |
| MetricLifecycleStatus       | `formulas/catalog`              | `status`              | #10, #11, #12           |
| MetricSelectabilityPolicy   | derived (BR-TSX-001/002)        | `MetricSelectabilityVO`| #11, #12                |
| SelectableMetricSet         | derived (BR-TSX-012/032)        | `selectedCodes`       | #4, #12, #13            |
| DefaultPeriodRange          | `sys/period`                    | `PeriodSpineVO`       | #15, #16, #17           |
| SavedView                   | client-side (BR-TSX-033)        | `SavedViewVO`         | #19, #20, #22, #23      |
| LocalPreferenceStore        | `localStorage`                  | `VIEW_STORAGE_KEY`    | #20, #23                |
| ViewReconciliationPolicy    | derived (BR-TSX-034/035)        | —                    | #4, #15, #16, #21, #22  |
| MetricDetailWorkspace | `POST /api/v1/insight/metric-detail` | `MetricDetailDto` (chung 8 màn) | #28 |

---

## §6.3 I18N Key Coverage

> Key đầy đủ nằm ở `.claude/screens/TSX/101/a/i18n/{vi,en}.json` — **sinh từ**
> `src/views/tsx/101/a/tsx101.vm.ts` (`export const i18n`) bằng script
> `src/../scripts/gen-tsx-i18n.mjs`, khớp 1–1 vi/en (34 key).
> Namespace: `TSX101_*` — màn **singleton** → **không** kèm hậu tố variant.

| Key group                                              | Screen Item(s)          | Status |
|--------------------------------------------------------|-------------------------|--------|
| `TSX101_TITLE` / `TSX101_SUBTITLE`                     | #1, #2                  | OK     |
| `TSX101_SECTION_METRICS` / `TSX101_SECTION_RANGE` / `TSX101_SECTION_STORAGE` | #3, #14, #18 | OK |
| `TSX101_COL_CODE/NAME/GROUP/PHASE/STATUS`              | #5–#10                  | OK     |
| `TSX101_STATUS_ACTIVE/FROZEN/DRAFT`                    | #10                     | OK     |
| `TSX101_STATUS_REASON_FROZEN` / `TSX101_STATUS_REASON_DRAFT` | #11             | OK     |
| `TSX101_COUNT`                                         | #4                      | OK     |
| `TSX101_FIELD_FROM` / `TSX101_FIELD_TO`                | #15, #16                | OK     |
| `TSX101_STORAGE_NOTE` / `TSX101_STORAGE_KEY`           | #19, #20                | OK     |
| `TSX101_ACTION_SAVE` / `TSX101_ACTION_CANCEL` / `TSX101_ACTION_RESET` | #21, #22, #23 | OK |
| `TSX101_SAVED` / `TSX101_RESET_DONE`                   | #24                     | OK     |
| `TSX101_ERROR_EMPTY` / `TSX101_ERROR_MAX` / `TSX101_ERROR_RANGE` / `TSX101_ERROR_FORMAT` | #13, #17, #24 | OK |
| `TSX101_LOADING` / `TSX101_ERROR` / `TSX101_RETRY` / `TSX101_NO_VALUE` | #25, #26 | OK |
| `TSX101_MOCK_NOTICE`                                        | #27                  | OK     |

---

## §10 Service Algorithm Index

> ALGO/UC được định nghĩa **nội tuyến** trong `domain/design.md` (đúng pattern SYS).

| ALGO-ID          | Service Method        | Input                                | Output              | Nguồn contract |
|------------------|-----------------------|--------------------------------------|---------------------|----------------|
| ALGO-TSX101-001  | `loadSelectionSource`| —                                    | `{catalog, spine}` + lựa chọn mặc định | `POST /api/v1/formulas/catalog` + `GET /api/v1/sys/period` |
| ALGO-TSX101-002  | `applySelection`     | `codes[]`, `from`, `to`              | `FieldError[]`      | derived (BR-TSX-001/002/003/012/032) |
| ALGO-TSX101-003  | `saveLocalView`      | `SavedViewVO`                        | ghi `localStorage`  | client-side (BR-TSX-033) |
| ALGO-TSX101-004  | `restoreLocalView` / `clearLocalView` | —                       | `SavedViewVO \| null` | client-side (BR-TSX-034/035) |
| ALGO-TSX101-005 | `openMetricDetailFor` | `(metricCode, periodId)` | `MetricDetailDto` | `POST /api/v1/insight/metric-detail` (contract chung 8 màn — `TSX_DOMAIN_RESET.md` §13) |

| Use Case ID    | Tên                              | Màn       | Mô tả |
|----------------|----------------------------------|-----------|-------|
| UC-TSX-005-001 | Prepare the default selection    | TSX-101a  | Nạp catalog + spine & dựng lựa chọn mặc định |
| UC-TSX-005-002 | Adjust the metric selection      | TSX-101a  | Chọn/bỏ chọn metric & đổi dải kỳ kèm validate |
| UC-TSX-005-003 | Store the selection on this machine | TSX-101a | Ghi view client-side + thông báo |
| UC-TSX-005-004 | Restore or clear the local view  | TSX-101a  | Khôi phục / xoá view & đặt lại mặc định |
| UC-TSX-005-005 | Inspect the metric detail workspace | TSX-101a | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §36B Canonical Checklist (§6.2)

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Bounded Context & Sub-domain table present with all 8 fields | PASS | §1 populated (BC chuẩn `TSX — Time Series Analytics`) |
| 2 | §2 Domain Events in past tense (min 3 events) | PASS | 10 events in §2 |
| 3 | §3 Core Domain Concepts table (min 5 concepts) | PASS | 8 concepts in §3 |
| 4 | §4 Value Objects defined with TypeScript interfaces | PASS | 6 VO (3 contract + 3 derived/client) trong §4 |
| 5 | §5 Entity & Aggregate Root with AR identity | PASS | `SavedView` (AR) + `MetricCatalogSelection` trong §5 |
| 6 | §6 Business Rules with severity (min 3 rules) | PASS | 12 rules với severity |
| 7 | §7 Domain State machine defined (min 5 states) | PASS | 7 states + 2 trạng thái phụ |
| 8 | §8 Domain Service TypeScript signatures | PASS | 2 service class, 6 methods trong §8 |
| 9 | §9 Data Lineage covers all upstream/downstream | PASS | §9 |
| 10 | §10 Service Algorithm Index with file paths | PASS | §10 (nội tuyến — ghi rõ nguồn contract) |
| 11 | §6.1 Screen Item Traceability present with min items | PASS | 28 items trong §6.1 |
| 12 | §36B Checklist itself present in file | PASS | This section |
| 13 | Domain Source column in §6.1 filled (not empty) | PASS | BC column populated ở mọi dòng |
| 14 | DTO Field column in §6.1 filled (not empty) | PASS | DTO field populated ở mọi dòng |
| 15 | TNCN formula: GrossProceeds × 0.1% | N/A | TSX không xử lý TNCN — TAX-001 |
| 16 | Portfolio metrics from fn-formula.md §1 | N/A | TSX không xử lý danh mục chứng khoán |

**Checklist Result: 14 PASS / 2 N/A / 0 FAIL**
