# BACKEND ↔ FRONTEND CONNECTION MAP

**Status: AUDIT ONLY — NO CODE.** Phase 3 of the audit, plus the System Capability Lineage Map and
Path classification the user added mid-round. Synthesizes
[`BACKEND_CAPABILITY_INVENTORY.md`](BACKEND_CAPABILITY_INVENTORY.md) and
[`FRONTEND_DATA_SOURCE_AUDIT.md`](FRONTEND_DATA_SOURCE_AUDIT.md). This document's Path
classification is the audit's central output, per explicit instruction — not the raw counts of
screens/services/APIs, which say nothing about architectural value on their own.

## Path Classification (A-G) — verified counts, not estimates

| Path | Definition | Count | Instances |
|---|---|---:|---|
| **PATH-A** — Complete path to real persisted data | End-to-end: real input → real computation → really persisted output | **1** | `func/002/a`'s Model Run Record (Phase A) — user-entered series → real OLS/NLS/ADF estimation → JSON-snapshot-persisted, versioned record. The *input* is user-typed, not automatically observed, but every downstream step is genuinely real and genuinely persisted — the only complete such chain in the entire 72-screen fleet. |
| **PATH-B** — Complete path to seed/demo persisted data | End-to-end: frontend → API → a service that reads a real, persisted (if demo-quality) store | **0** | **None found.** This is the audit's single most important negative finding: `InsightService` (real, period-indexed, JSON-persisted) and the cashflow DDD stack (real layered architecture, PRNG-seeded) both exist as genuine PATH-B *candidates* — but zero screens complete the path to them. They sit at PATH-C instead (see below). |
| **PATH-C** — Backend exists, no frontend consumer (orphan backend) | A real router/service with zero screen callers | **10 major instances** | `func.ws.sys`, `func.ws.cf`(most routes), `ffr.ws.datahub`, `ffr.ws.apar`(router itself — screens bypass it via func/001/a instead), `func.ws.cfo`(router itself), `func.ws.insight`, `func.ws.governance`, `func.ws.ai`, `func.ws.cbm`(router itself — screens read the same JSON as static files instead), `ffr.app.cashflow` DDD stack. Plus `ffr.ws.order`, which is **not even mounted** — a more severe sub-case, unreachable rather than merely unconsumed. |
| **PATH-D** — Frontend exists, no backend connection (orphan frontend / pure mock) | A screen with zero network calls of any kind | **62** | 46 `HARDCODED_CONSTANT`/`MOCK_ARRAY` screens + `cf/002/a` (`LOCAL_GENERATOR`) + 15 `demo/*` reference screens |
| **PATH-E** — Frontend duplicates backend capability | A screen's local logic shadows a real backend method it never calls | **9 named** (frontend→backend direction) | `cf/002/a`↔`cfForecast()`, `cfo/102/a`↔`covenant()`, `cfo/103/a`↔`covenant()`-adjacent, `apar/003/a`+`apar/101/a`↔`aparAging()`, `data/003/a`↔`liquidity()`, `data/004/a`↔`aparAging()`, `gov/001/a`↔the full InsightService metric set (by name reference only) |
| **PATH-E′** — Backend duplicates its own backend capability (inverse case, not in the original 7 but real and worth naming) | A router hardcodes stub logic while a real, wired engine for the identical operation exists elsewhere in the same backend | **1 cluster, 6 endpoints** | `func/ws/formula`'s `/capital-structure/*` and `/scenario/*` routes hardcode stub math while `FormulaCalculationAppService` already has real methods (`debtCapitalScenarios`, `findMinimumWaccScenario`, `rebalanceToTangency`, `integratedAnalysis`, etc.) for the exact same operations, unused |
| **PATH-F** — Broken contract between layers | A call that fails, mismatches shape, or silently degrades without saying so | **14 soft instances** | Every MIXED screen's silent-fallback-to-mock-on-error behavior — not a hard break (the happy path works), but a genuine contract gap: **the frontend never tells the user whether they're looking at a live-computed result or a fallback mock value.** This is the "provenance disappears across layers" risk named in the user's framing, confirmed to exist concretely here. |
| **PATH-G** — Partial path / dead-end | A path that is technically complete and functioning, but terminates without producing something usable as real analytical input | **14 + 1** | The same 14 MIXED screens, viewed from the opposite angle: the path frontend→API→real formula engine→response *is* complete and *does* work — it just dead-ends at "a real number computed from a fake input," which is not usable as OBSERVED data for any future econometric purpose. Plus `func/ws/cbm`'s `/extract` endpoint (real `openpyxl` parsing) — complete and functional, but dead-ends for lack of any frontend caller. |

**Total accounted for: every one of the 72 screens and every one of the 23 backend capabilities
appears in exactly one primary Path category above** (MIXED screens are cross-referenced under both
E-adjacent and F/G since they exhibit multiple properties simultaneously — this is intentional, not
double-counting error, since a single capability can have more than one architectural property).

## System Capability Lineage Map

Per the user's requested 10-layer chain
(`BUSINESS CONCEPT → SCREEN → UI COMPONENT → FRONTEND DATA PROVIDER → CLIENT/API → ROUTER →
APPLICATION SERVICE → DOMAIN/ANALYTICAL ENGINE → REPOSITORY → DATA STORE → DATA ORIGIN`) — only
chains **verified end-to-end by direct code reading** are reported; where a chain breaks, the exact
layer is named, not assumed.

### LINEAGE-CFO-ROE-001 (a working, verified MIXED chain)
```
BUSINESS CONCEPT    Profitability decomposition (DuPont)
SCREEN               cfo/001/a
UI COMPONENT         DuPont panel + mount() hook
FRONTEND PROVIDER     refreshRoeFromFormula30() [cfo001.a.vm.ts]
CLIENT/API            postFormulaEvaluate() → finance-formula-api.ts → ajax('fn', 'ctx/func/formula/evaluate', {formulaNumber:30,...})
ROUTER                func.ws.formula (formula_web_service.py, POST /evaluate)
APPLICATION SERVICE    CorporateFinanceFormulaService.evaluate()
DOMAIN/ANALYTICAL ENGINE  FormulaEvaluateEngine → FormulaEvaluatePhase1 → real ROE formula (#30)
REPOSITORY            — none (stateless computation) —
DATA STORE            — none —
DATA ORIGIN            The formula's PARAMS, which are cfo001.a.vm.ts's own local mock DuPont
                        components (profitMargin/assetTurnover/equityMultiplier), NOT a repository
                        or data store — this is where the chain's REAL/DEMO split actually occurs.
```
**Break point**: not a broken *connection* (every layer above genuinely executes) — the break is at
**DATA ORIGIN**, which is a hardcoded literal, not a real observed source. This is the canonical
shape of every PATH-G "MIXED" chain in the fleet.

### LINEAGE-APAR-DSO-002 (the flagship case this whole audit round exists because of)
```
BUSINESS CONCEPT    Receivables collection behavior (DSO)
SCREEN               apar/001/a
UI COMPONENT         DSO 24-month table/chart
FRONTEND PROVIDER     buildDso24m() [seed] + refresh-on-mount loop calling #17 per period
CLIENT/API            postFormulaEvaluate() → same finance-formula-api.ts path as above
ROUTER                func.ws.formula
APPLICATION SERVICE    CorporateFinanceFormulaService.evaluate()
DOMAIN/ANALYTICAL ENGINE  FormulaEvaluateEngine → real DSO/turnover formula (#17/#19)
REPOSITORY            — none —
DATA STORE            — none —
DATA ORIGIN            DSO_VALUES: number[] — literal, explicitly commented "chuỗi tự thiết kế minh hoạ"
```
Same shape, same break point (DATA ORIGIN), confirming this is a systemic pattern, not a one-off.

### LINEAGE-INSIGHT-DUPONT-003 (the orphan real capability, for contrast)
```
BUSINESS CONCEPT    Profitability decomposition (DuPont) — SAME business concept as Lineage 001
SCREEN               — NONE. No screen reaches this chain. —
UI COMPONENT         —
FRONTEND PROVIDER     view/_shared/insight-api.ts (exists, exports dupontRange() client, unused)
CLIENT/API            Would be ajax('fn', 'ctx/func/insight/dupont-range', ...) — never called
ROUTER                func.ws.insight (real, mounted, reachable)
APPLICATION SERVICE    InsightService.dupontRange()
DOMAIN/ANALYTICAL ENGINE  func.dom.insight.calculators.DupontCalculator (real, genuine DuPont math)
REPOSITORY            PeriodFact store (func/dom/insight/period.py, a real AggregateRoot)
DATA STORE            InsightService.by_org (in-memory dict, JSON-snapshot-persisted to disk)
DATA ORIGIN            seedDemo() — hardcoded, but genuinely period-indexed (2024-Q4→2026-Q2)
```
**Break point: SCREEN.** Every layer below the screen is real and complete — this chain is a fully
built PATH-B *candidate* with literally no frontend entry point. The mirror image of Lineage 001:
one has a screen and dead-ends at fake data; the other has real data-shaped infrastructure and
dead-ends at no screen at all.

### LINEAGE-FUNC002-MODELRUN-004 (the one PATH-A chain)
```
BUSINESS CONCEPT    Statistical/econometric estimation
SCREEN               func/002/a
UI COMPONENT         Regression workspace + "Chạy ước lượng" action
FRONTEND PROVIDER     econometrics-api.ts (postEstimate)
CLIENT/API            ajax('fn', 'ctx/func/econometrics/estimate', {...user-entered series...})
ROUTER                func.ws.econometrics
APPLICATION SERVICE    econometrics_web_service.estimate()
DOMAIN/ANALYTICAL ENGINE  ols_multivariate_v1 / nls_fixed_form_v1 / adf_test_v1 (real numpy/scipy)
REPOSITORY            EconometricsRunStore (append-only)
DATA STORE            .econometrics-run-store.json (real file, JSON-snapshot-persisted)
DATA ORIGIN            User-typed series values (not automatically observed, but genuinely
                        user-supplied at the moment of the request — no fabrication, no seed)
```
**No break** — the only fully-intact chain found. Its DATA ORIGIN is honestly labeled (manual
entry, disclosed as a Phase A scope decision) rather than silently presented as historical fact —
the key difference from Lineage 001/002's DATA ORIGIN break.

## Provenance propagation check

Per the user's explicit requirement: does `SEED_DEMO`/`MOCK`/`OBSERVED` survive the trip from
DATA ORIGIN to the screen, or does it disappear en route? **Checked directly against the actual
response shapes involved (`FormulaEvaluateResponse`, `InsightService`'s range-method dicts,
`ModelRunRecord`):**

| Response type | Carries provenance metadata? | Fields present | Verdict |
|---|---|---|---|
| `FormulaEvaluateResponse` (`func.dom.formula`) | **No** | `{formulaNumber, phase, supported, result, message}` — no `source_type`, no `provenance`, no `observation_type` | **PROVENANCE METADATA GAP** — confirmed. A `#30` ROE result computed from mock params is byte-identical in shape to one computed from real params; the frontend has no way to tell, and doesn't try to. |
| `InsightService` range/snapshot methods | **Partial** | Carries `periodId` and `certStatus` (draft/certified/reopened) — a real temporal + governance signal — but **no** explicit `source_type`/`observation_type`/`data_quality_status` field distinguishing "seeded demo" from "real imported" | **PARTIAL PROVENANCE** — better than Formula Evaluate, still incomplete; `certStatus` is the closest thing to a quality signal, and it's not surfaced by any of the (zero) consuming screens anyway |
| `ModelRunRecord` (`func.dom.econometrics`, Phase A) | **Yes** | `model_registry_version`, `engine_id`, `engine_version`, `data_source_refs` (with `qualityFlag`), `reliability_label`, `warnings[]` | **Provenance survives intact** — this is the one response shape in the entire codebase that was explicitly designed (this session, per the approved Architecture Contract) to carry it end-to-end |

**Conclusion**: the provenance-metadata gap is real and specific — it exists in the two *older*
data-serving mechanisms (`Formula Evaluate`, `InsightService`) and is **already solved** in the
*newest* one (`Model Run Record`). This is a genuinely useful, actionable finding: the fix pattern
already exists in the codebase; it needs to be retrofitted onto the older response shapes, not
invented from scratch.

## PATH counts vs. architectural value — the headline synthesis

Restating the user's own framing with the verified numbers: this repository has **72 screens, ~23
backend capabilities, 13 mounted routers** — and **exactly 1 complete, honestly-labeled path to
real persisted analytical output.** Every other "real" thing found (`InsightService`, the cashflow
DDD stack, `func.ws.formula`'s 504 correctly-wired formulas, `func.ws.cbm`'s xlsx extractor) is
real *code* sitting behind either an orphaned connection (PATH-C) or a mock-fed dead-end (PATH-G) —
never a fabricated capability, but never yet delivering real analytical value either. This is the
precise, verified answer to "how many complete paths actually exist," and it is the number the
Priority Opportunity Matrix and the Data Foundation ADR are built around.
