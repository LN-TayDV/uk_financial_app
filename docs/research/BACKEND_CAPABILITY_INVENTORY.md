# BACKEND CAPABILITY INVENTORY

**Status: AUDIT ONLY — NO CODE.** Phase 1 of the Backend↔Frontend Capability & Provenance Audit.
Verified by direct source reading of every router mounted in `uk.core/config/api.py` and every
domain/app-service package under `uk.fn/fn.ctx`, not inferred from names. Classification legend:
`REAL_BACKEND_CAPABILITY` (genuine computation, real-or-realistic persisted path) ·
`DEMO_BACKEND_CAPABILITY` (genuine computation, seeded/demo data) · `SEED_DATA_CAPABILITY`
(mostly static/fixture passthrough, little computation) · `MOCK_CAPABILITY` (hardcoded values
masquerading as computation) · `UNKNOWN`.

## Router inventory (every mount in `api.py`)

| ID | Mount path | Source | Classification | Frontend consumers |
|---|---|---|---|---|
| R1 | `/api/v1/auth` | `accounts/api.py` | **REAL** — genuine Django ORM (`auth.User`), the one real DB write path in the repo | Not in scope of finance capability audit |
| R2 | `/api/v1/sys` | `func/ws/syssettings` | `SEED_DATA_CAPABILITY` — pure fixture-file passthrough, zero logic | **NONE, orphan** — `sys/105/a` has its own `TODO BE` comment and hardcoded mock instead |
| R3 | `/api/v1/cf` | `ffr/ws/cashflow/cashflow_api.py` | Mixed: `/bank-links`,`/fx-policy`,`/baselines/min-cash` = `SEED_DATA`; `/positions` = `MOCK` (hardcoded 3-row list); `/forecast/weeks` = `DEMO` (delegates to `InsightService.cfForecast()`) | **NONE, orphan** — `cf/002/a` uses its own separate hardcoded arrays, doesn't call this router at all |
| R4 | `/api/v1/data` | `ffr/ws/datahub` | `/readiness` = `DEMO` (built from `InsightService.listPeriods()`); import/upload endpoints = `SEED`/`MOCK` (row-counting stubs, no persistence) | **NONE, orphan** — `data/001/a` has its own `TODO BE` comment |
| R5 | `/api/v1/apar` | `ffr/ws/apar` | `/aging` = `DEMO` (→ `InsightService.aparAging()`); `/credit-limits/baselines` = `SEED`; PUT = `MOCK` (in-memory overlay) | **NONE, orphan** — `apar/001/a` has its own `TODO BE` comment; `apar/002/a`, `apar/101/a` also no calls found |
| R6 | `/api/v1/cfo` | `func/ws/cfo` | Mixed: settings endpoints = `SEED`; `/analytics/dupont`,`/zscore`,`/liquidity`,`/covenant`,`/roic` = `DEMO` (→ `InsightService`); `/analytics/npv` = **REAL** calc but falls back to a literal `_MOCK_NPV_CASH_FLOWS` if body omits cashFlows; `/analytics/credit-room` = `MOCK` (`used = limit*0.62`, hardcoded 62% utilization) | **NONE, orphan** — no `ajax`/`fetch` found anywhere under `view/cfo/` |
| R7 | `/api/v1/insight` | `func/ws/insight` | `DEMO_BACKEND_CAPABILITY` (already known — full `InsightService` surface, see `INSIGHT_SERVICE_DEEP_AUDIT.md`) | **NONE, orphan** — `_shared/insight-api.ts` exists, zero screens import it |
| R8 | `/api/v1/formulas` | `func/ws/formula` | Mostly **REAL** (`/catalog`,`/evaluate`,`/evaluate/*`,`/path/*`,`/gordon-growth`,`/npv`,`/black-scholes-call`,`/dollar-var`,`/miller-orr-spread` all delegate to real domain services) — **but** `/capital-structure/*` and `/scenario/*` (6 endpoints) are `MOCK_CAPABILITY`: hardcoded stub math in the router itself, **despite `FormulaCalculationAppService` already having real, wired engines for these exact operations that the router simply never calls** | `func/001/a` + `demo/001/a`'s formula-calculator mirror call **all** of these paths, including the 6 mocked ones, unaware they're stubs — a genuine "frontend consumes a fake endpoint believing it's real" case |
| R9 | `/api/v1/econometrics` | `func/ws/econometrics` | **REAL** (already known — 23-model registry, shipped Phase A) | Real: `func/002/a/econometrics/utils/econometrics-api.ts` |
| R10 | `/api/v1/governance` | `func/ws/governance` | `DEMO_BACKEND_CAPABILITY` — thin passthrough to `InsightService.certify()/reopen()` | **NONE, orphan** — `gov/001/a` has its own `TODO BE` comment |
| R11 | `/api/v1/jobs` | `application/web/api/jobs_router.py` + `nts.arc.task.*` | **REAL** generic mechanism (in-memory, synchronously-executed "async" jobs) — not finance-specific | Used internally by R13; no direct screen caller found |
| R12 | `/api/v1/ai` | `func/ws/ai` | `/explain` = `DEMO` (→ `InsightService.explain()`); `/analyze` = `DEMO` (job-queued wrapper over `InsightService.homePulse()`) | **NONE, orphan** |
| R13 | `/api/v1/cbm` | `func/ws/cbm` | `/series` = `MOCK` (hardcoded 6-row list); `/runtime/*` = `SEED_DATA` (real file-read logic, but reads static JSON bundles, no computation); `/runtime/resolve-live-inputs` = thin real ID-remap over the static bundle; `/extract` = **REAL** (genuine `openpyxl` xlsx parsing on real uploaded input, with a mock fallback if parsing fails) | **NONE, orphan** — the FE reads the *same* JSON bundles as static file imports instead of calling this router at all (a literal duplicate-path case, not just an unused one) |
| — | `ffr/ws/order` (built, **never mounted**) | `ffr/ws/order/order_web_service.py` + full domain/app/infra stack | Real DDD scaffolding, `MOCK_CAPABILITY` data (single hardcoded `"ORD-001"` seed row) | **Not reachable via HTTP at all** — dead code, `router = None` never populated |

## Non-router services (domain/app layer)

| ID | Capability | File | Classification | Notes |
|---|---|---|---|---|
| S1 | `func.dom.formula` (+`eval`/`native`) | `func/dom/formula/**` | **REAL** (known) | 510+9 formulas, verified via pytest |
| S2 | `func.dom.econometrics` | `func/dom/econometrics/**` | **REAL** (known) | 23-model registry, shipped Phase A |
| S3 | `func.app.insight.InsightService` | `func/app/insight/insight_app_service.py` | `DEMO_BACKEND_CAPABILITY` (known) | Full method audit in `INSIGHT_SERVICE_DEEP_AUDIT.md` |
| S4 | `func.dom.insight` calculators (`DupontCalculator`, `ZScoreCalculator`, `LiquidityCalculator`) | `func/dom/insight/calculators.py` | **REAL** computation | Pure functions over `PeriodFacts` (`func/dom/insight/period.py`, a real `AggregateRoot` with domain events + invariant guards) — the actual engines under `InsightService`'s range methods |
| S5 | Cash-flow DDD stack (Actual/Forecast/Setting/Series) | `ffr/app/cashflow/*` + `ffr/dom/cashflow/**` | `DEMO_BACKEND_CAPABILITY` | Genuine layered architecture (repository interfaces, value objects, real period arithmetic/running-balances) — but backed by `Fake*`/`InMemory*` repos seeded via a bit-exact Java-`Random`-parity PRNG (`ffr/infra/repository/cashflow/java_random.py`), process-lifetime only, resets on restart |
| S6 | `FormulaCalculationAppService` | `func/app/formula/formula_calculation_app_service.py` | **REAL** | Confirmed genuine (WACC/Gordon/BSM/NPV-IRR/APV-full/capital-structure & portfolio scenario engines) — several of its methods are real, wired, and **never called** by `formula_web_service.py` (R8's mocked routes), a dead-real-code / fake-route mismatch |
| S7 | `nts.arc.task.*` async framework | `uk.core/nts/arc/task/**` | **REAL mechanism**, generic infra | Backs R11/R12; synchronous, in-memory |
| S8 | `nts.arc.layer.infra.data.JpaRepository` | `uk.core/nts/arc/layer/infra/data/jpa_repository.py` | Unused scaffolding | Confirms: no finance repository anywhere extends this — reinforces "no real persistent store" finding |
| S9 | `application/web/fixtures.py` + `uk.core/fixtures/api_registry/*.json` (24 files) | `application/web/fixtures.py` | `SEED_DATA_CAPABILITY` | Backs R2/R3/R4/R5/R6's settings endpoints and R8's `/catalog` metrics merge. **PUT never persists to disk** — only mutates an in-process overlay dict, lost on restart. Two fixture files (`form-formula-draft.json`, `form-variables.json`) are themselves orphaned — written to disk, loaded by nothing. |

## Key findings beyond what was already known before this audit round

1. **`func.dom.cbm` does not exist** — CBM has no domain package at all, only a WS (router) file with a mix of static-bundle-serving and one hardcoded list.
2. **`ffr.ws.order` is fully built (domain + app service + infra repository) but never mounted in `api.py`** — completely dead, unreachable code, not even an orphan API (an orphan API is at least callable).
3. **`func/ws/formula/formula_web_service.py` hardcodes 6 endpoints with literal stub math while a real, wired engine for the exact same operations (`FormulaCalculationAppService`) sits unused right next to it** — and the frontend calls the mocked versions, unaware. This is the single most concrete "wire the existing real thing instead of the mock" opportunity found in this entire audit, arguably stronger than the `InsightService`/APAR case because the real engine is a drop-in replacement for an already-integrated call site (no new frontend wiring needed at all — only the *router* needs to call the real service instead of its own inline stub).
4. **Every router except `formulas` and `econometrics` has zero frontend consumers** — confirmed both by absence of any `ajax`/`fetch` reference and, in most cases, by an explicit `// TODO BE: ... khi có backend` comment in the corresponding screen's own source, meaning the disconnection is **known and self-documented by whoever built each screen**, not an oversight this audit is the first to notice.
5. **`accounts/api.py` genuinely uses Django's built-in `auth.User` ORM** — a real database write path exists in this repo, just not for any finance domain data; worth stating precisely rather than the blanket "no ORM anywhere" claim from earlier sessions.

## Summary counts

- **23 backend capabilities inventoried** across 13 mounted routers + 1 unmounted + 9 non-router services.
- **2 genuinely `REAL_BACKEND_CAPABILITY` end-to-end and frontend-consumed**: formula evaluate (`R8`'s non-mocked routes) and econometrics (`R9`).
- **1 genuinely real DB write path**: auth (`R1`), out of finance scope.
- **8 routers are entirely orphaned from the frontend** (`sys`, `cf`, `data`, `apar`, `cfo`, `governance`, `ai`, `cbm`) despite several containing real-to-demo-quality computation.
- **6 endpoints inside an otherwise-real router are themselves fake**, with a real replacement sitting unused nearby (`formulas`' capital-structure/scenario routes).
- **1 fully-built capability is entirely unreachable** (`order`, unmounted).
