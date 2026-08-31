# CHART_DATA_LINEAGE — R8

> A chart is **understood** only when root → calc → feed → series → Excel → web is traced.
> Decisions: `CHART_MATRIX.md`. Payload gap: Excel **21** chartsheets vs wave10 **11** packs.

## Universal lineage (product charts)

```text
ROOT INPUT / ASSUMPTION (SET / STAFFPLAN / FCAST / rates)
        ↓
OPERATING ENGINE (_CWS) + ROLLUPS (_DB)
        ↓
CHART FEED (*_CHARTDAT)
        ↓
CHARTSHEET (Excel)
        ↓
WEB nts-chart (engine or charts.waveN)
```

Excel does **not** chart raw STAFF_CWS grids; it always stages via `*_CHARTDAT`.

## Per-chart lineage

| Chart ID | Excel Chartsheet | Root / drivers | Calc layer | Feed | Web series today | Understood? |
|----------|------------------|----------------|------------|------|------------------|-------------|
| CH-001 | FIN_CHART-Cash Curve Monthly | CF assumptions, P&L, WC | FIN-CASHFLOW_CWS | FIN_CHARTDAT | partial (`fin_cash_curve`) | Partial |
| CH-002 | FIN_CHART-NO-INVEST | Financing off / cash | FIN-CASHFLOW + VALUE | FIN_CHARTDAT | partial (`fin_invest_scenario`) | Partial |
| CH-003 | FIN_CHART-YES-INVEST | Financing on / cash | FIN-CASHFLOW + VALUE | FIN_CHARTDAT | partial (`fin_invest_scenario`) | Partial |
| CH-004 | REV_CHART-REV-HC | Forecast + staff HC | REV + STAFF | FIN_CHARTDAT | MERGED into related packs | Partial |
| CH-005 | DEV_CHART-Operating Expense | DEV opex drivers | DEV_CWS → DEV_DB | DEV_CHARTDAT | `dev_opex` | Yes (wave10) |
| CH-006 | DEV_CHART-TECHOPS-COST | Staff + DEV cost | STAFF_CWS + DEV_* | FIN_CHARTDAT | — | No (PORT) |
| CH-007 | DEV_CHART-HC-DEPTCOST | Staff HC + dept cost | STAFF + DEV | FIN_CHARTDAT | — | No (PORT) |
| CH-008 | COSM_CHART-HC-UNITSSOLD | Units + S&M HC | REV + COSM/STAFF | COSM_CHARTDAT | `cosm_units_hc` | Yes |
| CH-009 | COSM_CHART-SAL-WAGES | Payroll S&M | STAFF_CWS → COSM_DB | COSM_CHARTDAT | — | No (PORT) |
| CH-010 | COSM_CHART-REVPERHEAD | Rev / sales HC | REV + STAFF | COSM_CHARTDAT | — | No (PORT) |
| CH-011 | COGS_CHART-INVENTORY | Inventory / AP | COGS-INVENTORY_CWS | REV-COGS_CHARTDAT | — | No (PORT) |
| CH-012 | COGS_CHART_MARGIN | Price / margin | COGS-PRICE-MARGIN | REV-COGS_CHARTDAT | — | No (PORT) |
| CH-013 | REV_CHART-MONTH-SPREAD | Monthly mix | REV-SALES-FCAST | REV-COGS_CHARTDAT | — | No (PORT) |
| CH-014 | REV_CHART-SEASONAL | Seasonality | REV-SALES-FCAST | REV-COGS_CHARTDAT | — | No (PORT) |
| CH-015 | REV_CHART-REVCHART | Product streams | REV-REVCALC | REV-COGS_CHARTDAT | `rev_streams` | Yes |
| CH-016 | OPEX _CHART | OPEX rates | OPEX-M / OPEX | OPEX-CAPEX_CHARTDAT | `opex_summary` | Yes |
| CH-017 | CAPEX_CHART | Capex schedule | CAPEX-* / DEP | OPEX-CAPEX_CHARTDAT | `capex_dep` (partial) | Partial |
| CH-018 | Chapter 9 Chart | = CAPEX_CHART | same | same | N/A DUPLICATE | Yes (skip) |
| CH-019 | Chart Example Chapter 9 | = STAFF total | same | STAFF_CHARTDAT | N/A DUPLICATE | Yes (skip) |
| CH-020 | STAFF CHART_Total FTE & Cost | Hiring plan + rates | STAFF_CWS | STAFF_CHARTDAT | `staff_fte_cost` (partial) | Partial |
| CH-021 | STAFF_CHART TOT HC | Dept HC | STAFF_CWS | STAFF_CHARTDAT | `staff_hc_dept` (partial) | Partial |

## Gap summary

| State | Count |
|-------|------:|
| Understood enough for web (RECOVERED / DUPLICATE) | 6 |
| Partial (series exist but not full Excel parity) | 5 |
| Not understood for UI (PORT_REQUIRED, no series) | 10 |

**Rule:** do not build placeholder charts for the 10 PORT_REQUIRED until feed series are extracted and Level-5 validated.
