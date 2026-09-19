# Excel Data Flow Map

**Status: RESEARCH — NO CODE.** Builds directly on `09_DEPENDENCY_GRAPH.md` (the verified
cross-sheet edge list and mermaid graph) — **does not re-list those edges**. This document adds one
thing `09` does not have: an **Observation Type** tag per flow stage, using the taxonomy already
established in `docs/research/OBSERVATION_TYPE_ARCHITECTURE.md` (OBSERVED / DERIVED / ESTIMATED /
FORECAST / SCENARIO / ASSUMPTION / CONTRACTUAL) — because "data flows from sheet A to sheet B" says
nothing about what *kind* of data is flowing, and the task's rule #4 requires every claim about a
series or a value to carry real provenance, not just a source citation.

## Provenance classification applied to the workbook (not the app's live data)

Important scope note: every value in this workbook is, from the app's perspective, a single static
snapshot (`01_WORKBOOK_INVENTORY.md` — "one static .xlsx file with one set of sample figures"). So
**within the workbook**, "OBSERVED" does not mean "measured from a real company" — it means "a value
this workbook's model treats as a base input rather than deriving." This is the workbook's *internal*
provenance structure, useful for deciding what a live re-implementation would need to treat as a
user-editable input (ASSUMPTION) vs. a computed output (DERIVED) vs. a scenario branch (SCENARIO) —
it is explicitly **not** a claim that any of this is real observed data (see
`EXCEL_TIME_SERIES_CANDIDATE_MATRIX.md` for the readiness verdict that follows from this distinction).

## Root driver layer — where every downstream number ultimately originates

| Root driver | Sheet | Observation Type | Basis |
|---|---|---|---|
| Per-role headcount plan & base salary | `STAFF_CWS` | **ASSUMPTION** | Hand-typed by the model author, no formula behind it (`05_ASSUMPTION_REGISTRY.md` Part B) |
| Salary-adjustment ramp factors | `STAFFPLAN_CWS` | **ASSUMPTION** | 55 hand-typed cells, 0.6-1.0 range |
| Housing-starts market-size forecast | `REV-SALES-FCAST_CWS` | **ASSUMPTION** (functions as an external-market FORECAST the model treats as fixed input) | 650k/700k housing starts, %-smart-home, yearly-target — none derived from a statistical model; typed constants |
| Hardware/software pricing | `COGS-PRICE-MARGIN_CWS` | **ASSUMPTION** | List price + escalation %, typed |
| Trip cost rates | `COSM-TRIPCALC_CWS` | **ASSUMPTION** | Per-diem/lodging/rental typed constants |
| Build-up discount-rate components | `FIN-VALUE_DB` | **ASSUMPTION** | 17 hand-scored risk premia (`08_BUSINESS_LOGIC_MAP.md`) |
| Payroll tax/benefit rates | `STAFFPLAN_CWS` | **ASSUMPTION** | 6 flat-rate constants |
| CAPEX useful life | `CAPEX-DEP_CWS` | **ASSUMPTION** | 60-month policy constant |
| "USE INVESTMENT FORECAST?" switch | `FIN-BALANCE_CWS!D42` | **ASSUMPTION** (a scenario selector, not a value) | Y/N toggle |
| "With no cash investment" financing line | `FIN-CASHFLOW_CWS` | **CONTRACTUAL/DETERMINISTIC** — a deliberately fixed `0`, not a random or estimated value | `08_BUSINESS_LOGIC_MAP.md` |

**None of the above are OBSERVED** in the strict sense the taxonomy requires (a value actually
measured from a real external process) — every root driver is an ASSUMPTION the model's author typed
in to construct an illustrative scenario. This is the workbook's own internal honesty: it is a
*teaching/planning* model, not a fitted-to-history model, and its root layer should never be treated
as OBSERVED even after a hypothetical live re-implementation — a real re-implementation's root layer
would need genuinely new OBSERVED inputs (real headcount, real market data), not this workbook's
sample values promoted to "real."

## Cascade layer — DERIVED, with provenance inherited from the root

Per `09_DEPENDENCY_GRAPH.md`'s edge list, every downstream sheet computes **DERIVED** values — deter-
ministic formulas over the ASSUMPTION-typed root layer. The provenance rule that matters here (and
that the app's own `DSO_DATA_MODEL_DECISION.md` already established as house doctrine): **a DERIVED
value computed from an ASSUMPTION input is still, honestly, an ASSUMPTION-quality output — it does
not become more real by being formula-computed.** Concretely:

```
STAFF_CWS (ASSUMPTION) --DERIVE--> STAFFPLAN_CWS, OPEX, COSM-TRIPPLAN, COSM-BONUS (all DERIVED,
    provenance = ASSUMPTION-derived) --DERIVE--> FIN-P&L_CWS (DERIVED, same provenance chain)

REV-SALES-FCAST_CWS (ASSUMPTION) --DERIVE--> REV-REVCALC_CWS --DERIVE--> REV-AR_CWS,
    COGS-INVENTORY_CWS, REV-REC-MAINT_CWS (all DERIVED) --DERIVE--> FIN-P&L_CWS,
    FIN-CASHFLOW_CWS, FIN-BALANCE_CWS (DERIVED)

FIN-P&L_CWS + FIN-CASHFLOW_CWS + FIN-BALANCE_CWS (DERIVED)
    --DERIVE--> FIN-STMT-ANALYSIS_DB's 6 ratios (DERIVED, one more remove)
    --DERIVE--> FIN-VALUE_CWS's NPV (DERIVED, discounted at the ASSUMPTION-typed FIN-VALUE_DB rate)
    --DERIVE--> FIN-VALUE_CWS's dilution/exit math (DERIVED)
    -.writes back.-> FIN-CASHFLOW_CWS (the one deliberate loop, per 09_DEPENDENCY_GRAPH.md)
```

Every `*_CHARTDAT` staging sheet and its chartsheet is **DERIVED** (pure reshape, no new computation)
— confirmed by `07_CHART_REGISTRY.md`/`03_FORMULA_REGISTRY.md`'s `FIN_CHARTDAT` section.

## The one SCENARIO branch in the workbook

`FIN-CASHFLOW_CWS`/`FIN-BALANCE_CWS`'s parallel with/without-investment tracks are the workbook's
only genuine **SCENARIO** pair (two alternative FORECASTs under different financing assumptions, per
the taxonomy's definition) — not a single best-estimate FORECAST. This matters for any future live
re-implementation: per `OBSERVATION_TYPE_ARCHITECTURE.md`'s explicit rule, **a SCENARIO/FORECAST
value must never be fed back into a model as if it were a fitting input** — the workbook itself
respects this internally (the no-investment branch is used only to *size* the round, never presented
as historical fact), a discipline any live extension of `cbm/001/a` must preserve.

## Comparison to the app's own data-flow reality (cross-reference, not re-derivation)

The workbook's data-flow structure (root ASSUMPTION → cascading DERIVED → terminal ANALYSIS) is
structurally identical in *shape* to the pattern `REAL_DATA_READINESS_REASSESSMENT.md` already found
across the live app's own screens (a mock ASSUMPTION-quality seed array flowing into a real formula-
evaluate call, producing a DERIVED result that is still ASSUMPTION-quality at the source) — this is
not a coincidence worth treating as new, but it is worth stating plainly: **importing this workbook's
data flow as-is would import exactly the same "real computation, fabricated input" pattern the app's
own prior audits already flagged as a systemic risk (`FRONTEND_DATA_SOURCE_AUDIT.md`'s MIXED-screen
finding).** Any live re-implementation of this workbook's cascade (e.g. completing `cbm/001/a`'s
Wave 13) should carry explicit ASSUMPTION-tier labeling forward into the UI, not silently present
DERIVED outputs of ASSUMPTION inputs as if they were OBSERVED-quality figures — this is the same
provenance-labeling gap (`PATH-F`/`PATH-G` in `BACKEND_FRONTEND_CONNECTION_MAP.md`) already named as
the single most actionable finding across the live-screen audits, now confirmed to apply identically
to the Excel-sourced data path.

## Cross-sheet flow provenance table (summary)

| Flow stage | Observation Type | Never valid as... |
|---|---|---|
| Root driver sheets (STAFF/REV-FCAST/PRICE-MARGIN/TRIPCALC/VALUE_DB) | ASSUMPTION | ...a model-fitting input, per taxonomy rule |
| Module cascade (OPEX/COSM/DEV/CAPEX/COGS-INV/REV-AR/REC-MAINT) | DERIVED (from ASSUMPTION) | ...OBSERVED, regardless of formula complexity |
| FIN consolidation (P&L/CF/BS) | DERIVED | ...OBSERVED |
| No-investment vs. funded CF/BS branch | SCENARIO | ...a single FORECAST, or a fitting input |
| Ratio dashboard, NPV, dilution | DERIVED (2 removes from root) | ...OBSERVED, and especially not ESTIMATED (no statistical fitting occurs anywhere) |
| `*_CHARTDAT` / chartsheets | DERIVED (reshape only) | ...an independent data source — always trace back to its `*_DB`/CWS parent |
