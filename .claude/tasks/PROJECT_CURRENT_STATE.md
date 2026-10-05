# PROJECT CURRENT STATE
**Generated:** 2026-09-27
**Audit scope:** Full project discovery, frontend, backend, database, UK-HTML screens, rules/skills, cleanup

---

## PROJECT OVERVIEW

| Property | Value |
|---|---|
| **Name** | financial-app (UK monorepo) |
| **Stack** | Python (Django) + Vue/TypeScript |
| **CI/CD** | GitHub Actions (Ubuntu, Python 3.13 + Node 20) |
| **Forbidden** | `backend/` · `uk.be/` · Gradle/JDK |
| **Repository** | `uk.core/` (lib+host) · `uk.fn/` (FE+BE DDD) · `uk.vue/` (FE shell) · `packages/` |

---

## CURRENT ARCHITECTURE

### Layer structure
```
uk.core/           Python common lib + Django host (nts.arc, application)
  uk.fn/fn.ctx/   Feature BE DDD (depends on uk.core)
  uk.fn/fn.web/   FE views (uk.fn/**/view/**)
uk.vue/src/main/webapp/
  vue-ui/         Shared UI library (NitsUK chrome, nts-* components, grid)
  screen-runtime/ MVVM boot/routing
  view/           (legacy, nts.uk.fn.web FE views)
  (no uk.fn views here)
packages/cbm-model/ @financial-app/cbm-model v0.1.0 — CBM Excel→web pipeline
```

### API gateway
- FE dev proxy: `localhost:8085` → `localhost:8082`
- Endpoints: `/webapi/**` + `/nts.uk.fn.fn.web/webapi/**`

---

## FRONTEND STATUS

### Vue Application
- **Framework:** Vue 3 + TypeScript + Vite
- **Shell:** `uk.vue/src/main/webapp`
- **Routing:** Custom codegen routing (NO vue-router). ProgramsManager + @Bean → routing-graph.generated.ts (83 routes)
- **UI Library:** `vue-ui/` — 96 NitsUK control + shell components, ntsGrid, ntsModal, ECharts
- **Dev port:** :8085 (npm run dev)
- **Build:** `npm run build` (production)
- **Dev proxy:** Vite proxies `/nts.uk.fn.web/*` → Python :8082
- **Key devDependencies:** jquery, jquery-ui, pdfjs-dist, sass, happy-dom, @vue/test-utils
- **Note:** Screen runtime + screens live in `uk.vue/src/main/webapp/`. Actual screen modules live in `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/`. Build pipeline scans this via `screen-discovery/`.

### Vue File Count: 122 .vue total
- `vue-ui/src/` — 96 reusable components (Nts* controls, Ui* shells, grid, charts)
- `screen-runtime/src/` — 26 layout/dialog shells (AppPageLayout, AppDashboardLayout, etc.)

### Screen Modules (from `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/`)
16 top-level view modules, **162 screen pairs** (each has `index.vue` + `*.vm.ts`):

| Module | Screens | Status |
|---|---|---|
| APAR | APAR001~004, APAR101 | REAL — invoice/customer CRUD APIs wired |
| CBM | CBM000~006, CBM101 | REAL — cash flow models, CBM desk |
| CF | CF001~004, CF101~103 | REAL — cash flow actuals/forecast |
| CFO | CFO001~011, CFO101~104 | REAL — CFO analytics |
| DATA | DATA001~006, DATA002/3/4/6_B, DATA101~103 | REAL — financial data management |
| DEMO | DEMO001_A~O (15) | PROTOTYPE — demo catalog only |
| FORM | FORM101 | REAL — forms |
| FUNC | FUNC001, FUNC002 | REAL — formula browser + econometrics |
| GOV | GOV001 | REAL — period certification |
| HOME | HOME001 | REAL — home dashboard with insight pulse |
| SBIZ | SBIZ001~005, SBIZ009 | REAL — small business management |
| SYS | SYS101~106 | REAL — system settings |

### MOCK Data Screens (partial — FE loads mock, no real API)
sys/101, sys/103, sys/105, apar/101 (NCC side), cf/001/3/4/101/102/103, cf/_shared (hardcoded FX rate 25,000), cfo/006/102, data/004/101, gov/001

### REAL API Services
| API File | Endpoints | Status |
|---|---|---|
| `insight-api.ts` | 15 endpoints (bctc, periods, certify, dupont, zscore, cf/forecast, apar/aging, etc.) | REAL |
| `finance-formula-api.ts` | 10+ endpoints (catalog, evaluate, gordon-growth, npv, black-scholes, capm, etc.) | REAL |
| `econometrics-api.ts` | 6 endpoints (registry, eligibility, estimate, runs, quantify) | REAL |
| `invoice-api.ts` | 4 CRUD endpoints | REAL |
| `customer-api.ts` | 4 CRUD endpoints | REAL |
| `sbiz-api.ts` | 12 CRUD endpoints | REAL |
| `governance-api.ts` | 3 endpoints (periods, certify, reopen) | REAL |

### .generated/ HTML Files
NOT prototypes — auto-generated Vite dev server entry points (1 per screen, 65 total). Built by `build/codegen/`.

### Screen Inventory (in `.claude/screens/`)
42 screens across 18 context prefixes. Each screen has:
`SPEC.md` + `{ctx-nnn}.html` + `domain/design.md` + `entity/design.md` + `i18n/{en,vi}.json`

| Context | Screens | Priority | Status in REGISTRY |
|---|---|---|---|
| HOM | HOM-001 | P0 | ✅ Main done |
| PFL | PFL-001, PFL-002(a,b,c,d) | P0 | ✅ Done |
| SEC | SEC-001, SEC-002(a,b,c), SEC-003 | P0 | ✅ Done |
| ORD | ORD-001, ORD-002(a,b) | P0 | ✅ Done |
| ACC | ACC-001, ACC-002(a,b,c) | P0 | ✅ Done |
| TAX | TAX-001, TAX-002 | P1 | ✅ Done |
| ANL | ANL-001, ANL-002 | P1 | ✅ Done |
| SET | SET-001(a,b,c,d) | P2 | ✅ Done |
| APA | APA-001, APA-002, APA-101 | P0 | ⚠️ Legacy |
| CAS | CAS-001~003, CAS-101~102 | P0 | ⚠️ Legacy |
| CFN | CFN-001~004, CFN-101~102 | P0 | ⚠️ Legacy |
| DAT | DAT-001~006, DAT-101~103 | P0 | ⚠️ Legacy |
| FRM | FRM-001~002, FRM-101~102 | P1 | ⚠️ Legacy |
| GOV | GOV-001 | P0 | ⚠️ Legacy |
| SYS | SYS-101~107 | P2 | ⚠️ Legacy |
| TSX | TSX-001~003, TSX-101~102 | P1 | ⚠️ Legacy |
| UID | UID-001~002 | P2 | ⚠️ Legacy |

### UK-HTML Reference Files (`.claude/screens/uk-html/`)
13 standalone HTML pattern references (UK-design pattern library):
01-SET-UK, 02-INQUIRY-UK, 03-TAB-UK, 04-WIZARD-UK, 05-DASHBOARD-UK, 06-PAIR-UK, 07-TRANSFER-UK, 08-JOURNAL-UK, 09-APPROVAL-UK, 10-RECONCILIATION-UK, 11-PORTFOLIO-DASHBOARD-UK, 12-RISK-METRICS-UK, 13-DCF-VALUATION-UK

### Component/Layout Reuse
- Shell: `screen-layout` + registered `app-*-layout` / `ScreenModal` + `ntsModal()`
- Grid: `nts-grid*` (ntsTGrid, ntsGridList) — no raw `<table>` for business data
- Must NOT invent Vue chrome; must reuse from `vue-ui/` catalog

---

## BACKEND STATUS

### Python / Django
- **Runtime:** Python 3.13, pip, pytest
- **Host:** `uk.core/` — Django thin host, `nts.arc`, `application`
- **Feature BE:** `uk.fn/fn.ctx/` — DDD feature modules (ffr + func bounded contexts)
- **Dev port:** :8082 (`python manage.py runserver 8082`)
- **Formula SSOT:** `FormulaCatalog` (#1–510) in `uk.fn/fn.ctx/func/dom/formula/`

### API Architecture
- Single hub: `config/api.py` wires every router
- Dual-path routing: modern `/api/v1/<domain>/...` + compat `/nts.uk.fn.web/webapi/ctx/func/<domain>/...`
- Total: **120+ endpoints** across insight, formula, econometrics, cashflow, customer, invoice, sbiz, cfo, datahub, governance, platform

### Persistence Model
- **NO Django ORM models.** `accounts/models.py` is empty.
- **NO database migrations.** `db.sqlite3` is empty — zero tables.
- **Pattern: JSON-file singletons.** All persistence via `.store.json` files:
  - `.insight-store.json` — **REAL** (8 quarters, 2024-Q3 → 2026-Q2, 1 certified period)
  - `.sbiz-store.json` — **REAL** (seeded Vietnamese restaurant demo)
  - `.customer-store.json` — **REAL** (empty, no seed)
  - `.invoice-store.json` — **REAL** (empty, no seed)
  - `.econometrics-run-store.json` — **REAL** (2 OLS runs + 1 quantification stored)
- **In-memory only** (resets on restart):
  - ffr CashFlow (`FakeCashFlowActualRepository`, `FakeCashFlowForecastRepository`)
  - ffr Order (`router = None` — unreachable)

### REAL BE Modules
| Module | Status | Notes |
|---|---|---|
| Insight / BCTC | REAL | JSON-file persistence, seeded data, certification flow |
| Formula Engine | REAL | 90+ formula files, 30+ native implementations, scipy numpy |
| Econometrics | REAL | OLS/NLS/ADF engines, stored runs |
| Customer CRUD | REAL | JSON-file persistence |
| Invoice CRUD | REAL | JSON-file persistence |
| Sbiz Master Data | REAL | JSON-file persistence + seed |
| CBM | PARTIAL | Static JSON bundles from filesystem |
| Navigation | REAL | Full screen tree via ProgramsManager |
| Auth | REAL | Django auth + JWT, demo user auto-created |
| ffr CashFlow | MOCK | In-memory only |
| ffr Order | DISCONNECTED | `router = None` |
| CFO Analytics | PARTIAL | NPV defaults to hardcoded flows; credit-room stub |
| Datahub Sources | MOCK | Fixture JSON only |
| Platform / i18n | PARTIAL | 3 stub messages only |

### Disconnected
- `ffr/ws/order/order_web_service.py` — `router = None`, order endpoint unreachable
- Compat Java paths — mounted but legacy FE never reaches Python backend

### Models & Services
- See BE agent report (pending full enumeration)
- Key pattern: FE VM files reference TODO BE: pending GET/PUT endpoints

---

## DATABASE STATUS

- SQLite (default Django) — `db.sqlite3` in `uk.core/`
- Migration state managed via Django ORM
- No schema change during audit

---

## UK-HTML STATUS

All 13 UK-HTML screens exist as standalone HTML prototypes in `.claude/screens/uk-html/`.
Classification (from SCREEN_UPGRADE_MAP.md):
- 12-RISK-METRICS-UK: KEEP (already complete)
- 13-DCF-VALUATION-UK: KEEP (already complete)
- 01–11: Pattern library references, not product screens

**Note:** These are HTML wireframe references, NOT Vue implementations. No Vue render path confirmed for these.

---

## BUSINESS FLOW STATUS

### Completed (verified working)
- FE dev server (Vite proxy to Django)
- BE dev server (Django runserver)
- CI pipeline (pytest + npm build)
- Screen routing (MVVM screen-runtime)
- NitsUK chrome/shell components
- FormulaCatalog (#1–510) Python implementation
- CBM model package (wave 0/1 complete)

### Partially Connected (mock FE, pending BE API)
- DATA screens (DAT-001~006, DAT-101~103) — ~25 TODO BE markers
- CF screens (CFN-001~004, CFN-101~102) — ~13 TODO BE markers
- CFO screens (CFN-001~011) — ~20 TODO BE markers
- SYS screens (SYS-101~107) — ~10 TODO BE markers
- APAR screens (APA-001~003, APA-101) — ~5 TODO BE markers
- HOME-001 — 2 TODO markers (Macro/SIIF, Plan/Budget)
- GOV-001 — 2 TODO markers (readiness API, PDF export)
- FORM-101 — 1 TODO marker

### NOT Started
- Real API endpoints for data management screens
- Real PDF export infrastructure
- Open Banking check API
- Blob storage integration
- Cross-module data reads (e.g., CFO→CFO-001, CFO→APAR)

---

## TODO/FIXME SUMMARY

**Total: ~148 markers** across codebase.

| Category | Count | Nature |
|---|---|---|
| TODO BE: backend API not wired | ~90+ | DATA, CF, CFO, SYS, GOV, FORM screens — FE loads mock, no real API |
| TODO: UI/library refinement | ~25+ | Platform UI files (low priority) |
| TODO: archive/informational | ~4 | Demo templates, type stubs |
| TODO: archive docs | ~4 | CLAUDE consolidation history |

---

## RULE/SKILL STATUS

### Active Root Rules (5 files) — all KEEP
| File | Purpose |
|---|---|
| `LAW.md` | Living UI SoT (Lane C), precedence, MUST/MUST NOT |
| `fn-router.md` | Skill routing, slash commands, lanes A/C/E, boundary |
| `fn-uk-constitution.md` | Path-scoped constitution for `uk.fn/**/view/**` |
| `fn-be-python-ddd.md` | Path-scoped BE rules for `uk.core/**`, `uk.fn/fn.ctx/**` |
| `fn-formula.md` | fn-formula skill — Python FormulaCatalog SSOT |

### Active Skills (2 skills, clean separation) — all KEEP
| Skill | Entry | Scope |
|---|---|---|
| `uk-design` | `skills/uk-design/SKILL.md` | UI/UX, screen architecture, layout, component, responsive, implementation, QA |
| `investment-architecture` | `skills/investment-architecture/SKILL.md` | Domain, entity, data model, formula, analytics, API contract |

### Archived (REFERENCE ONLY)
| Path | Content |
|---|---|
| `.claude/archive/` | ~30 files, 2.2 MB — old rules, constitutions, Cursor .mdc sources, history |
| `.claude/archive/history/` | 13 consolidation records, manifests, CSVs, file audits |

### Cleanup Performed (2026-09-27)
- `docs/mock/T21.md` — deleted (empty 6-byte placeholder)
- `.claude/AGENTS.md` — fixed broken `_tools/` script references with working commands
- `CLAUDE.md` — already removed 2026-09-26; .claude/AGENTS.md updated to reflect
- 4 documentation files created: `.claude/tasks/PROJECT_CURRENT_STATE.md`, `.claude/CLAUDE_RULE_SKILL_REGISTRY.md`, `.claude/tasks/MASTER_TODO.md`, `.claude/tasks/NEXT_ACTIONS.md`

---

## TECHNICAL DEBT

1. **~90 TODO BE markers** — FE screens load mock data, no real backend API wiring
2. **ffr CashFlow is in-memory** — `FakeCashFlowActualRepository` resets on restart; blocks CFO analytics
3. **ffr Order unreachable** — `router = None` in order_web_service.py; order API returns 404
4. **Customer + Invoice stores empty** — APAR screens wired but no seed data
5. **9 legacy context prefixes** (APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID) — marked ⚠️ in REGISTRY
6. **CBM depends on external filesystem** — reads from `.claude/docs/excel-analysis/runtime/`
7. **Platform/i18n returns only 3 stub messages** — no real translation keys

---

## DOCUMENTATION DEBT

1. **CLAUDE.md removed** — root entry lost; only fn-router.md remains as entry point
2. **REGISTRY.md claims "Workflow step 4" complete** but says "🔲 Cập nhật screens cũ" (step 3 not done)
3. **No real implementation verification** — HTML wireframes exist but Vue implementation status unknown
4. **CBM parity test** (`npm run parity`) — exists in packages/cbm-model but not integrated into CI

---

## BLOCKERS

1. **No BE API for data screens** — ~90 TODO BE markers block real data flow
2. **Vue implementation status unknown** — HTML wireframes exist, but Vue screen implementation not verified
3. **9 legacy contexts pending review** — cannot start without understanding current state

---

## KEY QUESTIONS UNANSWERED (needs FE/BE agent results)

- [ ] What Vue screen files actually exist under `uk.fn/fn.web/.../view/`?
- [ ] What API endpoints are actually implemented in `uk.core` and `uk.fn/fn.ctx`?
- [ ] Are the UK-HTML screens rendered by Vue, or only HTML reference files?
- [ ] What is the actual BE model/API coverage?
