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
✅ PHẢI: i18n key = SPEC.md §13 (KHÔNG tự đặt key)
❌ KHÔNG: thêm field không có trong SPEC.md §7
❌ KHÔNG: thêm service method không có trong domain/design.md §8
❌ KHÔNG: viết algorithm không theo ALGO pseudocode
❌ KHÔNG: hardcode text — dùng i18n key từ SPEC §13
❌ KHÔNG: code khi uk-review chưa PASS
❌ KHÔNG: research lại business concept / rule / event / formula
❌ KHÔNG: invent domain artifact (entity/VO/ALGO/DTO/UC)
❌ KHÔNG: sửa domain/design.md hoặc SPEC.md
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
✅ SCREEN_DESIGN_LANGUAGE.md (cùng thư mục skill) đã nạp — UI design SoT
```

---

## STEP-5 KHÔNG LÀM LẠI STEP-1/2/3

STEP-5 là **implementation** — không research, không design, không audit.

STEP-5 KHÔNG được:
```text
❌ research lại business concept / rule / event / formula (step-1)
❌ thiết kế lại Entity / VO / Aggregate / ALGO (step-2)
❌ thiết kế lại UI / wireframe / layout (step-3)
❌ tạo domain artifact mới
❌ tạo DTO field mới không có trong SPEC §7
❌ tạo service method mới không có trong domain/design.md §8
❌ tạo i18n key mới không có trong SPEC §13
❌ sửa domain/design.md
❌ sửa SPEC.md
```

Nếu thiếu artifact:

```text
BLOCKED → quay lại step-2 hoặc step-3
```

STEP-5 chỉ **implement** những gì đã được design.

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
       (wireframe phải đúng SDL pattern — xem SCREEN_DESIGN_LANGUAGE.md §VII/§VIII)
    g. Đọc SPEC.md §9 → store với state machine
    h. Đọc SPEC.md §13 → bind i18n keys
    i. Đọc SPEC.md §10 §36A → wire each screen item to domain
    j. Áp dụng SCREEN_DESIGN_LANGUAGE.md: zone (Z-CMD/Z-SUB/Z-WORK/Z-AUX),
       glyph ([PRI]/[DES]/[SEC]/[NEW]/[NAV]/[RUN]), control semantic (R11–R18),
       button priority (R24–R26), enablement (R36–R39)
    ❌ KHÔNG: invent layout khi đã có SDL pattern (R03)

    DOMAIN → UI TRACE:
    k. Mỗi KPI → ALGO output field
    l. Mỗi table column → ALGO output field
    m. Mỗi chart → ALGO output field
    n. Mỗi filter → ALGO input field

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
| SDL pattern trước khi invent layout (SCREEN_DESIGN_LANGUAGE.md) | M |
| Zone semantics: Z-CMD/Z-SUB/Z-WORK/Z-AUX + dialog BODY/CMD | M |
| Button order: PRI→DES; dialog PRI→Cancel | M |
| Control selection theo data semantic (R11–R18) | M |
| Container vs presentational separation | M |
| Store wrap service (no direct service call) | M |
| All text = i18n key | M |
| All CSS = var(--uk-app-*) token | M |
| State machine: INITIAL→LOADING→LOADED→ERROR | M |
| Unit test for domain service (from ALGO) | M |
| Component test for UI | M |
| Domain → ALGO → screen item trace | M |

## UI DESIGN FOUNDATION

```
SCREEN_DESIGN_LANGUAGE.md (cùng thư mục) = SoT duy nhất cho UI design.
Thống nhất từ archive/docs/ui-reference/ (2 file) — archive originals = history.

Khi code UI layer:
✅ PHẢI: xác định Pattern (SDL-A…I) trước khi vẽ/wireframe component
✅ PHẢI: wireframe không chứa framework class / API / DB name
✅ PHẢI: [PRI] enable khi valid; [DES] khi selected + authorized
✅ PHẢI: search-run thuộc Work/Aux, không mặc định Z-CMD
❌ KHÔNG: bắt đầu từ component — bắt đầu từ task → hierarchy → pattern → wireframe → binding
❌ KHÔNG: business rule / persist trong UI (R44)
❌ KHÔNG: phá rule âm thầm — exception phải ghi Exception/Reason/Impact/Alternative (R04)
```

## STOP CONDITION

```
✅ Tất cả screens với uk-review=PASS đã code
✅ TypeScript check pass (tsc --noEmit)
✅ ESLint pass
✅ Unit tests pass
✅ MATRIX.md uk-code = DONE cho màn đó
```
