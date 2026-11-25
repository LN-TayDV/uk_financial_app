# Production Migration Plan V4 — Finora Architecture-Verified Full Production Implementation

**Repository:** `C:\Users\PC\Documents\AI_project\uk_financial_app`  
**Date:** 2026-11-25  
**Status:** PLANNING — No implementation in this phase  
**Mode:** Read-only analysis, verification, and planning only

---

## 1. EXECUTIVE SUMMARY

This plan defines the complete, architecture-verified roadmap to transform all **87 SPEC.md screens (72 unique screen groups across 18 bounded contexts)** into production-ready applications with real backend APIs, domain-verified business logic, and evidence-audited implementations.

**Core Principle (Mandatory Sequence):**
```
Book Research → Domain Research → Entity Model → Data → Calculation → Analytics → SPEC → API Contract → BE → FE → Integration → Tests
```

**Critical Corrections from V2/V3:**
| V2/V3 Assumption | V4 Verified Reality | Correction |
|------------------|---------------------|------------|
| `uk.core` handles context business logic | `uk.core` = shared Django lib only (`nts.arc`, `application`) | BE business logic ONLY in `uk.fn/fn.ctx/{context}/` |
| `uk.fn/fn.web/view/` is empty | 3 screens already promoted (ACC005, APA001, ANL001) | Track promoted screens separately |
| All 87 SPECs equal priority | 22 KEEP, 38 REWORK, 5 MERGE, 5 SPLIT, 1 DELETE, 5 REVIEW | Use SCREEN_DISPOSITION_MATRIX.md as priority source |
| HTML mocks → production | HTML mocks = reference only, NOT implementation blueprint | Production from SPEC + domain artifacts only |
| 72 groups / 87 variants hardcoded | Verified: 72 groups, 87 SPECs, 18 contexts | Use actual filesystem inventory |

**Three Workstreams (Sequential Dependencies):**
```
WORKSTREAM 1: BOOK RESEARCH & DOMAIN ENGINEERING (K1–K5)
    ↓ Delivers: CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH, evidence
WORKSTREAM 2: DOMAIN & SPEC REDESIGN (S1–S5)
    ↓ Delivers: Updated SPEC.md, entity/design.md, domain/design.md, API contracts
WORKSTREAM 3: PRODUCTION ENGINEERING (P1–P13)
    ↓ Delivers: BE endpoints, FE production views, integration tests, evidence audit
```

---

## 2. VERIFIED REPOSITORY ARCHITECTURE MAP

### 2.1 Backend Ownership — `uk.fn/fn.ctx/{context}/`

**Verified Structure (FFR Example):**
```
uk.fn/fn.ctx/ffr/
├── ac/              # Adapters (external interfaces)
├── app/             # Application Services (orchestration)
│   ├── account/
│   ├── cashflow/
│   └── find/
├── dom/             # Domain Layer (domain services, VOs, enums, repository interfaces)
│   ├── account/
│   ├── cashflow/
│   ├── instrument/
│   ├── order/
│   ├── portfolio/
│   ├── risk/
│   └── valuation/
├── infra/           # Infrastructure — entities + repo impls per domain
│   ├── account/     # account entities + repo impls
│   ├── cashflow/    # cashflow entities + repo impls
│   ├── instrument/
│   └── order/
├── pub/             # Public API for other contexts (interfaces only)
├── pubimp/          # Public implementation
└── ws/              # Web Services / API Endpoints
    ├── account/
    ├── apar/
    ├── cashflow/
    ├── datahub/
    └── order/
```

**FML Context (Verified):**
```
uk.fn/fn.ctx/fml/
├── app/
├── dom/
│   ├── dat/
│   ├── econometrics/
│   ├── formula/
│   ├── insight/
│   └── service/
├── infra/
├── pub/
├── pubimp/
└── ws/
```

**Ownership Rules (Mandatory):**
- `uk.fn/fn.ctx/{context}` owns and implements ALL business logic for that context
- `uk.core` provides ONLY: `nts.arc` (architecture framework), `application` (thin Django host), shared infrastructure
- NO domain/business logic in `uk.core` for any context
- NO cross-context ownership transfer
- `uk.core/application/web/api/` = generic infrastructure endpoints only (i18n, navigation, language, jobs, platform compat)

### 2.2 Frontend Ownership — `uk.fn/fn.web/`

**Production View Path (Verified):**
```
uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/
├── acc/
│   ├── 001/a/  (prototype only)
│   ├── 002/a/  (prototype only)
│   ├── 003/a/  (prototype only)
│   └── 005/a/  ✅ PROMOTED (vm.ts, index.vue, vm.test.ts, style.css)
├── anl/
│   └── 001/a/  ✅ PROMOTED (vm.ts, index.vue, vm.test.ts, style.css)
├── apa/
│   └── 001/a/  ✅ PROMOTED (vm.ts, index.vue, vm.test.ts, style.css + i18n/)
├── auth/001/a/
├── cas/102/a/
├── dat/001–202/a/
├── frm/001–102/a/
├── gov/001–002/a/
├── hom/001/a/
├── ord/001–002/a/
├── pfl/001–002/a-f/
├── sec/001–003/a/
├── set/001–004/a/
├── sys/101–106/a/
├── tax/001–002/a/
├── tsx/001–102/a/
├── uid/001–002/a/
└── _registry/
    └── programs.json  (78 entries)
```

**Production View Files Per Screen:**
- `{screenId}.a.vm.ts` — ViewModel (ScreenModel + @Bean, real API calls, NO mock)
- `index.vue` — Template only (binds to vm exports)
- `{screenId}.a.vm.test.ts` — Vitest unit tests
- `{screenId}.a.style.css` — Design tokens only (`--uk-app-*`)
- `i18n/vi.json`, `i18n/en.json` — i18n bundles

**ViewModel Convention (Verified from ACC005):**
```typescript
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
// Types from SPEC §7 (DTOs)
// I18N_VI, I18N_EN inline (vi/en parity mandatory)
// ScreenModel class with: state, query, load(), saveCreate(), saveEdit(), etc.
// Exports: t, formatTemplate, categoryLabel, statusLabel, statusMark, CATEGORIES
// Mock data store (LOCKED_V2 fixture) — REPLACED by real API in production
```

### 2.3 Shared UI Components — `uk.vue/`

**Verified Inventory (180+ components from `registry.ts`):**

| Category | Components | Usage Rule |
|----------|------------|------------|
| **Buttons** | NtsButton, NtsButtonLink, NtsButtonFunctional, NtsButtonSchedule, NtsDropdownContent, NtsLegendButton, NtsLinkButton, NtsSwitchButton, NtsTableButton, NtsUpDown | ALL interactive buttons |
| **Forms** | NtsCheckbox, NtsColorPicker, NtsComboBox, NtsDatePicker, NtsDateRangePicker, NtsDateTimePairEditor, NtsDateTimePairRangeEditor, NtsFormLabel, NtsMonthDays, NtsMultiCheckbox, NtsMultilineEditor, NtsNumberEditor, NtsRadioBox, NtsRadioBoxGroup, NtsSlider, NtsTextEditor, NtsTimeEditor, NtsTimeWithDayEditor | ALL form inputs |
| **Layout** | NtsAccordion, NtsAccordionItem, NtsFixedTable, NtsLet, NtsPanel, NtsSidebar, NtsSortable, NtsTabPanel, NtsTabRounded, NtsWidget, NtsWidgetContent, NtsWidgetTitle, NtsWizard | Page structure |
| **Lists/Trees** | NtsListBox, NtsListboxHiring, NtsSwapList, NtsTreeView, NtsTreeDragDrop, NtsTreeGridView | Data display |
| **Dialog/Feedback** | NtsDialog, NtsModal, NtsErrorDialog, NtsErrorButton, NtsIcon, NtsNotification, NtsSvgIcon | User interaction |
| **Charts/Grids** | NtsChart, NtsGrid, NtsGridList, NtsTGrid, NtsFixedTable | Data visualization |
| **Layout Shells** | UiContents, UiFloating, UiFunctionBar, UiHeader, UiHeaderMegaMenu, UiKibanLayout, UiMasterLayout, UiMasterNotification, UiPgName, UiScreenErrorPopup | App layout |
| **Search/Misc** | NtsSearchBox, NtsFileUpload, NtsMultiFileUpload, NtsPdfPreview, NtsImageEditor, NtsFunctionPanel, NtsHelpButton, NtsUserGuide, NtsCharsetSetting, NtsPrettify | Utilities |

**Mandatory Rules:**
- ALL production screens MUST compose from uk.vue components
- NO raw `<button>`, `<input>`, `<select>`, `<table>` for interactive controls
- Design tokens ONLY from `--uk-app-*` (uk.vue sass)
- Composables: `useLanguage`, `useNavigation`, `useI18n`, `useToast`, `useConfirm` from uk.vue

### 2.4 Screen Specification Structure — `.claude/screens/{CTX}/{NNN}/{variant}/`

**Verified Structure (Per Variant):**
```
.claude/screens/{CTX}/{NNN}/{variant}/
├── SPEC.md              # 14 sections: Purpose, UserStory, Entry, Layout, Fields, Actions, API/DTO, Empty/Error, StateMachine, §36A, §36B, DamodaranBC, I18N, Links
├── domain/
│   ├── design.md        # Bounded context, domain events, concepts, services, data lineage, traceability
│   ├── service/         # Domain service definitions
│   └── usecase/         # Use case specifications
├── entity/
│   └── design.md        # Entities, VOs, Enums, Relationships, Invariants, Data Source
└── i18n/
    ├── vi.json          # Vietnamese keys with screen prefix (e.g., ACC001_1)
    └── en.json          # English keys (parity mandatory)
```

**All 87 SPECs Verified Complete (MATRIX.md 2026-11-15):**
- 87/87 PASS structural validator (all 14 sections present)
- 72/72 screen groups
- 4/87 pilot strict-review (§4.8/§4.9): APA001, ANL001, ACC005, CFN003
- 83 remaining = backlog U-7

---

## 3. COMPLETE SCREEN & VARIANT INVENTORY (Verified from Filesystem)

### 3.1 By Context (18 Contexts, 72 Groups, 87 SPECs)

| Context | Groups | Variants | SPEC Files | Priority | Notes |
|---------|--------|----------|------------|----------|-------|
| **HOM** | 1 (001) | 1 | 1 | P0 | Hub screen |
| **PFL** | 2 (001, 002) | 7 | 7 | P0 | Portfolio core |
| **SEC** | 3 | 4 | 4 | P0 | Securities |
| **ORD** | 2 | 3 | 3 | P0 | **M-01 HIGH REWORK** |
| **ACC** | 6 | 8 | 8 | P0 | Cash flow + accounts |
| **TAX** | 2 | 4 | 4 | P1 | Tax |
| **ANL** | 2 | 2 | 2 | P1 | Analytics |
| **SET** | 4 | 7 | 7 | P2 | Settings |
| **APA** | 5 | 5 | 5 | P0 | Accounts receivable |
| **CAS** | 5 | 5 | 5 | P0 | **D-01 SoT owner** |
| **CFN** | 6 | 6 | 6 | P0 | **M-06 SPLIT→P5** |
| **DAT** | 14 | 14 | 14 | P0 | **MERGE 200–202→001/002** |
| **FRM** | 4 | 4 | 4 | P1 | **D-04 FRM owns formulas** |
| **GOV** | 2 | 2 | 2 | P0 | **002 thin → REWORK** |
| **SYS** | 6 | 6 | 6 | P2 | **103–106 Tier-3 tokens** |
| **TSX** | 8 | 8 | 8 | P1 | **Matrix primitive needed** |
| **UID** | 2 | 2 | 2 | P2 | UI components |
| **AUTH** | 1 | 1 | 1 | P0 | **M-03 REGISTER** |

### 3.2 Disposition Matrix (SCREEN_DISPOSITION_MATRIX.md — WP6 Closed Gates)

| Disposition | Count | Screens | Action |
|-------------|-------|---------|--------|
| **KEEP** | 22 | PFL002(c,d), SEC001/003, ACC005/101/102, CAS001, TAX001/002, FRM001/002, GOV001, HOM001, SET001, SYS101/102, UID001/002 | Provision → production |
| **REWORK** | 38 | PFL001/002(a,b,e,f), SEC002(b), ORD001/002, ACC001/002/003, ANL001/002, APA001, CAS002/003/101/102, GOV002, HOM001, SET002/003/004, SYS103–106, TSX002b/003 | Fix layout/control/domain |
| **MERGE** | 5 | DAT200–202 → DAT001/002, ACC001↔CAS001 metrics | Consolidate |
| **SPLIT** | 5 | CFN001–004 → separate layouts | Defer to P5 (M-13 first) |
| **DELETE** | 1 | SYS107 (missing) | Remove from registry |
| **REVIEW** | 5 | AUTH001, TSX001b/c, DAT007, CFN102 | Decide later |

### 3.3 Current Production Status

| Screen | Production Files | Type-check | Notes |
|--------|------------------|------------|-------|
| ACC005_A | vm.ts, index.vue, vm.test.ts, style.css | ✅ PASS | P10 promoted |
| APA001_A | vm.ts, index.vue, vm.test.ts, style.css, i18n/ | ❌ TS ERRORS | 22 missing exports |
| ANL001_A | vm.ts, index.vue, vm.test.ts, style.css | ❌ TS ERRORS | 25 missing exports |
| All others | Prototype only (.claude/screens/prototype/) | N/A | Not promoted |

---

## 4. CONTEXT OWNERSHIP MATRIX (Verified)

| Context | Bounded Context Name | Backend Owner | FE Owner | SoT Metrics | Key Decisions |
|---------|---------------------|---------------|----------|-------------|---------------|
| **FFR** | Financial Reporting & Registry | `uk.fn/fn.ctx/ffr/` | `uk.fn/fn.web/view/*` | — | Cash flow, orders, instruments |
| **FML** | Financial Modeling & Analytics | `uk.fn/fn.ctx/fml/` | `uk.fn/fn.web/view/*` | — | Formulas, econometrics, insights |
| **ACC** | Cash Flow & Liquidity Mgmt | `uk.fn/fn.ctx/ffr/dom/cashflow` | `view/acc/` | **CAS owns** (D-01) | ACC = movement/breach view |
| **CAS** | Cash Flow Statement | `uk.fn/fn.ctx/ffr/dom/cashflow` | `view/cas/` | **CAS owns** (D-01) | SoT for cash metrics |
| **APA** | Accounts Receivable/Payable | `uk.fn/fn.ctx/ffr/ws/apar` | `view/apa/` | FFR | AR/AP aging |
| **PFL** | Portfolio Management | `uk.fn/fn.ctx/ffr/dom/portfolio` | `view/pfl/` | Portfolio Mgmt ctx | K1 books |
| **ANL** | Portfolio Analytics | `uk.fn/fn.ctx/fml/dom/insight` | `view/anl/` | Portfolio Mgmt | K1 + K3 |
| **SEC** | Securities | `uk.fn/fn.ctx/ffr/dom/instrument` | `view/sec/` | FFR | Price charts (SoT w/ TSX) |
| **ORD** | Order Management | `uk.fn/fn.ctx/ffr/dom/order` | `view/ord/` | **Design intent only** (M-01) | Distinct from runtime `ffr` |
| **CFN** | CFO Analytics | `uk.fn/fn.ctx/fml/dom/formula` | `view/cfn/` | **FRM owns formulas** (D-04) | CFN references FRM catalog |
| **FRM** | Formula/ML Registry | `uk.fn/fn.ctx/fml/dom/formula` | `view/frm/` | **FRM owns** (D-04) | Formula config SoT |
| **DAT** | Data Management | `uk.fn/fn.ctx/fml/dom/dat` | `view/dat/` | FML | Merge 200–202 |
| **TAX** | Tax | `uk.fn/fn.ctx/ffr/` | `view/tax/` | FFR | GAP-001 policy |
| **TSX** | Treasury/Time-Series | `uk.fn/fn.ctx/fml/dom/econometrics` | `view/tsx/` | FML | Matrix primitive P3 |
| **GOV** | Governance | `uk.fn/fn.ctx/ffr/` | `view/gov/` | FFR | GOV002 expand |
| **SET** | Settings | `uk.core` (shared) | `view/set/` | uk.core | Platform |
| **SYS** | System | `uk.core` (shared) | `view/sys/` | uk.core | Tier-3 tokens |
| **UID** | UI Components | `uk.vue` | `view/uid/` | uk.vue | Design system |
| **AUTH** | Authentication | `uk.core/application/web/auth` | `view/auth/` | uk.core | M-03 register |
| **HOM** | Home/Decision Center | `uk.fn/fn.ctx/ffr/` | `view/hom/` | FFR | Hub screen |

---

## 5. WORKSTREAM 1 — BOOK RESEARCH & DOMAIN ENGINEERING (K1–K5)

### 5.1 Verified Book Inventory (16 PDFs in `.claude/knowledge/books/pdf-raw/`)

| Batch | Books | Status | Target Contexts | Evidence Location |
|-------|-------|--------|-----------------|-------------------|
| **K1** | Modern Portfolio, Portfolio Optimization, Active Portfolio Management | ✅ DONE (BR-07–BR-13) | PortfolioManagement (PFL, ANL) | `.claude/domain/design.md`, BR-07–13 |
| **K2** | Financial Modeling (5th), Financial Modeling, Spreadsheet Modeling, Bodie/Kane/Marcus (Vietnamese) | ⚠️ PARTIAL (BR-01–06, 11–20, 31–49, 89–93) | Valuation (CFN), Corp Finance (ACC, CAS), Accounting (DAT) | `.claude/work/evidence/book-research/BR-*.md` |
| **K3** | Analysis of Financial Time Series (2), Advances in ML, Algorithmic Trading (Chan) | ⚠️ PARTIAL (BR-02-chan, BR-08-afml/tsay) | Time-Series/ML (TSX, FRM, ANL), Microstructure (SEC, ORD) | BR-02-chan, BR-08-afml/tsay |
| **K4** | Trading Exchanges (Microstructure) | ❌ NOT STARTED | Market Data (SEC, TSX), Order Execution (ORD) | — |
| **K5** | Domain-Driven Design, Excel eBook, Financial Analysis with Excel | ❌ NOT STARTED | DDD methodology, Tooling (FRM, DAT), Cross-cutting | — |

### 5.2 Mandatory Pipeline Per Book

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

### 5.3 Quality Gates Per Book

- [ ] TXT extract exists and is readable
- [ ] Concept map covers ≥90% of book chapters
- [ ] Every extracted concept has: Book + Chapter + Page evidence
- [ ] No concept silently dropped — either mapped to screen/domain or in backlog
- [ ] Cross-check with Damodaran s3 artifacts: CONFLICT or CONSISTENT documented
- [ ] Evidence audit (s13) PASS

### 5.4 Output Artifacts (Update in `.claude/archive/docs/excel/`)

- `CONCEPT_CATALOG.md` (updated)
- `DOMAIN_MAP.md` (updated)
- `RELATIONSHIP_GRAPH.md` (updated)
- `.claude/work/evidence/book-research/BR-XX-*.md` (evidence per book)

---

## 6. WORKSTREAM 2 — DOMAIN & SPEC REDESIGN (S1–S5)

### 6.1 Mandatory Per-Screen Process

```
1. Read current SPEC.md + entity/design.md + domain/design.md + usecases + i18n/
2. Cross-reference with WORKSTREAM 1 domain knowledge (book evidence)
3. Verify: Bounded Context, Entity, VO, Enum, Relationships, Business Rules, Use Cases
4. Complete/fix: Data Model, Calculations, Analytics, API Contracts
5. Redesign: Information Architecture, Tables, Matrices, Ledgers, Forms, Interactions
6. Update: SPEC.md (all 14 sections), entity/design.md, domain/design.md, i18n bundles
7. Document: Changes, rationale, evidence references
8. Run SPEC validator (7/7 PASS required)
```

### 6.2 Screen Batches (Aligned with Domain Dependencies)

| Batch | Contexts | Screens | Domain Dependency | Priority | Status |
|-------|----------|---------|-------------------|----------|--------|
| **S1** | HOM, SET, SYS, UID | 15 | K1 (partial), K5 (DDD) | P0 — Foundation | 🔲 NOT STARTED |
| **S2** | ACC, CAS, CFN, DAT | 31 | K2 (Valuation, Corp Finance, Accounting) | P0 — Core Financial | 🔲 NOT STARTED |
| **S3** | PFL, ANL, SEC, ORD | 16 | K1 (Portfolio), K3 (Time-Series, Microstructure) | P0 — Investment | 🔲 NOT STARTED |
| **S4** | APA, FRM, GOV, TAX, TSX | 19 | K2 (Accounting), K3 (ML), Policy (TAX/GOV) | P1 — Supporting | 🔲 NOT STARTED |
| **S5** | AUTH | 1 | K5 (DDD Auth patterns) | P0 — Platform | 🔲 NOT STARTED |

### 6.3 Key Redesign Focus Areas (Per SCREEN_DISPOSITION_MATRIX.md)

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
| **AUTH** | REGISTER (M-03) | Provision domain + i18n prefix `AUTH001_N` |

### 6.4 API Contract Definition (Per Screen — SPEC §7)

Each screen must have explicit API contracts:

```
GET    /api/{context}/{screen}/{id}     → Query DTO
POST   /api/{context}/{screen}          → Command DTO
PUT    /api/{context}/{screen}/{id}     → Update DTO
DELETE /api/{context}/{screen}/{id}     → Void
POST   /api/{context}/{screen}/{id}/export?format=pdf|excel → Binary
```

**Contract Artifacts:** OpenAPI 3.0 spec per context in `uk.fn/fn.ctx/{context}/api/`

### 6.5 Quality Gates Per Screen Batch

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

## 7. WORKSTREAM 3 — PRODUCTION ENGINEERING (P1–P13)

### 7.1 Implementation Sequence Per Screen (Mandatory)

```
1. BE: Domain Service + Repository in uk.fn/fn.ctx/{context}/dom/{domain}/
2. BE: Application Service in uk.fn/fn.ctx/{context}/app/{domain}/
3. BE: API Endpoint in uk.fn/fn.ctx/{context}/ws/{domain}/
4. BE: Unit tests (pytest) — domain logic, validation, edge cases
5. BE: Integration tests — API contract compliance
6. FE: ViewModel ({screenId}.a.vm.ts) with REAL API calls (NO mock)
7. FE: Vue Component (index.vue) — production quality, uk.vue components only
8. FE: Styles ({screenId}.a.style.css) — design tokens only (--uk-app-*)
9. FE: i18n bundles (vi.json, en.json) — synced from SPEC §13
10. FE: Unit tests (.vm.test.ts) — ViewModel logic
11. FE: Component tests (index.test.vue) — UI interactions
12. Integration: FE ↔ BE contract test
13. Register in programs.json + navigation tree
14. Run validation gates (type-check, pytest, vitest, sync)
15. Evidence audit (s13)
```

### 7.2 Production Quality Gates (Per Screen)

| Gate | Command | Pass Criteria |
|------|---------|---------------|
| **Type-check** | `vue-tsc -p build/typescript/ts-config-view.json` | 0 errors for screen |
| **BE Unit Tests** | `pytest uk.core -k {context}` | No new failures vs 317/12 baseline |
| **FE Unit Tests** | `npx vitest run {context}/{nnn}/a` | All PASS |
| **Sync Codegen** | `node build/cli/uk.cjs sync` | Types/screens count increases correctly |
| **i18n Audit** | Custom script | vi/en key parity, no dev shorthand |
| **Evidence Audit** | `s13-evidence-audit` | Git diff matches report, commands exit 0 |
| **uk.vue Compliance** | Custom lint | All components from uk.vue, tokens from --uk-app-* |
| **uk.core Compliance** | Custom lint | Domain services in fn.ctx, API in fn.ctx/ws, no logic in views |

### 7.3 Backend Standards (uk.fn/fn.ctx/{context}/) — MANDATORY

| Layer | Pattern | Location |
|-------|---------|----------|
| **API Endpoints** | Django REST Framework `APIView` / `ViewSet` + serializers | `uk.fn/fn.ctx/{context}/ws/` |
| **Domain Services** | Pure Python classes — business logic, rules, calculations | `dom/{domain}/service/` |
| **Repository Interfaces** | Abstract Base Classes (ABC) — contracts only | `dom/{domain}/repository.py` |
| **Value Objects / Enums** | Immutable dataclasses, enums — no identity | `dom/{domain}/` |
| **Entities (Aggregate Roots) + Repository Implementations** | Concrete entity classes + Django ORM/in-memory impls | `infra/{domain}/` |
| **Application Services** | Orchestration layer — coordinates domain services | `app/{domain}/` |
| **Authentication** | JWT via `uk.core.application.web.auth` | Standardized |
| **Permissions** | `uk.core.application.web.permission` (RBAC from SYS-104) | Context-aware |
| **Validation** | Pydantic models + custom validators in domain layer | Not in serializers |
| **Error Handling** | Domain exceptions → HTTP mapping in `uk.core/application/web/exceptions.py` | Consistent envelope |

**Prohibited:**
- Business logic in Django views/serializers → must be in domain services
- Raw SQL / Django ORM in API layer → must go through repositories (impl in `infra/{domain}/`)
- Repository implementations in `dom/` → must be in `infra/{domain}/`
- Entity implementations in `dom/` → must be in `infra/{domain}/`
- Mock data in endpoints → test fixtures only in `tests/`
- Ad-hoc permission checks → use centralized RBAC from SYS-104

### 7.4 Frontend Standards (uk.fn/fn.web) — MANDATORY

- Vue 3 + TypeScript + Composition API
- **All UI from uk.vue components** — no raw HTML interactive elements
- **All tokens from `--uk-app-*`** — no local CSS custom properties
- ViewModel pattern: `@Bean` + `ScreenModel` + `getModel('SCREEN_ID')`
- Real API calls via `@common/api` client (from uk.vue) — no mock in production
- State machine per SPEC §9 (INITIAL/LOADING/LOADED/ERROR/EMPTY + screen-specific)
- i18n keys from SPEC §13 bundles via `useI18n()` composable (vi/en parity mandatory)
- Composables: `useLanguage()`, `useNavigation()`, `useToast()`, `useConfirm()` from uk.vue

### 7.5 ML Algorithm Integration — DDD Compliant

| ML Component | DDD Placement | Rules |
|--------------|---------------|-------|
| **Prediction Models** | Domain Service (`*PredictionService`) in `dom/{domain}/service/` | Pure functions, no side effects, injectable |
| **Feature Engineering** | Value Object (`*Features`) + Factory in `dom/{domain}/model/` | Immutable, validated, versioned |
| **Training Pipelines** | Application Service (`*TrainingService`) in `app/{domain}/` | Orchestrates, not business logic |
| **Model Registry** | Entity (`MLModel`) + Repository interface in `dom/{domain}/repository.py` + Implementation in `infra/{domain}/` | Versioned, auditable, lineage tracked |
| **Inference API** | API Endpoint → Domain Service → Model Repository | Thin controller, thick domain |
| **Backtesting** | Domain Service (`BacktestService`) with Strategy pattern | Pluggable strategies, deterministic |
| **Risk Models** (VaR, CVaR, Stress Test) | Domain Service (`RiskModelService`) in `dom/{domain}/service/` | Financial reference verified (Damodaran) |

**Target Contexts for ML:**
- **TSX**: ARIMA, GARCH, LSTM for forecasting
- **FRM**: Model versioning, A/B testing, feature store
- **ANL**: Risk models, factor models, optimization
- **CFN**: DCF with ML-driven assumptions, scenario generation
- **SEC/ORD**: Execution algorithms, liquidity prediction
- **TAX**: Harvesting algorithms, lot selection strategies

---

## 8. BATCH DEPENDENCY ROADMAP

### 8.1 Workstream 1: Book Research (K1–K5)

| Batch | Duration | Depends On | Blocks | Deliverables |
|-------|----------|------------|--------|--------------|
| **K1** | ✅ DONE | — | S3 | PortfolioManagement domain |
| **K2** | 2 weeks | — | S2, S4 | Valuation, Corp Finance, Accounting concepts |
| **K3** | 2 weeks | — | S3, S4 | Time-Series, ML, Microstructure concepts |
| **K4** | 1 week | — | S3 (SEC, ORD) | Microstructure concepts |
| **K5** | 1 week | — | S1, S5 | DDD patterns, Excel tooling |

### 8.2 Workstream 2: Domain & SPEC Redesign (S1–S5)

| Batch | Duration | Depends On | Blocks | Screens |
|-------|----------|------------|--------|---------|
| **S1** | 2 weeks | K1, K5 | P1 | HOM, SET, SYS, UID (15) |
| **S2** | 3 weeks | K2 | P2 | ACC, CAS, CFN, DAT (31) |
| **S3** | 3 weeks | K1, K3 | P3 | PFL, ANL, SEC, ORD (16) |
| **S4** | 2 weeks | K2, K3, K4 | P4 | APA, FRM, GOV, TAX, TSX (19) |
| **S5** | 1 week | K5 | P5 | AUTH (1) |

### 8.3 Workstream 3: Production Engineering (P1–P13)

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
| **P9–P13** | Remaining REWORK/MERGE/SPLIT | 38 | P1–P8 + user approval | Incremental |

### 8.4 Parallelism Rules

- **WS1 K-batches**: Can run ahead in parallel (different books)
- **WS2 S-batches**: Can overlap if domain dependencies allow (S1→S2→S3→S4 sequential; S5 independent)
- **WS3 P-batches**: STRICTLY SEQUENTIAL per domain dependency (P1 before P2, etc.)
- **Agent Manager**: Can coordinate independent batches (e.g., K2 + K3 parallel; S1 screens parallel)

---

## 9. EVIDENCE & DOMAIN GAP MANAGEMENT

### 9.1 Evidence States (Mandatory Per Artifact)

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

**Location:** `.claude/work/evidence/DOMAIN_GAP_REGISTER.md`

| Gap ID | Domain | Screens Affected | Impact | Resolution Plan |
|--------|--------|------------------|--------|-----------------|
| GAP-001 | Tax Policy (91/2014/TT-BTC) | TAX-001/002, ACC-002/c | TNCN rate, wash sale, holding term | Download policy (P0) |
| GAP-002 | VAS Framework | GOV-001, CAS-003, ACC | Compliance, cash flow format | Download QĐ 149/2001, TT 200/2014 |
| GAP-003 | Cash Flow VAS 03 | CAS-003 | Format not verified | Verify with VAS standard |
| GAP-004 | WACC Cost of Capital | CFN-001, FRM, TAX | WACC, discount rates | Download QĐ 206/2003 |
| GAP-005 | Portfolio ↔ Valuation | PFL, CFN, ANL | Beta, ERP, Rf shared kernel | Define anticorruption layer |
| GAP-006 | Order Management Semantics | ORD-001/002 | M-01 CLOSED — design intent distinct from runtime `ffr` | Document as design intent |

**Rule:** No DOMAIN_GAP silently closed. Every gap must have: resolution, evidence, or explicit acceptance with risk documented.

### 9.3 Evidence Audit (s13) — Mandatory Per Batch

- Verify git diff matches reported changes
- Verify all commands have exit code 0
- Verify checklist items actually ticked (not just reported)
- Reject any "hallucination pass" — fabrication detected = FAIL
- Output: PASS/FAIL with evidence links

---

## 10. V2/V3 CORRECTION AND DECISION LOG

### 10.1 Systematic Comparison

| Old Requirement (V2/V3) | Actual Repository Evidence | Problem | Corrected Design (V4) | V4 Decision |
|-------------------------|---------------------------|---------|----------------------|-------------|
| `uk.core` handles context BE logic | `uk.core` = `nts.arc` + Django host only; FFR/FML have own `dom/app/ws` | Architecture violation | BE logic ONLY in `uk.fn/fn.ctx/{context}/` | **CORRECTED** |
| `uk.fn/fn.web/view/` empty | 3 screens promoted (ACC005, APA001, ANL001) with TS errors | False baseline | Track promoted screens separately; fix TS errors first | **CORRECTED** |
| 72 groups / 87 variants hardcoded | Verified via filesystem: 18 ctx, 72 groups, 87 SPECs | Assumption not verified | Use actual inventory from REGISTRY.md + MATRIX.md | **CORRECTED** |
| HTML mocks → production | HTML mocks in `.claude/screens/prototype/` only | Wrong implementation source | Production from SPEC + domain artifacts only | **CORRECTED** |
| All screens equal priority | Disposition: 22 KEEP, 38 REWORK, 5 MERGE, 5 SPLIT, 1 DELETE, 5 REVIEW | No prioritization | Use SCREEN_DISPOSITION_MATRIX.md as priority source | **CORRECTED** |
| CFN split in P4 | M-06 CLOSED at WP6: defer to P5, re-derive ALGO↔SPEC (M-13) first | Stale premise | CFN split → P5 after M-13 resolution | **CORRECTED** |
| ORD aligns with runtime `ffr` | M-01 CLOSED: ORD = design intent, distinct from runtime | Semantic confusion | Keep ORD as design intent; don't align to runtime | **CORRECTED** |
| ACC owns cash metrics | D-01 CLOSED: CAS owns cash metrics; ACC = movement view | Wrong SoT | CAS = SoT for cash metrics; ACC calls CAS | **CORRECTED** |
| CFN owns formulas | D-04 CLOSED: FRM owns formula config; CFN references FRM catalog | Wrong SoT | FRM = SoT for formulas; CFN consumes | **CORRECTED** |
| programs.json absent | programs.json EXISTS at `view/_registry/programs.json` (78 entries) | False claim | Use existing registry; sync via codegen | **CORRECTED** |
| No production BE tests | `pytest uk.core`: 317 passed / 12 pre-existing failures | Baseline exists | Maintain 317/12 baseline; no new failures | **VERIFIED** |

---

## 11. DELIVERABLES — PLAN V4 ARTIFACTS

The following documents will be created in `.kilo/plans/` (cross-linked, no duplication):

| # | Document | Purpose | Source |
|---|----------|---------|--------|
| 1 | **Master Production Migration Plan V4** (this file) | Single source of truth | This plan |
| 2 | **Verified Repository Architecture Map** | Backend/Frontend/Shared ownership, paths, conventions | §2 |
| 3 | **Complete Screen & Variant Inventory** | 72 groups, 87 SPECs, variants, status, disposition | §3, REGISTRY.md, MATRIX.md |
| 4 | **Context Ownership Matrix** | Bounded context → backend path → FE path → SoT metrics | §4 |
| 5 | **Shared UI Component Reuse Matrix** | uk.vue components mapped to screen UI requirements | §2.3, registry.ts |
| 6 | **Book Research & Domain Mapping Matrix** | 16 books → chunks → concepts → contexts → screens | §5, BR evidence |
| 7 | **Domain–Entity–SPEC Traceability Matrix** | End-to-end traceability per screen (§36A) | §6, SPEC §10 |
| 8 | **Screen–API–BE–FE Integration Matrix** | Screen → ViewModel → API Client → Contract → BE Endpoint → Domain → Data | §7 |
| 9 | **Batch Dependency Roadmap** | K1–K5, S1–S5, P1–P13 with dependencies, parallelism | §8 |
| 10 | **Quality Gate & Evidence Audit Strategy** | Per-screen/batch gates, s13 integration, acceptance criteria | §7.2, §9.3 |
| 11 | **Risk, Conflict & Domain Gap Register** | Living register with resolution tracking | §9.2, DECISIONS.md |
| 12 | **Implementation Checkpoint Template** | Format for batch checkpoints (evidence, gates, sign-off) | §8 |
| 13 | **V2/V3 Correction and Decision Log** | Systematic comparison with decisions | §10 |

---

## 12. IMMEDIATE NEXT ACTIONS (Planning Phase Only)

### 12.1 Complete Plan V4 Artifacts (This Phase)
- [ ] Create Verified Repository Architecture Map (from §2)
- [ ] Create Complete Screen & Variant Inventory (from §3, REGISTRY.md)
- [ ] Create Context Ownership Matrix (from §4)
- [ ] Create Shared UI Component Reuse Matrix (from §2.3, registry.ts)
- [ ] Create Book Research & Domain Mapping Matrix (from §5, BR evidence)
- [ ] Create Domain–Entity–SPEC Traceability Matrix (from §6, SPEC §10)
- [ ] Create Screen–API–BE–FE Integration Matrix (from §7)
- [ ] Create Batch Dependency Roadmap (from §8)
- [ ] Create Quality Gate & Evidence Audit Strategy (from §7.2, §9.3)
- [ ] Create Risk, Conflict & Domain Gap Register (from §9.2)
- [ ] Create Implementation Checkpoint Template
- [ ] Create V2/V3 Correction and Decision Log (from §10)

### 12.2 Validate Plan Completeness
- [ ] All 72 screen groups accounted for in inventory
- [ ] All 16 books mapped to bounded contexts with evidence
- [ ] All 18 bounded contexts have verified backend ownership
- [ ] All domain gaps registered with owners and resolution plans
- [ ] Batch dependencies form valid DAG (no cycles)
- [ ] Quality gates measurable and automatable (type-check, pytest, vitest, sync, s13)
- [ ] uk.vue component coverage mapped per screen type
- [ ] uk.fn/fn.ctx pattern compliance verified per context
- [ ] ML algorithm DDD placement documented for TSX, FRM, ANL, CFN, SEC, TAX

### 12.3 Resolve Open Questions (Stakeholder Confirmation Required)

| # | Question | V4 Recommendation |
|---|----------|-------------------|
| 1 | **Batch Priority:** Proceed S1 (HOM, SET, SYS, UID) → S2 (ACC, CAS, CFN, DAT) → S3 (PFL, ANL, SEC, ORD) → S4 (APA, FRM, GOV, TAX, TSX)? | YES — follows domain dependency (Foundation → Core Financial → Investment → Supporting) |
| 2 | **CFN Split (M-06):** Defer to P5 as per WP6 decision? | YES — re-derive ALGO↔SPEC first (M-13) |
| 3 | **ORD Semantics (M-01):** Keep as design intent, distinct from runtime `ffr`? | YES — CLOSED per WP6, documented in domain/DOMAIN_REVALIDATION.md |
| 4 | **AUTH-001:** Provision domain + i18n prefix `AUTH001_N`? | YES — per M-03, but SPEC needs §36A ≥10 rows first |
| 5 | **DAT Merge (200–202 → 001/002):** Execute in S2 batch? | YES — per DISPOSITION_MATRIX MERGE decision |
| 6 | **ACC/CAS SoT (D-01):** CAS owns cash metrics, ACC = movement view? | YES — per WP6 decision |
| 7 | **FRM/CFN SoT (D-04):** FRM owns formula config, CFN references catalog? | YES — per WP6 decision |
| 8 | **uk.vue Coverage:** Confirm all 72 screens can be built from existing uk.vue components? | NEEDS AUDIT — map each screen's UI to uk.vue component inventory |
| 9 | **ML Algorithm Scope:** Which ML algorithms in K3 are priority for production? | RECOMMEND: TSX forecasting (ARIMA/GARCH), FRM model registry, ANL risk models first |
| 10 | **P10 TS Errors:** Fix APA001/ANL001 missing exports before P11? | YES — blocking P11 regression verification |

---

## 13. SUCCESS CRITERIA FOR PLAN V4

Plan V4 is **implementation-ready** when:

1. ✅ All 13 deliverable documents created and cross-linked
2. ✅ All 72 screen groups mapped to production paths with verified status
3. ✅ All 16 books mapped to bounded contexts with page-level evidence
4. ✅ All domain gaps registered with resolution plans and owners
5. ✅ Batch roadmap forms valid DAG with measurable gates
6. ✅ Acceptance criteria are automatable (type-check, pytest, vitest, sync, s13)
7. ✅ Open questions resolved with stakeholder sign-off
8. ✅ Evidence audit strategy integrated (s13 mandatory per batch)
9. ✅ uk.vue component inventory mapped to screen requirements
10. ✅ uk.fn/fn.ctx pattern compliance checklist defined per context
11. ✅ ML algorithm DDD placement documented for K3/K4 contexts
12. ✅ Architecture ownership verified: NO business logic in `uk.core` for contexts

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
| Programs Registry | `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json` |
| Backend Core (shared) | `uk.core/` |
| Financial Context (FFR) | `uk.fn/fn.ctx/ffr/` |
| Financial Context (FML) | `uk.fn/fn.ctx/fml/` |
| **uk.vue Components** | `uk.vue/src/main/webapp/vue-ui/src/vue/` |
| **uk.vue Registry** | `uk.vue/src/main/webapp/vue-ui/src/vue/components/registry.ts` |
| **uk.vue Tokens** | `uk.vue/src/main/webapp/lib/nittsu/ui/style/sass/` |
| **uk.vue Composables** | `uk.vue/src/main/webapp/composables/` |
| **uk.fn/fn.ctx/ffr API** | `uk.fn/fn.ctx/ffr/ws/` |
| **uk.fn/fn.ctx/fml API** | `uk.fn/fn.ctx/fml/ws/` |
| Damodaran Artifacts | `.claude/archive/docs/excel/` (CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH, EXTRACTION_MATRIX) |

---

**Plan V4 Status:** DRAFT — Awaiting completion of 13 deliverable artifacts (§11) and stakeholder review of open questions (§12.3).

**Next Step:** Complete all 13 deliverables → Stakeholder sign-off on open questions → Switch to implementation-capable agent for Batch K2 + S1 execution.