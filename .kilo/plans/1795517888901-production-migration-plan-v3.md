# Production Migration Plan V3 — Finora Full Production Implementation

**Repository:** `C:\Users\PC\Documents\AI_project\uk_financial_app`  
**Date:** 2026-11-24  
**Status:** PLANNING — No implementation in this phase

---

## 1. EXECUTIVE SUMMARY

This plan defines the complete roadmap to transform all 87 SPEC.md screens (72 unique screen groups across 18 bounded contexts) into production-ready applications with real backend APIs, domain-verified business logic, and evidence-audited implementations.

**Core Principle:** `Research → Domain → SPEC → API → Backend → Frontend → Integration → Validation`

**No HTML mock reuse for production screens.** Every production screen is built from domain-verified SPEC, not from prototype HTML.

**Mandatory Technical Standards:**
- **Frontend:** Must use `uk.vue` component library (design system, tokens, composables)
- **Backend:** Must follow `uk.core` architectural standards (Django + DRF patterns)
- **ML Algorithms:** Financial ML development continues within DDD boundaries (Domain Services, Value Objects, Anti-corruption Layers)

---

## 2. CURRENT STATE INVENTORY (BASELINE)

### 2.1 Screen Inventory (Source of Truth: `.claude/screens/SCREEN_MASTER/REGISTRY.md` + `MATRIX.md`)

| Context | Screen Groups | Variants | SPEC Status | Production Views | Priority |
|---------|---------------|----------|-------------|------------------|----------|
| **HOM** | 1 (001) | 1 | ✅ PASS | ✅ Done | P0 |
| **PFL** | 2 (001, 002) | 7 | ✅ PASS | ✅ Prototype | P0 |
| **SEC** | 3 | 4 | ✅ PASS | ✅ Prototype | P0 |
| **ORD** | 2 | 3 | ✅ PASS | ✅ Prototype | P0 |
| **ACC** | 6 | 8 | ✅ PASS | ✅ Partial | P0 |
| **TAX** | 2 | 4 | ✅ PASS | ✅ Partial | P1 |
| **ANL** | 2 | 2 | ✅ PASS | ✅ Prototype | P1 |
| **SET** | 4 | 7 | ✅ PASS | ✅ Done | P2 |
| **APA** | 5 | 5 | ✅ PASS | ❌ None | P0 |
| **CAS** | 5 | 5 | ✅ PASS | ✅ Partial | P0 |
| **CFN** | 6 | 6 | ✅ PASS | ❌ None | P0 |
| **DAT** | 14 | 14 | ✅ PASS | ✅ Partial | P0 |
| **FRM** | 4 | 4 | ✅ PASS | ❌ None | P1 |
| **GOV** | 2 | 2 | ✅ PASS | ❌ None | P0 |
| **SYS** | 6 | 6 | ✅ PASS | ✅ Partial | P2 |
| **TSX** | 8 | 8 | ✅ PASS | ❌ None | P1 |
| **UID** | 2 | 2 | ✅ PASS | ✅ Partial | P2 |
| **AUTH** | 1 | 1 | ✅ PASS | ❌ None | P0 |

**Total:** 72 groups, 87 SPEC files, 87 HTML prototypes (17 Tier 1, 9 Tier 2, 53 Tier 3)

### 2.2 Book Knowledge Baseline

| Batch | Books | Status | Domain Output |
|-------|-------|--------|---------------|
| **K1** | Modern Portfolio, Portfolio Optimization, Active Portfolio Management | ✅ Extracted + Validated | `PortfolioManagement` context design (`.claude/domain/design.md`) |
| **K2** | Financial Modeling (5th), Financial Modeling, Spreadsheet Modeling, Vietnamese Finance (Bodie/Kane/Marcus) | ✅ Extracted | Partial — needs validation |
| **K3** | Analysis of Financial Time Series (2), Advances in ML, Algorithmic Trading (Chan) | ✅ Extracted | Partial — needs validation |
| **K4** | Trading Exchanges (Microstructure) | ✅ Extracted | Not started |
| **K5** | Domain-Driven Design, Excel eBook, Financial Analysis with Excel | ✅ Extracted | Not started |

**Evidence Registry:** `.claude/work/evidence/book-research/` (100+ BR documents)

### 2.3 Production Baseline

- **Backend (uk.core):** 317 passed / 12 pre-existing failures (pytest baseline)
- **Frontend Type-check:** `vue-tsc -p build/typescript/ts-config-view.json` — 0 errors (prototype)
- **Sync Codegen:** `node build/cli/uk.cjs sync` — 38 types, 38 screens (Batch A + CAS-102)
- **Programs Registry:** `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json` — 6 entries (Batch A + CAS-102)

### 2.4 Domain Gaps Identified (from MASTER_TODO.md + POLICY_REGISTRY.md)

| Gap ID | Domain | Impact | Status |
|--------|--------|--------|--------|
| GAP-001 | Tax (91/2014/TT-BTC) | TAX-001/002, ACC-002/c | Policy docs not downloaded |
| GAP-002 | VAS Compliance | GOV-001, CAS-003 | VAS framework not verified |
| GAP-003 | Cash Flow VAS 03 | CAS-003 | Format not verified |
| GAP-004 | WACC Cost of Capital | CFN-001, FRM | QĐ 206/2003 not verified |
| GAP-005 | Portfolio Theory ↔ Valuation | PFL, CFN, ANL | Cross-context links need verification |
| GAP-006 | Order Management Semantics | ORD-001/002 | M-01 CLOSED — design intent distinct from runtime `ffr` |

---

## 3. WORKSTREAM ARCHITECTURE

### 3.1 Three Workstreams with Explicit Dependencies

```
WORKSTREAM 1: BOOK RESEARCH & DOMAIN ENGINEERING
    ↓ (delivers: CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH, evidence)
WORKSTREAM 2: DOMAIN & SPEC REDESIGN
    ↓ (delivers: updated SPEC.md, entity/design.md, domain/design.md, API contracts)
WORKSTREAM 3: PRODUCTION ENGINEERING (BE + FE + API)
    ↓ (delivers: BE endpoints, FE production views, integration tests, evidence audit)
```

**Critical Rule:** A screen enters WORKSTREAM 3 only when its domain, SPEC, and API contract pass acceptance criteria. No parallel FE development without verified BE contract.

---

## 4. TECHNICAL STANDARDS & CONSTRAINTS (MANDATORY)

### 4.1 Frontend Standard — uk.vue Component Library

**All production screens MUST use uk.vue components exclusively:**

| Category | uk.vue Source | Usage Rule |
|----------|---------------|------------|
| **Design Tokens** | `uk.vue/src/main/webapp/lib/nittsu/ui/style/sass/` (`--uk-app-*`) | ONLY source for colors, spacing, typography, shadows. No local CSS variables. |
| **Base Components** | `uk.vue/src/main/webapp/components/ui/` (Button, Input, Select, Table, Modal, Card, Badge, Icon, etc.) | Must compose screens from these. No raw HTML elements for interactive controls. |
| **Layout Components** | `uk.vue/src/main/webapp/components/layout/` (AppHeader, WorkspaceTabs, AppFooter, Zone shells) | All screens use standard layout shells (Z-CMD, Z-SUB, Z-WORK, Z-AUX, Z-DLG, Z-KPI, Z-FB). |
| **Financial Components** | `uk.vue/src/main/webapp/components/finance/` (KPICard, CurrencyInput, PercentageInput, FinancialTable, ChartWrapper, etc.) | Domain-specific financial UI must use these. |
| **Composables** | `uk.vue/src/main/webapp/composables/` (`useLanguage`, `useNavigation`, `useI18n`, `useToast`, `useConfirm`, etc.) | All cross-cutting concerns via composables. No local state for these. |
| **API Client** | `uk.vue/src/main/webapp/services/api/` (`@common/api`) | All BE communication via typed API client. No raw fetch/axios. |
| **ViewModel Base** | `uk.vue/src/main/webapp/lib/screen/ScreenModel.ts` + `@Bean` decorator | All ViewModels extend `ScreenModel` and use `@Bean` registration. |

**Prohibited in Production:**
- Raw `<button>`, `<input>`, `<select>`, `<table>` — use uk.vue equivalents
- Local CSS custom properties (`--primary`, `--success`, etc.) — use `--uk-app-*` tokens
- Ad-hoc i18n (`useI18n()`) — use `uk.vue` composable with SPEC §13 keys
- Direct router manipulation — use `useNavigation()` composable
- Custom modal/confirm/toast — use uk.vue provided composables

### 4.2 Backend Standard — uk.core Architecture

**All production APIs MUST follow uk.core patterns:**

| Layer | uk.core Pattern | Location |
|-------|-----------------|----------|
| **API Endpoints** | Django REST Framework `APIView` / `ViewSet` + serializers | `uk.core/application/web/api/{context}/` |
| **Domain Services** | Pure Python classes in `uk.fn/fn.ctx/{context}/domain/service/` | Stateless, injectable, testable |
| **Repositories** | Interface + Django ORM implementation in `uk.fn/fn.ctx/{context}/domain/repository/` | Domain-driven, not table-driven |
| **Entities/VO/Enums** | Python dataclasses/pydantic in `uk.fn/fn.ctx/{context}/domain/model/` | Immutable where possible |
| **Application Services** | Orchestration layer in `uk.fn/fn.ctx/{context}/application/` | Coordinates domain services |
| **Authentication** | JWT via `uk.core.application.web.auth` | Standardized across all endpoints |
| **Permissions** | `uk.core.application.web.permission` (RBAC from SYS-104) | Context-aware permission checks |
| **Validation** | Pydantic models + custom validators in domain layer | Not in serializers |
| **Error Handling** | Domain exceptions → HTTP mapping in `uk.core/application/web/exceptions.py` | Consistent error envelope |

**Prohibited in Production:**
- Business logic in Django views/serializers — must be in domain services
- Raw SQL / Django ORM in API layer — must go through repositories
- Mock data in endpoints — test fixtures only in `tests/`
- Ad-hoc permission checks — use centralized RBAC from SYS-104

### 4.3 Financial ML Algorithms — DDD-Compliant Development

**ML algorithms for finance ARE encouraged and must follow DDD patterns:**

| ML Component | DDD Placement | Rules |
|--------------|---------------|-------|
| **Prediction Models** (price, volatility, risk) | Domain Service (`*PredictionService`) in `domain/service/` | Pure functions, no side effects, injectable |
| **Feature Engineering** | Value Object (`*Features`) + Factory in `domain/model/` | Immutable, validated, versioned |
| **Training Pipelines** | Application Service (`*TrainingService`) in `application/` | Orchestrates, not business logic |
| **Model Registry** | Entity (`MLModel`) + Repository in `domain/model/` + `domain/repository/` | Versioned, auditable, lineage tracked |
| **Inference API** | API Endpoint → Domain Service → Model Repository | Thin controller, thick domain |
| **Backtesting** | Domain Service (`BacktestService`) with Strategy pattern | Pluggable strategies, deterministic |
| **Risk Models** (VaR, CVaR, Stress Test) | Domain Service (`RiskModelService`) in `domain/service/` | Financial reference verified (Damodaran) |

**DDD Compliance Rules for ML:**
1. **No ML logic in API layer** — API only serializes/deserializes, delegates to domain service
2. **No ML logic in ViewModel** — FE only displays results, calls API
3. **Models are Entities** — Have identity, lifecycle, versioning, not just pickle files
4. **Features are Value Objects** — Immutable, validated, self-describing
5. **Training is Application Concern** — Orchestration, scheduling, artifact storage
6. **Inference is Domain Concern** — Pure prediction, no side effects
7. **Evidence Required** — Every algorithm must trace to book/paper (page-level) or Damodaran
8. **No Black Box in Production** — Explainability (UID-001) required for all financial ML outputs

**Target Contexts for ML Development:**
- **TSX** (Time Series Analytics): ARIMA, GARCH, LSTM for forecasting
- **FRM** (Formula/ML Registry): Model versioning, A/B testing, feature store
- **ANL** (Portfolio Analytics): Risk models, factor models, optimization
- **CFN** (Valuation): DCF with ML-driven assumptions, scenario generation
- **SEC/ORD** (Market Microstructure): Execution algorithms, liquidity prediction
- **TAX** (Tax Optimization): Harvesting algorithms, lot selection strategies

---

## 5. WORKSTREAM 1 — BOOK RESEARCH & DOMAIN ENGINEERING

### 5.1 Objective
Extract, validate, and map all financial knowledge from 16 PDF books into structured domain artifacts with page-level evidence.

### 5.2 Pipeline Per Book (Mandatory)

```
1. PDF → TXT extraction (`.claude/knowledge/books/txt-extract/`)
2. Chunk & tag by topic (portfolio, valuation, time-series, accounting, corporate finance, ML, microstructure, DDD)
3. Map concepts to: Bounded Context / Entity / VO / Enum / Formula / Metric / Business Rule
4. Add evidence references (Book + Chapter + Page) — NO FABRICATION
5. Create/update domain artifacts (Entity, VO, Enum, Service, DTO) for missing concepts
6. Update CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH
7. Cross-check with Damodaran extraction (s3: EXTRACTION_MATRIX, CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH)
8. Evidence audit (s13) — verify git diff matches report, commands have correct exit codes
```

### 5.3 Batch Plan (K1–K5)

| Batch | Books | Target Contexts | Duration | Deliverables |
|-------|-------|-----------------|----------|--------------|
| **K1** | Modern Portfolio, Portfolio Optimization, Active Portfolio Management | PortfolioManagement (PFL, ANL) | ✅ DONE | `.claude/domain/design.md`, evidence in BR-07..BR-13 |
| **K2** | Financial Modeling (5th), Financial Modeling, Spreadsheet Modeling, Bodie/Kane/Marcus (Vietnamese) | Valuation (CFN), Corporate Finance (ACC, CAS), Accounting (DAT) | 2 weeks | Updated CONCEPT_CATALOG, DOMAIN_MAP for CFN/ACC/CAS/DAT |
| **K3** | Analysis of Financial Time Series (2), Advances in ML, Algorithmic Trading | Time-Series/ML (TSX, FRM, ANL), Microstructure (SEC, ORD) | 2 weeks | Updated CONCEPT_CATALOG, DOMAIN_MAP for TSX/FRM/ANL/SEC/ORD |
| **K4** | Trading Exchanges (Microstructure) | Market Data (SEC, TSX), Order Execution (ORD) | 1 week | Microstructure concepts mapped |
| **K5** | Domain-Driven Design, Excel eBook, Financial Analysis with Excel | DDD methodology, Tooling (FRM, DAT), Cross-cutting | 1 week | DDD patterns validated, Excel formula extraction |

### 5.4 Quality Gates (Per Book)
- [ ] TXT extract exists and is readable
- [ ] Concept map covers ≥90% of book chapters
- [ ] Every extracted concept has: Book + Chapter + Page evidence
- [ ] No concept silently dropped — either mapped to screen/domain or in backlog
- [ ] Cross-check with Damodaran s3 artifacts: CONFLICT or CONSISTENT documented
- [ ] Evidence audit (s13) PASS

### 5.5 Output Artifacts
- `.claude/archive/docs/excel/CONCEPT_CATALOG.md` (updated)
- `.claude/archive/docs/excel/DOMAIN_MAP.md` (updated)
- `.claude/archive/docs/excel/RELATIONSHIP_GRAPH.md` (updated)
- `.claude/work/evidence/book-research/BR-XX-*.md` (evidence per book)

---

## 6. WORKSTREAM 2 — DOMAIN & SPEC REDESIGN

### 6.1 Objective
Using validated domain knowledge, verify and update all 87 SPEC.md files, create missing entity/domain designs, and define API contracts.

### 6.2 Per-Screen Process (Mandatory)

```
1. Read current SPEC.md + entity/design.md + domain/design.md + usecases
2. Cross-reference with WORKSTREAM 1 domain knowledge (book evidence)
3. Verify: Bounded Context, Entity, VO, Enum, Relationships, Business Rules, Use Cases
4. Complete/fix: Data Model, Calculations, Analytics, API Contracts
5. Redesign: Information Architecture, Tables, Matrices, Ledgers, Forms, Interactions
6. Update: SPEC.md (all 14 sections), entity/design.md, domain/design.md, i18n bundles
7. Document: Changes, rationale, evidence references
8. Run SPEC validator (7/7 PASS required)
```

### 6.3 Screen Batches (Aligned with Domain Dependencies)

| Batch | Contexts | Screens | Domain Dependency | Priority |
|-------|----------|---------|-------------------|----------|
| **S1** | HOM, SET, SYS, UID | 15 | K1 (partial), K5 (DDD) | P0 — Foundation |
| **S2** | ACC, CAS, CFN, DAT | 31 | K2 (Valuation, Corp Finance, Accounting) | P0 — Core Financial |
| **S3** | PFL, ANL, SEC, ORD | 16 | K1 (Portfolio), K3 (Time-Series, Microstructure) | P0 — Investment |
| **S4** | APA, FRM, GOV, TAX, TSX | 19 | K2 (Accounting), K3 (ML), Policy (TAX/GOV) | P1 — Supporting |
| **S5** | AUTH | 1 | K5 (DDD Auth patterns) | P0 — Platform |

### 6.4 Key Redesign Focus Areas (Per SCREEN_DISPOSITION_MATRIX.md)

| Context | Disposition | Required Action |
|---------|-------------|-----------------|
| **ORD** | REWORK (M-01 HIGH) | Redesign domain semantics — distinct from runtime `ffr` |
| **CFN** | SPLIT (M-06 → P5) | Defer: re-derive ALGO↔SPEC first (M-13) |
| **DAT** | MERGE (200–202 → 001/002) | Consolidate duplicate screens |
| **ACC/CAS** | SoT Alignment (D-01) | CAS owns cash metrics; ACC = movement/breach view |
| **FRM/CFN** | SoT Alignment (D-04) | FRM owns formula config; CFN references FRM catalog |
| **TSX** | REVIEW (001/002) | Matrix/heatmap screens need shared matrix primitive (P3) |
| **GOV** | REWORK (002 thin) | Expand GOV-002 beyond thin spec |
| **SYS** | Tier-3 Tokens (103–106) | Migrate to design token system |

### 6.5 API Contract Definition (Per Screen)

Each screen must have explicit API contracts in SPEC §7:

```
GET /api/{context}/{screen}/{id}     → Query DTO
POST /api/{context}/{screen}         → Command DTO
PUT /api/{context}/{screen}/{id}     → Update DTO
DELETE /api/{context}/{screen}/{id}  → Void
POST /api/{context}/{screen}/{id}/export?format=pdf|excel → Binary
```

**Contract Artifacts:** OpenAPI 3.0 spec per context in `uk.fn/fn.ctx/{context}/api/`

### 6.6 Quality Gates (Per Screen Batch)
- [ ] All 87 SPEC.md pass validator (7/7)
- [ ] entity/design.md exists for every screen (or documented DOMAIN_GAP)
- [ ] domain/design.md has §1–§10 complete with book evidence
- [ ] API contracts defined with DTOs and error responses
- [ ] §36A traceability: ≥10 rows, all DTO fields filled
- [ ] §36B checklist: 14/14 PASS
- [ ] §36D Damodaran BC Mapping: ≥5 mappings per screen
- [ ] I18N: ≥15 keys with screen prefix, vi/en parity
- [ ] Evidence audit (s13) PASS for domain changes

---

## 7. WORKSTREAM 3 — PRODUCTION ENGINEERING

### 7.1 Objective
Implement production Backend (uk.core, uk.fn/fn.ctx) + Frontend (uk.fn/fn.web) with real API integration, no mock data in production paths.

### 7.2 Implementation Sequence Per Screen

```
1. BE: Domain Service + Repository in uk.fn/fn.ctx/{context}/
2. BE: API Endpoint in uk.core/application/web/api/{context}/
3. BE: Unit tests (pytest) — domain logic, validation, edge cases
4. BE: Integration tests — API contract compliance
5. FE: ViewModel ({screenId}.a.vm.ts) with real API calls (no mock)
6. FE: Vue Component (index.vue) — production quality, not prototype
7. FE: Styles ({screenId}.a.style.css) — design tokens only
8. FE: i18n bundles (vi.json, en.json) — synced from SPEC §13
9. FE: Unit tests (.vm.test.ts) — ViewModel logic
10. FE: Component tests (index.test.vue) — UI interactions
11. Integration: FE ↔ BE contract test (Pact or similar)
12. Register in programs.json + navigation tree
13. Run validation gates (type-check, pytest, vitest, sync)
14. Evidence audit (s13)
```

### 7.3 Production Quality Gates (Per Screen)

| Gate | Command | Pass Criteria |
|------|---------|---------------|
| **Type-check** | `vue-tsc -p build/typescript/ts-config-view.json` | 0 errors for screen |
| **BE Unit Tests** | `pytest uk.core -k {context}` | No new failures vs 317/12 baseline |
| **FE Unit Tests** | `npx vitest run {context}/{nnn}/a` | All PASS |
| **Sync Codegen** | `node build/cli/uk.cjs sync` | Types/screens count increases correctly |
| **i18n Audit** | Custom script | vi/en key parity, no dev shorthand |
| **Evidence Audit** | `s13-evidence-audit` | Git diff matches report, commands exit 0 |
| **uk.vue Compliance** | Custom lint | All components from uk.vue, tokens from --uk-app-* |
| **uk.core Compliance** | Custom lint | Domain services in fn.ctx, API in uk.core, no logic in views |

### 7.4 Batch Execution Plan (Production Screens)

| Batch | Contexts | Screens | Pre-req | Target |
|-------|----------|---------|---------|--------|
| **P1** | HOM, SET, SYS, UID | 15 | S1 complete | Foundation screens |
| **P2** | ACC, CAS | 11 | S2 complete (ACC/CAS) | Core financial |
| **P3** | CFN, DAT | 20 | S2 complete (CFN/DAT), M-13 resolved | Valuation + Data |
| **P4** | PFL, ANL | 8 | S3 complete | Investment |
| **P5** | SEC, ORD | 7 | S3 complete | Securities + Orders |
| **P6** | APA, FRM, TAX | 11 | S4 complete | Supporting |
| **P7** | GOV, TSX | 10 | S4 complete | Governance + Treasury |
| **P8** | AUTH | 1 | S5 complete | Platform |

### 7.5 Critical Technical Requirements (Enforcing Standards)

#### Backend (uk.core + uk.fn/fn.ctx) — uk.core Standards Mandatory
- Django REST Framework for API endpoints in `uk.core/application/web/api/{context}/`
- Domain services in `uk.fn/fn.ctx/{context}/domain/service/` — **pure, stateless, injectable**
- Repositories in `uk.fn/fn.ctx/{context}/domain/repository/` — interface + Django impl
- Entities/VO/Enums in `uk.fn/fn.ctx/{context}/domain/model/` — pydantic/dataclasses
- Application services in `uk.fn/fn.ctx/{context}/application/` — orchestration only
- Pytest with fixtures for domain logic testing
- No mock data in production endpoints — test fixtures only in `tests/`
- Authentication via `uk.core.application.web.auth` (JWT)
- Permissions via `uk.core.application.web.permission` (RBAC from SYS-104)
- Error handling via `uk.core.application.web.exceptions` (domain exception → HTTP)

#### Frontend (uk.fn/fn.web) — uk.vue Components Mandatory
- Vue 3 + TypeScript + Composition API
- **All UI from uk.vue components** — no raw HTML interactive elements
- **All tokens from `--uk-app-*`** — no local CSS custom properties
- ViewModel pattern: `@Bean` + `ScreenModel` + `getModel('SCREEN_ID')`
- Real API calls via `@common/api` client (from uk.vue) — no mock in production
- State machine per SPEC §9 (INITIAL/LOADING/LOADED/ERROR/EMPTY + screen-specific)
- i18n keys from SPEC §13 bundles via `useI18n()` composable (vi/en parity mandatory)
- Composables: `useLanguage()`, `useNavigation()`, `useToast()`, `useConfirm()` from uk.vue

#### ML Algorithm Integration — DDD Compliant
- ML Domain Services in `uk.fn/fn.ctx/{context}/domain/service/` (e.g., `VolatilityPredictionService`)
- Feature VOs in `uk.fn/fn.ctx/{context}/domain/model/` (e.g., `TimeSeriesFeatures`)
- Model Entities in `uk.fn/fn.ctx/{context}/domain/model/` (e.g., `MLModel` with versioning)
- Training Application Services in `uk.fn/fn.ctx/{context}/application/`
- Inference API in `uk.core/application/web/api/{context}/` → Domain Service
- Explainability via UID-001 integration for all financial ML outputs

#### Integration
- Programs registration: `uk.fn/fn.web/.../view/_registry/programs.json`
- Navigation: `uk.core/application/web/navigation/navigation_tree_builder.py`
- Sync codegen must discover all production screens automatically

---

## 8. CROSS-WORKSTREAM DEPENDENCY MATRIX

| Workstream | Depends On | Blocks | Sync Point |
|------------|------------|--------|------------|
| WS1 (Book Research) | — | WS2 (S2–S5), WS3 (all) | K1 done; K2–K5 before corresponding S-batches |
| WS2 (Domain/SPEC) | WS1 (per batch) | WS3 (all) | S-batch complete before P-batch starts |
| WS3 (Production) | WS2 (per batch) | — | P-batch starts after S-batch acceptance |

**Parallelism:** WS1 K-batches can run ahead. WS2 S-batches can overlap if domain dependencies allow. WS3 P-batches strictly sequential per domain dependency.

---

## 9. EVIDENCE & DOMAIN GAP MANAGEMENT

### 9.1 Evidence States (Mandatory per Artifact)

| State | Meaning | Usage |
|-------|---------|-------|
| **VERIFIED** | Official source + page + extracted formula/rule | Production code, SPEC references |
| **DERIVED** | Computed from VERIFIED sources | Intermediate calculations |
| **FINANCIAL_REFERENCE** | Damodaran/Industry standard + location | Cross-check only |
| **MOCK** | Placeholder for development only | NEVER in production |
| **UNVERIFIED** | Extracted but not yet validated | Backlog only |
| **DOMAIN_GAP** | Known missing knowledge | Register with impact assessment |
| **UNKNOWN** | Not yet researched | Backlog |

### 9.2 Domain Gap Register (Living Document)

Location: `.claude/work/evidence/DOMAIN_GAP_REGISTER.md`

| Gap ID | Domain | Screens Affected | Impact | Resolution Plan |
|--------|--------|------------------|--------|-----------------|
| GAP-001 | Tax Policy | TAX-001, TAX-002, ACC-002/c | TNCN rate, wash sale, holding term | Download 91/2014/TT-BTC (P0) |
| GAP-002 | VAS Framework | GOV-001, CAS-003, ACC | Compliance, cash flow format | Download QĐ 149/2001, TT 200/2014 |
| GAP-003 | Cost of Capital | CFN-001, FRM, TAX | WACC, discount rates | Download QĐ 206/2003 |
| GAP-004 | Order Semantics | ORD-001, ORD-002 | M-01 design intent vs runtime | Document as design intent (CLOSED) |
| GAP-005 | Portfolio ↔ Valuation | PFL, CFN, ANL | Beta, ERP, Rf shared kernel | Define anticorruption layer |

**Rule:** No DOMAIN_GAP silently closed. Every gap must have: resolution, evidence, or explicit acceptance with risk documented.

### 9.3 Evidence Audit (s13) — Mandatory Per Batch

- Verify git diff matches reported changes
- Verify all commands have exit code 0
- Verify checklist items actually ticked (not just reported)
- Reject any "hallucination pass" — fabrication detected = FAIL
- Output: PASS/FAIL with evidence links

---

## 10. DELIVERABLES — PLAN V3 ARTIFACTS

The following documents will be created in `.kilo/plans/`:

| # | Document | Purpose |
|---|----------|---------|
| 1 | **Master Production Migration Plan V3** (this file) | Single source of truth |
| 2 | **Screen Inventory & Production Mapping** | 72 groups → production paths, status, dependencies |
| 3 | **Book Research & Domain Ingestion Matrix** | 16 books → chunks → concepts → contexts → screens |
| 4 | **Domain–SPEC–API–BE–FE Traceability Matrix** | End-to-end traceability per screen |
| 5 | **Batch Execution Roadmap** | K1–K5, S1–S5, P1–P8 with dates, owners, gates |
| 6 | **Dependency & Domain Gap Register** | Living register with resolution tracking |
| 7 | **Production Acceptance Criteria** | Per-screen and per-batch gates |
| 8 | **Testing & Evidence Audit Strategy** | s13 integration, pytest/vitest/sync gates |
| 9 | **Decision Log & Checkpoint Template** | Format for batch checkpoints |

**Cross-linking:** All documents reference each other by ID. No duplication.

---

## 11. IMMEDIATE NEXT ACTIONS (Planning Phase Only)

### 11.1 Complete Plan V3 Artifacts
- [ ] Create Screen Inventory & Production Mapping (from REGISTRY.md + MATRIX.md)
- [ ] Create Book Research & Domain Ingestion Matrix (from BOOK_INVENTORY.md + BR docs)
- [ ] Create Domain–SPEC–API–BE–FE Traceability Matrix (from SPEC §7 + domain designs)
- [ ] Create Batch Execution Roadmap (with dependency graph)
- [ ] Create Dependency & Domain Gap Register (from GAP_REGISTRY + POLICY_REGISTRY)
- [ ] Create Production Acceptance Criteria (per screen + batch)
- [ ] Create Testing & Evidence Audit Strategy (integrate s13)
- [ ] Create Decision Log & Checkpoint Template

### 11.2 Validate Plan Completeness
- [ ] All 72 screen groups accounted for
- [ ] All 16 books mapped to contexts
- [ ] All 18 bounded contexts have domain ownership
- [ ] All domain gaps registered with owners
- [ ] Batch dependencies form valid DAG (no cycles)
- [ ] Quality gates measurable and automatable
- [ ] uk.vue component coverage mapped per screen
- [ ] uk.core pattern compliance verified per context
- [ ] ML algorithm domains identified with DDD placement

### 11.3 Stakeholder Review
- [ ] Present Plan V3 for approval
- [ ] Resolve open questions from Plan V2 (§7):
  1. Batch order confirmation (S1→S2→S3→S4→S5 / P1→P8)
  2. BE edit scope confirmed (uk.core + uk.fn/fn.ctx editable)
  3. AUTH-001 provisioning scope (M-03)

---

## 12. OPEN QUESTIONS FOR STAKEHOLDER CONFIRMATION

| # | Question | Recommendation |
|---|----------|----------------|
| 1 | **Batch Priority:** Proceed S1 (HOM, SET, SYS, UID) → S2 (ACC, CAS, CFN, DAT) → S3 (PFL, ANL, SEC, ORD) → S4 (APA, FRM, GOV, TAX, TSX)? | YES — follows domain dependency (Foundation → Core Financial → Investment → Supporting) |
| 2 | **CFN Split (M-06):** Defer to P5 as per WP6 decision? | YES — re-derive ALGO↔SPEC first (M-13) |
| 3 | **ORD Semantics (M-01):** Keep as design intent, distinct from runtime `ffr`? | YES — CLOSED per WP6, documented in domain/DOMAIN_REVALIDATION.md |
| 4 | **AUTH-001:** Provision domain + i18n prefix `AUTH001_N`? | YES — per M-03, but SPEC needs §36A ≥10 rows first |
| 5 | **DAT Merge (200–202 → 001/002):** Execute in S2 batch? | YES — per DISPOSITION_MATRIX MERGE decision |
| 6 | **ACC/CAS SoT (D-01):** CAS owns cash metrics, ACC = movement view? | YES — per WP6 decision |
| 7 | **FRM/CFN SoT (D-04):** FRM owns formula config, CFN references catalog? | YES — per WP6 decision |
| 8 | **uk.vue Coverage:** Confirm all 72 screens can be built from existing uk.vue components? | NEEDS AUDIT — map each screen's UI to uk.vue component inventory |
| 9 | **ML Algorithm Scope:** Which ML algorithms in K3 (Advances in ML, Algorithmic Trading) are priority for production? | RECOMMEND: TSX forecasting (ARIMA/GARCH), FRM model registry, ANL risk models first |

---

## 13. SUCCESS CRITERIA FOR PLAN V3

Plan V3 is **implementation-ready** when:

1. ✅ All 9 deliverable documents created and cross-linked
2. ✅ All 72 screen groups mapped to production paths with status
3. ✅ All 16 books mapped to bounded contexts with evidence
4. ✅ All domain gaps registered with resolution plans
5. ✅ Batch roadmap forms valid DAG with measurable gates
6. ✅ Acceptance criteria are automatable (type-check, pytest, vitest, sync, s13)
7. ✅ Open questions resolved with stakeholder sign-off
8. ✅ Evidence audit strategy integrated (s13 mandatory per batch)
9. ✅ uk.vue component inventory mapped to screen requirements
10. ✅ uk.core pattern compliance checklist defined per context
11. ✅ ML algorithm DDD placement documented for K3/K4 contexts

---

## 14. APPENDIX: KEY REFERENCE PATHS

| Artifact | Path |
|----------|------|
| Screen Registry | `.claude/screens/SCREEN_MASTER/REGISTRY.md` |
| Screen Disposition | `.claude/screens/SCREEN_MASTER/SCREEN_DISPOSITION_MATRIX.md` |
| Screen Status Matrix | `.claude/screens/SCREEN_MASTER/MATRIX.md` |
| Master TODO | `.claude/archive/history/MASTER_TODO.md` |
| Policy Registry | `.claude/archive/docs/policy/01_POLICY_REGISTRY.md` |
| Domain Design (K1) | `.claude/domain/design.md` |
| Book Inventory | `.claude/work/evidence/book-research/BOOK_INVENTORY.md` |
| Evidence Registry | `.claude/work/evidence/book-research/evidence-registry.md` |
| Production Views | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/` |
| Backend Core | `uk.core/` |
| Financial Context | `uk.fn/fn.ctx/` |
| Programs Registry | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json` |
| Navigation Tree | `uk.core/application/web/navigation/navigation_tree_builder.py` |
| **uk.vue Components** | `uk.vue/src/main/webapp/components/` |
| **uk.vue Tokens** | `uk.vue/src/main/webapp/lib/nittsu/ui/style/sass/` |
| **uk.vue Composables** | `uk.vue/src/main/webapp/composables/` |
| **uk.core API Patterns** | `uk.core/application/web/api/` |
| **uk.core Auth/Permission** | `uk.core/application/web/auth/`, `permission/` |

---

**Plan V3 Status:** DRAFT — Awaiting stakeholder review of open questions (§12) and completion of 9 deliverable artifacts.

**Next Step:** Resolve open questions → Complete all 9 deliverables → Stakeholder sign-off → Switch to implementation-capable agent for Batch S1/K2 execution.