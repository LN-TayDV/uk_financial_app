---
name: step-2
description: >-
  Domain Design skill — Domain-driven design theo 10-step DDD framework cho toàn bộ 68 màn
  hình. Trọng tâm: Bounded Context → Entity/VO/Enum → Aggregate Root → Domain Event →
  Business Rule → Domain Service → ALGO → Use Case. ĐỌC ACC-001 canonical TRƯỚC.
version: 2.0
---

# /step-2 — Domain Design (DDD Full Pipeline)

> **DDD là FRAMEWORK THAM CHIẾU. Mọi artifact đều phải trace được về domain model.**
>
> **NGUỒN DATA:** Step-1 (Damodaran Excel + VAS/Thông tư + industry standard)
> **FRAMEWORK:** DDD reference (`.claude/archive/docs/ddd/`) + ACC-001 canonical

## MỤC TIÊU

Biến mỗi screen thành một **domain design hoàn chỉnh**:
- Bounded Context + Subdomain type
- Entity / Value Object / Enum
- Aggregate Root + Invariants
- Domain Event + Command + Query
- Business Rule
- Domain Service + ALGO files
- Use Case flows

**Canonical reference**: `.claude/screens/ACC/001/a/domain/design.md` (13KB, đầy đủ)

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: đọc canonical ACC-001 trước khi viết bất kỳ domain/design.md nào
✅ PHẢI: đọc SPEC.md §5/§7 trước khi tạo entity/DTO
✅ PHẢI: đọc .claude/archive/docs/ddd/DOMAIN-DESIGN-FRAMEWORK.md trước khi classify subdomain
✅ PHẢI: mỗi financial metric/formula trace được về Damodaran (step-1 output)
✅ PHẢI: mỗi entity trace được về SPEC.md §5
✅ PHẢI: mỗi DTO field trace được về SPEC.md §7
✅ PHẢI: ALGO file có: Input table + Output TypeScript interface + pseudocode + edge cases
❌ KHÔNG: tạo entity không có trong SPEC.md
❌ KHÔNG: thêm DTO field không có trong spec
❌ KHÔNG: "theo kinh nghiệm" cho rule/threshold — phải có source từ Damodaran
❌ KHÔNG: viết domain/design.md mà không đọc DOMAIN-DESIGN-FRAMEWORK.md
```

## NGUỒN THAM CHIẾU

| Loại | Nguồn | Vai trò |
|---|---|---|
| **NGUỒN DATA** | Step-1 output (Damodaran Excel + fn-formula.md) | Financial metric definitions, formulas, calculation logic |
| **FRAMEWORK** | DDD reference (`archive/docs/ddd/`) | Cách thiết kế domain (subdomain type, pattern, aggregate, VO, event, service) |
| **TEMPLATE** | ACC-001 canonical | Structure của domain/design.md hoàn chỉnh |

## DDD 10-STEP PIPELINE (bắt buộc cho mỗi screen)

```
Step 1: Classify Subdomain Type
         → Core / Generic / Supporting (DDD-Framework §1)

Step 2: Choose Business Logic Pattern
         → Domain Model / Event-Sourced / Active Record / Transaction Script
         → (DDD-Framework §2, Decision Tree §11)

Step 3: Choose Architecture
         → Ports & Adapters / CQRS / Layered
         → (DDD-Framework §3)

Step 4: Design Aggregates (Entity + VO + Enum)
         → Keep SMALL. Only strongly-consistent data inside.
         → External aggregates referenced by ID only.
         → (DDD-Framework §5)

Step 5: Define Domain Events
         → Past tense. Part of aggregate's public interface.
         → (DDD-Framework §6)

Step 6: Define Business Rules + Invariants
         → Owner = Entity/Aggregate. NOT validation layer.
         → (DDD-Framework §5)

Step 7: Define Domain Service + ALGO files
         → Logic requires MULTIPLE aggregates → Domain Service
         → Logic belongs INSIDE one aggregate → command method
         → Each service method = 1 ALGO file
         → (DDD-Framework §7)

Step 8: Define Use Cases
         → Actor + Verb + Object. One UC = one complete business operation.
         → (DDD-Framework §6)

Step 9: Define DTOs (Request + Result)
         → Contract, NOT entity. Snapshot at one point in time.
         → (DDD-Framework §6)

Step 10: Update domain/design.md hoàn chỉnh
         → Service Algorithm Index table
         → §6.1 Screen Item Traceability
         → (ACC-001 canonical template)
```

## DOMAIN DESIGN STRUCTURE

```
domain/{CTX}/
├── design.md              ← DDD full design (THIS IS THE CORE ARTIFACT)
├── entity/
│   └── design.md          ← Entity/VO/Enum table (reference)
├── usecase/
│   └── UC-*.md           ← Use case flows
├── rule/
│   └── BR-*.md           ← Business rules (standalone)
└── service/
    └── ALGO-*.md         ← Algorithms (1 per service method)
```

## BOUNDED CONTEXT MAPPING

| Context | Screens | BC Code | Subdomain Type |
|---|---|---|---|
| Cash & Liquidity | ACC-001/002/005 | BC-7 | Core |
| Portfolio Management | PFL-001/002 | BC-14 | Core |
| Analytics | ANL-001/002, UID-001 | BC-6 | Core |
| Market Data | SEC-001/002/003 | BC-6 | Supporting |
| Receivables | APA-001/002/003/101 | BC-14 | Core |
| Cash Flow | CAS-001/002/003/101/102 | BC-7 | Core |
| Consolidation | CFN-001..004/101/102 | BC-3/4/5 | Core |
| Tax | TAX-001/002 | BC-14 | Supporting |
| Governance | GOV-001 | N/A | Supporting |
| Period Data | DAT-001..006/101/102/103 | N/A | Supporting |
| Formula | FRM-001/002/101/102 | N/A | Core |
| Order | ORD-001/002 | BC-14 | Supporting |
| Settings | SET-001, SYS-101..107 | N/A | Generic/Supporting |
| Transactions | TSX-001..003/101/102 | BC-14 | Supporting |
| Home | HOM-001 | BC-15 | Core |

## OUTPUT ARTIFACTS

| Artifact | Template | Required |
|---|---|---|
| `domain/design.md` | ACC-001 canonical (10 sections) | YES |
| `domain/service/ALGO-*.md` | ACC-001 ALGO (Input + Output + Algorithm) | YES |
| `domain/usecase/UC-*.md` | Actor + Verb + Object | YES |
| `entity/design.md` | Entity table | Already done (68/68) |
| `SPEC.md §7` | DTO definitions | In progress |

## STOP CONDITION

```
✅ Tất cả 68 domain/design.md: đầy đủ DDD sections (BC + subdomain + entities + VOs + events + rules + service + ALGO index)
✅ Tất cả 68: có domain/service/ALGO-*.md (1 file per service method)
✅ Tất cả 68: có domain/usecase/UC-*.md
✅ MATRIX.md uk-domain = DONE
```

## CANONICAL TEMPLATE: domain/design.md (ACC-001 structure)

```markdown
# {CTX-NNN} — Domain Design

## 1. Bounded Context & Sub-domain
| Field | Value |
|---|---|
| Bounded Context | {tên BC} |
| Sub-domain | {tên subdomain} |
| Subdomain Type | Core / Generic / Supporting |
| Business Logic Pattern | Domain Model / Event-Sourced / Active Record / Transaction Script |
| Architecture | Ports & Adapters / CQRS / Layered |
| Screen mapping | {parent screen → child screens} |

## 2. Domain Events
| Event | Description |
|---|---|
| {Name} | {past tense description} |

## 3. Core Domain Concepts
| Concept | Description | Consistent with parent |
|---|---|---|
| {Name} | {description} | {reference} |

## 4. Value Objects (inline hoặc reference entity/design.md)

## 5. Entity & Aggregate Root

## 6. Business Rules & Invariants

## 7. Domain State (LOCKED scenario)

## 8. Domain Service
```typescript
// TypeScript signatures
```

## 9. Data Lineage

## §6.1 Screen Item Traceability (>= 30 items)
## §6.2 Domain Traceability Summary
## §6.3 I18N Key Coverage

## 10. Service Algorithm Index
| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
```

## KEY DECISION RULES (from DDD reference)

### Logic Placement (from reference/07-logic-placement.md)
```
Does logic operate on ONE aggregate's data + enforce its invariants?
  YES → Inside aggregate (command method)
  NO  → Does it require MULTIPLE aggregates?
          YES → Domain Service (stateless)
          NO  → Application Service (orchestration)
```

### Aggregate Boundary (from reference/05-tactical-model.md)
```
Keep SMALL. Only data required to be strongly consistent inside.
External aggregates referenced ONLY by ID.
"Need to modify multiple aggregates in one transaction" = WRONG boundary.
```

### Subdomain → Pattern (from reference/11-decision-tree.md)
```
Event-sourced → Core (money, audit, deep analytics)
Domain Model  → Core (complex rules, invariants, algorithms)
Active Record → Supporting (complex data, simple logic)
Transaction Script → Supporting (simple data, simple logic) / Generic
```
