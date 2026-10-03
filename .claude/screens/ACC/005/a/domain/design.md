# ACC-005 — Domain Design

> **Bounded Context**: Cash Flow & Liquidity Management — sub-domain **Master Data**
> **Aggregate Root**: `DescriptionCodeBook` · **Domain Service**: `DescriptionCodeService`
> **Entity**: `../entity/design.md` · **File**: domain/design.md
> **Screen type**: S11 Config · **Role**: main · **Pattern**: PATTERN-005 (Master-Detail CRUD, `screen/form.md`)

---

## 1. Mục đích (LINT-L1)

> **Để** quản trị danh mục mã mô tả dùng chung cho báo cáo lưu tiền — đảm bảo mọi dòng tiền được gắn đúng một mã có kiểm soát, và không xoá mất lịch sử.

## 2. Bounded Context

| Mục | Nội dung |
|---|---|
| Tên | Cash Flow & Liquidity Management — Master Data |
| Nhiệm vụ | Sở hữu vòng đời của mã mô tả dòng tiền (tạo · sửa nhãn · ngưng · kích hoạt lại · xoá cứng) |
| Trong scope | `DescriptionCode` · `DescriptionCodeStatus` · `FlowCategory` · luật khoá theo lịch sử tham chiếu |
| Ngoài scope | Nội dung `CashFlowStatement` · số tiền · kỳ báo cáo · quy tắc nghiệp vụ của dòng tiền (thuộc ACC-001) |
| Consumers | `CashFlowEntryPicker` (chọn mã khi nhập dòng tiền) · `CashFlowStatementExporter` · `DescriptionCodeAuditLog` |

## 3. Entity · VO · Enum

Toàn bộ định nghĩa ở [`../entity/design.md`](../entity/design.md).

| Loại | Tên | Ghi chú |
|---|---|---|
| Entity | `DescriptionCode` | Aggregate member của `DescriptionCodeBook` |
| Aggregate Root | `DescriptionCodeBook` | Mọi ghi đều qua root |
| VO | `DescriptionCodeId` | `/^[0-9]{4}$/` — bắt buộc dùng trong mọi signature |
| VO (dẫn xuất) | `isSelectable` | `(status === 'ACTIVE')` — điều kiện được chọn cho giao dịch mới |
| VO (dẫn xua) | `isCategoryLocked` | `(usageCount > 0)` — điều kiện khoá `category` |
| Enum | `FlowCategory` | `OPERATING` · `INVESTING` · `FINANCING` |
| Enum | `DescriptionCodeStatus` | `ACTIVE` · `INACTIVE` |

## 4. Relationship

```
CashFlowStatement ──* ──► DescriptionCode  (qua descriptionId: DescriptionCodeId)
                              │
                              ├── category ──► FlowCategory        (N:1, quyết định nhóm tổng hợp)
                              └── status   ──► DescriptionCodeStatus (1:1, vòng đời admin quyết định)
```

| Cặp quan hệ | Luật | Hệ quả lên UI ACC-005 |
|---|---|---|
| FILTER ↔ RESULT | `search`/`category`/`status` điều khiển duy nhất `DescriptionCodeListVM` | Criteria strip nằm **trên** bảng, cùng mép |
| TABLE ↔ DETAIL | Chọn dòng → mở modal sửa ALGO-103; dòng đang chọn có `aria-selected` | `tableRow` = SELECTION, `editModal` = DETAIL |
| TABLE ↔ SUMMARY | `totalActive`/`totalInactive` đếm trên **tập kết quả sau filter** | Đặt trong `panel__header` — cạnh bằng chứng, không phải KPI wall |
| ACTION ↔ RESULT | Xoá / Kích hoạt lại tác động lên dòng đang chọn | Function area; disable khi không có selection |

## 5. Domain Rules & Invariants

| ID | Luật | Mức |
|---|---|---|
| INV-DESC-001 | Mã = đúng 4 chữ số | Bắt buộc |
| INV-DESC-002 | Mã duy nhất | Bắt buộc |
| INV-DESC-003 | `category` thuộc 3 giá trị Enum | Bắt buộc |
| INV-DESC-004 | Xoá cứng cần `usageCount == 0` | Bắt buộc |
| INV-DESC-005 | Kích hoạt lại cần `usageCount == 0` | Bắt buộc |
| INV-DESC-007 | Nhãn 1..120 ký tự sau trim | Bắt buộc |
| INV-DESC-008 | Nhãn sửa được kể cả khi đã tham chiếu | Cho phép |
| INV-DESC-009 | `category` khoá khi `usageCount > 0` | Bắt buộc |
| INV-AGGR-01 | Phải còn ≥ 1 mã ACTIVE thuộc `OPERATING` | Bắt buộc |

> **INV-DESC-006 đã bị bỏ 2026-10-03.** Lý do + bằng chứng 4 nguồn: [`../entity/design.md` §5](../entity/design.md). Tóm tắt: `usageCount > 0` **không** được suy ra thành `INACTIVE`. Việc chặn mã đã ngưng khỏi giao dịch mới do VO `isSelectable`, không do việc ghi đè `status`.

## 6. Domain Service

```typescript
class DescriptionCodeService {
    // Query
    list(query: DescriptionCodeListQuery): DescriptionCodeListVM;          // ALGO-101
    getUsageCount(id: DescriptionCodeId): number;                           // ALGO-105

    // Command
    create(input: CreateDescriptionCodeInput): DescriptionCode;             // ALGO-102
    update(id: DescriptionCodeId, patch: UpdateDescriptionCodePatch): DescriptionCode; // ALGO-103
    deactivate(id: DescriptionCodeId): DescriptionCode;                     // ALGO-104
    reactivate(id: DescriptionCodeId): DescriptionCode;                     // ALGO-106
}
```

### 6.1 ALGO Index

| ALGO-ID | Service Method | File |
|---|---|---|
| ALGO-101 | `list` | [`service/ALGO-101_list-description-codes.md`](service/ALGO-101_list-description-codes.md) |
| ALGO-102 | `create` | [`service/ALGO-102_create-description-code.md`](service/ALGO-102_create-description-code.md) |
| ALGO-103 | `update` | [`service/ALGO-103_update-description-code.md`](service/ALGO-103_update-description-code.md) |
| ALGO-104 | `deactivate` | [`service/ALGO-104_delete-description-code.md`](service/ALGO-104_delete-description-code.md) |
| ALGO-105 | `getUsageCount` | [`service/ALGO-105_get-usage-count.md`](service/ALGO-105_get-usage-count.md) |
| ALGO-106 | `reactivate` | [`service/ALGO-106_reactivate-description-code.md`](service/ALGO-106_reactivate-description-code.md) |

**Độ phủ**: 6/6 method có ALGO · 0 method mồ côi.

## 7. Request DTO

```typescript
/** Query cho ALGO-101. Mọi filter trên UI đều phải ánh xạ vào đây. */
interface DescriptionCodeListQuery {
    search?: string;                        // khớp `id.value` HOẶC `label`, không phân biệt hoa thường
    category?: FlowCategory;                // lọc theo nhóm tổng hợp
    status?: DescriptionCodeStatus;         // lọc theo vòng đời
    page: number;                           // 1-based
    pageSize: number;                       // 20 | 50 | 100
}

/** ALGO-102. */
interface CreateDescriptionCodeInput {
    id: DescriptionCodeId;                  // "0001".."9999"
    label: string;
    category: FlowCategory;
}

/** ALGO-103. */
interface UpdateDescriptionCodePatch {
    label?: string;                         // INV-DESC-008: luôn cho phép
    category?: FlowCategory;                // INV-DESC-009: chỉ khi usageCount == 0
}
```

## 8. Result DTO / View Model

```typescript
/** ALGO-101 output — nguồn duy nhất cho toàn bộ vùng bảng ACC-005. */
interface DescriptionCodeListVM {
    items: DescriptionCodeListItemVM[];
    page: number;
    pageSize: number;
    totalItems: number;                     // tổng sau filter
    totalPages: number;                     // ceil(totalItems / pageSize), tối thiểu 0
    totalActive: number;                    // đếm trên tập sau filter
    totalInactive: number;
}

/** Một dòng bảng = một projection của DescriptionCode. */
interface DescriptionCodeListItemVM {
    id: DescriptionCodeId;
    label: string;
    category: FlowCategory;                 // UI map sang i18n key, không đổi ở BE
    status: DescriptionCodeStatus;
    usageCount: number;
    isCategoryLocked: boolean;              // usageCount > 0
    isSelectable: boolean;                  // status === 'ACTIVE'
    createdAt: string;
    updatedAt: string;
}
```

> `totalItems/totalPages/totalActive/totalInactive` là **analytical result** → chiếu ra `panel__header` (§36A: mọi metric có domain meaning và nằm cạnh bằng chứng giải thích nó — REL-008).

## 9. State Machine

### 9.1 Screen state (§14 — 9 trạng thái bắt buộc)

| State | Điều kiện | UI bắt buộc |
|---|---|---|
| `INITIAL` | Khởi tạo controller | — |
| `LOADING` | Đang chạy ALGO-101 | Skeleton dòng trong bảng · form area skeleton |
| `LOADED` | Có `items.length > 0` | Bảng + phân trang + summary |
| `EMPTY` | Catalogue rỗng (`totalItems === 0` và không filter) | Thông điệp "chưa có mã nào" + gợi ý dùng nút Thêm mới |
| `EMPTY_FILTERED` | `totalItems === 0` nhưng có filter | Thông điệp "không có mã nào khớp bộ lọc" + nút Xoá lọc |
| `INVALID` | ALGO-102/103 trả `ValidationError` | Lỗi inline cạnh field + viền đỏ |
| `PROCESSING` | Command đang chạy | Nút ở trạng thái **loading** (≠ disabled) |
| `SUCCESS` | Command thành công | Toast + refresh |
| `ERROR` | ALGO-101/102..106 ném `BusinessError` hoặc lỗi hệ thống | Thông điệp lỗi + nút **Thử lại** (gọi lại ALGO-101) |

### 9.2 Command flow (§14)

```
IDLE → RUNNING (PROCESSING) → COMPLETED (SUCCESS + refresh) → RESULT
                                   └──────► FAILED (ERROR / INVALID)
```

### 9.3 View state (PATTERN-005)

| View | Khi nào | Function area |
|---|---|---|
| `list` | Mặc định | Thêm mới · Sửa · Ngưng dùng · Kích hoạt lại · Xoá lọc |
| `create` | Sau khi bấm Thêm mới | Đăng ký (ALGO-102) · Huỷ |
| `edit` (modal) | Sau khi chọn dòng + bấm Sửa | Đăng ký (ALGO-103) · Huỷ |

## 10. Screen Mapping

| Bước chuỗi | Kết quả |
|---|---|
| DOMAIN | Danh mục mã mô tả là controlled vocabulary cho `CashFlowStatement.descriptionId` |
| ENTITY / VO / ENUM | `DescriptionCode` · `DescriptionCodeId` · `FlowCategory` · `DescriptionCodeStatus` · `isSelectable` · `isCategoryLocked` |
| RULE | INV-DESC-001…009 (bỏ 006) + INV-AGGR-01 |
| USE CASE | `list` · `getUsageCount` · `create` · `update` · `deactivate` · `reactivate` |
| REQUEST DTO | `DescriptionCodeListQuery` · `CreateDescriptionCodeInput` · `UpdateDescriptionCodePatch` |
| RESULT DTO | `DescriptionCodeListVM` · `DescriptionCodeListItemVM` |
| SCREEN | ACC-005 — S11 Config · PATTERN-005 master-detail · density D2 |
| PRIMARY anchor | Bảng danh mục (`codeTable`) |
| DETAIL | Modal sửa (`editModal`) — 2 field, ngắn (IX-004) |

## 11. §6.1 — Screen Item Traceability

> Chuẩn §2.1: **Type · Domain Meaning · DTO Field · Use Case · State · Interaction**. Mục tiêu ≥ 30.

### 11.1 L0 — Page Header (CONTEXTUAL)

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | `pageTitle` | DISPLAY | Danh mục mã mô tả của báo cáo lưu tiền | `DescriptionCodeListVM` (static) | — | LOADED | — |
| 2 | `purposeLine` | DISPLAY | "Để quản trị mã mô tả dùng chung…" — LINT-L1 | — | — | LOADED | — |
| 3 | `breadcrumb` | NAVIGATION | Quay lại ACC-001 (màn cha) | — | — | LOADED | Click → điều hướng |

### 11.2 L1 — Function Area (ACTION, ngay dưới header — FA-001)

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 4 | `btnCreate` | COMMAND | Mở phiếu tạo mã | — | ALGO-102 (điều hướng view `create`) | LOADED | Click |
| 5 | `btnEdit` | COMMAND | Sửa nhãn/nhóm của mã đang chọn | `UpdateDescriptionCodePatch` | ALGO-103 | LOADED | Click → mở modal |
| 6 | `btnDeactivate` | COMMAND | Ngưng mã để không chọn cho giao dịch mới | — | ALGO-104 | LOADED | Click → confirm |
| 7 | `btnReactivate` | COMMAND | Mở lại mã đã ngưng | — | ALGO-106 | LOADED | Click → confirm |
| 8 | `btnResetFilters` | COMMAND | Xoá `search`/`category`/`status`, về trang 1 | `DescriptionCodeListQuery` (rỗng) | ALGO-101 | LOADED | Click |
| 9 | `btnCancelCreate` | COMMAND | Huỷ phiếu, về view `list` | — | — | LOADED | Click |

### 11.3 L1 — Criteria Strip (FILTER, trên result — REL-005)

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 10 | `filterSearch` | FILTER | Tìm theo mã hoặc nhãn | `DescriptionCodeListQuery.search` | ALGO-101 | LOADED | Input (debounce 250ms) |
| 11 | `filterCategory` | FILTER | Lọc theo nhóm tổng hợp | `.category` | ALGO-101 | LOADED | Change |
| 12 | `filterStatus` | FILTER | Lọc theo vòng đời | `.status` | ALGO-101 | LOADED | Change |

### 11.4 L1 — Table (PRIMARY anchor)

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 13 | `codeTable` | DISPLAY | Projection danh mục mã mô tả | `DescriptionCodeListVM.items` | ALGO-101 | LOADED | — |
| 14 | `tableCaption` | A11Y | Nêu câu hỏi bảng trả lời (A11Y-002) | — | — | LOADED | sr-only |
| 15 | `colCode` | DISPLAY | Định danh mã 4 số | `DescriptionCodeListItemVM.id` | ALGO-101 | LOADED | — |
| 16 | `colLabel` | DISPLAY | Nhãn hiển thị trên báo cáo | `.label` | ALGO-101 | LOADED | — |
| 17 | `colCategory` | DISPLAY | Nhóm tổng hợp dòng tiền | `.category` | ALGO-101 | LOADED | — |
| 18 | `colStatus` | STATUS | Vòng đời: đang dùng / ngưng dùng | `.status` | ALGO-101 | LOADED | — |
| 19 | `colUsage` | STATUS | Số lượt tham chiếu + khoá category | `.usageCount` · `.isCategoryLocked` | ALGO-101 · ALGO-105 | LOADED | — |
| 20 | `tableRow` | SELECTION | Chọn 1 mã làm đối tượng cho mọi action | `.id` | ALGO-101 (đọc) → 103/104/106 (ghi) | LOADED | Click · ↑↓ · Enter (1 tab stop) |
| 21 | `skeletonRow` | FEEDBACK | Đang tải tập mã (ALGO-101) | — | ALGO-101 | LOADING | — |
| 22 | `emptyState` | FEEDBACK | Catalogue chưa có mã nào | `totalItems === 0` | ALGO-101 | EMPTY | — |
| 23 | `emptyStateHint` | NAVIGATION | Gợi ý bấm Thêm mới để tạo mã đầu tiên | — | ALGO-102 | EMPTY | Click → view `create` |
| 24 | `errorState` | FEEDBACK | ALGO-101 không tải được danh mục | — | ALGO-101 | ERROR | — |
| 25 | `btnRetry` | COMMAND | Chạy lại ALGO-101 sau lỗi | `DescriptionCodeListQuery` | ALGO-101 | ERROR | Click |
| 26 | `resultSummary` | DISPLAY | Bao nhiêu mã đang dùng / ngưng trong tập kết quả | `.totalActive` · `.totalInactive` · `.totalItems` | ALGO-101 | LOADED | — |

### 11.5 L1 — Pagination

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 27 | `pagination` | NAVIGATION | Duyệt catalogue tối đa 9999 mã theo trang | `.page` · `.totalPages` | ALGO-101 | LOADED | Click |
| 28 | `pageSizeSelect` | FILTER | Số dòng mỗi trang | `.pageSize` | ALGO-101 | LOADED | Change |

### 11.6 L2 — View `create` (phiếu đăng ký — PATTERN-005 Màn B)

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 29 | `createTitle` | DISPLAY | Phiếu tạo mã mới | — | — | LOADED | — |
| 30 | `codeInput` | INPUT | Mã 4 số — người dùng tự nhập | `CreateDescriptionCodeInput.id` | ALGO-102 | INVALID | Input |
| 31 | `labelInput` | INPUT | Nhãn mô tả (bắt buộc) | `.label` | ALGO-102 | INVALID | Input |
| 32 | `categorySelect` | INPUT | Nhóm tổng hợp (bắt buộc) | `.category` | ALGO-102 | INVALID | Change |
| 33 | `btnSave` | COMMAND | Đăng ký mã mới | `CreateDescriptionCodeInput` | ALGO-102 | PROCESSING | Click |
| 34 | `codeError` | VALIDATION | INV-DESC-001 sai định dạng · INV-DESC-002 trùng mã | — | ALGO-102 | INVALID | Inline |
| 35 | `labelError` | VALIDATION | INV-DESC-007 rỗng/quá 120 ký tự | — | ALGO-102 | INVALID | Inline |
| 36 | `categoryError` | VALIDATION | INV-DESC-003 chưa chọn | — | ALGO-102 | INVALID | Inline |

### 11.7 L2 — Modal sửa (DETAIL, IX-004 — ngắn)

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 37 | `editModal` | FEEDBACK | Sửa 1 mã đã chọn | — | ALGO-103 | LOADED | Mở · focus trap · Esc đóng |
| 38 | `editLabelInput` | INPUT | Sửa nhãn — INV-DESC-008 cho phép kể cả khi đã dùng | `UpdateDescriptionCodePatch.label` | ALGO-103 | INVALID | Input |
| 39 | `editCategorySelect` | INPUT | Đổi nhóm — **khoá** khi `usageCount > 0` | `.category` | ALGO-103 | INVALID | Change (disabled khi khoá) |
| 40 | `editUsageNote` | DISPLAY | Giải thích vì sao nhóm bị khoá | `.usageCount` · `.isCategoryLocked` | ALGO-105 | LOADED | — |
| 41 | `btnModalSave` | COMMAND | Lưu thay đổi | `UpdateDescriptionCodePatch` | ALGO-103 | PROCESSING | Click |
| 42 | `btnModalCancel` | COMMAND | Huỷ, không ghi | — | — | LOADED | Click |

### 11.8 L3 — Feedback dùng chung

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 43 | `confirmDialog` | FEEDBACK | Xác nhận ngưng / kích hoạt lại trước khi ghi | — | ALGO-104 · ALGO-106 | LOADED | Esc = Hủy |
| 44 | `toastMessage` | FEEDBACK | Báo kết quả command | — | 102…106 | SUCCESS | Tự tắt 3s |

**Tổng: 44 items** — đạt chuẩn ≥ 30.

### 11.9 Loại bị cố ý loại (không phải quên)

| Loại | Lý do |
|---|---|
| **Checkbox cột chọn** | `R-ix-05`: master-detail dùng **selection thay thế** (1 dòng), không multi-select. Checkbox ngụ ý thao tác hàng loạt — không có use case hàng loạt ở đây → thêm checkbox là tạo UI mồ côi |
| **Date picker** | Catalogue không có điều kiện theo ngày; `createdAt`/`updatedAt` chỉ hiển thị, không lọc |
| **Tab** | `NAV-002`: 1 vùng chính + 1 modal, không có view loại trừ nhau |
| **Chart** | `CHART-001`: câu hỏi "bao nhiêu mã theo nhóm/nhóm nào" trả lời bằng **cột + bộ lọc**, không cần biểu đồ. Catalogue 10–9999 dòng → `TABLE-FIRST-001` |
| **Drawer** | `IX-004`: modal 2 field đủ; drawer là vùng lớn thừa |
| **KPI card** | `SPACE-012`: chỉ 3 con số đếm trên tập filter → `resultSummary` trong panel header đủ, không dựng KPI wall |
| **`Mô tả` / `Ghi chú` textarea** | Không có trong entity → fake UI (FINAL-SIMP-TEST) |
| **Trường `Trạng thái` readonly trong form** | Suy ra được từ `colStatus`; `editUsageNote` đã cho biết ngữ cảnh cần thiết |

## 12. Validation Rules & Error Message

| Rule | Điều kiện | Lỗi (vi / en) | Nơi hiển thị |
|---|---|---|---|
| V-001 | `id` không khớp `/^[0-9]{4}$/` | Mã phải gồm đúng 4 chữ số / Code must be exactly 4 digits | `codeError` |
| V-002 | `id` đã tồn tại | Mã này đã có trong danh mục / This code already exists in the catalogue | `codeError` |
| V-003 | `label` rỗng sau trim | Tên mô tả không được để trống / Description is required | `labelError` |
| V-004 | `label` > 120 ký tự | Tên mô tả không được vượt quá 120 ký tự / Description must not exceed 120 characters | `labelError` |
| V-005 | `category` rỗng | Vui lòng chọn nhóm tổng hợp / Please choose a category | `categoryError` |
| V-006 | `usageCount > 0` khi ngưng | Không thể ngưng — mã đang được dùng trong {n} lượt ghi nhận / Cannot deactivate — referenced by {n} entries | `toastMessage` |
| V-007 | `usageCount > 0` khi kích hoạt lại | Không thể kích hoạt lại — mã vẫn đang được dùng / Cannot reactivate — still referenced | `toastMessage` |
| V-008 | Đổi `category` khi `usageCount > 0` | Không thể đổi nhóm khi mã đã có lịch sử / Cannot change category once referenced | `editUsageNote` + `toastMessage` |
| V-009 | Ngưng mã ACTIVE cuối cùng của `OPERATING` | Phải giữ ít nhất 1 mã hoạt động kinh doanh đang dùng / Must keep at least one active Operating code | `toastMessage` |

## 13. External Dependencies

| Phụ thuộc | Hướng | Ghi chú |
|---|---|---|
| `CashFlowStatement` | ACC-005 **đọc** usageCount từ đây (ALGO-105) | Không ghi ngược — tạo/xoá dòng tiền không đổi `status` của mã |
| `CashFlowEntryPicker` | ACC-005 **phát** `DescriptionCodeDeactivated` / `Reactivated` | Picker lọc theo `isSelectable` |
| `DescriptionCodeAuditLog` | ACC-005 **phát** cả 4 event | Ghi lại ai đổi mã lúc nào |
| `DescriptionCodeCache` | ACC-005 **phát** cả 4 event | Xoá cache danh mục sau mỗi command |

## 14. Data Lineage

| Màn hình | Nguồn | Đường đi |
|---|---|---|
| ACC-005 | Seed 10 mã + usageCount từ `CashFlowStatement` | Entity → `DescriptionCodeService.list` → ALGO-101 → `DescriptionCodeListVM` → `items[]` → `tableRow` |
| ACC-005 | Nhập form `create` | `codeInput`/`labelInput`/`categorySelect` → `CreateDescriptionCodeInput` → ALGO-102 → `DescriptionCode` |
| ACC-001 (kế thừa) | Chọn mã khi nhập dòng tiền | `CashFlowEntryPicker` lọc `isSelectable === true` → `descriptionId` |

## 15. Edge Cases

| Tình huống | Xử lý |
|---|---|
| Catalogue rỗng | `EMPTY` + gợi ý Thêm mới |
| Filter không khớp dòng nào | `EMPTY_FILTERED` + nút Xoá lọc |
| `search` > 120 ký tự | Chặn trên client, không gọi ALGO |
| Trang > `totalPages` sau khi filter | ALGO-101 clamp về `totalPages` |
| `pageSize` không thuộc {20,50,100} | ALGO-101 fallback `20` |
| Ngưng mã đã `INACTIVE` | ALGO-104 trả `BusinessException` idempotent-không, UI không hiện nút |
| Kích hoạt lại mã đã `ACTIVE` | ALGO-106 idempotent, trả về chính nó |
| Label chỉ khác khoảng trắng đầu/cuối | Trim trước khi so sánh, không ghi |
| Mã có `usageCount > 0` mà user đổi cả label + category | ALGO-103 áp INV-DESC-009 cho category, vẫn ghi label |
| Song thao tác 2 admin cùng lúc | Domain chấp nhận last-write-wins; event log giữ vết thay đổi |

## 16. Data Consistency (§15)

| Kiểm tra | Kết quả |
|---|---|
| Mã trong ACC-005 khớp ACC-001 | 0001/0002/0003 khớp nhãn ACC-001. **Lệch**: ACC-001 có `"Lương tháng 9"` nhưng ACC-005 dùng `0004 Trả lương` → khi migrate ACC-001 phải map `"Lương tháng 9"` → `0004`. Ghi nhận tại SPEC §14. |
| `usageCount` khớp thực tế | 7 mã có `usageCount = 1` (mỗi mã 1 dòng tiền) · 3 mã `0` |
| INV-AGGR-01 trên seed | OPERATING & ACTIVE = 4 mã ✅ |
| `nextCode()` | **0011** |

## 17. Step 1 (3b) — Tự đánh giá cuối

| Câu hỏi | Trả lời |
|---|---|
| Mọi entity có id? id duy nhất? | ✅ `DescriptionCodeId`, PK INV-DESC-002 |
| Mọi event có producer + consumer? | ✅ 4 event × 3 consumer (§7) |
| Mọi service method có input/output/side effect? | ✅ 6/6 trong §6, 6/6 ALGO file |
| Mọi validation có error message? | ✅ 9/9 V-001…V-009 (§12) |
| Invariant nào có thể break? | INV-AGGR-01 (đã kiểm trên seed). INV-DESC-004/005 bị break bởi dữ liệu `usageCount` sai → phụ thuộc ALGO-105 đúng. |
| Entity/VO nào thừa? | ~~`description`~~ ~~`notes`~~ đã xoá (FINAL-SIMP-TEST) |
| Gap nào còn lại? | Không. → **Step 1 DONE** |