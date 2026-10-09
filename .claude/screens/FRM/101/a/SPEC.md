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

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A** (Master List + Detail) với zones Z-CMD / Z-SUB(Grid) / Z-WORK(Form). Phù hợp vì màn hình dạng Master-Detail CRUD: danh sách biến (Z-SUB) → chọn subject rồi thao tác trên subject đó trong form (Z-WORK), command level ở Z-CMD (R05, R06, R07).

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Quản lý Biến số Hệ thống"   [PRI Thêm biến]                     │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                                        │
│ ┌─ Filter:                                                                    │
│ │ Loại [▼____]   Nguồn [▼____]   Tìm kiếm [________________] [RUN Filter]    │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ Grid: Mã biến | Tên hiển thị | Kiểu | Nguồn | Đơn vị | Công thức | Giá trị hiện tại | Kỳ hiện tại │ │
│ │ ○ {DoanhThu}  | Doanh thu    | Số   | BCTC  | VND    | —         | 1,000          | 2024        │ │
│ │ ● {LNST}      | Lợi nhuận ST | Tiền | BCTC  | VND    | —         | 200            | 2024        │ │
│ │ ○ {CA}        | Tài sản ngắn  | Số   | BCTC  | VND    | —         | 500            | 2024        │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│ Z-WORK (Form thêm/sửa - slide-in hoặc bottom panel):                           │
│ ┌─ Mã biến* [____]  Tên hiển thị* [________]  Kiểu* [▼____]  Nguồn* [▼____]   │ │
│ │ Đơn vị* [▼____]   Công thức [....................]   Mô tả [....................] │ │
│ └─ [Hủy] [Lưu] ────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Giải thích zones:**

- **Z-CMD** (TOP): Chứa hành động cấp cao của task - navigation quay lại, tiêu đề màn hình, command chính `[PRI Thêm biến]`. Theo SDL R06: command ở vùng trên (full-screen). Thứ tự [NAV] [PRI] tuân thủ hierarchy Command trước Action.
- **Z-SUB** (LEFT/CENTER): Subject zone chứa danh sách biến (Master list) + bộ lọc. Đây là vùng chọn subject trước khi thao tác (SDL R08: Subject → Work). Filter thuộc Work context phục vụ việc lọc danh sách (R27: Search/filter thuộc Work khi phục vụ Work).
- **Z-WORK** (CENTER/RIGHT): Work zone chứa form chi tiết (Detail) cho tạo mới/chỉnh sửa biến. Đây là khu vực người dùng thực hiện công việc chính.
- **Z-AUX**: Không sử dụng trong màn hình này (có thể mở rộng sau nếu cần search-run nâng cao).

**Thứ tự ưu tiên thị giác & lý do bố trí:**

1. **Z-CMD (TOP)**: Command rõ ràng ngay khi nhìn vào màn hình - xác định context task (Quản lý Biến số) và hành động chính có thể thực hiện.
2. **Z-SUB (TOP-MID)**: Filter ngay trên grid để người dùng thu hẹp scope trước khi chọn item, sau đó grid hiển thị master list rõ ràng.
3. **Z-WORK (BOTTOM/MID)**: Form detail xuất hiện khi cần (slide-in/bottom panel) - không che khuất master list hoàn toàn, vẫn giữ ngữ cảnh Subject→Work.

**Quan hệ giữa các thành phần:**

- Selection trong Z-SUB grid → chuyển sang EDIT_MODE, bind dữ liệu vào Z-WORK form (R29: Single selection → Load/Edit).
- Click `[PRI Thêm biến]` (Z-CMD) → CREATE_MODE, clear form Z-WORK.
- `[PRI Lưu]`/[Hủy] (Z-WORK) → quay về LOADED state, refresh grid Z-SUB.

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|-----------------|-------------|------------------|
| Filter: Loại select | ALGO-FRM101-001 | `VariableQuery.loaiBienSo` |
| Filter: Nguồn select | ALGO-FRM101-002 | `VariableQuery.nguonDuLieu` |
| Filter: Tìm kiếm input | ALGO-FRM101-003 | `VariableQuery.q` |
| Filter: RUN Filter button | ALGO-FRM101-004 | `GET /formula/variables` (trigger filter) |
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

> Xem `domain/design.md` §7 Domain State (canonical state machine).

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
| 1 | headerTitle | display | PageTitle | — | UC-FRM-111 | static |
| 2 | filterLoai | select | LoaiBienSo | VariableQuery.loaiBienSo | UC-FRM-111 | loaded | change → filter |
| 3 | filterNguon | select | NguonDuLieu | VariableQuery.nguonDuLieu | UC-FRM-111 | loaded | change → filter |
| 4 | searchInput | input | SearchText | VariableQuery.q | UC-FRM-111 | loaded | type → search |
| 5 | variableTable | table | BienSo | VariableCatalogDTO.variables[] | UC-FRM-111 | loading → loaded | — |
| 6 | varRow | table-row | BienSo | VariableDTO | UC-FRM-111 | loaded | click → edit |
| 7 | colMaBienSo | table-col | MaBienSo | VariableDTO.maBienSo | UC-FRM-111 | loaded | — |
| 8 | colTenBienSo | table-col | TenBienSo | VariableDTO.tenBienSo | UC-FRM-111 | loaded | — |
| 9 | colLoai | table-col | LoaiBienSo | VariableDTO.loaiBienSo | UC-FRM-111 | loaded | — |
| 10 | colNguon | table-col | NguonDuLieu | VariableDTO.nguonDuLieu | UC-FRM-111 | loaded | — |
| 11 | colDonVi | table-col | DonVi | VariableDTO.donVi | UC-FRM-111 | loaded | — |
| 12 | colCongThuc | table-col | CongThucNguon | VariableDTO.congThucNguon | UC-FRM-111 | loaded | — |
| 13 | colGiaTri | table-col | GiaTriHienTai | VariableDTO.giaTriHienTai | UC-FRM-111 | loaded | — |
| 14 | colKy | table-col | KyHienTai | VariableDTO.kyHienTai | UC-FRM-111 | loaded | — |
| 15 | addVariableBtn | button | Command | — | UC-FRM-112 | loaded | click → form |
| 16 | editVariableBtn | button | Command | — | UC-FRM-113 | loaded | click → edit |
| 17 | refreshBtn | button | Command | — | UC-FRM-114 | loaded | click → refresh |
| 18 | refreshAllStatus | display | RefreshStatus | RefreshResult.refreshedAt | UC-FRM-114 | loading → loaded | — |
| 19 | varEditModal | modal | VariableEditModal | — | UC-FRM-113 | hidden → shown | — |
| 20 | maBienSoInput | input | MaBienSo | CreateVariableCommand.maBienSo | UC-FRM-112 | shown | edit (USER only) |
| 21 | tenBienSoInput | input | TenBienSo | CreateVariableCommand.tenBienSo | UC-FRM-112 | shown | edit |
| 22 | loaiSelect | select | LoaiBienSo | CreateVariableCommand.loaiBienSo | UC-FRM-112 | shown | select (USER only) |
| 23 | nguonSelect | select | NguonDuLieu | CreateVariableCommand.nguonDuLieu | UC-FRM-112 | shown | select (USER only) |
| 24 | donViSelect | select | DonVi | CreateVariableCommand.donVi | UC-FRM-112 | shown | select |
| 25 | congThucInput | input | CongThucNguon | CreateVariableCommand.congThucNguon | UC-FRM-113 | shown | edit (CALCULATED) |
| 26 | circularRefError | feedback | ValidationError | — | UC-FRM-113 | shown | V-FRM-03 |
| 27 | readOnlyFieldWarning | feedback | WarningBanner | — | UC-FRM-113 | shown | SYSTEM/CALCULATED edit |
| 28 | saveVariableBtn | button | Command | — | UC-FRM-112 | shown | click → save |
| 29 | cancelEditBtn | button | Command | — | UC-FRM-113 | shown | click → cancel |
| 30 | deleteVariableBtn | button | Command | — | UC-FRM-112 | loaded | click → confirm → delete |
| 31 | dependencyGraph | chart | DependencyGraph | Variable graph | UC-FRM-113 | loading → loaded | — |
| 32 | cycleWarning | banner | WarningBanner | — | UC-FRM-113 | shown | cycle detected |
| 33 | loadingSkeleton | feedback | LoadingState | — | UC-FRM-111 | loading | — |
| 34 | errorState | feedback | ErrorState | — | UC-FRM-111 | error | — + retry |
| 35 | emptyState | feedback | EmptyState | — | UC-FRM-111 | loaded | — |

## 11. §36B — ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                          |
|-----------------|------------------------------------------|-------------------------------------|
| ALGO-FRM101-001 | variableGrid                             | VariableCatalogDTO                  |
| ALGO-FRM101-002 | filterLoai select                        | VariableQuery.loaiBienSo            |
| ALGO-FRM101-003 | filterNguon select                       | VariableQuery.nguonDuLieu           |
| ALGO-FRM101-004 | filterSearch input                       | VariableQuery.q                     |
| ALGO-FRM101-005 | filterRun button                         | GET /formula/variables (trigger filter) |
| ALGO-FRM101-006 | Grid rows                                | VariableCatalogDTO.variables[]      |
| ALGO-FRM101-007 | Mã biến input                            | CreateVariableCommand.maBienSo      |
| ALGO-FRM101-008 | Tên hiển thị input                       | CreateVariableCommand.tenBienSo     |
| ALGO-FRM101-009 | Kiểu dropdown                            | CreateVariableCommand.loaiBienSo    |
| ALGO-FRM101-010 | Nguồn dropdown                           | CreateVariableCommand.nguonDuLieu   |
| ALGO-FRM101-011 | Chỉ tiêu BCTC input                      | CreateVariableCommand.congThucNguon |
| ALGO-FRM101-012 | Mô tả input                              | CreateVariableCommand.moTa          |
| ALGO-FRM101-013 | Thêm biến btn                            | Create mode                         |
| ALGO-FRM101-014 | Sửa btn (row)                            | Edit mode → UpdateVariableCommand   |
| ALGO-FRM101-015 | Xóa btn (row)                            | DeleteVariableCommand               |
| ALGO-FRM101-016 | Refresh btn                              | POST /settings/form/variables/refresh |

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
| `frm101_button_luu` | Lưu | Primary button (form) |
| `frm101_button_huy` | Hủy | Secondary button (form) |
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

**Total: 38 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

## 14. Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **DATA-02**: [MAIN-DATA-02.md](../MAIN-DATA-02/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-005.md](./domain/usecase/UC-FRM-005.md) (as present), refer to canonical UC-FRM-101/102/103/104 in `domain/design.md` §6.2
