# Decision Tree — Subdomain → Pattern → Architecture → Test

SOURCE: Learning Domain-Driven Design (Vlad Khononov, O'Reilly 2022)
Ch1 p3-19 · Ch10 p159-166

## STEP 1: Identify Subdomain Type — REQUIRED

```
Business Problem
  ↓
DOMAIN (the service the company provides)
  ↓
CAPABILITY (fine-grained business activity)
  ↓
SUBDOMAIN (set of coherent use cases — same actor, same entities, same data)
  ↓
STRATEGIC IMPORTANCE
```

### Classify each subdomain:
| Ask | Core | Generic | Supporting |
|---|---|---|---|
| Competitive advantage? | YES | No | No |
| Complexity? | High | High | Low (CRUD/ETL) |
| Volatility? | High | Low | Low |
| Solution exists? | No | Yes | No |
| Implementation | In-house | Buy/adopt | In-house/outsource |

SOURCE: Ch1 Table 1-1

## STEP 2: Choose Business Logic Pattern — REQUIRED

```
Does the subdomain track money / require audit log / need deep behavior analysis?
  YES → EVENT-SOURCED DOMAIN MODEL
  NO  → Is the business logic complex (rules, invariants, algorithms)?
          YES → DOMAIN MODEL
          NO  → Does it include complex data structures?
                    YES → ACTIVE RECORD
                    NO  → TRANSACTION SCRIPT
```

- HEURISTIC: "Complex" = complicated business rules, invariants, algorithms. NOT just input validation.
- VALIDATION: If you think it's Core but pattern says active record/transaction script → revisit assumptions.
- If you think it's Supporting but pattern says domain model → revisit assumptions.
- SOURCE: Ch10 p161-162

## STEP 3: Choose Architecture — REQUIRED

```
Event-sourced domain model → CQRS (MANDATORY)
Domain model              → Ports & Adapters
Active record             → Layered + Service Layer
Transaction script        → Minimal layered (3 layers)
```

- EXCEPTION: CQRS can benefit ANY pattern if the subdomain needs multiple persistent models.
- SOURCE: Ch10 p163

## STEP 4: Choose Testing Strategy — CONTEXT-DEPENDENT

```
Event-sourced domain model / Domain model → TESTING PYRAMID (unit-heavy)
Active record                            → TESTING DIAMOND (integration-heavy)
Transaction script                        → REVERSED PYRAMID (E2E-heavy)
```
- SOURCE: Ch10 p164-165

## STEP 5: Define Bounded Context — CONTEXT-DEPENDENT

- Start with WIDER boundaries for Core subdomains. Decompose later.
- Subdomains are discovered. Bounded contexts are designed.
- One-to-one is reasonable but not mandatory.
- SOURCE: Ch3 p37-40; Ch10 p160

## STEP 6: Choose Integration Pattern — CONTEXT-DEPENDENT

```
Teams communicate well? → Partnership / Shared Kernel
  NO → Power imbalance?
         Upstream has power → Conformist or ACL
         Downstream has power → OHS
         No collaboration → Separate Ways (ONLY if NOT Core)
```
- ACL most likely: Core subdomain downstream.
- OHS most likely: Core/Supporting upstream.
- NEVER Separate Ways for Core.
- SOURCE: Ch4 p53-56

## STEP 7: Model the Domain — REQUIRED

```
Aggregate boundaries:
  Keep as SMALL as possible.
  Include only data REQUIRED to be strongly consistent.
  External aggregates referenced ONLY by ID.
  "Need to modify multiple aggregates in one transaction" = WRONG boundary.
```
- VALUE OBJECTS: Use whenever you can. For concepts identifiable by values (Money, Email, etc.).
- DOMAIN SERVICES: Only when logic requires data from MULTIPLE aggregates.
- SOURCE: Ch6 p84-93

## STEP 8: Define Events/Commands/Queries — CONTEXT-DEPENDENT

- Domain events: past tense, part of aggregate's public interface.
- Commands: imperative, can be rejected.
- NEVER publish domain events directly from aggregate before DB commit (use Outbox).
- Use public vs private events. Published language for integration.
- SOURCE: Ch6 p91; Ch9 p143-146; Ch15 p233-246

## STEP 9: Define Projections / Read Models — CONTEXT-DEPENDENT

- Read models are READ-ONLY. Can be wiped and regenerated.
- CQRS enables multiple persistent models.
- Event notification vs ECST vs Domain Event — choose by consistency requirements.
- SOURCE: Ch7 p103-106; Ch8 p129-133; Ch15 p236-240

## STEP 10: Design Screen — uk-design

- DOMAIN → USE CASE → DTO/VIEW MODEL → SCREEN → SCREEN ITEM → STATE → INTERACTION
- NEVER: Screen → Table → CRUD → Entity
- Every UI element must answer: "What domain meaning does this represent?"
- SOURCE: PROJECT
- EVIDENCE: Step 10 is the hand-off to uk-design, not book content. Khononov 2022 has no Screen
  concept. Authoritative location for the screen chain is `.claude/skills/uk-design/RULES.md` /
  `investment-architecture` — this archive is reference only and must not become its authority.

## REQUIRED vs OPTIONAL vs CONTEXT-DEPENDENT

| Step | Status |
|---|---|
| 1. Identify Subdomain Type | REQUIRED |
| 2. Choose Business Logic Pattern | REQUIRED |
| 3. Choose Architecture | REQUIRED |
| 4. Choose Testing Strategy | CONTEXT-DEPENDENT |
| 5. Define Bounded Context | CONTEXT-DEPENDENT |
| 6. Choose Integration Pattern | CONTEXT-DEPENDENT |
| 7. Model the Domain | REQUIRED |
| 8. Define Events/Commands/Queries | CONTEXT-DEPENDENT |
| 9. Define Projections/Read Models | CONTEXT-DEPENDENT |
| 10. Design Screen | REQUIRED (for screen work) |