# FRM-101 — Entity Design

**Screen:** Quản lý Biến số Hệ thống
**Bounded Context:** N/A (Formula Library — Variable Management sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: SystemVariable (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| maBienSo | string | PK, required | VD: "DT", "LNST", "X1" | domain |
| tenBienSo | string | required | Nhãn hiển thị | domain |
| loaiBienSo | LoaiBienSo | required | SYSTEM / CALCULATED / USER | domain |
| nguonDuLieu | NguonDuLieu | required | BCTC / NH / AR / AP / VAY / WACC_PARAMS | domain |
| donVi | DonVi | required | VND / lần / % / ngày | domain |
| congThucNguon | string | conditional | BieuThuc (khi loaiBienSo=CALCULATED) | domain |
| moTa | string | optional | Mô tả bổ sung | domain |
| readOnlyFields | string[] | computed | Trường chỉ đọc (theo loaiBienSo) | domain |
| createdAt | datetime | auto | Thời điểm tạo | system |
| createdBy | string | auto | Người tạo | system |
| updatedAt | datetime | auto | Thời điểm cập nhật | system |

**Invariant:**
- SYSTEM: cannot change maBienSo, loaiBienSo, nguonDuLieu
- CALCULATED: can change congThucNguon only
- USER: full edit allowed

---

## Value Objects

### GiaTriHienTai

| Field | Type | Description |
|---|---|---|
| value | number | Giá trị mới nhất từ DATA layer |
| ky | string | Kỳ của giá trị |
| asOf | datetime | Thời điểm refresh |

---

## Enums

### LoaiBienSo

| Value | i18n | Description |
|---|---|---|
| SYSTEM | Hệ thống | Từ nguồn dữ liệu (BCTC/NH/AR/AP) |
| CALCULATED | Tính toán | Từ biểu thức công thức |
| USER | Người dùng | Nhập tay |

### NguonDuLieu

| Value | i18n | Description |
|---|---|---|
| BCTC | BCTC | Báo cáo tài chính |
| NH | NH | Tiền mặt ngân hàng |
| AR | AR | Phải thu |
| AP | AP | Phải trả |
| VAY | VAY | Vay nợ |
| WACC_PARAMS | WACC | Tham số WACC |
| COVENANT | Covenants | Ràng buộc |
| MANUAL | Nhập tay | USER variable |

### DonVi

| Value | i18n | Description |
|---|---|---|
| VND | VND | Đồng Việt Nam |
| LAN | lần | Hệ số (lần) |
| PCT | % | Phần trăm |
| DAY | ngày | Số ngày |

---

## Relationships

```
SystemVariable (aggregate root)
  ├── GiaTriHienTai (value object)
  ├── LoaiBienSo (enum)
  ├── NguonDuLieu (enum)
  └── DonVi (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `VariableQuery` | loaiBienSo?, nguonDuLieu?, q? | GET /formula/variables |
| `RefreshQuery` | ky | GET /formula/variables/refresh |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `VariableDTO` | maBienSo, tenBienSo, loaiBienSo, nguonDuLieu, donVi, congThucNguon?, giaTriHienTai?, kyHienTai?, moTa?, readOnlyFields[] | SystemVariable |
| `VariableCatalogDTO` | variables[], loaiOptions[], nguonOptions[], donViOptions[] | SystemVariable[] |
| `RefreshResult` | variables[{maBienSo, giaTriHienTai, kyHienTai}], refreshedAt | computed |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CreateVariableCommand` | maBienSo, tenBienSo, loaiBienSo, nguonDuLieu, donVi, moTa? | POST /formula/variables |
| `UpdateVariableCommand` | tenBienSo?, donVi?, moTa?, congThucNguon? | PUT /formula/variables/{id} |

---

## Data Source

- **System variables**: pre-seeded from BCTC line codes (DT, LNST, EBIT, TS, VCSH...)
- **Calculated variables**: Z-Score sub-variables (X1-X5), ICR, Quick Ratio from intermediate formulas
- **User variables**: manually added custom KPIs
- **Value source**: computed from DATA layer on demand or cached per kyHienTai
- **BC Reference:** BC-3 (variable sourcing for all KPIs)
