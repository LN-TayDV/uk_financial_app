# 01 — System Architecture (Current, As Verified)

**Status: RESEARCH — NO CODE CHANGED.** Phase 1 deliverable of the "System-Wide Data Integration
Reconstruction" directive. Every claim below is either (a) a direct citation from a background
research agent's fresh, file:line-cited read of this repository (2026-09-02, see `[BACKEND-AUDIT]`
below), (b) a direct citation from this session's own verified work building the notification
system / HOME / SBIZ (`[SESSION]`), or (c) a citation from an earlier same-session audit pass
(`[FLEET]`/`[CAPMAP]`/`[CBM]`/`[HEALTH]`, all in `docs/research/*.md`, dated 2026-09-01/02). Nothing
below is inferred. Anything not yet independently confirmed is marked **PENDING** — three more
background agents (screen inventory/nav, tables/charts/modals/persistence, notification/fake-data)
are still running as of this document's first draft; PENDING items will be closed out as those
return.

## 1. Repository shape

Four top-level source roots:
- `uk.core/` — Django backend (settings, URL/API root, navigation tree builder, tests).
- `uk.fn/fn.ctx/` — Python domain/application/formula/optimization/econometrics code, plus the
  `ffr` (a DDD-flavored bounded-context package: cashflow/order/apar/datahub) and `func` packages.
- `uk.fn/fn.web/` — Vue screen source (`nts.uk.fn.web/src/main/webapp/view/**`), the actual UI code
  for every business screen, plus the FE registry (`view/_registry/programs.json`).
- `uk.vue/src/main/webapp/` — shared Vue component library (`vue-ui`) and the screen-runtime shell
  (`screen-runtime`) every screen mounts into; also the build/codegen CLI (`build/cli/uk.cjs`).

## 2. Backend — Django + Ninja, one process, no separate microservices `[BACKEND-AUDIT]`

**Django apps registered** (`uk.core/config/settings/base.py:22-31`): only
`django.contrib.{admin,auth,contenttypes,sessions,messages,staticfiles}`, `corsheaders`, `ninja`.
**No first-party app** (`accounts`, `application`, `func`, `ffr`) is a registered Django app — they
are plain Python packages, imported only for routing/business logic, not ORM models.

**All API routing goes through one Ninja `api` object** (`uk.core/config/api.py`), 15 routers
mounted under canonical `/api/v1/*` prefixes plus legacy-compat duplicate mounts under
`/nts.uk.fn.web/webapi/...` and `/ctx/...` paths (the paths the actual FE `ajax()` calls hit):
`health`, `core`(navigation), `auth`, `sys`, `cf`(cashflow), `data`(datahub), `apar`, `cfo`,
`insight`, `formulas`, `econometrics`, `governance`, `jobs`, `ai`, `cbm`, `sbiz`. Full endpoint list
per router: see `[BACKEND-AUDIT]` §1/§3, not repeated here.

**No microservice boundary, no message queue, no separate database service** — everything above runs
in one Django process; "jobs" (`application/web/api/jobs_router.py`) is an in-memory async task
abstraction (`nts.arc.task`'s `AsyncTaskInfoRepositoryImpl._tasks` dict,
`uk.core/nts/arc/task/async_task_info_repository_impl.py:26-27`), not a real job queue (Celery/etc.
absent).

## 3. Database — there is no relational database backing this application's business data `[BACKEND-AUDIT]`

This is the single most important architectural fact in this audit, stated plainly because Phase 5
of the directive frames "database as system memory" and the honest answer here is **it mostly
isn't a database at all**:

- Zero first-party Django migrations exist anywhere in the repo (`find … -path "*/migrations/*.py"`
  returns only third-party migrations under `.venv/Lib/site-packages`).
- The only real, ORM-backed, migrated entity in the entire application is stock
  `django.contrib.auth.models.User`, used exclusively for login (`uk.core/accounts/api.py:4,22-27`).
  `uk.core/accounts/models.py:1-3` is an empty stub and `accounts` isn't even in `INSTALLED_APPS`.
- `DATABASES` is configured (`config/settings/base.py:134`, `_database_from_url()`, defaults to
  local sqlite) — but nothing in the business domain writes to it. The SQL database that exists
  serves Django's own auth/session/admin tables only.

**What actually persists business data instead — three distinct tiers, not one pattern:**

| Tier | Mechanism | Modules using it | Durable? |
|---|---|---|---|
| JSON-file-snapshot singleton | `getXStore()` singleton class, `_persist()`/`_loadFromDisk()`, gated by a Django `settings.X_STORE_PATH` | `InsightService` (CFO/CF/APAR/GOV cross-cutting facts), `SbizStore` (Business/Material/Unit/Category/Supplier/Channel), `EconometricsRunStore` (model run/quantification records) | Yes, by default (all three `*_STORE_PATH` settings default to a non-empty local file path, `base.py:99-101`) — memory-only only under `test.py`, and only for Insight/Sbiz (Econometrics run store is NOT overridden to memory-only in tests) |
| In-process overlay dict | `application/web/fixtures.py`'s `saveFixture()`/`fixtureData()` | CFO settings (WACC/covenant/facility/VB15 params), SysSettings (enterprise/tax/COA/RBAC/period/locale) | **No** — `saveFixture()` writes only to a process-lifetime `_overlay` dict (`fixtures.py:39-44`), explicitly documented as not rewriting committed fixtures. A PUT survives until the Django dev server restarts, then reverts to seed defaults. |
| In-memory repository (DDD-style) | `Fake…Repository`/`InMemory…Repository` classes under `ffr/infra/repository/**` | `ffr`'s CashFlow (actual/forecast/setting), Order (`FinancialOrder`) bounded contexts | No — pure in-memory, class-level dicts, gone on restart |
| Hardcoded constant, no store at all | Plain Python list/dict at module scope | `cbm_web_service.py`'s `/series` endpoint (`_SERIES`, `cbm_web_service.py:57-64`) | No — not even overlay-mutable, a static response |

**Consequence for every later phase of this audit**: "is this persisted?" cannot be answered with a
single yes/no per module — it depends on which of these four tiers a given screen's backend call
lands in, and two of the four (fixtures overlay, in-memory repos) silently discard writes on
restart while presenting a normal-looking save/success response to the user. This is a real,
system-wide `BROKEN CRUD` pattern per the directive's own definition (§6) for every screen that
writes through `fixtures.py` or an `In-memory…Repository` — flagged here, detailed per-screen in
`06_SETTINGS_CRUD_AUDIT.md`.

## 4. Domain & Application layer — mixed maturity, not a single consistent DDD implementation

- **`ffr` package** (`uk.fn/fn.ctx/ffr/`) is the one part of this codebase that looks like textbook
  DDD: `dom/` (aggregates — `CashFlowActual`, `CashFlowForecast`, `CashFlowSetting`,
  `CashFlowForecastSeries`, `FinancialOrder`, all `AggregateRoot[str]` subclasses), `infra/` (fake/
  in-memory repositories), `ws/` (web service routers for `cashflow`, `apar`, `datahub`, `order`).
  The `order` bounded context's router is confirmed **built but never mounted**
  (`[CAPMAP]` §11: `ffr.ws.order` — `router = None`, never populated in `api.py`; not independently
  re-confirmed this pass, carried forward from the prior audit as **PENDING re-verification**).
- **`func` package** is the larger, less strictly-layered half: `dom/formula/**` (the Formula
  Registry/engine, genuinely substantial — see §6), `dom/econometrics/**` (Model Registry + 3 real
  engines), `app/**` (the JSON-store services, §3), `ws/**` (Ninja routers, §2).
- **No consistent "Application Service" naming/pattern across the whole backend** — `InsightService`
  and `SbizStore` are both "the store and the service" in one class; `FormulaCalculationAppService`
  is a pure stateless façade with no persistence; CFO/SysSettings routers call `fixtures.py`
  functions directly with no service class in between at all.

## 5. Frontend — Vue 3, one shared runtime shell, ~61 registered screens `[SESSION]`

- **Screen registration**: every screen's `.vm.ts` file is a `ScreenModel` subclass decorated
  `@Bean(defineScreenRegistration({path, layout}))`, registered in
  `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json` (the FE registry
  source-of-truth: `{programId, webAppId, path, pPath}` per entry).
- **Shell**: `uk.vue/src/main/webapp/screen-runtime/src/layout/ScreenLayout.vue` is mounted exactly
  once per SPA session (`mount-screen.ts`'s `createPersistentShellRoot()`); every screen's content
  passes through it. This session added a 12-column CSS Grid wrapper inside it
  (`.uk-app-shell-grid` → 2-col `<uk-notification-widget/>` + 10-col content) — this single edit
  reaches every registered, non-`layout:false`, non-`ScreenModal` screen automatically (see §7).
- **Three screen-registration shapes**, confirmed by an earlier same-session fleet pass
  (`[FLEET]` §1) and not yet independently re-confirmed by the currently-running agents (**PENDING
  cross-check**): (a) normal `ScreenModel` main screens — go through `ScreenLayout.vue`; (b)
  `layout:false` demo sub-screens (14, all under `demo/001/{b..o}`) — bypass the shell; (c)
  `registerOnly:true` `ScreenModal`-extending dialog stubs (4, under `data/{002,003,004,006}/b`) —
  render through a dialog host, never `ScreenLayout.vue`.
- **Data-fetch pattern**: screens that call the backend use a thin per-module `*-api.ts` wrapper
  (`sbiz-api.ts`, `finance-formula-api.ts`, etc.) built on `ajax(webAppId, path, body)` from
  `nts.uk.vue.web`. **Confirmed, load-bearing convention**: `ajax()` always sends POST regardless of
  read/write semantics — every real backend router in this app (`insight_web_service.py`,
  `sbiz_web_service.py`, etc.) is declared `@r.post` for both reads and writes, one distinct path
  per action, never a REST-style GET/POST pair on the same path (confirmed this session by directly
  hitting exactly this bug while building `sbiz_web_service.py` — a GET/POST pair on `/materials`
  meant the GET half was unreachable from the FE, silently 422'd).

## 6. Analytics engine — the Formula Registry, real and substantial `[BACKEND-AUDIT]`

`FormulaCatalog` (`uk.fn/fn.ctx/func/dom/formula/formula_catalog.py:7-11`) declares `MIN=1, MAX=519`
across ~20 named bands. Dispatch: `POST /api/v1/formulas/evaluate` (real, not mocked) →
`CorporateFinanceFormulaService.evaluate` → `FormulaEvaluateEngine.evaluate` → one of 6
`formula_evaluate_phaseN.py` files by numeric range. **Confirmed gaps**: formulas `#151-159`
(Phase 2) and `#250-254` (Phase 3) have no dispatch case — reachable IDs but unimplemented.
`scipy.optimize` is real and live in exactly 2 first-party files
(`optimize_frontier.py:1,7` — `minimize`; `econometrics/engines/nls_engine.py:14` — `curve_fit`).

**A confirmed, load-bearing split**: the capital-structure/scenario optimization engines
(`debtCapitalScenarios`, `findMinimumWaccScenario`, `apvDebtCapitalScenarios`,
`findMaximumApvScenario`, `rebalanceToTangency`, `integratedAnalysis` —
`func/app/formula/formula_calculation_app_service.py:235-361`) are **real and reachable via the
generic `POST /evaluate` endpoint** (formula numbers 456-510) but their own **dedicated** REST
routes (`func/ws/formula/formula_web_service.py:183-223`, `/capital-structure/*`, `/scenario/*`) are
**hardcoded stub arithmetic that never calls those real engines** — e.g.
`/scenario/integrated` returns a literal `{"wacc":0.1115,"apv":1050.0,...}` regardless of input
(`formula_web_service.py:216-223`). Any screen that calls the dedicated routes gets fake numbers;
any screen that calls generic `/evaluate` with the right formula number gets the real engine. This
matches the directive's exact `BROKEN ANALYTICS PIPELINE` pattern and is detailed further in
`09_ANALYTICS_ENGINE_AUDIT.md`.

**Econometrics Model Registry** (`func/dom/econometrics/model_registry.py`) is a genuine,
already-correct implementation of the directive's own "capability-availability status, never
hardcoded" principle: 23 models declared, `RegistryStatus = ENABLED | CONDITIONALLY_ENABLED |
REGISTRY_ONLY`, only 3 (`FE-M-001` OLS, `FE-M-002` NLS, `FE-M-007` ADF) actually runnable, and the
`/estimate` endpoint explicitly **rejects** a request for a `REGISTRY_ONLY` model with a
`MODEL_REGISTRY_ONLY` error rather than faking a result. **The `sbiz` domain has no equivalent
gating pattern** — confirmed zero `RegistryStatus`/`REGISTRY_ONLY` references anywhere under
`func/app/sbiz`, `func/ws/sbiz`; the small-business optimization screens proposed in
`SMALL_BUSINESS_SCREEN_COUNT_PROPOSAL.md` (M01-M03, and the now-cut M04) will need to decide whether
to adopt this same pattern before any optimization screen ships.

## 7. Notification/Alert subsystem — one real, centralized store, session-built `[SESSION]`

Built this session, not part of the original app: `notification-service-state.ts`
(`uk.vue/src/main/webapp/screen-runtime/src/notification/`) — a plain `reactive({notifications:[]})`
singleton (matching the ONE pre-existing shared-state precedent in this codebase,
`screen-dialog-service-state.ts` — no Pinia/Vuex/other global-store library exists anywhere,
confirmed repo-wide this session). Exports `publishNotification`/`resolveNotification`/
`markNotificationRead`/`dismissNotification`, upserts by `code`+`source.entityId` to prevent
duplicate notifications for the same logical condition. Rendered by `UkNotificationWidget.vue`,
mounted inside `ScreenLayout.vue` (§5) so every qualifying screen gets it automatically. `HOME`
(`home/001/a`) additionally groups the same store's notifications into 4 categories by
`source.module` for its own Grid→Group→Widget dashboard layout. Full producer/consumer inventory is
**PENDING** the currently-running notification/fake-data agent.

## 8. Tests, mocks, fixtures — three genuinely different meanings of "mock" in this repo

1. `application/web/fixtures.py` — the word "fixture" here means **seed/default settings data with
   an in-memory PUT overlay** (§3), not a test fixture.
2. `ffr/infra/repository/**`'s `Fake…Repository`/`InMemory…Repository` classes — explicitly named
   "Fake"/"InMemory" in production code paths (not under a `tests/` directory), used as the real
   (only) repository implementation for the `ffr` bounded contexts, not swapped for a real DB-backed
   one anywhere found so far.
3. Genuine test fixtures/mocks under `**/*.test.ts`/`uk.core/tests/**` — Python `pytest`, JS/TS
   `node:test` via `node build/cli/run-view-vm-tests.cjs` (NOT vitest — confirmed no vitest usage in
   this codebase).

Full production-path fake-data forensics (mock/dummy/fake/hardcoded values presented as real,
outside the three categories above) is **PENDING** the currently-running fake-data agent — this
section states the *mechanism* categories found so far, not yet the full site inventory (that is
`17_FAKE_DATA_FORENSICS.md`'s job).

## 9. What this document does NOT yet cover (explicitly, per the directive's honesty requirement)

- Full per-screen table/chart/modal persistence tracing — **PENDING** (feeds `10`/`11`/`12`).
- Full screen registry cross-reference (orphans, nav gaps) refreshed for 2026-09-02 state — **PENDING**
  (this session added `FUNC002A`, all of CBM, SBIZ001A/009A, and now SBIZ002A-005A to nav since the
  2026-09-01 fleet audit; `[FLEET]`'s counts are stale by that delta and will be corrected in `03`).
- Repo-wide fake-data keyword sweep with full site list — **PENDING**.
- Live browser/E2E mutation verification (Phase 20 of the directive) — not started, requires the
  static audit above to finish first, per the directive's own phase ordering.
