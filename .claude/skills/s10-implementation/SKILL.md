---
name: s10-implementation
description: Implementation skill — code domain layer (entity/VO/enum/service/DTO) + UI layer (Vue component/store/controller/i18n). CHỈ chạy SAU s12-review-audit PASS. KHÔNG phát minh code khi domain chưa done.
---

# s10-implementation — Implementation SoT

## ANTI-FABRICATION RULES (STRICT)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. TUYỆT ĐỐI KHÔNG VIẾT CODE KHÔNG CÓ TRONG SPEC.**

```
1. MỌI DTO field phải có trong SPEC.md §7
2. MỌI service method phải có trong SPEC.md §6
3. MỌI Vue component phải match với SPEC.md §4 wireframe
4. MỌI i18n key phải có trong SPEC.md §13
5. KHÔNG BAO GIỜ: thêm field không có trong SPEC.md
6. KHÔNG BAO GIỜ: viết service method không có trong spec
7. KHÔNG BAO GIỜ: thêm component không có trong wireframe
8. KHÔNG BAO GIỜ: hardcode text thay vì i18n
9. KHI SPEC.md không có DTO → STOP, không tự tạo
10. KHI SPEC.md chưa PASS s12-review-audit → STOP
```

---

## 1. PURPOSE

Implement code cho màn hình đã PASS s12-review-audit.

---

## 2. PREREQUISITES (bắt buộc)

```
✅ SPEC.md có §7 DTO definitions
✅ SPEC.md có §9 State Machine
✅ SPEC.md đã PASS s12-review-audit (0 P0)
✅ domain/{CTX}/entity/design.md đã tồn tại
❌ KHÔNG code khi SPEC.md chưa PASS s12-review-audit
```

---

## 3. DOMAIN LAYER

### Entity/VO/Enum

```typescript
// domain/{CTX}/entity/{Entity}.ts
// Đọc: SPEC.md §7 + domain/{CTX}/entity/design.md
export interface {Entity} {
  readonly id: string;
  // ... fields từ SPEC.md §7 DTO
}
```

### Service

```typescript
// domain/{CTX}/service/{Service}.ts
// Đọc: SPEC.md §6 actions + §9 state machine
class {Service} {
  async {method}(req: {RequestDTO}): Promise<{ResponseDTO}> {
    // ... chỉ implement những method có trong spec
  }
}
```

---

## 4. UI LAYER

### Vue Component

```vue
<!-- view/{CTX}/{NNN}/{Screen}.vue -->
<!-- Đọc: SPEC.md §4 wireframe -->
<template>
  <!-- BẮT BUỘC: match wireframe -->
</template>

<script setup lang="ts">
// Đọc: SPEC.md §7 DTO
// Đọc: SPEC.md §9 State Machine
</script>
```

## Handoff Contract

**→ s11-i18n:** UC names, enum values, DTO field names, validation error messages.
**→ s12-review-audit:** input để chạy audit §36A/§36B/§36D trên code đã triển khai.

## Stop Condition

Mỗi màn đã triển khai khi:
- Mọi DTO field có trong SPEC.md §7
- Mọi service method có trong SPEC.md §6
- Mọi Vue component match với SPEC.md §4 wireframe
- Mọi i18n key có trong SPEC.md §13
- Không hardcode text (dùng i18n)
- SPEC.md đã PASS s12-review-audit (0 P0)
- **Mọi interaction §6 đã được THỰC THI và hành xử đúng như đặc tả** (xem §3bis)
- **Mọi state §9 đã điều được tới** (xem §3bis)

---

## 3bis. INTERACTION VERIFICATION — declared ≠ working

> Bổ sung 2026-11-05 (WP3). "Code khớp SPEC" chỉ chứng minh **tương thích hình thức**.
> Một nút gắn handler rỗng vẫn khớp SPEC. `FUNCTIONAL_PASS` đòi hành vi được **thực thi**.

Sau khi implement, **phải chạy** (không chỉ đọc code):

| Phải kiểm chứng | Bằng cách |
|---|---|
| Mọi action §6 | Trigger nó trong test hoặc thao tác thật; quan sát output có khớp §6 "Result" không |
| Mọi state §9 | Điều tới state đó (kích hoạt điều kiện) và xác nhận UI phản ánh đúng |
| Form | Validation sai → báo lỗi đúng chỗ; đúng → submit được |
| Filter / sort / pagination | Tập dữ liệu kết quả thay đổi đúng, không chỉ nhãn |
| Export | Xuất đúng phạm vi đang xem (kèm filter đang active) |
| Modal | Mở · đóng · xác nhận · hủy · Esc — tất cả đúng |
| Combobox | Danh sách dài · không có kết quả · nhập tự do (nếu `allowCustom`) |

**Phân loại hành vi khi backend chưa có** — bắt buộc ghi rõ, không được im lặng:

| Tình huống | Nhãn |
|---|---|
| Dữ liệu/hành vi mô phỏng trong prototype | `MOCK` |
| Chưa kiểm chứng được | `UNVERIFIED` |
| Thiếu định nghĩa nghiệp vụ | `DOMAIN_GAP` |

**Cấm** tuyên bố chức năng production đã hoàn thành khi hành vi thuộc một trong ba nhãn
trên. Điền vào cột "Behaviour verified" của
`SCREEN_MASTER/review/TEMPLATES/COMPONENT_INTERACTION_REVIEW_MATRIX.md`.

→ Handoff: `s12-review-audit` (Part 2 §2F) dùng ma trận này để đặt `FUNCTIONAL_PASS`.

→ STOP & báo cáo kết quả. KHÔNG tự mở rộng phạm vi screen khác.

## Tham chiếu

- `s12-review-audit` — audit trước khi triển khai (depends_on)
- `s11-i18n` — i18n bundle (depends_on)
- `s5-domain-design` — domain artifacts, DTO, use case (domain source)
- `s7-screen-design` — SPEC.md + HTML mock (tham chiếu thiết kế)
