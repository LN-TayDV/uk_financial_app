---
name: step-5
description: >-
  Implementation skill — code domain layer + UI layer cho toàn bộ 68 màn hình.
  CHỈ chạy khi uk-review = PASS. KHÔNG phát minh code khi domain chưa done.
version: 1.0
---

# /step-5 — Code All 68 Screens

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: đọc SPEC.md §7 trước khi tạo DTO
✅ PHẢI: đọc SPEC.md §4 trước khi tạo Vue component
✅ PHẢI: kiểm tra MATRIX uk-review = PASS trước khi code
✅ PHẢI: grep existing code trước khi tạo file mới
❌ KHÔNG: thêm field không có trong SPEC.md §7
❌ KHÔNG: thêm component không có trong §4 wireframe
❌ KHÔNG: viết service method không có trong §6
❌ KHÔNG: hardcode text — dùng i18n key
❌ KHÔNG: code khi uk-review chưa PASS
```

## PREREQUISITE

```
✅ step-4 DONE
✅ MATRIX.md uk-review = PASS cho màn đó
✅ SPEC.md §7 có DTO definitions
✅ SPEC.md §9 có State Machine
✅ domain/{CTX}/entity/design.md tồn tại
```

## PIPELINE

```
1. Đọc MATRIX.md — màn có uk-review = PASS
2. Với mỗi màn:
   DOMAIN LAYER:
   a. Đọc SPEC.md §7 → tạo DTO TypeScript
   b. Đọc domain/{CTX}/entity/design.md → tạo entity/VO/enum
   c. Đọc SPEC.md §6 → tạo service methods
   d. Tạo repository interfaces

   UI LAYER:
   e. Đọc SPEC.md §4 → tạo Vue component từ wireframe
   f. Đọc SPEC.md §9 → tạo store với state machine
   g. Đọc SPEC.md §13 → bind i18n keys
   h. Tạo component tests

3. Update MATRIX.md uk-code = DONE
```

## DOMAIN LAYER OUTPUT

```
domain/{CTX}/
├── entity/{Entity}.ts
├── vo/{ValueObject}.ts
├── enum/{EnumType}.ts
├── dto/{Screen}DTO.ts      (Request + Response)
├── dto/{Screen}VM.ts       (View Model)
├── service/{Screen}Service.ts
├── repository/{Screen}Repository.ts  (interface)
└── error/{DomainError,ValidationError}.ts
```

## UI LAYER OUTPUT

```
view/{CTX}/{NNN}/
├── {Screen}.vue           (root container)
├── components/
│   ├── PageHeader.vue
│   ├── FunctionBar.vue
│   ├── {SubComponent}.vue
│   └── __test__/
│       └── {Component}.test.ts
├── store/{Screen}.store.ts
└── composables/
    └── use{Screen}.ts
```

## CANONICAL RULES

| Rule | M |
|---|---|
| HTML mock = blueprint | M |
| Container vs presentational separation | M |
| Store wrap service (no direct service call) | M |
| All text = i18n key | M |
| All CSS = var(--uk-app-*) token | M |
| State machine: INITIAL→LOADING→LOADED→ERROR | M |
| Unit test for domain service | M |
| Component test for UI | M |

## STOP CONDITION

```
✅ Tất cả screens với uk-review=PASS đã code
✅ TypeScript check pass (tsc --noEmit)
✅ ESLint pass
✅ Unit tests pass
✅ MATRIX.md uk-code = DONE cho màn đó
```
