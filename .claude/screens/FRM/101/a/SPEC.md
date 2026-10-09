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

## 1. Mục đích (1–2 câu)

Định nghĩa biến `{DoanhThu}`, `{LNST}`… — kiểu, nguồn BCTC hoặc nhập tay — dùng trong engine công thức.

## 2. User story

> Là **QTV**, tôi muốn **map biến DoanhThu tới B02 dòng DT**, để **công thức tự lấy số từ DATA khi evaluate**.

## 3. Điều kiện vào / Deep-link

| Từ            | Điều kiện  | Đến tiếp |
|---------------|------------|----------|
| FORM-02       | Thiếu biến | FRM-101  |
| FORM settings | —          | FRM-101  |

## 4. Bố cục (wireframe — SDL-A: Master List + Detail)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

**Pattern:** SDL-A / T1 — Quản lý biến số: list master (grid Mã biến | Tên | Kiểu | Nguồn | Đơn vị | Công thức | Giá trị | Kỳ) + detail form (Z-WORK) thêm/sửa biến. Phù hợp vì task = chọn 1 biến từ danh sách rồi chỉnh sửa; không phải filter + multi result (SDL-B) hay settings form thuần (SDL-G).

**Zone allocation (full-screen):**

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV] + tiêu đề + [PRI Thêm biến] | R06 |
| Z-SUB | Below Z-CMD | Filter (Loại, Nguồn, Tìm kiếm, [RUN Filter]) + Grid master list | R07, R08, R27 |
| Z-WORK | Center/Bottom | Form thêm/sửa biến (slide-in panel): Mã* · Tên* · Kiểu* · Nguồn* · Đơn vị* · Công thức · Mô tả + [PRI Lưu] [SEC Hủy] | R09, R24 |

```
┌─ Z-CMD ────────────────────────────────────────────────────────────┐
│ [NAV ←]  "Quản lý Biến số Hệ thống"   [PRI Thêm biến]        │
├─ Z-SUB: Filter + Grid master ────────────────────────────────────┤
│ Loại [▼____]   Nguồn [▼____]   Tìm kiếm [________]   [RUN Filter] │
│ ┌─ Grid ─────────────────────────────────────────────────────────┐  │
│ │ Mã biến | Tên hiển thị | Kiểu | Nguồn | Đơn vị | Công thức │  │
│ │ Giá trị HT | Kỳ HT | [Sửa] [Xóa]                                  │  │
│ │ ○ {DoanhThu} | Doanh thu   | Số  | BCTC | VND | — | 1,000 | 2024 │  │
│ │ ● {LNST}     | Lợi nhuận ST | Tiền | BCTC | VND | — | 200   | 2024 │  │
│ │ ○ {CA}       | Tài sản ngắn | Số  | BCTC | VND | — | 500   | 2024 │  │
│ └────────────────────────────────────────────────────────────────────┘  │
├─ Z-WORK: Form thêm/sửa (slide-in panel) ────────────────────────────┤
│ Mã biến* [____]    Tên hiển thị* [________]                     │
│ Kiểu* [▼____]       Nguồn* [▼____]     Đơn vị* [▼____]          │
│ Công thức [....................]   Mô tả [....................]      │
│ [PRI Lưu]   [SEC Hủy]                                                       │
└───────────────────────────────────────────────────────────────────────┘
```

**Slot sheet:**

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBack | Z-CMD | [NAV] | — | S | always |
| addVariableBtn | Z-CMD | [PRI] | ✓ | M | QTV → CREATE_MODE |
| filterLoai | Z-SUB | [▼____] | — | S | options LoaiBienSo |
| filterNguon | Z-SUB | [▼____] | — | S | options NguonDuLieu |
| searchInput | Z-SUB | [__] | — | M | debounce 300ms |
| filterRunBtn | Z-SUB | [RUN] | — | S | áp dụng filter |
| variableGrid | Z-SUB | table | ✓ | L | 20 rows/page; ○/● selection |
| colMaBienSo | Z-SUB | grid-col | ✓ | S | readonly |
| colTenBienSo | Z-SUB | grid-col | ✓ | M | readonly |
| colLoai | Z-SUB | grid-col | ✓ | S | readonly |
| colNguon | Z-SUB | grid-col | ✓ | S | readonly |
| colDonVi | Z-SUB | grid-col | ✓ | S | readonly |
| colCongThuc | Z-SUB | grid-col | — | M | readonly; CALCULATED only |
| colGiaTri | Z-SUB | grid-col | — | S | readonly; giaTriHienTai |
| colKy | Z-SUB | grid-col | — | S | readonly; kyHienTai |
| rowEditBtn | Z-SUB | [SEC] per-row | — | S | QTV, CFO → EDIT_MODE |
| rowDeleteBtn | Z-SUB | [DES] per-row | — | S | QTV; gated: not in-use + confirm |
| formMaBienSo | Z-WORK | [__] | ✓ | S | edit (USER only) |
| formTenBienSo | Z-WORK | [______] | ✓ | M | edit |
| formLoai | Z-WORK | [▼____] | ✓ | S | select (USER only) |
| formNguon | Z-WORK | [▼____] | ✓ | M | select (USER only) |
| formDonVi | Z-WORK | [▼____] | ✓ | S | select |
| formCongThuc | Z-WORK | [........] | — | L | edit (CALCULATED) |
| formMoTa | Z-WORK | [........] | — | L | edit |
| formSaveBtn | Z-WORK | [PRI] | ✓ | M | enabled khi valid |
| formCancelBtn | Z-WORK | [SEC] | — | S | discard → LOADED |

**Binding sheet:**

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| filterLoai / filterNguon | change | filter | VariableQuery.loaiBienSo / nguonDuLieu | LOADED (filtered) | — |
| searchInput | input | filter (debounce) | VariableQuery.q | LOADED (filtered) | — |
| filterRunBtn | click | apply filter | GET /settings/form/variables | LOADING → LOADED | — |
| variableGrid | select | load | — | EDIT_MODE (prefill) | — |
| addVariableBtn | click | create mode | — | CREATE_MODE | — |
| rowEditBtn | click | edit mode | — | EDIT_MODE | — |
| rowDeleteBtn | click | delete | DELETE /settings/form/variables/:maBienSo | confirm → LOADED | frm101_error_in_use |
| formSaveBtn | click | save | POST/PUT /settings/form/variables | SAVING → LOADED | frm101_saving |
| formCancelBtn | click | discard | — | LOADED | — |

**UI detail (field-level):**

- Selection trong Z-SUB grid → EDIT_MODE, bind dữ liệu vào Z-WORK form (R29: single selection → load/edit).
- [PRI Thêm biến] (Z-CMD) → CREATE_MODE, clear form Z-WORK.
- [PRI Lưu] / [SEC Hủy] (Z-WORK) → quay về LOADED, refresh grid Z-SUB.
- [PRI Lưu] disabled khi validation fails (trùng mã biến, thiếu trường bắt buộc).

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|-----------------|-------------|------------------|
| Filter: Loại select | ALGO-FRM101-001 | `VariableQuery.loaiBienSo` |
| Filter: Nguồn select | ALGO-FRM101-002 | `VariableQuery.nguonDuLieu` |
| Filter: Tìm kiếm input | ALGO-FRM101-003 | `VariableQuery.q` |
| Filter: RUN Filter button | ALGO-FRM101-004 | `GET /settings/form/variables` (trigger filter) |
| Grid: Mã biến column | ALGO-FRM101-005 | VariableDTO.maBienSo |
| Grid: Tên hiển thị column | ALGO-FRM101-006 | VariableDTO.tenBienSo |
| Grid: Kiểu column | ALGO-FRM101-007 | VariableDTO.loaiBienSo |
| Grid: Nguồn column | ALGO-FRM101-008 | VariableDTO.nguonDuLieu |
| Grid: Đơn vị column | ALGO-FRM101-009 | VariableDTO.donVi |
| Grid: Công thức column | ALGO-FRM101-010 | VariableDTO.congThucNguon |
| Grid: Giá trị hiện tại column | ALGO-FRM101-011 | VariableDTO.giaTriHienTai |
| Grid: Kỳ hiện tại column | ALGO-FRM101-012 | VariableDTO.kyHienTai |
| Form: Mã biến input | ALGO-FRM101-013 | CreateVariableCommand.maBienSo |
| Form: Tên hiển thị input | ALGO-FRM101-014 | CreateVariableCommand.tenBienSo |
| Form: Kiểu select | ALGO-FRM101-015 | CreateVariableCommand.loaiBienSo |
| Form: Nguồn select | ALGO-FRM101-016 | CreateVariableCommand.nguonDuLieu |
| Form: Đơn vị select | ALGO-FRM101-017 | CreateVariableCommand.donVi |
| Form: Công thức input | ALGO-FRM101-018 | CreateVariableCommand.congThucNguon |
| Form: Mô tả input | ALGO-FRM101-019 | CreateVariableCommand.moTa |
| Thêm biến btn | ALGO-FRM101-020 | Create mode |
| Sửa btn (row) | ALGO-FRM101-021 | Edit mode → UpdateVariableCommand |
| Xóa btn (row) | ALGO-FRM101-022 | DeleteVariableCommand |
| Refresh btn | ALGO-FRM101-023 | POST /settings/form/variables/refresh |

## 5. Trường & control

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

## 6. Hành động

| Nút           | Kết quả              | Quyền    | Use Case     |
|---------------|----------------------|----------|--------------|
| **Thêm biến** | Mở form tạo mới      | QTV      | UC-FRM-101   |
| **Sửa**       | Mở form chỉnh sửa    | QTV, CFO | UC-FRM-102   |
| **Xóa**       | Xóa biến (nếu không in-use) | QTV | UC-FRM-103   |
| **Lưu**       | Persist create/update | QTV, CFO | UC-FRM-101/2 |
| **Hủy**       | Discard form         | —        | —            |
| **Làm mới**   | Refresh giá trị từ DATA | QTV, CFO | UC-FRM-104   |

## 7. API / DTO

| Method  | Resource                   | DTO                                         |
|---------|----------------------------|---------------------------------------------|
| GET     | `/settings/form/variables` | → `VariableCatalogDTO`                      |
| PUT     | `/settings/form/variables` | `UpdateVariableCommand` → `VariableDTO`      |
| POST    | `/settings/form/variables` | `CreateVariableCommand` → `VariableDTO`      |
| DELETE  | `/settings/form/variables/:maBienSo` | `DeleteVariableCommand`             |
| POST    | `/settings/form/variables/refresh` | `RefreshQuery` → `RefreshResult`    |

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

## 8. Empty / Error / Stale

| State           | Copy VN                                              |
|-----------------|------------------------------------------------------|
| Xóa biến in-use | *"Biến đang được công thức #n sử dụng."*             |
| Trùng mã biến   | *"Mã biến `{Name}` đã tồn tại."*                      |
| Thiếu chỉ tiêu  | *"Nguồn BCTC bắt buộc điền chỉ tiêu BCTC."*           |
| Chưa có biến    | *"Chưa định nghĩa biến — bấm Thêm biến."*             |
| Refresh lỗi     | *"Không lấy được giá trị từ DATA — kiểm tra kết nối."* |

## 9. State Machine

| State         | Trigger                      | UI                                      |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL`     | Screen mount                 | Skeleton loader                         |
| `LOADING`     | GET catalog in-flight        | Skeleton                                |
| `LOADED`      | VariableCatalogDTO received  | Grid populated, Thêm biến enabled       |
| `CREATE_MODE` | Click Thêm biến              | Form slide-in, fields empty             |
| `EDIT_MODE`   | Click Sửa on row             | Form slide-in, pre-filled               |
| `SAVING`      | POST/PUT in-flight           | Save btn → Loading spinner              |
| `DELETING`    | DELETE in-flight             | Row → Loading, confirm modal            |
| `REFRESHING`  | POST refresh in-flight       | Refresh btn → Loading                   |
| `ERROR`       | API failure / validation err | Error inline + banner                   |

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| # | Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | headerTitle | display | PageTitle | — | UC-FRM-101 | static |
| 2 | filterLoai | select | LoaiBienSo | VariableQuery.loaiBienSo | UC-FRM-101 | loaded | change → filter |
| 3 | filterNguon | select | NguonDuLieu | VariableQuery.nguonDuLieu | UC-FRM-101 | loaded | change → filter |
| 4 | searchInput | input | SearchText | VariableQuery.q | UC-FRM-101 | loaded | type → search |
| 5 | variableTable | table | BienSo | VariableCatalogDTO.variables[] | UC-FRM-101 | loading → loaded | — |
| 6 | varRow | table-row | BienSo | VariableDTO | UC-FRM-101 | loaded | click → edit |
| 7 | colMaBienSo | table-col | MaBienSo | VariableDTO.maBienSo | UC-FRM-101 | loaded | — |
| 8 | colTenBienSo | table-col | TenBienSo | VariableDTO.tenBienSo | UC-FRM-101 | loaded | — |
| 9 | colLoai | table-col | LoaiBienSo | VariableDTO.loaiBienSo | UC-FRM-101 | loaded | — |
| 10 | colNguon | table-col | NguonDuLieu | VariableDTO.nguonDuLieu | UC-FRM-101 | loaded | — |
| 11 | colDonVi | table-col | DonVi | VariableDTO.donVi | UC-FRM-101 | loaded | — |
| 12 | colCongThuc | table-col | CongThucNguon | VariableDTO.congThucNguon | UC-FRM-101 | loaded | — |
| 13 | colGiaTri | table-col | GiaTriHienTai | VariableDTO.giaTriHienTai | UC-FRM-101 | loaded | — |
| 14 | colKy | table-col | KyHienTai | VariableDTO.kyHienTai | UC-FRM-101 | loaded | — |
| 15 | addVariableBtn | button | Command | — | UC-FRM-101 | loaded | click → form |
| 16 | editVariableBtn | button | Command | — | UC-FRM-102 | loaded | click → edit |
| 17 | refreshBtn | button | Command | — | UC-FRM-104 | loaded | click → refresh |
| 18 | refreshAllStatus | display | RefreshStatus | RefreshResult.refreshedAt | UC-FRM-104 | loading → loaded | — |
| 19 | varEditModal | modal | VariableEditModal | — | UC-FRM-102 | hidden → shown | — |
| 20 | maBienSoInput | input | MaBienSo | CreateVariableCommand.maBienSo | UC-FRM-101 | shown | edit (USER only) |
| 21 | tenBienSoInput | input | TenBienSo | CreateVariableCommand.tenBienSo | UC-FRM-101 | shown | edit |
| 22 | loaiSelect | select | LoaiBienSo | CreateVariableCommand.loaiBienSo | UC-FRM-101 | shown | select (USER only) |
| 23 | nguonSelect | select | NguonDuLieu | CreateVariableCommand.nguonDuLieu | UC-FRM-101 | shown | select (USER only) |
| 24 | donViSelect | select | DonVi | CreateVariableCommand.donVi | UC-FRM-101 | shown | select |
| 25 | congThucInput | input | CongThucNguon | CreateVariableCommand.congThucNguon | UC-FRM-102 | shown | edit (CALCULATED) |
| 26 | circularRefError | feedback | ValidationError | — | UC-FRM-102 | shown | V-FRM-03 |
| 27 | readOnlyFieldWarning | feedback | WarningBanner | — | UC-FRM-102 | shown | SYSTEM/CALCULATED edit |
| 28 | saveVariableBtn | button | Command | — | UC-FRM-101 | shown | click → save |
| 29 | cancelEditBtn | button | Command | — | UC-FRM-102 | shown | click → cancel |
| 30 | deleteVariableBtn | button | Command | — | UC-FRM-103 | loaded | click → confirm → delete |
| 31 | dependencyGraph | chart | DependencyGraph | Variable graph | UC-FRM-102 | loading → loaded | — |
| 32 | cycleWarning | banner | WarningBanner | — | UC-FRM-102 | shown | cycle detected |
| 33 | loadingSkeleton | feedback | LoadingState | — | UC-FRM-101 | loading | — |
| 34 | errorState | feedback | ErrorState | — | UC-FRM-101 | error | — + retry |
| 35 | emptyState | feedback | EmptyState | — | UC-FRM-101 | loaded | — |

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 35 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to VariableDTO / VariableCatalogDTO / commands |
| 3 | §36A Use Case column filled | PASS | UC-FRM-101…104 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 36 keys `frm101_*` |
| 13 | §14 Liên kết (back links) | PASS | §14: parent 06-phan-he-cong-thuc |
| 14 | §11 checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| FORM    | Variable Definition    | {Variable} → BCTC line / manual / API     | Damodaran Ch.2-4 | variableGrid        |
| FORM    | Data Binding           | Variable → BCTC line mapping              | Internal         | formChiTieuBCTC     |
| FORM    | Variable Types         | SYSTEM / CALCULATED / USER                | Internal policy  | formLoaiBien        |
| FORM    | Unit Semantics         | VND / LAN / PCT / DAY                     | Financial std    | formDonVi           |
| DATA    | Freshness Propagation  | Variable refresh → Formula evaluate       | BR-FRM101-001    | btnLamMoi           |

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `frm101_screen_title` | Quản lý Biến số Hệ thống | Header and Title |
| `frm101_filter_loai` | Loại | Filter select |
| `frm101_filter_nguon` | Nguồn | Filter select |
| `frm101_filter_search` | Tìm kiếm | Filter input |
| `frm101_filter_run` | Lọc | Filter button |
| `frm101_col_ma_bien` | Mã biến | Grid column |
| `frm101_col_ten_bien` | Tên hiển thị | Grid column |
| `frm101_col_kieu` | Kiểu | Grid column |
| `frm101_col_nguon` | Nguồn | Grid column |
| `frm101_col_don_vi` | Đơn vị | Grid column |
| `frm101_col_cong_thuc` | Công thức | Grid column |
| `frm101_col_gia_tri_hien_tai` | Giá trị hiện tại | Grid column |
| `frm101_col_ky_hien_tai` | Kỳ hiện tại | Grid column |
| `frm101_button_them_bien` | Thêm biến | Primary button |
| `frm101_button_sua` | Sửa | Action button (edit row) |
| `frm101_button_luu` | Lưu | Primary button (form) |
| `frm101_button_huy` | Hủy | Secondary button (form) |
| `frm101_button_lam_moi` | Làm mới | Action button (refresh) |
| `frm101_label_refreshed_at` | Đã làm mới vào: | Label for refresh time |
| `frm101_error_circular_ref` | Phát hiện tham chiếu tròn | Validation error |
| `frm101_warning_readonly` | Cảnh báo: chỉ trường không bắt buộc có thể được sửa | Warning banner |
| `frm101_field_ma_bien` | Mã biến | Form input |
| `frm101_field_ten_bien` | Tên hiển thị | Form input |
| `frm101_field_kieu` | Kiểu | Form dropdown |
| `frm101_field_nguon` | Nguồn | Form dropdown |
| `frm101_field_don_vi` | Đơn vị | Form dropdown |
| `frm101_field_cong_thuc` | Công thức | Form input |
| `frm101_field_mo_ta` | Mô tả | Form input |
| `frm101_error_duplicate` | Mã biến `{Name}` đã tồn tại | Validation error |
| `frm101_error_in_use` | Biến đang được công thức #n sử dụng | Validation error |
| `frm101_error_missing_chi_tieu` | Nguồn BCTC bắt buộc điền chỉ tiêu BCTC | Validation error |
| `frm101_error_refresh` | Không lấy được giá trị từ DATA | Error |
| `frm101_saving` | Đang lưu... | Saving |
| `frm101_refreshing` | Đang làm mới... | Refreshing |
| `frm101_loading` | Đang tải... | Loading |
| `frm101_empty_no_vars` | Chưa định nghĩa biến — bấm Thêm biến | Empty state |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `frm101_screen_title` | System Variable Management | Header and Title |
| `frm101_filter_loai` | Type | Filter select |
| `frm101_filter_nguon` | Source | Filter select |
| `frm101_filter_search` | Search | Filter input |
| `frm101_filter_run` | Filter | Filter button |
| `frm101_col_ma_bien` | Variable Code | Grid column |
| `frm101_col_ten_bien` | Display Name | Grid column |
| `frm101_col_kieu` | Type | Grid column |
| `frm101_col_nguon` | Source | Grid column |
| `frm101_col_don_vi` | Unit | Grid column |
| `frm101_col_cong_thuc` | Formula | Grid column |
| `frm101_col_gia_tri_hien_tai` | Current Value | Grid column |
| `frm101_col_ky_hien_tai` | Current Period | Grid column |
| `frm101_button_them_bien` | Add Variable | Primary button |
| `frm101_button_sua` | Edit | Action button (edit row) |
| `frm101_button_luu` | Save | Primary button (form) |
| `frm101_button_huy` | Cancel | Secondary button (form) |
| `frm101_button_lam_moi` | Refresh | Action button (refresh) |
| `frm101_label_refreshed_at` | Refreshed at: | Label for refresh time |
| `frm101_error_circular_ref` | Circular reference detected | Validation error |
| `frm101_warning_readonly` | Warning: only non-required fields can be edited | Warning banner |
| `frm101_field_ma_bien` | Variable Code | Form input |
| `frm101_field_ten_bien` | Display Name | Form input |
| `frm101_field_kieu` | Type | Form dropdown |
| `frm101_field_nguon` | Source | Form dropdown |
| `frm101_field_don_vi` | Unit | Form dropdown |
| `frm101_field_cong_thuc` | Formula | Form input |
| `frm101_field_mo_ta` | Description | Form input |
| `frm101_error_duplicate` | Variable code `{Name}` already exists | Validation error |
| `frm101_error_in_use` | Variable used by formula #n | Validation error |
| `frm101_error_missing_chi_tieu` | BCTC source requires BCTC line | Validation error |
| `frm101_error_refresh` | Failed to fetch values from DATA | Error |
| `frm101_saving` | Saving... | Saving |
| `frm101_refreshing` | Refreshing... | Refreshing |
| `frm101_loading` | Loading... | Loading |
| `frm101_empty_no_vars` | No variables defined — click Add Variable | Empty state |

**Total: 36 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

## 14. Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **DATA-02**: [MAIN-DATA-02.md](../MAIN-DATA-02/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-005.md](./domain/usecase/UC-FRM-005.md) (as present), refer to canonical UC-FRM-101/102/103/104 in `domain/design.md` §6.2
