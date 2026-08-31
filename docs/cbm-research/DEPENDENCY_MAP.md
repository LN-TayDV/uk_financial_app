# DEPENDENCY_MAP — CBM (research R4)

> Cross-sheet edges counted from formula cell references (product sheets only).

## Heaviest cross-sheet edges

| From (formula sheet) | To (referenced) | Ref hits |
|----------------------|-----------------|---------:|
| `DEV_DB` | `STAFF_CWS` | 8,793 |
| `COSM-TRIPPLAN_CWS` | `STAFF_CWS` | 6,300 |
| `DEV_DB` | `DEV_CWS` | 3,892 |
| `STAFF_CWS` | `STAFFPLAN_CWS` | 3,563 |
| `COSM_DB` | `STAFF_CWS` | 2,198 |
| `COSM_DB` | `COSM_CWS` | 1,830 |
| `FIN-P&L_CWS` | `OPEX-M_CWS` | 1,342 |
| `COSM-TRIPPLAN_CWS` | `COSM-TRIPCALC_CWS` | 1,200 |
| `COSM_CHARTDAT` | `COSM_DB` | 793 |
| `STAFF_CWS` | `COSM-BONUS_CWS` | 728 |
| `COSM-BONUS_CWS` | `STAFF_CWS` | 720 |
| `OPEX _CWS ` | `STAFF_CWS` | 720 |
| `FIN-P&L_CWS` | `STAFF_CWS` | 689 |
| `CAPEX _CWS ` | `DEV_CWS` | 671 |
| `COGS_DB` | `COGS-PRICE-MARGIN_CWS` | 600 |
| `REV-REVCALC_CWS` | `COGS-PRICE-MARGIN_CWS` | 600 |
| `REV-COGS_CHARTDAT` | `COGS_DB` | 575 |
| `FIN-P&L_CWS` | `REV-REVCALC_CWS` | 499 |
| `OPEX-CAPEX_CHARTDAT ` | `OPEX-M_CWS` | 489 |
| `REV-COGS_CHARTDAT` | `COGS-INVENTORY_CWS` | 427 |
| `FIN_CHARTDAT` | `STAFF_CWS` | 420 |
| `DEV_CHARTDAT` | `DEV_DB` | 420 |
| `STAFF_CHARTDAT` | `STAFF_CWS` | 420 |
| `FIN-STMT-ANALYSIS_DB` | `FIN-P&L_CWS` | 384 |
| `STAFFPLAN_CWS` | `STAFF_CWS` | 372 |
| `FIN-P&L_CWS` | `DEV_CWS` | 366 |
| `FIN_CHARTDAT` | `DEV_CWS` | 365 |
| `REV-COGS_CHARTDAT` | `REV-REVCALC_CWS` | 300 |
| `FIN-VALUE_CWS` | `FIN-CASHFLOW_CWS` | 245 |
| `FIN-P&L_CWS` | `COSM_CWS` | 244 |
| `COSM_CHARTDAT` | `FIN-P&L_CWS` | 240 |
| `COSM_CHARTDAT` | `REV-REVCALC_CWS` | 240 |
| `REV-COGS_CHARTDAT` | `FIN-P&L_CWS` | 240 |
| `FIN-BALANCE_CWS` | `FIN-CASHFLOW_CWS` | 183 |
| `FIN_CHARTDAT` | `FIN-CASHFLOW_CWS` | 183 |
| `STAFF_DB` | `STAFF_CWS` | 180 |
| `OPEX-Y_DB ` | `OPEX-M_CWS` | 138 |
| `COGS-INVENTORY_CWS` | `REV-REVCALC_CWS` | 124 |
| `FIN-CASHFLOW_CWS` | `FIN-P&L_CWS` | 122 |
| `FIN-CASHFLOW_CWS` | `COGS-INVENTORY_CWS` | 122 |

## Root-ish sheets (few/no inbound cross-sheet refs)

`CAPEX-FA_DB `, `COSM_CHARTDAT`, `DEV_CHARTDAT`, `FIN-STMT-ANALYSIS_DB`, `FIN_CHARTDAT`, `OPEX-CAPEX_CHARTDAT `, `OPEX-Y_DB `, `REV-COGS_CHARTDAT`, `STAFF_CHARTDAT`, `STAFF_DB`

## High-fan-in sheets (many inbound)

| Sheet | Inbound ref hits |
|-------|-----------------:|
| `STAFF_CWS` | 20,812 |
| `DEV_CWS` | 5,294 |
| `STAFFPLAN_CWS` | 3,566 |
| `COSM_CWS` | 2,196 |
| `OPEX-M_CWS` | 1,969 |
| `REV-REVCALC_CWS` | 1,637 |
| `COGS-PRICE-MARGIN_CWS` | 1,384 |
| `COSM-TRIPCALC_CWS` | 1,200 |
| `FIN-P&L_CWS` | 1,108 |
| `COSM_DB` | 793 |
| `COSM-BONUS_CWS` | 728 |
| `FIN-CASHFLOW_CWS` | 689 |
| `COGS-INVENTORY_CWS` | 671 |
| `COGS_DB` | 575 |
| `DEV_DB` | 420 |

## Conceptual flow (reconstructed)

```text
ASSUMPTIONS / PLANS (STAFFPLAN, REV-SALES-FCAST, price lists, opex rates)
        ↓
OPERATING ENGINES (STAFF_CWS, DEV_*, COSM_*, REV-REVCALC, COGS-*, CAPEX-DEP, OPEX-M)
        ↓
DEPARTMENT / COGS ROLLUPS (*_DB)
        ↓
FINANCIAL STATEMENTS (FIN-P&L_CWS → FIN-CASHFLOW_CWS → FIN-BALANCE_CWS)
        ↓
VALUATION / RATIOS (FIN-VALUE_*, FIN-STMT-ANALYSIS_DB)
        ↓
CHART FEEDS (*_CHARTDAT) → CHARTSHEETS
```

Machine edges: `dependency_edges.json`
