# CALCULATION_ARCHITECTURE — CBM (research R5)

## Layers (derived from dependency + sheet roles)

| Layer | Name | Excel loci | Web |
|------:|------|------------|-----|
| 0 | System / meta | NAMING, TOC | Hub only |
| 1 | Assumptions / plans | STAFFPLAN, REV-SALES-FCAST, price/margin, opex rates, valuation premia | `cbm/101` SET |
| 2 | Operating drivers | Hiring dates, FTE, unit forecast, trip plan | SET + desks |
| 3 | Operational engines | **STAFF_CWS**, DEV/COSM CWS, REV-REVCALC, COGS-INV, CAPEX-DEP, OPEX-M | Engine; UI aggregated |
| 4 | Departmental rollups | DEV_DB, COSM_DB, COGS_DB, STAFF_DB | Catalog desks |
| 5 | Financial statements | FIN-P&L → CF → BS | `cbm/001` |
| 6 | KPI / valuation / ratios | FIN-VALUE_*, FIN-STMT-ANALYSIS | `cbm/005` |
| 7 | Presentation | *_CHARTDAT → 21 chartsheets | desks + charts.wave10 (gap) |

## Design law

```text
FULL ENGINE (must preserve Layer 3–5 math)
     +
AGGREGATED UI (do not mirror every STAFF_CWS row as a screen)
```

Formula families clustered: **14,459**. Literal cells scanned on product sheets only.
