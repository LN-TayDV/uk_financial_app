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

## 8. Validation Rules

| Rule                   | Message                          | Domain Rule   |
|-----------------------|----------------------------------|-------------|
| Variables must exist   | "Biến {X} không tồn tại"        | BR-FRM-001 |
| Syntax valid           | "Ngoặc không khớp"              | BR-FRM-002 |
| Name required          | "Tên công thức là bắt buộc"    | BR-FRM-003 |
| Group required         | "Nhóm là bắt buộc"             | BR-FRM-004 |
| LOCKED formula         | "Công thức đã đóng băng — không lưu" | BR-FRM-005 |

## 9. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

---

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Formula Management (Supporting — Domain Service) |
| §36A traceable | ✅ | §9: 10 screen items traceable |
| DTO definitions | ✅ | §7.1: CreateFormulaDTO |
| State machine | ✅ | Form states: initial → dirty → validating → saving → success/error |
| Error state | ✅ | §8: syntax errors, validation messages |
| DEFER note | ✅ | Portfolio: P2 — authoring full, versioning |

## 11. Liên kết

- Parent: [FRM-001a](./../001/a/SPEC.md)
- Test run: FRM-101 (Formula Evaluation)

## 13. I18N Keys

| Key | Label |
|---|---|
| FRM002_1 | Soạn thảo Công thức |
| FRM002_2 | Tên |
| FRM002_3 | Mã |
| FRM002_4 | Nhóm |
| FRM002_5 | Trạng thái |
| FRM002_6 | Biểu thức |
| FRM002_7 | Kiểm tra cú pháp |
| FRM002_8 | Biến dùng |
| FRM002_9 | Mô tả |
| FRM002_10 | Lưu nháp |
| FRM002_11 | Lưu & Kích hoạt |
| FRM002_12 | Chạy thử |
| FRM002_13 | Hủy |
| FRM002_14 | Biến không tồn tại |
| FRM002_15 | Ngoặc không khớp |
| FRM002_16 | Tên bắt buộc |
| FRM002_17 | Nhóm bắt buộc |
| FRM002_18 | Đã đóng băng |

## 14. Cần bổ sung? (review)

- Parent: [FRM-001a](./../001/a/SPEC.md)
- Test run: FRM-101 (Formula Evaluation)
