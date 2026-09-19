# FULL SCREEN FLEET INVENTORY

**Status: RESEARCH — NO CODE.** Complete, evidence-based inventory of every screen registered in the
frontend's routing SSOT, cross-referenced against the navigation/Program registry and disk. This is
the first pass built directly off the **regenerated** codegen files (`routing-graph.generated.ts`,
`screen-dev-loaders.generated.ts`, `programs.json`), not off a hand-maintained count.

## Sources used

- **Registries (read in full):** `uk.vue/src/main/webapp/screen-runtime/types/routing-graph.generated.ts`,
  `.../screen-dev-loaders.generated.ts`, `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json`.
- **Prior research reused (cited inline as `[SSA]`, `[FDSA]`, `[BFCM]`, `[BFCOV]`):**
  `SYSTEM_SCREEN_AUDIT.md` (SSA — per-screen Purpose/Domain/Capability, 72 screens),
  `FRONTEND_DATA_SOURCE_AUDIT.md` (FDSA — per-screen data-source classification, 72 screens),
  `BACKEND_FRONTEND_CONNECTION_MAP.md` (BFCM — Path A-G classification, lineage traces),
  `BACKEND_FRONTEND_COVERAGE_MATRIX.md` (BFCOV — 4-axis Code/Connection/Data/Decision maturity,
  72 screens grouped by verified-identical score).
- **Taxonomy references:** `OBSERVATION_TYPE_ARCHITECTURE.md`, `REAL_DATA_READINESS_REASSESSMENT.md`.
- **Newly verified this pass (not in any prior doc):** `FUNC002_A` — read directly
  (`func002.a.vm.ts`, 249 lines) because it does not appear as a row in `SYSTEM_SCREEN_AUDIT.md` at
  all (that audit's FUNC module only lists `FUNC001_A`). Confirmed to match the `func/002/a`
  descriptions already present in `BFCM`/`BFCOV` (the PATH-A "Model Run Record" screen) — those
  prior docs did cover its backend chain even though the screen-inventory doc missed the row.
- **Disk verification:** every one of the 73 `view/<module>/<nnn>/<letter>/` directories checked for
  `index.vue` and `*.vm.ts` presence (bash existence check, not inferred).

## Methodology note on the Provenance column (REAL / SEED_DEMO / MOCK / MIXED / UNWIRED)

This exact 5-word label set does not appear verbatim in `OBSERVATION_TYPE_ARCHITECTURE.md` or
`REAL_DATA_READINESS_REASSESSMENT.md` (those define a 7-type observation taxonomy and an 8-level
data-maturity model, respectively — richer but not this shape). It is synthesized here, traceably,
from two already-established axes:

- `BFCOV`'s **Axis 3 (Data Maturity)**: `MOCK` / `SEED_DEMO` / `PERSISTED_DEMO` / `OBSERVED` / `VALIDATED`
- `BFCM`'s **Path classification**, specifically the PATH-D (disconnected) vs. PATH-F/G
  (connected-but-mock) vs. PATH-A (complete real chain) distinction.

Mapping rule applied (stated explicitly so every cell is traceable, not guessed):

| Provenance | Rule applied |
|---|---|
| **REAL** | `BFCOV` Axis 1/2 = `INTEGRATED`/`END_TO_END` **and** Axis 3 = `OBSERVED` (or the screen is itself a live compute engine with no fabricated placeholder standing in for data — see `FUNC001_A` caveat below). |
| **SEED_DEMO** | `FDSA`'s `STATIC_JSON` bucket, which `BFCOV` row 28 explicitly labels **"SEEDED-FROM-REAL-SOURCE-DOCUMENT"** — i.e. content extracted from a genuine source document, served through real code, not hand-invented. |
| **MIXED** | `FDSA`'s named 13-screen "real `postFormulaEvaluate()` call on mount, mock/local params, silent fallback on error" set — a real backend round-trip wrapping a fabricated input, per `BFCOV` Axis 2=`PARTIAL`. |
| **MOCK** | `BFCOV` Axis 2=`DISCONNECTED`, Axis 3=`MOCK`, **and** the screen displays fabricated content that is presented as if it were real analytical/business data (ratios, balances, forecasts, checklists referencing real metrics). |
| **UNWIRED** | Same `DISCONNECTED`/`MOCK` pair, but the screen is a **pure configuration/CRUD form or stub dialog with no analytical claim at all** — thresholds, entity profile fields, RBAC matrix, credit-limit lists, upload-preview stubs. No "real vs. fake data" question meaningfully applies because nothing is being asserted as an observed fact; it is user-entered configuration state. This is my own interpretive split of the `BFCOV`/`FDSA` `MOCK` bucket, made because collapsing settings-CRUD and fabricated-analytics into one `MOCK` label would hide a real architectural distinction (per the same reasoning `BFCOV` itself used to justify splitting into 4 axes instead of 1 score). |

**`FUNC001_A` caveat**: `FDSA` places it in the "API (pure real backend, real input)" bucket
alongside `FUNC002_A`; `BFCOV` labels its Axis-3 Data Maturity `MOCK (caller-dependent)` because a
user can type arbitrary numbers into the calculator. Both are correct, answering different
questions. Classified here as **REAL** (the connection and the engine are genuinely real end-to-end,
and — unlike every `MOCK`/`MIXED` screen — there is no fabricated placeholder value pretending to be
observed history; whatever the user types is transparently the input, not a disguised mock seed).
This is flagged explicitly per-row, not silently resolved.

**Known inconsistency found in a cited source, not propagated**: `FRONTEND_DATA_SOURCE_AUDIT.md`'s
own category-count table sums to 86 across its 6 buckets (2+14+8+1+46+15) against a stated "72
screens" total — an arithmetic error in that document. This inventory does not reuse those bucket
*counts*; it re-derives per-screen placement directly from `BFCOV`'s row-by-row table (which is
internally consistent) and from `FDSA`'s explicitly *named* screen lists (not its summary numbers).

## Column legend

- **Program ID**: from `programs.json`; `none — client-nav only` if the screen is in
  `routing-graph.generated.ts` but absent from `programs.json`.
- **Parent/Hub**: populated only for screens reached exclusively via another screen's internal
  navigation (CBM sub-screens via `CBM000_A`'s catalog, DEMO sub-screens via `DEMO001_A`'s shell,
  the `_B` upload dialogs via their `_A` parent's import action).
- **Responsibilities**: S=Setting, D=Data(view), U=Update(write/CRUD/import/certify/estimate), A=Analysis(computation/derivation), C=Chart. Marked from `SSA` capability text + a repo-wide grep for chart-library/CRUD keywords in each screen's `index.vue`/`*.vm.ts`, cited as `[grep]` where that was the primary signal.
- **Codegen**: all 73 screens are present in all 3 registry files by construction (verified — see
  Codegen Status section) with the module of nuance being `registerOnly`/`programs.json` presence.

---

## Module: APAR — AR/AP Analysis (4 screens)

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| APAR001_A | apar/001/a | APAR001A | — | AR aging dashboard; DSO 24-month trend w/ Δ/CAGR; CCC roll-up `[SSA]` | Real `postFormulaEvaluate(#17)` → `func.ws.formula`; input = local `DSO_VALUES` mock array, not a DB read `[FDSA][RDRR]` | MIXED | D,A,C | 3/3 + programs.json |
| APAR002_A | apar/002/a | APAR002A | — | AP aging + 7-day payment calendar; DPO 24M trend; early-payment savings sim `[SSA]` | Real formula-evaluate call (#17/19-family, mirrors APAR001's construction) on local mock DPO array `[FDSA][RDRR]` | MIXED | D,A,C | 3/3 + programs.json |
| APAR003_A | apar/003/a | APAR003A | — | Inventory turnover & DIO trend, 8 quarters `[SSA]` | None — local mock; duplicates `InsightService.aparAging()` without calling it `[FDSA]` | MOCK | D,A,C | 3/3 + programs.json |
| APAR101_A | apar/101/a | APAR101A | — | Settings: per-partner credit limits/terms CRUD, no calculation `[SSA]` | None — local/mock only; also shadows `aparAging()` `[FDSA]` | UNWIRED | S,U | 3/3 + programs.json |

## Module: CBM — Company Business Model (8 screens)

All 8 read a **static JSON bundle** (cached extracted-from-source-document sheets) via direct import,
not via the real, mounted `func.ws.cbm` router that serves the identical data — a self-duplicate
(PATH-E) `[FDSA][BFCM]`. All 7 non-hub screens are `isProgram:false` in the routing graph — reachable
only by client-side navigation from `CBM000_A`'s catalog, absent from `programs.json`.

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| CBM000_A | cbm/000/a | CBM000A | — | Hub/index — catalog listing for the CBM fleet, no computation `[SSA]` | Static JSON catalog metadata, no network call | SEED_DEMO | D | 3/3 + programs.json |
| CBM001_A | cbm/001/a | none — client-nav only | CBM000_A | Live-recomputing P&L/CF/BS/valuation model; custom spreadsheet-formula DAG engine over 18 assumptions `[SSA]` | Static JSON seed sheets, recomputed client-side; never calls `func.ws.cbm/runtime/*` `[FDSA][BFCM]` | SEED_DEMO | D,U,A,C `[grep]` | 3/3, absent from programs.json |
| CBM002_A | cbm/002/a | none — client-nav only | CBM000_A | Read-only revenue/demand/COGS/margin viewer `[SSA]` | Static cached JSON sheets `[FDSA]` | SEED_DEMO | D,C `[grep]` | 3/3, absent from programs.json |
| CBM003_A | cbm/003/a | none — client-nav only | CBM000_A | Read-only OPEX/staff/dev/marketing cost viewer `[SSA]` | Static cached JSON sheets | SEED_DEMO | D,C `[grep]` | 3/3, absent from programs.json |
| CBM004_A | cbm/004/a | none — client-nav only | CBM000_A | Read-only CAPEX/FA/AR/Inventory viewer, feeds CBM001's live CF `[SSA]` | Static cached JSON sheets | SEED_DEMO | D,C `[grep]` | 3/3, absent from programs.json |
| CBM005_A | cbm/005/a | none — client-nav only | CBM000_A | Read-only ratio-analysis/valuation viewer, 101+27+39-row cached sheets `[SSA]` | Static cached JSON sheets | SEED_DEMO | D,C `[grep]` | 3/3, absent from programs.json |
| CBM006_A | cbm/006/a | none — client-nav only | CBM000_A | Read-only HR/travel cost viewer, partial cached extracts `[SSA]` | Static cached JSON sheets | SEED_DEMO | D,C `[grep]` | 3/3, absent from programs.json |
| CBM101_A | cbm/101/a | none — client-nav only | CBM000_A | Assumption registry (18 live values) feeding the CBM001 engine — Rf/size-premium/founder-risk build-up inputs `[SSA]` | Static seed values, live-applied client-side to CBM001's engine only | SEED_DEMO | S,U,D | 3/3, absent from programs.json |

## Module: CF — Cash Flow (7 screens)

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| CF001_A | cf/001/a | CF001A | — | Multi-bank cash dashboard; quick/cash ratios; weekly Thu/Chi trend `[SSA]` | None — local mock (deliberately mirrored by `data/003/a`) `[FDSA]` | MOCK | D,A,C | 3/3 + programs.json |
| CF002_A | cf/002/a | CF002A | — | 13-week rolling cash forecast, 3 scenarios, breach alerting `[SSA]` | `LOCAL_GENERATOR` — client-side scenario-multiplier recompute, zero network call; duplicates `InsightService.cfForecast()` `[FDSA][BFCM]`. Structurally a FORECAST, not a fittable time series `[OTA]` | MOCK | D,A,C | 3/3 + programs.json |
| CF003_A | cf/003/a | CF003A | — | Statutory B03 cash-flow statement, 5Y trend, waterfall chart `[SSA]` | None — local mock only `[FDSA]` | MOCK | D,A,C | 3/3 + programs.json |
| CF004_A | cf/004/a | CF004A | — | FX hedge portfolio vs. target hedge ratio, deviation-band compliance `[SSA]` | None — local mock only `[FDSA]` | MOCK | D,A,C | 3/3 + programs.json |
| CF101_A | cf/101/a | CF101A | — | Settings: CRUD bank-account connections feeding CF001 `[SSA]` | None — local/mock only `[FDSA]` | UNWIRED | S,U | 3/3 + programs.json |
| CF102_A | cf/102/a | CF102A | — | Settings: CRUD forecast-scenario parameters feeding CF002; references (does not compute) Miller-Orr/Baumol by name `[SSA]` | None — local/mock only `[FDSA]` | UNWIRED | S,U | 3/3 + programs.json |
| CF103_A | cf/103/a | CF103A | — | Settings: CRUD FX counterparty/instrument list feeding CF004 `[SSA]` | None — local/mock only `[FDSA]` | UNWIRED | S,U | 3/3 + programs.json |

## Module: CFO — Corporate Finance Office (15 screens)

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| CFO001_A | cfo/001/a | CFO001A | — | DuPont ROE decomposition over 8Q; SGR flag `[SSA]` | Real `postFormulaEvaluate(#30 ROE, #88 WACC)` on local mock DuPont components `[FDSA]` | MIXED | D,A,C | 3/3 + programs.json |
| CFO002_A | cfo/002/a | CFO002A | — | Altman Z″ bankruptcy score, 12Q, covenant headroom, Merton/KMV PD proxy `[SSA]` | Real `postFormulaEvaluate(#261 Merton PD)` on a hardcoded `Z_CANONICAL` reference array (components back-solved to match it) `[FDSA][RDRR]` | MIXED | D,A,C | 3/3 + programs.json |
| CFO003_A | cfo/003/a | CFO003A | — | Capital-budgeting workbench: DCF, Monte Carlo, scenarios, break-even, real options `[SSA]` | Real `postFormulaEvaluate(#62-67 NPV/IRR/MIRR/PI)` on local mock cash-flow inputs `[FDSA]` | MIXED | D,U,A,C | 3/3 + programs.json |
| CFO004_A | cfo/004/a | CFO004A | — | What-if cockpit: WC/capital-structure sim, APV, lease-vs-buy, leverage `[SSA]` | Real `postFormulaEvaluate(#88 WACC)` on local mock inputs `[FDSA]` | MIXED | D,U,A,C `[grep]` | 3/3 + programs.json |
| CFO005_A | cfo/005/a | CFO005A | — | Debt vs. credit-limit tracking per bank, syndicated-loan allocation `[SSA]` | Real `postFormulaEvaluate(#146 SGR)` on local mock inputs `[FDSA]` | MIXED | D,A | 3/3 + programs.json |
| CFO006_A | cfo/006/a | CFO006A | — | M&A target valuation: DCF, synergy NPV, VB-15 thresholds, accretion/dilution `[SSA]` | Real `postFormulaEvaluate(#88 WACC)` on local mock deal inputs `[FDSA]` | MIXED | D,U,A | 3/3 + programs.json |
| CFO007_A | cfo/007/a | CFO007A | — | Benchmark 8 metrics vs. industry P25/P50/P75, 8Q ranking, radar chart `[SSA]` | Real `postFormulaEvaluate(#17/19, #30)` on local mock panel `[FDSA]` | MIXED | D,A,C | 3/3 + programs.json |
| CFO008_A | cfo/008/a | CFO008A | — | EFN growth forecast (Ross form), 5-point sensitivity table, projected DuPont ROE `[SSA]` | Real `postFormulaEvaluate(#30 ROE)` on local mock inputs `[FDSA]` | MIXED | D,U,A,C | 3/3 + programs.json |
| CFO009_A | cfo/009/a | CFO009A | — | Residual dividend, 30% buyback cap, bond/IPO eligibility, Gordon pricing `[SSA]` | Real `postFormulaEvaluate(#53 Gordon Growth)` on local mock inputs `[FDSA]` | MIXED | D,U,A | 3/3 + programs.json |
| CFO010_A | cfo/010/a | CFO010A | — | CAPEX/depreciation/PP&E roll-forward over 8Q, reinvestment ratio `[SSA]` | None — local mock only, no backend counterpart to wire to `[BFCOV]` | MOCK | D,A,C | 3/3 + programs.json |
| CFO011_A | cfo/011/a | CFO011A | — | Fundraising history, ownership dilution, exit ROI, build-up discount rates `[SSA]` | None — local mock only `[BFCOV]` | MOCK | D,A,C | 3/3 + programs.json |
| CFO101_A | cfo/101/a | CFO101A | — | CAPM/WACC settings; Hamada beta relevering `[SSA]` | Real `postFormulaEvaluate(#89/90 Hamada)` on manually-typed β; no real market-data feed exists `[FDSA][RDRR]` | MIXED | S,U,A | 3/3 + programs.json |
| CFO102_A | cfo/102/a | CFO102A | — | Settings: CRUD covenant thresholds per bank, feeding CFO002 `[SSA]` | None — `const MOCK_COVENANTS`, duplicates `InsightService.covenant()` `[FDSA]` | UNWIRED | S,U | 3/3 + programs.json |
| CFO103_A | cfo/103/a | CFO103A | — | Settings: CRUD lender list + credit-limit roadmap feeding CFO005 `[SSA]` | None — local mock, `covenant()`-adjacent duplicate `[FDSA]` | UNWIRED | S,U | 3/3 + programs.json |
| CFO104_A | cfo/104/a | CFO104A | — | Settings: VB-15 concentration-notification thresholds feeding CFO006 `[SSA]` | None — local/mock only, no backend counterpart `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |

## Module: DATA — Data Governance & Statements (13 screens)

The `_B` screens are `registerOnly:true, navigable:false` in the routing graph — reachable only as
an upload-dialog modal launched from their `_A` parent's import action, never as a standalone route.

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| DATA001_A | data/001/a | DATA001A | — | Pack×source readiness matrix, certify workflow, 10Q spine `[SSA]` | None — local mock; the screen most conceptually "about" data quality is itself disconnected from any real data `[BFCOV]` | MOCK | D,U,A | 3/3 + programs.json |
| DATA002_A | data/002/a | DATA002A | — | Full B01/B02/B03 financial-statement viewer/importer `[SSA]` | None — local mock; real candidate for a future `importBulk()` write path, currently unwired `[BFCOV]` | MOCK | D,U | 3/3 + programs.json |
| DATA002_B | data/002/b | none — registerOnly | DATA002_A | Upload dialog — stub `[SSA]` | None — stub, no network call `[FDSA]` | UNWIRED | U | 3/3, absent from programs.json |
| DATA003_A | data/003/a | DATA003A | — | Bank/cash ledger + BCTC reconciliation `[SSA]` | None — local mock, deliberately kept byte-identical to `cf/001/a`'s mock per its own code comment; duplicates `InsightService.liquidity()` `[FDSA]` | MOCK | D,U,A | 3/3 + programs.json |
| DATA003_B | data/003/b | none — registerOnly | DATA003_A | Upload dialog (CSV/JSON cash) — stub `[SSA]` | None — stub | UNWIRED | U | 3/3, absent from programs.json |
| DATA004_A | data/004/a | DATA004A | — | Open-item AR/AP ledger, feeds APAR001/002 `[SSA]` | None — local mock, duplicates `InsightService.aparAging()` `[FDSA]` | MOCK | D,U,A | 3/3 + programs.json |
| DATA004_B | data/004/b | none — registerOnly | DATA004_A | Upload dialog (AR/AP) — stub `[SSA]` | None — stub | UNWIRED | U | 3/3, absent from programs.json |
| DATA005_A | data/005/a | DATA005A | — | Loan-schedule & recurring-expense drivers feeding CF002 `[SSA]` | None — local mock only `[BFCOV]` | MOCK | D,U,A,C | 3/3 + programs.json |
| DATA006_A | data/006/a | DATA006A | — | Bulk multi-period loader, panel-completeness tracking `[SSA]` | None — `MaxHistory` is a client-side upload-preview validation constant, not an ingestion path; calls no backend `[RDRR]` | MOCK | D,U,A | 3/3 + programs.json |
| DATA006_B | data/006/b | none — registerOnly | DATA006_A | File-select dialog for bulk loader — stub `[SSA]` | None — stub | UNWIRED | U | 3/3, absent from programs.json |
| DATA101_A | data/101/a | DATA101A | — | Settings: intake channel/schedule (cron) config `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |
| DATA102_A | data/102/a | DATA102A | — | Field↔column↔pack mapping registry, 16-field canonical mapping `[SSA]` | None — local/mock only; this is the one screen `RDRR` calls "LEVEL 1 — Defined Data Contract" (the contract shape exists even though it's unwired) | UNWIRED | S,U,D | 3/3 + programs.json |
| DATA103_A | data/103/a | DATA103A | — | Settings: staleness/variance alert thresholds `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |

## Module: DEMO — UI Pattern Catalog (15 screens, explicitly out of financial-domain scope)

Reference layout implementations — zero domain/business logic by design. All 14 sub-screens are
`isProgram:false`, reached only via `DEMO001_A`'s shell navigation.

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| DEMO001_A | demo/001/a | DEMO001A | — | Root shell/nav hub for the 15-screen UI-pattern catalog; hosts an independent mirror of the formula calculator (`pages/finance-formulas/`, confirmed non-identical to FUNC001_A via diff) `[SSA]` | None — mock/reference only | MOCK (reference catalog, not domain data) | D | 3/3 + programs.json |
| DEMO001_B | demo/001/b | none — client-nav only | DEMO001_A | Reference impl: Screen Shell layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_C | demo/001/c | none — client-nav only | DEMO001_A | Reference impl: App Page Layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_D | demo/001/d | none — client-nav only | DEMO001_A | Reference impl: Workspace layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_E | demo/001/e | none — client-nav only | DEMO001_A | Reference impl: Inquiry layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_F | demo/001/f | none — client-nav only | DEMO001_A | Reference impl: List+Detail layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_G | demo/001/g | none — client-nav only | DEMO001_A | Reference impl: Tabbed Detail layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_H | demo/001/h | none — client-nav only | DEMO001_A | Reference impl: Summary Board layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_I | demo/001/i | none — client-nav only | DEMO001_A | Reference impl: Report Viewer layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_J | demo/001/j | none — client-nav only | DEMO001_A | Reference impl: Master Entry layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_K | demo/001/k | none — client-nav only | DEMO001_A | Reference impl: Work Page layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_L | demo/001/l | none — client-nav only | DEMO001_A | Reference impl: Approval Layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_M | demo/001/m | none — client-nav only | DEMO001_A | Reference impl: Compare Layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_N | demo/001/n | none — client-nav only | DEMO001_A | Reference impl: Metric Strip layout pattern `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |
| DEMO001_O | demo/001/o | none — client-nav only | DEMO001_A | Reference impl: (14th layout pattern in the catalog) `[SSA]` | None | MOCK (reference) | D | 3/3, absent from programs.json |

## Module: FORM (1), FUNC (2), GOV (1), HOME (1)

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| FORM101_A | form/101/a | FORM101A | — | Master-detail CRUD: formula variable ↔ BCTC field/param mapping, ~14 canonical variables, usage-tracked `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U,D | 3/3 + programs.json |
| FUNC001_A | func/001/a | FUNC001A | — | Production Financial Formula Calculator: 510 formulas/23 categories, live `/evaluate` API, LaTeX, dependency-graph flowchart, scenario tools (Gordon, NPV, Black-Scholes, VaR, WACC-sweep, APV, portfolio rebalance) `[SSA]` | Real, live `POST ctx/func/formula/evaluate` with user-typed params — genuinely real engine, no fabricated placeholder `[SSA][FDSA]` | REAL (see caveat above) | D,A,C | 3/3 + programs.json |
| FUNC002_A | func/002/a | FUNC002A | — | Econometric Model Workbench: Regression tab live (OLS/NLS), Time-Series/Volatility/Multivariate tabs list registry status, Results tab hosts the Model Run Record audit trail + Quantification composer (Model Run Output → Formula Evaluate → Result). Manual model selection only, never auto-picks. **Verified directly this pass** — not covered by `SSA` at all | Real `fetchRegistry()`/`postEligibility()`/`postEstimate()`/`fetchRuns()`/`postQuantify()` → `func.ws.econometrics`; user-typed series, `ModelRunRecord` JSON-persisted with full provenance metadata (`engine_id`, `data_source_refs`, `reliability_label`) `[BFCM: LINEAGE-FUNC002-MODELRUN-004, the fleet's only PATH-A chain]` | REAL | D,U,A | 3/3 + programs.json |
| GOV001_A | gov/001/a | GOV001A | — | Certify (lock) a period's KPI set: readiness checklist, freezes ROE/Z-Score/DSO/DPO/current-ratio/WACC/CCC, bulk wizard `[SSA]` | None — checklist UI only; references the InsightService metric set by name, computes none of it; the real `certify()`/`reopen()` backend exists and is unwired `[FDSA][BFCOV]` | MOCK | D,U | 3/3 + programs.json |
| HOME001_A | home/001/a | HOME001A | — | Executive dashboard aggregating cross-module KPIs/risk flags; re-derives ROE/Z-Score/DSCR/CF-forecast/readiness `[SSA]` | Real `postFormulaEvaluate(#30 ROE)` on mount; its own UI labels the APAR-sourced tile "Nguồn: APAR-01 (Phase 0 mock)" `[SSA][RDRR]` | MIXED | D,A | 3/3 + programs.json |

## Module: SYS — System Settings (6 screens)

| Screen ID | Route | Program ID | Parent/Hub | Purpose | Data source | Provenance | Resp. | Codegen |
|---|---|---|---|---|---|---|---|---|
| SYS101_A | sys/101/a | SYS101A | — | Legal-entity profile, accounting regime `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |
| SYS102_A | sys/102/a | SYS102A | — | Tax-rate roadmap (5Y CIT), VAT meta `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |
| SYS103_A | sys/103/a | SYS103A | — | Default bank-account selector `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |
| SYS104_A | sys/104/a | SYS104A | — | RBAC matrix (8 modules × 4 roles) `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |
| SYS105_A | sys/105/a | SYS105A | — | Active period selector `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |
| SYS106_A | sys/106/a | SYS106A | — | Locale/currency settings, mostly read-only `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED | S,U | 3/3 + programs.json |

---

## Client-nav-only screens (in `routing-graph.generated.ts`, absent from `programs.json`)

**25 screens total.** This is architecturally meaningful, not a bug by default — each cluster is
reachable via a designated parent screen's in-app navigation and does not need a directly-loadable
fresh URL / nav-menu entry of its own:

1. **CBM sub-screens (7)**: `CBM001_A`–`CBM006_A`, `CBM101_A` — all reached via `CBM000_A`'s catalog.
   Matches the pattern the task description named explicitly ("matches the CBM sub-screens pattern
   already established").
2. **DEMO sub-screens (14)**: `DEMO001_B`–`DEMO001_O` — all reached via `DEMO001_A`'s shell nav.
   Same shape as CBM: one Program ID at the hub, everything else client-nav.
3. **Upload-dialog stubs (4)**: `DATA002_B`, `DATA003_B`, `DATA004_B`, `DATA006_B` — these are also
   `registerOnly:true, navigable:false` in the routing graph (a stricter category than the other 21:
   not just missing a Program ID, but not independently navigable at all — modal-only, launched
   programmatically from their `_A` parent).

Every other screen in the 73-screen fleet (48 total) has both a routing-graph entry **and** a
`programs.json` Program ID, i.e. is directly loadable via a fresh URL and has a nav-menu entry.

## Broken / orphaned entries

**None found.** Specifically checked and confirmed clean:

- **Disk vs. registry parity**: `find view -mindepth 3 -maxdepth 3 -type d` returns exactly 73
  directories, and every single one has both an `index.vue` and at least one `*.vm.ts` file present
  (verified by direct existence check, not inferred) — zero missing files, zero orphaned disk
  directories not in the registry, zero registry entries pointing at a directory that doesn't exist.
- **`routing-graph.generated.ts` vs. `screen-dev-loaders.generated.ts` parity**: identical 73-key
  sets, path-for-path (`screen-dev-loaders` keys are literally `ROUTING_GRAPH[].path` by its own
  doc comment, and this was confirmed by direct read of both files in full).
- **`isProgram:true` count vs. `programs.json` entry count**: both are exactly 48 — no
  `isProgram:true` screen missing its Program ID row, no orphan Program ID pointing at a
  non-existent screen.
- **No duplicate `screenId` or `path` values** anywhere in the 73-entry `ROUTING_GRAPH` array.

**One documentation-quality issue found (not a screen-fleet bug)**: `FRONTEND_DATA_SOURCE_AUDIT.md`'s
own summary table's category counts sum to 86 against a stated 72-screen total — an arithmetic
error in that prior document, not a defect in the actual screen fleet. Noted in the Methodology
section above; not propagated into this document's numbers.

**One prior-audit gap, now closed**: `SYSTEM_SCREEN_AUDIT.md` (the 72-screen baseline) has no row
at all for `FUNC002_A` — it is entirely missing from that document's FUNC module section (which
lists only `FUNC001_A`). `BFCM`/`BFCOV` did already describe `func/002/a`'s backend chain in detail
(as the fleet's one PATH-A chain), so the screen was not unknown to this session's research — just
never captured as an inventory row until this pass, and now verified directly.

## Summary counts

**Total screens: 73** (matches disk exactly; 1 more than `SYSTEM_SCREEN_AUDIT.md`'s 72-screen count,
entirely accounted for by the previously-missing `FUNC002_A` row).

### By module
| Module | Screens |
|---|---:|
| APAR | 4 |
| CBM | 8 |
| CF | 7 |
| CFO | 15 |
| DATA | 13 |
| DEMO | 15 |
| FORM | 1 |
| FUNC | 2 |
| GOV | 1 |
| HOME | 1 |
| SYS | 6 |
| **Total** | **73** |

### By Program ID presence
| Status | Count |
|---|---:|
| Has Program ID (in `programs.json`) | 48 |
| Client-nav only (no Program ID) | 25 |
| — of which `registerOnly` (not independently navigable at all) | 4 |

### By Provenance
| Provenance | Count | Screens |
|---|---:|---|
| **REAL** | 2 | `FUNC001_A`, `FUNC002_A` |
| **SEED_DEMO** | 8 | `CBM000_A`–`CBM006_A`, `CBM101_A` |
| **MIXED** | 13 | `HOME001_A`; `APAR001_A`, `APAR002_A`; `CFO001_A`,`CFO002_A`,`CFO003_A`,`CFO004_A`,`CFO005_A`,`CFO006_A`,`CFO007_A`,`CFO008_A`,`CFO009_A`,`CFO101_A` |
| **MOCK** | 29 | `CFO010_A`,`CFO011_A`; `CF001_A`,`CF002_A`,`CF003_A`,`CF004_A`; `APAR003_A`; `DATA001_A`,`DATA002_A`,`DATA003_A`,`DATA004_A`,`DATA005_A`,`DATA006_A`; `GOV001_A`; `DEMO001_A`–`DEMO001_O` (15, reference catalog) |
| **UNWIRED** | 21 | `APAR101_A`; `CF101_A`,`CF102_A`,`CF103_A`; `CFO102_A`,`CFO103_A`,`CFO104_A`; `DATA002_B`,`DATA003_B`,`DATA004_B`,`DATA006_B`,`DATA101_A`,`DATA102_A`,`DATA103_A`; `FORM101_A`; `SYS101_A`–`SYS106_A` |
| **Total** | **73** | (2+8+13+29+21 = 73) |

### Cross-check against prior docs
- `REAL` (2) + `MIXED` (13) = 15 screens with any real backend round-trip — matches
  `FDSA`'s "API" (2) + named "MIXED" (13) screens exactly, and matches `BFCM`'s PATH-A (1, a subset
  of REAL) / PATH-F "14 soft instances" (13 MIXED + `HOME001_A` counted among them — consistent).
- `SEED_DEMO` (8) matches `FDSA`'s `STATIC_JSON` bucket count exactly.
- `MOCK` + `UNWIRED` (29+21=50) covers every remaining `DISCONNECTED`/`MOCK`-axis screen in `BFCOV`,
  split by whether the screen makes an analytical claim on its content (`MOCK`) or is pure
  configuration state (`UNWIRED`) — this split does not exist in any prior doc; see Methodology.

### Codegen status
All 73 screens are present in all 3 registry files that matter for "is this wired up":
`routing-graph.generated.ts` (73/73), `screen-dev-loaders.generated.ts` (73/73, key-for-key
identical paths). `programs.json` presence (48/73) is the only registry with a genuine split,
covered above.

---

*Document length: see file for exact line count. Produced entirely from direct reads of the 3
generated registry files, a disk existence check across all 73 screen directories, one direct
source read (`FUNC002_A`), and citations into four prior verified research documents — no
provenance or purpose claim in this document is asserted without one of those two grounding types.*
