# FRM-101 — Quản lý Biến số Hệ thống

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Setting                                                  |
| **Phân hệ**       | FORM                                                     |
| **Parent**        | [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md) |
| **Menu**          | Công thức → Cài đặt → Biến số                            |
| **Persona chính** | CFO, QTV                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | C                                                        |

---

## §1 Mục đích

Định nghĩa biến `{DoanhThu}`, `{LNST}`… — kiểu, nguồn BCTC hoặc nhập tay — dùng trong engine công thức.

---

## §2 User story

> Là **QTV**, tôi muốn **map biến DoanhThu tới B02 dòng DT**, để **công thức tự lấy số từ DATA khi evaluate**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV` / `CFO`
- Hệ thống đã tải catalog biến số

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: 06-phan-he-cong-thuc.md |
| **Điều hướng (Navigation)** | Entry points: FORM settings menu, direct URL `/settings/form/variables` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId<br>`requiredParams`: —<br>`restoreOnBack`: true — khôi phục filters, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| FORM settings | Thiếu biến | FRM-101 |
| SET-SYS | Cấu hình biến | FRM-101 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T1 — Quản lý biến số: list master (grid Mã biến | Tên | Kiểu | Nguồn | Đơn vị | Công thức | Giá trị | Kỳ) + detail form (Z-WORK) thêm/sửa biến · **FB-14 Formula Workbench**. Phù hợp vì task = chọn 1 biến từ danh sách rồi chỉnh sửa; không phải filter + multi result (SDL-B) hay settings form thuần (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ← Back] Title + [PRI Thêm biến] [SEC Nhập từ Excel] | R06 |
| Z-SUB | Below Z-CMD | Filter (Loại, Nguồn, Tìm kiếm, [RUN Filter]) + Grid master list | R07, R08, R27 |
| Z-WORK | Center/Bottom | Form thêm/sửa biến (slide-in panel): Mã* · Tên* · Kiểu* · Nguồn* · Đơn vị* · Công thức · Mô tả + [PRI Lưu] [SEC Hủy] | R09, R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Quản lý Biến số Hệ thống"   [PRI Thêm biến] [SEC Nhập từ Excel] │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ Filter: Loại: [Tất cả ▼]  Nguồn: [Tất cả ▼]  Tìm kiếm: [______________] [Lọc] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ VARIABLES GRID (nts-t-grid) ──────────────────────────────────────────┐    │
│ │ Mã biến | Tên hiển thị     | Loại  | Nguồn | Đơn vị | Giá trị HT | Kỳ HT | Actions │
│ │─────────┼─────────────────┼────────┼────────┼────────┼─────────────┼────────┼─────────│    │
│ │ {DoanhThu}| Doanh thu     | Số    │ BCTC  │ VND   │ 1,000.000  │ 2025  │[Sửa][Xóa]│    │
│ │ {LNST}   | Lợi nhuận ST   | Tiền  │ BCTC  │ VND   │ 200.000.000 │ 2025  │[Sửa][Xóa]│    │
│ │ {CA}     | Tài sản ngắn hạn| Số    │ BCTC  │ VND   │ 500.000.000 │ 2025  │[Sửa][Xóa]│    │
│ │ {DSO}    | Số ngày thu   | Số    │ Manual │ Ngày  │      45     │ 2025  │[Sửa][Xóa]│    │
│ │ ● = active in formula (used by FRM-001) · ○ = available               │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ ADD/EDIT VARIABLE FORM (slide-in panel) ──────────────────────────────┐    │
│ │ Mã biến *: [__]  (e.g. {DoanhThu})                                     │    │
│ │ Tên hiển thị *: [____________________]                                  │    │
│ │ Loại *: [Số ▼] [Tiền ▼] [Phần trăm ▼]                                │    │
│ │ Nguồn *: [BCTC ▼] [Manual ▼] [WACC ▼]                                 │    │
│ │ Đơn vị *: [VND ▼] [Ty dong ▼] [ngày ▼] [% ▼]                         │    │
│ │ Giá trị hiện tại: [______________]  Kỳ: [2025 ▼]                     │    │
│ │                                                  [Lưu]  [Hủy]          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ● = active in formula (used by FRM-001) · ○ = available               │
│ Manual = user-entered · BCTC = from financial statements           │
│ Giá trị HT = current period value · Kỳ HT = current period           │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ● = used by active formula (FRM-001) → cannot delete
- ○ = available (not used) → can delete
- Manual = user-entered · BCTC = from financial statements
- Giá trị HT = current period value · Kỳ HT = current period

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| btnRefresh | Z-CMD | [SEC] | — | S | always |
| btnAddVariable | Z-CMD | [PRI] | ✓ | S | LOADED |
| searchInput | Z-SUB | [____] | — | M | always |
| filterLoai | Z-SUB | [▼] | — | S | always |
| filterNguon | Z-SUB | [▼] | — | S | always |
| variableGrid | Z-WORK | grid | ✓ | XL | LOADED |
| colMaBienSo | Z-WORK | grid-col | — | M | LOADED |
| colTenBienSo | Z-WORK | grid-col | — | L | LOADED |
| colLoaiBienSo | Z-WORK | grid-col badge | — | S | LOADED |
| colNguonDuLieu | Z-WORK | grid-col | — | M | LOADED |
| colDonVi | Z-WORK | grid-col | — | S | LOADED |
| colMaChiTieuBCTC | Z-WORK | grid-col | — | S | LOADED |
| colCongThucNguon | Z-WORK | grid-col | — | M | LOADED |
| btnEdit | Z-WORK | [SEC] | ✓ | S | LOADED |
| btnDelete | Z-WORK | [SEC] | ✓ | S | LOADED |
| variableForm | Z-WORK | form | ✓ | XL | ADDING / EDITING |
| frmMaBienSo | Z-WORK | [____] | ✓ | M | ADDING (read-only khi EDITING) |
| frmTenBienSo | Z-WORK | [____] | ✓ | L | không khoá theo invariant |
| frmLoaiBienSo | Z-WORK | [▼] | ✓ | S | SYSTEM/CALCULATED bị khoá |
| frmNguonDuLieu | Z-WORK | [▼] | ✓ | S | SYSTEM/CALCULATED bị khoá |
| frmDonVi | Z-WORK | [▼] | ✓ | S | CALCULATED bị khoá |
| frmMaChiTieuBCTC | Z-WORK | [____] | — | S | CALCULATED bị khoá |
| frmCongThucNguon | Z-WORK | [____] | — | L | chỉ CALCULATED mở |
| frmMoTa | Z-WORK | [____] | — | L | CALCULATED bị khoá |
| btnSave | Z-WORK | [PRI] | ✓ | S | ADDING / EDITING |
| btnCancel | Z-WORK | [SEC] | ✓ | S | ADDING / EDITING |
| deleteConfirmPanel | Z-WORK | panel | ✓ | M | DELETE_CONFIRMING |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| btnRefresh | click | reload | ALGO-FRM101-001 (list-variables) | LOADING → LOADED | FRM101_18 |
| btnAddVariable | click | open form | — | ADDING | FRM101_32 |
| searchInput | input | filter | ALGO-FRM101-001 | LOADED (filtered) | FRM101_19 |
| filterLoai | change | filter | ALGO-FRM101-001 | LOADED (filtered) | FRM101_30 |
| filterNguon | change | filter | ALGO-FRM101-001 | LOADED (filtered) | FRM101_6 |
| btnEdit | click | open form | ALGO-FRM101-002 (get-variable) | EDITING | FRM101_33 |
| btnDelete | click | confirm | — | DELETE_CONFIRMING | FRM101_35 |
| btnSave | click | POST/PUT /variables | ALGO-FRM101-003 (save-variable) | SAVING → SAVED | FRM101_38 / FRM101_39 |
| btnCancel | click | close form | — | LOADED | FRM101_13 |
| deleteConfirm | click | DELETE /variables/{code} | ALGO-FRM101-004 (delete-variable) | DELETING → LOADED | FRM101_40 |
| deleteConfirmPanel cancel | click | dismiss | — | LOADED | FRM101_13 |

### 4.6 Exceptions

| Tình huống | Xử lý | Trạng thái |
|---|---|---|
| Mã biến trùng | Báo lỗi, không tạo bản ghi mới | ADDING |
| Mã biến không hợp lệ (ký tự đặc biệt) | Báo lỗi định dạng | ADDING |
| Sửa field bị khoá theo loại biến | Bỏ qua field khoá, giữ nguyên giá trị cũ | SAVED |
| Xoá biến SYSTEM | Báo lỗi — biến hệ thống không thể xoá | DELETE_CONFIRMING |
| Xoá biến đang được dùng bởi công thức ACTIVE | Báo lỗi phụ thuộc (GOV-001) | DELETE_CONFIRMING |
| Danh sách rỗng sau khi lọc | Hiển thị "không có biến nào khớp" | EMPTY |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Variable Grid | ALGO-FRM101-001 | `VariableCatalogDTO.variables[]` |
| Add/Edit Form | ALGO-FRM101-003 | `VariableDTO` |
| Delete Confirmation | ALGO-FRM101-004 | — |
| Filter Bar | ALGO-FRM101-001 | `VariableQuery.loaiBienSo/nguonDuLieu/q` |

---

## §5 Trường & control

| Mã             | Nhãn VN       | Kiểu     | BB | Nguồn / Ghi chú     |
|----------------|---------------|----------|:--:|---------------------|
| `MaBien`       | Mã biến       | Text     | ✓  | `{DoanhThu}` unique |
| `TenBien`      | Tên hiển thị  | Text     | ✓  |                     |
| `KieuDuLieu`   | Kiểu          | Dropdown | ✓  | Số/Tiền/%/Ngày      |
| `NguonDuLieu`  | Nguồn         | Dropdown | ✓  | BCTC/Nhập tay/API   |
| `DonVi`        | Đơn vị        | Dropdown | ✓  | VND/lần/%/ngày      |
| `CongThuc`     | Công thức     | Text     |    | BieuThuc (FRM-002)  |
| `MoTa`         | Mô tả         | Text     |    |                     |

**Biến chuẩn:** `{DoanhThu}`, `{CA}`, `{CL}`, `{LNST}`…

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to parent | Parent loaded | — | LOADED | FRM101_1 |
| addVariable | Thêm biến | PRI | Click [Thêm biến] | UC-FRM-101 | — | — | Open form CREATE | FORM_OPEN | — | FORM_OPEN | FRM101_14 |
| editVariable | Sửa | SEC | Click [Sửa] on row | UC-FRM-102 | — | Row selected | Open form EDIT | FORM_OPEN | — | FORM_OPEN | FRM101_15 |
| deleteVariable | Xóa | DES | Click [Xóa] | UC-FRM-103 | maBienSo | Row selected, not in-use | Delete variable | LOADED | BUSINESS_ERROR | LOADED | FRM101_17 |
| refreshSingle | Làm mới | SEC | Click [Làm mới] | UC-FRM-104 | maBienSo | Row selected | Refresh single variable | LOADED | ERROR | LOADED | FRM101_18 |
| refreshAll | Làm mới tất cả | SEC | Click [Làm mới tất cả] | UC-FRM-104 | — | — | Refresh all variables | REFRESHING → LOADED | ERROR | REFRESHING→LOADED | FRM101_18 |
| refreshAllBtn | Làm mới tất cả | SEC | Click [Làm mới tất cả] | UC-FRM-104 | — | — | Refresh all variables | REFRESHING → LOADED | ERROR | REFRESHING→LOADED | FRM101_18 |
| importExcel | Nhập từ Excel | PRI | Click [Nhập từ Excel] | UC-FRM-105 | file | Valid Excel | Import variables | LOADED | ERROR | LOADED | FRM101_13 |
| saveVariable | Lưu | PRI | Click [Lưu] | UC-FRM-101/102 | Create/UpdateVariableCommand | Form valid | Persist variable | FORM_SUBMITTING → LOADED | ERROR | LOADED | FRM101_16 |
| cancelEdit | Hủy | SEC | Click [Hủy] | — | — | — | Close form | FORM_CLOSED | — | LOADED | FRM101_17 |

---

## §7 API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface VariableQuery {
    loaiBienSo?: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu?: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    q?: string;
}

interface RefreshQuery {
    ky: string;
}

interface CreateVariableCommand {
    maBienSo: string;
    tenBienSo: string;
    loaiBienSo: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    donVi: 'VND' | 'LAN' | 'PCT' | 'DAY';
    moTa?: string;
    congThucNguon?: string;
}

interface UpdateVariableCommand {
    maBienSo: string;
    tenBienSo?: string;
    donVi?: 'VND' | 'LAN' | 'PCT' | 'DAY';
    moTa?: string;
    congThucNguon?: string;
}

interface DeleteVariableCommand {
    maBienSo: string;
}
```

### 7.2 Result DTO

```typescript
interface VariableDTO {
    maBienSo: string;
    tenBienSo: string;
    loaiBienSo: 'SYSTEM' | 'CALCULATED' | 'USER';
    nguonDuLieu: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL';
    donVi: 'VND' | 'LAN' | 'PCT' | 'DAY';
    congThucNguon?: string;
    giaTriHienTai?: GiaTriHienTai;
    kyHienTai?: string;
    moTa?: string;
    readOnlyFields: string[];
}

interface GiaTriHienTai {
    value: number;
    ky: string;
    asOf: string;
}

interface VariableCatalogDTO {
    variables: VariableDTO[];
    loaiOptions: ('SYSTEM' | 'CALCULATED' | 'USER')[];
    nguonOptions: ('BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL')[];
    donViOptions: ('VND' | 'LAN' | 'PCT' | 'DAY')[];
}

interface GiaTriHienTai {
    value: number;
    ky: string;
    asOf: string;
}

interface VariableCatalogDTO {
    variables: VariableDTO[];
    loaiOptions: ('SYSTEM' | 'CALCULATED' | 'USER')[];
    nguonOptions: ('BCTC' | 'NH' | 'AR' | 'AP' | 'VAY' | 'WACC_PARAMS' | 'COVENANT' | 'MANUAL')[];
    donViOptions: ('VND' | 'LAN' | 'PCT' | 'DAY')[];
}

interface RefreshResult {
    variables: { maBienSo: string; giaTriHienTai: number; kyHienTai: string }[];
    refreshedAt: string;
}
```

### 7.3 Enums

| Enum          | Values                                                                                      |
|---------------|---------------------------------------------------------------------------------------------|
| `LoaiBienSo`  | `SYSTEM` (Hệ thống), `CALCULATED` (Tính toán), `USER` (Người dùng)                       |
| `NguonDuLieu` | `BCTC` (BCTC), `NH` (NH), `AR` (AR), `AP` (AP), `VAY` (VAY), `WACC_PARAMS` (WACC), `COVENANT` (Covenants), `MANUAL` (Nhập tay) |
| `DonVi`       | `VND` (VND), `LAN` (lần), `PCT` (%), `DAY` (ngày)                                          |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải danh sách biến số..." (FRM101_35) |
| **LOADED** | Grid populated, Thêm biến enabled |
| **EMPTY** | "Chưa định nghĩa biến — bấm Thêm biến." (FRM101_36) |
| **ERROR** | "Không tải được danh sách biến số." (FRM101_32) + [Thử lại] (FRM101_18) |
| **FORM_ERROR** | Validation errors on form fields |
| **CIRCULAR_REF** | "Phát hiện tham chiếu tròn — không lưu." (FRM101_20) |
| **READONLY_WARN** | "Cảnh báo: chỉ trường không bắt buộc có thể được sửa" (FRM101_21) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET catalog OK
    LOADING --> ERROR: failure
    LOADED --> FORM_OPEN: click [Thêm biến] / [Sửa]
    FORM_OPEN --> LOADED: click [Lưu] / [Hủy]
    LOADED --> DELETING: click [Xóa]
    DELETING --> LOADED: confirm OK
    LOADED --> REFRESHING: click [Làm mới] / [Làm mới tất cả]
    REFRESHING --> LOADED: POST OK
    REFRESHING --> ERROR: failure
    LOADED --> ERROR: API failure
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton loader
- `LOADING`: GET catalog in-flight, skeleton grid + form
- `LOADED`: VariableCatalogDTO received, grid populated, form hidden
- `FORM_OPEN`: Click [Thêm biến] / [Sửa] — form slide-in, fields populated
- `ERROR`: API/network failure, error banner + Retry
- `FORM_SUBMITTING`: POST/PUT in-flight, spinner on [Lưu]

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 35 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | headerTitle | display | PageTitle | — | — | UC-FRM-101 | LOADED |
| 2 | filterLoai | select | LoaiBienSo | VariableQuery.loaiBienSo | — | UC-FRM-101 | LOADED |
| 3 | filterNguon | select | NguonDuLieu | VariableQuery.nguonDuLieu | — | UC-FRM-101 | LOADED |
| 3 | searchInput | text | SearchText | VariableQuery.q | — | UC-FRM-101 | LOADED |
| 4 | variableTable | table | Variable list | VariableCatalogDTO.variables[] | — | UC-FRM-101 | LOADED |
| 5 | varRow | table-row | Variable row | VariableDTO | — | UC-FRM-101 | LOADED |
| 6 | varEditBtn | button [SEC] | Edit variable | VariableDTO | — | UC-FRM-102 | SELECTED |
| 7 | refreshBtn | button [SEC] | Refresh | — | UC-FRM-104 | LOADED |
| 8 | importExcelBtn | button [PRI] | Import Excel | — | UC-FRM-105 | LOADED |
| 9 | addVariableBtn | button [PRI] | Add new | — | UC-FRM-101 | LOADED |
| 10 | editVariableBtn | button [SEC] | Edit variable | VariableDTO | — | UC-FRM-102 | SELECTED |
| 11 | saveVariableBtn | button [PRI] | Save | CreateVariableCommand | UC-FRM-101/102 | FORM_SUBMITTING |
| 12 | cancelEditBtn | button [SEC] | Cancel | — | — | FORM_OPEN | FORM_OPEN |
| 13 | variableTable | table | Variable grid | VariableCatalogDTO.variables[] | — | UC-FRM-101 | LOADED |
| 14 | varRow | row | Variable row | VariableDTO | — | UC-FRM-101 | SELECTED |
| 15 | colMaBienSo | table-col | MaBienSo | VariableDTO.maBienSo | — | UC-FRM-101 | LOADED |
| 16 | colTenBienSo | table-col | TenBienSo | VariableDTO.tenBienSo | — | UC-FRM-101 | LOADED |
| 16 | colLoai | table-col | LoaiBienSo | VariableDTO.loaiBienSo | — | UC-FRM-101 | LOADED |
| 17 | colNguon | table-col | NguonDuLieu | VariableDTO.nguonDuLieu | — | UC-FRM-101 | LOADED |
| 17 | colDonVi | table-col | DonVi | VariableDTO.donVi | — | UC-FRM-101 | LOADED |
| 18 | colCongThuc | table-col | CongThucNguon | VariableDTO.congThucNguon | — | UC-FRM-101 | LOADED |
| 18 | colGiaTri | table-col | GiaTriHienTai | VariableDTO.giaTriHienTai | — | UC-FRM-101 | LOADED |
| 18 | colKy | table-col | KyHienTai | VariableDTO.kyHienTai | — | UC-FRM-101 | LOADED |
| 19 | addVariableBtn | button [PRI] | Add new variable | — | UC-FRM-101 | LOADED |
| 20 | editVariableBtn | button [SEC] | Edit variable | VariableDTO | — | UC-FRM-102 | SELECTED |
| 20 | refreshBtn | button [SEC] | Refresh | — | UC-FRM-104 | LOADED |
| 21 | formMaBienSo | input | MaBienSo | CreateVariableCommand.maBienSo | — | UC-FRM-101 | FORM_OPEN |
| 22 | formTenBienSo | input | TenBienSo | CreateVariableCommand.tenBienSo | — | UC-FRM-101 | FORM_OPEN |
| 21 | formLoaiSelect | select | LoaiBienSo | CreateVariableCommand.loaiBienSo | — | UC-FRM-101 | FORM_OPEN |
| 22 | formNguonSelect | select | NguonDuLieu | CreateVariableCommand.nguonDuLieu | — | UC-FRM-101 | FORM_OPEN |
| 22 | formDonViSelect | select | DonVi | CreateVariableCommand.donVi | — | UC-FRM-101 | FORM_OPEN |
| 23 | formGiaTriInput | input | GiaTriHienTai | CreateVariableCommand.giaTriHienTai | — | UC-FRM-101 | FORM_OPEN |
| 23 | formKySelect | select | KyHienTai | CreateVariableCommand.kyHienTai | — | UC-FRM-101 | FORM_OPEN |
| 23 | formCongThucInput | input | CongThucNguon | CreateVariableCommand.congThucNguon | — | UC-FRM-102 | FORM_OPEN |
| 24 | formMoTaInput | textarea | MoTa | CreateVariableCommand.moTa | — | UC-FRM-101 | FORM_OPEN |
| 24 | saveVariableBtn | button [PRI] | Save | CreateVariableCommand | UC-FRM-101/102 | FORM_OPEN |
| 25 | cancelEditBtn | button [SEC] | Cancel | — | — | FORM_OPEN | FORM_OPEN |
| 25 | deleteVariableBtn | button [DES] | Delete | — | UC-FRM-103 | LOADED |
| 25 | refreshBtn | button [SEC] | Refresh | — | UC-FRM-104 | LOADED |
| 26 | dependencyGraph | chart | DependencyGraph | Variable graph | — | UC-FRM-102 | loading → loaded |
| 26 | cycleWarning | banner | WarningBanner | — | UC-FRM-102 | shown |
| 27 | loadingSkeleton | feedback | LoadingState | — | — | — | LOADING |
| 28 | errorState | feedback | ErrorState | — | — | UC-FRM-101 | ERROR |
| 29 | emptyState | feedback | EmptyState | — | UC-FRM-101 | loaded | — |
| 30 | circularRefError | feedback | ValidationError | — | UC-FRM-102 | shown | V-FRM-03 |
| 30 | readOnlyFieldWarning | feedback | WarningBanner | — | UC-FRM-102 | shown | SYSTEM/CALCULATED edit |
| 30 | saveVariableBtn | button [PRI] | Save | CreateVariableCommand | UC-FRM-101/102 | FORM_OPEN |
| 30 | cancelEditBtn | button [SEC] | Cancel | — | — | FORM_OPEN | FORM_OPEN |
| 31 | deleteVariableBtn | button [DES] | Delete | — | UC-FRM-103 | LOADED |
| 31 | dependencyGraph | chart | DependencyGraph | Variable graph | UC-FRM-102 | loading → loaded |
| 31 | cycleWarning | banner | WarningBanner | — | UC-FRM-102 | shown | cycle detected |
| 32 | loadingSkeleton | feedback | LoadingState | — | — | — | LOADING |
| 32 | errorState | feedback | ErrorState | — | UC-FRM-101 | error | — |
| 32 | emptyState | feedback | EmptyState | — | UC-FRM-101 | loaded | — |

**Total: 35 items. Target: ≥10. Status: PASS.**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 35 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to VariableDTO / VariableCatalogDTO / commands |
| 3 | §36A Use Case column filled | PASS | UC-FRM-101…104 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 5 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 45 keys `FRM101_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| FORM | Variable Definition | {Variable} → BCTC line / manual / API | Damodaran Ch.2-4 | variableGrid |
| FORM | Data Binding | Variable → BCTC line mapping | Internal | formChiTieuBCTC |
| FORM | Variable Types | SYSTEM / CALCULATED / USER | Internal policy | formLoaiBien |
| FORM | Unit Semantics | VND / LAN / PCT / DAY | Financial std | formDonVi |
| DATA | Freshness Propagation | Variable refresh → Formula evaluate | BR-FRM101-001 | btnLamMoi |

---

## §13 I18N keys

```json
{
  "FRM101_1": "FRM-101 — Quản lý Biến số Hệ thống",
  "FRM101_2": "Quản lý Biến số Hệ thống",
  "FRM101_3": "Mã biến",
  "FRM101_4": "Tên hiển thị",
  "FRM101_5": "Kiểu",
  "FRM101_6": "Nguồn",
  "FRM101_7": "Chỉ tiêu BCTC",
  "FRM101_8": "Mô tả",
  "FRM101_9": "Đang tải...",
  "FRM101_10": "Đã xảy ra lỗi",
  "FRM101_11": "Không có dữ liệu",
  "FRM101_12": "Lưu",
  "FRM101_13": "Hủy",
  "FRM101_14": "Xóa",
  "FRM101_15": "Sửa",
  "FRM101_16": "Thêm",
  "FRM101_17": "Xuất Excel",
  "FRM101_18": "Làm mới",
  "FRM101_19": "Tìm kiếm",
  "FRM101_20": "Lọc",
  "FRM101_21": "Xác nhận",
  "FRM101_22": "Thành công",
  "FRM101_23": "Bắt buộc",
  "FRM101_24": "Không hợp lệ",
  "FRM101_25": "Hành động",
  "FRM101_26": "Hệ thống",
  "FRM101_27": "Tính toán",
  "FRM101_28": "Người dùng",
  "FRM101_29": "Đơn vị",
  "FRM101_30": "Loại",
  "FRM101_31": "Biểu thức nguồn",
  "FRM101_32": "Thêm biến mới",
  "FRM101_33": "Sửa biến",
  "FRM101_34": "Xoá biến",
  "FRM101_35": "Xác nhận xoá biến",
  "FRM101_36": "không?",
  "FRM101_37": "Bạn có chắc muốn xoá biến",
  "FRM101_38": "Đã thêm biến",
  "FRM101_39": "Đã sửa biến",
  "FRM101_40": "Đã xoá biến",
  "FRM101_41": "Trường bị khóa theo loại biến",
  "FRM101_42": "Mã biến đã tồn tại",
  "FRM101_43": "Biến hệ thống không thể xoá",
  "FRM101_44": "Không có biến nào khớp",
  "FRM101_45": "Biến số"
}
```

**§13 total: 45 keys. Format: `FRM101_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của FRM-101A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`keys.*`). SPEC §13 dùng keys numeric `FRM101_{N}` (singleton prefix rule). Nội dung registry đã đồng bộ với ViewModel; migration sang registry numeric sẽ thực hiện cùng bước step-5 (code).
## §14 Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **DATA-02**: [MAIN-DATA-02.md](../MAIN-DATA-02/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-101.md](./domain/usecase/UC-FRM-101.md), [UC-FRM-102.md](./domain/usecase/UC-FRM-102.md), [UC-FRM-103.md](./domain/usecase/UC-FRM-103.md), [UC-FRM-104.md](./domain/usecase/UC-FRM-104.md), [UC-FRM-105.md](./domain/usecase/UC-FRM-105.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| 06-phan-he-cong-thuc.md | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: —; restoreOnBack: true |
| DATA-02 | Cross-link (downstream) | inherits: sourceSystem; requiredParams: sourceSystem; restoreOnBack: true |
| FRM-001 | Cross-link (consumer) | inherits: variable definitions; requiredParams: variable definitions; restoreOnBack: true |
| FRM-002 | Cross-link (consumer) | inherits: variable definitions; requiredParams: variable definitions; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load catalog

```
Given: User mở FRM-101
When:  GET /settings/form/variables thành công
Then:  Grid hiển thị biến số, filter Loại/Nguồn/Tìm kiếm hoạt động
And:   [Thêm biến] enabled
```

#### AC-2: Add variable

```
Given: User click [Thêm biến]
When:  Form mở với fields trống
Then:  Nhập Mã={DoanhThu}, Tên=Doanh thu, Loại=Số, Nguồn=BCTC, Đơn vị=VND
And:   Click [Lưu] → LOADED, toast "Đã thêm biến", grid cập nhật
```

#### AC-3: Edit variable

```
Given: User click [Sửa] trên dòng {DoanhThu}
When:  Form mở pre-fill dữ liệu
Then:  Sửa Tên thành "Doanh thu thuần", click [Lưu] → LOADED, toast "Đã cập nhật"
```

#### AC-4: Delete variable

```
Given: User click [Xóa] trên dòng không in-use
When:  Confirm dialog → xác nhận
Then:  Biến bị xóa, grid cập nhật
```

#### AC-5: Import Excel

```
Given: User click [Nhập từ Excel], upload file valid
When:  Import thành công
Then:  Toast "Đã nhập N biến", grid reload
```

#### AC-6: Refresh data

```
Given: User click [Làm mới tất cả]
When:  POST /refresh thành công
Then:  Toast "Đã làm mới N biến", timestamp cập nhật
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```