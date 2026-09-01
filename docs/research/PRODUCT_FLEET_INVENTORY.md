# PRODUCT FLEET INVENTORY — Non-SBIZ/Non-CBM Domains

**Status: RESEARCH — NO CODE, NO `programs.json` EDITS.** Day 1 deliverable of the "Financial Product
Reconstruction, Integration & Full-Fleet Audit" directive (`PRODUCT_RECONSTRUCTION_PROGRESS.md`).
Covers every screen **outside** SBIZ (`SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`,
`SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md`) and CBM (`CBM_SCREEN_ARCHITECTURE_AUDIT.md`,
`CBM_CHART_INTERACTION_SPEC.md`, `EXCEL_TO_UK_MIGRATION_PLAN.md`) — those two domains are already
fully researched and are referenced here, not re-audited.

**Grounding rule**: every row below is built from (a) a direct re-read of `programs.json` and the
codegen source this pass, (b) direct greps/reads of `.vm.ts` files this pass (cited inline as
`[this pass: file:line]`), and (c) four already-verified prior audit documents, reused by shorthand
and spot-checked, not blindly copied:

| Shorthand | Document | What it verified |
|---|---|---|
| `[SSA]` | `SYSTEM_SCREEN_AUDIT.md` | Per-screen purpose/domain/existing-capability, 72-screen baseline (pre-CBM-registration, pre-SBIZ) |
| `[FDSA]` | `FRONTEND_DATA_SOURCE_AUDIT.md` | Per-screen data-source classification (API/MIXED/STATIC_JSON/MOCK), with named formula numbers |
| `[BFCM]` | `BACKEND_FRONTEND_CONNECTION_MAP.md` | Path A-G classification, verified lineage chains |
| `[BFCOV]` | `BACKEND_FRONTEND_COVERAGE_MATRIX.md` | 4-axis (Code/Connection/Data/Decision) maturity scoring |
| `[FIM]` | `FORMULA_INTEGRATION_MATRIX.md` | Which screens duplicate a Formula Registry entry vs. call it live |
| `[BCI]` | `BACKEND_CAPABILITY_INVENTORY.md` | Real backend router/endpoint classification |
| `[MSM]` | `MODEL_SCREEN_MAPPING.md` | Econometrics Model Registry → screen fit |
| `[FSFI]` | `FULL_SCREEN_FLEET_INVENTORY.md` | Prior 73-screen consolidated table (pre-CBM-registration, pre-SBIZ) — superseded by this document for the reconciliation numbers, reused for its per-screen prose |

Every claim not traceable to one of the above or to a citation opened directly this pass is marked
**NOT VERIFIED THIS PASS**, per the task's honesty requirement — not silently asserted.

---

## 1. Screen-count reconciliation — why codegen says 75 and `programs.json` says 57

**Both numbers are correct; they count different things.** Verified by direct disk count and direct
reads of the codegen source this pass, not by re-trusting either number in isolation.

**Disk/codegen count = 75, confirmed fresh:**
```
find view -mindepth 3 -maxdepth 3 -type d ! -path "*/_registry*" ! -path "*/_shared*" | wc -l  → 75
```
Per-module: apar 4, cbm 8, cf 7, cfo 15, data 13, demo 15, form 1, func 2, gov 1, home 1, **sbiz 2**,
sys 6 = **75**. This matches `DAILY_SYSTEM_HEALTH.md`'s own record: *"`npm run uk -- sync` codegen
ran clean (75 screens) when the 2 SBIZ Program IDs were added... exactly +2 from the prior 73"*
(`DAILY_SYSTEM_HEALTH.md:23-24`) — i.e. `[FSFI]`'s 73-screen baseline (written before SBIZ existed)
plus SBIZ's 2 real screens (`sbiz/001/a`, `sbiz/009/a`) = 75, independently reconfirmed by this
pass's own `find` count.

**`programs.json` count = 57, confirmed fresh** by direct count of the file's `programs` array
(read in full this pass): apar 4, cf 7, cfo 15, data 9, form 1, func 2, gov 1, home 1, **cbm 8**,
sbiz 2, sys 6 = **57**.

**The mechanism, read directly from the codegen source this pass** (not inferred):
- `generate-routing-graph.cjs` (`routingScreensFromCatalog()`, lines 54-80) emits a routing-graph row
  for **every** `@Bean(...)`-registered `*.vm.ts` file scanned under `view/**` — this is the
  "75 screens" the codegen tool counts. `sync-catalog.cjs`'s `buildSyncCatalog()` (called by
  `syncCodegen()`) walks every webapp root's `view/` tree and parses every file matching
  `findVmFiles()` for a `@Bean(...)` call (`sync-catalog.cjs:79-100`); confirmed this pass with
  `grep -rl "@Bean(" --include="*.vm.ts" view/ | wc -l` → **75**, exact match.
- A screen additionally gets a `programId` **only if** `sync-catalog.cjs`'s `linkProgramsToBeans()`
  (lines 30-56) finds a `programs.json` entry whose `programId`, once its trailing screen-variant
  letter is re-attached (`derived = bean.parsed.screenId.replace(/_([A-Z])$/, '$1')`, line 34),
  matches the bean's own derived `screenId` **and** whose `webAppId`/`path` also match exactly
  (throws a build error otherwise, lines 38-53) — this is a strict, validated link, not a loose
  guess.
- **The gap (75 − 57 = 18) is exactly the set of `@Bean`-registered screens with no `programs.json`
  row**, confirmed by direct grep this pass:
  - **14 DEMO sub-screens** (`demo/001/b` through `demo/001/o`) — each has a normal `@Bean(...)`
    registration with its own `screenId`/`path` (`grep -n "screenId\|path:" demo/001/*/demo001.*.vm.ts`,
    e.g. `demo/001/b/demo001.b.vm.ts:9-10` → `screenId: 'DEMO001_B'`) and **no** `registerOnly: true`
    flag — they get full routing/type wiring but simply have no matching `programs.json` row, so
    they are reachable only via `DEMO001_A`'s in-app shell navigation, never a fresh URL or nav-menu
    entry.
  - **4 DATA upload-dialog stubs** (`data/002/b`, `data/003/b`, `data/004/b`, `data/006/b`) — these
    **do** carry an explicit `registerOnly: true` in their `@Bean(...)` call, confirmed this pass:
    `grep -rl "registerOnly[[:space:]]*:[[:space:]]*true" --include="*.vm.ts" view/` returns exactly
    these 4 files. `registerOnly` is a stricter category than the DEMO case — not just missing a
    Program ID, but explicitly marked non-independently-navigable (modal-only, launched from the
    sibling `_a` screen's import action).
  - 14 + 4 = **18**, exactly closing the 75 − 57 gap.

**What changed since `[FSFI]`'s 73/48 baseline (the source of the directive's own uncertainty)**:
`[FSFI]` (written before this pass) recorded only **48** of the (then) 73 screens as having a
Program ID, with all 7 non-hub CBM screens (`cbm/001/a`–`cbm/006/a`, `cbm/101/a`) explicitly listed as
"client-nav only" (`[FSFI]` Module: CBM section, and its own closing note: *"CBM sub-screens (7):
CBM001_A–CBM006_A, CBM101_A — all reached via CBM000_A's catalog"*). **That is no longer true.**
Read directly this pass, `programs.json` now contains `CBM000A` through `CBM101A` — all 8 CBM
programIds present (`programs.json`, `CBM000A` block onward). This matches
`CBM_SCREEN_ARCHITECTURE_AUDIT.md`'s own re-audit note: *"The task brief states this access/registry
issue was already fixed this session"* (`CBM_SCREEN_ARCHITECTURE_AUDIT.md:163`) — i.e. between
`[FSFI]`'s pass and now, the 7 previously-unregistered CBM screens were given Program IDs, which
independently explains the remainder of the arithmetic: 48 (`[FSFI]` baseline) + 7 (CBM screens newly
registered) + 2 (SBIZ, new) = **57**, exactly matching today's `programs.json` count, and 73
(`[FSFI]` baseline) + 2 (SBIZ, new) = **75**, exactly matching today's codegen count. Both deltas are
now fully accounted for by two independently-verifiable events (the CBM Program-ID fix, and SBIZ's
addition), not a single unexplained jump.

**Net conclusion**: the "75 vs. 57" gap is not a bug, a stale registry, or a data-loss event — it is
`programs.json`'s intentional, curated subset of the codegen tool's complete `@Bean` scan, and the
subset rule (has an independently-navigable Program ID vs. reached only via a parent screen's
in-app navigation) is enforced by validated code, not convention alone.

---

## 2. Scope of this document

Excludes CBM (8 screens, all now `programs.json`-registered) and SBIZ (2 screens shipped,
`SBIZ001A`/`SBIZ009A`, 35 more specified-not-built per `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`).
Covers the remaining **65 disk screens**, of which **47 carry a real Program ID** (independently
routable, in `programs.json`) and **18 are client-nav-only/registerOnly** (14 DEMO sub-screens + 4
DATA upload-dialog stubs, per §1). By module: APAR 4, CF 7, CFO 15, DATA 13 (9 Program-ID'd + 4
`registerOnly` stubs), DEMO 15 (1 Program-ID'd + 14 client-nav-only), FORM 1, FUNC 2, GOV 1, HOME 1,
SYS 6.

**Layer taxonomy applied** (the task's fixed 13-value list: SETTING / MASTER_DATA / INPUT /
DATA_VIEW / CALCULATION / ANALYSIS / SCENARIO / FORECAST / OPTIMIZATION / RISK / VALUATION /
DECISION_SUPPORT / SYSTEM). Several screens legitimately straddle two categories (e.g. a "dashboard"
is both DATA_VIEW and DECISION_SUPPORT) — the single label chosen below is the **primary** one per
the screen's own stated purpose (`[SSA]`'s Purpose/Domain column), with the runner-up noted in
parens where genuinely ambiguous. This is an interpretive judgment call, flagged as such, not a
value baked into any source document.

---

## 3. Module: FUNC — Formula & Econometrics Engine (2 screens)

| Screen ID | Program ID | Route | Layer | Capability | Input | Output | Data Source | Backend Endpoint | Formula IDs | Persistence | Provenance read | Chart | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| FUNC001_A | FUNC001A | func/001/a | CALCULATION | Production formula calculator — 510+9 formulas/23 categories, live evaluate, LaTeX, dependency graph, scenario tools `[SSA]` | User-typed params, cash-flow arrays | Live-computed formula result | Real — `postFormulaEvaluate()` → `ajax('fn','ctx/func/formula/evaluate',...)` (`finance-formula-api.ts:21-23`, `[ARCH]`§6) | Real, live — `POST ctx/func/formula/evaluate` → `func.ws.formula` → `func.app.formula.FormulaCalculationAppService` (mostly REAL per `[BCI]` R8; 6 capital-structure/scenario sub-routes are stub math despite a real unused engine sitting next to them, `[BCI]` R8/S6) | Any of #1-519 by user selection | None — stateless per-call computation, no DB write `[BCI]` S8 | User transparently supplies the input; not a disguised mock (`[FSFI]` REAL caveat) | table + LaTeX + dependency flowchart, no toggle-XOR pattern confirmed | HEALTHY (only screen with a fully real, end-to-end, user-transparent compute path outside FUNC002) |
| FUNC002_A | FUNC002A | func/002/a | ANALYSIS | Econometric Model Workbench — OLS/NLS live; TS/Volatility/Multivariate registry-status only; Model Run Record audit trail + Quantification composer `[SSA]`, `[FSFI]` | User-typed series | Regression/estimation output, persisted `ModelRunRecord` | Real — `fetchRegistry()`/`postEligibility()`/`postEstimate()`/`fetchRuns()`/`postQuantify()` → `func.ws.econometrics` `[BCI]` R9 | Real — `POST /api/v1/econometrics/*`, `econometrics_web_service.estimate()` → real numpy/scipy engines (`ols_multivariate_v1`, `nls_fixed_form_v1`) `[BFCM]` LINEAGE-FUNC002-MODELRUN-004 | N/A (model IDs FE-M-001..023, not Formula Registry IDs) — `formula_dependencies` ties FE-M-001 to #511-519 | Real — `EconometricsRunStore`, JSON-snapshot append-only file, survives restart `[BFCM]` | `ModelRunRecord` carries `engine_id`, `data_source_refs`, `reliability_label` — the fleet's only response shape with full provenance metadata `[BFCM]` | No chart pattern confirmed this pass — NOT VERIFIED | HEALTHY — the fleet's only PATH-A (complete real chain to persisted output) `[BFCM]` |

**Cross-cutting**: `[SSA]`'s own note: FUNC001/FUNC002 together are "two screens that already do
something structurally close to model execution" and are the richest econometrics-relevant surface
in the whole non-CBM/SBIZ fleet.

---

## 4. Module: APAR — AR/AP/Inventory Analysis (4 screens)

| Screen ID | Program ID | Route | Layer | Capability | Data Source | Backend Endpoint | Formula IDs | Persistence | Provenance read | Chart | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| APAR001_A | APAR001A | apar/001/a | ANALYSIS | AR aging + DSO 24-month trend, CCC roll-up `[SSA]` | MIXED — real `postFormulaEvaluate(#17)` on local mock `DSO_VALUES` array, commented "chuỗi tự thiết kế minh hoạ" `[FDSA]`, `[BFCM]` LINEAGE-APAR-DSO-002 | `func.ws.formula` (shared with FUNC001) — never calls its own domain router `ffr.ws.apar`'s real `/aging` endpoint, which delegates to `InsightService.aparAging()` and sits orphaned `[BCI]` R5 | #17 (DSO) | None — mock array, no persistence | No UI-visible label distinguishing real-compute-on-fake-input from a genuine observation — unlabeled `[BFCOV]` | table+chart per `[SSA]` | NEEDS_FIX — same shape as `[BFCOV]`'s "flagship candidate": wire to a real DSO series + label provenance |
| APAR002_A | APAR002A | apar/002/a | ANALYSIS | AP aging + DPO 24M trend, early-payment sim `[SSA]` | MIXED, same construction as APAR001 for #17/19-family `[FDSA]` | Same as above (never calls real `/aging`) | #17/19-family | None | Unlabeled | table+chart | NEEDS_FIX |
| APAR003_A | APAR003A | apar/003/a | ANALYSIS | Inventory turnover & DIO trend, 8Q `[SSA]` | MOCK — local, **duplicates `InsightService.aparAging()` without calling it** `[FDSA]` | None called | Turnover/DIO computed inline, not catalog-linked | None | Unlabeled | table+chart | MOCK |
| APAR101_A | APAR101A | apar/101/a | SETTING | Per-partner credit limits/terms CRUD `[SSA]` | None — pure CRUD, **also shadows `aparAging()`** `[FDSA]` | None | N/A | Local/mock, no backend write confirmed | N/A (settings) | No | UNCONNECTED — zero `navigateToScreenId` edges in or out (confirmed this pass, §6) |

**Real, verified navigation**: `apar/001/a` → `DATA004_A`, `CF002_A`
(`apar001.a.vm.ts:361,368`); `apar/002/a` → `DATA004_A`, `CF002_A` (`apar002.a.vm.ts:335,342`);
`apar/003/a` → `DATA002_A`, `APAR001_A` (`apar003.a.vm.ts:163,168`) — all confirmed this pass.

---

## 5. Module: CF — Cash Flow (7 screens)

| Screen ID | Program ID | Route | Layer | Capability | Data Source | Backend Endpoint | Formula IDs | Persistence | Chart | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| CF001_A | CF001A | cf/001/a | DATA_VIEW | Multi-bank cash dashboard; quick/cash ratios, weekly trend `[SSA]` | MOCK — deliberately mirrored by `data/003/a`'s mock per its own code comment `[FDSA]` | None (real `/api/v1/cf/positions` exists, hardcoded MOCK itself, and CF001 never calls it) `[BCI]` R3 | #11/#12/#13 exist, unused — `[FIM]`: "should evaluate-link" | None | table+chart | MOCK |
| CF002_A | CF002A | cf/002/a | FORECAST | 13-week rolling forecast, 3 scenarios, breach alerting `[SSA]` | LOCAL_GENERATOR — client scenario-multiplier recompute, **duplicates `InsightService.cfForecast()`**, real backend `/forecast/weeks` route delegates to the same method and is never called `[FDSA]`, `[BCI]` R3 | Duplicated, not called | CFaR95 mocked, not computed `[FIM]` | None | table+chart | MOCK, duplication flagged |
| CF003_A | CF003A | cf/003/a | DATA_VIEW | Statutory B03 cash-flow statement, 5Y trend, waterfall `[SSA]` | MOCK — local only `[FDSA]` | None | Indirect-method formulas exist in catalog, unused `[FIM]` | None | table+chart | MOCK |
| CF004_A | CF004A | cf/004/a | RISK | FX hedge portfolio vs. target ratio, deviation-band compliance `[SSA]` | MOCK — local only `[FDSA]` | None | Trivial ratio math, `[FIM]`: not worth cataloging | None | table+chart | MOCK |
| CF101_A | CF101A | cf/101/a | SETTING | CRUD bank-account connections feeding CF001 `[SSA]` | None — pure CRUD `[FDSA]` | None | N/A | Local/mock | No | UNCONNECTED-in-data, but real nav edge exists (below) |
| CF102_A | CF102A | cf/102/a | SETTING | CRUD forecast-scenario params feeding CF002; **references but does not compute** Miller-Orr/Baumol `[SSA]` | None `[FDSA]` | None | N/A | Local/mock | No | UNCONNECTED-in-data |
| CF103_A | CF103A | cf/103/a | SETTING | CRUD FX counterparty/instrument list feeding CF004 `[SSA]` | None `[FDSA]` | None | N/A | Local/mock | No | UNCONNECTED-in-data |

**Real, verified navigation** (confirmed this pass): `cf/001/a`→`CF101_A`,`CF002_A`
(`cf001.a.vm.ts:301,305`); `cf/002/a`→`CF102_A`,`CF001_A` (`cf002.a.vm.ts:225,229`);
`cf/003/a`→`DATA006_A`,`CF001_A` (`cf003.a.vm.ts:164,186`); `cf/004/a`→`CF103_A`,`CF001_A`,`CF002_A`,`CF003_A`
(`cf004.a.vm.ts:200,204,208,212`); `cf/101/a`→`CF001_A` (`cf101.a.vm.ts:230`);
`cf/102/a`→`CF002_A` (`cf102.a.vm.ts:230`); `cf/103/a`→`CF004_A` (`cf103.a.vm.ts:205`). CF is the
most densely cross-linked module in the fleet — every one of its 7 screens has at least one real
outbound edge.

---

## 6. Module: CFO — Corporate Finance Office (15 screens)

| Screen ID | Program ID | Route | Layer | Capability | Data Source | Formula IDs | Chart | Status |
|---|---|---|---|---|---|---|---|---|
| CFO001_A | CFO001A | cfo/001/a | ANALYSIS | DuPont ROE decomposition, 8Q, SGR flag `[SSA]` | MIXED — real `#30`/`#88` calls on local mock DuPont components `[FDSA]` | #30 (ROE), #88 (WACC); DuPont components duplicated inline vs. catalog `[FIM]` | table+chart | NEEDS_FIX |
| CFO002_A | CFO002A | cfo/002/a | RISK | Altman Z″ score, 12Q, covenant headroom, Merton/KMV PD `[SSA]` | MIXED — real `#261` call; **Z″ weights (6.56/3.26/6.72/1.05) hardcoded inline, NOT calling catalog #256/#257** `[FIM]` (Duplicate Formula) | #261 live; #256/257 exist, unused | table+chart | NEEDS_FIX — see Capability Ownership Map §Z-Score |
| CFO003_A | CFO003A | cfo/003/a | DECISION_SUPPORT | Capital-budgeting workbench: DCF/NPV/IRR/MIRR/PI, Monte Carlo, 3-type break-even, real options `[SSA]` | MIXED — real `#62-67` on local mock cash flows `[FDSA]`; **break-even (`hoaVonKeToan`/`hoaVonTienMat`/`hoaVonTaiChinh`) is a fully local, independent computation — see Ownership Map, headline duplication finding** `[this pass: cfo003.a.vm.ts:304-306]` | #62-67 live; break-even NOT #137/#138/#396 | table+chart | NEEDS_FIX |
| CFO004_A | CFO004A | cfo/004/a | SCENARIO | What-if cockpit: WC/capital-structure sim, APV, lease-vs-buy, leverage `[SSA]` | MIXED — real `#88` on local mock `[FDSA]` | #88 | table+chart | NEEDS_FIX. Zero outbound `navigateToScreenId` calls found this pass (confirmed by absence in the fleet-wide grep) despite being a downstream target for CFO005/CFO010 |
| CFO005_A | CFO005A | cfo/005/a | DATA_VIEW | Debt vs. credit-limit tracking, syndicated-loan allocation `[SSA]` | MIXED — real `#146` (SGR) on local mock `[FDSA]` | #146 | none confirmed | NEEDS_FIX |
| CFO006_A | CFO006A | cfo/006/a | VALUATION | M&A target valuation: DCF, synergy NPV, accretion/dilution `[SSA]` | MIXED — real `#88` on local mock deal inputs `[FDSA]` | #88; synergy NPV/accretion-dilution exist in catalog, `[FIM]`: should evaluate-link | none confirmed | NEEDS_FIX |
| CFO007_A | CFO007A | cfo/007/a | ANALYSIS | Benchmark 8 metrics vs. industry P25/P50/P75, 8Q, radar `[SSA]` | MIXED — real `#17/19`,`#30` on local mock panel `[FDSA]` | #17/19, #30; percentile-interpolation scoring is a genuine Formula Registry candidate, no catalog counterpart `[FIM]` | radar chart | NEEDS_FIX. Outbound nav to CFO001/CFO002/HOME00 all present in source **but commented out as TODO** pending sibling bootstrap (`cfo007.a.vm.ts:259,263,267`) — a real, in-code-acknowledged gap, not a fresh finding |
| CFO008_A | CFO008A | cfo/008/a | FORECAST | EFN growth forecast (Ross form), 5-point sensitivity, projected DuPont ROE `[SSA]` | MIXED — real `#30` on local mock `[FDSA]` | #30; EFN exists in catalog `[FIM]` | table+chart | NEEDS_FIX. Same TODO-gated pattern: outbound nav to CFO001/CFO005 present but commented out (`cfo008.a.vm.ts:193,198`) |
| CFO009_A | CFO009A | cfo/009/a | DECISION_SUPPORT | Residual dividend, 30% buyback cap, bond/IPO eligibility, Gordon pricing `[SSA]` | MIXED — real `#53` (Gordon Growth) on local mock `[FDSA]` | #53 | none confirmed | NEEDS_FIX |
| CFO010_A | CFO010A | cfo/010/a | DATA_VIEW | CAPEX/depreciation/PP&E roll-forward, 8Q, reinvestment ratio `[SSA]` | MOCK — no backend counterpart exists to wire to `[BFCOV]` | None (roll-forward arithmetic, `[FIM]`: not worth cataloging) | table+chart | MOCK |
| CFO011_A | CFO011A | cfo/011/a | VALUATION | Fundraising history, ownership dilution, exit ROI, build-up discount rates `[SSA]` | MOCK — self-contained, **explicit in-file scope lock**: *"Màn này KHÔNG cross-screen — không sửa file nào khác ngoài 3 file dưới view/cfo/011/a/"* `[CBM audit re-audit addendum]` — independently hardcodes the same build-up rates `cbm/101/a`'s live engine already holds, classified `LEGITIMATE_SNAPSHOT` not true duplication by the CBM audit's own re-audit, per its immutable-record vs. live-sandbox distinction | Build-up cost-of-capital exists in catalog `[FIM]` | none confirmed | MOCK (by design — immutable historical snapshot) |
| CFO101_A | CFO101A | cfo/101/a | SETTING | CAPM/WACC settings, Hamada relevering `[SSA]` | MIXED — real `#89/90` on manually-typed β; no market-data feed exists `[FDSA]` | #88,#89,#90 | No | NEEDS_FIX (Priority-2 rolling-β upgrade path per `[MSM]`) |
| CFO102_A | CFO102A | cfo/102/a | SETTING | CRUD covenant thresholds feeding CFO002 `[SSA]` | None — `const MOCK_COVENANTS`, **duplicates `InsightService.covenant()`** `[FDSA]` | N/A | No | MOCK, duplication flagged |
| CFO103_A | CFO103A | cfo/103/a | SETTING | CRUD lender list + credit-limit roadmap feeding CFO005 `[SSA]` | None — local mock, `covenant()`-adjacent duplicate `[FDSA]` | N/A | No | MOCK |
| CFO104_A | CFO104A | cfo/104/a | SETTING | VB-15 concentration-notification thresholds feeding CFO006 `[SSA]` | None — no backend counterpart `[BFCOV]` | N/A | No | UNWIRED |

**Real, verified navigation** (confirmed this pass): `cfo001→DATA002_A`(`cfo001.a.vm.ts:497`);
`cfo002→CFO102_A`(`:260`); `cfo005→CFO103_A,CFO004_A`(`cfo005.a.vm.ts:212,217`);
`cfo006→CFO101_A,CFO007_A`(`cfo006.a.vm.ts:231,241`; `→CFO004_A` still a TODO, `:236`);
`cfo009→CFO008_A`(`cfo009.a.vm.ts:228`); `cfo010→DATA002_A,CFO004_A`(`cfo010.a.vm.ts:246,255`);
`cfo011→CFO009_A`(`cfo011.a.vm.ts:264`); `cfo103→CFO005_A`(`cfo103.a.vm.ts:185`);
`cfo104→CFO006_A`(`cfo104.a.vm.ts:91`). **CFO003_A and CFO004_A never call `navigateToScreenId` at
all** (absent from the fleet-wide grep, confirmed) — CFO004 is nonetheless a real inbound target
(from CFO005, CFO010), making it a dead-end, not a full orphan; CFO003 has neither confirmed inbound
nor outbound edges in this pass (NOT VERIFIED whether any other screen links to CFO003 — a
targeted follow-up grep found none).

---

## 7. Module: DATA — Data Governance & Statements (13 screens: 9 Program-ID'd + 4 registerOnly)

| Screen ID | Program ID | Route | Layer | Capability | Data Source | Formula IDs | Status |
|---|---|---|---|---|---|---|---|
| DATA001_A | DATA001A | data/001/a | SYSTEM | Pack×source readiness matrix, certify workflow, 10Q spine `[SSA]` | MOCK — the screen most conceptually "about" data quality is itself disconnected from real data `[BFCOV]` | None | MOCK |
| DATA002_A | DATA002A | data/002/a | DATA_VIEW | Full B01/B02/B03 statement viewer/importer `[SSA]` | MOCK — real candidate for a future `importBulk()` write path, unwired `[BFCOV]` | 24 canonical fields, B01 balance check, B03 roll-forward — inline, not catalog-linked | MOCK |
| DATA002_B | none — `registerOnly` | data/002/b | INPUT | Upload dialog (BCTC), stub `[SSA]` | None — stub | None | UNWIRED |
| DATA003_A | DATA003A | data/003/a | DATA_VIEW | Bank/cash ledger + BCTC reconciliation `[SSA]` | MOCK — **deliberately kept byte-identical to `cf/001/a`'s mock per its own code comment**; duplicates `InsightService.liquidity()` `[FDSA]` | None | MOCK |
| DATA003_B | none — `registerOnly` | data/003/b | INPUT | Upload dialog (CSV/JSON cash), stub | None | None | UNWIRED |
| DATA004_A | DATA004A | data/004/a | DATA_VIEW | Open-item AR/AP ledger, feeds APAR001/002 `[SSA]` | MOCK — **duplicates `InsightService.aparAging()`, and independently reimplements the same aging-bucket logic APAR001/002 use** — `[FIM]`'s single highest-value cross-screen duplication finding | Aging-bucket math, inline, duplicated across DATA004/APAR001/APAR002 | MOCK, duplication flagged |
| DATA004_B | none — `registerOnly` | data/004/b | INPUT | Upload dialog (AR/AP), stub | None | None | UNWIRED |
| DATA005_A | DATA005A | data/005/a | INPUT | Loan-schedule & recurring-expense drivers feeding CF002 `[SSA]` | MOCK — no backend counterpart `[BFCOV]` | Discrete-time scheduling, inline | MOCK |
| DATA006_A | DATA006A | data/006/a | INPUT | Bulk multi-period loader, panel-completeness tracking `[SSA]` | MOCK — `MaxHistory` is a client-side validation constant, not an ingestion path `[BFCOV]` | Completeness scoring, correctly local (`[FIM]`: not a finance formula) | MOCK |
| DATA006_B | none — `registerOnly` | data/006/b | INPUT | File-select dialog for bulk loader, stub | None | None | UNWIRED |
| DATA101_A | DATA101A | data/101/a | SETTING | Intake channel/schedule (cron) config `[SSA]` | None `[BFCOV]` | N/A | UNWIRED. Zero nav edges confirmed |
| DATA102_A | DATA102A | data/102/a | MASTER_DATA | Field↔column↔pack mapping registry, 16-field canonical mapping `[SSA]` | None — the one screen `REAL_DATA_READINESS_REASSESSMENT.md` calls "LEVEL 1 — Defined Data Contract" (contract shape exists even unwired) | N/A | UNWIRED. Zero nav edges confirmed |
| DATA103_A | DATA103A | data/103/a | SETTING | Staleness/variance alert thresholds `[SSA]` | None `[BFCOV]` | N/A | UNWIRED. Zero nav edges confirmed |

**Real, verified navigation** (confirmed this pass): `data001→DATA002_A,DATA003_A,DATA004_A,DATA005_A,DATA006_A,GOV001_A`
(`data001.a.vm.ts:116-118,179`, dispatched via a generic `goToSource(screenId)` handler,
`:157-159`); `data002→DATA001_A,DATA003_A`(`data002.a.vm.ts:465,469`);
`data003→CF101_A,CF001_A,DATA001_A`(`data003.a.vm.ts:357,361,365`);
`data004→(APAR001_A or APAR002_A, tab-conditional),DATA001_A`(`data004.a.vm.ts:268,272`);
`data005→CF002_A`(`data005.a.vm.ts:256`). **DATA001_A is the fleet's real data-governance hub** —
6 outbound edges, more than any other non-DEMO screen — but its own upstream data is itself MOCK
(`[BFCOV]`'s "ironic" finding, confirmed structurally correct here).

---

## 8. Module: FORM, GOV, HOME (3 screens)

| Screen ID | Program ID | Route | Layer | Capability | Data Source | Status |
|---|---|---|---|---|---|---|
| FORM101_A | FORM101A | form/101/a | MASTER_DATA | Master-detail CRUD: formula variable ↔ BCTC field/param mapping, ~14 canonical variables, usage-tracked `[SSA]` | None — local/mock only `[BFCOV]` | UNWIRED. Zero nav edges either direction — confirmed this pass, true orphan |
| GOV001_A | GOV001A | gov/001/a | DECISION_SUPPORT | Certify (lock) a period's KPI set: readiness checklist, freezes ROE/Z-Score/DSO/DPO/current-ratio/WACC/CCC `[SSA]` | None — checklist UI only, references the InsightService metric set by name, computes none of it; real `certify()`/`reopen()` backend exists, unwired `[FDSA]`,`[BFCOV]` | MOCK, but architecturally the most important unwired backend link in the fleet (`[BFCOV]`: "the real certify()/reopen() backend already exists and works") |
| HOME001_A | HOME001A | home/001/a | DECISION_SUPPORT | Executive dashboard aggregating cross-module KPIs/risk flags `[SSA]` | MIXED — real `#30` (ROE) call on mount; **its own UI labels the APAR-sourced tile "Nguồn: APAR-01 (Phase 0 mock)"** — the one screen in the fleet that honestly self-labels its mock provenance in the UI, not just in code comments `[SSA]`,`[FDSA]` | NEEDS_FIX, but a partial-credit case for honest labeling |

**Real, verified navigation**: `gov/001/a`→`DATA001_A` (`index.vue:68`, the single literal target
bound to `goToSource('DATA001_A')` — confirmed this pass, correcting an initial over-broad read of
the VM's generic `goToSource(screenId: string)` signature, `gov001.a.vm.ts:266-267`, which by itself
carries no literal target list). `home/001/a`→`APAR001_A`,`CFO001_A`,`CFO002_A`,`CF002_A`,`DATA001_A`
(multiple KPI-tile `goTo()` calls, `home001.a.vm.ts:122,130,154,163,172,181,196,206,216,226,247-254`
— several tiles repeat the same 5 targets). HOME001_A is the module with the most **distinct**
inbound-agnostic outbound fan-out (5 distinct targets) after DATA001_A's 6.

---

## 9. Module: SYS — System Settings (6 screens)

| Screen ID | Program ID | Route | Layer | Capability | Data Source | Status |
|---|---|---|---|---|---|---|
| SYS101_A | SYS101A | sys/101/a | SETTING | Legal-entity profile, accounting regime `[SSA]` | None `[BFCOV]` | UNWIRED. Zero nav edges |
| SYS102_A | SYS102A | sys/102/a | SETTING | Tax-rate roadmap (5Y CIT), VAT meta `[SSA]` | None `[BFCOV]` | UNWIRED. Zero nav edges |
| SYS103_A | SYS103A | sys/103/a | SETTING | Default bank-account selector `[SSA]` | None `[BFCOV]` | UNWIRED-in-data, but real 1 outbound edge |
| SYS104_A | SYS104A | sys/104/a | SETTING | RBAC matrix (8 modules × 4 roles) `[SSA]` | None `[BFCOV]` | UNWIRED. Zero nav edges |
| SYS105_A | SYS105A | sys/105/a | SETTING | Active period selector `[SSA]` | None `[BFCOV]` | UNWIRED. **Also the screen with the one confirmed live crash bug fixed earlier this session** (`sys105.a.vm.ts` inline comment — reactive-proxy/getter interaction, not reproducible in unit-test harness — per `PRODUCT_RECONSTRUCTION_PROGRESS.md`) — concrete proof this table's source-level HEALTHY/MOCK labels are not a render-health guarantee |
| SYS106_A | SYS106A | sys/106/a | SETTING | Locale/currency settings, mostly read-only `[SSA]` | None `[BFCOV]` | UNWIRED. Zero nav edges |

**Real, verified navigation**: `sys/103/a`→`CF101_A` (`sys103.a.vm.ts:71`) — the only SYS screen with
any confirmed `navigateToScreenId` call in either direction.

---

## 10. Module: DEMO — UI Pattern Catalog (15 screens, explicitly non-domain)

`DEMO001_A` (`DEMO001A`, `demo/001/a`) is the only Program-ID'd screen — root shell/nav hub for a
15-screen reference-layout catalog, zero domain logic by design, hosts an independent, non-canonical
mirror of the formula calculator (`[SSA]`: confirmed non-identical to FUNC001_A via diff). Its 14
sub-screens (`DEMO001_B`–`DEMO001_O`) each demonstrate one canonical layout pattern (Screen Shell,
App Page Layout, Workspace, Inquiry, List+Detail, Tabbed Detail, Summary Board, Report Viewer,
Master Entry, Work Page, Approval Layout, Compare Layout, Metric Strip, +1 more) — collapsed to one
summary row here (not 14 individually specified rows) per the same proportionality judgment `[SSA]`
and `[FSFI]` both already made, since none carry business logic, backend calls, or formula IDs.
**Layer: SYSTEM** (reference infrastructure, not a business capability). **Status: MOCK by design,
out of scope for remediation.**

---

## 11. Screen connection graph — orphan classification (KEEP/CONNECT/MERGE/REFACTOR/DEPRECATE)

All edges above are `navigateToScreenId(...)` call sites confirmed by direct grep/read this pass
(`grep -rn "navigateToScreenId" --include="*.vue" --include="*.vm.ts" apar cf cfo data form func gov
home sys demo`), not assumed from screen-title similarity. TODO-commented calls (present in source
but not live) are called out explicitly, not counted as real edges.

**True orphans — zero confirmed `navigateToScreenId` edge in either direction**: `APAR101_A`,
`FORM101_A`, `FUNC001_A`, `FUNC002_A`, `SYS101_A`, `SYS102_A`, `SYS104_A`, `SYS105_A`, `SYS106_A`,
`DATA101_A`, `DATA102_A`, `DATA103_A` (12 screens). `CFO003_A` has no confirmed edge either — grouped
separately below since its business role (capital-budgeting decision tool) differs from the other 11
settings/registry screens.

| Screen(s) | Classification | Reasoning |
|---|---|---|
| `APAR101_A`, `SYS101_A/102_A/104_A/105_A/106_A`, `DATA101_A/102_A/103_A`, `FORM101_A` (11 settings/registry screens) | **KEEP** | This is the same pattern already adjudicated KEEP for `CBM101_A` in `CBM_SCREEN_ARCHITECTURE_AUDIT.md` — a pure-settings screen reached from the nav menu directly, not from a peer screen, is architecturally normal; orphan-by-navigateToScreenId does not mean orphan-by-usage. **Caveat, not silently absorbed into KEEP**: several of these are described in `[SSA]`/`[FSFI]` prose as "feeding" a specific analysis screen (e.g. `SYS103_A`'s "feeding CF-001" concept — though `SYS103_A` does have one real outbound edge to `CF101_A`, not directly to CF001), yet carry **zero actual navigateToScreenId code** realizing that conceptual link. This is a real gap between documented intent and shipped code, distinct from "should not be linked at all." |
| `FUNC001_A`, `FUNC002_A` | **CONNECT** | The two most valuable, most-real screens in the entire non-SBIZ/CBM fleet have **zero** inbound cross-screen links — every other screen that could benefit from them (APAR001/002's DSO/DPO trend, CFO101's manually-typed β) reaches them only via the nav menu, never a contextual "analyze this series" action. This is not a fresh finding — `MODEL_SCREEN_MAPPING.md` already recommends exactly this: *"APAR001/002 should each grow a 'Phân tích xu hướng' link/button that opens func/002/a pre-loaded with the DSO/DPO series"* (`[MSM]` FE-M-004/005/006 row) and flags `CFO101_A`'s manually-typed β → FE-M-001 rolling-OLS as **Priority 2**, its highest-confidence near-term upgrade. This inventory independently confirms, via the connection-graph grep, that the code-level gap `[MSM]` predicted is real and current. |
| `CFO007_A`, `CFO008_A` | **CONNECT (already staged in code)** | Both screens contain real `navigateToScreenId(...)` calls to their natural peers, **explicitly commented out** pending a named sibling screen's bootstrap (`cfo007.a.vm.ts:259,263,267`; `cfo008.a.vm.ts:193,198`). This is the lowest-risk CONNECT candidate in the fleet — the code already exists, uncommenting it is the entire fix, and the screens it targets (CFO001, CFO002, CFO005) are themselves live and registered today, so the original blocking condition ("khi fn-cfo-00N bootstrap") appears already satisfied — worth a direct re-check in a later remediation phase, not asserted as safe to flip without verification of what test coverage depends on the current disabled state. |
| `CFO003_A`, `CFO004_A` (dead-end pair) | **CONNECT** | `CFO004_A` is a real inbound target (from CFO005, CFO010) but has zero outbound edges of its own — a dead end for a user who arrives at the WC/leverage what-if cockpit and has nowhere forward to go. `CFO003_A` (capital-budgeting DCF/break-even workbench) has neither confirmed inbound nor outbound edges — surprising given it's one of the richest MIXED screens in the module; worth a targeted connect to CFO004 (both are capital-structure/investment-decision screens) once the break-even duplication (§ Ownership Map) is resolved, so a fixed connection doesn't propagate the current duplicate logic further. |
| `CFO101_A`, `CFO102_A` (settings dead ends) | **KEEP (low priority)** | 1 real inbound edge each (from CFO006, CFO002 respectively), 0 outbound — normal settings-screen shape, same reasoning as the KEEP-classified group above, just reached via a peer screen instead of the nav menu. No action needed beyond the module's other, more substantive gaps. |
| All CF module screens (7) | **KEEP** | Every CF screen has at least one real confirmed outbound edge — the most densely, genuinely cross-linked module in the non-SBIZ/CBM fleet. No connection-graph action needed; CF's real problems (§ Ownership Map, all-MOCK data) are data-provenance issues, not navigation-graph issues. |
| `DATA001_A`, `HOME001_A` | **KEEP** | Real, working hub screens (6 and 5 distinct outbound targets respectively) — correctly the fleet's two navigation hubs outside DEMO/CBM. No REFACTOR/MERGE case found; each aggregates a genuinely distinct concern (data governance vs. executive KPI dashboard). |

**No MERGE or DEPRECATE candidates found in the connection graph itself** — every orphan traced
above is either an intentional settings-screen leaf (KEEP) or a screen with a real, findable
downstream use case that simply lacks the wiring (CONNECT). This matches the CBM audit's own
precedent (*"Zero DEPRECATE, zero SPLIT... none are redundant enough to warrant outright removal"*)
extended to this document's scope — no screen examined this pass duplicates another screen's entire
purpose; where duplication exists, it is at the **calculation-logic** level (see
`PRODUCT_CAPABILITY_OWNERSHIP_MAP.md`), not the screen-identity level, so REFACTOR (of the
calculation, not the screen) is the correct classification there, not MERGE of the screens
themselves.

---

## 12. First-pass Status tally

Counting the 47 Program-ID'd, non-SBIZ/non-CBM screens (excluding the 4 `registerOnly` DATA stubs
and 14 DEMO sub-screens, which are UNWIRED/MOCK-by-design and would skew a "is this screen doing its
real job" tally):

| Status | Count | Screens |
|---|---:|---|
| **HEALTHY** | 2 | `FUNC001_A`, `FUNC002_A` |
| **NEEDS_FIX** (real backend call, mock/local input, or a confirmed disabled-nav TODO) | 17 | `APAR001_A`,`APAR002_A`; `CFO001_A`–`CFO009_A`,`CFO101_A`; `HOME001_A` |
| **MOCK** (no real backend round-trip, presented as if analytical) | 15 | `APAR003_A`; `CF001_A`–`CF004_A`; `CFO010_A`,`CFO011_A`,`CFO102_A`; `DATA001_A`–`DATA006_A`; `GOV001_A` |
| **UNWIRED** (pure settings/CRUD/registry, no analytical claim) | 13 | `APAR101_A`; `CF101_A`–`CF103_A`; `CFO103_A`,`CFO104_A`; `DATA101_A`–`DATA103_A`; `FORM101_A`; `SYS101_A`–`SYS106_A` |
| **UNCONNECTED** (as a distinct navigation-graph finding, layered on top of the above where applicable) | 12 true orphans + `CFO003_A`,`CFO004_A` dead-end pair | See §11 |
| **Total** | **47** | |

This distribution (2 HEALTHY / 17 NEEDS_FIX / 15 MOCK / 13 UNWIRED) is a first-pass, source-only
read, exactly as scoped — no live-runtime console sweep was performed (explicitly out of scope for
this dispatch, per the task brief; `sys/105/a`'s already-fixed live-mount crash is the standing proof
that this table's labels are not a render-health guarantee, restated from §9).
