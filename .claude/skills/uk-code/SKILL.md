---
name: uk-code
description: >-
  Implementation skill — code domain layer (entity/VO/enum/service/DTO)
  + UI layer (Vue component/store/controller/i18n). CHỈ chạy SAU uk-review PASS.
  KHÔNG phát minh code khi domain chưa done. Lệnh: /step-5 — chạy cho toàn bộ 68 màn hình.
version: 1.0
domain: SHARED
status: ACTIVE
inputs: [PASS audit report, approved SPEC.md, domain artifacts, approved HTML mock]
outputs: [Vue components, Pinia stores, controllers, i18n bundles, domain code (entity/VO/enum/service/DTO)]
depends_on: [uk-review, uk-code-vue-domain, uk-code-vue-screen, uk-code-i18n]
---

# uk-code — Implementation SoT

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
10. KHI SPEC.md chưa PASS uk-review → STOP
```

---

## 1. PURPOSE

Implement code cho màn hình đã PASS uk-review.

---

## 2. PREREQUISITES (bắt buộc)

```
✅ SPEC.md có §7 DTO definitions
✅ SPEC.md có §9 State Machine
✅ SPEC.md đã PASS uk-review (0 P0)
✅ domain/{CTX}/entity/design.md đã tồn tại
❌ KHÔNG code khi SPEC.md chưa PASS uk-review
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

---

## 5. `/step-5` COMMAND

Gõ `/step-5` → chạy implementation cho **tất cả 68 màn hình**.

**Logic:**
1. Đọc MATRIX.md — lấy danh sách màn hình chưa done uk-code
2. Với mỗi màn: kiểm tra uk-review = PASS
3. Nếu PASS: implement domain layer + UI layer
4. Nếu FAIL: SKIP, báo user
5. Update MATRIX.md

**ANTI-FABRICATION STEP-5 RULES:**
```
✅ PHẢI: đọc SPEC.md §7 trước khi tạo DTO
✅ PHẢI: đọc SPEC.md §4 trước khi tạo Vue component
✅ PHẢI: kiểm tra MATRIX uk-review = PASS trước khi code
✅ PHẢI: grep existing code trước khi tạo file mới
❌ KHÔNG: thêm field không có trong SPEC.md §7
❌ KHÔNG: thêm component không có trong §4 wireframe
❌ KHÔNG: viết service method không có trong §6
❌ KHÔNG: hardcode text
❌ KHÔNG: code khi uk-review chưa PASS
```
