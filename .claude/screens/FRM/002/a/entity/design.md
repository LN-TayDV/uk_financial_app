# FRM-002 — Entity Design

**Screen:** Soạn thảo Công thức
**Bounded Context:** N/A (Formula Library — Formula Editor sub-domain)
**Spec:** `../SPEC.md` §5 · Domain: `../domain/design.md`

---

## Entity: Formula (Aggregate Root)

Reused from FRM-001 — same aggregate root, different entry point (edit vs. browse).

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| maCongThuc | string | PK, required | VD: "FRM.ZSCORE.VN" | FRM-001 |
| tenCongThuc | string | required, unique | Tên tiếng Việt | user |
| theLoai | TheLoai | required | RATIO / GROWTH / LEVERAGE / CASH_FLOW / CUSTOM | user |
| bieuThuc | string | required | Expression | user |
| bienSo | string[] | required | Variables used in expression | parsed from bieuThuc |
| moTa | string | required | Mô tả tiếng Việt | user |
| phienBan | string | auto | v1, v2, v3... | system |
| trangThai | FormulaStatus | required | DRAFT / ACTIVE / LOCKED | user / system |

---

## Value Objects

### BieuThuc (Editor State)

| Field | Type | Description |
|---|---|---|
| expression | string | Chuỗi biểu thức đang soạn |
| parseTree | ParseTreeNode | AST parsed tree |
| errors | ErrorToken[] | Danh sách lỗi syntax |
| undefinedVariables | string[] | Biến chưa định nghĩa |

### ParseTreeNode

| Field | Type | Description |
|---|---|---|
| type | string | BINARY_OP / VARIABLE / NUMBER / FUNCTION |
| operator | string | + - * / ^ ... |
| left | ParseTreeNode | Left operand |
| right | ParseTreeNode | Right operand |
| name | string | Variable name (khi type=VARIABLE) |
| value | number | Literal value (khi type=NUMBER) |
| args | ParseTreeNode[] | Function arguments |

### ErrorToken

| Field | Type | Description |
|---|---|---|
| line | number | Dòng lỗi |
| column | number | Cột lỗi |
| code | string | Mã lỗi |
| message | string | Thông báo lỗi |

### KetQuaMau

| Field | Type | Description |
|---|---|---|
| value | number | Kết quả tính |
| unit | string | đ / lần / % |
| rangeValid | boolean | Có nằm trong range hợp lý? |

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
| DRAFT | Nháp | Chưa kích hoạt |
| ACTIVE | Hoạt động | Có thể dùng trên màn |
| LOCKED | Đóng băng | Read-only sau khi dùng trong production |

---

## Relationships

```
Formula (aggregate root — same as FRM-001)
  ├── BieuThuc (value object — editor state)
  ├── ParseTreeNode (value object — AST)
  ├── ErrorToken[] (value objects — per error)
  ├── KetQuaMau (value object)
  ├── TheLoai (enum)
  └── FormulaStatus (enum)
```

---

## DTOs

### Result DTOs

| DTO | Fields | Source |
|---|---|---|
| `FormulaDTO` | maCongThuc, tenCongThuc, theLoai, bieuThuc, bienSo[], moTa, phienBan, trangThai | Formula |
| `ValidateResult` | valid, parseTree?, errors[], undefinedVariables[], circularRefDetected | syntax validation |
| `ExecuteResult` | success, result, error?, parseTree? | formula execution |

### Command DTOs

| DTO | Fields | Usage |
|---|---|---|
| `CreateFormulaDTO` | name, code?, groupId, expression, description?, status | POST /api/formulas |
| `UpdateFormulaDTO` | name?, expression?, description?, status? | PUT /api/formulas/{id} |
| `ValidateSyntaxDTO` | bieuThuc | POST /api/formulas/validate-syntax |
| `ExecuteFormulaDTO` | bieuThuc, variables{} | POST /formula/execute |

---

## Data Source

- **Variable catalog**: from FRM-101 (System Variables)
- **Formula editor**: browser-based expression editor with syntax highlighting
- **Parse/execute engine**: backend formula engine (cf. fn-formula.md)
- **BC Reference:** BC-3 (formula execution engine)
