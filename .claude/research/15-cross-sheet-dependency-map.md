# 15 — Cross-Sheet Dependency Map (Evidence Layer, 2026-08-03)

`04-dependency-tree.md` already gives the **domain-level** interpretation (Aggregate-Root-to-Aggregate-Root flow, narrative, hand-curated). This document is the **exhaustive Evidence Layer** underneath it, required by the audit's two-layer model (§3): every sheet-to-sheet edge, machine-extracted from the raw formula text of all 75,151 in-scope formula cells (not sampled), so `04`'s narrative can be checked against ground truth rather than trusted on its own.

## Method

Regex-scanned every formula cell for `'Sheet Name'!` / `SheetName!` tokens that resolve to an actual sheet in the workbook and differ from the formula's own sheet (i.e. true cross-sheet references, self-references excluded). Aggregated into `(source sheet, target sheet) → edge weight` where weight = number of literal formula cells in the source sheet that reference the target sheet at least once.

## Result: 80 edges, 44,875 cross-sheet formula-cell references, exhaustive

| Source | → Target | Weight | Example |
|---|---|---:|---|
| DEV_DB | STAFF_CWS | 8,793 | `C149: =STAFF_CWS!G87` |
| COSM-TRIPPLAN_CWS | STAFF_CWS | 6,300 | `E5: =STAFF_CWS!H10` |
| DEV_DB | DEV_CWS | 3,892 | `C48: =DEV_CWS!D6` |
| STAFF_CWS | STAFFPLAN_CWS | 3,563 | `G166: =STAFFPLAN_CWS!B30` |
| COSM_DB | STAFF_CWS | 2,198 | `C92: =STAFF_CWS!G58` |
| COSM_DB | COSM_CWS | 1,830 | `C45: =COSM_CWS!C6` |
| FIN-P&L_CWS | OPEX-M_CWS | 1,342 | `D172: ='OPEX-M_CWS'!E6` |
| COSM-TRIPPLAN_CWS | COSM-TRIPCALC_CWS | 1,200 | `E36: ='COSM-TRIPCALC_CWS'!$D$9*...` |
| COSM_CHARTDAT | COSM_DB | 793 | `C16: =COSM_DB!C110` |
| STAFF_CWS | COSM-BONUS_CWS | 728 | `G168: ='COSM-BONUS_CWS'!E71` |
| COSM-BONUS_CWS | STAFF_CWS | 720 | `F56: =STAFF_CWS!H10` |
| OPEX _CWS | STAFF_CWS | 720 | `D5: =STAFF_CWS!H29` |
| FIN-P&L_CWS | STAFF_CWS | 689 | `D3: =STAFF_CWS!G559` |
| CAPEX _CWS | DEV_CWS | 671 | `E19: =DEV_CWS!D80` |
| COGS_DB | COGS-PRICE-MARGIN_CWS | 600 | `E44: ='COGS-PRICE-MARGIN_CWS'!$C5*E43` |
| REV-REVCALC_CWS | COGS-PRICE-MARGIN_CWS | 600 | `E7: ='COGS-PRICE-MARGIN_CWS'!$C5*E6` |
| REV-COGS_CHARTDAT | COGS_DB | 575 | `C28: =COGS_DB!E13` |
| FIN-P&L_CWS | REV-REVCALC_CWS | 499 | `D111: ='REV-REVCALC_CWS'!D6` |
| OPEX-CAPEX_CHARTDAT | OPEX-M_CWS | 489 | `B8: ='OPEX-M_CWS'!A6` |
| REV-COGS_CHARTDAT | COGS-INVENTORY_CWS | 427 | `C49: ='COGS-INVENTORY_CWS'!C31` |
| FIN_CHARTDAT | STAFF_CWS | 420 | `C6: =STAFF_CWS!H561` |
| DEV_CHARTDAT | DEV_DB | 420 | `C7: =DEV_DB!D57` |
| STAFF_CHARTDAT | STAFF_CWS | 420 | `C8: =STAFF_CWS!H561` |
| FIN-STMT-ANALYSIS_DB | FIN-P&L_CWS | 384 | `C20: ='FIN-P&L_CWS'!D10` |
| STAFFPLAN_CWS | STAFF_CWS | 372 | `B28: =+STAFF_CWS!G10` |
| FIN-P&L_CWS | DEV_CWS | 366 | `D141: =DEV_CWS!D15` |
| FIN_CHARTDAT | DEV_CWS | 365 | `C30: =DEV_CWS!E75` |
| REV-COGS_CHARTDAT | REV-REVCALC_CWS | 300 | `C7: ='REV-REVCALC_CWS'!E10` |
| FIN-VALUE_CWS | FIN-CASHFLOW_CWS | 245 | `C4: ='FIN-CASHFLOW_CWS'!C65` |
| FIN-P&L_CWS | COSM_CWS | 244 | `D133: =COSM_CWS!C19` |
| COSM_CHARTDAT | FIN-P&L_CWS | 240 | `D7: ='FIN-P&L_CWS'!E129` |
| COSM_CHARTDAT | REV-REVCALC_CWS | 240 | `D15: ='REV-REVCALC_CWS'!E6` |
| REV-COGS_CHARTDAT | FIN-P&L_CWS | 240 | `C20: ='FIN-P&L_CWS'!E129` |
| FIN-BALANCE_CWS | FIN-CASHFLOW_CWS | 183 | `D50: =IF($D42="Y",'FIN-CASHFLOW_CWS'!C58,...)` |
| FIN_CHARTDAT | FIN-CASHFLOW_CWS | 183 | `C44: =+'FIN-CASHFLOW_CWS'!C67` |
| STAFF_DB | STAFF_CWS | 180 | `B18: =STAFF_CWS!S25` |
| OPEX-Y_DB | OPEX-M_CWS | 138 | `C5: ='OPEX-M_CWS'!E6` |
| COGS-INVENTORY_CWS | REV-REVCALC_CWS | 124 | `C25: ='REV-REVCALC_CWS'!D6` |
| FIN-CASHFLOW_CWS | FIN-P&L_CWS | 122 | `C35: ='FIN-P&L_CWS'!D207` |
| FIN-CASHFLOW_CWS | COGS-INVENTORY_CWS | 122 | `C40: ='COGS-INVENTORY_CWS'!C43*-1` |
| FIN-BALANCE_CWS | COGS-INVENTORY_CWS | 122 | `D52: ='COGS-INVENTORY_CWS'!C48` |
| FIN-BALANCE_CWS | CAPEX-FA_CWS | 122 | `D56: ='CAPEX-FA_CWS '!C19` |
| FIN_CHARTDAT | FIN-P&L_CWS | 122 | `C42: =+'FIN-P&L_CWS'!D207` |
| CAPEX _CWS | OPEX _CWS | 122 | `E7: ='OPEX _CWS '!C47` |
| CAPEX _CWS | COSM_CWS | 122 | `E12: =COSM_CWS!C46` |
| OPEX-M_CWS | OPEX _CWS | 122 | `E6: ='OPEX _CWS '!C43` |
| FIN_CHARTDAT | REV-REVCALC_CWS | 120 | `C21: ='REV-REVCALC_CWS'!E6` |
| COGS_DB | REV-REC-MAINT_CWS | 120 | `E74: ='REV-REC-MAINT_CWS'!F69` |
| REV-REVCALC_CWS | REV-REC-MAINT_CWS | 120 | `E35: ='REV-REC-MAINT_CWS'!F69` |
| REV-REC-MAINT_CWS | REV-REVCALC_CWS | 120 | `D6: ='REV-REVCALC_CWS'!$E$27` |
| REV-REC-MAINT_CWS | COGS-PRICE-MARGIN_CWS | 120 | `F68: ='COGS-PRICE-MARGIN_CWS'!$E13` |
| CAPEX-FA_DB | CAPEX _CWS | 114 | `C5: ='CAPEX _CWS '!E7` |
| REV_DB | REV-REVCALC_CWS | 111 | `E20: =SUM('REV-REVCALC_CWS'!E6:P6)` |
| FIN-STMT-ANALYSIS_DB | FIN-BALANCE_CWS | 102 | `C150: ='FIN-BALANCE_CWS'!D7` |
| FIN-STMT-ANALYSIS_DB | FIN-CASHFLOW_CWS | 78 | `C120: ='FIN-CASHFLOW_CWS'!C5` |
| COGS-INVENTORY_CWS | COGS-PRICE-MARGIN_CWS | 64 | `C27: ='COGS-PRICE-MARGIN_CWS'!$F5` |
| FIN-CASHFLOW_CWS | REV-AR_CWS | 61 | `C39: ='REV-AR_CWS'!C20*-1` |
| FIN-CASHFLOW_CWS | CAPEX _CWS | 61 | `C48: ='CAPEX _CWS '!E40*-1` |
| FIN-CASHFLOW_CWS | FIN-VALUE_CWS | 61 | `C53: ='FIN-VALUE_CWS'!C13` |
| FIN-BALANCE_CWS | REV-AR_CWS | 61 | `D51: ='REV-AR_CWS'!C19` |
| DEV_CWS | COSM-TRIPPLAN_CWS | 61 | `D73: ='COSM-TRIPPLAN_CWS'!D199` |
| COSM-BONUS_CWS | REV-REVCALC_CWS | 61 | `E49: ='REV-REVCALC_CWS'!D42` |
| COSM_CWS | COSM-TRIPPLAN_CWS | 61 | `C40: ='COSM-TRIPPLAN_CWS'!D124` |
| REV-AR_CWS | REV-REVCALC_CWS | 61 | `C14: ='REV-REVCALC_CWS'!D41` |
| CAPEX-FA_CWS | CAPEX _CWS | 61 | `C18: ='CAPEX _CWS '!E40` |
| CAPEX-FA_CWS | CAPEX-DEP_CWS | 61 | `C21: =-'CAPEX-DEP_CWS '!E69` |
| CAPEX-DEP_CWS | CAPEX _CWS | 61 | `D7: ='CAPEX _CWS '!$E$40` |
| OPEX-M_CWS | CAPEX-DEP_CWS | 61 | `E38: ='CAPEX-DEP_CWS '!E69` |
| REV-COGS_CHARTDAT | REV-SALES-FCAST_CWS | 60 | `C72: =+'REV-SALES-FCAST_CWS'!C36` |
| REV-REVCALC_CWS | REV-SALES-FCAST_CWS | 60 | `E6: ='REV-SALES-FCAST_CWS'!C36` |
| OPEX-CAPEX_CHARTDAT | CAPEX _CWS | 60 | `C24: ='CAPEX _CWS '!F40` |
| OPEX-CAPEX_CHARTDAT | CAPEX-DEP_CWS | 60 | `C27: ='CAPEX-DEP_CWS '!F69` |
| COGS_DB | REV-SALES-FCAST_CWS | 59 | `F43: ='REV-SALES-FCAST_CWS'!D36` |
| CAPEX-FA_DB | CAPEX-FA_CWS | 54 | `B43: =+'CAPEX-FA_CWS '!B17` |
| FIN-VALUE_DB | FIN-VALUE_CWS | 15 | `B4: ='FIN-VALUE_CWS'!B34` |
| DEV_DB | REV_DB | 15 | `D3: =REV_DB!E20` |
| COSM_DB | REV_DB | 15 | `D3: =REV_DB!E20` |
| FIN-VALUE_CWS | FIN-VALUE_DB | 3 | `C34: ='FIN-VALUE_DB'!C41` |
| OPEX _CWS | STAFFPLAN_CWS | 3 | `C9: =ROUNDUP(+STAFFPLAN_CWS!B24,0)` |
| COGS_DB | REV-REVCALC_CWS | 1 | `E43: ='REV-REVCALC_CWS'!E6` |

## Structural findings

**Zero orphan in-scope sheets except one.** Every in-scope sheet except `FIN-M-SCHEDULE_DB` participates in at least one cross-sheet edge (as source, target, or both) — confirming `04-dependency-tree.md`'s narrative flow doesn't silently omit a sheet.

**`FIN-M-SCHEDULE_DB` is genuinely empty of business content.** Contains 150 cells, all of them plain text year/month column headers (`YR 0`, `YR 1`, `Jan`...`Dec`) — zero formulas, zero numeric constants, referenced by nothing and referencing nothing. Despite its name ("Investment/financing round dates schedule" per `01-workbook-inventory.md`'s sheet inventory), it holds no actual schedule data — an unused scaffold sheet, left over from workbook authoring. Disposition: `NOT_APPLICABLE` (logged in `21-zero-omission-register.md`).

**3 pure "leaf" input sheets** (0 outgoing cross-sheet references — they only get pulled from, never pull from anything else): `COGS-PRICE-MARGIN_CWS` (pricing/COGS assumptions, in-degree 4), `COSM-TRIPCALC_CWS` (T&E per-trip cost table, in-degree 1), `REV-SALES-FCAST_CWS` (revenue-driver assumptions, in-degree 3). These are exactly the 3 sheets identified as material input-assumption sources in `14-input-coverage-audit.md` — the dependency graph independently confirms they sit at the root of the calculation chain, consistent with their role.

**Heaviest edges are payroll fan-out, not the P&L.** The 4 heaviest edges (`DEV_DB→STAFF_CWS` 8,793; `COSM-TRIPPLAN_CWS→STAFF_CWS` 6,300; `DEV_DB→DEV_CWS` 3,892; `STAFF_CWS→STAFFPLAN_CWS` 3,563) are all payroll/departmental-budget plumbing, not the Income Statement — consistent with `STAFF_CWS` being by far the largest sheet (16,867 formula cells, 22% of the whole workbook) and `13-exhaustive-formula-coverage.md`'s finding that the payroll build is the model's structural center of gravity, not just its largest KPI contributor.

**Cross-check against `04-dependency-tree.md`'s narrative.** Every domain-to-domain arrow in `04`'s ASCII diagram is backed by at least one edge above (e.g. `04`'s "Payroll → DepartmentBudget[SalesMkt/TechOps]" = edges `COSM_DB→STAFF_CWS` + `DEV_DB→STAFF_CWS`; `04`'s "CapitalAssets shared consumer" note = edges `CAPEX _CWS→DEV_CWS` + `CAPEX _CWS→COSM_CWS`; `04`'s "ValuationCapTable → CashFlowStatement" = edge `FIN-CASHFLOW_CWS→FIN-VALUE_CWS`). No narrative arrow in `04` lacks raw-edge support, and no material edge above (weight > 50) is absent from `04`'s narrative — the two layers reconcile.

## Coverage

80/80 sheet-to-sheet edges extracted and listed (100%). 44,875/44,875 cross-sheet-referencing formula cells accounted for by the edges above (100%) — this is the same population flagged as "cross-sheet formula cells" in the raw scan underlying `13-exhaustive-formula-coverage.md`.
