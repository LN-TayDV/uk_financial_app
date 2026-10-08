# ACC-005 — Danh mục mã mô tả dòng tiền

> **Screen**: ACC-005 · **Type**: S11 Config · **Role**: main · **Pattern**: PATTERN-005 Master-Detail CRUD (`screen/form.md`)
> **Density**: D2 · **PRIMARY anchor**: bảng danh mục · **Cha**: ACC-001
> **Domain**: Cash Flow & Liquidity Management — Master Data

---

## 1. Mục đích

**Để** quản trị danh mục mã mô tả dùng chung cho báo cáo lưu tiền — đảm bảo mỗi dòng tiền được gắn đúng một mã có kiểm soát, và không xoá mất lịch sử đã ghi nhận.

Hôm nay ACC-001 lưu mô tả dòng tiền dạng chuỗi tự do. Màn này đưa chuỗi đó về thành danh mục có mã 4 số và nhóm tổng hợp.

## 2. User story

| # | Vai trò | Câu chuyện | Màn đáp ứng |
|---|---|---|---|
| US-1 | Kế toán trưởng | Để tôi thấy danh sách mã hiện có và biết mã nào đang được dùng, mã nào đã ngưng | Bảng + cột "Số lượt đã dùng" |
| US-2 | Kế toán trưởng | Để tôi lọc danh mục theo nhóm và trạng thái để rà soát nhanh | Criteria strip |
| US-3 | Kế toán trưởng | Để tôi đăng ký mã mới khi phát sinh nhu cầu mô tả mới | View `create` |
| US-4 | Kế toán trưởng | Để tôi sửa nhãn của mã đã có lịch sử mà không phá báo cáo cũ | `editModal` — `label` luôn sửa được |
| US-5 | Kế toán trưởng | Để tôi ngưng mã để không ai chọn nhầm nữa, nhưng không mất dòng tiền đã ghi | ALGO-104 |
| US-6 | Kế toán trưởng | Để tôi kích hoạt lại mã đã ngưng khi nhu cầu quay lại | ALGO-106 |

## 3. Điều kiện vào / Deep-link

| Điều kiện | Giá trị |
|---|---|
| Deep-link | `/acc/description-codes` |
| Bối cảnh bắt buộc | Cần đăng nhập · cần quyền xem danh mục mã mô tả |
| Quyền ghi | Quyền đăng ký / sửa / ngưng / kích hoạt lại danh mục |
| Điều kiện phụ thuộc | `CashFlowStatement` có trường `descriptionId` trỏ về `DescriptionCodeId` |
| Deep-link có tham số | `?code=0001` → mở `editModal` cho mã đó |

## 4. Layout

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `PATTERN-005 Master-Detail CRUD (`screen/form.md`)`.

### 4.1 Wireframe — View `list` (PRIMARY anchor)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ Báo cáo lưu tiền / Danh mục mã mô tả                                      │  L0 header
│ Để gắn đúng một mã có kiểm soát cho mỗi dòng tiền…                       │  ← LINT-L1
├────────────────────────────────────────────────────────────────────────────┤
│ [Thêm mới] [Sửa] [Ngưng dùng] [Kích hoạt lại]            [Xoá bộ lọc]     │  L1 function area
├────────────────────────────────────────────────────────────────────────────┤  FA-001
│ [Tìm…__________] [Nhóm tổng hợp ▾] [Trạng thái ▾]                        │  L1 criteria strip
├────────────────────────────────────────────────────────────────────────────┤  ← trên result
│ Danh mục mã mô tả dùng cho báo cáo lưu tiền     12 mã · 9 dùng · 3 ngưng │  panel header
│ ┌────────┬──────────────────────────┬──────────────┬────────┬───────────┐ │
│ │ Mã     │ Tên mô tả                │ Nhóm tổng hợp│Trạng thái│Số lượt  │ │
│ ├────────┼──────────────────────────┼──────────────┼────────┼───────────┤ │
│ │ 0001   │ Chi phí cuối kỳ          │ HĐ kinh doanh│● Đang  │ 1 lượt 🔒 │ │
│ │ 0004   │ Trả lương                │ HĐ kinh doanh│● Đang  │ 1 lượt 🔒 │ │
│ │ 0008   │ Hoàn tất danh mục cũ      │ HĐ kinh doanh│○ Ngưng │ 0         │ │
│ └────────┴──────────────────────────┴──────────────┴────────┴───────────┘ │
│ ‹ Trang 1 / 1 ›                        [Số dòng mỗi trang: 20 ▾]        │  pagination
└────────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Wireframe — View `create`

```
┌────────────────────────────────────────────────────────────────────────────┐
│ Báo cáo lưu tiền / Thêm mã mô tả mới                                      │
├────────────────────────────────────────────────────────────────────────────┤
│ [Đăng ký]                                                    [Huỷ]         │  FA-001 · primary phải
├────────────────────────────────────────────────────────────────────────────┤
│ ┌── Phiếu đăng ký ───────────────────────────────────────────────────────┐ │
│ │ Mã *            [____]        ← 4 chữ số, người dùng tự nhập           │ │
│ │ Tên mô tả *     [____________________________]                         │ │
│ │ Nhóm tổng hợp * [— Chọn —  ▾]                                         │ │
│ │                                                                    *   │ │  bắt buộc
│ └────────────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────────┘
```

### 4.3 Wireframe — `editModal`

```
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

### 4.4 Đặc tả layout

| Thuộc tính | Giá trị |
|---|---|
| S-type | **S11 Config** (master data). Đã sửa từ `S3 Admin` — S3 là *Operational*, không đúng |
| Pattern | PATTERN-005 — View `list` + View `create` (page) + Modal sửa |
| Density | **D2** — khai trong CSS `.container { --density: D2 }` |
| PRIMARY anchor | `codeTable` |
| SECONDARY | Criteria strip (CONTEXT), `resultSummary` (CONTEXT) |
| DETAIL | `editModal` |
| ACTION | Function area dưới header, primary bên phải |
| Grid | **không** dùng pair `1fr 1fr` — một cột 1352px, bảng là khối duy nhất |
| Sơ đồ 3 vùng | header → function area → criteria strip → panel (bảng + summary + pagination) |

## 5. Trường & control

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

## 6. Table · Chart · Đa kỳ

### 6.1 Table — domain projection

| Cột | Nội dung | DTO field | Lý do có cột này |
|---|---|---|---|
| `Mã` | `0001` (mono) | `.id.value` | Định danh, dùng để tra cứu lại |
| `Tên mô tả` | `Chi phí cuối kỳ` | `.label` | Nhãn in ra báo cáo — thứ user đọc nhiều nhất |
| `Nhóm tổng hợp` | `Hoạt động kinh doanh` | `.category` | Quyết định dòng tiền rơi vào nhóm nào khi tổng hợp |
| `Trạng thái` | `● Đang dùng` / `○ Ngưng dùng` | `.status` | Có được chọn cho giao dịch mới không |
| `Số lượt đã dùng` | `1` + biểu tượng khoá 🔒 | `.usageCount` · `.isCategoryLocked` | Quyết định 3 nút action bật/tắt — đây là dữ liệu dùng để ra quyết định, không phải trang trí |

- **Selection**: 1 dòng (`tableRow`), thay thế (replace). `aria-selected` + nền nhấn mạnh.
- **Keyboard**: bảng là **1 tab stop**; `↑ ↓` di chuyển giữa các dòng, `Enter` mở `editModal`, `Home/End` về đầu/cuối. Không dùng `tabindex` trên từng dòng.
- **Chiều cao**: theo nội dung, **không** nested scroll. Phân trang thay cho cửa sổ 300px cố định.
- **Cell padding**: `8px 16px`.

### 6.2 Chart

Không có. Lý do ở §5.4.

### 6.3 Đa kỳ

Không có khái niệm kỳ báo cáo trên màn này — `CashFlowStatement` mang kỳ, không phải mã.

## 7. API / DTO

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
    pageSize: number;          // 20 | 50 | 100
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

// DescriptionCodeId — Value Object
interface DescriptionCodeId {
    value: string;  // /^[0-9]{4}$/ — 4-digit zero-padded code
}

// DescriptionCode — Entity
interface DescriptionCode {
    id: DescriptionCodeId;       // PK, 4-digit string
    label: string;              // e.g. 'Chi phí cuối kỳ', max 120 chars
    category: FlowCategory;     // OPERATING | INVESTING | FINANCING
    status: DescriptionCodeStatus; // ACTIVE | INACTIVE
    usageCount: number;         // read-model, how many times used
    createdAt: string;         // ISO datetime
    updatedAt: string;         // ISO datetime
    // Derived (not stored):
    isSelectable: boolean;      // = status === 'ACTIVE'
    isCategoryLocked: boolean;   // = usageCount > 0
}

// List view-model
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

## 8. Actions

| Hành động | Trigger | Use Case | Confirm? | Kết quả |
|---|---|---|---|---|
| Thêm mới | `btnCreate` | ALGO-102 | — | sang view `create` |
| Đăng ký | `btnSave` | ALGO-102 | — | toast B1 · về view `list` · refresh |
| Sửa | `btnEdit` | ALGO-103 | — | mở `editModal` |
| Lưu thay đổi | `btnModalSave` | ALGO-103 | — | toast B2 · đóng modal · refresh |
| Ngưng dùng | `btnDeactivate` | ALGO-104 | ✓ `confirmDialog` B81 | toast B3 · refresh |
| Kích hoạt lại | `btnReactivate` | ALGO-106 | ✓ `confirmDialog` B83 | toast B4 · refresh |
| Xoá bộ lọc | `btnResetFilters` | ALGO-101 | — | query rỗng · về trang 1 |
| Thử lại | `btnRetry` | ALGO-101 | — | chạy lại query |
| Trang trước / sau | `pagination` | ALGO-101 | — | đổi `page` |

Không có `alert()` / `confirm()` — IX-002, mọi hộp thoại đi qua `DialogService` với `role="dialog"` + focus trap.

## 9. Quy tắc & validation

9 luật V-001…V-009: [domain/design.md §12](./domain/design.md).

## 9. API / DTO

### 9.1 Endpoint

| Use Case | Method | Endpoint | Input | Output |
|---|---|---|---|---|
| ALGO-101 | `GET` | `/api/acc/description-codes` | `DescriptionCodeListQuery` (query string) | `DescriptionCodeListVM` |
| ALGO-105 | `GET` | `/api/acc/description-codes/{code}/usage` | path `code` | `number` |
| ALGO-102 | `POST` | `/api/acc/description-codes` | `CreateDescriptionCodeInput` | `DescriptionCode` |
| ALGO-103 | `PATCH` | `/api/acc/description-codes/{code}` | `UpdateDescriptionCodePatch` | `DescriptionCode` |
| ALGO-104 | `DELETE` | `/api/acc/description-codes/{code}` | path `code` | `DescriptionCode` |
| ALGO-106 | `POST` | `/api/acc/description-codes/{code}/reactivate` | path `code` | `DescriptionCode` |

### 9.2 Request DTO

```typescript
interface DescriptionCodeListQuery {
    search?: string;
    category?: 'OPERATING' | 'INVESTING' | 'FINANCING';
    status?: 'ACTIVE' | 'INACTIVE';
    page: number;
    pageSize: number;          // 20 | 50 | 100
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

### 9.3 Result DTO

```typescript
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';

type DescriptionCodeStatus = 'ACTIVE' | 'INACTIVE';

// DescriptionCodeId — Value Object
interface DescriptionCodeId {
    value: string;  // /^[0-9]{4}$/ — 4-digit zero-padded code
}

// DescriptionCode — Entity
interface DescriptionCode {
    id: DescriptionCodeId;       // PK, 4-digit string
    label: string;              // e.g. 'Chi phí cuối kỳ', max 120 chars
    category: FlowCategory;     // OPERATING | INVESTING | FINANCING
    status: DescriptionCodeStatus; // ACTIVE | INACTIVE
    usageCount: number;         // read-model, how many times used
    createdAt: string;         // ISO datetime
    updatedAt: string;         // ISO datetime
    // Derived (not stored):
    isSelectable: boolean;      // = status === 'ACTIVE'
    isCategoryLocked: boolean; // = usageCount > 0
}

// List view-model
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

### 9.4 Error Contract

| HTTP | Body | When |
|---|---|---|
| `400` | `{ code: 'VALIDATION_ERROR', field: 'label' \| 'id' \| 'category', message: string }` | V-001…V-005 |
| `409` | `{ code: 'BUSINESS_RULE_VIOLATION', message: string }` | V-006…V-009 |
| `404` | `{ code: 'NOT_FOUND' }` | id does not exist |
| `500` | `{ code: 'INTERNAL_ERROR' }` | state ERROR + Retry |

---

## 10. API / dữ liệu (legacy)

### 9.1 Endpoint

| Use Case | Method | Endpoint | Input | Output |
|---|---|---|---|---|
| ALGO-101 | `GET` | `/api/acc/description-codes` | `DescriptionCodeListQuery` (query string) | `DescriptionCodeListVM` |
| ALGO-105 | `GET` | `/api/acc/description-codes/{code}/usage` | path `code` | `number` |
| ALGO-102 | `POST` | `/api/acc/description-codes` | `CreateDescriptionCodeInput` | `DescriptionCode` |
| ALGO-103 | `PATCH` | `/api/acc/description-codes/{code}` | `UpdateDescriptionCodePatch` | `DescriptionCode` |
| ALGO-104 | `DELETE` | `/api/acc/description-codes/{code}` | path `code` | `DescriptionCode` |
| ALGO-106 | `POST` | `/api/acc/description-codes/{code}/reactivate` | path `code` | `DescriptionCode` |

### 9.2 Request DTO

```typescript
interface DescriptionCodeListQuery {
    search?: string;
    category?: 'OPERATING' | 'INVESTING' | 'FINANCING';
    status?: 'ACTIVE' | 'INACTIVE';
    page: number;
    pageSize: number;          // 20 | 50 | 100
}

interface CreateDescriptionCodeInput { id: DescriptionCodeId; label: string; category: FlowCategory; }
interface UpdateDescriptionCodePatch { label?: string; category?: FlowCategory; }
```

### 9.3 Result DTO

```typescript
interface DescriptionCodeListVM {
    items: DescriptionCodeListItemVM[];
    page: number; pageSize: number;
    totalItems: number; totalPages: number;
    totalActive: number; totalInactive: number;
}

interface DescriptionCodeListItemVM {
    id: DescriptionCodeId;
    label: string;
    category: FlowCategory;
    status: DescriptionCodeStatus;
    usageCount: number;
    isCategoryLocked: boolean;
    isSelectable: boolean;
    createdAt: string; updatedAt: string;
}
```

### 9.4 Error contract

| HTTP | Thân | Khi nào |
|---|---|---|
| `400` | `{ code: 'VALIDATION_ERROR', field: 'label' \| 'id' \| 'category', message: string }` | V-001…V-005, V-003' |
| `409` | `{ code: 'BUSINESS_RULE_VIOLATION', message: string }` | V-006…V-009 |
| `404` | `{ code: 'NOT_FOUND' }` | id không tồn tại |
| `500` | `{ code: 'INTERNAL_ERROR' }` | → state `ERROR` + nút Thử lại |

## 10. Empty / Error / Stale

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

## 11. I18N

*(Range notation — expanded in §13)*

## 13. I18N Keys

| Key | Label |
|---|---|
| ACC005_1 | Báo cáo lưu tiền |
| ACC005_2 | Danh mục mã mô tả |
| ACC005_3 | Để gắn đúng một mã có kiểm soát cho mỗi dòng tiền |
| ACC005_4 | Thêm mới |
| ACC005_5 | Sửa |
| ACC005_6 | Ngưng dùng |
| ACC005_7 | Kích hoạt lại |
| ACC005_8 | Xoá bộ lọc |
| ACC005_9 | Tìm |
| ACC005_10 | Nhóm tổng hợp |
| ACC005_11 | Trạng thái |
| ACC005_12 | Tất cả |
| ACC005_13 | Đang dùng |
| ACC005_14 | Ngưng dùng |
| ACC005_15 | Danh mục mã mô tả dùng cho báo cáo lưu tiền |
| ACC005_16 | Mã |
| ACC005_17 | Tên mô tả |
| ACC005_18 | Nhóm tổng hợp |
| ACC005_19 | Trạng thái |
| ACC005_20 | Số lượt đã dùng |
| ACC005_21 | Trang |
| ACC005_22 | Số dòng mỗi trang |
| ACC005_23 | Hoạt động kinh doanh |
| ACC005_24 | Hoạt động đầu tư |
| ACC005_25 | Hoạt động tài chính |
| ACC005_26 | Đang dùng |
| ACC005_27 | Ngưng dùng |
| ACC005_28 | Tạo mã mô tả mới |
| ACC005_29 | Đăng ký |
| ACC005_30 | Huỷ |
| ACC005_31 | Mã |
| ACC005_32 | Tên mô tả |
| ACC005_33 | Nhóm tổng hợp |
| ACC005_34 | Chọn nhóm |
| ACC005_35 | Bắt buộc |
| ACC005_36 | Sửa mã mô tả |
| ACC005_37 | Lưu |
| ACC005_38 | Mã này đã dùng trong lượt ghi nhận nên không thể đổi nhóm |
| ACC005_39 | Bạn vẫn có thể sửa tên mô tả |
| ACC005_40 | Xác nhận ngưng dùng |
| ACC005_41 | Bạn có chắc muốn ngưng dùng mã này |
| ACC005_42 | Xác nhận kích hoạt lại |
| ACC005_43 | Bạn có chắc muốn kích hoạt lại mã này |
| ACC005_44 | Hãy chọn một mã trong bảng trước khi dùng chức năng này |
| ACC005_45 | Mã đã dùng không thể ngưng |
| ACC005_46 | Đăng ký thành công |
| ACC005_47 | Lưu thay đổi thành công |
| ACC005_48 | Ngưng dùng thành công |
| ACC005_49 | Kích hoạt lại thành công |
| ACC005_50 | Mã phải gồm đúng 4 chữ số |
| ACC005_51 | Mã đã tồn tại |
| ACC005_52 | Tên mô tả là bắt buộc |
| ACC005_53 | Nhóm tổng hợp là bắt buộc |
| ACC005_54 | Tên mô tả không được trùng trong cùng nhóm |
| ACC005_55 | Mã đang dùng không thể xoá |
| ACC005_56 | Mã đang dùng không thể ngưng |
| ACC005_57 | Mã đã ngưng không thể ngưng lại |
| ACC005_58 | Mã không tồn tại |
| ACC005_59 | Không tải được danh mục mã mô tả |
| ACC005_60 | Đang tải |
| ACC005_61 | Danh mục chưa có mã nào |
| ACC005_62 | Bấm Thêm mới để đăng ký mã mô tả đầu tiên |
| ACC005_63 | Không có mã nào khớp bộ lọc hiện tại |
| ACC005_64 | Không tải được danh mục |
| ACC005_65 | Thử lại |
| ACC005_66 | Chưa chọn mã |
| ACC005_67 | Mã đang dùng, không thể ngưng |
| ACC005_68 | Đang tải danh mục |
| ACC005_69 | Tooltip giải thích nút bị khoá |
| ACC005_70 | Lỗi dịch vụ |
| ACC005_71 | Thao tác không hợp lệ |
| ACC005_72 | Thông tin không hợp lệ |
| ACC005_73 | Lỗi nghiệp vụ |
| ACC005_74 | Thành công |

---

## 12. Visual / Responsive

| Thuộc tính | Giá trị |
|---|---|
| Container | `max-width: 1400px`, `padding: 24px` → usable **1352px** |
| Section gap | `var(--uk-app-gap)` = **15px** |
| Table cell | `padding: 8px 16px` |
| Button | `height: var(--uk-app-action-height)` = **36px** |
| Card radius | `var(--uk-app-radius-lg)` = **10px** |
| Card padding | `var(--uk-app-card-pad)` = **16px** |
| Chip / badge | `height: 28px`, `padding: 0 12px`, `radius: 14px` |
| Typography | TH 10px/600 uppercase · TD 13px · card title 14px/600 · page title 20px/700 |
| Màu | Chỉ mang nghĩa: `--uk-app-success` (đang dùng) · `--uk-app-text-muted` (ngưng dùng) · `--uk-app-warning` (đã dùng, khoá) · `--uk-app-primary` (selection) |

### 12.1 Responsive (desktop-first, RESP-003)

| Mốc | Hành vi |
|---|---|
| `≥ 1200px` | Một cột 1352px. Bảng 5 cột đầy đủ |
| `900–1199px` | Bảng 5 cột, cột "Số lượt đã dùng" thu hẹp; criteria strip xuống 2 hàng |
| `< 900px` | Bảng cuộn ngang **trong panel** (`overflow-x`), giữ đủ 5 cột — không xếp dọc mù (RESP-001). Function area wrap 2 hàng, primary vẫn ở mép phải |

> Không giấy cột domain, không chuyển bảng thành card, không thêm touch target — desktop-first.

## 14. UAT tối thiểu

| # | Kịch bản | Kỳ vọng |
|---|---|---|
| UAT-01 | Mở màn lần đầu | Thấy skeleton → bảng 10 mã. Không lỗi console |
| UAT-02 | Không chọn dòng, bấm Sửa | Toast "Hãy chọn một mã trong bảng…" · không mở modal |
| UAT-03 | Chọn `0001` (đang dùng 1 lượt) | Mở modal · `Nhóm tổng hợp` **bị khoá** · hiện giải thích · `Tên mô tả` sửa được |
| UAT-04 | Sửa tên `0001` → "Chi phí cuối kỳ (cuối quý)" | Lưu → toast B2 → bảng cập nhật ngay |
| UAT-05 | Thêm mới: mã `abc` | Lỗi inline V-001 dưới ô Mã |
| UAT-06 | Thêm mới: mã `0001` (đã có) | Lỗi inline V-002 |
| UAT-07 | Thêm mới: mã `0011`, tên trống | Lỗi inline V-003 |
| UAT-08 | Thêm mới hợp lệ | Toast B1 · về view list · `0011` xuất hiện đầu trang cuối |
| UAT-09 | Chọn `0008` (ngưng, chưa dùng) → Ngưng dùng | Nút **ẩn** vì đã `INACTIVE` — không thao tác được |
| UAT-10 | Chọn `0008` → Kích hoạt lại | Confirm B83 → toast B4 → badge chuyển `Đang dùng` |
| UAT-11 | Chọn `0001` (đang dùng 1 lượt) → Ngưng dùng | Nút **disable** kèm tooltip C1 |
| UAT-12 | Lọc `Nhóm = Hoạt động kinh doanh` + `Trạng thái = Ngưng dùng` | 1 dòng (`0008`) · summary cập nhật |
| UAT-13 | Lọc không khớp gì | Empty state 63 + nút Xoá bộ lọc |
| UAT-14 | Bấm Xoá bộ lọc | Query rỗng · về trang 1 · 10 dòng |
| UAT-15 | Đổi `Số dòng mỗi trang` → 20 / 50 / 100 | Vẫn 1 trang (10 mã) · tổng cập nhật |
| UAT-16 | Tìm `"lương"` | 1 dòng (`0004`) |
| UAT-17 | Bấm giữa 3 dòng bằng phím `↓` rồi `Enter` | Mở modal đúng dòng đang chọn |
| UAT-18 | `Esc` khi modal mở | Đóng modal, focus trả về dòng đã chọn |
| UAT-19 | Cắt mạng / lỗi tải danh mục | Skeleton → Error state 64 + nút Thử lại |
| UAT-20 | Bấm Thử lại | Chạy lại ALGO-101, thoát error |

## 15. Review gaps

| # | Khoảng trống | Trạng thái | Người quyết |
|---|---|---|---|
| G-1 | INV-DESC-006 đã bỏ — cần BA xác nhận mã có lịch sử thì **vẫn được chọn cho giao dịch mới** | Đã ghi quyết định theo SAP S/4HANA + SAP FI-AA + SAP B1 | BA |
| G-2 | ALGO-104/ALGO-106 **chặn** khi `usageCount > 0` → mã đang có lịch sử không bao giờ ngưng được. Có cần cơ chế "ngưng từ kỳ nào"? | Chưa triển khai | BA |
| G-3 | Chống trùng `label` trong cùng nhóm (bước 6 ALGO-102, V-003') — chưa có mã lỗi riêng | Đã đưa vào luật, chưa tách key | BA |
| G-4 | ACC-001 có mô tả `"Lương tháng 9"` nhưng ACC-005 dùng `0004 Trả lương` → cần bảng mapping khi migrate | Đã ghi §16 domain | BA + ACC-001 |
| G-5 | `CashFlowStatement.description` hiện là free-text; đổi sang FK `descriptionId` là thay đổi ngoài phạm vi ACC-005 | Chặn bởi §19 | ACC-001 |
| G-6 | Chưa có quyền (permission) theo vai trò trên UI | Ngoài phạm vi | — |
| G-7 | Catalogue tối đa 9999 mã → đã có phân trang; chưa cân nhắc tìm kiếm nâng cao | Chấp nhận | — |

---

## 16. Traceability

| Hướng | Nơi |
|---|---|
| Domain → Screen | [domain/design.md §10](./domain/design.md) |
| Screen → Screen Item (44 item) | [domain/design.md §11](./domain/design.md) |
| Entity / VO / Enum / Invariant | [entity/design.md](./entity/design.md) |
| Algorithm (6 ALGO) | [domain/service/](./domain/service/) |

---

## 17. Liên kết

- Parent: [ACC-001a](../001/a/SPEC.md) — nơi gọi ACC-005
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- Upstream consumer: `CashFlowStatement.descriptionId` — FK reference từ ACC-001