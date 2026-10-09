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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A** (Master List + Detail) với zones Z-CMD / Z-SUB(Grid) / Z-WORK(Form).

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Quản lý Biến số Hệ thống"   [PRI Thêm biến]                     │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-SUB (Grid):                                                                  │
│ ┌─ Grid: Mã biến | Tên hiển thị | Kiểu | Nguồn | Chỉ tiêu BCTC | Mô tả | [Sửa]│ │
│ │ □ {DoanhThu}  | Doanh thu    | Số   | BCTC  | B02 dòng 01     | ...   | [ ]  │ │
│ │ □ {LNST}      | Lợi nhuận ST | Tiền | BCTC  | B02 dòng 20     | ...   | [ ]  │ │
│ │ □ {CA}        | Tài sản ngắn  | Số   | BCTC  | B01 dòng 05     | ...   | [ ]  │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│ Z-WORK (Form thêm/sửa - slide-in hoặc bottom panel):                           │
│ ┌─ Mã biến* [____]  Tên hiển thị* [________]  Kiểu* [▼____]  Nguồn* [▼____]   │ │
│ │ Chỉ tiêu BCTC [____________]  Mô tả [....................................]    │ │
│ └─ [Hủy] [Lưu] ────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Grid rows | ALGO-FRM101-001 | `VariableCatalogDTO.variables[]` |
| Mã biến input | ALGO-FRM101-002 | `CreateVariableCommand.maBienSo` |
| Tên hiển thị input | ALGO-FRM101-002 | `CreateVariableCommand.tenBienSo` |
| Kiểu dropdown | ALGO-FRM101-002 | `CreateVariableCommand.loaiBienSo` |
| Nguồn dropdown | ALGO-FRM101-002 | `CreateVariableCommand.nguonDuLieu` |
| Chỉ tiêu BCTC input | ALGO-FRM101-002 | `CreateVariableCommand.congThucNguon` |
| Mô tả input | ALGO-FRM101-002 | `CreateVariableCommand.moTa` |
| Thêm biến btn | ALGO-FRM101-002 | Create mode |
| Sửa btn (row) | ALGO-FRM101-002 | Edit mode → `UpdateVariableCommand` |
| Xóa btn (row) | ALGO-FRM101-003 | `DeleteVariableCommand` |
| Refresh btn | ALGO-FRM101-004 | `POST /settings/form/variables/refresh` |

*Wire §4 — SDL-A compliant.*

## 5. Trường & control

| Mã             | Nhãn VN       | Kiểu     | BB | Nguồn / Ghi chú     |
|----------------|---------------|----------|:--:|---------------------|
| `MaBien`       | Mã biến       | Text     | ✓  | `{DoanhThu}` unique |
| `TenBien`      | Tên hiển thị  | Text     | ✓  |                     |
| `KieuDuLieu`   | Kiểu          | Dropdown | ✓  | Số/Tiền/%/Ngày      |
| `NguonDuLieu`  | Nguồn         | Dropdown | ✓  | BCTC/Nhập tay/API   |
| `DuongDanBCTC` | Chỉ tiêu BCTC | Text     |    | B02 dòng 01         |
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

| #  | Screen Item          | Type       | Domain Source           | DTO Field                    | Use Case     | State          | Interaction           |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------------|-----------------------|
| 1  | variableGrid         | grid       | Variable[]              | VariableCatalogDTO.variables | UC-FRM-101/2 | LOADED         | Select row            |
| 2  | colMaBien            | grid-col   | Variable.maBienSo       | VariableDTO.maBienSo         | UC-FRM-101/2 | LOADED         | —                     |
| 3  | colTenBien           | grid-col   | Variable.tenBienSo      | VariableDTO.tenBienSo        | UC-FRM-101/2 | LOADED         | —                     |
| 4  | colKieu              | grid-col   | Variable.loaiBienSo     | VariableDTO.loaiBienSo       | UC-FRM-101/2 | LOADED         | Badge                 |
| 5  | colNguon             | grid-col   | Variable.nguonDuLieu    | VariableDTO.nguonDuLieu      | UC-FRM-101/2 | LOADED         | Badge                 |
| 6  | colChiTieu           | grid-col   | Variable.congThucNguon  | VariableDTO.congThucNguon    | UC-FRM-101/2 | LOADED         | —                     |
| 7  | colMoTa              | grid-col   | Variable.moTa           | VariableDTO.moTa             | UC-FRM-101/2 | LOADED         | Truncate + tooltip    |
| 8  | btnSua               | button     | Edit variable           | UpdateVariableCommand        | UC-FRM-102   | LOADED         | Click → EDIT_MODE     |
| 9  | btnXoa               | button     | Delete variable         | DeleteVariableCommand        | UC-FRM-103   | LOADED         | Click → confirm → DEL |
| 10 | btnThemBien          | button     | Create variable         | CreateVariableCommand        | UC-FRM-101   | LOADED         | Click → CREATE_MODE   |
| 11 | formMaBien           | text       | Variable.maBienSo       | CreateVariableCommand.maBienSo | UC-FRM-101 | CREATE_MODE    | Input → DIRTY         |
| 12 | formTenBien          | text       | Variable.tenBienSo      | CreateVariableCommand.tenBienSo | UC-FRM-101 | CREATE_MODE    | Input → DIRTY         |
| 13 | formLoaiBien         | dropdown   | Variable.loaiBienSo     | CreateVariableCommand.loaiBienSo | UC-FRM-101 | CREATE_MODE    | Select → DIRTY        |
| 14 | formNguonDuLieu      | dropdown   | Variable.nguonDuLieu    | CreateVariableCommand.nguonDuLieu | UC-FRM-101 | CREATE_MODE    | Select → DIRTY        |
| 15 | formChiTieuBCTC      | text       | Variable.congThucNguon  | CreateVariableCommand.congThucNguon | UC-FRM-101 | CREATE_MODE    | Input → DIRTY         |
| 16 | formMoTa             | text       | Variable.moTa           | CreateVariableCommand.moTa   | UC-FRM-101   | CREATE_MODE    | Input → DIRTY         |
| 17 | formDonVi            | dropdown   | Variable.donVi          | CreateVariableCommand.donVi  | UC-FRM-101   | CREATE_MODE    | Select → DIRTY        |
| 18 | btnLuu               | button     | Persist variable        | Create/UpdateVariableCommand | UC-FRM-101/2 | DIRTY          | Click → SAVING        |
| 19 | btnHuy               | button     | Discard form            | —                            | —            | CREATE/EDIT    | Click → LOADED        |
| 20 | btnLamMoi            | button     | Refresh from DATA       | RefreshQuery → RefreshResult | UC-FRM-104   | LOADED         | Click → REFRESHING    |
| 21 | loadingSkeleton      | skeleton   | Loading state           | —                            | —            | LOADING        | —                     |
| 22 | emptyStateMsg        | display    | No variables defined    | —                            | —            | LOADED         | —                     |
| 23 | errorBanner          | error      | API error               | —                            | —            | ERROR          | + Retry               |

**Total: 23 items. Target: >= 10. Status: PASS.**

## 11. §36B — ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                          |
|-----------------|------------------------------------------|-------------------------------------|
| ALGO-FRM101-001 | variableGrid                             | VariableCatalogDTO                  |
| ALGO-FRM101-002 | formMaBien, formTenBien... btnLuu        | CreateVariableCommand / UpdateVariableCommand → VariableDTO |
| ALGO-FRM101-003 | btnXoa                                   | DeleteVariableCommand               |
| ALGO-FRM101-004 | btnLamMoi                                | RefreshQuery → RefreshResult        |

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
| `frm101_screen_title` | Quản lý Biến số Hệ thống | Header |
| `frm101_col_ma_bien` | Mã biến | Grid column |
| `frm101_col_ten_bien` | Tên hiển thị | Grid column |
| `frm101_col_kieu` | Kiểu | Grid column |
| `frm101_col_nguon` | Nguồn | Grid column |
| `frm101_col_chi_tieu` | Chỉ tiêu BCTC | Grid column |
| `frm101_col_mo_ta` | Mô tả | Grid column |
| `frm101_col_sua` | Sửa | Grid action |
| `frm101_btn_them_bien` | Thêm biến | Primary button |
| `frm101_btn_sua` | Sửa | Action button |
| `frm101_btn_xoa` | Xóa | Destructive button |
| `frm101_btn_luu` | Lưu | Primary button (form) |
| `frm101_btn_huy` | Hủy | Secondary button (form) |
| `frm101_btn_lam_moi` | Làm mới | Action button |
| `frm101_field_ma_bien` | Mã biến | Form input |
| `frm101_field_ten_bien` | Tên hiển thị | Form input |
| `frm101_field_kieu` | Kiểu | Form dropdown |
| `frm101_field_nguon` | Nguồn | Form dropdown |
| `frm101_field_chi_tieu` | Chỉ tiêu BCTC | Form input |
| `frm101_field_mo_ta` | Mô tả | Form input |
| `frm101_field_don_vi` | Đơn vị | Form dropdown |
| `frm101_error_duplicate` | Mã biến `{Name}` đã tồn tại | Validation error |
| `frm101_error_in_use` | Biến đang được công thức #n sử dụng | Validation error |
| `frm101_error_missing_chi_tieu` | Nguồn BCTC bắt buộc điền chỉ tiêu BCTC | Validation error |
| `frm101_empty_no_vars` | Chưa định nghĩa biến — bấm Thêm biến | Empty state |
| `frm101_error_refresh` | Không lấy được giá trị từ DATA | Error |
| `frm101_loading` | Đang tải... | Loading |
| `frm101_saving` | Đang lưu... | Saving |
| `frm101_refreshing` | Đang làm mới... | Refreshing |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `frm101_screen_title` | System Variable Management | Header |
| `frm101_col_ma_bien` | Variable Code | Grid column |
| `frm101_col_ten_bien` | Display Name | Grid column |
| `frm101_col_kieu` | Type | Grid column |
| `frm101_col_nguon` | Source | Grid column |
| `frm101_col_chi_tieu` | BCTC Line | Grid column |
| `frm101_col_mo_ta` | Description | Grid column |
| `frm101_col_sua` | Edit | Grid action |
| `frm101_btn_them_bien` | Add Variable | Primary button |
| `frm101_btn_sua` | Edit | Action button |
| `frm101_btn_xoa` | Delete | Destructive button |
| `frm101_btn_luu` | Save | Primary button (form) |
| `frm101_btn_huy` | Cancel | Secondary button (form) |
| `frm101_btn_lam_moi` | Refresh | Action button |
| `frm101_field_ma_bien` | Variable Code | Form input |
| `frm101_field_ten_bien` | Display Name | Form input |
| `frm101_field_kieu` | Type | Form dropdown |
| `frm101_field_nguon` | Source | Form dropdown |
| `frm101_field_chi_tieu` | BCTC Line | Form input |
| `frm101_field_mo_ta` | Description | Form input |
| `frm101_field_don_vi` | Unit | Form dropdown |
| `frm101_error_duplicate` | Variable code `{Name}` already exists | Validation error |
| `frm101_error_in_use` | Variable used by formula #n | Validation error |
| `frm101_error_missing_chi_tieu` | BCTC source requires BCTC line | Validation error |
| `frm101_empty_no_vars` | No variables defined — click Add Variable | Empty state |
| `frm101_error_refresh` | Failed to fetch values from DATA | Error |
| `frm101_loading` | Loading... | Loading |
| `frm101_saving` | Saving... | Saving |
| `frm101_refreshing` | Refreshing... | Refreshing |

**Total: 29 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

## 14. Liên kết

- **Parent**: [06-phan-he-cong-thuc.md](../../06-phan-he-cong-thuc.md)
- **DATA-02**: [MAIN-DATA-02.md](../MAIN-DATA-02/)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-101.md](./domain/usecase/UC-FRM-101.md), [UC-FRM-102.md](./domain/usecase/UC-FRM-102.md), [UC-FRM-103.md](./domain/usecase/UC-FRM-103.md), [UC-FRM-104.md](./domain/usecase/UC-FRM-104.md)
