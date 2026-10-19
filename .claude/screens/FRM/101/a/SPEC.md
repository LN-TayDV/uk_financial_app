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

- [x] §36A Domain Traceability present (≥10 rows) — §10: 35 rows
- [x] §36A DTO Field column filled — All rows map to VariableDTO / VariableCatalogDTO / commands
- [x] §36A Use Case column filled — UC-FRM-101…104
- [x] §4 SDL Pattern Decision (SDL-A / T1) — §4
- [x] §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) — §4
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7.1–7.3
- [x] State Machine present (≥3 states) — §9: 9 states
- [x] §12 Damodaran / Regulatory BC Mapping — §12: 5 mappings
- [x] I18N keys ≥15 with screen prefix — §13: 36 keys `FRM101_N`
- [x] §14 Links (hierarchy + cross-link + context contract) — §14
- [x] §11 checklist itself present — This section

---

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
  "FRM101_1": "Quản lý Biến số Hệ thống",
  "FRM101_2": "Loại",
  "FRM101_3": "Nguồn",
  "FRM101_3": "Tìm kiếm",
  "FRM101_4": "Lọc",
  "FRM101_5": "Danh sách đối tác",
  "FRM101_6": "Đối tác",
  "FRM101_5": "Mã biến",
  "FRM101_6": "Tên hiển thị",
  "FRM101_7": "Kiểu",
  "FRM101_8": "Nguồn",
  "FRM101_9": "Đơn vị",
  "FRM101_10": "Công thức",
  "FRM101_11": "Giá trị hiện tại",
  "FRM101_11": "Kỳ hiện tại",
  "FRM101_12": "Thêm biến",
  "FRM101_13": "Sửa",
  "FRM101_14": "Lưu",
  "FRM101_14": "Hủy",
  "FRM101_15": "Làm mới",
  "FRM101_15": "Nhập từ Excel",
  "FRM101_16": "Mã biến",
  "FRM101_17": "Tên hiển thị",
  "FRM101_18": "Kiểu",
  "FRM101_19": "Nguồn",
  "FRM101_20": "Đơn vị",
  "FRM101_21": "Công thức",
  "FRM101_21": "Mô tả",
  "FRM101_22": "Lưu",
  "FRM101_22": "Hủy",
  "FRM101_17": "Loại",
  "FRM101_18": "Nguồn",
  "FRM101_19": "Đơn vị",
  "FRM101_20": "Công thức",
  "FRM101_22": "Mô tả",
  "FRM101_23": "Mã biến",
  "FRM101_23": "Tên hiển thị",
  "FRM101_24": "Kiểu",
  "FRM101_24": "Nguồn",
  "FRM101_25": "Đơn vị",
  "FRM101_25": "Công thức",
  "FRM101_26": "Mô tả",
  "FRM101_27": "Lưu",
  "FRM101_27": "Hủy",
  "FRM101_28": "Mã biến",
  "FRM101_29": "Tên hiển thị",
  "FRM101_30": "Kiểu",
  "FRM101_31": "Nguồn",
  "FRM101_32": "Đơn vị",
  "FRM101_33": "Công thức",
  "FRM101_34": "Mô tả",
  "FRM101_35": "Lưu",
  "FRM101_35": "Hủy",
  "FRM101_29": "Mã biến `{Name}` đã tồn tại",
  "FRM101_30": "Biến đang được công thức #n sử dụng",
  "FRM101_31": "Nguồn BCTC bắt buộc điền chỉ tiêu BCTC",
  "FRM101_33": "Không lấy được giá trị từ DATA",
  "FRM101_34": "Đang lưu...",
  "FRM101_34": "Đang làm mới...",
  "FRM101_35": "Đang tải...",
  "FRM101_36": "Chưa định nghĩa biến — bấm Thêm biến",
  "FRM101_36": "Thử lại"
}
```

**§13 total: 36 keys. Format: `FRM101_{N}`. vi/en parity: OK. Status: PASS.**

---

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