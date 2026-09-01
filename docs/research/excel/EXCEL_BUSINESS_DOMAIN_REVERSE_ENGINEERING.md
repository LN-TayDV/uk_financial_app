# Excel Business Domain Reverse Engineering

**Status: RESEARCH — NO CODE.** This document decomposes the workbook (already inventoried in
`01_WORKBOOK_INVENTORY.md`–`10_KPI_REGISTRY.md`) into **named business capabilities**, per the
task's rule that a worksheet is not a screen and a chart is not a screen — a worksheet mixes
setting/input/data/calculation/output/analysis responsibilities that must be pulled apart before any
capability can be mapped onto the app's screen fleet. This is the missing layer between "63 sheets"
(already catalogued) and "which screen owns this" (`EXCEL_SCREEN_ARCHITECTURE_MAPPING.md`).

Nothing here re-derives the sheet/formula/chart inventory — every fact traces to `01`–`10` or to a
fresh cell/source read cited inline.

## Method

For each capability: what business question it answers, which sheet(s) implement it (many-to-many —
one sheet can serve multiple capabilities, one capability spans multiple sheets), and a
**responsibility decomposition** into the five UI roles the task requires screens to distinguish:

- **SETTING** — a parameter a person configures once and rarely revisits (a rate, a policy switch)
- **DATA** — a raw or roll-forward record (a ledger, a balance, an assumption table)
- **UPDATE** — an action that writes/edits a value (import, override, apply)
- **ANALYSIS** — a derived, comparative, or diagnostic view (ratio, trend, variance, what-if)
- **REPORT** — a formatted output artifact (a statement, an export, a chart)

## The 16 business capabilities (workbook-wide)

### 1. Staffing & Payroll Cost Buildup
**Business question:** "Given our hiring plan, what does headcount cost the company each month, by
role and department?"
**Sheets:** `STAFF_CWS` (16,867 formulas — largest in the workbook), `STAFFPLAN_CWS` (ramp factors),
`STAFF_DB`, `STAFF_CHARTDAT`.
**Decomposition:** SETTING = per-role base salary, employee-vs-consultant basis, salary-adjustment
ramp factor (`STAFFPLAN_CWS`, 55 cells), payroll-tax/benefits rates (6 flat-rate assumptions, see
`05_ASSUMPTION_REGISTRY.md` Part B) · DATA = the monthly per-role headcount plan itself · UPDATE =
none in the workbook (static plan, no what-if override mechanic) · ANALYSIS = none beyond department
roll-up totals · REPORT = `STAFF_DB` executive summary, 2 chartsheets (Total FTE & Cost, Total HC by
dept).

### 2. Headcount-Driven OPEX
**Business question:** "What does supporting each employee cost in facilities/phone/computer
overhead, and what does that sum to company-wide?"
**Sheets:** `OPEX _CWS` (per-head unit cost), `OPEX-M_CWS` (monthly rent/admin/legal/tax/depreciation
roll-up), `OPEX-Y_DB`.
**Decomposition:** SETTING = per-head unit costs ($190 phone / $2,500 computer / $50/sqft workspace,
`05_ASSUMPTION_REGISTRY.md` Part B) · DATA = headcount (pulled from capability 1) × unit cost · UPDATE
= none · ANALYSIS = none · REPORT = `OPEX-Y_DB` yearly summary, `OPEX _CHART` (8-series line chart).

### 3. CAPEX & Depreciation Roll-Forward
**Business question:** "What capital do we need to buy, and how does it depreciate over time?"
**Sheets:** `CAPEX _CWS` (department capital requests), `CAPEX-FA_CWS` (fixed-asset roll-forward),
`CAPEX-DEP_CWS` (60-month straight-line schedule), `CAPEX-FA_DB`.
**Decomposition:** SETTING = 60-month useful life (straight-line policy) · DATA = per-department
capital requests (facilities/IT/systems-integration/SW-dev/HW-dev/test-eng) · UPDATE = none · ANALYSIS
= none · REPORT = `CAPEX-FA_DB`, `CAPEX_CHART` (bar chart, the only non-line chart besides Ch.9).

### 4. COGS / Inventory & AP Roll-Forward
**Business question:** "What does the physical hardware product cost to build, and how does
inventory/payables move month to month?"
**Sheets:** `COGS-PRICE-MARGIN_CWS` (pricing/margin assumptions), `COGS-INVENTORY_CWS` (inventory + AP
roll-forward), `COGS_DB` (contribution-margin analysis).
**Decomposition:** SETTING = hardware list price, YoY price escalation, software maintenance %,
service-adoption % (`05_ASSUMPTION_REGISTRY.md` Part B) · DATA = the inventory/AP roll-forward itself
· UPDATE = none · ANALYSIS = `COGS_DB`'s contribution-to-margin-by-option breakdown (the workbook's
one genuine product-mix analysis) · REPORT = `COGS_CHART-INVENTORY`, `COGS_CHART_MARGIN`.

### 5. Unit-Based Revenue Forecast
**Business question:** "How many units do we sell, and what revenue does that generate, seasonally,
across a 5-year horizon?"
**Sheets:** `REV-SALES-FCAST_CWS` (housing-starts-driven unit forecast — the root demand driver),
`REV-REVCALC_CWS` (unit price × volume → revenue/COGS/margin), `REV_DB`.
**Decomposition:** SETTING = Total Forecast Housing Starts (650k/700k), % Smart Homes (5%), Yearly
Target (2.786%), 12-month seasonal spread % (`05_ASSUMPTION_REGISTRY.md` Part B — this is the
workbook's *only* true top-of-funnel market-sizing assumption) · DATA = the resulting monthly unit
forecast · UPDATE = none · ANALYSIS = none (a straight multiplicative cascade, not a scenario tool) ·
REPORT = `REV_CHART-MONTH-SPREAD`, `REV_CHART-SEASONAL`, `REV_CHART-REVCHART`.

### 6. Accounts Receivable Roll-Forward
**Business question:** "How much do customers owe us, and how does that balance move month to
month?"
**Sheets:** `REV-AR_CWS`.
**Decomposition:** DATA only — a mechanical roll-forward (beginning AR + new sales − collections =
ending AR) with no independent assumptions, analysis, or report surface of its own; it exists purely
to feed Cash Flow (`ΔAR`) and Balance Sheet (`AR` line).

### 7. Recurring / Maintenance Revenue
**Business question:** "How much recurring software-maintenance and service revenue do we book from
the installed base, cohort by cohort?"
**Sheets:** `REV-REC-MAINT_CWS`.
**Decomposition:** DATA = cohort-month recurring-revenue roll-up · everything else (pricing % is set
in capability 4, volume comes from capability 5) — this sheet is a pure derivation layer, no
independent SETTING/ANALYSIS/REPORT of its own.

### 8. Cost of Sales & Marketing (incl. Bonus/Commission & Trip Cost)
**Business question:** "What does the sales & marketing function cost, including variable
compensation and travel?"
**Sheets:** `COSM_CWS` (S&M cost roll-up), `COSM-BONUS_CWS` (bonus/commission plan), `COSM-TRIPCALC_CWS`
(per-trip-type unit assumptions), `COSM-TRIPPLAN_CWS` (7,984 formulas — 2nd-largest sheet, full
trip plan by role × month), `COSM_DB`.
**Decomposition:** SETTING = per-trip-type per-diem/lodging/rental-car rates (5 trip types,
`05_ASSUMPTION_REGISTRY.md` Part B) · DATA = the role×month trip plan itself, bonus/commission
schedule · UPDATE = none · ANALYSIS = `COSM_DB`'s revenue-per-headcount view · REPORT = 3 chartsheets
(HC-UnitsSold, Salaries&Wages, RevPerHead).

### 9. Product Development Cost
**Business question:** "What does building the hardware/software product cost, by function (IT,
systems integration, SW dev, HW/mfg, test engineering)?"
**Sheets:** `DEV_CWS` (490 formulas), `DEV_DB` (12,966 formulas — 2nd-largest sheet in the whole
workbook, almost entirely repeated per-line-item cost patterns across 60 months × multiple functions).
**Decomposition:** SETTING = per-line-item cost assumptions (26 cells, `05_ASSUMPTION_REGISTRY.md`
Part C) · DATA = the monthly function-cost roll-up · UPDATE = none · ANALYSIS = none · REPORT =
`DEV_CHART-Operating Expense`, `DEV_CHART-TECHOPS-COST`, `DEV_CHART-HC-DEPTCOST`.

### 10. Profit & Loss Consolidation
**Business question:** "What does the company earn and spend, all functions combined, monthly for 5
years?"
**Sheets:** `FIN-P&L_CWS` (4,494 formulas).
**Decomposition:** Pure DATA/consolidation — as `08_BUSINESS_LOGIC_MAP.md` already established,
"nothing on this sheet is user-entered." No SETTING, no independent ANALYSIS. REPORT = feeds
`FIN_CHARTDAT`'s 3 chartsheets and the ratio dashboard.

### 11. Cash Flow Statement (incl. financing-scenario branch)
**Business question:** "Does the company have enough cash, with or without external financing?"
**Sheets:** `FIN-CASHFLOW_CWS` (1,116 formulas).
**Decomposition:** DATA = the indirect-method roll-forward · SETTING = the one true scenario input,
"no cash investment" hardcoded `0` financing line · ANALYSIS = the parallel with/without-investment
comparison itself is the workbook's clearest what-if construct · REPORT = the 3 `FIN_CHART-*`
chartsheets exist specifically to visualize this comparison.

### 12. Balance Sheet
**Business question:** "What does the company own and owe, month by month?"
**Sheets:** `FIN-BALANCE_CWS` (1,100 formulas).
**Decomposition:** DATA/consolidation, one SETTING (`D42` "USE INVESTMENT FORECAST?" Y/N switch,
per `08_BUSINESS_LOGIC_MAP.md`), no ANALYSIS, no independent REPORT (feeds the ratio dashboard only).
**Known model gap** (source workbook, not the app): no explicit `Assets = Liab+Equity` check formula
exists anywhere — the identity holds only by shared-source construction (`12_GAP_ANALYSIS.md` #11).

### 13. Financial Ratio Analysis
**Business question:** "Summarize the model's health in a handful of standard ratios."
**Sheets:** `FIN-STMT-ANALYSIS_DB` (599 formulas, but ~500 of them are pass-through mirror links —
see `03_FORMULA_REGISTRY.md` EX-FSA-11).
**Decomposition:** Pure ANALYSIS + REPORT — this is the workbook's only sheet whose entire purpose is
analysis rather than calculation-for-its-own-sake. 6 ratios: Current, Quick, AR Turnover, Inventory
Turnover, AP Turnover, Profit Margin, ROE.

### 14. Build-Up-Method Cost of Capital
**Business question:** "How risky is this venture, and what discount rate does that risk imply?"
**Sheets:** `FIN-VALUE_DB` (18 formulas, all-assumption).
**Decomposition:** Pure SETTING — every rate is a hand-scored judgment call by the model author
(Rf + size premium + 15 named risk factors across Technology/Manufacturing/Market categories); the
only derived cell is the per-round `SUM()`. No DATA, no ANALYSIS beyond the summation itself, no
independent REPORT.

### 15. DCF Valuation & Founder/Investor Cap-Table Dilution
**Business question:** "What is the company worth each funding round, and who owns how much after
dilution and at exit?"
**Sheets:** `FIN-VALUE_CWS` (505 formulas).
**Decomposition:** ANALYSIS = the NPV valuation itself (`=NPV(rate/12, cashflows)`, the workbook's
only DCF formula) and the exit-return-multiple computation · DATA = the round-by-round cap-table
roll-forward · SETTING = founders' 50/50 split · REPORT = none dedicated (values feed `FIN-VALUE_DB`
round-rate lookups and `FIN-CASHFLOW_CWS`'s financing line — this is the one deliberate closed loop
in the workbook, per `09_DEPENDENCY_GRAPH.md`).

### 16. Chart / Visualization Layer
**Business question:** cross-cutting — every `*_CHARTDAT` staging sheet + 21 chartsheets exist solely
to re-shape capability 1-15's output for charting, never to compute anything new (`07_CHART_REGISTRY.md`
confirms every chart sources a `*_CHARTDAT`/`*_DB` sheet, never a calc worksheet directly). Treated as
its own capability because the task's rule #3 (charts are contextual modals, not screens) requires an
explicit architectural decision independent of the 15 data capabilities above — see
`EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` §F and `CBM_CHART_INTERACTION_SPEC.md`.

## Capability NOT counted as a business capability: Milestone Schedule
`FIN-M-SCHEDULE_DB` (0 formulas, dates only) is a static product/engineering task calendar — a
project-management artifact, not a financial calculation. Confirmed by `08_BUSINESS_LOGIC_MAP.md` and
`11_EXCEL_TO_SCREEN_MAPPING.md`: isolated, feeds nothing, fed by nothing. Carried into
`EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` as the one **DROP** decision, not as capability #17.

## Cross-capability responsibility pattern (the finding that drives the mapping)

Reading all 16 capabilities side by side surfaces a structural pattern the per-sheet inventory alone
did not make visible: **12 of the 16 capabilities (1-4, 6-12) have literally zero ANALYSIS
responsibility of their own** — they are pure SETTING+DATA consolidation cascades. Only capability 13
(ratios) and, arguably, capability 15 (DCF/dilution) and capability 4's contribution-margin view are
genuine analysis surfaces. This matters for the screen mapping: **a worksheet-by-worksheet mapping
would have proposed far too many "analysis" screens** — the workbook itself has almost no analysis
layer to map; what looks like 42 worksheets of potential screens is actually 3 genuine analysis
capabilities sitting on top of 13 mechanical consolidation capabilities. This is the concrete
evidence behind the task's rule #1 (no 1-worksheet=1-screen).
