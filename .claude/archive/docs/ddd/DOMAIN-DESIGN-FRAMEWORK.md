# DOMAIN DESIGN FRAMEWORK

> **⚠️ 2026-10-04 — KHÔNG DÙNG LÀM NGUỒN PHÂN LOẠI.**
> File này là **condensation** của `reference/*.md`, **không** phải decision authority.
> Khi cần quyết định DDD (Entity? VO? Aggregate? Event? Projection? Calculation?):
> → **`.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` R-101…R-112** (node quyết định duy nhất).
>
> §"Investment domain quick-reference" bên dưới tự đánh dấu `UNSOURCED DOMAIN INFERENCE`:
> **không** có nguồn VAS/Thông tư, **không** có user-interview. Cấm trích như quy định.
> Bảng phân loại Investment thực sự của project: `investment-architecture/ARCHITECTURE.md` §8A.

This file answers: HOW TO DESIGN A DOMAIN (not "what is DDD").

## DDD source

Full extracted knowledge: `reference/*.md`
Source book: `Learning Domain-Driven Design` (Vlad Khononov, O'Reilly 2022)

## Source status of this document

This file is a **condensation of `reference/*.md`, not a primary source**. Read the
`reference/*.md` file for any rule you intend to rely on. Provenance by section:

| Section | Source status |
|---|---|
| Steps 1–9 | BOOK-SUPPORTED — each step maps to a `reference/` file and a verified book passage |
| Step 10 | PROJECT-DERIVED — hand-off to `uk-design`; the book has no Screen concept |
| Investment domain quick-reference | **UNSOURCED DOMAIN INFERENCE** — see warning below |
| Key invariants | MIXED — each restates a `reference/` rule; trace before citing |

Page-number convention: `Ch6 printed p84` = printed page. `PDF page = printed page + 26`.
See `README.md` §Source traceability.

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

### Step 10 — Design Screen (uk-design) — SOURCE: PROJECT

- DOMAIN → USE CASE → DTO/VIEW MODEL → SCREEN → SCREEN ITEM → STATE → INTERACTION
- NEVER: Screen → Table → CRUD → Entity
- Every UI element must answer: "What domain meaning does this represent?"
- EVIDENCE: the book has no Screen concept (the word "screen" occurs once in 340 pages).
  Authority for the screen chain is `investment-architecture` → `uk-design/RULES.md`.

## Investment domain quick-reference

> **SOURCE STATUS: UNSOURCED DOMAIN INFERENCE**
> Every row below is a hypothesis, not a sourced classification. It has **no** VAS / Thông tư
> source and **no** user-interview confirmation — neither exists in this project
> (see `../doc-catalog.md` §3 and §6). Do not cite these rows as regulatory fact or as
> book-derived. Use them to start the conversation with a domain expert, then replace them
> with a real classification decision recorded per bounded context.

| Concept | Likely classification (INFERENCE — unconfirmed) |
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