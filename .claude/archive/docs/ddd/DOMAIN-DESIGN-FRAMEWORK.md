# DOMAIN DESIGN FRAMEWORK

This file answers: HOW TO DESIGN A DOMAIN (not "what is DDD").

## DDD source

Full extracted knowledge: `reference/*.md`
Source book: `Learning Domain-Driven Design` (Vlad Khononov, O'Reilly 2022)

## How to use this document

When you need to design a domain for a new screen or feature:
1. Identify the subdomain type (Core / Supporting / Generic)
2. Choose the business logic pattern
3. Choose the architecture
4. Model aggregates, value objects, entities
5. Define events, commands, queries
6. Only then design the screen (uk-design)

## The 10-step decision flow

### Step 1 — Identify Subdomain Type (REQUIRED)

| Ask | Core | Generic | Supporting |
|---|---|---|---|
| Competitive advantage? | YES | No | No |
| Complexity? | High | High | Low (CRUD/ETL) |
| Volatility? | High | Low | Low |
| Solution exists? | No | Yes | No |
| Implementation | In-house | Buy/adopt | In-house/outsource |

### Step 2 — Choose Business Logic Pattern (REQUIRED)

- Money / audit log / deep analytics? → Event-Sourced Domain Model
- Complex rules/invariants/algorithms? → Domain Model
- Complex data, simple logic? → Active Record
- Simple data, simple logic? → Transaction Script

### Step 3 — Choose Architecture (REQUIRED)

- Event-sourced → CQRS (mandatory)
- Domain model → Ports & Adapters
- Active record → Layered + Service Layer
- Transaction script → Minimal layered (3 layers)

### Step 4 — Testing Strategy (CONTEXT-DEPENDENT)

- Domain model / Event-sourced → Testing Pyramid (unit-heavy)
- Active record → Testing Diamond (integration-heavy)
- Transaction script → Reversed Pyramid (E2E-heavy)

### Step 5 — Bounded Context (CONTEXT-DEPENDENT)

- Start WIDE for Core. Decompose later.
- Subdomains = discovered. Bounded contexts = designed.

### Step 6 — Integration Pattern (CONTEXT-DEPENDENT)

- Teams communicate? → Partnership / Shared Kernel
- Upstream power? → Conformist or ACL
- Downstream power? → Open-Host Service
- No collaboration? → Separate Ways (NEVER for Core)

### Step 7 — Model the Domain (REQUIRED)

- Aggregates: keep SMALL. Only strongly-consistent data inside.
- External aggregates referenced ONLY by ID.
- "Need to modify multiple aggregates in one transaction" = WRONG boundary.
- Value Objects: use whenever you can. Immutable.
- Domain Services: only when logic needs data from MULTIPLE aggregates.

### Step 8 — Events / Commands / Queries (CONTEXT-DEPENDENT)

- Domain events: past tense, part of aggregate's public interface.
- NEVER publish domain events directly from aggregate before DB commit (use Outbox).
- Public vs private events. Published language for integration.

### Step 9 — Projections / Read Models (CONTEXT-DEPENDENT)

- Read-only. Wipeable/regeneratable.
- Event notification vs ECST vs Domain Event — choose by consistency needs.

### Step 10 — Design Screen (uk-design)

- DOMAIN → USE CASE → DTO/VIEW MODEL → SCREEN → SCREEN ITEM → STATE → INTERACTION
- NEVER: Screen → Table → CRUD → Entity
- Every UI element must answer: "What domain meaning does this represent?"

## Investment domain quick-reference

| Concept | Likely classification |
|---|---|
| Portfolio optimization, risk models, XIRR/CAGR | Core (algorithms, competitive) |
| Performance attribution, benchmarking | Core or Supporting |
| Tax lot matching, tax optimization | Core (rules, invariants) |
| Market data ingestion | Generic (external provider) |
| User/role management, authentication | Generic |
| Security master data, account info | Supporting (CRUD) |
| Cash reconciliation | Supporting or Core (if algorithm) |
| Reporting/export | Supporting |

ALWAYS verify with domain expert. Never assume.

## Key invariants

1. DOMAIN is SOURCE OF TRUTH. SCREEN is CONSUMER.
2. Subdomains are discovered. Bounded contexts are designed.
3. Only data inside an aggregate is strongly consistent.
4. Business logic belongs inside the aggregate. Orchestration in application service.
5. CRUD ≠ Domain. Identify the business operation first.
6. Screen never creates domain. Business meaning → model → use case → query → view model → screen.