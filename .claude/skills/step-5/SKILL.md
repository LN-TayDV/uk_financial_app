---
name: step-5
description: >-
  Implementation skill — code domain layer + UI layer cho toàn bộ 68 màn hình.
  DOMAIN DESIGN PHẢI DONE và uk-review PHẢI PASS.
  Mỗi DTO/Service/Entity phải trace được về domain/design.md + ALGO.
version: 2.0
---

# /step-5 — Code All 68 Screens (Domain → Implementation)

> **Domain là blueprint. Code chỉ implement những gì domain đã định nghĩa.**

## MỤC TIÊU

Implement domain layer + UI layer cho mỗi screen, dựa trên:
- domain/design.md (DDD full design)
- domain/service/ALGO-*.md (algorithm pseudocode)
- SPEC.md §7 (DTO contracts)
- SPEC.md §4 (wireframe)

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: đọc domain/design.md §8 Service signatures trước khi viết service
✅ PHẢI: đọc domain/service/ALGO-*.md trước khi implement service method
✅ PHẢI: đọc SPEC.md §7 trước khi tạo DTO
✅ PHẢI: đọc SPEC.md §4 trước khi tạo Vue component
✅ PHẢI: kiểm tra MATRIX uk-review = PASS trước khi code
✅ PHẢI: DTO field name = SPEC.md §7 field name
✅ PHẢI: Service method signature = domain/design.md §8
❌ KHÔNG: thêm field không có trong SPEC.md §7
❌ KHÔNG: thêm service method không có trong domain/design.md §8
❌ KHÔNG: viết algorithm không theo ALGO pseudocode
❌ KHÔNG: hardcode text — dùng i18n key
❌ KHÔNG: code khi uk-review chưa PASS
```

## PREREQUISITE

```
✅ step-2 DONE (domain/design.md + ALGO files + DTOs)
✅ step-3 DONE (SPEC.md 14 sections)
✅ step-4 DONE
✅ MATRIX.md uk-review = PASS cho màn đó
✅ SPEC.md §7 có DTO definitions
✅ SPEC.md §9 có State Machine
✅ domain/design.md tồn tại
✅ domain/service/ALGO-*.md tồn tại
```

## IMPLEMENTATION FLOW

```
1. Đọc MATRIX.md — màn có uk-review = PASS
2. Với mỗi màn:

   DOMAIN LAYER (từ domain design):
   a. Đọc domain/design.md §8 → Service TypeScript signatures
   b. Đọc domain/service/ALGO-*.md → implement service methods theo pseudocode
   c. Đọc SPEC.md §7 → tạo DTO TypeScript
   d. Đọc entity/design.md → entity/VO/enum TypeScript
   e. Đọc domain/design.md §2 → Domain Events

   UI LAYER (từ SPEC):
   f. Đọc SPEC.md §4 → Vue component từ wireframe
   g. Đọc SPEC.md §9 → store với state machine
   h. Đọc SPEC.md §13 → bind i18n keys
   i. Đọc SPEC.md §10 §36A → wire each screen item to domain

   DOMAIN → UI TRACE:
   j. Mỗi KPI → ALGO output field
   k. Mỗi table column → ALGO output field
   l. Mỗi chart → ALGO output field
   m. Mỗi filter → ALGO input field

3. Update MATRIX.md uk-code = DONE
```

## DOMAIN LAYER OUTPUT

```
domain/{CTX}/
├── dto/{Screen}DTO.ts      (Request + Response — from SPEC.md §7)
├── dto/{Screen}VM.ts       (View Model — from SPEC.md §7)
├── entity/{Entity}.ts      (from entity/design.md)
├── vo/{ValueObject}.ts    (from entity/design.md)
├── enum/{EnumType}.ts     (from entity/design.md)
├── service/{Screen}Service.ts  (from domain/design.md §8 + ALGO)
├── event/{DomainEvent}.ts (from domain/design.md §2)
├── repository/{Screen}Repository.ts (interface)
└── error/{DomainError,ValidationError}.ts
```

## UI LAYER OUTPUT

```
view/{CTX}/{NNN}/
├── {Screen}.vue           (root container — from SPEC §4)
├── components/
│   ├── PageHeader.vue
│   ├── FunctionBar.vue
│   ├── {SubComponent}.vue
│   └── __test__/
│       └── {Component}.test.ts
├── store/{Screen}.store.ts  (INITIAL→LOADING→LOADED→ERROR)
└── composables/
    └── use{Screen}.ts
```

## TRACEABILITY REQUIREMENTS

| Screen Element | Must Trace To |
|---|---|
| KPI value | ALGO output field |
| Table column | ALGO output field |
| Chart data | ALGO output field |
| Filter input | ALGO input field |
| DTO field | SPEC.md §7 |
| Service method | domain/design.md §8 |
| Entity field | entity/design.md |

## CANONICAL RULES

| Rule | Level |
|---|---|
| HTML mock = blueprint | M |
| Container vs presentational separation | M |
| Store wrap service (no direct service call) | M |
| All text = i18n key | M |
| All CSS = var(--uk-app-*) token | M |
| State machine: INITIAL→LOADING→LOADED→ERROR | M |
| Unit test for domain service (from ALGO) | M |
| Component test for UI | M |
| Domain → ALGO → screen item trace | M |

## STOP CONDITION

```
✅ Tất cả screens với uk-review=PASS đã code
✅ TypeScript check pass (tsc --noEmit)
✅ ESLint pass
✅ Unit tests pass
✅ MATRIX.md uk-code = DONE cho màn đó
```
