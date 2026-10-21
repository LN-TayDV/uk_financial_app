# TSX-101a — Metric yêu thích & dải kỳ mặc định

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Main Entry (Settings / Command)           |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | — (main entry độc lập trong feature `analysis`) |
| **Menu**        | Phân tích đa kỳ → Metric yêu thích & dải kỳ mặc định |
| **Persona chính** | CFO, KTT                              |
| **Priority**    | P2                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-10 Settings             |
| **Bounded Context** | FRM — Formula Registry (Core · Catalog) + SYS (Period Spine) |
| **Damodaran BC** | BC-3 (Time Spine) · BC-5 (Performance KPIs) |
| **Route**       | `/view/tsx/101/a`                        |
| **API**         | `POST /api/v1/formulas/catalog` · `GET /api/v1/sys/period` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1, T3, T5) · §5 (BR-TSX-001, 002, 003, 012) · §8 (GAP-01) |

---

## §1 Mục đích

Chọn **chỉ tiêu yêu thích** (tối đa **8**) và **dải kỳ mặc định** cho Workspace đa kỳ (TSX-001a),
rồi lưu lại làm **mặc định mở app**.

Màn gồm 4 phần:

1. **Chỉ tiêu khả dụng** — bảng catalog (`#mã` · tên · nhóm · phase · trạng thái), chỉ `active`
   mới được chọn (BR-TSX-001/002).
2. **Dải kỳ mặc định** — [Từ kỳ] · [Đến kỳ] từ `sys/period.availablePeriods`.
3. **Nơi lưu** — nhãn tường minh: dữ liệu nằm **trên máy này**, không có máy chủ lưu view.
4. **Thanh hành động** — [Đặt lại] · [Hủy] · [Lưu].

> ⚠ **DOMAIN_GAP-TSX-01 — không có endpoint saved view.**
> `PUT /settings/ts/views` chỉ tồn tại trong SPEC cũ — **không hề có** ở backend.
> → Màn lưu **user preference trên máy** (`localStorage`, khoá `finora.tsx.views`) và **ghi rõ
> trên UI** rằng dữ liệu chỉ nằm trên máy này. Đây là giới hạn thật, không phải lựa chọn thiết kế.

## §2 User story

> Là **KTT**, tôi muốn **đặt sẵn bộ chỉ tiêu và dải kỳ tôi hay xem**,
> để **mỗi lần mở Workspace đa kỳ đã đúng ý mình**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ **sidebar** feature `analysis` → "Metric yêu thích & dải kỳ mặc định",
  hoặc deep-link `/view/tsx/101/a`.
- **Không** yêu cầu tham số bắt buộc.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/101/a` → TSX-101a (không cần param) |
| **Entry point** | **Có** — `isMainEntry: true`, mở trực tiếp từ sidebar feature `analysis` |
| **Phân cấp** | **Không có cha** — `parentScreen` không được khai báo (main entry độc lập) |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `[]` — màn không có cha để quay lại |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Sidebar `analysis` | click "Metric yêu thích & dải kỳ mặc định" | TSX-101a | `router.push({name:'TSX101A'})` |
| TSX-001a | (không có nút trỏ tới) | — | — |
| TSX-101a | [Hủy] / [Lưu] | TSX-001a (tuỳ chọn, theo ngữ cảnh quay lại từ sidebar) | `router.push({name:'TSX001A'})` |

> Màn này **không** có nút quay lại riêng trong Z-CMD — điều hướng quay lại nằm ở
> Z-ACTION sau khi lưu/hủy (theo pattern SYS settings).

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-10 Settings — bảng chọn + form dải kỳ + notice nơi lưu.
> **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-10 Settings.
**Phù hợp vì:** màn là **bảng chọn có điều kiện** (chỉ `active` mới chọn được) + 2 select ngày —
1 pattern bảng là đủ, tab sẽ làm rối quy tắc trạng thái.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | Section chỉ tiêu khả dụng (bảng) · Section dải kỳ mặc định · Section nơi lưu | FP-01, FP-02 | Bảng cuộn ngang |
| Z-ACTION | Bottom | Trạng thái + [Đặt lại] [Hủy] [Lưu] + toast | FP-06 | Toast `role="status"` |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-10 Settings)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Metric yêu thích & dải kỳ mặc định                                                  │
│ Chọn chỉ tiêu và khoảng kỳ mặc định cho Workspace đa kỳ                            │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ Chỉ tiêu khả dụng                                            Đã chọn 3/8 chỉ tiêu  │
│ ┌───┬──────┬────────────────────────┬────────────┬───────┬──────────┐                │
│ │ ☐ │ Mã  │ Tên chỉ tiêu           │ Nhóm       │ Phase │ Trạng thái│               │
│ │ ☑ │ #30  │ ROE (DuPont)           │ BCTC & Ross│ P1    │[Đang dùng]│               │
│ │ ☑ │ #234 │ ROIC                   │ Vốn        │ P1    │[Đang dùng]│               │
│ │ ☑ │ #233 │ Spread ROIC−WACC       │ Vốn        │ P1    │[Đang dùng]│               │
│ │ ☐ │ #141 │ EVA                    │ Vốn        │ P1    │[Đang dùng]│               │
│ │ ☐ │ #1   │ NWC — Vốn lưu động ròng│ Vốn lưu động│ P1  │[Đang dùng]│               │
│ │ ☐ │ #77  │ Chỉ số đang khoá      │ Vốn        │ P1    │[Đã khoá] │ ← disabled     │
│ │ ☐ │ #88  │ Chỉ số bản nháp       │ Vốn        │ P1    │[Bản nháp]│ ← disabled     │
│ └───┴──────┴────────────────────────┴────────────┴───────┴──────────┘                │
│ Dải kỳ mặc định                                                                      │
│ Từ kỳ [2026-Q1 ▾]   Đến kỳ [2026-06 ▾]   ← lấy từ sys/period.availablePeriods    │
│ Nơi lưu                                                                              │
│ Lưu trên máy này (không có máy chủ lưu view).                                        │
│ Khoá lưu trên máy: finora.tsx.views                                                   │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│                                                                    [Đặt lại][Hủy][Lưu] │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 2 nguồn gọi **song song** khi mount (`formulas/catalog` + `sys/period`).
- Mặc định khi **chưa** có view đã lưu: chọn **3** metric `active` đầu tiên + toàn bộ dải kỳ.
- Khi **đã** có view đã lưu: khôi phục, **lọc bỏ** metric không còn `active` (đã bị khoá).
- Metric `frozen` / `draft` → checkbox **disabled** + `title` giải thích lý do (BR-TSX-002).
- Chọn vượt **8** metric → chặn ngay khi toggle (không cho thêm) + hiện lỗi (BR-TSX-012).
- [Hủy] chỉ bật khi `hasChanges` → khôi phục giá trị đã lưu.
- [Lưu] bật khi `canSave` (≥ 1 metric, ≤ 8 metric, dải hợp lệ, không đang SAVING).
- Toast tự ẩn sau **3 giây**, `role="status"`.
- Màn hiện **toast** "Đã lưu lựa chọn trên máy này" — nhấn mạnh tính chất client-side.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| metricsSection | Z-WORK | section | ✓ | L | LOADED |
| metricsCountLabel | Z-WORK | hint | ✓ | S | LOADED — `{count}/{max}` |
| metricsTable | Z-WORK | table | ✓ | L | LOADED |
| metricsCheckbox | Z-WORK | checkbox | ✓ | S | chỉ `active` |
| metricsStatusBadge | Z-WORK | badge | ✓ | S | mỗi dòng |
| metricsStatusReason | Z-WORK | tooltip | — | S | `frozen` / `draft` |
| metricsError | Z-WORK | text | — | M | validate lỗi |
| rangeSection | Z-WORK | section | ✓ | M | LOADED |
| fieldFrom | Z-WORK | select | ✓ | S | LOADED |
| fieldTo | Z-WORK | select | ✓ | S | LOADED |
| rangeError | Z-WORK | text | — | M | validate lỗi |
| storageSection | Z-WORK | section | ✓ | M | LOADED |
| storageNote | Z-WORK | text | ✓ | M | LOADED — nói rõ client-side |
| storageKey | Z-WORK | hint | ✓ | S | LOADED — khoá localStorage |
| actionResetBtn | Z-ACTION | [GHO] | ✓ | S | always |
| actionCancelBtn | Z-ACTION | [DES] | ✓ | S | `hasChanges` |
| actionSaveBtn | Z-ACTION | [PRI] | ✓ | S | `canSave` |
| toastMessage | Z-ACTION | toast | — | M | sau khi lưu / đặt lại |
| mockNotice | Z-ACTION | text | — | M | hiển thị khi API đang ở chế độ mock (GAP-06) |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR **và** chưa có catalog |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | LOADED · mã có trong registry workspace |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getMetricCatalog()` + `getPeriodSpine()` (song song) | ALGO-TSX101-001 | INITIAL → LOADING → LOADED | TSX101_LOADING |
| metricsCheckbox | change | toggle + validate | ALGO-TSX101-002 | LOADED → DIRTY | TSX101_ERROR_MAX / _EMPTY |
| fieldFrom / fieldTo | change | set range + validate | ALGO-TSX101-002 | LOADED → DIRTY | TSX101_ERROR_RANGE |
| actionSaveBtn | click | `writeSavedView()` (localStorage) | ALGO-TSX101-003 | DIRTY → SAVING → SAVED | TSX101_SAVED |
| actionCancelBtn | click | khôi phục từ view đã lưu | ALGO-TSX101-004 | DIRTY → LOADED | — |
| actionResetBtn | click | `clearSavedView()` + đặt lại mặc định | ALGO-TSX101-004 | * → LOADED | TSX101_RESET_DONE |
| retry | click | reload | ALGO-TSX101-001 | LOADING → LOADED | TSX101_RETRY |
| metricCode (click) | click | `openMetricDetailFor(metricCode, periodId)` → `POST /api/v1/insight/metric-detail` | ALGO-TSX101-005 | mở Metric Detail Workspace (overlay) | TSX101A_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Không có endpoint saved view | backend không có `PUT /settings/ts/views` (GAP-01) | Lưu client-side, nhãn "Lưu trên máy này" | Ghi rõ khoá `finora.tsx.views` |
| `localStorage` bị chặn | private mode / policy | Ghi bỏ qua im lặng, **không** làm hỏng luồng chính | `try/catch` trong `writeSavedView` |
| View đã lưu bị hỏng (JSON sai) | `JSON.parse` lỗi hoặc thiếu `metricCodes` | Coi như **chưa có** view → dùng mặc định | `readSavedView()` trả `null` |
| Metric đã lưu không còn `active` | catalog thay đổi sau khi lưu | Bị lọc bỏ khi khôi phục | Đồng bộ với `BR-TSX-001` |
| Chọn > 8 metric | giới hạn thiết kế (BR-TSX-012) | Chặn ngay khi toggle + hiện lỗi | Nút [Lưu] disabled |
| Dải kỳ đảo | `from > to` | Lỗi "Dải kỳ không hợp lệ…" | Nút [Lưu] disabled |
| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |
| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |
| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| metricsSection · metricsTable · metricsCountLabel | ALGO-TSX101-001 | Nạp catalog + spine & dựng mặc định |
| metricsCheckbox · fieldFrom · fieldTo | ALGO-TSX101-002 | Chọn metric & dải kỳ + validate |
| actionSaveBtn | ALGO-TSX101-003 | Ghi view lên máy (`localStorage`) |
| actionCancelBtn · actionResetBtn | ALGO-TSX101-004 | Khôi phục / xoá view & đặt lại mặc định |
| metricCode (chỉ mã có trong registry) | ALGO-TSX101-005 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Mã | table cell | — | `catalog.metrics[].code` |
| F2 | Tên chỉ tiêu | table cell | — | `catalog.metrics[].name` |
| F3 | Nhóm | table cell | — | `catalog.metrics[].group` |
| F4 | Phase | table cell | — | `catalog.metrics[].phase` |
| F5 | Trạng thái | badge | — | `catalog.metrics[].status` → `active`/`frozen`/`draft` |
| F6 | Từ kỳ | select | ✓ | `sys/period.availablePeriods` |
| F7 | Đến kỳ | select | ✓ | `sys/period.availablePeriods` · BR-TSX-003 |

> ⚠ **Không** có cột `version` / `feeds` trong bảng — chúng tồn tại trong DTO nhưng không cần thiết
> cho thao tác chọn; màn chỉ hiện những gì quyết định được chọn hay không (`status`).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp catalog & period spine | query | `POST /api/v1/formulas/catalog` + `GET /api/v1/sys/period` | mount / retry | LOADING → LOADED |
| A2 | Chọn / bỏ chọn metric | ui | — | LOADED | Cập nhật tập chỉ tiêu, state → DIRTY |
| A3 | Đổi dải kỳ | ui | — | LOADED | Cập nhật dải, state → DIRTY |
| A4 | Lưu | command (client-side) | `localStorage['finora.tsx.views']` | `canSave` | SAVING → SAVED + toast |
| A5 | Hủy | command (client-side) | đọc lại `localStorage` | `hasChanges` | → LOADED |
| A6 | Đặt lại | command (client-side) | `localStorage.removeItem` | always | → LOADED + toast |
| A7 | Thử lại | retry | A1 | ERROR | LOADING → LOADED |
| A8 | Mở chi tiết chỉ tiêu | query | `POST /api/v1/insight/metric-detail` | LOADED | Mở Metric Detail Workspace dùng chung 8 màn — BR-TSX-046…048 |

> A4/A5/A6 là **client-side** — không phải command API. Được nêu rõ trong section "Nơi lưu".

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
// POST /api/v1/formulas/catalog — body rỗng
interface MetricCatalogRequest {}
```

### 7.2 Result DTO

```typescript
interface MetricDef {
  id: number;
  code: string;                // '#30'
  name: string;
  group: string;
  phase: string;               // 'P1'
  status: string;              // 'active' | 'frozen' | 'draft' — BR-TSX-001/002
  version: string;
  feeds?: string[];
}

interface MetricCatalog {
  totalSlots: number;
  activeCount: number;
  metrics: MetricDef[];
  links: ...;
}

interface PeriodSpine {
  periodId: string;
  periodLabel: string;
  asOf: string;
  grain: string;
  compareSpan: string;
  dataStatus: string;
  availablePeriods: string[];
}
```

### 7.3 Enums

```typescript
// metric.status : 'active' | 'frozen' | 'draft'
```

### 7.4 Client-side DTO (không có endpoint)

```typescript
interface SavedView {
  metricCodes: string[];   // tối đa 8 (BR-TSX-012)
  from: string;
  to: string;
  savedAt: string;         // ISO 8601
}
// lưu tại localStorage['finora.tsx.views']
```


> **Metric Detail Workspace (dùng chung 8 màn TSX)** — hợp đồng đầy đủ:
> `POST /api/v1/insight/metric-detail` body `{orgTaxId, metricCode, periodId}` ⇒ `MetricDetailDto`
> (`metric` · `value` · `displayValue` · `dataStatus` · `provenanceStatus` · `certStatus` · `source` ·
> `history` · `comparisons` · `inputs` · `steps` · `sourceFacts` · `matrix` · `dependencies` ·
> `consistency` · `model` · `warnings`); registry chỉ tiêu: `GET /api/v1/insight/metrics`.
> Mã lỗi ổn định (HTTP 404): `METRIC_NOT_SUPPORTED` · `NO_DATA` · `PERIOD_NOT_FOUND`.
> 8 tab: Tổng quan · Lịch sử · **Biểu đồ** · Bảng đầu vào · Ma trận · Công thức · Dữ liệu nguồn · Provenance.
> Nhãn nằm ở bundle chung `.claude/screens/TSX/_shared/i18n/{vi,en}.json` (namespace `TSXMD_`) —
> chi tiết: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §13.
## §8 Empty / Error states

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi 2 nguồn | "Đang tải catalog chỉ tiêu…" | skeleton + `role="status"` |
| `ERROR` | 1 nguồn lỗi **và** chưa có catalog | "Không tải được catalog chỉ tiêu" + [Thử lại] | `role="alert"` |
| Chưa chọn metric | `selectedCodes.length === 0` | "Chọn ít nhất một chỉ tiêu." | `role="alert"`, nút [Lưu] disabled |
| Chọn quá 8 metric | `selectedCodes.length > 8` | "Chỉ chọn tối đa 8 chỉ tiêu." | `role="alert"`, nút [Lưu] disabled |
| Dải kỳ đảo | `from > to` | "Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc." | `role="alert"`, nút [Lưu] disabled |
| View hỏng | JSON lỗi / thiếu `metricCodes` | "Dữ liệu lưu trên máy bị lỗi — đã đặt lại về mặc định." | reset về mặc định, thông báo |
| Lưu xong | `writeSavedView` thành công | "Đã lưu lựa chọn trên máy này" | toast `role="status"`, tự ẩn 3s |
| Đặt lại xong | `clearSavedView` | "Đã đặt lại về mặc định" | toast `role="status"`, tự ẩn 3s |
| Nơi lưu | luôn | "Lưu trên máy này (không có máy chủ lưu view)." + "Khoá lưu trên máy: finora.tsx.views" | 2 dòng note |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ──edit──▶ DIRTY
                        │              ▲                │
                        │              └────cancel──────┤
                        │                               │ save
                        │                               ▼
                        └──error──▶ ERROR ◀───────── SAVING ──ok──▶ SAVED
                                                              │ edit
                                                              └──▶ DIRTY
```

| State   | Mô tả |
|---------|-------|
| INITIAL | Màn vừa mở, chưa gọi API |
| LOADING | 2 nguồn đang chạy song song |
| LOADED  | Form hiển thị, chưa sửa gì |
| DIRTY   | Người dùng đã đổi lựa chọn → cần lưu hoặc hủy |
| SAVING  | Đang ghi view lên máy |
| SAVED   | Đã lưu → hiện toast |
| ERROR   | Lỗi nạp / lỗi validate → [Thử lại] |

> Màn có **command** nhưng **không** ghi server-side — `SAVING`/`SAVED` là trạng thái client-side.

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| metricsTable | `catalog.metrics` | MetricCatalog | ALGO-TSX101-001 | UC-TSX-005-001 |
| metricsCheckbox | `metric.status` | MetricDefinition | ALGO-TSX101-002 | UC-TSX-005-002 |
| metricsStatusBadge | `metric.status` | MetricLifecycleStatus | ALGO-TSX101-001 | UC-TSX-005-001 |
| metricsStatusReason | `metric.status` | MetricLifecycleStatus | ALGO-TSX101-001 | UC-TSX-005-001 |
| metricsCountLabel | `selectedCodes.length` | SelectedMetricSet | ALGO-TSX101-002 | UC-TSX-005-002 |
| fieldFrom / fieldTo | `spine.availablePeriods` | PeriodSpine | ALGO-TSX101-001 | UC-TSX-005-001 |
| storageNote / storageKey | `localStorage` key | LocalPreferenceStore | ALGO-TSX101-003 | UC-TSX-005-003 |
| actionSaveBtn | `SavedView` | SavedView | ALGO-TSX101-003 | UC-TSX-005-003 |
| actionCancelBtn | `SavedView` | SavedView | ALGO-TSX101-004 | UC-TSX-005-004 |
| actionResetBtn | — | LocalPreferenceStore | ALGO-TSX101-004 | UC-TSX-005-004 |
| metricDetailWorkspace | `metric-detail.value` · `.comparisons` · `.history` · `.sourceFacts` | MetricDetailWorkspace | ALGO-TSX101-005 | UC-TSX-005-005 |

> Chi tiết: `domain/design.md` §6.1 (27 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F7) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A7; A4–A6 client-side được ghi rõ) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`formulas/catalog` + `sys/period` + client DTO) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (7 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX101_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — 3 nút thật (lưu/hủy/đặt lại) |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-5 (Performance KPIs) | Catalog là **nguồn chân lý** cho "chỉ tiêu nào được phép dùng" — `status` quyết định chọn được hay không | `form-metric-catalog.json` (`status: active\|frozen\|draft`) |
| BC-3 (Time Spine) | Dải kỳ mặc định lấy từ `sys/period.availablePeriods` — cùng nguồn với SYS-105 | `sys-period.json` |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/101/a/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/101/a/tsx101.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX101_*` — màn **singleton** → **không** kèm hậu tố variant.

```json
{
  "TSX101_ACTION_CANCEL": "Hủy",
  "TSX101_ACTION_RESET": "Đặt lại",
  "TSX101_ACTION_SAVE": "Lưu",
  "TSX101_COL_CODE": "Mã",
  "TSX101_COL_GROUP": "Nhóm",
  "TSX101_COL_NAME": "Tên chỉ tiêu",
  "TSX101_COL_PHASE": "Phase",
  "TSX101_COL_STATUS": "Trạng thái",
  "TSX101_COUNT": "Đã chọn {count}/{max} chỉ tiêu",
  "TSX101_DETAIL_HINT": "Mở workspace chi tiết của chỉ tiêu này tại kỳ cuối của dải mặc định.",
  "TSX101_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX101_ERROR": "Không tải được catalog chỉ tiêu",
  "TSX101_ERROR_EMPTY": "Chọn ít nhất một chỉ tiêu.",
  "TSX101_ERROR_FORMAT": "Dữ liệu lưu trên máy bị lỗi — đã đặt lại về mặc định.",
  "TSX101_ERROR_MAX": "Chỉ chọn tối đa {max} chỉ tiêu.",
  "TSX101_ERROR_RANGE": "Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc.",
  "TSX101_FIELD_FROM": "Từ kỳ",
  "TSX101_FIELD_TO": "Đến kỳ",
  "TSX101_LOADING": "Đang tải catalog chỉ tiêu…",
  "TSX101_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX101_NO_VALUE": "—",
  "TSX101_RESET_DONE": "Đã đặt lại về mặc định",
  "TSX101_RETRY": "Thử lại",
  "TSX101_SAVED": "Đã lưu lựa chọn trên máy này",
  "TSX101_SECTION_METRICS": "Chỉ tiêu khả dụng",
  "TSX101_SECTION_RANGE": "Dải kỳ mặc định",
  "TSX101_SECTION_STORAGE": "Nơi lưu",
  "TSX101_STATUS_ACTIVE": "Đang dùng",
  "TSX101_STATUS_DRAFT": "Bản nháp",
  "TSX101_STATUS_FROZEN": "Đã khoá",
  "TSX101_STATUS_REASON_DRAFT": "Chỉ tiêu còn bản nháp — chưa dùng được cho phân tích.",
  "TSX101_STATUS_REASON_FROZEN": "Chỉ tiêu đã khoá — không dùng được cho phân tích.",
  "TSX101_STORAGE_KEY": "Khoá lưu trên máy: finora.tsx.views",
  "TSX101_STORAGE_NOTE": "Lưu trên máy này (không có máy chủ lưu view).",
  "TSX101_SUBTITLE": "Chọn chỉ tiêu và khoảng kỳ mặc định cho Workspace đa kỳ",
  "TSX101_TITLE": "Metric yêu thích & dải kỳ mặc định"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| FRM | **producer** | Formula catalog (định nghĩa & trạng thái chỉ tiêu) | `POST /api/v1/formulas/catalog` |
| SYS | **producer** | Period spine (dải kỳ khả dụng) | `GET /api/v1/sys/period` |
| TSX-001a | **consumer** | Áp dụng tập chỉ tiêu & dải kỳ mặc định khi mở Workspace đa kỳ | đọc `localStorage['finora.tsx.views']` |
| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ metricCode (chỉ mã có trong registry), dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX101A | `[]` | `[]` | `[]` | `screen-tree.ts` (main entry độc lập) |
| TSX102A | `[]` | `[]` | `[]` | `screen-tree.ts` (main entry độc lập) |

### 14.3 Acceptance Criteria

#### AC-1: Chỉ `active` mới chọn được

- **Given** catalog có metric `status = "frozen"` hoặc `"draft"`
- **Then** checkbox của metric đó **disabled**, có `title` giải thích lý do.

#### AC-2: Giới hạn 8 chỉ tiêu

- **Given** đã chọn 8 chỉ tiêu
- **When** bấm checkbox chỉ tiêu thứ 9
- **Then** **không** thêm vào tập chọn, hiện lỗi "Chỉ chọn tối đa 8 chỉ tiêu."

#### AC-3: Lưu client-side có ghi rõ

- **Given** bấm [Lưu]
- **Then** ghi `localStorage['finora.tsx.views']`, hiện toast "Đã lưu lựa chọn trên máy này",
  và section "Nơi lưu" nói rõ "Lưu trên máy này (không có máy chủ lưu view)."

#### AC-4: View hỏng → đặt lại mặc định

- **Given** `localStorage['finora.tsx.views']` chứa JSON sai
- **When** mở màn
- **Then** dùng mặc định (3 metric `active` đầu + toàn dải), hiện "Dữ liệu lưu trên máy bị lỗi — đã đặt lại về mặc định."

#### AC-5: Khôi phục bỏ metric không còn active

- **Given** view đã lưu chứa `#77` (nay đã `frozen`)
- **When** mở màn
- **Then** `#77` **không** còn trong tập chọn.

#### AC-6: Hủy khôi phục

- **Given** đã đổi lựa chọn (state `DIRTY`)
- **When** bấm [Hủy]
- **Then** tập chỉ tiêu & dải kỳ trở về giá trị đã lưu, state → `LOADED`.


#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn

- **Given** đang ở TSX-101a
- **When** bấm metricCode (click)
- **Then** mở Metric Detail Workspace với đúng `(metricCode, periodId)` của entry point;
  tab "Tổng quan" hiện giá trị + so sánh (kỳ trước · cùng kỳ năm trước) + trạng thái dữ liệu
  (hợp đồng chung `metric-detail` — dùng chung 8 màn TSX).

#### AC-8: Thiếu dữ liệu trong workspace ≠ 0

- **Given** kỳ thiếu pack dữ liệu
- **When** mở chi tiết chỉ tiêu của kỳ đó
- **Then** ô giá trị hiện `—` kèm lý do ổn định, **không** hiện `0`; Δ% hiện `—` khi
  mẫu số bằng 0 hoặc thiếu dữ liệu (BR-TSX-048).

#### AC-9: Không bịa dữ liệu nguồn

- **Given** kỳ **không** giữ dòng số liệu gốc (`sourceFacts = []`)
- **Then** tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*, badge provenance = `none`,
  và **không** hiện accession / filing URL giả (BR-TSX-047).