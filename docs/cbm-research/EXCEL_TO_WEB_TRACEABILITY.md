# EXCEL → WEB TRACEABILITY (CBM) — post close-gate

> Excel SoT immutable: `.claude/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`  
> Evidence: `VALIDATION_REPORT.md`, `charts.wave11.json`, `pilot.bundle.json` (schema 11), `RESEARCH_EXIT_GATE.md`

## Chart coverage (21 chartsheets)

| Excel chartsheet | Pack ID | Web | Disposition |
|------------------|---------|-----|-------------|
| FIN_CHART-Cash Curve Monthly | `fin_cash_curve` | `cbm/001` | **IMPLEMENTED** |
| FIN_CHART-NO-INVEST | `fin_no_invest` | `cbm/001` | **IMPLEMENTED** |
| FIN_CHART-YES-INVEST | `fin_invest_scenario` | `cbm/001` | **IMPLEMENTED** |
| REV_CHART-REV-HC | `fin_units_rev` | `cbm/002` | **IMPLEMENTED** |
| DEV_CHART-Operating Expense | `dev_opex` | `cbm/003` | **IMPLEMENTED** |
| DEV_CHART-TECHOPS-COST | `dev_techops_cost` | `cbm/003` | **IMPLEMENTED** |
| DEV_CHART-HC-DEPTCOST | `dev_hc_deptcost` | `cbm/003` | **IMPLEMENTED** |
| COSM_CHART-HC-UNITSSOLD | `cosm_units_hc` | `cbm/002` | **IMPLEMENTED** |
| COSM_CHART-SAL-WAGES | `cosm_sal_wages` | `cbm/006` | **IMPLEMENTED** |
| COSM_CHART-REVPERHEAD | `cosm_revperhead` | `cbm/002` | **IMPLEMENTED** |
| COGS_CHART-INVENTORY | `cogs_inventory` | `cbm/004` | **IMPLEMENTED** |
| COGS_CHART_MARGIN | `cogs_margin` | `cbm/003` | **IMPLEMENTED** |
| REV_CHART-MONTH-SPREAD | `rev_month_spread` | `cbm/002` | **IMPLEMENTED** |
| REV_CHART-SEASONAL | `rev_seasonal` | `cbm/002` | **IMPLEMENTED** |
| REV_CHART-REVCHART | `rev_streams` | `cbm/002` | **IMPLEMENTED** |
| OPEX _CHART | `opex_summary` | `cbm/003` | **IMPLEMENTED** |
| CAPEX_CHART | `capex_dep` | `cbm/004` | **IMPLEMENTED** |
| Chapter 9 Chart | — | — | **DUPLICATE** (CAPEX) |
| Chart Example Chapter 9 | — | — | **DUPLICATE** (STAFF total) |
| STAFF CHART_Total FTE & Cost | `staff_fte_cost` | `cbm/006` | **IMPLEMENTED** |
| STAFF_CHART TOT HC | `staff_hc_dept` | `cbm/006` | **IMPLEMENTED** |

L5: **19/19 PASS** (duplicates intentionally omitted).

## Domain disposition

| Domain | Engine | UI | Status |
|--------|--------|----|--------|
| FIN IS/CF/BS | pilot DAG (material metrics) | `cbm/001` | **IMPLEMENTED** (L3 PASS) |
| KPIs / valuation | valuation + ratio metrics | `cbm/001`/`005` | **IMPLEMENTED** (L4 PASS) |
| Revenue / COGS / WC | catalog + live leaves | `cbm/002`–`004` | **IMPLEMENTED** / aggregated |
| Staff payroll | Exec FTE DAG + STAFF→P&L | `cbm/006` AGGREGATED | **INTENTIONALLY_AGGREGATED** |
| STAFF_CWS 16k rows | not mirrored as UI | — | **INTENTIONALLY_INTERNAL** |
| Charts | wave11 CHARTDAT packs | desks | **IMPLEMENTED** |
| Teaching sheets | — | — | **NOT_APPLICABLE_WITH_REASON** |
| Live SET drivers | 18 | `cbm/101` | **IMPLEMENTED** |
| Calculated false-inputs | engine only | frozen on SET | **INTENTIONALLY_INTERNAL** |

## Formula cells (75 322)

Accounted via **formula families** + **pilot DAG** (1 700 eval formulas covering material outputs).  
Not claimed: 1:1 TypeScript port of every Excel cell.
