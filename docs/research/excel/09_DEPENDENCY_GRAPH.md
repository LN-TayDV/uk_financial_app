# 09 — Dependency Graph

Every edge below is a real cross-sheet formula reference found in the extraction (not inferred).
Direction: `A -> B` means "B's formula reads a cell from A" (A feeds B).

## Full workbook dependency graph

```mermaid
flowchart LR
    subgraph Root_Drivers["Root driver sheets (no upstream deps)"]
        STAFFsrc["STAFF_CWS\n(headcount+pay assumptions)"]
        RSFC["REV-SALES-FCAST_CWS\n(housing-starts driver)"]
        CPM["COGS-PRICE-MARGIN_CWS\n(pricing assumptions)"]
        TRIPCALC["COSM-TRIPCALC_CWS\n(per-trip cost assumptions)"]
        FVDB["FIN-VALUE_DB\n(build-up discount rate)"]
    end

    STAFFsrc --> STAFFPLAN["STAFFPLAN_CWS"]
    STAFFsrc --> OPEXCWS["OPEX _CWS (phone/comp/workspace)"]
    STAFFsrc --> TRIPPLAN["COSM-TRIPPLAN_CWS"]
    STAFFsrc --> COSMBONUS["COSM-BONUS_CWS"]
    STAFFsrc --> COGSDB["COGS_DB"]
    STAFFsrc --> DEVDB["DEV_DB"]
    STAFFsrc --> COSMDB["COSM_DB"]

    RSFC --> REVCALC["REV-REVCALC_CWS"]
    CPM --> REVCALC
    CPM --> COGSINV["COGS-INVENTORY_CWS"]
    CPM --> RECMAINT["REV-REC-MAINT_CWS"]

    REVCALC --> AR["REV-AR_CWS"]
    REVCALC --> COGSINV
    REVCALC --> RECMAINT
    REVCALC --> COSMBONUS
    REVCALC --> COSMDAT["COSM_CHARTDAT"]

    TRIPCALC --> TRIPPLAN
    TRIPPLAN --> DEVCWS["DEV_CWS"]
    TRIPPLAN --> COSMCWS["COSM_CWS"]

    OPEXCWS --> CAPEXCWS["CAPEX _CWS"]
    OPEXCWS --> OPEXM["OPEX-M_CWS"]
    COSMCWS --> CAPEXCWS
    DEVCWS --> CAPEXCWS

    CAPEXCWS --> CAPEXFA["CAPEX-FA_CWS"]
    CAPEXCWS --> CAPEXDEP["CAPEX-DEP_CWS"]
    CAPEXDEP --> CAPEXFA
    CAPEXDEP --> OPEXM

    DEVCWS --> PL["FIN-P&L_CWS"]
    COSMCWS --> PL
    OPEXM --> PL
    STAFFsrc --> PL
    REVCALC --> PL

    PL --> CF["FIN-CASHFLOW_CWS"]
    AR --> CF
    COGSINV --> CF
    CAPEXCWS --> CF

    CF --> FVCWS["FIN-VALUE_CWS"]
    FVDB --> FVCWS
    FVCWS -. "writes back financing $" .-> CF

    CF --> BS["FIN-BALANCE_CWS"]
    AR --> BS
    COGSINV --> BS
    CAPEXFA --> BS

    PL --> FSA["FIN-STMT-ANALYSIS_DB"]
    CF --> FSA
    BS --> FSA

    STAFFsrc --> FINCD["FIN_CHARTDAT"]
    REVCALC --> FINCD
    DEVCWS --> FINCD
    PL --> FINCD
    CF --> FINCD

    FINCD --> C1["FIN_CHART-Cash Curve Monthly"]
    FINCD --> C2["FIN_CHART-NO-INVEST"]
    FINCD --> C3["FIN_CHART-YES-INVEST"]
```

## Edge list (verified formula-level references, full-depth sheets)

| From | To | Evidence cell (in "To") |
|---|---|---|
| STAFF_CWS | FIN-P&L_CWS | `D46 =STAFF_CWS!G212` (and 8 sibling department/comp lines) |
| DEV_CWS | FIN-P&L_CWS | `D37 =DEV_CWS!D15` (and 6 sibling tech-ops lines) |
| COSM_CWS | FIN-P&L_CWS | `D29 =COSM_CWS!C19` (and 3 sibling S&M lines) |
| OPEX-M_CWS | FIN-P&L_CWS | `D68 ='OPEX-M_CWS'!E6` (and 15 sibling opex lines) |
| REV-REVCALC_CWS | FIN-P&L_CWS | `D111 ='REV-REVCALC_CWS'!D6`, `D114 =...!D10` |
| FIN-P&L_CWS | FIN-CASHFLOW_CWS | `C35 ='FIN-P&L_CWS'!D207`, `C38 =...!D203` |
| REV-AR_CWS | FIN-CASHFLOW_CWS | `C39 ='REV-AR_CWS'!C20*-1` |
| COGS-INVENTORY_CWS | FIN-CASHFLOW_CWS | `C40 ='COGS-INVENTORY_CWS'!C43*-1`, `C41 =...!C70` |
| CAPEX _CWS | FIN-CASHFLOW_CWS | `C48 ='CAPEX _CWS '!E40*-1` |
| FIN-VALUE_CWS | FIN-CASHFLOW_CWS | `C53 ='FIN-VALUE_CWS'!C13` (financing round writes back into CF) |
| FIN-CASHFLOW_CWS | FIN-BALANCE_CWS | `D50 =IF($D42="Y",'FIN-CASHFLOW_CWS'!C58,...!C70)`, `D77 =IF(...)` |
| REV-AR_CWS | FIN-BALANCE_CWS | `D51 ='REV-AR_CWS'!C19` |
| COGS-INVENTORY_CWS | FIN-BALANCE_CWS | `D52 =...!C48`, `D66 =...!C69` |
| CAPEX-FA_CWS | FIN-BALANCE_CWS | `D56 ='CAPEX-FA_CWS '!C19`, `D57 =...!C22` |
| FIN-P&L_CWS | FIN-STMT-ANALYSIS_DB | `C20 ='FIN-P&L_CWS'!D10` (and ~90 sibling lines) |
| FIN-CASHFLOW_CWS | FIN-STMT-ANALYSIS_DB | `C120 ='FIN-CASHFLOW_CWS'!C5` (and ~15 sibling lines) |
| FIN-BALANCE_CWS | FIN-STMT-ANALYSIS_DB | `C150 ='FIN-BALANCE_CWS'!D7` (and ~15 sibling lines) |
| FIN-CASHFLOW_CWS | FIN-VALUE_CWS | `C4 ='FIN-CASHFLOW_CWS'!C65`, `C6 =...!C67` |
| FIN-VALUE_DB | FIN-VALUE_CWS | `C34 ='FIN-VALUE_DB'!C41`, `C35 =...!D41`, `C36 =...!E41` |
| CAPEX _CWS | CAPEX-FA_CWS | `C18 ='CAPEX _CWS '!E40` |
| CAPEX-DEP_CWS | CAPEX-FA_CWS | `C21 =-'CAPEX-DEP_CWS '!E69` |
| CAPEX _CWS | CAPEX-DEP_CWS | `D7 ='CAPEX _CWS '!$E$40` |
| CAPEX-DEP_CWS | OPEX-M_CWS | `E38 ='CAPEX-DEP_CWS '!E69` |
| OPEX _CWS | OPEX-M_CWS | `E6 ='OPEX _CWS '!C43` |
| STAFF_CWS | OPEX _CWS | `D5 =STAFF_CWS!H29` |
| DEV_CWS | CAPEX _CWS | `E19 =DEV_CWS!D80` |
| OPEX _CWS | CAPEX _CWS | `E7 ='OPEX _CWS '!C47` |
| COSM_CWS | CAPEX _CWS | `E12 =COSM_CWS!C46` |
| STAFF_CWS | COSM-TRIPPLAN_CWS | `E5 =STAFF_CWS!H10` |
| COSM-TRIPCALC_CWS | COSM-TRIPPLAN_CWS | `E36 ='COSM-TRIPCALC_CWS'!$D$9*...!E26` |
| COSM-TRIPPLAN_CWS | COSM_CWS | `C40 ='COSM-TRIPPLAN_CWS'!D124` |
| COSM-TRIPPLAN_CWS | DEV_CWS | `D73 ='COSM-TRIPPLAN_CWS'!D199` |
| STAFF_CWS | COSM-BONUS_CWS | `F56 =STAFF_CWS!H10` |
| REV-REVCALC_CWS | COSM-BONUS_CWS | `E49 ='REV-REVCALC_CWS'!D42` |
| REV-REVCALC_CWS | REV-AR_CWS | `C14 ='REV-REVCALC_CWS'!D41` |
| COGS-PRICE-MARGIN_CWS | REV-REVCALC_CWS | `E7 ='COGS-PRICE-MARGIN_CWS'!$C5*E6` |
| REV-REC-MAINT_CWS | REV-REVCALC_CWS | `E35 ='REV-REC-MAINT_CWS'!F69` |
| REV-REVCALC_CWS | COGS-INVENTORY_CWS | `C25 ='REV-REVCALC_CWS'!D6` |
| COGS-PRICE-MARGIN_CWS | COGS-INVENTORY_CWS | `C27 ='COGS-PRICE-MARGIN_CWS'!$F5` |
| COGS-PRICE-MARGIN_CWS | REV-REC-MAINT_CWS | `F68 ='COGS-PRICE-MARGIN_CWS'!$E13` |
| STAFF_CWS | DEV_DB | `C149 =STAFF_CWS!G87` |
| STAFF_CWS | COGS_DB | `C92 =STAFF_CWS!G58` |

## Structural cycles

The model has exactly **one closed loop**, and it is deliberate, not a circular-reference error:

```
FIN-CASHFLOW_CWS --(monthly cash-flow stream)--> FIN-VALUE_CWS
FIN-VALUE_CWS --(NPV -> round size -> Stockholders Contribution)--> FIN-CASHFLOW_CWS
```

`FIN-VALUE_CWS!C13` (`=C28*-1`, the financing round size) is computed from `FIN-CASHFLOW_CWS`'s
**no-investment scenario** (`C4`/`C6`/`C8`/`C9`, sourced from `FIN-CASHFLOW_CWS!C65/C67/C69/C70`),
while `FIN-CASHFLOW_CWS!C53` (Stockholders Contribution in the funded scenario) reads back
`FIN-VALUE_CWS!C13`. Because the "size the round" calculation reads only the *no-investment* branch
and the "apply the round" calculation writes only into the *funded* branch, this is not a true
Excel circular reference (no cell depends on its own eventual recomputed value) — it is two parallel
scenario tracks in the same workbook, one used to size the raise, the other to show its effect.

## Module-level summary (who feeds the FIN core)

| Module | Feeds FIN via | Root driver(s) |
|---|---|---|
| STAFF | headcount & pay -> P&L (comp lines), OPEX (per-head cost), COSM-TRIPPLAN (trip headcount) | hardcoded per-role salaries, `STAFFPLAN_CWS` ramp factors |
| REV | unit sales/revenue -> P&L, AR -> Cash Flow & Balance Sheet | `REV-SALES-FCAST_CWS` housing-starts assumption |
| COGS | inventory/AP -> Cash Flow & Balance Sheet, margin -> P&L via REV-REVCALC | `COGS-PRICE-MARGIN_CWS` pricing assumptions |
| COSM | sales & marketing cost -> P&L, capital items -> CAPEX | STAFF headcount, COSM-TRIPCALC assumptions |
| DEV | tech-ops cost -> P&L, capital items -> CAPEX | STAFF headcount (development labor), hardcoded per-line costs |
| OPEX | rent/admin/legal/tax/depreciation -> P&L | STAFF headcount (facilities sizing), CAPEX-DEP (depreciation) |
| CAPEX | fixed assets & depreciation -> Cash Flow (investing) & Balance Sheet | DEV/OPEX/COSM department capital requests |
| FIN | consolidates all of the above into P&L -> Cash Flow -> Balance Sheet -> Ratios -> Valuation | (root: none — this is the roll-up layer) |
