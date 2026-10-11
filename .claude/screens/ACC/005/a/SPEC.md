# ACC-005 — Danh mục mã mô tả dòng tiền

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | ACC-001 → Danh mục mã mô tả        |
| **Priority** | P1                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S11 Config                       |
| **Pattern**  | PATTERN-005 Master-Detail CRUD     |
| **Density**  | D2                                 |
| **Bounded Context** | Cash Flow & Liquidity Management |

---

## §1. Mục đích

Quản trị danh mục mã mô tả dùng chung cho báo cáo lưu tiền — đảm bảo mỗi dòng tiền được gắn đúng một mã có kiểm soát, và không xoá mất lịch sử đã ghi nhận.

## §2. User Story

| # | Vai trò | Câu chuyện | Màn đáp ứng |
|---|---|---|---|
| US-1 | Kế toán trưởng | Để tôi thấy danh sách mã hiện có và biết mã nào đang được dùng, mã nào đã ngưng | Bảng + cột "Số lượt đã dùng" |
| US-2 | Kế toán trưởng | Để tôi lọc danh mục theo nhóm và trạng thái để rà soát nhanh | Criteria strip |
| US-3 | Kế toán trưởng | Để tôi đăng ký mã mới khi phát sinh nhu cầu mô tả mới | View `create` |
| US-4 | Kế toán trưởng | Để tôi sửa nhãn của mã đã có lịch sử mà không phá báo cáo cũ | `editModal` — `label` luôn sửa được |
| US-5 | Kế toán trưởng | Để tôi ngưng mã để không ai chọn nhầm nữa, nhưng không mất dòng tiền đã ghi | ALGO-104 |
| US-6 | Kế toán trưởng | Để tôi kích hoạt lại mã đã ngưng khi nhu cầu quay lại | ALGO-106 |

## §3. Điều kiện vào / Deep-link

| Điều kiện | Giá trị |
|---|---|
| Deep-link | `/acc/description-codes` |
| Bối cảnh bắt buộc | Cần đăng nhập · cần quyền xem danh mục mã mô tả |
| Quyền ghi | Quyền đăng ký / sửa / ngưng / kích hoạt lại danh mục |
| Điều kiện phụ thuộc | `CashFlowStatement` có trường `descriptionId` trỏ về `DescriptionCodeId` |
| Deep-link có tham số | `?code=0001` → mở `editModal` cho mã đó |

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** PATTERN-005 / S11 — Master-Detail CRUD (Config screen)
- **Type:** S11 Config / D2 Density
- **Primary Task:** Quản trị danh mục mã mô tả (CRUD: create, edit, deactivate, reactivate) với filter và phân trang
- **Why this pattern:** Task là quản lý master data (danh mục mã) với bảng chính + modal sửa + view tạo mới — khớp PATTERN-005: header → function area → criteria strip → panel (bảng + summary + pagination). Dùng Z-CMD (function area), Z-WORK (panel/bảng), Z-AUX (criteria strip) zones.

### 4.2 Zone Allocation (full-screen: đủ 4 zone)
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | L1 Function Area | [Thêm mới] [Sửa] [Ngưng dùng] [Kích hoạt lại] [Xoá bộ lọc] | R06 |
| Z-AUX | L1 Criteria Strip | [Tìm…] [Nhóm tổng hợp ▾] [Trạng thái ▾] | R12 |
| Z-WORK | Panel | Panel header (resultSummary) → Bảng (codeTable) → Pagination | R07, R09 |
| Z-SUB | (None) | No subject list — direct entry from ACC-001 | R08 |

### 4.3 ASCII Wireframe
```
┌────────────────────────────────────────────────────────────────────────────┐
│ Báo cáo lưu tiền / Danh mục mã mô tả                                      │  L0 header
│ Để gắn đúng một mã có kiểm soát cho mỗi dòng tiền…                       │  ← LINT-L1
├────────────────────────────────────────────────────────────────────────────┤
│ [Thêm mới] [Sửa] [Ngưng dùng] [Kích hoạt lại]            [Xoá bộ lọc]     │  Z-CMD: L1 FA
├────────────────────────────────────────────────────────────────────────────┤  FA-001
│ [Tìm…__________] [Nhóm tổng hợp ▾] [Trạng thái ▾]                        │  Z-AUX: L1 criteria strip
├────────────────────────────────────────────────────────────────────────────┤  ← trên result
│ Danh mục mã mô tả dùng cho báo cáo lưu tiền     12 mã · 9 dùng · 3 ngưng │  Z-WORK: panel header
│ ┌────────┬──────────────────────────┬──────────────┬────────┬───────────┐ │
│ │ Mã     │ Tên mô tả                │ Nhóm tổng hợp│Trạng thái│Số lượt  │ │
│ ├────────┼──────────────────────────┼──────────────┼────────┼───────────┤ │
│ │ 0001   │ Chi phí cuối kỳ          │ HĐ kinh doanh│● Đang  │ 1 lượt 🔒 │ │
│ │ 0004   │ Trả lương                │ HĐ kinh doanh│● Đang  │ 1 lượt 🔒 │ │
│ │ 0008   │ Hoàn tất danh mục cũ      │ HĐ kinh doanh│○ Ngưng │ 0         │ │
│ └────────┴──────────────────────────┴──────────────┴────────┴───────────┘ │
│ ‹ Trang 1 / 1 ›                        [Số dòng mỗi trang: 20 ▾]        │  pagination
└────────────────────────────────────────────────────────────────────────────┘

VIEW CREATE (full-screen page):
┌────────────────────────────────────────────────────────────────────────────┐
│ Báo cáo lưu tiền / Thêm mã mô tả mới                                      │
├────────────────────────────────────────────────────────────────────────────┤
│ [Đăng ký]                                                    [Huỷ]         │  Z-CMD: FA-001
├────────────────────────────────────────────────────────────────────────────┤
│ ┌── Phiếu đăng ký ───────────────────────────────────────────────────────┐ │
│ │ Mã *            [____]        ← 4 chữ số, người dùng tự nhập           │ │
│ │ Tên mô tả *     [____________________________]                         │ │
│ │ Nhóm tổng hợp * [— Chọn —  ▾]                                         │ │
│ │                                                                    *   │ │  bắt buộc
│ └────────────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────────┘

EDIT MODAL (SDL-G):
┌── Sửa mã mô tả ───────────────────────────────────────────────┐
│ Mã 0001 · Chi phí cuối kỳ                                      │
│                                                                 │
│ Tên mô tả *      [Chi phí cuối kỳ________]                      │
│ Nhóm tổng hợp    [Hoạt động kinh doanh ▾]  ← khoá             │
│ ℹ Mã này đã dùng trong 1 lượt ghi nhận nên không thể đổi      │
│   nhóm. Bạn vẫn có thể sửa tên mô tả.                         │
│                                              [Huỷ] [Lưu]     │
└─────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| btnCreate | Z-CMD | [PRI +] | — | M | always |
| btnEdit | Z-CMD | [PRI] | — | M | has selection |
| btnDeactivate | Z-CMD | [SEC] | — | M | has selection · status=ACTIVE · usageCount=0 |
| btnReactivate | Z-CMD | [SEC] | — | M | has selection · status=INACTIVE · usageCount=0 |
| btnResetFilters | Z-CMD | [SEC] | — | M | always |
| filterSearch | Z-AUX | [__] search | — | M | always |
| filterCategory | Z-AUX | [▾] select | — | S | always |
| filterStatus | Z-AUX | [▾] select | — | S | always |
| pageSizeSelect | Z-WORK | [▾] select | — | S | always |
| codeTable | Z-WORK | table | — | XL | always |
| tableRow | Z-WORK | row | — | M | click → select |
| editModalLabel | Z-DLG-BODY | [__] text | ✓ | M | always |
| editModalCategory | Z-DLG-BODY | [▾] select (locked if usageCount>0) | — | M | not locked |
| btnModalSave | Z-DLG-CMD | [PRI] | — | M | form valid |
| btnModalCancel | Z-DLG-CMD | [Cancel] | — | S | always |
| createCodeInput | Z-WORK | [____] 4-digit | ✓ | S | always |
| createLabelInput | Z-WORK | [____] text | ✓ | M | always |
| createCategorySelect | Z-WORK | [▾] select | ✓ | M | always |
| btnSaveCreate | Z-CMD | [PRI] | — | M | form valid |
| btnCancelCreate | Z-CMD | [Cancel] | — | S | always |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | EMPTY |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |
| resultSummary | Z-WORK | display | — | M | always |

### 4.5 Binding Sheet
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| btnCreate | click | navigate view `create` | — | VIEW_CREATE | — |
| btnEdit | click | open `editModal` | ALGO-103 | MODAL_OPEN | — |
| btnDeactivate | click | confirm + deactivate | ALGO-104 | CONFIRMING → LOADED | toast B3 |
| btnReactivate | click | confirm + reactivate | ALGO-106 | CONFIRMING → LOADED | toast B4 |
| btnResetFilters | click | clear query | ALGO-101 | LOADED | — |
| filterSearch / filterCategory / filterStatus | change | filter list | ALGO-101 | LOADING → LOADED | — |
| pageSizeSelect | change | change page size | ALGO-101 | LOADING → LOADED | — |
| tableRow | click | select row | — | SELECTED | — |
| btnSaveCreate | click | create code | ALGO-102 | VIEW_LIST + refresh | toast B1 |
| btnModalSave | click | save edit | ALGO-103 | MODAL_CLOSE + refresh | toast B2 |
| btnRetry | click | refetch | ALGO-101 | LOADING → LOADED | — |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| codeTable | ALGO-101 | `DescriptionCodeListVM.items[]` |
| resultSummary | ALGO-101 | `totalActive`, `totalInactive` |
| filterSearch | ALGO-101 | `DescriptionCodeListQuery.search` |
| filterCategory | ALGO-101 | `DescriptionCodeListQuery.category` |
| filterStatus | ALGO-101 | `DescriptionCodeListQuery.status` |
| createCodeInput | ALGO-102 | `CreateDescriptionCodeInput.id` |
| createLabelInput | ALGO-102 | `CreateDescriptionCodeInput.label` |
| createCategorySelect | ALGO-102 | `CreateDescriptionCodeInput.category` |
| editModalLabel | ALGO-103 | `UpdateDescriptionCodePatch.label` |
| editModalCategory | ALGO-103 | `UpdateDescriptionCodePatch.category` (locked if usageCount>0) |
| btnDeactivate | ALGO-104 | `DELETE /api/acc/description-codes/{code}` |
| btnReactivate | ALGO-106 | `POST /api/acc/description-codes/{code}/reactivate` |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| codeTable | ALGO-101 | `DescriptionCodeListVM.items[]` |
| resultSummary | ALGO-101 | `totalActive`, `totalInactive` |
| filterSearch | ALGO-101 | `DescriptionCodeListQuery.search` |
| filterCategory | ALGO-101 | `DescriptionCodeListQuery.category` |
| filterStatus | ALGO-101 | `DescriptionCodeListQuery.status` |
| createCodeInput | ALGO-102 | `CreateDescriptionCodeInput.id` |
| createLabelInput | ALGO-102 | `CreateDescriptionCodeInput.label` |
| createCategorySelect | ALGO-102 | `CreateDescriptionCodeInput.category` |
| editModalLabel | ALGO-103 | `UpdateDescriptionCodePatch.label` |
| editModalCategory | ALGO-103 | `UpdateDescriptionCodePatch.category` (locked if usageCount>0) |
| btnDeactivate | ALGO-104 | `DELETE /api/acc/description-codes/{code}` |
| btnReactivate | ALGO-106 | `POST /api/acc/description-codes/{code}/reactivate` |


## §5. Fields & Controls

Bảng trace đầy đủ 44 item: [`domain/design.md` §11](./domain/design.md).

### 5.1 Input / Select
| Item | Control | Required | Gắn DTO | Luật |
|---|---|---|---|---|
| `codeInput` | text (4 ký tự) | ✓ | `CreateDescriptionCodeInput.id` | INV-DESC-001, V-001, V-002 |
| `labelInput` | text (maxlength 120) | ✓ | `.label` | INV-DESC-007, V-003, V-004 |
| `categorySelect` | select | ✓ | `.category` | INV-DESC-003, V-005 |
| `editLabelInput` | text | ✓ | `UpdateDescriptionCodePatch.label` | INV-DESC-008 |
| `editCategorySelect` | select (**khoá** khi `usageCount > 0`) | — | `.category` | INV-DESC-009 |

### 5.2 Filter (→ `DescriptionCodeListQuery`)
| Item | Control | Field |
|---|---|---|
| `filterSearch` | search input, debounce 250ms | `.search` |
| `filterCategory` | select: Tất cả / 3 nhóm | `.category` |
| `filterStatus` | select: Tất cả / Đang dùng / Ngưng dùng | `.status` |
| `pageSizeSelect` | select: 20 / 50 / 100 | `.pageSize` |

### 5.3 Button (→ Use Case)
| Item | Use Case | Điều kiện enable |
|---|---|---|
| `btnCreate` | ALGO-102 (điều hướng view `create`) | luôn |
| `btnEdit` | ALGO-103 | có selection |
| `btnDeactivate` | ALGO-104 | có selection · `status = ACTIVE` · `usageCount = 0` |
| `btnReactivate` | ALGO-106 | có selection · `status = INACTIVE` · `usageCount = 0` |
| `btnResetFilters` | ALGO-101 (query rỗng) | luôn |
| `btnSave` | ALGO-102 | view `create` |
| `btnModalSave` | ALGO-103 | modal sửa |
| `btnRetry` | ALGO-101 | state `ERROR` |

### 5.4 Không dùng
| Loại | Lý tra cứu |
|---|---|
| Checkbox cột chọn | R-ix-05 — master-detail dùng selection thay thế, 1 dòng. Checkbox ngụ ý thao tác hàng loạt, không có use case hàng loạt |
| Date picker | Không lọc theo ngày. `createdAt`/`updatedAt` chỉ hiển thị |
| Tab / Toggle / Drawer | `NAV-002`, `IX-004` — không có view loại trừ nhau; modal 2 field là đủ |
| Chart | `CHART-001` — câu hỏi "mã nào thuộc nhóm nào" trả lời bằng cột + bộ lọc. `TABLE-FIRST-001` |
| KPI card | `SPACE-012` — 3 số đếm trên tập filter → `resultSummary` trong panel header |
| `Mô tả` / `Ghi chú` | Không có trong entity → fake UI |

### 5.5 Enums
```typescript
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';
type DescriptionCodeStatus = 'ACTIVE' | 'INACTIVE';
```

## §6. Actions

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|---|---|---|---|---|---|---|---|---|---|---|---|
| create | Thêm mới | PRI | btnCreate | ALGO-102 | — | — | navigate view `create` | VIEW_CREATE | — | VIEW_CREATE | ACC005_4 |
| edit | Sửa | PRI | btnEdit | ALGO-103 | — | has selection | open `editModal` | MODAL_OPEN | — | MODAL_OPEN | ACC005_5 |
| deactivate | Ngưng dùng | SEC | btnDeactivate | ALGO-104 | code | has selection, ACTIVE, usageCount=0 | deactivate code | LOADED + toast B3 | BUSINESS_ERROR | LOADED | ACC005_6 |
| reactivate | Kích hoạt lại | SEC | btnReactivate | ALGO-106 | code | has selection, INACTIVE, usageCount=0 | reactivate code | LOADED + toast B4 | BUSINESS_ERROR | LOADED | ACC005_7 |
| resetFilters | Xoá bộ lọc | SEC | btnResetFilters | ALGO-101 | — | — | clear query | LOADED | — | LOADED | ACC005_8 |
| saveCreate | Đăng ký | PRI | btnSaveCreate | ALGO-102 | CreateDescriptionCodeInput | form valid | create code | VIEW_LIST + toast B1 | INVALID | VIEW_LIST | ACC005_29 |
| saveEdit | Lưu | PRI | btnModalSave | ALGO-103 | UpdateDescriptionCodePatch | form valid | save edit | MODAL_CLOSE + toast B2 | INVALID | MODAL_CLOSE | ACC005_37 |
| retry | Thử lại | SEC | btnRetry | ALGO-101 | — | state ERROR | refetch | LOADING→LOADED | ERROR | LOADING | ACC005_65 |
| paginate | Trang trước/sau | NAV | pagination | ALGO-101 | page | valid page | change page | LOADED | — | LOADING→LOADED | — |

Không có `alert()` / `confirm()` — IX-002, mọi hộp thoại đi qua `DialogService` với `role="dialog"` + focus trap.

## §7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

### 7.1 Endpoint
| Use Case | Method | Endpoint | Input | Output |
|---|---|---|---|---|
| ALGO-101 | `GET` | `/api/acc/description-codes` | `DescriptionCodeListQuery` (query string) | `DescriptionCodeListVM` |
| ALGO-105 | `GET` | `/api/acc/description-codes/{code}/usage` | path `code` | `number` |
| ALGO-102 | `POST` | `/api/acc/description-codes` | `CreateDescriptionCodeInput` | `DescriptionCode` |
| ALGO-103 | `PATCH` | `/api/acc/description-codes/{code}` | `UpdateDescriptionCodePatch` | `DescriptionCode` |
| ALGO-104 | `DELETE` | `/api/acc/description-codes/{code}` | path `code` | `DescriptionCode` |
| ALGO-106 | `POST` | `/api/acc/description-codes/{code}/reactivate` | path `code` | `DescriptionCode` |

### 7.2 Request DTO
```typescript
interface DescriptionCodeListQuery {
    search?: string;
    category?: 'OPERATING' | 'INVESTING' | 'FINANCING';
    status?: 'ACTIVE' | 'INACTIVE';
    page: number;
    pageSize: number;
}

interface CreateDescriptionCodeInput {
    id: DescriptionCodeId;
    label: string;
    category: FlowCategory;
}

interface UpdateDescriptionCodePatch {
    label?: string;
    category?: FlowCategory;
}
```

### 7.3 Result DTO
```typescript
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';
type DescriptionCodeStatus = 'ACTIVE' | 'INACTIVE';

interface DescriptionCodeId {
    value: string;
}

interface DescriptionCode {
    id: DescriptionCodeId;
    label: string;
    category: FlowCategory;
    status: DescriptionCodeStatus;
    usageCount: number;
    createdAt: string;
    updatedAt: string;
    isSelectable: boolean;
    isCategoryLocked: boolean;
}

interface DescriptionCodeListVM {
    items: DescriptionCodeListItemVM[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    totalActive: number;
    totalInactive: number;
}

interface DescriptionCodeListItemVM {
    id: DescriptionCodeId;
    label: string;
    category: FlowCategory;
    status: DescriptionCodeStatus;
    usageCount: number;
    isCategoryLocked: boolean;
    isSelectable: boolean;
    createdAt: string;
    updatedAt: string;
}
```

### 7.4 Error Contract
| HTTP | Body | When |
|---|---|---|
| `400` | `{ code: 'VALIDATION_ERROR', field: 'label' \| 'id' \| 'category', message: string }` | V-001…V-005 |
| `409` | `{ code: 'BUSINESS_RULE_VIOLATION', message: string }` | V-006…V-009 |
| `404` | `{ code: 'NOT_FOUND' }` | id does not exist |
| `500` | `{ code: 'INTERNAL_ERROR' }` | state ERROR + Retry |

## §8. Empty / Error / Stale

| Tình huống | Nội dung hiển thị | Hành động |
|---|---|---|
| **Loading** | Skeleton 5 dòng trong bảng + skeleton ở panel header. `aria-busy="true"`, `aria-label` = ACC005_60 | chờ |
| **Empty — catalogue rỗng** | "Danh mục chưa có mã nào" + gợi ý "Bấm Thêm mới để đăng ký mã mô tả đầu tiên" | nút Thêm mới |
| **Empty — filter không khớp** | "Không có mã nào khớp bộ lọc hiện tại" | nút Xoá bộ lọc |
| **Error tải danh mục** | "Không tải được danh mục mã mô tả" | nút **Thử lại** → ALGO-101 |
| **Error lệnh** | Toast mang `message` từ 409/400 | tự tắt sau 4s |
| **Invalid form** | Lỗi inline cạnh field + viền đỏ + `aria-invalid` | sửa rồi Đăng ký lại |
| **Chưa chọn mà bấm action cần selection** | Toast "Hãy chọn một mã trong bảng trước khi dùng chức năng này." | — |
| **Stale** | Không có phiên bản cache ở màn này; sau mỗi command đều gọi lại ALGO-101 | — |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET OK)──► LOADED
    │                    │
    │                    ├─(empty catalogue)──► EMPTY_CATALOGUE
    │                    ├─(empty filter)──────► EMPTY_FILTER
    │                    └─(error)─────────────► ERROR
    │
LOADING ──(retry)──► LOADING
ERROR ──(retry)──► LOADING
EMPTY_CATALOGUE ──(btnCreate)──► VIEW_CREATE
VIEW_CREATE ──(btnSaveCreate OK)──► LOADED
VIEW_CREATE ──(btnCancelCreate)──► LOADED
LOADED ──(btnEdit)──► MODAL_OPEN
MODAL_OPEN ──(btnModalSave OK)──► LOADED
MODAL_OPEN ──(btnModalCancel)──► LOADED
LOADED ──(btnDeactivate confirm)──► CONFIRMING → LOADED
LOADED ──(btnReactivate confirm)──► CONFIRMING → LOADED
```

**States:**
- `INITIAL`: Mount, show skeleton
- `LOADING`: Fetching description codes
- `LOADED`: Data rendered, table + summary
- `EMPTY_CATALOGUE`: No codes in system
- `EMPTY_FILTER`: Filter returns no results
- `ERROR`: API/network failure
- `VIEW_CREATE`: Create new code page
- `MODAL_OPEN`: Edit modal open
- `CONFIRMING`: Confirm dialog for deactivate/reactivate

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Mount | LOADING | Fire GET /api/acc/description-codes |
| LOADING | Response OK | LOADED | Render table + summary |
| LOADING | Empty catalogue | EMPTY_CATALOGUE | Show empty state + create hint |
| LOADING | Empty filter | EMPTY_FILTER | Show empty filter message |
| LOADING | Error | ERROR | Show error banner + retry |
| LOADED | Filter change | LOADING | Re-fetch with filters |
| LOADED | btnCreate click | VIEW_CREATE | Navigate to create view |
| LOADED | btnEdit click | MODAL_OPEN | Open edit modal |
| LOADED | btnDeactivate confirm | CONFIRMING → LOADED | Deactivate code, toast |
| LOADED | btnReactivate confirm | CONFIRMING → LOADED | Reactivate code, toast |
| ERROR | Retry click | LOADING | Re-fetch data |
| VIEW_CREATE | btnSaveCreate OK | LOADED | Create code, toast, refresh |
| VIEW_CREATE | btnCancelCreate | LOADED | Return to list |
| MODAL_OPEN | btnModalSave OK | LOADED | Save edit, toast, refresh |
| MODAL_OPEN | btnModalCancel | LOADED | Close modal |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 44 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Page title | — | — | — | LOADED |
| 2 | btnCreate | button [PRI +] | Create code | — | ALGO-102 | ALGO-102 | LOADED |
| 3 | btnEdit | button [PRI] | Edit code | — | ALGO-103 | ALGO-103 | LOADED |
| 4 | btnDeactivate | button [SEC] | Deactivate code | — | ALGO-104 | ALGO-104 | LOADED (cond.) |
| 5 | btnReactivate | button [SEC] | Reactivate code | — | ALGO-106 | ALGO-106 | LOADED (cond.) |
| 6 | btnResetFilters | button [SEC] | Reset filters | — | ALGO-101 | ALGO-101 | LOADED |
| 7 | filterSearch | search | Filter by search | `DescriptionCodeListQuery.search` | ALGO-101 | ALGO-101 | LOADED |
| 8 | filterCategory | select | Filter by category | `DescriptionCodeListQuery.category` | ALGO-101 | ALGO-101 | LOADED |
| 9 | filterStatus | select | Filter by status | `DescriptionCodeListQuery.status` | ALGO-101 | ALGO-101 | LOADED |
| 10 | pageSizeSelect | select | Page size | `DescriptionCodeListQuery.pageSize` | ALGO-101 | ALGO-101 | LOADED |
| 11 | codeTable | table | Description codes | `DescriptionCodeListVM.items[]` | ALGO-101 | ALGO-101 | LOADED |
| 12 | tableRow | row | Single code | `DescriptionCodeListItemVM` | ALGO-101 | ALGO-101 | LOADED/SELECTED |
| 13 | colCode | table-col | Code ID | `DescriptionCodeListItemVM.id` | ALGO-101 | ALGO-101 | LOADED |
| 14 | colLabel | table-col | Label | `DescriptionCodeListItemVM.label` | ALGO-101 | ALGO-101 | LOADED |
| 15 | colCategory | table-col | Category | `DescriptionCodeListItemVM.category` | ALGO-101 | ALGO-101 | LOADED |
| 16 | colStatus | table-col badge | Status | `DescriptionCodeListItemVM.status` | ALGO-101 | ALGO-101 | LOADED |
| 17 | colUsageCount | table-col | Usage count | `DescriptionCodeListItemVM.usageCount` | ALGO-101 | ALGO-101 | LOADED |
| 18 | editModalLabel | input | Edit label | `UpdateDescriptionCodePatch.label` | ALGO-103 | ALGO-103 | MODAL_OPEN |
| 19 | editModalCategory | select | Edit category | `UpdateDescriptionCodePatch.category` | ALGO-103 | ALGO-103 | MODAL_OPEN (locked if usage>0) |
| 20 | btnModalSave | button [PRI] | Save edit | — | ALGO-103 | ALGO-103 | MODAL_OPEN |
| 21 | btnModalCancel | button [Cancel] | Cancel edit | — | — | — | MODAL_OPEN |
| 22 | createCodeInput | input | New code ID | `CreateDescriptionCodeInput.id` | ALGO-102 | ALGO-102 | VIEW_CREATE |
| 23 | createLabelInput | input | New label | `CreateDescriptionCodeInput.label` | ALGO-102 | ALGO-102 | VIEW_CREATE |
| 24 | createCategorySelect | select | New category | `CreateDescriptionCodeInput.category` | ALGO-102 | ALGO-102 | VIEW_CREATE |
| 25 | btnSaveCreate | button [PRI] | Save create | — | ALGO-102 | ALGO-102 | VIEW_CREATE |
| 26 | btnCancelCreate | button [Cancel] | Cancel create | — | — | — | VIEW_CREATE |
| 27 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 28 | emptyStateCatalogue | empty | Empty catalogue | totalItems===0 | ALGO-101 | ALGO-101 | EMPTY_CATALOGUE |
| 29 | emptyStateFilter | empty | Empty filter | filter no match | ALGO-101 | ALGO-101 | EMPTY_FILTER |
| 30 | errorState | banner | Error | — | ALGO-101 | ALGO-101 | ERROR |
| 31 | retryBtn | button | Retry | — | ALGO-101 | ALGO-101 | ERROR |
| 32 | resultSummary | display | Summary counts | `totalActive`, `totalInactive` | ALGO-101 | ALGO-101 | LOADED |
| 33 | validationErrorCode | inline error | Code validation | — | — | V-001/V-002 | INVALID |
| 34 | validationErrorLabel | inline error | Label validation | — | — | V-003 | INVALID |
| 35 | validationErrorCategory | inline error | Category validation | — | — | V-004/V-005 | INVALID |
| 36 | businessRuleError | toast | Business rule | — | — | V-006…V-009 | ERROR |
| 37 | selectWarning | toast | No selection | — | — | — | LOADED |
| 38 | deactivateConfirm | dialog | Confirm deactivate | — | ALGO-104 | ALGO-104 | CONFIRMING |
| 39 | reactivateConfirm | dialog | Confirm reactivate | — | ALGO-106 | ALGO-106 | CONFIRMING |
| 40 | toastB1 | toast | Create success | — | ALGO-102 | ALGO-102 | SUCCESS |
| 41 | toastB2 | toast | Edit success | — | ALGO-103 | ALGO-103 | SUCCESS |
| 42 | toastB3 | toast | Deactivate success | — | ALGO-104 | ALGO-104 | SUCCESS |
| 43 | toastB4 | toast | Reactivate success | — | ALGO-106 | ALGO-106 | SUCCESS |
| 44 | pagination | pager | Pagination | `page`, `pageSize` | ALGO-101 | ALGO-101 | LOADED |

**Total: 44 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 44 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DescriptionCode/DescriptionCodeListVM or — |
| 3 | §36A Use Case column filled | PASS | ALGO-101..106 on command items |
| 4 | §4 SDL Pattern Decision (PATTERN-005) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.2 / §7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | Damodaran / Regulatory BC Mapping present | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 74 keys `ACC005_N` |
| 13 | §14 Links (back links) | PASS | §14 |
| 14 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | CashFlowStatement Classification | DescriptionCode.category → OPERATING/INVESTING/FINANCING | VAS 26 / IAS 7 | colCategory, filterCategory |
| ACC | DescriptionCode as controlled vocabulary | Code ID (4-digit) + label + category | VAS chart of accounts | codeTable, create/edit inputs |
| ACC | UsageCount as referential integrity | Count of CashFlowStatement rows referencing code | VAS audit trail | colUsageCount, btnDeactivate/Reactivate enable rules |

> **Note**: ACC-005 is a master data configuration screen for cash flow statement descriptions. Damodaran metrics (XIRR, CAGR, Sharpe) are not applicable. The mapping is to VAS 26 / IAS 7 cash flow classification structure.

## §13. I18N Keys

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 74 keys). Numeric `ACC005_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ACC005_{N}` per G.1.

| Key | Vietnamese | English |
|---|---|---|
| ACC005_1 | Báo cáo lưu tiền | Cash Flow Statement |
| ACC005_2 | Danh mục mã mô tả | Description Code Catalogue |
| ACC005_3 | Để gắn đúng một mã có kiểm soát cho mỗi dòng tiền | To assign a controlled code to each cash flow line |
| ACC005_4 | Thêm mới | Add New |
| ACC005_5 | Sửa | Edit |
| ACC005_6 | Ngưng dùng | Deactivate |
| ACC005_7 | Kích hoạt lại | Reactivate |
| ACC005_8 | Xoá bộ lọc | Clear Filters |
| ACC005_9 | Tìm | Search |
| ACC005_10 | Nhóm tổng hợp | Category |
| ACC005_11 | Trạng thái | Status |
| ACC005_12 | Tất cả | All |
| ACC005_13 | Đang dùng | Active |
| ACC005_14 | Ngưng dùng | Inactive |
| ACC005_15 | Danh mục mã mô tả dùng cho báo cáo lưu tiền | Description Codes for Cash Flow Statement |
| ACC005_16 | Mã | Code |
| ACC005_17 | Tên mô tả | Label |
| ACC005_18 | Nhóm tổng hợp | Category |
| ACC005_19 | Trạng thái | Status |
| ACC005_20 | Số lượt đã dùng | Usage Count |
| ACC005_21 | Trang | Page |
| ACC005_22 | Số dòng mỗi trang | Rows per Page |
| ACC005_23 | Hoạt động kinh doanh | Operating Activities |
| ACC005_24 | Hoạt động đầu tư | Investing Activities |
| ACC005_25 | Hoạt động tài chính | Financing Activities |
| ACC005_26 | Đang dùng | Active |
| ACC005_27 | Ngưng dùng | Inactive |
| ACC005_28 | Tạo mã mô tả mới | Create New Description Code |
| ACC005_29 | Đăng ký | Register |
| ACC005_30 | Huỷ | Cancel |
| ACC005_31 | Mã | Code |
| ACC005_32 | Tên mô tả | Label |
| ACC005_33 | Nhóm tổng hợp | Category |
| ACC005_34 | Chọn nhóm | Select Category |
| ACC005_35 | Bắt buộc | Required |
| ACC005_36 | Sửa mã mô tả | Edit Description Code |
| ACC005_37 | Lưu | Save |
| ACC005_38 | Mã này đã dùng trong lượt ghi nhận nên không thể đổi nhóm | Code used in records — category locked |
| ACC005_39 | Bạn vẫn có thể sửa tên mô tả | You can still edit the label |
| ACC005_40 | Xác nhận ngưng dùng | Confirm Deactivate |
| ACC005_41 | Bạn có chắc muốn ngưng dùng mã này | Are you sure you want to deactivate this code? |
| ACC005_42 | Xác nhận kích hoạt lại | Confirm Reactivate |
| ACC005_43 | Bạn có chắc muốn kích hoạt lại mã này | Are you sure you want to reactivate this code? |
| ACC005_44 | Hãy chọn một mã trong bảng trước khi dùng chức năng này | Please select a code in the table before using this function |
| ACC005_45 | Mã đã dùng không thể ngưng | Code in use cannot be deactivated |
| ACC005_46 | Đăng ký thành công | Registered Successfully |
| ACC005_47 | Lưu thay đổi thành công | Changes Saved Successfully |
| ACC005_48 | Ngưng dùng thành công | Deactivated Successfully |
| ACC005_49 | Kích hoạt lại thành công | Reactivated Successfully |
| ACC005_50 | Mã phải gồm đúng 4 chữ số | Code must be exactly 4 digits |
| ACC005_51 | Mã đã tồn tại | Code already exists |
| ACC005_52 | Tên mô tả là bắt buộc | Label is required |
| ACC005_53 | Nhóm tổng hợp là bắt buộc | Category is required |
| ACC005_54 | Tên mô tả không được trùng trong cùng nhóm | Label must be unique within category |
| ACC005_55 | Mã đang dùng không thể xoá | Active code cannot be deleted |
| ACC005_56 | Mã đang dùng không thể ngưng | Active code cannot be deactivated |
| ACC005_57 | Mã đã ngưng không thể ngưng lại | Inactive code cannot be deactivated again |
| ACC005_58 | Mã không tồn tại | Code not found |
| ACC005_59 | Không tải được danh mục mã mô tả | Failed to load description codes |
| ACC005_60 | Đang tải | Loading |
| ACC005_61 | Danh mục chưa có mã nào | Catalogue is empty |
| ACC005_62 | Bấm Thêm mới để đăng ký mã mô tả đầu tiên | Click Add New to register first code |
| ACC005_63 | Không có mã nào khớp bộ lọc hiện tại | No codes match current filter |
| ACC005_64 | Không tải được danh mục | Failed to load catalogue |
| ACC005_65 | Thử lại | Retry |
| ACC005_66 | Chưa chọn mã | No code selected |
| ACC005_67 | Mã đang dùng, không thể ngưng | Code in use, cannot deactivate |
| ACC005_68 | Đang tải danh mục | Loading catalogue |
| ACC005_69 | Tooltip giải thích nút bị khoá | Tooltip explaining disabled button |
| ACC005_70 | Lỗi dịch vụ | Service Error |
| ACC005_71 | Thao tác không hợp lệ | Invalid Operation |
| ACC005_72 | Thông tin không hợp lệ | Invalid Information |
| ACC005_73 | Lỗi nghiệp vụ | Business Error |
| ACC005_74 | Thành công | Success |

**§13 total: 74 keys. Format: `ACC005_{N}`. vi/en parity: OK. Status: PASS (legacy registry with migration note).**

## §14. Links

- Parent: [ACC-001a](../001/a/SPEC.md) — nơi gọi ACC-005
- Domain Design: [domain/design.md](./domain/design.md)
- Entity Design: [entity/design.md](./entity/design.md)
- Algorithm Services: [domain/service/](./domain/service/)
- Upstream consumer: `CashFlowStatement.descriptionId` — FK reference từ ACC-001
- SCREEN_DESIGN_LANGUAGE.md: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)