# FRM-101 — Domain Design

**Screen:** Quản lý Biến số Hệ thống
**Bounded Context:** Formula Management (FRM) — Variable Management sub-domain
**Parent screen:** 03-quan-ly-cong-thuc.md
**Damodaran Refs:** BC-3 (variable sourcing for all KPIs)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `MaBienSo` | Mã biến số | ValueObject | Identifier: "DT", "LNST", "EBIT", "TIEN", "NO_PHAI_TRA", "X1", "X2"... Dùng trong BieuThuc (FRM-002) |
| `TenBienSo` | Tên biến số | ValueObject | Display name: "Doanh thu thuần", "Lợi nhuận sau thuế". Dùng cho FE label |
| `LoaiBienSo` | Loại biến số | ValueObject | `SYSTEM` (từ BCTC/NH/AR/AP), `CALCULATED` (từ công thức khác), `USER` (nhập tay) |
| `NguonDuLieu` | Nguồn dữ liệu | ValueObject | Source: `BCTC`, `NH`, `AR`, `AP`, `VAY`, `WACC_PARAMS`, `COVENANT`. Xác định data flow |
| `DonVi` | Đơn vị | ValueObject | `VND`, `lần`, `%`, `ngày`. Dùng cho display format và unit conversion |
| `CongThucNguon` | Công thức nguồn | ValueObject | Nếu LoaiBienSo=CALCULATED: chuỗi BieuThuc. VD: `X1 = (TIEN_NO_NGAN_HAN) / (NO_NGAN_HAN)` |
| `GiaTriHienTai` | Giá trị hiện tại | ValueObject | Latest value từ DATA layer. Read-only display. Refresh on demand |
| `KyHienTai` | Kỳ hiện tại | ValueObject | Kỳ đang active cho GiaTriHienTai. Nạp từ SET-SYS-05 |

---

## Use Cases

### UC-FRM-111: Xem danh mục biến số
- **Actor:** QTV, CFO
- **Trigger:** Mở màn, đổi filter
- **Preconditions:** System initialized
- **Flow:**
  1. Load variable catalog từ `/formula/variables`
  2. Filter theo LoaiBienSo, NguonDuLieu, search text
  3. Hiển thị table: MaBienSo, TenBienSo, LoaiBienSo, NguonDuLieu, DonVi, GiaTriHienTai
  4. Click row → edit form (nếu USER)
- **Postconditions:** Variable catalog displayed; filter works

### UC-FRM-112: Thêm biến số USER
- **Actor:** QTV
- **Trigger:** Bấm "Thêm biến số"
- **Preconditions:** User có quyền QTV
- **Flow:**
  1. Validate: MaBienSo unique; TenBienSo ≠ ""; DonVi ∈ {VND, lần, %, ngày}
  2. LoaiBienSo = USER; NguonDuLieu = MANUAL
  3. Lưu vào `/formula/variables`
  4. Trigger `VariableCreated`
- **Postconditions:** Variable in catalog; available in FRM-002

### UC-FRM-113: Cấu hình biến số CALCULATED
- **Actor:** QTV
- **Trigger:** Edit SYSTEM hoặc CALCULATED variable
- **Preconditions:** User có quyền QTV; chỉ cho phép sửa MoTa và DonVi của SYSTEM
- **Flow:**
  1. Validate: không cho sửa MaBienSo của SYSTEM/CALCULATED
  2. Nếu LoaiBienSo = CALCULATED: sửa CongThucNguon
  3. Validate CongThucNguon (parse, no circular ref)
  4. Lưu
- **Postconditions:** Variable updated; FRM-002 catalog refreshes

### UC-FRM-114: Refresh giá trị
- **Actor:** CFO, KTT
- **Trigger:** Bấm "Làm mới"
- **Preconditions:** Data layer có values
- **Flow:**
  1. Gọi GET `/formula/variables/refresh` với KyHienTai
  2. Backend fetch latest values từ DATA layer per NguonDuLieu
  3. Update GiaTriHienTai cho mỗi variable
  4. Return updated values
- **Postconditions:** GiaTriHienTai updated; FRM-102 test values refresh

---

## Key Calculations / Business Rules

### System Variables (pre-built)

| MaBienSo | TenBienSo | LoaiBienSo | NguonDuLieu | DonVi | CongThucNguon |
|---|---|---|---|---|---|
| DT | Doanh thu thuần | SYSTEM | BCTC | VND | — |
| LNST | Lợi nhuận sau thuế | SYSTEM | BCTC | VND | — |
| EBIT | Lợi nhuận trước thuế và lãi vay | SYSTEM | BCTC | VND | — |
| TS | Tổng tài sản | SYSTEM | BCTC | VND | — |
| VCSH | Vốn chủ sở hữu | SYSTEM | BCTC | VND | — |
| NO_PHAI_TRA | Tổng nợ phải trả | SYSTEM | BCTC | VND | — |
| TIEN | Tiền và tương đương tiền | SYSTEM | NH | VND | — |
| TIEN_NO_NGAN_HAN | Tiền + Đầu tư ngắn hạn | CALCULATED | BCTC | VND | TIEN + DAUTU_NGAN_HAN |
| NO_NGAN_HAN | Nợ ngắn hạn | SYSTEM | BCTC | VND | — |
| X1 | Working Capital / Total Assets | CALCULATED | BCTC | lần | (TS_NHANH - NO_NGAN_HAN) / TS |
| X2 | Retained Earnings / Total Assets | CALCULATED | BCTC | lần | LN_GIU_LAI / TS |
| X3 | EBIT / Total Assets | CALCULATED | BCTC | lần | EBIT / TS |
| X4 | Equity / Total Liabilities | CALCULATED | BCTC | lần | VCSH / NO_PHAI_TRA |
| X5 | Sales / Total Assets | CALCULATED | BCTC | lần | DT / TS |
| LAI_VAY | Chi phí lãi vay | SYSTEM | BCTC | VND | — |
| WACC | Chi phí vốn bình quân | SYSTEM | WACC_PARAMS | % | — |
| ICR | Interest Coverage Ratio | CALCULATED | BCTC | lần | EBIT / LAI_VAY |

### Variable Dependency Graph

```
FRM-101 must prevent circular dependency:
  → BUILD dependency graph from CongThucNguon
  → CYCLE detection before save
  → Error: V-FRM-03: "Circular reference detected: A → B → C → A"
```

### Read-Only Rules

```
SYSTEM variables:
  → Can NOT change MaBienSo, LoaiBienSo, NguonDuLieu
  → Can ONLY change TenBienSo, DonVi, MoTa

CALCULATED variables:
  → Can change CongThucNguon (if USER has QTV role)
  → Can NOT change LoaiBienSo, NguonDuLieu

USER variables:
  → Full edit: MaBienSo, TenBienSo, DonVi, GiaTriHienTai
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `VariableCreated` | POST `/formula/variables` | FRM-001, FRM-002 |
| `VariableUpdated` | PUT `/formula/variables/{id}` | FRM-001, FRM-002, FRM-102 |
| `VariableValueRefreshed` | GET `/formula/variables/refresh` | FRM-102 (test values) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/formula/variables` | `VariableQuery` → `VariableCatalogDTO` |
| GET | `/formula/variables/{maBienSo}` | `VariableDTO` |
| POST | `/formula/variables` | `CreateVariableCommand` → `VariableDTO` |
| PUT | `/formula/variables/{maBienSo}` | `UpdateVariableCommand` → `VariableDTO` |
| GET | `/formula/variables/refresh` | `RefreshQuery` → `RefreshResult` |

```typescript
interface VariableCatalogDTO {
  variables: VariableDTO[]
  loaiOptions: string[]
  nguonOptions: string[]
  donViOptions: string[]
}

interface VariableDTO {
  maBienSo: string
  tenBienSo: string
  loaiBienSo: 'SYSTEM' | 'CALCULATED' | 'USER'
  nguonDuLieu: string
  donVi: 'VND' | 'lần' | '%' | 'ngày'
  congThucNguon?: string
  giaTriHienTai?: number
  kyHienTai?: string
  moTa?: string
  readOnlyFields: string[]
}

interface RefreshResult {
  variables: { maBienSo: string; giaTriHienTai: number; kyHienTai: string }[]
  refreshedAt: string
}
```
