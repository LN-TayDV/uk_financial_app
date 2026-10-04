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

```
┌─ Tên * | Mã (auto) | Nhóm * | Trạng thái ────────────────────────────────────────┐
├─ Trái: Thư viện biến ────┬─ Phải: Editor biểu thức ────────────────────────────┤
│ {DoanhThu} {LNST}…        │  ROE = (LNST / DoanhThu) × …  [Kiểm tra cú pháp]     │
├─ Mô tả nghiệp vụ (textarea) ────────────────────────────────────────────────────┤
└─ [Hủy] [Lưu nháp] [Lưu & Kích hoạt] [Chạy thử → SET-FORM-02] ───────────────────┘
```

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

### 7.2 Enums

**FormulaStatus:**

| Value     | Label VN   | Notes |
|-----------|-----------|-------|
| `DRAFT`  | Nháp      | Not active on FRM-001 |
| `ACTIVE` | Hoạt động | Available on FRM-001 |
| `LOCKED` | Đóng băng | Read-only after use |

## 8. Validation Rules

| Rule                   | Message                          | Domain Rule   |
|-----------------------|----------------------------------|-------------|
| Variables must exist   | "Biến {X} không tồn tại"        | BR-FRM-001 |
| Syntax valid           | "Ngoặc không khớp"              | BR-FRM-002 |
| Name required          | "Tên công thức là bắt buộc"    | BR-FRM-003 |
| Group required         | "Nhóm là bắt buộc"             | BR-FRM-004 |
| LOCKED formula         | "Công thức đã đóng băng — không lưu" | BR-FRM-005 |

## 9. §36A Domain Traceability

| Screen Item             | Domain Concept                  | DTO Field                     |
|-----------------------|--------------------------------|-------------------------------|
| Field: Tên           | Formula.name (VN)             | `CreateFormulaDTO.name`        |
| Field: Mã            | Formula.code (identifier)      | `CreateFormulaDTO.code`        |
| Field: Nhóm          | FormulaGroup FK                 | `CreateFormulaDTO.groupId`     |
| Field: Biểu thức     | Formula.expression             | `CreateFormulaDTO.expression`   |
| Field: Biến dùng    | Variable library reference       | Used in expression            |
| Field: Mô tả        | Formula.description            | `CreateFormulaDTO.description`  |
| Field: Trạng thái    | FormulaStatus enum              | `CreateFormulaDTO.status`      |
| Button: Kiểm tra    | UC-FRM-002 ValidateSyntax      | `ValidateSyntaxDTO`           |
| Button: Lưu nháp    | UC-FRM-003 SaveAsDraft          | `CreateFormulaDTO` (DRAFT)    |
| Button: Kích hoạt   | UC-FRM-004 ActivateFormula      | `CreateFormulaDTO` (ACTIVE)   |
| Button: Chạy thử    | UC-FRM-005 RunFormula          | → FRM-101                    |

**§36A total: 10 items**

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
