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

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn** (Form with Sections) với zones Z-CMD / Z-WORK(split).

```
┌─ Z-CMD ────────────────────────────────────────────────────────────────────────┐
│ [NAV ← Back]  "Soạn thảo Công thức"   [SEC Hủy] [PRI Lưu nháp] [PRI Lưu & K.A.] │
├─────────────────────────────────────────────────────────────────────────────────┤
│ Z-WORK (split):                                                                │
│ ┌─ LEFT: Thư viện biến ──────────────────┬─ RIGHT: Editor biểu thức ──────────┐ │
│ │ {DoanhThu} {LNST} {VCS} {Nợ}…          │  ROE = (LNST / DoanhThu) × 100    │ │
│ │ [Chèn biến]                             │  [Kiểm tra cú pháp]                 │ │
│ └────────────────────────────────────────┴──────────────────────────────────────┘ │
│ ├─ Mô tả nghiệp vụ (textarea) ─────────────────────────────────────────────────┤ │
│ └─ [Chạy thử → FRM-101] ────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Tên input | ALGO-FRM002-001 | `CreateFormulaDTO.name` |
| Mã input | ALGO-FRM002-001 | `CreateFormulaDTO.code` |
| Nhóm dropdown | ALGO-FRM002-001 | `CreateFormulaDTO.groupId` |
| Biểu thức editor | ALGO-FRM002-001 | `CreateFormulaDTO.expression` |
| Mô tả textarea | ALGO-FRM002-001 | `CreateFormulaDTO.description` |
| Trạng thái dropdown | ALGO-FRM002-001 | `CreateFormulaDTO.status` |
| Kiểm tra cú pháp btn | ALGO-FRM002-002 | `ValidateSyntaxDTO → ValidateResult` |
| Lưu nháp btn | ALGO-FRM002-003 | `CreateFormulaDTO (status=DRAFT)` |
| Lưu & Kích hoạt btn | ALGO-FRM002-003 | `CreateFormulaDTO (status=ACTIVE)` |
| Chạy thử btn | ALGO-FRM002-004 | Navigate → FRM-101 |
| Biến library (left) | ALGO-FRM002-001 | `FormulaGroupDTO[]` (from FRM-001) |

*Wire §4 — SDL-A rút gọn compliant.*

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

> Xem `domain/design.md` §7 Domain State (canonical state machine).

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

| #  | Screen Item          | Type       | Domain Source           | DTO Field                    | Use Case     | State          | Interaction           |
|----|----------------------|------------|-------------------------|------------------------------|--------------|----------------|-----------------------|
| 1  | inputTen             | text       | Formula.name            | CreateFormulaDTO.name        | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 2  | inputMa              | text       | Formula.code            | CreateFormulaDTO.code        | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 3  | selectNhom           | dropdown   | FormulaGroup            | CreateFormulaDTO.groupId     | UC-FRM-003/4 | LOADED/DIRTY   | Select → DIRTY        |
| 4  | editorBieuThuc       | editor     | Formula.expression      | CreateFormulaDTO.expression  | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 5  | textareaMoTa         | textarea   | Formula.description     | CreateFormulaDTO.description | UC-FRM-003/4 | LOADED/DIRTY   | Input → DIRTY         |
| 6  | selectTrangThai      | dropdown   | FormulaStatus           | CreateFormulaDTO.status      | UC-FRM-003/4 | LOADED/DIRTY   | Select → DIRTY        |
| 7  | variableLibrary      | list       | FormulaGroup.variables  | FormulaGroupDTO[]            | UC-FRM-002   | LOADED         | Click → insert        |
| 8  | btnKiemTraCuPhap     | button     | Validate syntax         | ValidateSyntaxDTO            | UC-FRM-002   | LOADED         | Click → VALIDATING    |
| 9  | btnLuuNhap           | button     | Save as DRAFT           | CreateFormulaDTO (DRAFT)     | UC-FRM-003   | DIRTY          | Click → SAVING_DRAFT  |
| 10 | btnLuuKichHoat       | button     | Save as ACTIVE          | CreateFormulaDTO (ACTIVE)    | UC-FRM-004   | DIRTY          | Click → SAVING_ACTIVE |
| 11 | btnChayThu           | button     | Navigate to FRM-101     | —                            | UC-FRM-005   | LOADED         | Click → FRM-101       |
| 12 | btnHuy               | button     | Back to FRM-001         | —                            | —            | any            | Click → FRM-001       |
| 13 | validationInline     | display    | ValidateResult.errors   | ValidateResult.errors        | UC-FRM-002   | VALIDATING     | Near field            |
| 14 | errorBanner          | error      | API error               | —                            | —            | ERROR          | + Retry               |
| 15 | loadingSkeleton      | skeleton   | Loading state           | —                            | —            | INITIAL        | —                     |

**Total: 15 items. Target: >= 10. Status: PASS.**

## 11. §36B — ALGO Outputs

| ALGO            | Screen Item                              | DTO Output                          |
|-----------------|------------------------------------------|-------------------------------------|
| ALGO-FRM002-001 | inputTen, inputMa, selectNhom...         | CreateFormulaDTO / UpdateFormulaDTO |
| ALGO-FRM002-002 | btnKiemTraCuPhap                         | ValidateSyntaxDTO → ValidateResult  |
| ALGO-FRM002-003 | btnLuuNhap, btnLuuKichHoat               | CreateFormulaDTO → FormulaDTO       |
| ALGO-FRM002-004 | btnChayThu                               | Navigate → FRM-101                  |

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
| `frm002_screen_title` | Soạn thảo Công thức | Header |
| `frm002_field_ten` | Tên | Text input |
| `frm002_field_ma` | Mã | Text input |
| `frm002_field_nhom` | Nhóm | Dropdown |
| `frm002_field_bieu_thuc` | Biểu thức | Editor |
| `frm002_field_mo_ta` | Mô tả | Textarea |
| `frm002_field_trang_thai` | Trạng thái | Dropdown |
| `frm002_var_library` | Thư viện biến | Left panel |
| `frm002_btn_kiem_tra` | Kiểm tra cú pháp | Action button |
| `frm002_btn_luu_nhap` | Lưu nháp | Primary button |
| `frm002_btn_luu_kich_hoat` | Lưu & Kích hoạt | Primary button |
| `frm002_btn_chay_thu` | Chạy thử | Secondary button |
| `frm002_btn_huy` | Hủy | Secondary button |
| `frm002_error_syntax` | Ngoặc không khớp | Validation error |
| `frm002_error_var_missing` | Biến {X} không tồn tại | Validation error |
| `frm002_error_required` | Tên và Nhóm là bắt buộc | Validation error |
| `frm002_error_locked` | Công thức đã đóng băng — không lưu | Validation error |
| `frm002_clone_mode` | Chế độ nhân bản — chỉnh sửa tên/mã | Info banner |
| `frm002_loading` | Đang tải... | Loading |
| `frm002_validating` | Đang kiểm tra... | Validating |
| `frm002_saving` | Đang lưu... | Saving |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `frm002_screen_title` | Formula Editor | Header |
| `frm002_field_ten` | Name | Text input |
| `frm002_field_ma` | Code | Text input |
| `frm002_field_nhom` | Group | Dropdown |
| `frm002_field_bieu_thuc` | Expression | Editor |
| `frm002_field_mo_ta` | Description | Textarea |
| `frm002_field_trang_thai` | Status | Dropdown |
| `frm002_var_library` | Variable Library | Left panel |
| `frm002_btn_kiem_tra` | Validate Syntax | Action button |
| `frm002_btn_luu_nhap` | Save Draft | Primary button |
| `frm002_btn_luu_kich_hoat` | Save & Activate | Primary button |
| `frm002_btn_chay_thu` | Test Run | Secondary button |
| `frm002_btn_huy` | Cancel | Secondary button |
| `frm002_error_syntax` | Parentheses mismatch | Validation error |
| `frm002_error_var_missing` | Variable {X} does not exist | Validation error |
| `frm002_error_required` | Name and Group are required | Validation error |
| `frm002_error_locked` | Formula locked — cannot save | Validation error |
| `frm002_clone_mode` | Clone mode — edit name/code | Info banner |
| `frm002_loading` | Loading... | Loading |
| `frm002_validating` | Validating... | Validating |
| `frm002_saving` | Saving... | Saving |

**Total: 20 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

## 14. Liên kết

- **Parent**: [FRM-001a](./../001/a/SPEC.md)
- **Test run**: [FRM-101](./../101/a/SPEC.md)
- **Entity design**: [entity/design.md](./entity/design.md)
- **Domain design**: [domain/design.md](./domain/design.md)
- **Use cases**: [domain/usecase/UC-FRM-002.md](./domain/usecase/UC-FRM-002.md), [UC-FRM-003.md](./domain/usecase/UC-FRM-003.md), [UC-FRM-004.md](./domain/usecase/UC-FRM-004.md), [UC-FRM-005.md](./domain/usecase/UC-FRM-005.md)
