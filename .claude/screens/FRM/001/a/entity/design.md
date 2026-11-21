# FRM-001 — Entity Design

**Screen:** Thư viện Công thức
**Bounded Context:** N/A (Formula Library — Formula Catalog sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: Formula (Aggregate Root)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| maCongThuc | string | PK, required | VD: "FRM.ZSCORE.VN" | domain |
| tenCongThuc | string | required, unique | Tên hiển thị | domain |
| theLoai | TheLoai | required | RATIO / GROWTH / LEVERAGE / CASH_FLOW / CUSTOM | domain |
| bieuThuc | string | required | Expression VD: "0.717*X1+0.847*X2..." | domain |
| bienSo | string[] | required | Mã các biến số dùng trong biểu thức | domain |
| moTa | string | required | Mô tả tiếng Việt | domain |
| phienBan | string | auto, required | v1, v2, v3... | system |
| trangThai | FormulaStatus | required | ACTIVE / DEPRECATED / DRAFT | domain |
| damodaranRef | string | optional | Số tham chiếu Damodaran | domain |
| createdAt | datetime | auto | Thời điểm tạo | system |
| createdBy | string | auto | Người tạo | system |
| updatedAt | datetime | auto | Thời điểm cập nhật | system |

---

## Value Objects

### BieuThuc

| Field | Type | Description |
|---|---|---|
| expression | string | Chuỗi biểu thức gốc |
| parseTree | ParseTreeNode | AST representation |
| operatorCount | number | Số toán tử |
| variableCount | number | Số biến số |

### TheLoai

| Field | Type | Description |
|---|---|---|
| value | string | RATIO / GROWTH / LEVERAGE / CASH_FLOW / CUSTOM |
| label | string | Nhãn VN |

### MoTa

| Field | Type | Description |
|---|---|---|
| vn | string | Mô tả tiếng Việt |
| en | string | Mô tả tiếng Anh (optional) |

---

## Enums

### TheLoai

| Value | i18n | Description |
|---|---|---|
| RATIO | Tỷ lệ | Hệ số tài chính |
| GROWTH | Tăng trưởng | Chỉ tiêu tăng trưởng |
| LEVERAGE | Đòn bẩy | Tỷ lệ nợ/vốn |
| CASH_FLOW | Dòng tiền | OCF, FCF... |
| CUSTOM | Tùy chỉnh | Công thức tự định nghĩa |

### FormulaStatus

| Value | i18n | Description |
|---|---|---|
| ACTIVE | Hoạt động | Dùng được trên màn phân tích |
| DRAFT | Nháp | Đang soạn, chưa dùng |
| DEPRECATED | Đóng băng | Không còn khuyến nghị dùng |

---

## Relationships

```
Formula (aggregate root)
  ├── BieuThuc (value object)
  ├── TheLoai (enum)
  └── FormulaStatus (enum)
```

---

## DTOs

### Query DTOs

| DTO | Fields | Usage |
|---|---|---|
| `FormulaQuery` | group?, q?, status?, theLoai? | GET /formula/catalog |

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `FormulaDTO` | maCongThuc, tenCongThuc, theLoai, bieuThuc, bienSo[], moTa, phienBan, trangThai, damodaranRef?, createdAt, updatedAt | Formula |
| `FormulaCatalogDTO` | formulas[], theLoaiOptions[] | Formula[] |
| `DependencyGraphDTO` | formulaId, dependencies[] | formula dependency |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CreateFormulaCommand` | tenCongThuc, theLoai, bieuThuc, bienSo[], moTa | POST /formula/catalog |
| `UpdateFormulaCommand` | tenCongThuc?, theLoai?, bieuThuc?, bienSo[]?, moTa? | PUT /formula/catalog/{id} |
| `DeprecateCommand` | maCongThuc | PUT /formula/catalog/{id}/deprecate |

---

## Data Source

- **Formula catalog**: 510+ pre-built formulas, managed by QTV
- **Damodaran reference**: BC-3 formula IDs for Altman Z, WACC, ICR, DSCR, etc.
- **BC Reference:** BC-3 (all financial KPIs are formula-driven)
