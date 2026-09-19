# System Canonical Data Graph

**Status: RESEARCH — NO CODE CHANGED.** Second-order review of the 22-document audit
(`docs/research/system_audit/01-22`). This document does not re-audit screen-by-screen; it
reconstructs the application as data lifecycles, per the review directive's §2. **One finding in
this document corrects a load-bearing claim from the original audit — read §1 first.**

## 0. Self-review method, applied

For every major finding carried forward below, the 10-question test was applied: what's the actual
evidence, symptom vs. root cause, screen-level vs. architecture-level, missing backend capability,
disconnected frontend, duplicated logic, incorrect state ownership, missing persistence, missing
domain events, missing source-of-truth ownership. Where the original audit's conclusion held up,
it's cited, not re-derived. Where it didn't, it's corrected explicitly, with the new evidence shown.

## 1. CORRECTION — `InsightService`'s "orphaned real methods" claim was wrong

`09_ANALYTICS_ENGINE_AUDIT.md` §4 and `05_SOURCE_OF_TRUTH.md` both stated (carried forward from a
2026-09-01 pass, marked PENDING re-verification in `01`/`02`/`09`): *"`InsightService.aparAging()`/
`.cfForecast()`/`.liquidity()`/`.covenant()` are real, working methods with zero screen callers."*
**Re-reading the actual source this pass (`insight_app_service.py:302-349,1005-1065`) shows this
is only half true, and the half that's wrong is the important half:**

```python
def covenant(self, org_tax_id=None):
    c = self.covenant_by_org.setdefault(org, self._newCovenant())  # ← hardcoded seed, not derived
    return {..., "stubApp": True}                                   # ← self-flagged

@staticmethod
def _newCovenant():
    return {"icr": 3.4, "icrMin": 3.0, "dscr": 1.42, ...}           # ← literal constants

@staticmethod
def _newApar():
    return [{"invoiceId": "INV-AR-2026-101", "partner": "Cty CP ABC", "amountVnd": 20e9, ...}, ...]
    # ← literal fabricated invoice rows, not derived from any transaction
```

**Corrected classification**: `cfForecast()` and `aparAging()` and `covenant()` are themselves
hardcoded-stub methods — not thin wrappers around real computation, not derived from any real
transactional data, and each response is self-tagged `"stubApp": True` (the code's own author
already marked these as non-production). **Only `liquidity()` is genuinely partial**: it computes
real ratios from a real `PeriodFact`'s fields (`TS_NHANH`/`NO_NHANH`/`TIEN`/`AR`) *if* a fact with
`hasDupontPack()` exists — but still self-tags `"stubApp": True`, and falls back to an all-null stub
shape when no fact exists. Since the only path that would ever populate a real `PeriodFact`
(`POST /bctc/import`) also has **zero confirmed screen callers** (`03_SCREEN_REGISTRY.md`:
`DATA002A`, the BCTC screen, has zero `ajax()` calls), `liquidity()` in practice runs on empty state
today, same as the other three.

**Why this matters (10-question test applied)**: this was a symptom misread as a root cause. The
original claim ("real backend exists, just needs a caller wired up") implied a cheap "connect, not
build" fix. The corrected finding is that **the backend method itself needs to become real first** —
wiring `APAR001A` to `aparAging()` today would replace one fake dataset (`buildArRows()`'s hardcoded
array) with a different fake dataset (`_newApar()`'s hardcoded array), producing a real HTTP round
trip to a fake result. This is architecturally better (one fake source instead of four — see §5,
`CANONICALIZE` not `CONNECT`) but must not be sold as "making the data real," because it isn't.
`ANALYTICS_CANONICALIZATION_PLAN.md` reflects the corrected two-step plan.

## 2. What the original audit got right (re-confirmed, not re-derived)

- The Formula Registry (`#1-519`) and its dispatch engine are genuinely real (`09`§1) — this holds;
  spot-checked again this pass against `formula_evaluate_phase1.py`'s dispatch table, unchanged.
- The `/capital-structure/*`/`/scenario/*` dedicated-route stub-vs-real-engine split (`09`§2) holds
  — this is a different kind of fake-vs-real split than §1 above (here the REAL engine exists and is
  reachable via a different route; for InsightService's 3 stub methods, no real engine exists
  anywhere to redirect to).
- The Econometrics Model Registry's honest `RegistryStatus` gating (`09`§5) holds, and is in fact
  the pattern this document recommends `InsightService` adopt for its own stub methods (§5 below) —
  rather than silently returning fabricated data with a `stubApp` flag nobody reads, return an
  explicit "not yet computable" status the frontend can render honestly, matching the
  `MODEL_REGISTRY_ONLY` precedent.
- The 4 fake-data-backed CRITICAL notifications (`14`) — re-confirmed, see
  `ALERT_TRUST_RECONSTRUCTION.md`, unchanged by this correction (their data sources are screen-local
  hardcoded arrays, e.g. `cfo002.a.vm.ts`'s `buildZRows()`, not `InsightService` at all).
- The systemic settings-CRUD fake-success pattern (`06`) — re-confirmed, this document's §4 restates
  it as a lifecycle-stage graph rather than a screen table.

## 3. The canonical lifecycle graph, per the directive's requested shape

```
CONFIGURATION → MASTER DATA → INPUT → VALIDATION → PERSISTENCE → DOMAIN → ANALYTICS
   → DERIVED DATA → INSIGHT → KPI → REPORT → ALERT → NOTIFICATION → USER
```

Mapped against what actually exists, per stage, with tags (**EXISTS** / **PARTIALLY EXISTS** /
**MISSING** / **BROKEN** / **FAKE** / **DUPLICATED**):

| Stage | Real implementation | Status |
|---|---|---|
| CONFIGURATION | `fixtures.py` overlay (CFO/Sys), nothing for CF/APAR/DATA/Form | **BROKEN** (non-durable) + **MISSING** (no store at all for 4 of 6 settings domains) |
| MASTER DATA | `SbizStore` (Business/Material/Unit/Category/Supplier/Channel) | **EXISTS** (SBIZ only) |
| INPUT | `SbizStore`'s save functions; every other screen's local mutation | **EXISTS** (SBIZ) / **BROKEN** (everywhere else, `06`) |
| VALIDATION | Ad hoc per-screen, inconsistent, mostly absent server-side | **PARTIALLY EXISTS** |
| PERSISTENCE | JSON-file singleton (proven), overlay (non-durable), in-memory `ffr` repos, `localStorage` | **PARTIALLY EXISTS** — a real, proven pattern exists and is under-applied |
| DOMAIN | `SbizStore`, `InsightService`, `EconometricsRunStore` shapes | **EXISTS**, inconsistently used |
| ANALYTICS | Formula Registry (real), Econometrics Registry (real, honestly gated), `InsightService`'s 3 stub methods (**FAKE**, §1) | **PARTIALLY EXISTS** |
| DERIVED DATA | Formula-evaluate results (real when called with real input) | **PARTIALLY EXISTS**, gated entirely on INPUT being real |
| INSIGHT | No dedicated "insight" layer beyond raw formula output — screens compute their own interpretation inline | **MISSING** as a distinct architectural layer |
| KPI | KPI strips (`sbiz-kpi-strip.vue`, `cbm-kpi-strip.vue`) — correctly reactive to whatever feeds them | **EXISTS** (mechanism), inherits upstream reality |
| REPORT | CSV/txt Blob downloads of the same mock arrays the screen shows | **FAKE** (mislabeled — CSV called Excel, txt called PDF, `13`) |
| ALERT | `notification-service-state.ts` + `UkNotificationWidget.vue` | **EXISTS** (mechanism), **FAKE** (4 of 7 alert *contents*, `14`) |
| NOTIFICATION | Same store, fleet-wide render | **EXISTS** |
| USER | N/A | N/A |

**Reading this table**: the lifecycle has real infrastructure at 3 non-adjacent points
(MASTER DATA/PERSISTENCE for SBIZ, ANALYTICS' formula engine, ALERT/NOTIFICATION's store mechanism)
and is broken or missing at every stage in between for every other module. This is the same
conclusion `21_SYSTEM_INTEGRITY_SCORE.md` reached ("real infrastructure exists in isolated
pockets"), now expressed as a lifecycle graph instead of a screen tally, and slightly sharpened by
§1's correction (ANALYTICS is weaker than previously stated).

## 4. Per-entity graph: SOURCE → DATABASE → REPOSITORY → SERVICE → API → STATE → CONSUMERS

| Entity | Source | DB | Repository/Service | API | State | Consumers |
|---|---|---|---|---|---|---|
| SbizMaterial | User input, `SBIZ004A` | JSON file (`SBIZ_STORE_PATH`) | `SbizStore` | `POST /sbiz/materials*` | None cached (refetch-on-mount) | `SBIZ004A` |
| PeriodFact | `POST /bctc/import` (real endpoint, **zero callers**) | JSON file (`INSIGHT_STORE_PATH`) | `InsightService` | `/bctc/import`, `/periods`, etc. | None | Would be `GOV001A`, `DATA002A` — neither actually reads real `PeriodFact` data today (`GOV001A` reads real *period metadata*, not statement fields; `DATA002A` is mock) |
| Covenant params | **Nowhere real** — `_newCovenant()`'s hardcoded literals | JSON file, but only ever holds the seed | `InsightService.covenant()` | `/covenant` | None | `CFO002A` doesn't call this at all — has its own separate `dscrHienTai=1.42` hardcode (a *second*, independent fabrication of the same concept, not even reading the *fake* backend one) |
| AR/AP aging | **Nowhere real** — `_newApar()`'s hardcoded literals | JSON file, seed only | `InsightService.aparAging()` | `/apar/aging` | None | Zero — `APAR001-003A`/`DATA004A` each independently fabricate their own separate aging data instead |
| Cash forecast | **Nowhere real** — `_newCf()`'s hardcoded literals | JSON file, seed only | `InsightService.cfForecast()` | `/cf/forecast` | None | Zero — `CF002A` independently fabricates its own forecast |
| Formula evaluate result | Real, whatever `#N` + real input produces | N/A (stateless) | `FormulaEvaluateEngine` | `POST /evaluate` | None | 21 screens (`03`) |
| Econometrics ModelRun | Real, actual OLS/NLS/ADF computation on user-typed series | JSON file (`MODEL_RUN_STORE_PATH`) | `EconometricsRunStore` | `/econometrics/*` | None | `FUNC002A` |
| UkNotification | Producer screen's own `watch()` | None (in-memory, session-only) | `notification-service-state.ts` | N/A (frontend-only) | Global reactive singleton | Every screen via `UkNotificationWidget.vue` |

## 5. Analytical flow: RAW DATA → TRANSFORMATION → ALGORITHM → RESULT → INSIGHT → KPI/REPORT/ALERT

Two real, complete instances found; both stop at "RESULT," neither reaches a dedicated "INSIGHT"
layer (there isn't one, per §3):

1. **SBIZ break-even**: `SbizProduct` (raw, but `localStorage`-tier, `07`) →
   `postFormulaEvaluate(#137/#138/#396)` (real algorithm) → break-even result → `SBIZ009A`'s KPI
   strip + chart. **Complete through KPI, no report/alert leg.**
2. **Econometrics OLS/NLS/ADF**: user-typed series → real `curve_fit`/OLS engine → `ModelRunRecord`
   (persisted, with real provenance metadata) → `FUNC002A`'s run list. **Complete through
   persistence + display, no KPI/report/alert leg** (this is a research-tool screen, not a
   dashboard — a KPI/alert leg may not even be the right target for this entity).

Every other analytical flow in the app breaks at RAW DATA — the algorithm and result stages are
frequently real (formula-correct), but the raw input feeding them is fabricated, per
`09`/`17`/`20`'s already-established findings, unchanged by this review.

## 6. What genuinely does not exist anywhere (do not invent it in the implementation plan)

- A dedicated "Insight" architectural layer (interpretation/narrative on top of raw analytics
  results) — every screen currently does this inline, ad hoc, in its own `.vm.ts`.
- Any real transactional-entry backend for Sales, Production, or generic AR/AP invoices — `SbizStore`
  covers Settings-tier master data only; no module in this app has a real transaction-capture
  backend yet (SBIZ's own Input Data phase, C01+, is not built — `SMALL_BUSINESS_SCREEN_COUNT_PROPOSAL.md`).
  This is *why* `InsightService`'s 3 stub methods can't be trivially "made real" — there is no real
  transaction source to derive them from yet, anywhere in the codebase.
- A shared validation/business-rules engine (`07`) — every screen validates ad hoc.
- A real report-rendering engine (`13`).
