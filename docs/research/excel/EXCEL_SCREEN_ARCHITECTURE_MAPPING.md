# Excel → Screen Architecture Mapping

## RE-AUDIT ADDENDUM (2026-09-01) — independent re-verification, read before the rest of this document

**Status: RE-AUDITED.** A second, independent pass re-read the actual source files this document
cites (`cfo011.a.vm.ts`, `cbm101.a.vm.ts`, `cbm005.a.vm.ts`, `cbm-assumptions-bridge.ts`,
`cbm001.a.vm.ts` + its `index.vue`, `cbm-domain-desk.ts`, `cbm-desk-charts.vue`,
`extract_cbm_catalog.py`/`extract_cbm_charts.py`, `formula_catalog.py`, `inventory.md`) rather than
trusting this document's own summaries. Per the user's instruction, the goal was to find where this
document is *wrong*, not to confirm it. Full per-item results, the corrected duplication resolution,
and the final verdict/gate live in `EXCEL_TO_UK_MIGRATION_PLAN.md`. Headline results:

- **§C.3's central claim (byte-identical numbers) — CONFIRMED.** Direct read of `cfo011.a.vm.ts`
  confirms the literal constants (`75.5`/`48.0`/`25.0`, `870_906`/`2_672_187`/`10_333_757`/
  `25_025_373`) and direct read of `cbm/001/a`'s `pilot.bundle.json` confirms `val_cap_rate_r1.cached
  = 0.755` and `val_npv_r1.cached = 2672187.47...` — the same numbers to display precision. Not
  inferred; both files were opened and diffed by hand.
- **§C.3's MERGE resolution ("`cfo/011/a` reads live from `cbm/101/a`'s engine") — REJECTED.**
  `cfo011.a.vm.ts`'s own header comment is an explicit, unambiguous scope lock the mapping missed
  because it only read the *data* comments, not the *scope* comment above them: *"Màn này KHÔNG
  cross-screen — không sửa file nào khác ngoài 3 file dưới `view/cfo/011/a/`"* ("this screen is NOT
  cross-screen — do not modify any file other than the 3 files under `view/cfo/011/a/`") and *"KHÔNG
  được tính lại theo công thức riêng"* ("must NOT be recomputed via a separate formula"). Wiring
  `cfo/011/a` to read live from `cbm/101/a` would violate both sentences of this screen's own
  documented scope contract. There is also a semantic reason the MERGE is wrong, not just a procedural
  one: `cbm/101/a`/`cbm/001/a`'s `CbmPilotEngine` is an **editable what-if sandbox** (the whole point of
  `cbm/101/a` is that a user changes an assumption and watches `val_cap_rate_r1` move), while
  `cfo/011/a`'s own banner promises a **"100% EVIDENCED," non-dismissible, immutable historical
  record** of one specific hypothetical company's actual fundraising history. Live-wiring the two would
  make a screen that claims to show historical fact silently drift whenever someone explores a
  what-if scenario elsewhere — a provenance violation in the spirit of
  `OBSERVATION_TYPE_ARCHITECTURE.md`'s SCENARIO/FORECAST-never-feeds-back rule, even though the
  *source* numbers are identical. **Corrected classification: LEGITIMATE_SNAPSHOT, not
  TRUE_DUPLICATION.** See `EXCEL_TO_UK_MIGRATION_PLAN.md` §B for the full resolution (keep both
  screens exactly as they are; do not wire them together in code; if single-sourcing is ever wanted,
  it must be a one-time versioned snapshot write, never a live read).
- **Capability 13 (ratios) — REVISED from duplication to triplication.** Direct read of
  `cbm001.a.vm.ts` shows a third independent ratio source this document never resolved: `cbm/001/a`'s
  own `ratioRows` (`rowsOfKind('annual-ratio')`, rendered as "Tỷ số tài chính" in `cbm/001/a`'s
  `index.vue`) computes ratios from the live engine's own metric bundle — independent of both
  `cbm/005/a`'s frozen catalog copy (the only pair this document's §C.2 MERGE addressed) and
  `func/001/a`'s canonical formulas. `CBM_SCREEN_ARCHITECTURE_AUDIT.md` had already spotted this
  ("relevant to §3 below") but never carried it into a decision — this addendum closes that gap.
- **Chart claims — CONFIRMED with two corrections.** `charts.wave10.json` is genuinely independently
  extracted from the raw `.xlsx` (verified in `extract_cbm_charts.py`), not derived from
  `catalog.wave3.json` at build time — the "two independently-maintained extracts" risk this document
  flags is real. Two corrections: (1) in `cbm002.a`/`cbm005.a`'s actual `index.vue`, `<CbmDeskCharts>`
  renders **above** the table blocks, not "below every table" as §F's table states; (2) `cbm/001/a`
  **already has a working modal-chart pattern** — `table-chart-modal` with 3 buttons ("Biểu đồ Gross
  Margin", "Biểu đồ Cash", "Biểu đồ Rev & NI") in its actions bar — that the RESTRUCTURE work in
  `CBM_CHART_INTERACTION_SPEC.md` should reuse rather than invent from scratch. `cbm/001/a` still also
  renders `<CbmDeskCharts :charts="vm.catalogChartOptions"/>` inline for its `chartsForScreen()` set,
  so the violation this document describes is real for that subset, just not for the 3 charts already
  behind `table-chart-modal`.
- **Formula Registry / NEW-formula claims — CONFIRMED by direct grep**, not by re-reading this
  document's own table: `inventory.md`/`formula_catalog.py` confirm `COST_OF_CAPITAL` is exactly
  `#83-90` (`COST_OF_CAPITAL_END = 90`) containing `#87 capmExpectedReturn`/`#88 wacc` and nothing
  build-up-method-shaped; `#11/12/14/16/18/22/25` and `#30` DuPont all exist exactly as claimed; no
  `ownership`/`dilution`/`cap table`/`shares issued` formula exists anywhere in `inventory.md`
  (`#237 epsAccretionDilutionPercent` is M&A EPS dilution, a different concept, correctly not confused
  with venture cap-table dilution by this document).
- **Time-series 8/8 `NOT_APPLICABLE` — CONFIRMED, no conflict with `TIME_SERIES_CAPABILITY_MATRIX.md`**:
  that matrix independently rates `CFO011_A` as `TS-1`/"event-indexed... not econometric-ready" and
  `CBM001_A`-`CBM006_A` as `TS-1`/"forward, not historical" — same conclusion, reached independently.
- **Econometrics-architecture boundary — CONFIRMED not violated.** Nothing in this document proposes
  statistical model estimation; `CbmPilotEngine` is a deterministic DAG recompute (a spreadsheet-shaped
  engine), not a third analytical engine competing with `func/001/a` Formula Evaluate /
  `func/002/a` Model Estimate. No correction needed against `FINANCIAL_ECONOMETRICS_ARCHITECTURE_DECISION.md`'s
  two-primitive, two-registry rule.

*(Original document below is otherwise unchanged and remains substantively accurate; read it with the
above corrections applied, especially to §C.3, §D's screen list, and §F.)*

---

**Status: RESEARCH — NO CODE.** This is the main deliverable of this research pass. It supersedes
`11_EXCEL_TO_SCREEN_MAPPING.md`'s conclusion ("zero NEW screens") **only in method, not in
substance** — that document mapped whole worksheets to whole screens; this document decomposes each
of the 16 business capabilities from `EXCEL_BUSINESS_DOMAIN_REVERSE_ENGINEERING.md` into its
SETTING/DATA/UPDATE/ANALYSIS/REPORT responsibilities first, searches the **entire** 72-screen fleet
(not just CBM) for each responsibility's owner, and only then decides. The bottom-line "no new
screens" conclusion holds, confirmed independently — but this pass surfaces a **materially more
serious finding the worksheet-level mapping missed**: `cfo/011/a` is not merely "unlinked" from
`cbm/101/a`'s build-up-rate table (as `12_GAP_ANALYSIS.md` gap #16 described it) — direct source
reading (`cfo011.a.vm.ts`) shows it hardcodes the **exact same** `FIN-VALUE_DB`/`FIN-VALUE_CWS`
numbers a third time, independently, as literal constants, with its own code comments explicitly
citing "100% EVIDENCED... trích thẳng FIN-VALUE_CWS rows 42-65" as their source. See §C.3.

## A. Business capabilities table

| # | Capability | Purpose | Source worksheet(s) | Source formulas (see) | Source model (see) | Dependencies |
|---|---|---|---|---|---|---|
| 1 | Staffing & Payroll Cost Buildup | Monthly per-role headcount cost | `STAFF_CWS`, `STAFFPLAN_CWS`, `STAFF_DB` | `EXCEL_FORMULA_FORENSICS.md` (NOT_RELEVANT-tier, HR bookkeeping) | Feeds Model 1 | none (root) |
| 2 | Headcount-Driven OPEX | Per-head overhead cost | `OPEX _CWS`, `OPEX-M_CWS`, `OPEX-Y_DB` | same | Feeds Model 1 | Capability 1 |
| 3 | CAPEX & Depreciation | Capital plan + depreciation schedule | `CAPEX _CWS`, `CAPEX-FA_CWS`, `CAPEX-DEP_CWS` | same | Feeds Model 1 | Capabilities 8, 9 |
| 4 | COGS / Inventory & AP | Hardware cost, inventory/AP roll-forward | `COGS-PRICE-MARGIN_CWS`, `COGS-INVENTORY_CWS`, `COGS_DB` | same | Feeds Model 1, Model 3 | Capability 5 |
| 5 | Unit-Based Revenue Forecast | Housing-starts-driven unit/revenue forecast | `REV-SALES-FCAST_CWS`, `REV-REVCALC_CWS`, `REV_DB` | Revenue=Price×Volume (EXISTING in spirit) | Feeds Model 1 | none (root) |
| 6 | AR Roll-Forward | Receivables balance roll-forward | `REV-AR_CWS` | none independent | Feeds Model 1, Model 3 | Capability 5 |
| 7 | Recurring/Maintenance Revenue | Cohort-based recurring revenue | `REV-REC-MAINT_CWS` | none independent | Feeds Model 1 | Capabilities 4, 5 |
| 8 | Cost of Sales & Marketing (+Trip/Bonus) | S&M cost incl. variable comp & travel | `COSM_CWS`, `COSM-BONUS_CWS`, `COSM-TRIPCALC_CWS`, `COSM-TRIPPLAN_CWS`, `COSM_DB` | NOT_RELEVANT-tier | Feeds Model 1 | Capabilities 1, 5 |
| 9 | Product Development Cost | Tech-ops function cost | `DEV_CWS`, `DEV_DB` | NOT_RELEVANT-tier | Feeds Model 1 | Capability 1 |
| 10 | P&L Consolidation | Monthly consolidated income statement | `FIN-P&L_CWS` | roll-up sums (UI_LOGIC) | **Model 1** | Capabilities 1-2, 4-5, 8-9 |
| 11 | Cash Flow Statement | Indirect-method cash flow + financing scenario | `FIN-CASHFLOW_CWS` | `EXISTING` (#3/#4) | **Model 1** | Capability 10, 3, 6, 4, 15 |
| 12 | Balance Sheet | Monthly balance sheet | `FIN-BALANCE_CWS` | roll-up (UI_LOGIC/NOT_RELEVANT) | **Model 1** | Capability 11, 6, 4, 3 |
| 13 | Financial Ratio Analysis | 6 canonical ratios | `FIN-STMT-ANALYSIS_DB` | `EXISTING` ×6, `EXISTING_BUT_DIFFERENT` ×1 | Analysis (not model) | Capabilities 10-12 |
| 14 | Build-Up Cost of Capital | Risk-scored discount rate | `FIN-VALUE_DB` | `NEW` | **Model 2a** | none (root) |
| 15 | DCF Valuation & Cap-Table Dilution | NPV + founder/investor dilution/exit | `FIN-VALUE_CWS` | `EXISTING` (NPV) + 4×`NEW` (dilution algebra) | **Model 2b/2c** | Capability 11, 14 |
| 16 | Chart/Visualization Layer | 21 charts, cross-cutting | all `*_CHARTDAT` + chartsheets | `UI_LOGIC` | n/a | Capabilities 1-15 |
| — | Milestone Schedule | Product/engineering calendar | `FIN-M-SCHEDULE_DB` | none (0 formulas) | n/a | none — isolated |

## B/C. Existing screen ownership + Decision

Search scope: the full `SYSTEM_SCREEN_AUDIT.md` inventory (72 screens, 12 modules), not CBM alone.
`cfo/*`, `cf/*`, `data/*`, `apar/*`, `home/*` were checked individually per the task's guidance;
none outside CBM/CFO/APAR/Formula-Registry own any of the 16 capabilities (`cf/*` has no headcount,
revenue-forecast, or valuation concept; `data/*` is governance/intake, not a modeling domain;
`home/*` only aggregates, per its own design — confirmed against `SYSTEM_SCREEN_AUDIT.md`'s
cross-cutting observation #2 and `11_EXCEL_TO_SCREEN_MAPPING.md`'s "screens with genuinely no
counterpart" list, independently re-checked here rather than assumed).

| # | Capability | Candidate screen(s) | Ownership reasoning | Decision |
|---|---|---|---|---|
| 1 | Staffing & Payroll | `cbm/006/a` (Staff & Trip) | Already the direct extraction of `STAFF_CWS`/`COSM-TRIPPLAN_CWS` per `catalog.wave3.json`'s own sheet map (`11_EXCEL_TO_SCREEN_MAPPING.md`) | **EXTEND** (deepen live wiring — Wave 13, still `(planned)` per `12_GAP_ANALYSIS.md` #10) |
| 2 | Headcount-Driven OPEX | `cbm/003/a` (Cost structure) | Direct extraction owner per the same catalog map | **EXTEND** |
| 3 | CAPEX & Depreciation | `cbm/004/a` (Capital & WC) **and** `cfo/010/a` (CAPEX & Tài sản cố định) | `cbm/004/a` owns the Excel-snapshot version; `cfo/010/a` already does generic PP&E roll-forward + reinvestment ratio across the app's own real BCTC data (`SYSTEM_SCREEN_AUDIT.md`) — different data domains, not competing | **REUSE** (both; no conflict — see §C.1 for why this is not a duplication) |
| 4 | COGS / Inventory & AP | `cbm/004/a` **and** `apar/003/a` (Inventory analysis) | Same reasoning as #3 — Excel-snapshot vs. real-company domain | **REUSE** (both) |
| 5 | Unit-Based Revenue Forecast | `cbm/002/a` (Demand & Revenue) | Direct extraction owner; already has 3 of 7 forecast-cell live drivers wired (`05_ASSUMPTION_REGISTRY.md` Part C `forecast` group) | **EXTEND** |
| 6 | AR Roll-Forward | `cbm/004/a` **and** `apar/001/a` | Same domain-split reasoning | **REUSE** (both) |
| 7 | Recurring/Maintenance Revenue | `cbm/002/a` | Direct extraction owner | **REUSE** (no live-driver gap identified beyond #5's) |
| 8 | Cost of Sales & Marketing | `cbm/003/a`, `cbm/006/a` | Direct extraction owners (COSM/COSM-TRIPPLAN split across both per the catalog map) | **EXTEND** |
| 9 | Product Development Cost | `cbm/003/a` | Direct extraction owner | **EXTEND** |
| 10 | P&L Consolidation | `cbm/001/a` (live engine) | Confirmed live DAG engine mirroring this exact sheet, `parityReport()` self-check | **EXTEND** (Wave 13 completion + add explicit balance-check, per `EXCEL_MODEL_FORENSICS.md` Model 1) |
| 11 | Cash Flow Statement | `cbm/001/a` | Same | **EXTEND** |
| 12 | Balance Sheet | `cbm/001/a` | Same | **EXTEND** |
| 13 | Financial Ratio Analysis | `func/001/a` (canonical, `#11,12,14,16,18,22,25`) — currently also frozen-displayed in `cbm/005/a` | Registry is verified canonical (`10_KPI_REGISTRY.md`); `cbm/005/a` independently shows the same 6 numbers from a frozen Excel cache with no connection to the registry — a duplicate-of-truth risk, not a duplicate capability | **MERGE** (route `cbm/005/a`'s ratio table through `func/001/a`'s evaluate API instead of a second frozen source — see §C.2) |
| 14 | Build-Up Cost of Capital | `cfo/011/a` (build-up cost-of-capital named in its own capability list, `SYSTEM_SCREEN_AUDIT.md`) — data already independently duplicated in `cbm/101/a` (live) and `cbm/005/a` (frozen) | See §C.3 — **the most consequential finding of this document** | **MERGE** (3 independent copies → 1 canonical source; formula-level `NEW` entry required first) |
| 15 | DCF Valuation & Cap-Table Dilution | `cfo/011/a` (dilution chart, ROI(x) already listed) — DCF-generically also `cfo/003/a` (richer) — data also independently duplicated in `cbm/101/a`/`cbm/005/a` | Same as #14 — `cfo/011/a`'s cap-table rows are this exact workbook's `FIN-VALUE_CWS` rows 42-75, hand-copied | **MERGE** (dilution/valuation rows) + **REUSE** (`cfo/003/a` for generic DCF — already richer, nothing to import) |
| 16 | Chart/Visualization Layer | `cbm/*` desk screens (`cbm-desk-charts.vue`, `cbm-domain-desk.ts`) | Already extracted (`charts.wave10.json`, "W10 ... done") but rendered as an always-visible inline strip, not a modal, and sourced from a **separate** dataset (`charts.wave10.json`) than its parent table (`catalog.wave3.json`) — verified by reading `cbm-domain-desk.ts`: `blocks` (table) and `deskCharts`/`chartOptions` (chart) are two independent `computed()`s over two different catalog files | **RESTRUCTURE** (see §F and `CBM_CHART_INTERACTION_SPEC.md` — this is a genuine architecture-rule violation the prior pass did not examine, since "extraction done" ≠ "interaction pattern correct") |
| — | Milestone Schedule | none — checked and confirmed no PM/Gantt screen exists anywhere in the 72-screen fleet, and none should be built (out of finance-tool scope, per `11_EXCEL_TO_SCREEN_MAPPING.md`, re-confirmed) | Not a financial capability | **DROP** |

### C.1 — Why capabilities 3/4/6 are REUSE-both, not a conflict requiring RESTRUCTURE

`cbm/004/a` displays this workbook's specific CAPEX/inventory/AR figures (a frozen Excel snapshot);
`cfo/010/a`/`apar/001-003_A` compute the same *ratio categories* generically from the app's own
(currently mock, per `REAL_DATA_READINESS_REASSESSMENT.md`) BCTC data. These are different **entities**
(one hypothetical smart-home startup's Excel file vs. "the company this app is configured for") —
not the same capability duplicated, so no MERGE or RESTRUCTURE is warranted; a user viewing
`cbm/004/a` is learning "what this teaching workbook's CAPEX looks like," not "what our company's
CAPEX looks like." This is the correct REUSE call, not a missed duplication.

### C.2 — Why capability 13 (ratios) is MERGE, not REUSE-both

Unlike §C.1, `cbm/005/a`'s 6 ratios and `func/001/a`'s `#11/12/14/16/18/22/25` are **the same
formula, applied to the same entity's data** (the Excel workbook's own statement totals) — there is
no legitimate reason for two independently-sourced, independently-maintainable copies of the same
number. This was already gap #17 in `12_GAP_ANALYSIS.md`; restated here as a MERGE decision under
this document's formal decision taxonomy rather than a loosely-worded "connection gap."

> **[RE-AUDIT 2026-09-01 — REVISED: duplication, not triplication, was under-counted.]** Direct read
> of `cbm001.a.vm.ts` shows a **third** independent ratio source this document never named:
> `cbm/001/a`'s own `ratioRows` (`this.rowsOfKind('annual-ratio')`), rendered as the "Tỷ số tài chính"
> table in `cbm/001/a`'s `index.vue`, right below its Valuation block. This is computed by the live
> `CbmPilotEngine` from its own metric bundle — independent of both `cbm/005/a`'s frozen catalog copy
> and `func/001/a`'s canonical formulas. `CBM_SCREEN_ARCHITECTURE_AUDIT.md` already noticed this cell
> ("newly noted in this pass... relevant to §3 below") but the decision matrix in that document, and
> this one, never actually resolved it — an oversight, not a considered exclusion. **Unlike the
> `cfo/011/a` case, this one probably *should* stay as engine-native** (it is the live 3-statement
> engine's own consistency check on its own output, structurally different from a frozen catalog
> read), but it needs an explicit decision, not silence: either (a) add a lightweight parity assertion
> (`cbm/001/a`'s `ratioRows` values should equal `func/001/a`'s `#11/12/14/16/18/22/25` evaluated on
> the same engine output, checked the same way `parityReport()` already checks Excel-cache parity), or
> (b) have `cbm/001/a` call the Formula Registry directly for these 7 rows instead of an inline
> `annual-ratio`-kind metric, removing the third implementation entirely. Tracked as a new backlog item
> in `EXCEL_TO_UK_MIGRATION_PLAN.md` (P1, alongside the `cbm/005/a` routing).

### C.3 — The build-up rate / cap-table triplication (new finding, verified by direct source read)

Three independent copies of the *same* `FIN-VALUE_DB`/`FIN-VALUE_CWS` numbers exist in the live app
today, confirmed by reading each source file directly (not inferred from names):

1. **`cbm/101/a`** (`cbm101.a.vm.ts`) — the *live* copy: `assumptions.bundle.json`'s `valuation`
   group (25 cells), feeding `CbmPilotEngine`'s `val_cap_rate_r1`/`val_npv_r1` metrics. This is the
   correct, canonical, already-existing home for this data.
2. **`cbm/005/a`** — a *frozen* display copy via the generic `CbmDomainDesk` catalog reader
   (`catalog.wave3.json`'s `FIN-VALUE_DB`/`FIN-VALUE_CWS` blocks), independent of `cbm/101/a`'s live
   engine.
3. **`cfo/011/a`** (`cfo011.a.vm.ts`) — a **third, fully independent** hardcoded copy. Its own source
   comments state: *"SỐ LIỆU CANONICAL — 100% EVIDENCED... copy nguyên giá trị cached trực tiếp từ
   `FIN-VALUE_DB`/`FIN-VALUE_CWS` trong Excel gốc"* and *"[EVIDENCED] FIN-VALUE_DB rows 4-6, 12-39"* /
   *"FIN-VALUE_CWS rows 42-65"* / *"rows 70-75"*. The literal constants match exactly:
   `870_906`/`2_672_187`/`10_333_757`/`25_025_373` (valuation milestones) and `75.5`/`48.0`/`25.0`
   (discount rates) are byte-identical to `03_FORMULA_REGISTRY.md`'s `FIN-VALUE_CWS`/`FIN-VALUE_DB`
   cached values and `05_ASSUMPTION_REGISTRY.md`'s Part A table.

**This means `12_GAP_ANALYSIS.md` gap #16 ("CBM101 build-up table not linked to CFO011_A") under-
stated the problem.** It is not that CFO011_A lacks a data source and CBM101_A has an unused one — it
is that **CFO011_A's own author already manually copied CBM101_A's exact source data into a separate,
independently-maintainable file**, with an explicit code comment banning future edits from
"tính lại theo công thức riêng" (recomputing with a separate formula) — a well-intentioned
data-integrity discipline that nonetheless leaves three copies of one number that can now drift
independently.

> **[RE-AUDIT 2026-09-01 — REVISED, see addendum above] Decision was: MERGE. Corrected decision:
> LEGITIMATE_SNAPSHOT — do NOT wire `cfo/011/a` to read live from `cbm/101/a`.** The same code comment
> quoted above continues, one paragraph earlier, with an instruction the original pass did not weigh:
> *"Màn này KHÔNG cross-screen — không sửa file nào khác ngoài 3 file dưới `view/cfo/011/a/`"* — the
> screen's own author explicitly locked its scope to exactly the 3 files under `view/cfo/011/a/` and
> explicitly forbade recomputation via a separate formula. A live read from `cbm/101/a`'s engine would
> violate both halves of that sentence. It would also be semantically wrong, not just procedurally
> disallowed: `cbm/101/a`'s `CbmPilotEngine` is a **live, user-editable what-if sandbox** by design
> (that is the entire point of `cbm/101/a`), while `cfo/011/a`'s own banner promises a **"100%
> EVIDENCED," non-dismissible, immutable historical record**. Making the latter silently track the
> former's what-if edits would corrupt the one guarantee `cfo/011/a` exists to make. The duplication is
> real (confirmed byte-for-byte against `pilot.bundle.json`'s `val_cap_rate_r1.cached = 0.755` and
> `val_npv_r1.cached = 2672187.47...`) but its correct classification is **LEGITIMATE_SNAPSHOT**, not
> TRUE_DUPLICATION-requiring-MERGE. **Corrected resolution:** keep both screens exactly as they are
> today; do not add a cross-screen read in either direction. The Formula-Registry `NEW` entry for the
> build-up method (`EXCEL_FORMULA_FORENSICS.md`) is still worth adding on its own merits (so
> `cbm/101/a`'s engine stops inline-computing a summation the Registry should own canonically), but it
> must not become the plumbing that then feeds `cfo/011/a` live — that would just move the violation
> one hop, not remove it. If a future product decision explicitly wants single-sourcing, the only safe
> mechanism is a one-time, versioned, human-approved snapshot write (not a live read) that updates
> `cfo/011/a`'s literals when the underlying Excel baseline itself changes — an EVENT, not a binding.
> Full reasoning and the P1/P2 backlog impact are in `EXCEL_TO_UK_MIGRATION_PLAN.md` §B.

## D. NEW decisions — justification

**None.** Every one of the 16 capabilities maps to an existing screen under REUSE, EXTEND, or MERGE.
No capability requires a new Program ID, new route, or new navigation entry. Per the task's rule, this
section states explicitly why extending existing screens does not create a god-screen risk (required
whenever EXTEND is chosen):

| Screen | New responsibility added by EXTEND | GOD_SCREEN_RISK assessment |
|---|---|---|
| `cbm/001/a` | Wave 13 STAFF depts + multi-year CF/BS + balance-check | **SAFE** — same business domain (3-statement linkage) the screen already owns; deepens existing responsibility, does not add an unrelated one |
| `cbm/002/a`, `cbm/003/a`, `cbm/004/a`, `cbm/006/a` | More of each screen's own already-scoped assumption cells made live | **SAFE** — no new data source, workflow, or permission boundary; strictly widening the live/frozen ratio within the screen's existing scope |
| `cbm/101/a` | Becoming the canonical source `cfo/011/a` reads from (no new UI on `cbm/101/a` itself — only new consumers) | **SAFE** — the screen's own responsibility (assumption registry + live engine) is unchanged; only its *audience* grows |

If a future implementation ever considered adding venture-cap-table-dilution UI to `cbm/001/a` itself
(rather than routing it through `cfo/011/a`), that would risk **GOD_SCREEN_RISK** — mixing a
3-statement modeling screen with a fundraising/ownership workflow is a different business lifecycle
(operational planning vs. capital-structure event) — this document does not recommend that path; the
MERGE decision in §C.3 deliberately keeps the two screens separate for this reason.

## E. UI responsibility split (SETTING/DATA/UPDATE/ANALYSIS/REPORT) per capability

| # | Capability | SETTING | DATA | UPDATE | ANALYSIS | REPORT |
|---|---|---|---|---|---|---|
| 1 | Staffing & Payroll | `cbm/101/a` (staff group, 58 cells) | `cbm/006/a` | none in workbook | none | `cbm/006/a` desk view |
| 2 | Headcount OPEX | `cbm/101/a` (opex group) | `cbm/003/a` | none | none | `cbm/003/a` |
| 3 | CAPEX/Depreciation | `cbm/101/a` (capex group) | `cbm/004/a` | none | none | `cbm/004/a`, `cfo/010/a` |
| 4 | COGS/Inventory/AP | `cbm/101/a` (pricing, wc groups) | `cbm/004/a` | none | `cbm/004/a`'s contribution-margin view | `cbm/004/a` |
| 5 | Revenue Forecast | `cbm/101/a` (forecast group, 7 cells, already 3/7 live) | `cbm/002/a` | via `cbm/101/a`'s `apply()`/`persist()` (already exists) | none | `cbm/002/a` |
| 6 | AR Roll-Forward | none (mechanical) | `cbm/004/a` | none | none | `cbm/004/a` |
| 7 | Recurring Revenue | none (mechanical) | `cbm/002/a` | none | none | `cbm/002/a` |
| 8 | COSM/Trip | `cbm/101/a` (cosm, trip groups) | `cbm/003/a`, `cbm/006/a` | none | none | both |
| 9 | Dev Cost | `cbm/101/a` (dev group) | `cbm/003/a` | none | none | `cbm/003/a` |
| 10-12 | 3-Statement | `cbm/101/a` (cf, bs structural switches) | `cbm/001/a` | `cbm/101/a`'s live-input apply | none (see Model Forensics gap) | `cbm/001/a` |
| 13 | Ratios | none | `func/001/a` (source of truth after MERGE) | none | `func/001/a`'s evaluate | `cbm/005/a` (post-MERGE, consumer only) |
| 14 | Build-up rate | `cbm/101/a` (valuation group, 25 cells — canonical after MERGE) | `cbm/101/a` | `cbm/101/a`'s `apply()` | none | `cfo/011/a` (post-MERGE, consumer only) |
| 15 | DCF/Dilution | founders' split (`cbm/101/a`) | `cbm/101/a` engine output | `cbm/101/a`'s `apply()` | `cfo/003/a` for generic DCF what-if | `cfo/011/a` (post-MERGE) |
| 16 | Charts | n/a | shared with parent table (post-RESTRUCTURE) | n/a | n/a | modal, see §F |

## F. Chart spec

Full detail in `CBM_CHART_INTERACTION_SPEC.md` (per-chart KEEP/MERGE/REPLACE/DYNAMICALLY_DERIVE/DROP
classification for all 21 workbook charts). Summary of the architectural rule this document's finding
requires:

| Element | Current state (verified) | Target state |
|---|---|---|
| Trigger | None for the `CbmDeskCharts`/`charts.wave10.json` set — chart renders inline, always visible, **above** the table blocks (verified in `cbm002.a`/`cbm005.a`'s actual `index.vue`: `<CbmDeskCharts>` precedes the `v-for="block in vm.blocks"` section, not "below every table" as originally stated) on all 6 `cbm/001-006/a` screens. **Correction:** `cbm/001/a` already has 3 working modal charts (`table-chart-modal`, buttons "Biểu đồ Gross Margin"/"Biểu đồ Cash"/"Biểu đồ Rev & NI") — the target pattern below is not new to the codebase, it is an existing precedent to extend to the other 18 charts, not invent | `[Xem biểu đồ]` button per table/section, reusing `table-chart-modal` |
| Container | Full-width inline `<section>` in `cbm-desk-charts.vue` (for the `CbmDeskCharts`-rendered charts only) | Modal dialog (`table-chart-modal`, already proven on `cbm/001/a`) |
| Dataset | `charts.wave10.json` (separate file from the table's `catalog.wave3.json`) | Same dataset the parent table already renders from — no `chartData` field distinct from the table's own row data |
| Chart type | 19 LineChart, 2 BarChart (`07_CHART_REGISTRY.md`) — preserved as-is, this is a presentation-layer fix, not a chart-type redesign | unchanged |

## G. Time-series readiness

Full detail in `EXCEL_TIME_SERIES_CANDIDATE_MATRIX.md`. Headline: every series in this workbook is a
single static snapshot with no accumulating real-world history (per `EXCEL_DATA_FLOW_MAP.md`'s
provenance findings) — **every candidate series from this workbook verdicts `NOT_APPLICABLE` or
`INSUFFICIENT_DATA`, never `ECONOMETRIC_READY`**, consistent with (not contradicting) the live
fleet's own already-established `UNVERIFIED`/`INSUFFICIENT_DATA` pattern in
`TIME_SERIES_CAPABILITY_MATRIX.md`.

## Summary tally

Counting each screen once under its **primary** decision (a screen touched by both EXTEND and the
cross-cutting chart RESTRUCTURE is tallied under EXTEND; RESTRUCTURE is additionally called out where
it applies on top of another primary decision):

| Decision | Count | Screens |
|---|---:|---|
| **REUSE** | 7 | `cbm/000/a` (hub, unchanged), `cfo/010/a`, `cfo/003/a`, `apar/001/a`, `apar/002/a`, `apar/003/a`, `func/001/a` |
| **EXTEND** | 6 | `cbm/001/a`, `cbm/002/a`, `cbm/003/a`, `cbm/004/a`, `cbm/006/a`, `cbm/101/a` |
| **RESTRUCTURE** (secondary tag, chart interaction — applies on top of EXTEND/MERGE above) | 5 | `cbm/002/a`, `cbm/003/a`, `cbm/004/a`, `cbm/005/a`, `cbm/006/a` |
| **SPLIT** | 0 | none — no god-screen found requiring decomposition |
| **MERGE** | 2 | `cbm/005/a` (ratio truth → `func/001/a`), `cfo/011/a` (build-up/dilution truth → `cbm/101/a`) |
| **NEW (screen)** | 0 | none |
| **NEW (formula-registry entry only, not a screen)** | 1 | build-up-method cost-of-capital formula (`EXCEL_FORMULA_FORENSICS.md`) |
| **DEPRECATED** | 0 | none — every CBM screen serves a distinct, real purpose (see `CBM_SCREEN_ARCHITECTURE_AUDIT.md`) |
| **DROPPED (capability)** | 1 | Milestone Schedule (`FIN-M-SCHEDULE_DB`) |

**Total screens touched by this analysis: 15** (7 REUSE + 6 EXTEND + 2 MERGE; the 5 RESTRUCTURE tags
are secondary, layered on 4 of the 6 EXTEND screens plus `cbm/005/a`'s MERGE). **Zero new screens,
zero deprecated screens, one capability dropped, one new Formula Registry entry required.** This
independently reconfirms `11_EXCEL_TO_SCREEN_MAPPING.md`'s "zero NEW" conclusion via a fundamentally
different, decomposed method — and sharpens its duplication findings from 1 (ratios) to 2 (ratios +
the newly-verified build-up/cap-table triplication), which is the substantive correction this pass
contributes.
