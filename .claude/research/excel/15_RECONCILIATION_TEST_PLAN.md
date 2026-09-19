# 15 — Reconciliation Test Plan

Purpose: define how to verify that any live recomputation (in `cbm/001/a`'s DAG engine, or any
future extension of it) still agrees with the Excel workbook's own cached values — the workbook's
`data_only=True` calculated results are the golden reference, since they represent what Excel
itself computed with its real calculation engine. This is a plan, not an executed test suite —
no code was run or written against the app as part of this audit.

## Existing mechanism already in the app

`cbm/001/a`'s `cbm-pilot-engine.ts` already exposes a `parityReport()` method
(`readonly parityLog = shallowRef(this.engine.parityReport())` in `cbm001.a.vm.ts`) — the app
already has a self-check pattern comparing its own live recompute against the frozen Excel-cached
values it was seeded from. Any reconciliation test plan should **extend this existing mechanism**
rather than invent a parallel one.

## Golden test cases (cached values verified live from the workbook in this audit)

These are real cached values read via `openpyxl(data_only=True)` during this audit — they can be
used directly as golden/expected values for any future automated reconciliation test, without
needing to re-open Excel:

| # | Metric | Sheet!Cell | Formula | Golden value |
|---|---|---|---|---|
| RT-01 | Current Ratio (period 1) | FIN-STMT-ANALYSIS_DB!D5 | `=D153/D168` | 7.020791347198482 |
| RT-02 | Quick Ratio (period 1) | FIN-STMT-ANALYSIS_DB!D6 | `=(D150+D151)/D168` | 5.772928099335235 |
| RT-03 | AR Turnover (period 1) | FIN-STMT-ANALYSIS_DB!D9 | `=(D20+D28+D33)/D151` | 2.039864291772689 |
| RT-04 | Inventory Turnover (period 2, steady-state) | FIN-STMT-ANALYSIS_DB!E10 | `=E21/((D152+E152)/2)` | 3.471723183391003 |
| RT-05 | Profit Margin (period 1) | FIN-STMT-ANALYSIS_DB!D14 | `=D113/(D20+D28+D33)` | −17.397719678139676 |
| RT-06 | ROE (period 2, steady-state) | FIN-STMT-ANALYSIS_DB!E15 | `=E113/((D180+E180)/2)` | 0.5140113168264433 |
| RT-07 | P&L Net Income (month 1) | FIN-P&L_CWS!D207 | 61-term formula chain | −57,757.208333333336 |
| RT-08 | P&L Net Income (5-yr total) | FIN-P&L_CWS!BM207 | `=SUM(D207:BL207)` | 45,973,359.65499488 |
| RT-09 | Cash Flow: Net Cash from Operations (month 1) | FIN-CASHFLOW_CWS!C45 | `=C35+C43` | −57,573.875 |
| RT-10 | Cash Flow: Ending Cash (month 1) | FIN-CASHFLOW_CWS!C58 | `=C55` | 802,332.4999999999 |
| RT-11 | Balance Sheet: Total Assets (month 1) | FIN-BALANCE_CWS!D60 | `=D58+D53` | 813,149.1666666665 |
| RT-12 | Balance Sheet: Total Liab & Equity (month 1) | FIN-BALANCE_CWS!D82 | `=D80+D74` | 813,149.1666666665 |
| RT-13 | **Balance identity** | D60 vs D82 | should be equal | 813,149.17 = 813,149.17 ✓ (verified equal in the cached data — see note below) |
| RT-14 | Build-up discount rate, Round 1 | FIN-VALUE_DB!C41 | `=SUM(C12:C40)` | 0.7550000000000001 (75.5%) |
| RT-15 | Build-up discount rate, Round 2 | FIN-VALUE_DB!D41 | `=SUM(D12:D40)` | 0.4800000000000001 (48.0%) |
| RT-16 | Round 1 NPV | FIN-VALUE_CWS!D34 | `=NPV(+C34/12,I6:BK6)` | 2,672,187.471353193 |
| RT-17 | Round 1 implied ownership % | FIN-VALUE_CWS!F34 | `=E34/D34` | 0.41045132989038124 (41.0%) |
| RT-18 | Total FTE headcount (month 1) | FIN_CHARTDAT!C6 | `=STAFF_CWS!H561` | 14 |
| RT-19 | Company Value at founding | FIN-VALUE_CWS!E44 | `=D43+D42` | 870,906.3749999999 |
| RT-20 | Total Invested (all rounds) | FIN-VALUE_CWS!C75 | `=SUM(C70:C73)` | 2,580,679.0278833336 |

**RT-13 note:** Total Assets and Total Liabilities+Equity were confirmed equal in this specific
cached snapshot, but — as documented in `03_FORMULA_REGISTRY.md` (EX-BS-14) and flagged as gap #11
— there is **no formula in the source workbook that actively enforces or checks this equality**; it
holds only because both sides trace back to the same underlying cash-flow/roll-forward cells by
construction. A reconciliation test suite should therefore (a) verify the identity holds for every
period, not just the sampled one, and (b) treat any future live-recompute extension (Wave 13) as
needing its *own* explicit balance-check assertion, since the source workbook provides no such
safety net to inherit.

## Recommended test plan structure (for whoever implements it)

1. **Layer 1 — Excel-cache golden set.** Freeze the 20 values above (and ideally a larger sample
   covering all 60 monthly periods, not just the 1-2 sampled here) as a fixture file, sourced once
   via `openpyxl(data_only=True)` against the checked-in `.xlsx`. This fixture never needs Excel to
   be present again once generated.
2. **Layer 2 — CBM live-engine parity.** For every metric `cbm-pilot-engine.ts` currently computes
   live (the 18-driver subset), assert its output equals the Layer 1 golden value for the same
   period, extending the existing `parityReport()` mechanism to a proper pass/fail assertion (today
   it appears to be a diagnostic read-out, not a gating test — verify and formalize).
3. **Layer 3 — Formula Registry cross-check.** For the 6 ratios that exist both in `FIN-STMT-
   ANALYSIS_DB` and in the Formula Registry (#11,12,14,16,18,22,25 — `10_KPI_REGISTRY.md`), assert
   that calling `ctx/func/formula/evaluate` with the same statement inputs the Excel sheet used
   returns the same golden value. This is the concrete test that would validate the P0 recommendation
   in `14_IMPLEMENTATION_PRIORITY.md` (routing CBM005 through the evaluate API) before switching it
   over.
4. **Layer 4 — Wave 13 regression guard.** Once the remaining STAFF departments and multi-year CF/BS
   are made live (P1 item), extend Layer 1's fixture to cover all 5 years x 4 departments and re-run
   Layers 2-3 against the expanded set, to catch any drift introduced by the extension.
5. **Layer 5 — Chart data reconciliation.** For each of the 21 chart series catalogued in
   `07_CHART_REGISTRY.md`, verify the corresponding series in `charts.wave10.json` reproduces the
   same numeric series the source `*_CHARTDAT` sheet's cached values show — addresses gap #13
   (currently unverified).

## What this audit did NOT do (explicitly out of scope)

- Did not run any test against the live application.
- Did not execute `cbm-pilot-engine.ts` or inspect its live runtime output — only its source code
  and the JSON bundles it reads.
- Did not call the `ctx/func/formula/evaluate` API.
- All golden values above come from `openpyxl(data_only=True)` cached-value reads of the source
  `.xlsx`, cross-referenced against the same cells' live formula text (`data_only=False`) — both
  reads are reproducible by re-running the extraction scripts already left in the scratchpad
  directory for this task.
