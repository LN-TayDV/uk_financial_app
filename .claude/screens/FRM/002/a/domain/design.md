# FRM-002 — Domain Design

**Screen:** Soạn thảo Công thức
**Bounded Context:** Formula Management (FRM) — Formula Editor sub-domain
**Parent screen:** 03-quan-ly-cong-thuc.md
**Damodaran Refs:** BC-3 (formula execution engine)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `BieuThuc` | Biểu thức | ValueObject | Expression string đang soạn. Supported: +, -, *, /, ^, (), functions (SUM, AVG, IF, MIN, MAX, ABS, SQRT) |
| `KiemTraLoi` | Kiểm tra lỗi | ValueObject | Real-time validation: parse errors, undefined variables, division by zero, circular reference |
| `BienSo` | Biến số | ValueObject | maBienSo + giaTri nhập thử. Dùng cho FRM-102 test execution |
| `KetQuaMau` | Kết quả mẫu | ValueObject | Computed result khi chạy test với BienSo inputs |
| `VisualEditor` | Trình soạn visual | ValueObject | Drag-drop function blocks, fraction display, subscript. FE rendering |
| `ParseTree` | Parse tree | ValueObject | AST representation của BieuThuc. Dùng cho validation và execution |
| `ErrorToken` | Token lỗi | ValueObject | Vị trí lỗi: line, column, mã lỗi, message |
| `ThuVien` | Thư viện | ValueObject | FRM-001 catalog dropdown. Insert công thức có sẵn vào editor |

---

## Use Cases

### UC-FRM-021: Soạn biểu thức
- **Actor:** QTV, CFO
- **Trigger:** Nhập vào editor, chọn từ ThuVien
- **Preconditions:** Form đã load; BienSo catalog từ FRM-101 đã load
- **Flow:**
  1. On keystroke: parse BieuThuc → build ParseTree
  2. Validate: bien so tồn tại, cú pháp đúng, no circular reference
  3. Display KiemTraLoi per token (red underline for errors)
  4. Nếu OK → enable "Kiểm tra"
- **Postconditions:** Real-time validation; error markers on text

### UC-FRM-022: Kiểm tra công thức
- **Actor:** QTV, CFO
- **Trigger:** Bấm "Kiểm tra"
- **Preconditions:** BieuThuc parsed OK (0 lỗi)
- **Flow:**
  1. Load BienSo values từ FRM-102 test environment (hoặc nhập tay)
  2. Execute BieuThuc với BienSo inputs
  3. Tính KetQuaMau
  4. Validate KetQuaMau range: có hợp lý không? (VD: ratio phải > 0)
  5. Hiển thị: ParseTree visualization + KetQuaMau
  6. Nếu execution error → KiemTraLoi với error
- **Postconditions:** Result displayed; visual tree shown

### UC-FRM-023: Save công thức
- **Actor:** QTV
- **Trigger:** Bấm "Lưu"
- **Preconditions:** BieuThuc parsed OK; KetQuaMau computed OK
- **Flow:**
  1. Validate: TenCongThuc unique; BieuThuc ≠ ""; ≥1 BienSo
  2. Save to FRM-001 catalog
  3. PhienBan++
  4. Trigger `FormulaCreated` hoặc `FormulaUpdated`
- **Postconditions:** Formula in catalog; navigate to FRM-001

### UC-FRM-024: Chạy test environment
- **Actor:** QTV, CFO
- **Trigger:** Bấm "Chạy test" (FRM-102 deep-link)
- **Preconditions:** Đã có test values trong FRM-102
- **Flow:**
  1. Load test inputs từ FRM-102 environment
  2. Execute BieuThuc
  3. Return KetQuaMau + test pass/fail
  4. Update FRM-102 results
- **Postconditions:** FRM-102 results updated

---

## Key Calculations / Business Rules

### Supported Operators

```
Arithmetic:  +  -  *  /  ^  %
Comparison:  =  <>  <  >  <=  >=
Logical:     AND  OR  NOT  IF(cond, true_val, false_val)
Math:        ABS(x)  SQRT(x)  POWER(x, y)  ROUND(x, d)
Aggregation: SUM(x, y, ...)  AVG(x, y, ...)  MIN(x, y, ...)  MAX(x, y, ...)
```

### Parse Tree Structure

```json
{
  "type": "BINARY_OP",
  "operator": "+",
  "left": {
    "type": "BINARY_OP",
    "operator": "*",
    "left": { "type": "NUMBER", "value": 0.717 },
    "right": { "type": "VARIABLE", "name": "X1" }
  },
  "right": {
    "type": "BINARY_OP",
    "operator": "*",
    "left": { "type": "NUMBER", "value": 0.847 },
    "right": { "type": "VARIABLE", "name": "X2" }
  }
}
```

### Validation Rules

```
V-FRM-01: BienSo must be in FRM-101 variable catalog
V-FRM-02: No division by zero (constant check or runtime guard)
V-FRM-03: No circular reference (dependency graph check)
V-FRM-04: BieuThuc must parse to valid AST (no syntax errors)
V-FRM-05: RESULT must be scalar number (not array/object)
V-FRM-06: IF must have exactly 3 arguments
```

### Execution Semantics

```
Runtime error (division by zero, invalid sqrt of negative):
  → Return error object: { error: "RUNTIME_ERROR", message: "..." }
  → FRM-102 marks test as FAIL
  → FRM-002 shows error inline
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `FormulaSyntaxValidated` | On keystroke parse | FRM-002 (editor) |
| `FormulaExecuted` | GET `/formula/execute` | FRM-002 (result), FRM-102 (test result) |
| `FormulaSaved` | POST/PUT `/formula/catalog` | FRM-001 (list), FRM-102 (test inputs) |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| POST | `/formula/validate` | `ValidateCommand` → `ValidateResult` |
| POST | `/formula/execute` | `ExecuteCommand` → `ExecuteResult` |
| GET | `/formula/variables` | `VariableCatalogDTO` |
| POST | `/formula/catalog` | `CreateFormulaCommand` → `FormulaDTO` |
| PUT | `/formula/catalog/{maCongThuc}` | `UpdateFormulaCommand` → `FormulaDTO` |

```typescript
interface ValidateCommand {
  bieuThuc: string
}

interface ValidateResult {
  valid: boolean
  parseTree?: ParseTreeNode
  errors: ErrorTokenDTO[]
  undefinedVariables: string[]
  circularRefDetected: boolean
}

interface ExecuteCommand {
  bieuThuc: string
  variables: { [maBienSo: string]: number }
}

interface ExecuteResult {
  success: boolean
  result: number | null
  error?: { code: string; message: string }
  parseTree?: ParseTreeNode
}

interface ErrorTokenDTO {
  line: number
  column: number
  code: string
  message: string
}
```
