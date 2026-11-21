# TSX-102a — Period spine & kỳ so sánh mặc định

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Main Entry (Settings / Command)           |
| **Phân hệ**     | TSX — Time Series Analytics (Core)        |
| **Parent**      | — (main entry độc lập trong feature `analysis`) |
| **Menu**        | Phân tích đa kỳ → Period spine           |
| **Persona chính** | CFO, KTT                              |
| **Priority**    | P2                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S1 Analysis                              |
| **Pattern**     | R-fin-L-10 Settings             |
| **Bounded Context** | SYS — System Settings (Period Spine)   |
| **Damodaran BC** | BC-3 (Time Spine)                        |
| **Route**       | `/view/tsx/102/a`                        |
| **API**         | `GET/PUT /api/v1/sys/period` · `POST /api/v1/insight/periods` |
| **Nguồn SoT**   | `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T3) · §5 (BR-TSX-003, 010, 011) · §8 (GAP-02, 08, 09) |

---

## §1 Mục đích

Định nghĩa **đơn vị thời gian gốc** (`grain`) và **kỳ so sánh mặc định** (`compareSpan`)
của toàn nhóm phân tích đa kỳ.

Màn gồm 4 phần:

1. **Đơn vị thời gian & kỳ so sánh** — [Grain] (`Tháng`/`Quý`/`Năm`) · [Compare span]
   (`QoQ`/`YoY`/`Không so sánh`) — **2 trường màn này được phép ghi**.
2. **Kỳ hiện hành (thuộc SYS-105)** — hiển thị **read-only** `periodId` · `periodLabel`.
3. **Các kỳ hiện có** — bảng mức sẵn sàng + chứng thực từ `insight/periods`.
4. **Phạm vi sở hữu dữ liệu** — cảnh báo: màn này và SYS-105 **dùng chung 1 tài nguyên**.

> ⚠ **DOMAIN_GAP-TSX-02 — `sys/period` là system of record DÙNG CHUNG.**
> SYS-105 quản lý `periodId` / `periodLabel`; TSX-102 quản lý `grain` / `compareSpan`.
> → Màn này **chỉ ghi 2 trường của mình** (BR-TSX-010), các trường của SYS-105 được giữ nguyên.

> ⚠ **DOMAIN_GAP-TSX-08 — `dataStatus` chỉ có giá trị `has_bctc`.**
> Backend chưa phân biệt READY / INCOMPLETE / STALE → màn dùng `insight/periods.readiness`
> làm **nguồn trạng thái chính**, không dựa vào `dataStatus`.

> ⚠ **DOMAIN_GAP-TSX-09 — 2 danh sách kỳ lệch nhau.**
> `sys/period.availablePeriods` có **4** kỳ, `insight/periods` có **8** kỳ.
> → Màn hiển thị cảnh báo sai lệch; màn phân tích dùng **hợp nhất** 2 nguồn.

## §2 User story

> Là **CFO**, tôi muốn **đặt đơn vị thời gian gốc và kiểu kỳ so sánh mặc định**,
> để **mọi màn phân tích đa kỳ dùng cùng một trục và cùng một cách so sánh**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ **sidebar** feature `analysis` → "Period spine",
  hoặc deep-link `/view/tsx/102/a`.
- **Không** yêu cầu tham số bắt buộc.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/tsx/102/a` → TSX-102a (không cần param) |
| **Entry point** | **Có** — `isMainEntry: true`, mở trực tiếp từ sidebar feature `analysis` |
| **Phân cấp** | **Không có cha** — `parentScreen` không được khai báo (main entry độc lập) |
| **Ngữ cảnh** | `inherits = []`, `requiredParams = []` |
| **restoreOnBack** | `[]` — màn không có cha để quay lại |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Sidebar `analysis` | click "Period spine" | TSX-102a | `router.push({name:'TSX102A'})` |
| TSX-102a | [Hủy] / [Lưu] | TSX-001a (tuỳ chọn, theo ngữ cảnh quay lại) | `router.push({name:'TSX001A'})` |

> Màn này **không** có nút quay lại riêng trong Z-CMD — điều hướng quay lại nằm ở
> Z-ACTION sau khi lưu/hủy (theo pattern SYS settings).

## §4 Layout (wireframe)

> **Business Pattern:** R-fin-L-10 Settings — form 2 trường + bảng trạng thái kỳ + notice ownership.
> **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-10 Settings.
**Phù hợp vì:** màn là **form 2 trường ràng buộc ownership** + bảng trạng thái read-only.
1 pattern là đủ; tab sẽ che mất ranh giới ghi/không ghi.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | Note |
|------|--------------|---------|-----------|------|
| Z-CMD | Top | H1 + subtitle | FP-06, FP-07 | 1 `<h1>` duy nhất |
| Z-WORK | Center | Section horizon (2 select) · Section kỳ hiện hành (read-only) · Section các kỳ hiện có (bảng) · Section phạm vi sở hữu | FP-01, FP-02 | Bảng cuộn ngang |
| Z-ACTION | Bottom | Trạng thái + [Hủy] [Lưu] | FP-06 | Nút [Lưu] disabled khi không đổi |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-10 Settings)
┌─ Z-CMD ─────────────────────────────────────────────────────────────────────────────┐
│ Period spine & horizon                                                              │
│ Định nghĩa đơn vị thời gian gốc và kỳ so sánh mặc định cho nhóm phân tích        │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────────┤
│ Đơn vị thời gian & kỳ so sánh                            ← 2 TRƯỜNG ĐƯỢC GHI       │
│ Đơn vị thời gian gốc [Quý ▾]                                                            │
│ Kỳ so sánh mặc định    [Quý so quý trước (QoQ) ▾]                                      │
│                                                                                         │
│ Kỳ hiện hành (thuộc SYS-105)                              ← READ-ONLY, KHÔNG GHI       │
│ Kỳ            2026-Q2                                                             │
│ Kỳ hiện hành  Quý II/2026                                                           │
│ Màn này chỉ ghi 2 trường: đơn vị thời gian gốc và kỳ so sánh mặc định. …            │
│                                                                                         │
│ Các kỳ hiện có                                                                     │
│ ┌────────────┬──────────────────┬──────────────┐                                       │
│ │ Kỳ         │ Mức sẵn sàng     │ Chứng thực   │                                       │
│ ├────────────┼──────────────────┼──────────────┤                                       │
│ │ 2024-Q3    │ Trống            │[Nháp]        │                                       │
│ │ 2024-Q4    │ Đủ               │[Đã chốt]    │                                       │
│ │ 2025-Q1    │ Đủ               │[Nháp]        │                                       │
│ │ 2025-Q2    │ Đủ               │[Nháp]        │                                       │
│ │ 2025-Q3    │ Đủ               │[Nháp]        │                                       │
│ │ 2025-Q4    │ Đủ               │[Nháp]        │                                       │
│ │ 2026-Q1    │ Thiếu            │[Nháp]        │                                       │
│ │ 2026-Q2    │ Đủ               │[Nháp]        │                                       │
│ └────────────┴──────────────────┴──────────────┘                                       │
│ ⚠ Danh sách kỳ của period spine khác danh sách kỳ có dữ liệu chỉ tiêu — …           │
│                                                                                         │
│ Phạm vi sở hữu dữ liệu                                                               │
│ ⚠ Hai màn dùng chung một tài nguyên — khi lưu, chỉ 2 trường của TSX-102 được ghi,   │
│   các trường của SYS-105 được giữ nguyên.                                              │
├─ Z-ACTION ──────────────────────────────────────────────────────────────────────────┤
│                                              [Hủy]  [Lưu]                          │
└───────────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 2 nguồn gọi **song song** khi mount: `GET /api/v1/sys/period` + `POST /api/v1/insight/periods`.
- Select [Grain] có 3 lựa chọn: `Tháng (M)` · `Quý (Q)` · `Năm (Y)` — BR-TSX-011.
- Select [Compare span] có 3 lựa chọn: `QoQ` · `YoY` · `Không so sánh` — BR-TSX-011.
- `periodId` / `periodLabel` **không** có control nhập — hiển thị dạng definition list.
- Bảng "Các kỳ hiện có" lấy từ `insight/periods` (**8** kỳ) — nguồn trạng thái chính (GAP-08).
- `hasPeriodListMismatch` = true khi tập `spine.availablePeriods` (4 kỳ) ≠ tập kỳ của `insight/periods` (8 kỳ) → hiện cảnh báo (GAP-09).
- Badge chứng thực: `Đã chốt` → màu ok; còn lại → màu cảnh báo.
- [Hủy] bật khi `hasChanges` → khôi phục `grain` / `compareSpan` từ spine đã nạp.
- [Lưu] bật khi `canSave` (có thay đổi + validate không lỗi + không đang SAVING).
- Khi lưu: `PUT /api/v1/sys/period` với body **chỉ có** `grain` + `compareSpan` (BR-TSX-010).
- Màn **không** hiển thị nút quay lại riêng trong Z-CMD.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| horizonSection | Z-WORK | section | ✓ | M | LOADED |
| fieldGrain | Z-WORK | select | ✓ | S | LOADED, ≠ SAVING |
| fieldCompareSpan | Z-WORK | select | ✓ | S | LOADED, ≠ SAVING |
| grainError | Z-WORK | text | — | M | validate lỗi |
| spanError | Z-WORK | text | — | M | validate lỗi |
| currentSection | Z-WORK | section | ✓ | M | LOADED |
| currentPeriodId | Z-WORK | deflist | ✓ | S | LOADED — read-only |
| currentPeriodLabel | Z-WORK | deflist | ✓ | S | LOADED — read-only |
| ownershipNote | Z-WORK | text | ✓ | M | LOADED — giải thích không ghi `periodId` |
| availableSection | Z-WORK | section | ✓ | L | LOADED |
| availableTable | Z-WORK | table | ✓ | M | LOADED |
| availableHeaderCell | Z-WORK | table head | ✓ | M | LOADED |
| periodCell | Z-WORK | table cell | ✓ | S | mỗi dòng |
| readinessCell | Z-WORK | table cell | ✓ | S | mỗi dòng |
| certStatusBadge | Z-WORK | badge | ✓ | S | mỗi dòng |
| spineMismatchWarning | Z-WORK | alert | — | L | `hasPeriodListMismatch` |
| ownershipSection | Z-WORK | section | ✓ | M | LOADED |
| ownershipWarning | Z-WORK | alert | ✓ | L | LOADED |
| actionCancelBtn | Z-ACTION | [DES] | ✓ | S | `hasChanges` |
| actionSaveBtn | Z-ACTION | [PRI] | ✓ | S | `canSave` |
| stateHint | Z-ACTION | text | — | M | LOADING / SAVED / ERROR |
| mockNotice | Z-ACTION | text | — | M | hiển thị khi API đang ở chế độ mock (GAP-06) |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| errorState | Z-WORK | alert | — | L | ERROR **và** chưa có spine |
| metricDetailWorkspace | Z-DLG (overlay) | panel | ✓ | XL | LOADED · mở ở chế độ chọn chỉ tiêu |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| mount | mount | `getPeriodSpine()` + `getInsightPeriods()` (song song) | ALGO-TSX102-001 | INITIAL → LOADING → LOADED | TSX102_LOADING |
| fieldGrain | change | set grain + validate | ALGO-TSX102-002 | LOADED → DIRTY | TSX102_ERROR_GRAIN |
| fieldCompareSpan | change | set compareSpan + validate | ALGO-TSX102-002 | LOADED → DIRTY | TSX102_ERROR_SPAN |
| actionSaveBtn | click | `updatePeriodSpine({grain, compareSpan})` | ALGO-TSX102-003 | DIRTY → SAVING → SAVED | TSX102_SAVED |
| actionCancelBtn | click | khôi phục từ spine đã nạp | ALGO-TSX102-004 | DIRTY → LOADED | — |
| retry | click | reload | ALGO-TSX102-001 | LOADING → LOADED | TSX102_RETRY |
| actionDetailBtn (click) | click | `openMetricPicker()` → `GET /api/v1/insight/metrics` (registry) → `POST /api/v1/insight/metric-detail` | ALGO-TSX102-005 | mở Metric Detail Workspace (chế độ chọn chỉ tiêu) | TSX102A_DETAIL_HINT |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| `PUT` trả về lỗi | Server từ chối (quyền, validate) | Màn ở trạng thái ERROR, hiện "Không lưu được period spine." | Giữ nguyên giá trị form để người dùng sửa |
| `grain` từ server không hợp lệ | Backend trả giá trị ngoài `M\|Q\|Y` | Fallback `'Q'` | Dùng giá trị mặc định, không crash |
| `compareSpan` từ server không hợp lệ | Backend trả giá trị ngoài `qoq\|yoy\|none` | Fallback `'qoq'` | Dùng giá trị mặc định, không crash |
| 2 danh sách kỳ lệch | GAP-09 (spine 4 kỳ vs insight 8 kỳ) | Cảnh báo trong section "Các kỳ hiện có" | Màn phân tích dùng hợp nhất 2 nguồn |
| `dataStatus` không phân biệt trạng thái | GAP-08 (chỉ `has_bctc`) | Dùng `insight/periods.readiness` làm nguồn trạng thái | Không hiển thị badge READY/INCOMPLETE từ `dataStatus` |
| Ghi đè trường của SYS-105 | GAP-02 (2 writer) | Bằng chứng cho thấy chỉ 2 field được ghi | Body `PUT` không chứa `periodId`/`periodLabel` |
| Mở chi tiết chỉ tiêu nhưng chỉ tiêu không có trong registry | `METRIC_NOT_SUPPORTED` (HTTP 404) | Overlay hiện lỗi; màn đang xem **không** bị ảnh hưởng | BR-TSX-046 |
| Workspace mở nhưng kỳ không giữ dòng số liệu gốc | `sourceFacts = []` | Tab "Dữ liệu nguồn" nói rõ *không có dòng số liệu gốc*; `provenanceStatus = none` — không dựng filing giả | BR-TSX-047 |
| Workspace hiển thị giá trị thiếu | `status ≠ OK` | Hiện `—` kèm mã lý do ổn định — **không** phải `0` | BR-TSX-048 |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| horizonSection · fieldGrain · fieldCompareSpan | ALGO-TSX102-001 | Nạp spine + insight periods & dựng giá trị mặc định |
| grainError · spanError | ALGO-TSX102-002 | Validate grain & compareSpan |
| actionSaveBtn | ALGO-TSX102-003 | Ghi 2 trường của TSX-102 (BR-TSX-010) |
| actionCancelBtn | ALGO-TSX102-004 | Khôi phục giá trị từ spine đã nạp |
| availableTable · spineMismatchWarning | ALGO-TSX102-001 | Dựng bảng kỳ & phát hiện sai lệch (GAP-09) |
| actionDetailBtn | ALGO-TSX102-005 | Mở Metric Detail Workspace dùng chung — 1 hợp đồng `metric-detail`, 8 tab (BR-TSX-046…048) |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Đơn vị thời gian gốc | select | ✓ | `sys/period.grain` ∈ `M`\|`Q`\|`Y` — BR-TSX-011 |
| F2 | Kỳ so sánh mặc định | select | ✓ | `sys/period.compareSpan` ∈ `qoq`\|`yoy`\|`none` — BR-TSX-011 |
| F3 | Kỳ | deflist | — | `sys/period.periodId` — **read-only**, thuộc SYS-105 |
| F4 | Kỳ hiện hành | deflist | — | `sys/period.periodLabel` — **read-only**, thuộc SYS-105 |
| F5 | Kỳ | table cell | — | `insight/periods[].periodId` |
| F6 | Mức sẵn sàng | table cell | — | `insight/periods[].readiness` — nguồn trạng thái chính (GAP-08) |
| F7 | Chứng thực | badge | — | `insight/periods[].certStatus` |

> ⚠ **Không** hiển thị `asOf` / `dataStatus` / `grain` cũ / `compareSpan` cũ của SYS-105 —
> `grain`/`compareSpan` là 2 trường màn này quản lý (đã ở F1/F2), `dataStatus` chỉ có 1 giá trị (GAP-08).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Nạp spine + trạng thái kỳ | query | `GET /api/v1/sys/period` + `POST /api/v1/insight/periods` | mount / retry | LOADING → LOADED |
| A2 | Đổi đơn vị thời gian gốc | ui | — | LOADED | state → DIRTY |
| A3 | Đổi kỳ so sánh mặc định | ui | — | LOADED | state → DIRTY |
| A4 | Lưu | command | `PUT /api/v1/sys/period` body `{grain, compareSpan}` | `canSave` | SAVING → SAVED |
| A5 | Hủy | command | đọc lại giá trị từ spine đã nạp | `hasChanges` | → LOADED |
| A6 | Thử lại | retry | A1 | ERROR | LOADING → LOADED |
| A7 | Mở chi tiết chỉ tiêu | query | `POST /api/v1/insight/metric-detail` | LOADED | Mở Metric Detail Workspace (chế độ chọn chỉ tiêu) — BR-TSX-046…048 |

> A4 là **command thật** — nhưng chỉ ghi **2 trường** (BR-TSX-010). `periodId`/`periodLabel`
> của SYS-105 **không** nằm trong body `PUT`.

## §7 API / dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
// POST /api/v1/insight/periods — body
interface InsightPeriodsRequest {
  orgTaxId: string | null;
}

// PUT /api/v1/sys/period — body (CHỈ 2 field — BR-TSX-010)
interface UpdatePeriodSpineRequest {
  grain: string;        // 'M' | 'Q' | 'Y'
  compareSpan: string;  // 'qoq' | 'yoy' | 'none'
}
```

### 7.2 Result DTO

```typescript
interface PeriodSpine {
  periodId: string;
  periodLabel: string;
  asOf: string;
  grain: string;            // 'M' | 'Q' | 'Y'
  compareSpan: string;      // 'qoq' | 'yoy' | 'none'
  dataStatus: string;       // chỉ 'has_bctc' (GAP-08)
  availablePeriods: string[];  // 4 kỳ (GAP-09)
}

interface InsightPeriodStatus {
  periodId: string;
  readiness: string;        // 'Trống' | 'Đủ' | 'Thiếu'
  certStatus: string;       // 'Đã chốt' | 'Nháp' | 'Mở lại'
  dupontReady: boolean;
  certifiedBy: string | null;
  certifiedAt: string | null;
}
```

### 7.3 Enums

```typescript
type Grain = 'M' | 'Q' | 'Y';             // BR-TSX-011
type CompareSpan = 'qoq' | 'yoy' | 'none'; // BR-TSX-011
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
| `LOADING` | đang gọi 2 nguồn | "Đang tải period spine…" | skeleton + `role="status"` |
| `ERROR` (load) | 1 nguồn lỗi **và** chưa có spine | "Không tải được period spine" + [Thử lại] | `role="alert"` |
| `ERROR` (save) | `PUT` lỗi | "Không lưu được period spine." | `role="alert"`, giữ giá trị form |
| `grain` không hợp lệ | không thuộc `M\|Q\|Y` | "Đơn vị thời gian gốc không hợp lệ." | `role="alert"`, nút [Lưu] disabled |
| `compareSpan` không hợp lệ | không thuộc `qoq\|yoy\|none` | "Kỳ so sánh mặc định không hợp lệ." | `role="alert"`, nút [Lưu] disabled |
| Sai lệch danh sách kỳ | GAP-09 | "Danh sách kỳ của period spine khác danh sách kỳ có dữ liệu chỉ tiêu — màn phân tích dùng hợp nhất hai nguồn." | `role="status"`, badge ⚠ |
| Ownership | luôn hiển thị | "Màn này chỉ ghi 2 trường: đơn vị thời gian gốc và kỳ so sánh mặc định. Kỳ hiện hành do SYS-105 quản lý nên không sửa được ở đây." | note dưới section kỳ hiện hành |
| Ownership (cảnh báo) | luôn hiển thị | "Hai màn dùng chung một tài nguyên — khi lưu, chỉ 2 trường của TSX-102 được ghi, các trường của SYS-105 được giữ nguyên." | `role="status"` trong section ownership |
| Không có giá trị | `periodId`/`periodLabel` rỗng | "—" | `TSX102_NO_VALUE` |
| Lưu xong | `PUT` thành công | "Đã lưu đơn vị thời gian gốc và kỳ so sánh" | `stateHint` trong Z-ACTION |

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
| DIRTY   | Đã đổi `grain`/`compareSpan` → cần lưu hoặc hủy |
| SAVING  | Đang `PUT /api/v1/sys/period` |
| SAVED   | Đã lưu → hiện thông báo ở Z-ACTION |
| ERROR   | Lỗi nạp / lỗi validate / lỗi lưu → [Thử lại] |

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| fieldGrain | `spine.grain` | PeriodSpine | ALGO-TSX102-001 | UC-TSX-006-001 |
| fieldCompareSpan | `spine.compareSpan` | ComparisonHorizon | ALGO-TSX102-001 | UC-TSX-006-001 |
| grainError / spanError | — | HorizonValidation | ALGO-TSX102-002 | UC-TSX-006-002 |
| currentPeriodId | `spine.periodId` | CurrentPeriod (SYS-105) | ALGO-TSX102-001 | UC-TSX-006-001 |
| currentPeriodLabel | `spine.periodLabel` | CurrentPeriod (SYS-105) | ALGO-TSX102-001 | UC-TSX-006-001 |
| ownershipNote / ownershipWarning | `PUT` body | OwnershipBoundary | ALGO-TSX102-003 | UC-TSX-006-003 |
| availableTable | `periods[]` | PeriodStatus | ALGO-TSX102-001 | UC-TSX-006-001 |
| readinessCell | `periods[].readiness` | PeriodReadiness | ALGO-TSX102-001 | UC-TSX-006-001 |
| certStatusBadge | `periods[].certStatus` | CertificationStatus | ALGO-TSX102-001 | UC-TSX-006-001 |
| spineMismatchWarning | `availablePeriods` vs `periods[]` | PeriodSpineReconciliation | ALGO-TSX102-001 | UC-TSX-006-001 |
| actionSaveBtn | `UpdatePeriodSpineRequest` | PeriodSpine | ALGO-TSX102-003 | UC-TSX-006-003 |
| actionCancelBtn | `spine` | PeriodSpine | ALGO-TSX102-004 | UC-TSX-006-004 |
| metricDetailWorkspace | `metric-detail.value` · `.comparisons` · `.history` · `.sourceFacts` | MetricDetailWorkspace | ALGO-TSX102-005 | UC-TSX-006-005 |

> Chi tiết: `domain/design.md` §6.1 (26 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 — hierarchy + context + deep-link |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F7) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A6; A4 = `PUT /api/v1/sys/period`) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`sys/period` + `insight/periods`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (7 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 |
| 13 | §13 I18N keys (JSON) | PASS | §13 — prefix `TSX102_` |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 — 2 nút thật (lưu/hủy) |
| 16 | TNCN / portfolio metrics | N/A | TSX không xử lý TNCN / danh mục chứng khoán |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| BC-3 (Time Spine) | Màn **định nghĩa** trục thời gian gốc & nhịp so sánh cho toàn nhóm phân tích | `sys-period.json` (`grain` · `compareSpan` · `availablePeriods`) |
| BC-3 | Bảng trạng thái kỳ lấy từ `insight/periods` — cùng nguồn với màn phân tích | `insight_app_service.py` (`_toStatus`) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/TSX/102/a/i18n/vi.json` + `en.json` — **sinh từ**
> `src/views/tsx/102/a/tsx102.vm.ts` (`export const i18n`), khớp 1–1 vi/en.
> Namespace: `TSX102_*` — màn **singleton** → **không** kèm hậu tố variant.

```json
{
  "TSX102_ACTION_CANCEL": "Hủy",
  "TSX102_ACTION_SAVE": "Lưu",
  "TSX102_COL_CERT": "Chứng thực",
  "TSX102_COL_PERIOD": "Kỳ",
  "TSX102_COL_READINESS": "Mức sẵn sàng",
  "TSX102_DETAIL_HINT": "Màn định nghĩa spine kỳ không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.",
  "TSX102_DETAIL_OPEN": "Chi tiết chỉ tiêu",
  "TSX102_ERROR": "Không tải được period spine",
  "TSX102_ERROR_GRAIN": "Đơn vị thời gian gốc không hợp lệ.",
  "TSX102_ERROR_SAVE": "Không lưu được period spine.",
  "TSX102_ERROR_SPAN": "Kỳ so sánh mặc định không hợp lệ.",
  "TSX102_FIELD_COMPARE_SPAN": "Kỳ so sánh mặc định",
  "TSX102_FIELD_GRAIN": "Đơn vị thời gian gốc",
  "TSX102_GRAIN_M": "Tháng",
  "TSX102_GRAIN_Q": "Quý",
  "TSX102_GRAIN_Y": "Năm",
  "TSX102_LOADING": "Đang tải period spine…",
  "TSX102_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture).",
  "TSX102_NO_VALUE": "—",
  "TSX102_OWNERSHIP_NOTE": "Màn này chỉ ghi 2 trường: đơn vị thời gian gốc và kỳ so sánh mặc định. Kỳ hiện hành do SYS-105 quản lý nên không sửa được ở đây.",
  "TSX102_OWNERSHIP_WARN": "Hai màn dùng chung một tài nguyên — khi lưu, chỉ 2 trường của TSX-102 được ghi, các trường của SYS-105 được giữ nguyên.",
  "TSX102_RETRY": "Thử lại",
  "TSX102_SAVED": "Đã lưu đơn vị thời gian gốc và kỳ so sánh",
  "TSX102_SECTION_AVAILABLE": "Các kỳ hiện có",
  "TSX102_SECTION_CURRENT": "Kỳ hiện hành (thuộc SYS-105)",
  "TSX102_SECTION_HORIZON": "Đơn vị thời gian & kỳ so sánh",
  "TSX102_SECTION_OWNERSHIP": "Phạm vi sở hữu dữ liệu",
  "TSX102_SPAN_NONE": "Không so sánh",
  "TSX102_SPAN_QOQ": "Quý so quý trước (QoQ)",
  "TSX102_SPAN_YOY": "Cùng kỳ năm trước (YoY)",
  "TSX102_SPINE_MISMATCH": "Danh sách kỳ của period spine khác danh sách kỳ có dữ liệu chỉ tiêu — màn phân tích dùng hợp nhất hai nguồn.",
  "TSX102_SUBTITLE": "Định nghĩa đơn vị thời gian gốc và kỳ so sánh mặc định cho nhóm phân tích",
  "TSX102_TITLE": "Period spine & horizon"
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| SYS-105 | **co-owner (shared resource)** | Cùng ghi `GET/PUT /api/v1/sys/period` — SYS-105 ghi `periodId`/`periodLabel`, TSX-102 ghi `grain`/`compareSpan` | `PUT` body chỉ có 2 field (BR-TSX-010) |
| TSX-001a | **consumer** | Áp dụng `grain` / `compareSpan` khi dựng trục kỳ & kỳ so sánh | đọc `GET /api/v1/sys/period` |
| INS | **producer** | Trạng thái sẵn sàng & chứng thực của từng kỳ | `POST /api/v1/insight/periods` |
| 8 màn TSX | **shared (component)** | Metric Detail Workspace — mở từ actionDetailBtn, dùng **chung** 1 hợp đồng `metric-detail` | `MetricDetailWorkspace.vue` + `tsxMetricDetailState.ts` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| TSX001A | `[]` | `[]` | `[]` | Entry point — không có cha |
| TSX101A | `[]` | `[]` | `[]` | `screen-tree.ts` (main entry độc lập) |
| TSX102A | `[]` | `[]` | `[]` | `screen-tree.ts` (main entry độc lập) |

### 14.3 Acceptance Criteria

#### AC-1: Chỉ ghi 2 trường

- **Given** bấm [Lưu]
- **Then** `PUT /api/v1/sys/period` với body **chỉ có** `grain` và `compareSpan`;
  `periodId` / `periodLabel` không nằm trong body.

#### AC-2: Kỳ hiện hành read-only

- **Given** màn đang ở trạng thái LOADED
- **Then** `periodId` và `periodLabel` hiển thị dạng definition list, **không** có control nhập.

#### AC-3: Grain / compareSpan hợp lệ

- **Given** `grain` ∉ {`M`,`Q`,`Y`}
- **When** validate
- **Then** hiện "Đơn vị thời gian gốc không hợp lệ." và nút [Lưu] disabled.

#### AC-4: Cảnh báo sai lệch danh sách kỳ

- **Given** `spine.availablePeriods` ≠ tập `periodId` của `insight/periods`
- **Then** hiện cảnh báo `TSX102_SPINE_MISMATCH` trong section "Các kỳ hiện có".

#### AC-5: Hủy khôi phục

- **Given** đã đổi `grain` (state `DIRTY`)
- **When** bấm [Hủy]
- **Then** `grain` / `compareSpan` trở về giá trị của spine đã nạp, state → `LOADED`.

#### AC-6: Fallback giá trị server lạ

- **Given** server trả `grain = "W"` (không hợp lệ)
- **When** nạp dữ liệu
- **Then** `grain` hiển thị `Q` (mặc định) và màn không lỗi.


#### AC-7: Mở chi tiết chỉ tiêu từ entry point của màn

- **Given** đang ở TSX-102a
- **When** bấm actionDetailBtn (click)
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