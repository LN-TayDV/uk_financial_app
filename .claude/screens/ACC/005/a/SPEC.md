# ACC-005 — Danh mục mã mô tả dòng tiền

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | ACC                                |
| **Menu**     | ACC-001 → Danh mục mã mô tả        |
| **Priority** | P1                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S11 Config                       |
| **Pattern**  | PATTERN-005 / S11 · FB-15 Configuration Workspace           |
| **Density**  | D2                                                         |
| **Bounded Context** | Cash Flow & Liquidity Management |

---

## §1 Mục đích

Quản trị danh mục mã mô tả dùng chung cho báo cáo lưu tiền — đảm bảo mỗi dòng tiền được gắn đúng một mã có kiểm soát, và không xoá mất lịch sử đã ghi nhận.

---

## §2 User story

| # | Vai trò | Câu chuyện | Màn đáp ứng |
|---|---|---|---|
| US-1 | Kế toán trưởng | Để tôi thấy danh sách mã hiện có và biết mã nào đang được dùng, mã nào đã ngưng | Bảng + cột "Số lượt đã dùng" |
| US-2 | Kế toán trưởng | Để tôi lọc danh mục theo nhóm và trạng thái để rà soát nhanh | Criteria strip |
| US-3 | Kế toán trưởng | Để tôi đăng ký mã mới khi phát sinh nhu cầu mô tả mới | View `create` |
| US-4 | Kế toán trưởng | Để tôi sửa nhãn của mã đã có lịch sử mà không phá báo cáo cũ | `editModal` — `label` luôn sửa được |
| US-5 | Kế toán trưởng | Để tôi ngưng mã để không ai chọn nhầm nữa, nhưng không mất dòng tiền đã ghi | ALGO-104 |
| US-6 | Kế toán trưởng | Để tôi kích hoạt lại mã đã ngưng khi nhu cầu quay lại | ALGO-106 |

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `ChiefAccountant` / `Analyst` / `CFO`
- Có quyền xem danh mục mã mô tả

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ACC-001a |
| **Điều hướng (Navigation)** | Entry points: ACC-001 [Danh mục mã mô tả] click, direct URL `/acc/description-codes` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, filters<br>`requiredParams`: —<br>`restoreOnBack`: true — khôi phục filters, page, selection |

**Navigation detail:**

| Điều kiện | Giá trị |
|---|---|
| Deep-link | `/acc/description-codes` |
| Bối cảnh bắt buộc | Cần đăng nhập · cần quyền xem danh mục mã mô tả |
| Quyền ghi | Quyền đăng ký / sửa / ngưng / kích hoạt lại danh mục |
| Điều kiện phụ thuộc | `CashFlowStatement` có trường `descriptionId` trỏ về `DescriptionCodeId` |
| Deep-link có tham số | `?code=0001` → mở `editModal` cho mã đó |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** PATTERN-005 / S11 — Master-Detail CRUD (Config screen) · **FB-15 Configuration Workspace**
- **Type:** S11 Config / D2 Density
- **Primary Task:** Quản trị danh mục mã mô tả (CRUD: create, edit, deactivate, reactivate) với filter và phân trang
- **Why this pattern:** Task là quản lý master data (danh mục mã) với bảng chính + modal sửa + view tạo mới — khớp PATTERN-005: header → function area → criteria strip → panel (bảng + summary + pagination). Dùng Z-CMD (function area), Z-WORK (panel/bảng), Z-AUX (criteria strip) zones. **FB-15 zone mapping:** Z-CMD = configuration actions (thêm/sửa/ngưng/kích hoạt lại), Z-AUX = filter criteria strip (search/category/status), Z-WORK = master data table + result summary.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | L1 Function Area | [Thêm mới] [Sửa] [Ngưng dùng] [Kích hoạt lại] [Xoá bộ lọc] | R06 |
| Z-AUX | L1 Criteria Strip | [Tìm…] [Nhóm tổng hợp ▾] [Trạng thái ▾] | R12 |
| Z-WORK | Panel | Panel header (resultSummary) → Bảng (codeTable) → Pagination | R07, R09 |
| Z-SUB | (None) | No subject list — direct entry from ACC-001 | R08 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / S11 / D2 — Config density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Bao cao luu tien / Danh muc ma mo ta    [Them moi]  [Sua]  [Ngung dung] │
│                                        [Kich hoat lai]  [Xoa bo loc]     │
├─ Z-AUX ───────────────────────────────────────────────────────────────────────┤
│ Tim kiem: [____________________]   Nhom tong hop: [Tat ca ▼]   Trang thai: [Tat ca ▼] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ Danh muc ma mo ta dung cho Bao cao Luu tien     12 ma · 9 dung · 3 ngung   │
│                                                                              │
│ ┌─ CODE TABLE (nts-t-grid) ──────────────────────────────────────────────┐    │
│ │ Ma  | Ten mo ta            | Nhom    | Trang thai  | Lan cap nhat | Hanh dong │
│ │─────┼──────────────────────┼──────────┼──────────────┼──────────────┼──────────┤    │
│ │ 001 │ Thu tu tien mat    │ LH-1111  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ 002 │ Thu tu tien gui    │ LH-1121  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ 003 │ Thu tu ban hang    │ LH-5111  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ 004 │ Chi tra nha cung cap│ LH-3311  │ Ngung dung ⏳│ 30/06/2026  │ [Sua]   │    │
│ │ 005 │ Chi tra luong     │ LH-6421  │ Hoat dong ✅│ 30/06/2026  │ [Sua]   │    │
│ │ ...                                                                         │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ✅ = Hoat dong (active) · ⏳ = Ngung dung (deactivated)                    │
│                                                                              │
│ ┌─ ADD/EDIT MODAL ───────────────────────────────────────────────────────┐    │
│ │ Ma mo ta *: [_________]   Ten mo ta *: [_____________________]        │    │
│ │ Nhom: [LH-1111 Tien mat ▼]  Trang thai: [Hoat dong ▼]             │    │
│ │ TK ke toan: [1121 - Tien gui VND ▼]                                  │    │
│ │ Mo ta: [________________________________________]                      │    │
│ │                                          [Luu]  [Huy]                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ Hoat dong = active, can be used in LINT
- ⏳ Ngung dung = deactivated, cannot be used in LINT
- Duplicate ma mo ta → error (BR-ACC-005-04)
- Ngung dung = soft-delete (recoverable via Kich hoat lai)
- Nhom = danh mục tổng hợp (ALGO-LINT-001)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | display | — | L | always |
| btnCreate | Z-CMD | [PRI] | ✓ | S | always |
| btnEdit | Z-CMD | [PRI] | ✓ | S | has selection |
| btnDeactivate | Z-CMD | [SEC] | ✓ | S | has selection, ACTIVE, usageCount=0 |
| btnReactivate | Z-CMD | [SEC] | ✓ | S | has selection, INACTIVE, usageCount=0 |
| btnResetFilters | Z-CMD | [SEC] | ✓ | S | always |
| filterSearch | Z-AUX | search | — | M | always |
| filterCategory | Z-AUX | [▼] | ✓ | M | always |
| filterStatus | Z-AUX | [▼] | ✓ | M | always |
| pageSizeSelect | Z-AUX | [▼] | ✓ | S | always |
| codeTable | Z-WORK | table | ✓ | XL | LOADED |
| colCode | Z-WORK | column | — | M | — |
| colLabel | Z-WORK | column | — | L | — |
| colCategory | Z-WORK | column | — | M | — |
| colStatus | Z-WORK | badge | — | S | — |
| colUsageCount | Z-WORK | column | — | S | — |
| colAction | Z-WORK | [SEC] | ✓ | S | has selection |
| resultSummary | Z-WORK | display | — | M | LOADED |
| pagination | Z-WORK | pagination | ✓ | L | totalPages > 1 |
| editModalLabel | Z-DLG-BODY | input | ✓ | L | MODAL_OPEN |
| editModalCategory | Z-DLG-BODY | [▼] | ✓ | M | MODAL_OPEN (locked if usage>0) |
| btnModalSave | Z-DLG-CMD | [PRI] | ✓ | S | MODAL_OPEN |
| btnModalCancel | Z-DLG-CMD | [SEC] | ✓ | S | MODAL_OPEN |
| createCodeInput | Z-DLG-BODY | input | ✓ | M | VIEW_CREATE |
| createLabelInput | Z-DLG-BODY | input | ✓ | L | VIEW_CREATE |
| createCategorySelect | Z-DLG-BODY | [▼] | ✓ | M | VIEW_CREATE |
| btnSaveCreate | Z-DLG-CMD | [PRI] | ✓ | S | VIEW_CREATE |
| btnCancelCreate | Z-DLG-CMD | [SEC] | ✓ | S | VIEW_CREATE |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| btnCreate | click | navigate | — | VIEW_CREATE | ACC005_4 |
| btnEdit | click | open modal | — | MODAL_OPEN | ACC005_5 |
| btnDeactivate | click | confirm dialog | ALGO-104 | CONFIRMING → LOADED | ACC005_6/40/41/45/46 |
| btnReactivate | click | confirm dialog | ALGO-106 | CONFIRMING → LOADED | ACC005_7/42/43/49 |
| btnResetFilters | click | clear + re-fetch | ALGO-101 | LOADING → LOADED | ACC005_8 |
| filterSearch | input | debounce search | ALGO-101 | LOADING → LOADED | — |
| filterCategory | change | re-fetch | ALGO-101 | LOADING → LOADED | — |
| filterStatus | change | re-fetch | ALGO-101 | LOADING → LOADED | — |
| pageSizeSelect | change | reload | ALGO-101 | LOADING → LOADED | — |
| codeTable row | click | select row | — | LOADED (selected) | — |
| colAction | click | open edit modal | — | MODAL_OPEN | ACC005_5 |
| pagination | click | load page | ALGO-101 | LOADING → LOADED | — |
| createCodeInput | change | validate | V-001/V-002 | VIEW_CREATE (valid/invalid) | ACC005_50/51 |
| createLabelInput | change | validate | V-003/V-004 | VIEW_CREATE (valid/invalid) | ACC005_52/54 |
| createCategorySelect | change | validate | V-005 | VIEW_CREATE (valid/invalid) | ACC005_53 |
| editModalLabel | change | validate | V-003 | MODAL_OPEN (valid/invalid) | ACC005_52/54 |
| editModalCategory | change | validate | V-005 | MODAL_OPEN (valid/invalid, locked if usage>0) | ACC005_53/38/39 |
| btnSaveCreate | click | POST /api/acc/description-codes | ALGO-102 | VIEW_CREATE → LOADED | ACC005_29/46/50-54 |
| btnModalSave | click | PATCH /api/acc/description-codes/{code} | ALGO-103 | MODAL_OPEN → LOADED | ACC005_37/47/52-54 |
| btnModalCancel | click | close modal | — | LOADED | ACC005_30 |
| btnCancelCreate | click | close view | — | LOADED | ACC005_30 |
| btnRetry | click | re-fetch | ALGO-101 | LOADING → LOADED | ACC005_65 |

### 4.6 Exceptions

Không có exception — pattern PATTERN-005 chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Code Table | ALGO-101 | `DescriptionCodeListVM.items[]` |
| Result Summary | ALGO-101 | `totalActive`, `totalInactive` |
| Create View | ALGO-102 | `CreateDescriptionCodeInput` |
| Edit Modal | ALGO-103 | `UpdateDescriptionCodePatch` |
| Deactivate | ALGO-104 | `DescriptionCode` (status=INACTIVE) |
| Reactivate | ALGO-106 | `DescriptionCode` (status=ACTIVE) |
| Usage Count | ALGO-105 | `number` (for lock logic) |

### 4.8 IA Review

> Vòng review kiến trúc thông tin (WP6). Layout không được chấp nhận vì "đã có sẵn".

- **Layout hiện tại thắng:** PATTERN-005 / S11 — Master-Detail CRUD (Config screen). Lý do:
  task là quản trị **master data** (danh mục mã) — bảng chính + criteria strip (filter) +
  modal (create/edit) + confirm (deactivate). Đây là dạng CRUD chuẩn: 1 danh sách là
  vùng nội dung chính, mọi thao tác viết qua modal/confirm để khỏi phá flow xem.
- **Phương án thay thế đã cân nhắc (rejected):**
  - **(a) Inline edit (sửa label trực tiếp trong cell bảng).** *Bác:* vi phạm invariant
    "không phá lịch sử đã ghi" (US-5) — sửa inline dễ bỏ sót usage-guard; modal riêng
    cho phép show "số lượt đã dùng" trước khi save → user aware.
  - **(b) Drawer tạo/sửa (slide-in) thay modal.** *Bác:* drawer ẩn bảng gốc, mất
    ngữ cảnh "mã này đang dùng ở đâu"; modal đè = bảng vẫn thấy sau, hợp hơn với config.
  - **(c) Bảng chi tiết + 2 màn (list view + create view tách screen).** *Bác:*
    create/edit dùng 1 form duy nhất (label + category) — tách 2 screen thừa; giữ
    create = view-mode trong cùng màn (SPEC §4.1 đã chọn).
- **Quyết định:** giữ S11 (bảng + criteria + modal + confirm). Ghi review record
  `ACC005.md` §2/§8.

### 4.9 Financial UX Fit

- **Archetype:** **reference lookup / master-data config** (configuration workspace FB-15)
  + **ledger** (mã có usage-history: "không xóa, chỉ ngưng").
- **Phù hợp trình bày:**
  - Danh mục = **table** (không card) — khớp "reference lookup"; usage-count + status
    trong cell (đồng ngữ nghĩa).
  - Viết = **modal (create/edit) + confirm (deactivate/reactivate)** — khớp "config
    workspace" (hành động ghi có kiểm soát, không phá flow xem).
  - Anomaly = usage-guard (không cho deactivate mã còn usage) — detectable, khớp
    "ledger" (lịch sử không mất).
- **Nhận định WP6:** màn này là **chuẩn so sánh** pilot — mọi control thật (0 fake
  interaction), state đủ 7/7, a11y (Esc + aria-modal) có. Xem `ACC005.md` §5/§8 (by-design,
  không phải defect).

---

## §5 Trường & control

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

---

## §6 Hành động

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

---

## §7 API / Dữ liệu (DTO definitions)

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

---

## §8 Empty / Error States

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

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET OK
    LOADING --> EMPTY_CATALOGUE: empty catalogue
    LOADING --> EMPTY_FILTER: empty filter
    LOADING --> ERROR: error
    LOADING --> LOADING: retry
    ERROR --> LOADING: retry
    EMPTY_CATALOGUE --> VIEW_CREATE: btnCreate
    VIEW_CREATE --> LOADED: btnSaveCreate OK
    VIEW_CREATE --> LOADED: btnCancelCreate
    LOADED --> MODAL_OPEN: btnEdit
    MODAL_OPEN --> LOADED: btnModalSave OK
    MODAL_OPEN --> LOADED: btnModalCancel
    LOADED --> CONFIRMING: btnDeactivate/Reactivate confirm
    CONFIRMING --> LOADED: confirm OK
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Mount, show skeleton
- `LOADING`: Fetching description codes
- `LOADED`: Data rendered, table + summary
- `EMPTY_CATALOGUE`: No codes in system
- `EMPTY_FILTER`: Filter returns no results
- `ERROR`: API/network failure
- `VIEW_CREATE`: Create new code page
- `MODAL_OPEN`: Edit modal open
- `CONFIRMING`: Confirm dialog for deactivate/reactivate

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 44 items, PASS ≥10).

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (44 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DescriptionCode/DescriptionCodeListVM or — |
| 3 | §36A Use Case column filled | PASS | ALGO-101..106 on command items |
| 4 | §4 SDL Pattern Decision (PATTERN-005) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.2 / §7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 3 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 74 keys `ACC005_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| ACC | CashFlowStatement Classification | DescriptionCode.category → OPERATING/INVESTING/FINANCING | VAS 26 / IAS 7 | colCategory, filterCategory |
| ACC | DescriptionCode as controlled vocabulary | Code ID (4-digit) + label + category | VAS chart of accounts | codeTable, create/edit inputs |
| ACC | UsageCount as referential integrity | Count of CashFlowStatement rows referencing code | VAS audit trail | colUsageCount, btnDeactivate/Reactivate enable rules |

> **Note**: ACC-005 is a master data configuration screen for cash flow statement descriptions. Damodaran metrics (XIRR, CAGR, Sharpe) are not applicable. The mapping is to VAS 26 / IAS 7 cash flow classification structure.

---

## §13 I18N keys

```json
{
  "ACC005_1": "Báo cáo lưu tiền",
  "ACC005_2": "Danh mục mã mô tả",
  "ACC005_3": "Để gắn đúng một mã có kiểm soát cho mỗi dòng tiền",
  "ACC005_4": "Thêm mới",
  "ACC005_5": "Sửa",
  "ACC005_6": "Ngưng dùng",
  "ACC005_7": "Kích hoạt lại",
  "ACC005_8": "Xoá bộ lọc",
  "ACC005_9": "Tìm",
  "ACC005_10": "Nhóm tổng hợp",
  "ACC005_11": "Trạng thái",
  "ACC005_12": "Tất cả",
  "ACC005_13": "Đang dùng",
  "ACC005_14": "Ngưng dùng",
  "ACC005_15": "Danh mục mã mô tả dùng cho báo cáo lưu tiền",
  "ACC005_16": "Mã",
  "ACC005_17": "Tên mô tả",
  "ACC005_18": "Nhóm tổng hợp",
  "ACC005_19": "Trạng thái",
  "ACC005_20": "Số lượt đã dùng",
  "ACC005_21": "Trang",
  "ACC005_22": "Số dòng mỗi trang",
  "ACC005_23": "Hoạt động kinh doanh",
  "ACC005_24": "Hoạt động đầu tư",
  "ACC005_25": "Hoạt động tài chính",
  "ACC005_26": "Đang dùng",
  "ACC005_27": "Ngưng dùng",
  "ACC005_28": "Tạo mã mô tả mới",
  "ACC005_29": "Đăng ký",
  "ACC005_30": "Huỷ",
  "ACC005_31": "Mã",
  "ACC005_32": "Tên mô tả",
  "ACC005_33": "Nhóm tổng hợp",
  "ACC005_34": "Chọn nhóm",
  "ACC005_35": "Bắt buộc",
  "ACC005_36": "Sửa mã mô tả",
  "ACC005_37": "Lưu",
  "ACC005_38": "Mã này đã dùng trong lượt ghi nhận nên không thể đổi nhóm",
  "ACC005_39": "Bạn vẫn có thể sửa tên mô tả",
  "ACC005_40": "Xác nhận ngưng dùng",
  "ACC005_41": "Bạn có chắc muốn ngưng dùng mã này",
  "ACC005_42": "Xác nhận kích hoạt lại",
  "ACC005_43": "Bạn có chắc muốn kích hoạt lại mã này",
  "ACC005_44": "Hãy chọn một mã trong bảng trước khi dùng chức năng này",
  "ACC005_45": "Mã đã dùng không thể ngưng",
  "ACC005_46": "Đăng ký thành công",
  "ACC005_47": "Lưu thay đổi thành công",
  "ACC005_48": "Ngưng dùng thành công",
  "ACC005_49": "Kích hoạt lại thành công",
  "ACC005_50": "Mã phải gồm đúng 4 chữ số",
  "ACC005_51": "Mã đã tồn tại",
  "ACC005_52": "Tên mô tả là bắt buộc",
  "ACC005_53": "Nhóm tổng hợp là bắt buộc",
  "ACC005_54": "Tên mô tả không được trùng trong cùng nhóm",
  "ACC005_55": "Mã đang dùng không thể xoá",
  "ACC005_56": "Mã đang dùng không thể ngưng",
  "ACC005_57": "Mã đã ngưng không thể ngưng lại",
  "ACC005_58": "Mã không tồn tại",
  "ACC005_59": "Không tải được danh mục mã mô tả",
  "ACC005_60": "Đang tải",
  "ACC005_61": "Danh mục chưa có mã nào",
  "ACC005_62": "Bấm Thêm mới để đăng ký mã mô tả đầu tiên",
  "ACC005_63": "Không có mã nào khớp bộ lọc hiện tại",
  "ACC005_64": "Không tải được danh mục",
  "ACC005_65": "Thử lại",
  "ACC005_66": "Chưa chọn mã",
  "ACC005_67": "Mã đang dùng, không thể ngưng",
  "ACC005_68": "Đang tải danh mục",
  "ACC005_69": "Tooltip giải thích nút bị khoá",
  "ACC005_70": "Lỗi dịch vụ",
  "ACC005_71": "Thao tác không hợp lệ",
  "ACC005_72": "Thông tin không hợp lệ",
  "ACC005_73": "Lỗi nghiệp vụ",
  "ACC005_74": "Thành công"
}
```

**§13 total: 74 keys. Format: `ACC005_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [ACC-001a](../001/a/SPEC.md) — nơi gọi ACC-005
- **Domain Design**: [domain/design.md](./domain/design.md)
- **Entity Design**: [entity/design.md](./entity/design.md)
- **Algorithm Services**: [domain/service/](./domain/service/)
- **Upstream consumer**: `CashFlowStatement.descriptionId` — FK reference từ ACC-001
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)
- **Business Pattern**: [FB-15 Configuration Workspace Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-15)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ACC-001a | Parent (hierarchy) | inherits: companyId, periodId, filters; requiredParams: —; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Open from ACC-001

```
Given: User click [Danh mục mã mô tả] trên ACC-001
When:  Mở ACC-005
Then:  Danh sách mã hiển thị với filter mặc định (Tất cả)
And:   Result summary hiển thị totalActive/totalInactive
```

#### AC-2: Create new code

```
Given: User click [Thêm mới]
When:  View CREATE mở
Then:  Code input 4 ký tự, label required, category select
And:   Submit valid → LOADED + toast "Đăng ký thành công"
```

#### AC-3: Edit code

```
Given: User chọn 1 row, click [Sửa]
When:  Edit modal mở
Then:  Label editable, category locked nếu usageCount > 0
And:   Submit valid → LOADED + toast "Lưu thay đổi thành công"
```

#### AC-4: Deactivate code

```
Given: User chọn 1 row ACTIVE, usageCount = 0, click [Ngưng dùng]
When:  Confirm dialog → xác nhận
Then:  Code status = INACTIVE, LOADED + toast "Ngưng dùng thành công"
And:   Code không thể chọn trong ACC-001 LINT
```

#### AC-5: Reactivate code

```
Given: User chọn 1 row INACTIVE, usageCount = 0, click [Kích hoạt lại]
When:  Confirm dialog → xác nhận
Then:  Code status = ACTIVE, LOADED + toast "Kích hoạt lại thành công"
```

#### AC-6: Filter & search

```
Given: User nhập search, chọn category, status
When:  Click [Xoá bộ lọc] hoặc change filter
Then:  Table reload với kết quả lọc
And:   Result summary cập nhật
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```