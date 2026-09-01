# 12 — Gap Analysis

Gaps found while reverse-engineering the workbook and mapping it onto the 72-screen app, grouped by
category. Each gap states what's missing, where, and the evidence.

## DATA gaps

1. **162 of 180 extracted assumption cells are frozen, not live.** `cbm/101/a/assumptions.bundle.json`
   `counts.trueLiveDrivers = 18` out of `counts.total = 180`. Every STAFFPLAN ramp factor, every
   DEV/COSM per-line cost, every trip-cost assumption, and the entire build-up discount-rate table
   is display-only Excel-cached data today, not user-editable model input.
2. **No backend domain package for CBM.** `docs/research/BACKEND_CAPABILITY_INVENTORY.md`: *"func.dom.cbm
   does not exist — CBM has no domain package at all, only a WS (router) file with a mix of
   static-bundle-serving and one hardcoded list."* All CBM data lives in checked-in JSON bundles
   (`pilot.bundle.json`, `assumptions.bundle.json`, `catalog.wave3.json`, `charts.wave10.json`), not
   in a database or backend service.
3. **Single-snapshot provenance.** The workbook is one static `.xlsx` file with one set of sample
   figures (a hypothetical smart-home hardware startup); there is no mechanism in the app to load a
   *different* company's Excel model through the same pipeline, or to detect when the source
   workbook changes.

## FORMULA gaps

4. **Build-up-method discount rate has no Formula Registry entry.** Verified against
   `inventory.md`'s `COST_OF_CAPITAL` category (8 formulas, #83-90): it covers CAPM cost of equity
   (#87) and WACC (#88) only. The registry has no "risk-free + size premium + Σ(named risk factors)"
   summation formula. `cfo/011/a` references "build-up cost-of-capital" in its capability list per
   the screen audit but the audit marks the screen "presentational" — i.e. UI language exists, a
   computable formula does not.
5. **Venture ownership-dilution / share-issuance algebra has no registry entry.** Formulas like
   `Shares Issued = ExistingShares/(1-TargetOwnership%) - ExistingShares` (round-trip dilution
   solve) are not among the 519 catalogued formulas (closest categories — `PORTFOLIO_MANAGEMENT`,
   `CAPITAL_STRUCTURE_ANALYSIS` — cover portfolio weights and debt/equity mix, not cap-table share
   dilution).
6. **Implied-ownership-%, exit-return-multiple** are trivial ratios (Investment/NPV,
   ExitValue/Investment) with no dedicated catalog entry — low-severity, since they are one-line
   computations any screen could inline (as CFO011_A's audit entry "ROI(x)" already implies it does).

## ALGORITHM gaps

7. **The workbook itself has no tax computation** — confirmed no income-tax-provision line or tax
   rate assumption anywhere (see `05_ASSUMPTION_REGISTRY.md`). This is a gap in the *source
   workbook*, not the app; nothing to import.
8. **The workbook has no EBITDA/EBIT sub-total** — P&L goes straight from Gross Margin to Net
   Income via one "Total Expense" bucket. Any future live-recompute of `cbm/001/a`'s P&L cannot
   surface EBITDA without restructuring the expense rollup, since the source data doesn't separate
   operating expense from non-operating items.
9. **No Cash Conversion Cycle roll-up** in the workbook (DSO/DIO/DPO exist as separate ratios, never
   summed) — again a source-workbook gap; the app's own APAR001-003 already computes CCC natively
   from BCTC data, so this is immaterial to the app.

## MODEL gaps

10. **`cbm/001/a`'s live DAG engine is explicitly incomplete per its own build log.**
    `catalog.wave3.json.wavePlan` marks Wave 13 ("other STAFF depts FTE + COSM-BONUS; multi-year
    CF/BS") as `(planned)`, the only wave not marked `(done)`. Only STAFF Exec department and a
    single year of CF/BS are live; the other 3 STAFF departments (Biz Ops, Sales & Mkt, Tech Ops)
    and years 2-5 of Cash Flow/Balance Sheet remain frozen Excel-cached values.
11. **No balance-check formula exists in the source workbook's `FIN-BALANCE_CWS`** (Total Assets vs.
    Total Liabilities+Equity is only implicitly equal by shared-source construction, never
    explicitly verified with an `IF()` formula) — if `cbm/001/a`'s live engine is extended further,
    it should add an explicit balance-check the source workbook itself lacks, rather than propagate
    the same silent-trust pattern.
12. **The workbook's valuation model (build-up rate + NPV + dilution) is materially thinner than the
    app's own capital-budgeting/M&A tooling** (`cfo/003/a` has Monte Carlo VaR/CVaR, break-even, and
    real-option valuation on top of DCF; `cfo/006/a` has full M&A synergy/accretion-dilution
    analysis) — there is no algorithmic gap to close by importing the workbook's simpler model; if
    anything the opportunity is the reverse (offer the app's richer DCF toolkit *to* CBM's valuation
    desk, an UPGRADE/LINK, not a data-import).

## CHART gaps

13. **Chart extraction (`charts.wave10.json`) exists and is marked done, but this audit did not
    independently verify pixel-level fidelity of the 21 rendered charts against the Excel chart
    definitions catalogued in `07_CHART_REGISTRY.md`** — that would require opening the running app
    and is out of scope for a read-only documentation pass. Flagging as **unverified**, not a
    confirmed gap.
14. **Two chartsheets have a source-file typo** (`DEV_CHART-Operating Expensee`, `Chapter 9 Chart`
    entries in `Table of Contents`) — cosmetic, propagates only if the app ever surfaces the raw
    Excel chart title text verbatim; low severity.

## UI gaps

15. **No UI gap of consequence found** — this task is documentation-only and the app's CBM screens
    were not modified or newly inspected pixel-by-pixel; any UI-completeness gap in the 6 CBM desk
    screens is out of scope to assess here beyond what the wave-plan log already discloses (#10).

## CONNECTION gaps

16. **CBM's build-up discount-rate cells (`cbm/101/a`, `valuation` group, 25 cells) are not linked
    to `cfo/011/a`'s existing "build-up cost-of-capital" UI.** Two screens in the app independently
    reference the same financial concept (build-up method) without a data connection between them —
    confirmed by the screen audit's own note that CFO011_A is "presentational" (no live build-up
    calculation) while CBM101_A already holds a fully-extracted, real build-up table from this
    workbook. This is the single clearest LINK opportunity found in this audit.
17. **CBM has no connection to the Formula Registry (`func/001/a`) API.** Even though 6 of the
    workbook's ratios are already canonical formulas (#11,12,14,16,18,22,25,30), `cbm/005/a`
    displays its own frozen copies rather than calling the same `ctx/func/formula/evaluate` endpoint
    `HOME001_A` already calls in production. Not a defect (the numbers agree, since both trace to
    the same textbook ratios) but a duplication-of-truth risk if the two are ever edited
    independently.

## PROVENANCE gaps

18. **No per-cell provenance trail from a CBM screen back to its source Excel cell.** The bundles
    (`catalog.wave3.json`, `pilot.bundle.json`) carry `sheet` and `row` metadata but this audit did
    not find (nor was asked to add) a UI affordance showing "this number came from `STAFF_CWS!G212`"
    — for a documentation/audit tool this may be desirable later but is out of this task's scope to
    build.
19. **`assumptions.bundle.json`'s 180 entries mostly lack a human-readable `label`** (most entries
    print `label: None` in this audit's own dump, e.g. `INP-0083`, `INP-0106` — only the 18 named
    `inp_*`-style live drivers have descriptive ids). If more of the 162 frozen cells are ever
    promoted to live, they will need real labels sourced from the workbook's own row-B text (readily
    available — every one of these cells sits next to a labeled row, as shown throughout
    `03_FORMULA_REGISTRY.md`/`05_ASSUMPTION_REGISTRY.md`).

## NEW-SCREEN gaps

20. **None.** As established in `11_EXCEL_TO_SCREEN_MAPPING.md`, every real financial capability in
    the workbook already has an owning screen. No new screen is justified by this audit.

## Gap severity summary

| Category | Count | Highest-severity item |
|---|---|---|
| DATA | 3 | 162/180 assumption cells frozen (#1) |
| FORMULA | 3 | Build-up discount rate has no registry entry (#4) |
| ALGORITHM | 3 | (all: source-workbook limitations, not app gaps) |
| MODEL | 3 | Wave 13 (multi-dept STAFF, multi-year CF/BS) explicitly marked planned, not done (#10) |
| CHART | 2 | Unverified pixel fidelity (#13) — flagged unverified, not confirmed |
| UI | 1 | None of consequence |
| CONNECTION | 2 | CBM101 build-up table not linked to CFO011_A (#16) |
| PROVENANCE | 2 | No per-cell source-cell traceability in UI (#18) |
| NEW-SCREEN | 0 | — |
