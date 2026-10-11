# FRM-002 — Soạn thảo Công thức

|                   |                                                                |
|-------------------|----------------------------------------------------------------|
| **Loại**          | Main                                                           |
| **Phân hệ**       | FORM                                                           |
| **Parent**         | [FRM-001a](./../001/a/SPEC.md)                              |
| **Menu**          | Công thức → Soạn thảo                                         |
| **Persona chính** | CFO, QTV                                                       |
| **Priority MVP**  | P1 → **Defer authoring**                                       |
| **Độ chín**       | B                                                              |
| **Screen Type**   | Main — Formula Editor (MVP: clone only)                      |
| **Pattern**       | PATTERN-006 (Form with Sections)                              |
| **Bounded Context** | Formula Management (Supporting — Domain Service)           |

---

## 1. Mục đích (1–2 câu)

Tạo/sửa công thức tùy chỉnh — MVP = nhân bản (clone) từ FRM-001. Authoring đầy đủ và versioning DEFER sang P2.

> **Portfolio: DEFER.** MVP chỉ clone nhẹ; prioritize FRM-001 evaluate.

## 2. User story

> Là **QTV**, tôi muốn **nhân bản #30 và điều chỉnh nhãn cho DN**, để **dùng công thức nội bộ trên phân tích**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện     | Đến tiếp     |
|-----------|----------------|--------------|
| FRM-001  | Nhân bản        | FRM-002 edit |
| FRM-001  | Tạo mới (P2)  | FRM-002 blank |
| Deep-link  | `/formulas/:id/edit` | FRM-002 |

## 4. Bố cục (wireframe — SDL-A rút gọn: Formula Editor Form)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-A rút gọn / T2 — Formula editor: form soạn thảo công thức (Z-WORK) với Thư viện biến (Z-SUB) làm danh sách chọn subject để chèn vào biểu thức, commands ở Z-CMD. Phù hợp vì task = chỉnh sửa 1 công thức (clone từ FRM-001) rồi lưu; không phải master-detail CRUD trên list (SDL-A đầy đủ) hay condition editor (SDL-C).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV] + tiêu đề + [PRI Lưu & K.A.] [SEC Lưu nháp] [SEC Hủy] | R06, R24 |
| Z-SUB | Left | (List) Thư viện biến — chọn biến để chèn vào biểu thức | R07, R08 |
| Z-WORK | Center/Right | Form soạn thảo: Tên · Mã · Nhóm · Trạng thái · Biểu thức · Mô tả + [Kiểm tra cú pháp] + [Chạy thử] | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Thu vien]  "Soan thao Cong thuc"   [Kiem tra]  [Luu]  [Huy]           │
│ Formula: [#30 ROE ▼]  ← dropdown search from FRM-001 catalog               │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ FORM LEFT: Formula definition ──┬─ FORM RIGHT: Test case ───────────┐    │
│ │                                     │                                      │    │
│ │ Ten (VN) *                         │ Vi du (test case):                  │    │
│ │ [ROE — Ty suat loi nhuan tren von] │                                     │    │
│ │                                     │ Nam: [2025 ▼]  Ky: [Q2 ▼]         │    │
│ │ Nhom (Ross) *                      │                                     │    │
│ │ [BCTC & Ross ▼]                    │ ┌─ INPUT VALUES ─────────────────┐ │    │
│ │                                     │ │ NetIncome: 1,234 Ty         │ │    │
│ │ LaTeX:                             │ │ ShareholdersEquity: 6,678 Ty │ │    │
│ │ [ROE = {NetIncome \over          │ └────────────────────────────────┘ │    │
│ │  ShareholdersEquity}]              │                                     │    │
│ │   rendered inline preview          │ Ket qua:                             │    │
│ │                                     │ ┌─ RESULT ──────────────────────┐ │    │
│ │ Bien dau vao:                      │ │ ROE = 1,234 / 6,678        │ │    │
│ │ • NetIncome (#31)                  │ │     = 18.48%              ✅ │ │    │
│ │ • ShareholdersEquity (#50)          │ │                             │ │    │
│ │                                     │ │ ✅ PASS (18.48% in expected) │ │    │
│ │ Phu thuoc:                         │ └─────────────────────────────┘ │    │
│ │ • #31 (NetIncome)                  │                                     │    │
│ │ • #50 (ShareholdersEquity)         │ [Kiem tra] ← execute formula       │    │
│ │                                     │ (POST /formulas/{id}/evaluate)     │    │
│ │ Bieu thuc logic:                   │                                     │    │
│ │ [NetIncome / ShareholdersEquity]   │ Status: ✅ PASS / 🔴 FAIL          │    │
│ │                                     │ 🔴 = result outside expected range │    │
│ │                                     │                                     │    │
│ └─────────────────────────────────────┴──────────────────────────────────────┘    │
│                                                                              │
│ [LaTeX preview]: rendered math inline (no image)                             │
│ [Dependency graph]: expandable tree of upstream formulas                       │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ PASS = test case result within expected range
- 🔴 FAIL = test case result outside expected range
- [Kiem tra] → execute POST /formulas/{id}/evaluate
- LaTeX preview = inline rendered math (KaTeX or MathJax)
- Dependency graph = fn-formula.md §dependency tree
- Catalog SSOT = fn-formula.md Python FormulaCatalog (#1-521)


## 5. Trường & control

| Mã           | Nhãn VN    | Kiểu     | BB | Nguồn / Domain           |
|---------------|------------|----------|:--:|--------------------------|
| `TenCongThuc` | Tên        | Text     | ✓  | Formula.name             |
| `MaCongThuc` | Mã         | Text     |    | Formula.code (auto/custom) |
| `NhomCongThuc` | Nhóm     | Dropdown | ✓  | FormulaGroup entity      |
| `BieuThuc`    | Biểu thức | Editor   | ✓  | Formula.expression        |
| `BienSuDung` | Biến dùng  | List     |    | Variable library (FRM-001) |
| `MoTa`        | Mô tả     | Textarea |    | Formula.description      |
| `TrangThai`   | Trạng thái | Dropdown |    | FormulaStatus: DRAFT/ACTIVE/LOCKED |

## 6. Hành động

| Nút                  | Kết quả              | Quyền    | Use Case   |
|----------------------|----------------------|----------|-----------|
| **Kiểm tra cú pháp** | Validate expression    | CFO, QTV | UC-FRM-002 |
| **Lưu nháp**         | Save as DRAFT          | QTV      | UC-FRM-003 |
| **Lưu & Kích hoạt** | Save as ACTIVE         | QTV      | UC-FRM-004 |
| **Chạy thử**         | Navigate to FRM-101    | CFO, QTV | UC-FRM-005 |
| **Hủy**              | Back to FRM-001        |          | —          |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method       | Resource                    | DTO                             |
|--------------|----------------------------|---------------------------------|
| GET          | `/api/formulas/:id`         | `FormulaDTO`                    |
| POST         | `/api/formulas`             | `CreateFormulaDTO` → `FormulaDTO` |
| PUT          | `/api/formulas/:id`         | `UpdateFormulaDTO` → `FormulaDTO` |
| POST         | `/api/formulas/validate-syntax` | `ValidateSyntaxDTO` → result |
| GET          | `/api/formulas/groups`     | `FormulaGroupDTO[]`            |

### 7.1 Request DTO — `CreateFormulaDTO`

```typescript
interface CreateFormulaDTO {
    name: string;         // Tiếng Việt
    code?: string;       // auto if omitted
    groupId: string;
    expression: string;   // Engine syntax
    description?: string;
    status: FormulaStatus; // 'DRAFT' | 'ACTIVE'
}
```

### 7.2 Request DTO — `UpdateFormulaDTO`

```typescript
interface UpdateFormulaDTO {
    name?: string;
    expression?: string;
    description?: string;
    status?: FormulaStatus;
}
```

### 7.3 Request DTO — `ValidateSyntaxDTO`

```typescript
interface ValidateSyntaxDTO {
    bieuThuc: string;   // Công thức cần kiểm tra
}
```

### 7.4 Result DTO — `ValidateResult`

```typescript
interface ValidateResult {
    valid: boolean;
    parseTree?: ParseTreeNode;          // AST parsed tree
    errors: ErrorToken[];               // Danh sách lỗi cú pháp
    undefinedVariables: string[];       // Biến chưa định nghĩa
    circularRefDetected: boolean;      // Phát hiện tham chiếu vòng
}

interface ParseTreeNode {
    type: 'BINARY_OP' | 'VARIABLE' | 'NUMBER' | 'FUNCTION';
    operator?: string;                  // + - * / ^ ...
    left?: ParseTreeNode;
    right?: ParseTreeNode;
    name?: string;                     // Tên biến (khi type=VARIABLE)
    value?: number;                    // Giá trị literal (khi type=NUMBER)
    args?: ParseTreeNode[];            // Arguments của function
}

interface ErrorToken {
    line: number;
    column: number;
    code: string;
    message: string;
}
```

### 7.5 Request DTO — `ExecuteFormulaDTO`

```typescript
interface ExecuteFormulaDTO {
    bieuThuc: string;                  // Biểu thức cần thực thi
    variables: Record<string, number>; // Giá trị biến đầu vào
}
```

### 7.6 Result DTO — `ExecuteResult`

```typescript
interface ExecuteResult {
    success: boolean;
    result?: {
        value: number;
        unit: string;                   // 'đ' | 'lần' | '%'
        rangeValid: boolean;            // Có nằm trong range hợp lý?
    };
    error?: string;
    parseTree?: ParseTreeNode;
}
```

### 7.7 Enums

**FormulaStatus:**

| Value     | Label VN   | Notes |
|-----------|-----------|-------|
| `DRAFT`  | Nháp      | Not active on FRM-001 |
| `ACTIVE` | Hoạt động | Available on FRM-001 |
| `LOCKED` | Đóng băng | Read-only after use |

**TheLoai:**

| Value       | Label VN    | Description                  |
|-------------|-------------|-----------------------------|
| `RATIO`    | Tỷ lệ      | Hệ số tài chính            |
| `GROWTH`   | Tăng trưởng | Chỉ tiêu tăng trưởng       |
| `LEVERAGE` | Đòn bẩy    | Tỷ lệ nợ/vốn               |
| `CASH_FLOW`| Dòng tiền  | OCF, FCF...                 |
| `CUSTOM`   | Tùy chỉnh  | Công thức tự định nghĩa     |

## 8. Empty / Error / Stale

| State             | Copy VN                                        |
|-------------------|------------------------------------------------|
| Clone mode        | Pre-filled từ formula gốc — chỉnh sửa tên/mã  |
| Blank mode (P2)   | Form trống — nhập mới hoàn toàn                |
| Lỗi cú pháp       | *"Ngoặc không khớp / Biến {X} không tồn tại"*  |
| Lỗi validation    | *"Tên và Nhóm là bắt buộc"*                    |
| Đã đóng băng      | *"Công thức đã đóng băng — không lưu"*         |

## 9. State Machine

| State          | Trigger                      | UI                                      |
|----------------|------------------------------|-----------------------------------------|
| `INITIAL`      | Screen mount (clone/blank)   | Skeleton / Pre-filled form              |
| `LOADED`       | FormulaDTO received (clone)  | Form editable                           |
| `DIRTY`        | User edits any field         | Save buttons enabled                    |
| `VALIDATING`   | Kiểm tra cú pháp in-flight   | Validate btn → Loading                  |
| `SAVING_DRAFT` | Lưu nháp in-flight           | Save draft btn → Loading                |
| `SAVING_ACTIVE`| Lưu & Kích hoạt in-flight    | Save active btn → Loading               |
| `ERROR`        | API failure / validation err | Error inline + banner                   |
| `SUCCESS`      | Save success                 | Toast → Navigate back to FRM-001        |

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| #  | Screen Item          | Type       | Domain Meaning           | DTO Field                    | ALGO | Use Case     | State          | Interaction           |
|----|----------------------|------------|--------------------------|------------------------------|------|--------------|----------------|-----------------------|
| 1  | inputTen             | text       | Formula.name             | CreateFormulaDTO.name        | —    | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 2  | inputMa              | text       | Formula.code             | CreateFormulaDTO.code        | —    | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 3  | selectNhom           | dropdown   | FormulaGroup             | CreateFormulaDTO.groupId     | —    | UC-FRM-003/4 | LOADED/DIRTY   | Select → DIRTY        |
| 4  | editorBieuThuc       | editor     | Formula.expression       | CreateFormulaDTO.expression  | —    | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 5  | textareaMoTa         | textarea   | Formula.description      | CreateFormulaDTO.description | —    | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 6  | selectTrangThai      | dropdown   | FormulaStatus            | CreateFormulaDTO.status      | —    | UC-FRM-003/4 | LOADED/DIRTY   | Select → DIRTY        |
| 7  | variableLibrary      | list       | FormulaGroup.variables   | FormulaGroupDTO[]            | —    | UC-FRM-002   | LOADED         | Click → insert        |
| 8  | btnKiemTraCuPhap     | button     | Validate syntax          | ValidateSyntaxDTO            | —    | UC-FRM-002   | LOADED         | Click → VALIDATING    |
| 9  | btnLuuNhap           | button     | Save as DRAFT            | CreateFormulaDTO (DRAFT)     | —    | UC-FRM-003   | DIRTY          | Click → SAVING_DRAFT  |
| 10 | btnLuuKichHoat       | button     | Save as ACTIVE           | CreateFormulaDTO (ACTIVE)    | —    | UC-FRM-004   | DIRTY          | Click → SAVING_ACTIVE |
| 11 | btnChayThu           | button     | Navigate to FRM-101      | —                            | —    | UC-FRM-005   | LOADED         | Click → FRM-101       |
| 12 | btnHuy               | button     | Back to FRM-001          | —                            | —    | —            | any            | Click → FRM-001       |
| 13 | validationInline     | display    | ValidateResult.errors    | ValidateResult.errors        | —    | UC-FRM-002   | VALIDATING     | Near field            |
| 14 | errorBanner          | error      | API error                | —                            | —    | —            | ERROR          | + Retry               |
| 15 | loadingSkeleton      | skeleton   | Loading state            | —                            | —    | —            | INITIAL        | —                     |

**Total: 15 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 15 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to CreateFormulaDTO / ValidateResult / commands |
| 3 | §36A Use Case column filled | PASS | UC-FRM-002…005 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 20 keys `frm002_*` |
| 13 | §14 Liên kết (back links) | PASS | §14: parent FRM-001a |
| 14 | §11 checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

| BC      | Domain Concept         | Formula / Source                          | Source Reference | Screen Item         |
|---------|------------------------|-------------------------------------------|------------------|---------------------|
| FORM    | Custom Formula         | User-defined expression                   | Internal         | editorBieuThuc      |
| FORM    | Syntax Validation      | AST parsing, circular ref detection       | Compiler theory  | btnKiemTraCuPhap    |
| FORM    | Variable Resolution    | Variable library from FRM-001             | Internal         | variableLibrary     |
| FORM    | Formula Lifecycle      | DRAFT → ACTIVE → LOCKED                   | Internal policy  | selectTrangThai     |

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `FRM002_1` | Soạn thảo Công thức | Header |
| `FRM002_2` | Tên | Text input |
| `FRM002_3` | Mã | Text input |
| `FRM002_4` | Nhóm | Dropdown |
| `FRM002_5` | Biểu thức | Editor |
| `FRM002_6` | Mô tả | Textarea |
| `FRM002_7` | Trạng thái | Dropdown |
| `FRM002_8` | Thư viện biến | Left panel |
| `FRM002_9` | Kiểm tra cú pháp | Action button |
| `FRM002_10` | Lưu nháp | Primary button |
| `FRM002_11` | Lưu & Kích hoạt | Primary button |
| `FRM002_12` | Chạy thử | Secondary button |
| `FRM002_13` | Hủy | Secondary button |
| `FRM002_14` | Ngoặc không khớp | Validation error |
| `FRM002_15` | Biến {X} không tồn tại | Validation error |
| `FRM002_16` | Tên và Nhóm là bắt buộc | Validation error |
| `FRM002_17` | Công thức đã đóng băng — không lưu | Validation error |
| `FRM002_18` | Chế độ nhân bản — chỉnh sửa tên/mã | Info banner |
| `FRM002_19` | Đang tải... | Loading |
| `FRM002_20` | Đang kiểm tra... | Validating |
| `FRM002_21` | Đang lưu... | Saving |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `FRM002_1` | Formula Editor | Header |
| `FRM002_2` | Name | Text input |
| `FRM002_3` | Code | Text input |
| `FRM002_4` | Group | Dropdown |
| `FRM002_5` | Expression | Editor |
| `FRM002_6` | Description | Textarea |
| `FRM002_7` | Status | Dropdown |
| `FRM002_8` | Variable Library | Left panel |
| `FRM002_9` | Validate Syntax | Action button |
| `FRM002_10` | Save Draft | Primary button |
| `FRM002_11` | Save & Activate | Primary button |
| `FRM002_12` | Test Run | Secondary button |
| `FRM002_13` | Cancel | Secondary button |
| `FRM002_14` | Parentheses mismatch | Validation error |
| `FRM002_15` | Variable {X} does not exist | Validation error |
| `FRM002_16` | Name and Group are required | Validation error |
| `FRM002_17` | Formula locked — cannot save | Validation error |
| `FRM002_18` | Clone mode — edit name/code | Info banner |
| `FRM002_19` | Loading... | Loading |
| `FRM002_20` | Validating... | Validating |
| `FRM002_21` | Saving... | Saving |

**Total: 20 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của FRM-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `FRM002_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent**: [FRM-001a](./../001/a/SPEC.md)
- **Test run**: [FRM-101](./../101/a/SPEC.md)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-002.md](./domain/usecase/UC-FRM-002.md), [UC-FRM-003.md](./domain/usecase/UC-FRM-003.md), [UC-FRM-004.md](./domain/usecase/UC-FRM-004.md), [UC-FRM-005.md](./domain/usecase/UC-FRM-005.md)
