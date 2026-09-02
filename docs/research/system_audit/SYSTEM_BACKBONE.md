# System Backbone

**Status: RESEARCH — NO CODE CHANGED.** The smallest set of components this application's real
data actually flows through, named from the real repository (not assumed generic names).

| Component | What it owns | Reads | Writes | Depended on by | Depends on | REAL/PARTIAL/FAKE |
|---|---|---|---|---|---|---|
| `SbizStore` (`func/app/sbiz/sbiz_app_service.py`) | Business, Material, Unit, Category, Supplier, Channel | Its own JSON file | Its own JSON file | `SBIZ002-005A` | Django settings (`SBIZ_STORE_PATH`) | **REAL** |
| `InsightService` (`func/app/insight/insight_app_service.py`) | Periods/cert status (real), cash-forecast/aging/covenant (stub-seeded, §1 of `SYSTEM_CANONICAL_DATA_GRAPH.md`) | Its own JSON file | Its own JSON file | `GOV001A` (real, periods/certify); nothing calls the 3 stub methods | Django settings (`INSIGHT_STORE_PATH`) | **PARTIAL** — real for periods/certify, FAKE (self-flagged `stubApp`) for aging/forecast/covenant |
| `EconometricsRunStore` (`func/dom/econometrics/model_run_store.py`) | ModelRunRecord, QuantificationRecord | Its own JSON file | Its own JSON file | `FUNC002A` | Django settings (`MODEL_RUN_STORE_PATH`) | **REAL** |
| `FormulaEvaluateEngine` (`func/dom/formula/eval/formula_evaluate_engine.py`) | Nothing (stateless) | Request body | Nothing | 21 screens (`03`), all real formula-evaluate calls | `FormulaCatalog`, 6 phase-dispatch files | **REAL** (2 confirmed gap ranges: `#151-159`, `#250-254`) |
| `Model Registry` (`func/dom/econometrics/model_registry.py`) | 23 `ModelSpec` entries, `RegistryStatus` | Static code constant | Nothing (read-only) | `/registry`, `/eligibility`, `/estimate` | Nothing | **REAL**, honestly gated (3/23 runnable, rest explicitly `REGISTRY_ONLY`) |
| `fixtures.py` overlay (`application/web/fixtures.py`) | CFO settings (WACC/covenant/facility/VB15), SysSettings (enterprise/tax/COA/RBAC/period/locale) | In-process dict | In-process dict (lost on restart) | `CFO101-104A`, `SYS101-106A` | Nothing (no backing file) | **FAKE-durability** — real within one process lifetime, gone on restart |
| `ffr` in-memory repositories (`ffr/infra/repository/**`) | CashFlow actual/forecast/setting, Order aggregates | Class-level dict | Class-level dict (lost on restart) | `ffr.ws.cashflow` router (mounted, `/api/v1/cf`) — **but no screen calls it**, per `03` | Nothing | **FAKE-durability**, also currently **orphaned** (zero confirmed screen callers) |
| `notification-service-state.ts` | `UkNotification[]` | Producer screens' `watch()` | In-memory only, per-SPA-session | `UkNotificationWidget.vue`, `HOME001A`'s feed | Nothing (no backend) | **REAL mechanism**, content is 4/7 FAKE (`14`) |
| `screen-dialog-service-state.ts` + `register-screen-dialog-service.ts` | The active `DialogService` instance | N/A | N/A | 35 files, 85 call sites | Must be wired by `ensureCommonSyncBootstrap()` — **is not** | **BROKEN** (never registered in production, `16`) |
| `*-api.ts` wrappers (`sbiz-api.ts`, `finance-formula-api.ts`, `governance-api.ts`, `econometrics-api.ts`) | The only 4 files in the whole frontend that call `ajax(` | N/A (pass-through) | N/A | 21 screens | `nts.uk.vue.web`'s `ajax()` | **REAL** (the plumbing itself; whether the endpoint behind it is real varies per §above) |
| `ScreenLayout.vue` + `screen-runtime` shell | The 12-col page grid, notification widget mount, screen lifecycle | `programs.json`, routing graph | N/A | Every non-demo, non-modal screen | Vite/codegen build | **REAL** |
| `navigation_tree_builder.py` + `fetch-navigation-tree.ts` | The header menu tree | `programs.json` cross-referenced against `_PROGRAMS`/`_GROUPS` | N/A (read-only tree) | Header nav UI | N/A | **REAL**, zero orphans confirmed fresh (`18`) |

## What this table implies about the "backbone" question

The application does not lack a backbone — it has **two real, working backbones running in
parallel with almost no bridge between them**: (1) the SBIZ/Formula/Econometrics/Notification stack
(genuinely real, genuinely connected, this session's own work plus the pre-existing formula engine),
and (2) everything else (CFO/CF/APAR/DATA/SYS settings), which has real-shaped scaffolding
(`fixtures.py`, `InsightService`'s stub methods, `ffr`'s in-memory repos) that was never finished
into something durable and real. The implementation plan's job is not "build a backbone" — it's
"extend backbone (1)'s proven shape to replace backbone (2)'s scaffolding," which is a materially
cheaper task than building new infrastructure from nothing.
