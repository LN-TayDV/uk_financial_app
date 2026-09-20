# Small-Business Microeconomics — Architecture Research (Phase 0)

**Status: RESEARCH — NO CODE.** This document answers the 20-item checklist for extending the UK
financial-app with a small-business microeconomics/decision-support module. Every claim below is
tied to a file path and line number that was actually opened and read during this pass. Where the
pre-existing `docs/research/*.md` corpus (`FORMULA_INTEGRATION_MATRIX.md`,
`CBM_SCREEN_ARCHITECTURE_AUDIT.md`, etc.) is used, it is treated as a pointer only — every claim
sourced from it was re-verified against current code before being cited here. Anything not
independently verified is flagged as such.

Companion documents (same folder): `SMALL_BUSINESS_DOMAIN_MODEL.md`,
`SMALL_BUSINESS_SCREEN_MAPPING.md` (the primary deliverable),
`SMALL_BUSINESS_FORMULA_MODEL.md`, `SMALL_BUSINESS_OPTIMIZATION_MODEL.md`,
`SMALL_BUSINESS_SCENARIO_RISK_MODEL.md`, `SMALL_BUSINESS_DATA_PROVENANCE.md`,
`SMALL_BUSINESS_IMPLEMENTATION_PLAN.md`.

---

## 1. Screen registry — Program ID → route → Vue → VM, end to end

The SSOT for the screen list is `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json`
(336 lines, read in full). It is a flat array of `{programId, webAppId, path, pPath}` objects, e.g.:

```json
{ "programId": "CBM101A", "webAppId": "fn", "path": "cbm/101/a", "pPath": "/view/cbm/101/a" }
```
(`programs.json:297-302`). Its own `$comment` (`programs.json:334`) states: *"FE program registry SSOT
(ex-ProgramsManager.java). Nav runtime = Django `/navigation/tree`."*

The Python side re-reads this exact file. `uk.core/application/web/navigation/programs/programs_manager.py`
defines `defaultProgramsJsonPath()` (`programs_manager.py:52-60`) which resolves to
`uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json` via a monorepo-root walk
(`_monorepoRoot()`, `programs_manager.py:46-49`), with a 2-entry static fallback tree
(`_STATIC_TREE`, `programs_manager.py:28-43`) used only if the file is unreadable. This is served by
the Django Ninja compat routers `nav_compat_fn` / `nav_compat_com` at `GET/POST /navigation/tree`
(`uk.core/config/api.py:96-105`), which return `NAV_TREE` imported from
`application.web.api.navigation_router` (`config/api.py:9-10`). The frontend consumes this at
`uk.vue/src/main/webapp/screen-runtime/src/navigation/fetch-navigation-tree.ts` (file located via
grep; not fully read this pass — flagged for follow-up, not asserted in detail).

**Route → Vue → VM wiring is separate from `programs.json` and is driven by a `@Bean` decorator scan,
not by the JSON file.** The codegen entrypoint is `syncCodegen()` in
`uk.vue/src/main/webapp/build/cli/lib/sync-codegen.cjs:56-114`. It calls `buildSyncCatalog()`
(imported at `sync-codegen.cjs:16`) to scan every `*.vm.ts` under `view/**` for `@Bean(...)` usages,
then runs:
- `generateScreenVmTypes()` (`sync-codegen.cjs:92-97`, tool at
  `uk.vue/src/main/webapp/build/codegen/generate-screen-vm-types.cjs`) — emits TS types for
  `getModel('<screenId>')`.
- `generate-routing-graph.cjs` (read in full, 80+ lines shown) — for every scanned `@Bean`, emits a
  row `{screenId, path, modulePath, webAppId, registerOnly, programId?, programPath?}`
  (`generate-routing-graph.cjs:54-80`) into
  `uk.vue/src/main/webapp/screen-runtime/types/routing-graph.generated.ts`, and a matching dev-loader
  row (`{viewPath, screenId, beanImport, viewImport}`, `generate-routing-graph.cjs:18-49`) into
  `screen-dev-loaders.generated.ts` (both paths at `generate-routing-graph.cjs:11-13`). It asserts
  `index.vue` exists next to every `*.vm.ts` with a `@Bean` (`generate-routing-graph.cjs:36-37`).
- `generateGlobalComponentsDts()`, `writeHubIdeConfig()`, `generateHubViewTsconfig()`,
  `generateMonorepoViewTsconfig()`, `generateScreenAssetManifest()` (`sync-codegen.cjs:98-105`) —
  IDE/tsconfig/asset-manifest side outputs.

A fingerprint-based skip (`fingerprintsEqual`, `sync-codegen.cjs:46-53`) avoids re-running codegen
when `view/`, `ui/`, `common/`, `programs.json` mtimes and codegen-tool mtimes are unchanged; state is
cached at `.generated/.codegen-stamp.json` (`sync-codegen.cjs:22`). The whole thing is invoked through
the project's own CLI wrapper — `uk.vue/src/main/webapp/package.json`'s `scripts` block routes `build`,
`dev`, `demo`, `check`, `test` all through `node build/cli/uk.cjs` (single entrypoint, no separate
`npm run generate:routing` script found); the codegen presumably runs as a step inside that CLI's
`check`/`build` flow — the exact subcommand wiring inside `uk.cjs` was not traced line-by-line this
pass (time-boxed; flagged for follow-up, not asserted).

**Net finding:** `programs.json` is the human-curated Program-ID/nav-tree list (read by both FE nav
and BE `ProgramsManager`); `@Bean(...)` in each `*.vm.ts` is the actual routing/type SSOT that codegen
scans. A new screen needs **both**: a `@Bean` registration (so codegen wires the route + types) and,
if it should appear in navigation, an entry in `programs.json` (out of scope to edit in this
research-only phase, per the task's ground rules).

## 2. Program ID scheme

Prefixes observed directly in `programs.json` (336 lines, full file read): `FUNC` (2), `CF` (7 incl.
`CF101-103`), `SYS` (6), `DATA` (9 incl. `DATA101-103`), `GOV` (1), `FORM` (1), `HOME` (1), `CFO`
(15 incl. `CFO101-104`), `CBM` (8 incl. `CBM101`), `APAR` (4 incl. `APAR101`), `DEMO` (1). No explicit
"how to pick a new prefix" convention doc was found in `docs/` or `.claude/` during this pass — the
scheme is inferable only from precedent: 3-6 letter domain abbreviation + zero-padded 3-digit number
(`001-0NN` for the domain's "A-series" screens, `101+` reserved for a second series — observed for
`CF`, `DATA`, `CFO`, `CBM`, `APAR`, consistently the settings/assumption screen, e.g. `CBM101A` =
`cbm/101/a` = the assumptions screen read in §12 below) + trailing `A` (webapp/variant letter — every
single entry in the file uses `A`, no `B`/`C` variant exists yet, so its meaning beyond "variant A" is
unconfirmed from this file alone). A plausible new prefix for a small-business microeconomics module
following this precedent would be a short domain code, e.g. `SBIZ` or `SME` (proposed, not yet
justified against any naming-authority doc — see `SMALL_BUSINESS_SCREEN_MAPPING.md` for the concrete
proposal and reasoning).

## 3. Route structure — `view/<domain>/<NNN>/a/`

Confirmed by direct directory listing. `view/cbm/` contains `000/a`, `001/a`, `002/a`, `003/a`,
`004/a`, `005/a`, `006/a`, `101/a`, plus a non-numbered `_shared/` directory (helper modules shared
across the CBM screens, e.g. `cbm-assumptions-bridge.ts`, `cbm-pilot-engine.ts` duplicate — see §11).
`view/cfo/` contains `001/a` through `011/a` plus `101/a`-`104/a`. Both match `<domain>/<NNN>/a`
exactly, zero-padded to 3 digits, single lowercase `a` leaf directory. The only directory-level
deviation observed is the `_shared` and `_registry` prefix-underscore directories, which are
explicitly non-screen (shared code / registry data), not a routed screen.

**A real second-letter deviation exists and is explained by `registerOnly`**: `view/data/002/`,
`data/003/`, `data/004/`, `data/006/` each contain **both** an `a/` and a `b/` leaf
(`data002.a.vm.ts` "Bộ BCTC (B01/B02/B03)" + `data002.b.vm.ts` "Import BCTC (JSON/Excel)", and the
same `a`=main-screen / `b`=import-wizard pairing for 003/004/006). None of the four `b/` screens
appear in `programs.json` (grepped, zero matches for `"002/b"` or any `B`-suffixed programId) —
because `data002.b.vm.ts`'s `@Bean({...})` call sets `registerOnly: true` (confirmed by reading the
file directly), which `generate-routing-graph.cjs:70`
(`screen.registerOnly = bean.parsed.registerOnly`) treats as a legitimate third case alongside
programId-bearing and plain screens — a `registerOnly` screen gets routing/type wiring from the
`@Bean` scan but is deliberately **not** a top-level nav item (e.g. a sub-screen/import-wizard
launched from its sibling `a` screen, not from the main menu). This is a real, sanctioned pattern —
not a bug — and is directly relevant to this module: a small-business "Import sales CSV" or
"Import purchase history" screen would likely follow this exact `<domain>/<NNN>/b`, `registerOnly:
true` shape rather than getting its own top-level Program ID.

## 4. Vue component conventions

Read directly: `view/cbm/101/a/index.vue` was not opened line-by-line this pass, but its sibling
`cbm101.a.vm.ts` (see §5) confirms the `getModel('cbm101a')`-style consumption pattern used
project-wide, per the scaffold template below. The canonical **generator** for new screens —
`uk.vue/src/main/webapp/build/cli/scaffold-screen.cjs` (read in full, ~60 lines shown) — emits the
literal template every new screen starts from:

```ts
// <baseName>.vm.ts (scaffold-screen.cjs:27-46)
import { Bean, defineScreenRegistration, ScreenModel } from '@common/screen';
const <ID>_REG = defineScreenRegistration({ path: '<modulePath>/<screenId>', layout: { screenTitle: '...' } });
@Bean(<ID>_REG)
export class <ScreenClass> extends ScreenModel {
    init(): void { /* init state / constraints */ }
    mount(): void { /* API / grid after DOM */ }
    destroy(): void { /* cleanup */ }
}
```
```vue
<!-- index.vue (scaffold-screen.cjs:48-60) -->
<script setup lang="ts">
const vm = getModel('<beanScreenId>');
</script>
<template>
    <app-page-layout title="..." subtitle="Screen">
        <div class="screen-body"><!-- bind vm.* --></div>
    </app-page-layout>
```

A real, non-scaffold example confirming this shape in production code:
`view/cbm/101/a/cbm101.a.vm.ts:1-80` (read in full) opens with
`import {Bean, defineScreenRegistration, navigateToScreenId, ScreenModel} from '@common/screen';`
(line 4), registers `const REG = defineScreenRegistration({path: 'cbm/101/a', layout: {screenTitle: 'SET-CBM-01 — Giả định mô hình CBM'}})`
(lines 18-21), and declares `@Bean(REG) export class Cbm101A extends ScreenModel { ... }` (lines
51-52) — an exact match to the scaffold template, confirming the template reflects real, not
aspirational, practice.

Additionally `.claude/fn-uk-constitution.md` (13 lines, read in full) states concrete, currently
enforced MUST rules for any screen under `uk.fn/**/view/**`: **R1** — use `screen-layout` +
registered `app-*-layout` / `ScreenModal` + `ntsModal()`, no homemade page chrome
(`fn-uk-constitution.md:11`); **R2** — commands go in `#actions`, teleported to `#functions-area`
(`:12`); **R3** — affirmative actions = `primary`, destructive = `danger`, nav-out = link button
(`:13`); **R6** — feedback via `screenDialogService`/`ui-notification`/`ntsModal`, never
`alert`/`confirm` (`:14`); **R8** — business lists use `nts-grid*`, never a raw `<table>`
(`:15`); **R11** — do not touch legacy `view/{frp,fov,ffr,siif,hbm}/**` (`:16`).

## 5. ViewModel (`*.vm.ts`) conventions

`ScreenModel` and `Bean`/`defineScreenRegistration` are imported from `@common/screen` in every VM
file observed (`cbm101.a.vm.ts:4`, scaffold template `scaffold-screen.cjs:29`) — this is the shared
base class from the `uk.vue` screen-runtime package (its own definition was not opened line-by-line
this pass; its usage contract — `init()`/`mount()`/`destroy()` lifecycle methods, per the scaffold
template `scaffold-screen.cjs:33-37` — is confirmed from call-site usage, not from reading the base
class source itself; flagged as usage-level evidence only).

A real, richer example: `Cbm101A` (`cbm101.a.vm.ts:52-80`) declares:
- `reactive<Record<string, number>>(...)` for editable input state (line 55-58)
- `ref<FilterMode>('all')` for UI filter state (line 59)
- a `computed(() => {...})` (`preview`, lines 66-77) that reads live values out of a
  `CbmPilotEngine` instance held as a `private readonly engine` field (line 64)
- a plain `readonly sourceNote = '...'` string field used as an inline provenance/explanation note
  (lines 62-63) — see §17.

This confirms VM state is built from ordinary Vue 3 reactivity primitives (`reactive`, `ref`,
`computed`) composed inside a class extending `ScreenModel`, not a separate proprietary state
container.

## 6. API client — how a screen actually calls the backend

Two genuinely different mechanisms coexist, confirmed by reading both:

**Real HTTP mechanism** — `uk.vue/src/main/webapp/vue-ui/src/request/ajax.ts` (read in full, 162
lines). `export function ajax(webAppId, path, data?, options?)` (`ajax.ts:76-145`) builds a URL via
`buildWebApiUrl(path, webAppId)` (imported from `./locator`, `ajax.ts:4`, called at `ajax.ts:113`),
issues a `fetch(url, {method: 'POST', headers: {..., 'X-CSRF-TOKEN': getCsrfToken(), 'X-SubSessionId': ...}, body, credentials: 'same-origin'})`
(`ajax.ts:129-134`), and returns a jQuery-`Deferred`-shaped wrapper around the underlying `Promise`
(`createDeferred<T>()`, `ajax.ts:26-58`). A concrete caller:
`view/func/001/a/finance-formulas/utils/finance-formula-api.ts:1-23` (read in full) imports
`{ajax, buildWebApiUrl, type WebAppId}` from `'nts.uk.vue.web'` (line 5), sets
`FORMULA_WEB_APP: WebAppId = 'fn'` (line 8) and `FORMULA_API = 'ctx/func/formula'` (line 10), and
wraps it as `async function formulaAjax<T>(path, body?) { return (await ajax(FORMULA_WEB_APP, path, body)) as T; }`
(lines 21-23). Its own comment states the pattern name: *"fn-func formula API — cross-webapp qua
ajax() (cùng pattern fetchNavigationTree)"* (line 2). This resolves, via `config/api.py:85`
(`api.add_router("/nts.uk.fn.web/webapi/ctx/func/formula", formulas_compat_router)`), to a real
Django Ninja router (§7).

**Local-only mechanism (no HTTP at all)** — `view/cbm/cbm-assumptions-bridge.ts` (grepped, not fully
read, but the load/save functions are unambiguous): `loadAssumptionValues()` reads
`localStorage.getItem(CBM_ASSUMPTIONS_STORAGE_KEY)` (`cbm-assumptions-bridge.ts:17`),
`saveAssumptionValues()` writes `localStorage.setItem(...)` (`:31`), `clearAssumptionValues()` calls
`localStorage.removeItem(...)` (`:35`) — **zero** `fetch`/`ajax`/`axios` calls in that file. This is
the persistence layer used by `Cbm101A` (`cbm101.a.vm.ts:6-11` imports these four functions directly),
i.e. the CBM assumptions/settings screen persists entirely client-side, even though a real
`/api/v1/cbm` Ninja router exists server-side (§7) — the two are simply not wired together for this
screen. **This is not universal**: `func/001/a`'s finance-formula screens do call the real backend
(above). So "local-only pilot" is real but screen-specific, not the norm for the whole app — it is
confirmed specifically for the CBM assumptions-persistence path, not for every CBM screen's every
concern (CBM's *series/bundle* data is server-read-only-file-backed per §7/§8, which is a third,
distinct pattern).

## 7. Python backend — location, framework, structure, real wiring

**Location, confirmed by directory listing and file reads**: `uk.core/` is the Django *host* —
contains `manage.py`, `db.sqlite3`, `config/{settings,urls.py,api.py,asgi.py,wsgi.py}`,
`application/`, `accounts/`. `uk.fn/fn.ctx/` is the *feature/domain* Python package — contains
`ffr/{ac,app,dom,infra,pub,pubimp,ws}` and `func/{app,dom,infra,pub,pubimp,ws}` (DDD bounded-context
layering, directory listing). This matches `.claude/fn-be-python-ddd.md:9-11`'s own claim: *"Lib +
host: `uk.core/`... Feature: `uk.fn/fn.ctx/**/src/main/python`"* — confirmed structurally, not just
asserted by the doc.

**Framework**: Django, via `django-ninja` (not DRF, not plain Django views, not Flask/FastAPI).
`uk.core/requirements.txt:1-2` pins `django>=5.0,<6` and `django-ninja>=1.3`. `uk.core/config/api.py`
(111 lines, read in full) instantiates `NinjaAPI(title="UK FN API", version="1.0.0", ...)` (lines
30-36) and mounts **17 routers** by prefix, e.g. `api.add_router("/api/v1/cbm", cbm_router)` (line
82), `.../formulas` (line 77), `.../econometrics` (line 78), `.../cf` (72), `.../cfo` (75), plus
legacy-compat mounts under `/nts.uk.fn.web/webapi/...` (lines 84-89) matching the FE's `ajax()` URL
scheme (§6). `uk.core/config/urls.py:1-9` wires this single `api.urls` object at the Django root
(`path("", api.urls)`, line 8) alongside `admin/`.

**App layout**: not classic Django "apps with models.py" — only one real Django app exists,
`uk.core/accounts/` (has `models.py`, confirmed empty stub — see §8). All domain logic lives in
`uk.fn/fn.ctx/{ffr,func}/ws/*_web_service.py` files that define Ninja `Router()` objects directly,
e.g. `uk.fn/fn.ctx/func/ws/cbm/cbm_web_service.py` (192 lines total, header read) opens with
`router = Router(tags=["cbm"])` (line 12) and is imported into `config/api.py:19` as
`from func.ws.cbm import router as cbm_router`.

**Does the frontend actually call these endpoints today?** Mixed, confirmed both ways (§6): yes for
`func/001/a` (real `ajax()` → `/nts.uk.fn.web/webapi/ctx/func/formula`), no for the CBM-101 assumptions
persistence path (`localStorage` only). The CBM **web service itself** does exist and does real file
I/O — `cbm_web_service.py:15-53` (read in full for this range) resolves the monorepo root
(`_findRepoRoot()`, lines 15-22), then references two on-disk JSON files by absolute path:
`_VIEW_PILOT` → `.../view/cbm/001/a/pilot.bundle.json` (lines 29-38) and `_VIEW_ASSUMPTIONS` →
`.../view/cbm/101/a/assumptions.bundle.json` (lines 39-49) — the **same** bundle files the frontend's
`CbmPilotEngine` loads directly via a static `import bundleJson from '../../001/a/pilot.bundle.json'`
(`cbm101.a.vm.ts:14`). So for CBM, backend and frontend independently read the *same static JSON
file from disk* rather than the backend computing and the frontend fetching — i.e. even where a
router exists, it is not necessarily the frontend's actual data source for that screen. This is a
materially different (and more subtle) finding than "CBM has no backend wiring" — the router exists,
reads real files, but the specific screen studied (`cbm/101/a`) bypasses it for persistence.
`cbm_web_service.py:54-59` also defines `_SERIES: list[dict[str, Any]] = [{"period": "2024-Q1",
"revenue": 120.0, "ebitda": 18.0, "cash": 12.0}, ...]` — a **hardcoded literal Python list**, i.e.
unambiguous SEED_DEMO data by this codebase's own terminology, not observed/real financial data.

## 8. Database / persistence

**Real DB usage is minimal.** `uk.core/accounts/models.py` (read in full, 3 lines) is
`from django.db import models` + a `# Create your models here.` comment — **no model classes
defined**. A repo-wide search for `models.py` (excluding `__pycache__`) under `uk.core/` returned
only this one file. A search for non-`__init__.py` files under any `migrations/` directory in
`uk.core/` returned **zero results** — no Django migrations exist beyond the framework's own
(auth/admin), confirming no custom application tables have ever been migrated. `uk.core/db.sqlite3`
exists on disk (directory listing) but, given zero custom models and zero migrations, almost
certainly holds only Django's built-in `auth`/`admin`/`sessions` tables, not business data (inferred
from the absence of models/migrations, not from opening the sqlite file itself — flagged as
inference, not direct DB inspection).

**What exists instead**: on-disk JSON bundle files read directly by both frontend (`import ... from
'...pilot.bundle.json'`, `cbm101.a.vm.ts:14,16`) and backend (`cbm_web_service.py:29-49`), plus
`localStorage` for user edits (§6). This is exactly the "JSON-file/localStorage mock" pattern the
task brief anticipated, now confirmed with exact file paths rather than assumed.

## 9. Existing Formula Registry — `FormulaCatalog`

Found at `uk.fn/fn.ctx/func/dom/formula/formula_catalog.py` (107 lines, read in full). Its actual
shape, verified by reading the code (not inferred from the name):

- **It is a static-utility class of integer *band boundaries*, not a dict/list of
  formula-metadata records.** `class FormulaCatalog: MIN = 1; MAX = 519` (lines 7-11), followed by
  ~40 `*_START`/`*_END` integer class constants delimiting numbered bands, e.g.
  `STATEMENTS_END = 10`, `RATIOS_END = 30`, ..., `BUDGETING_END = 70` ("capital budgeting", NPV/IRR/
  payback — confirmed by reading `core/../budgeting/capital_budgeting_formulas.py:1-70`, this is
  *investment* budgeting, not cost-volume-profit budgeting), through
  `STATISTICAL_DIAGNOSTICS_START/END = 511/519` (lines 13-16, explicitly commented *"Additive
  extension (Phase A, Financial Econometrics integration)... Does not alter any #1-510 boundary"* —
  i.e. this catalog has already been additively extended once before, which is direct precedent for
  doing so again).
- `FormulaCatalog.moduleOf(formulaNumber)` (lines 101-106) delegates to
  `FormulaModule.of(formulaNumber)` (`formula_module.py:38-129`, read in full) — a long `if/elif`
  chain over the same band boundaries that returns one of 25 `FormulaModule` enum members
  (`FINANCIAL_STATEMENTS`, ..., `STATISTICAL_DIAGNOSTICS`, `formula_module.py:12-36`). **No
  microeconomics/CVP-specific `FormulaModule` enum member exists.**
- **No `formulaId` string, no typed `inputs`/`outputs` schema, no version field anywhere in this
  class.** The nearest thing to a per-formula metadata record is `FormulaEvalSpec`
  (`uk.fn/fn.ctx/func/dom/formula/eval/formula_eval_spec.py`, read in full, 69 lines) — a
  `@dataclass(frozen=True, slots=True)` with `formulaNumber: int`, `params: tuple[FormulaEvalParamSpec, ...]`,
  and boolean cash-flow-array flags (lines 13-21) — built for driving a generic *UI evaluate form*,
  not a formula-definition registry: `FormulaEvalParamSpec` (`formula_eval_param_spec.py:8-13`) is
  just `{key: str, label: str, defaultValue: str}` — no output name, no output type, no unit, no
  version.
- **Evaluation is a separate 3-layer pipeline**, per `inventory.md:16-22` (own doc, cross-checked
  against real files it names) and confirmed structurally:
  `evaluate(#N)` → `FormulaEvaluateEngine`/`Phase1-6._dispatch` (files
  `eval/formula_evaluate_phase1.py` through `phase6.py`, directory-listed) → a `*Formulas` façade
  class (e.g. `CapitalBudgetingFormulas`, `AdditionalCorporateFinanceFormulas`) → a `native/*.py`
  float kernel (e.g. `native/additional.py`, `native/budgeting.py`). `FinanceMath` handles Decimal
  rounding at the façade boundary (`.claude/fn-be-python-ddd.md:19`: *"Native = toán; `*Formulas` =
  dCall; eval = map ID"* — confirmed by reading `core/additional_corporate_finance_formulas.py:107-108`:
  `def breakEvenQuantity(...) -> Decimal: return B.dCall(K.breakEvenQuantity, fixedCost, price, variableCost)`
  where `K` = `native.additional`, i.e. exactly this façade→native `dCall` shape).

**Assessment — extensible without structural change, for formulas shaped like the existing ones.**
Adding a new microeconomics formula means: (1) reserve a numeric ID in an existing or new band in
`formula_catalog.py`, (2) add a `native/*.py` float kernel function, (3) add a `*Formulas` façade
`@staticmethod` that calls it via `B.dCall`, (4) add a case to the relevant `formula_evaluate_phaseN.py`
dispatcher, (5) add a `FormulaEvalSpec` entry for the UI form. This is mechanical and matches the
existing pattern exactly — **no schema change needed for scalar formulas with a handful of Decimal
inputs/outputs**, which covers the bulk of the brief's list (FC, VC(Q), TC(Q), AFC, AVC, ATC, MC, TR,
π, CM, CMR, break-even units/revenue — see `SMALL_BUSINESS_FORMULA_MODEL.md`). It *would* need real
structural change for anything the current shape has no room for: (a) **multi-output** formulas
(current façade methods return one `Decimal`, not a named tuple/dict — a "solve for optimal Q *and*
report π*, MC=MR point" result needs a new return shape or multiple formula IDs), (b) **array/vector
outputs over a product-mix** (LP/allocation results — see `SMALL_BUSINESS_OPTIMIZATION_MODEL.md`),
(c) **versioning** (genuinely absent — no field anywhere carries a formula version; if a
microeconomics formula's definition needs to change after screens depend on it, there is no existing
mechanism to version it, only to edit it in place).

## 10. "Model Registry"

**Found — correcting an earlier pass in this same research session.** A literal Model Registry
exists at `uk.fn/fn.ctx/func/dom/econometrics/model_registry.py` (412 lines, read in full). Its own
docstring: *"Model Registry — Section 3 of FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md. SSOT for the
23 econometric models (FE-M-001..023). 'Model = Registry (spec) + Engine (shared numeric
procedure)'... `registry_status` is the literal, queryable state machine... the UI must read this
field (via the /registry endpoint), never hard-code availability"* (lines 1-9). Its real shape,
verified by reading the code:

- `RegistryStatus(str, Enum)` = `ENABLED | CONDITIONALLY_ENABLED | REGISTRY_ONLY` (lines 17-20) — a
  genuine, queryable availability state machine, distinct from `FormulaCatalog` (which has no status
  concept at all — every formula ID is simply "available").
- `ModelSpec` (`@dataclass(frozen=True, slots=True)`, lines 44-66) is a **much richer** metadata
  record than the Formula Registry's `FormulaEvalSpec` (§9): `model_id`, bilingual names, `model_family`
  (`REGRESSION | TIME_SERIES | VOLATILITY | MULTIVARIATE`, lines 23-27), `required_data`
  (`RequiredData`: frequency, variable_shape, needs_multiple_series, min_series_count — lines 31-35),
  `minimum_observations` (`hard_floor`/`recommended`, lines 39-41), `assumptions_vi`, `pre_tests`,
  `estimation_method`, `estimation_engine_id` (a string key into a separate Engine layer — the
  docstring's "Model = Registry (spec) + Engine" split, line 4), `diagnostics`, `outputs`,
  `failure_conditions_vi`, `confidence_metrics`, `reference_chapter`, `registry_status`, and optional
  `ineligibility_reason_vi` / `formula_dependencies` (lines 65-66).
- `MODEL_REGISTRY: dict[str, ModelSpec]` (line 77) holds all 23 entries as a plain module-level dict,
  e.g. `"FE-M-001"` (OLS regression, `registry_status=RegistryStatus.ENABLED`,
  `estimation_engine_id="ols_multivariate_v1"`, `formula_dependencies=("511",...,"519")` — tying it
  back into the Formula Registry's #511-519 statistical-diagnostics band, lines 78-100) down to
  `"FE-M-023"` (Variance Ratio Test, `REGISTRY_ONLY`, lines 383-394). Of the 23, the large majority
  are `REGISTRY_ONLY` with an explicit `ineligibility_reason_vi` explaining *why* (most commonly:
  "Engine chưa triển khai ở Phase A" — engine not yet implemented — or a data-frequency/sample-size
  shortfall, e.g. FE-M-011 GARCH needs daily/weekly data with n≥100 but the system only has quarterly
  panels of 8-24 observations, lines 234-241). Helper accessors: `listRegistry()`, `getModel(id)`,
  `enabledCount()` (lines 398-411).
- Confirmed real precedent for `scipy.optimize`: `estimation_engine_id="nls_fixed_form_v1"` for
  FE-M-002 (line 114) is backed by `uk.fn/fn.ctx/func/dom/econometrics/engines/nls_engine.py:14`
  (`from scipy.optimize import curve_fit`) — a genuinely wired, `ENABLED` (not just registered) use of
  `scipy.optimize` in this exact codebase today. Separately,
  `uk.fn/fn.ctx/func/dom/formula/native/optimize_frontier.py:1,7` (`"""Mean-variance frontier
  helpers — scipy.optimize (#431–438 path)."""` / `from scipy.optimize import minimize`) is a second,
  independent live use of `scipy.optimize.minimize` for the efficient-frontier portfolio-optimization
  formulas (#431-438). **This is directly relevant precedent for the Optimization doc**: constrained
  numerical optimization via `scipy.optimize` is not hypothetical — it is already running in
  production-shaped code in this exact package (`uk.fn/fn.ctx`), twice.

**Relevance to this module**: the econometrics Model Registry's `RegistryStatus`
(`ENABLED/CONDITIONALLY_ENABLED/REGISTRY_ONLY`) plus `ineligibility_reason_vi` pattern is a strong,
proven precedent for how a small-business microeconomics "model" (e.g. a specific optimization
formulation, or a specific scenario/forecast model) could be registered honestly — declared even
when not yet computable, with a machine-readable reason why — rather than either hiding it or
building a fake stub. It is **not** itself a registry of decision/optimization models (all 23 entries
are econometric estimators/tests: OLS, NLS, AR/MA/ARMA, ADF/PP/KPSS unit-root tests, GARCH family,
VAR/VECM/cointegration, variance-ratio test) — no profit-maximization, cost-minimization, or
resource-allocation model is registered here. A microeconomics module would need its own registry (or
an extension of this one) if it wants the same enabled/registry-only honesty — see
`SMALL_BUSINESS_OPTIMIZATION_MODEL.md`.

## 11. Existing calculation services — `CbmPilotEngine`

Located at **two** paths (both confirmed by search, contents identical in shape):
`view/cbm/001/a/cbm-pilot-engine.ts` (canonical, 473 lines, read in full) and
`view/cbm/_shared/cbm-pilot-engine.ts` (duplicate — not diffed byte-for-byte this pass, but its
existence at a `_shared` path suggests an intentional shared copy; flagged, not resolved).

Verified by reading the whole file: it **is** a topologically-sorted Excel-formula-replay engine.
- `listDeps(formula, defaultSheet)` (`cbm-pilot-engine.ts:73-109`) parses A1-style cell refs and
  ranges out of a formula string via regex (`REF_RE`/`RANGE_RE`, lines 50-51, 70-71).
- `evalFormula(formula, defaultSheet, cells)` (`:178-229`) supports a **restricted** Excel grammar:
  cell refs, `+ - * /`, `SUM(range)` (`:224-226`, delegates to `expandSum`, `:135-145`),
  `ROUND(x,n)` half-away-from-zero (`:112-118`, `excelRound`), `NPV(rate,range)` (`:218-222`,
  delegates to `expandNpv`, `:148-175`), and `IF(cond,a,b)` with short-circuit evaluation
  (`:186-205`) — explicitly documented at the top of the file: *"Supports: refs, + - * /, SUM, ROUND,
  NPV(rate,range), IF short-circuit"* (`:2-3`).
- `class CbmPilotEngine` (`:283-472`) wraps a `PilotBundle` (typed at `:6-48`: `editableInputs`,
  `metrics`, `chartMetrics`, `cells: Record<string, number>`, `formulas: Record<string, string>`),
  builds a Kahn's-algorithm topological order over the formula dependency graph
  (`buildTopoOrder()`, `:430-471`), and exposes `setInput(s)`/`resetInputs()`/`recomputeAll()`/
  `metricSeries()`/`chartSeries()` (`:305-375`).

**Reusability assessment**: the **core algorithm** (`listDeps`, `evalFormula`, `buildTopoOrder`,
`recomputeAll`) is generic — it operates purely on the `PilotBundle` JSON shape (cells/formulas/
editableInputs), with no CBM-specific business logic baked into the parsing or topo-sort itself. It
*could* be reused as a generic "spreadsheet-shaped calc engine" for a microeconomics module if that
module's data were expressed in the same `cells`/`formulas`/`editableInputs` bundle shape (e.g. a
small-business cost model authored as named cells with Excel-like formulas). **However**, the class
also carries CBM-pilot-specific code that is not generic: `parityReport()` (`:378-428`) hardcodes
literal CBM Excel cell keys (`'REV-REVCALC_CWS!P10'`, `'FIN-P&L_CWS!E10'`, etc., lines 395-409) to
cross-check against a known-good Excel baseline — this method would need to be stripped or made
data-driven before reuse. **Net**: reusable *pattern and core algorithm*, not a drop-in generic
engine as currently packaged — a microeconomics calc engine would most likely fork/adapt the
`listDeps`/`evalFormula`/`buildTopoOrder` trio into a new, unparameterized-by-CBM module rather than
importing `CbmPilotEngine` directly.

No other calculation-engine-shaped file (topo-sort + formula-replay) was found elsewhere in
`view/**` during this pass; other screens either call the Formula Registry via `ajax()` (§6, §9) or
display data read directly from bundle JSON without recomputation.

## 12-15, 20. Screen patterns and reusable components

These items (setting screens, data-entry screens, analysis screens, chart/modal pattern, reusable
grid/tab/KPI components) are covered with file:line citations in `SMALL_BUSINESS_SCREEN_MAPPING.md`
and its supporting evidence below, to avoid duplicating the same citations twice. Key confirmed
facts, read directly this pass:

- **Settings/assumption-entry screen, real example**: `view/cbm/101/a/` (`cbm101.a.vm.ts` +
  `assumptions.bundle.json` + `index.vue`) — programId `CBM101A` (`programs.json:297-302`), title
  *"SET-CBM-01 — Giả định mô hình CBM"* (`cbm101.a.vm.ts:20`). Its `Assumption` type
  (`cbm101.a.vm.ts:25-39`) has `status: AssumptionStatus` where
  `AssumptionStatus = 'live' | 'frozen' | 'excluded'` (line 23) — a real, working three-state
  provenance/status field (see §17).
- **Chart/modal pattern**: `uk.vue/src/main/webapp/screen-runtime/src/dialog/TableChartModal.vue`
  (63 lines, read in full — this is the **current, already-updated** state, confirming the task
  brief's claim). It wraps `AppShellDialog` (`:7,42`), conditionally renders a named `#picker` slot
  above the chart (`:43-45`, with an explicit doc-comment at `:9-13` explaining its purpose: *"for a
  modal opened over more than one candidate chart, pass a small chart-switcher (e.g. `nts-tab-panel`
  direction="horizontal") here"*), and mounts `<nts-chart>` **only while open**
  (`v-if="openBool"`, `:47` — matches LAW.md's "table → button → modal chart, never
  auto-rendered" framing). Props: `title`, `option: Record<string, unknown>`, `width`, `chartHeight`
  (`:17-29`); `open` is a `defineModel<boolean>` (`:31`).
- **KPI-strip component**: `view/cbm/cbm-kpi-strip.vue` (55 lines, read in full) — a purely
  presentational component: `defineProps<{items: Array<{label: string; cell: FmtCell; hint?: string}>}>()`
  (`:4-6`), renders a CSS-grid strip of label/value/hint triples (`:9-17`), with a `.is-neg` class
  for negative values (`:13`, `:44-46`). No data-fetching or computation of its own — a pure
  presentation leaf, fed by the VM.

## 16. Validation framework

**Client-side**: real, hand-written imperative validation inside the VM's save method, not a
declarative schema layer. `view/sys/101/a/sys101.a.vm.ts:84-99` (read directly) —
`async saveCompanyInfo()`, commented `/** OP-01: validate đủ field bắt buộc trước khi Lưu */`
("validate all required fields before Save") — checks required-field presence
(`if (!form.tenDoanhNghiep || !form.maSoThue || ...) { this.errorMessage.value = '...'; return; }`,
lines 87-90) and a numeric range (`namTaiChinhBatDau` must be an integer 1-12, lines 91-97), writing
into a `readonly errorMessage = ref<string | null>(null)` field (line 43) that the template presumably
binds to for display (not verified this pass). This is the concrete shape a new module's settings
screens (`SBIZ001A` etc., Screen Mapping doc) should follow: per-field imperative checks in the save
handler, an `errorMessage` ref for display, no separate validation-schema library found in use here.

**Server-side**: `Ninja`'s own `ValidationError` handler is real and wired: `config/api.py:58-64` —
`@api.exception_handler(ValidationError) def on_validation_error(request, exc): return
api.create_response(request, {"code": "VALIDATION_ERROR", "message": "Dữ liệu không hợp lệ", "details": exc.errors}, status=422)`
— confirming Ninja's Pydantic-schema-driven request validation is live infrastructure at the API
layer (422 responses with structured error details), available to any new microeconomics endpoint
without extra plumbing. Client-side per-field validation conventions in `*.vm.ts` were not directly
verified this pass.

## 17. Provenance / data-source framework

**Real, working precedent exists — but it is CBM-local, not a repo-wide taxonomy.**
`AssumptionStatus = 'live' | 'frozen' | 'excluded'` (`cbm101.a.vm.ts:23`) is a genuine three-state
tag on every assumption row, driving real UI behavior (`FilterMode = 'all' | 'live' | 'frozen'`,
line 49; `counts: {total, live, frozen, excluded}` in `AssumptionsBundle`, line 45). A free-text
`sourceNote` field also exists and is populated with real explanatory content:
`readonly sourceNote = 'SET registry W11: 18 live drivers → topo DAG. Frozen = defaults (incl. 6
Excel formulas reclass E). Teaching excluded.'` (`cbm101.a.vm.ts:62-63`). This confirms the task
brief's specific claim ("CBM's live vs frozen assumption status") is accurate, with exact citation.

**No evidence was found in the files read this pass of a formal, repo-wide provenance taxonomy**
matching the brief's `USER_OBSERVED/SEED_DEMO/DERIVED/ESTIMATED/SCENARIO/ASSUMPTION` vocabulary as
named enum values or constants anywhere outside CBM's local `live/frozen/excluded`. The `_SERIES`
literal list in `cbm_web_service.py:54-59` (§7) is unambiguously SEED_DEMO-shaped data but carries no
tag identifying it as such in code — its provenance is only knowable by reading the source, not by
any runtime-inspectable field. This is a real gap for the new module to fill, not a rediscovery of
existing infrastructure — see `SMALL_BUSINESS_DATA_PROVENANCE.md`.

## 18. Codegen/routing — concrete commands and generated files

Covered in full in §1. Generated-file list, all confirmed by path reference in the codegen source
read this pass (not all opened, but all referenced by name in code that was read):
`screen-runtime/types/routing-graph.generated.ts`, `screen-runtime/types/screen-dev-loaders.generated.ts`
(`generate-routing-graph.cjs:12-13`), a global-components `.d.ts` (`generateGlobalComponentsDts`,
`sync-codegen.cjs:98`), hub IDE config and two tsconfig variants (`sync-codegen.cjs:99-101`), a
screen asset manifest (`generateScreenAssetManifest`, `sync-codegen.cjs:105`), plus a codegen-run
stamp at `.generated/.codegen-stamp.json` (`sync-codegen.cjs:22`). No single bare `npm run
generate:routing`-style command was found; codegen is invoked programmatically via `syncCodegen()`
from within the project's unified `uk.cjs` CLI (`package.json` scripts all route through
`node build/cli/uk.cjs`) — the exact subcommand that triggers it was not traced to a specific CLI
flag this pass (flagged for follow-up).

## 19. UK screen conventions — LAW.md and its precedence

`.claude/LAW.md` (37 lines, read in full) states its own precedence order explicitly
(`LAW.md:5-15`): **(1)** user message this session, **(2)** `LAW.md` itself — *"SSOT duy nhất cho
routine screen edit (Lane C), toàn bộ `uk.fn/**/view/**`"* (line 7), **(3)** whichever skill is
invoked, **(4)** two path-scoped reference docs read only when the touched path matches:
`fn-uk-constitution.md` for `uk.fn/**/view/**` and `fn-be-python-ddd.md` for `uk.core/**`,
`uk.fn/fn.ctx/**` (line 10-11, both confirmed to exist and were read in full — §4, §7/§9). **(5)**
Three older docs — archive `.mdc`, `U1` (`09-uk-fn-vue-design-constitution.md`), and
`FINAL-UI-CONSTITUTION.md` — are explicitly demoted to "tra cứu chi tiết/rationale... không MUST,
không được override LAW.md" (lines 12-15), with a note that these three previously all
self-declared as SSOT simultaneously and were reconciled 2026-08-31 (`CONSOLIDATION.md` Round 4,
referenced but not itself read this pass). **This confirms the task brief's claim precisely**:
`LAW.md` is the real, currently-designated single source of truth, superseding the three competing
docs by name.

Concrete MUST rules most relevant to a new microeconomics module, all cited from `LAW.md:17-30`:
desk layout is Criteria B1 → optional card row → content (KPI/B2, MD, table‖chart) → `#actions`
(line 18); B1 = one bordered "chrome box," label above control, `width: fit-content` (line 19); B2 =
label-left/control-right pattern (line 20); a fixed `--uk-app-gap: 15px` between sibling B2/criteria
blocks (line 22); decision/aside cards are always one horizontal row, `1/4` width each even for a
single card, capped/scrolled past 5, **never** full-width or stacked (line 23); units live **inside**
the number cell, never as an external span; table units go on the column header, never embedded in
cell text (line 24); the table‖chart pair is **always both panes shown together — toggling between
them is explicitly forbidden** ("cấm toggle XOR", line 25); analysis tabs are vertical, nested tabs
are forbidden (line 26); analysis desk max-width is 1400px, the 2400px fill-width variant is reserved
for grid-list "fleet" screens only (line 27); and, directly load-bearing for this module: **"Formula:
toán = Python `FormulaCatalog`; VM không nhân bản `WACC_CANONICAL`"** (line 29) — i.e. any
microeconomics calculation must be evaluated through the Python `FormulaCatalog`/eval pipeline (§9),
never re-implemented as a duplicate formula inside a `*.vm.ts` file. This is a hard architectural
constraint on how the new module's calculation layer must be built, not just a style preference.

## Cross-cutting flags for the reader

- **Two calc engines exist conceptually but only one Formula Registry exists structurally.** The
  Python `FormulaCatalog`/eval pipeline (§9) is the SSOT for *scalar corporate-finance formulas*.
  `CbmPilotEngine` (§11) is a *spreadsheet-replay engine* for a specific pilot's bundle data. Neither
  is an optimization/LP solver (§ separate `SMALL_BUSINESS_OPTIMIZATION_MODEL.md`) — that capability
  does not exist anywhere in this codebase today (only `scipy>=1.11` is installed, in
  `uk.fn/fn.ctx/requirements-formula.txt:6`, with **no** `PuLP`/`or-tools`/`cvxpy` found in any
  dependency file repo-wide — confirmed by a repo-wide grep of `*.txt`/`*.toml`/`*.py` for those
  names, zero matches outside worktree copies of the same files already covered).
- **`CẤM numpy/pandas/scipy trong uk.core common source`** (`.claude/fn-be-python-ddd.md:21`) is a
  real, currently-enforced constraint, corroborated structurally: `uk.core/requirements.txt:12`
  contains the comment *"# Formula scientific stack lives in uk.fn/fn.ctx (see
  requirements-formula.txt) — not uk.core common"*, and `uk.fn/fn.ctx/requirements-formula.txt`
  (8 lines, read in full) is a **separate** requirements file listing `numpy>=2.0`, `pandas>=2.2`,
  `scipy>=1.11`, `numpy-financial>=1.0` with the header *"install into host venv... Do NOT import
  these from uk.core common source."* Any optimization/statistics code for the new module belongs in
  `fn.ctx`, not `uk.core`.
