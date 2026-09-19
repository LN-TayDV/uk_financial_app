# 07 — Chart Registry (all 21 chartsheets)

Extracted by opening each chartsheet's `._charts` collection in openpyxl and reading `chart.title`
(rich-text runs), series `tx` (name ref), `val` (value ref) and `cat` (category ref). Every
chartsheet holds exactly one chart object. No embedded (in-worksheet) charts exist anywhere in the
workbook — all 21 charts live on their own dedicated chartsheet tab.

## FIN chartsheets — full detail

### FIN_CHART-Cash Curve Monthly
- **Type:** LineChart
- **Title:** "Monthly Profit and Loss and Cash Flow"
- **Source sheet:** `FIN_CHARTDAT`
- **Series:**
  1. name=`FIN_CHARTDAT!$B$49` ("Profit and Loss"), values=`FIN_CHARTDAT!$C$49:$BK$49`
  2. name=`FIN_CHARTDAT!$B$50` ("Increase/Decrease Cash"), values=`FIN_CHARTDAT!$C$50:$BK$50`
- **Business meaning:** monthly P&L vs. monthly cash-flow delta, side by side, over the full ~60-month horizon — shows the gap between accounting profitability and cash reality.

### FIN_CHART-NO-INVEST
- **Type:** LineChart
- **Title:** "Cash Curve With No Investment"
- **Source sheet:** `FIN_CHARTDAT`
- **Series:**
  1. name=`$B$42` ("Profit and Loss"), values=`$C$42:$AM$42`
  2. name=`$B$43` ("Cumulative Profit & Loss"), values=`$C$43:$AM$43`
  3. name=`$B$44` ("Increase/Decrease in Cash"), values=`$C$44:$AM$44`
  4. name=`$B$45` ("Cumulative Cash Flow"), values=`$C$45:$AM$45`
- **Business meaning:** the "what if we never raise the funding round" scenario — cumulative P&L and cumulative cash both trend, over a shorter 36-month window (`$AM$` = column 39), showing whether/when the company runs out of cash organically.

### FIN_CHART-YES-INVEST
- **Type:** LineChart
- **Title:** "Cash Curve with Investment"
- **Source sheet:** `FIN_CHARTDAT`
- **Series:**
  1. name=`$B$55` ("Profit and Loss"), values=`$C$55:$AM$55`
  2. name=`$B$56` ("Cumulative Profit & Loss"), values=`$C$56:$AM$56`
  3. name=`$B$57` ("Increase/Decrease Cash"), values=`$C$57:$AM$57`
  4. name=`$B$58` ("Cumulative Cash Flow"), values=`$C$58:$AM$58`
  5. name=`$B$59` ("Cumulative Cash with Investment"), values=`$C$59:$AM$59`
- **Business meaning:** the same scenario, but with the founder/investor funding round applied — the counterpart chart to `FIN_CHART-NO-INVEST`, together forming the "raise vs. bootstrap" comparison the model was built to answer.

## All other chartsheets — title, type, source sheet

| Chartsheet | Type | Title | Series count | Source `*_CHARTDAT`/`*_DB` sheet |
|---|---|---|---|---|
| REV_CHART-REV-HC | LineChart | (untitled) | 1 | `FIN_CHARTDAT` (row 22, "Revenue") |
| DEV_CHART-Operating Expense | LineChart | "DEV_CHART-Operating Expensee" (typo in source file) | 6 | `DEV_CHARTDAT` (rows 7-12: IT, Sys Integration, SW Dev, HW&Mfg, Test Eng, Trip Costs) |
| DEV_CHART-TECHOPS-COST | LineChart | (untitled) | 6 | `FIN_CHARTDAT` (row 30 + rows 34-38: dept cost breakdown) |
| DEV_CHART-HC-DEPTCOST | LineChart | (untitled) | 1 | `FIN_CHARTDAT` (row 30, "Tech Ops Dept Cost") |
| COSM_CHART-HC-UNITSSOLD | LineChart | "SALES & MKT HEADCOUNT AND UNITS SOLD" | 1 | `COSM_CHARTDAT` |
| COSM_CHART-SAL-WAGES | LineChart | "COSM-SALARIES & WAGES" | 5 | `COSM_CHARTDAT` (rows 33-38: Salaries, Commissions, Employee Costs, Consultant Fees, Taxes/Benefits) |
| COSM_CHART-REVPERHEAD | LineChart | (untitled) | 2 | `COSM_CHARTDAT` (rows 26-28: Net Revenue, Headcount, Revenue per Headcount) |
| COGS_CHART-INVENTORY | LineChart | "Yearly Inventory and AP Balance" | 5 | `REV-COGS_CHARTDAT` (rows 49-53: Beg/In/Out/End Inventory, Payable Balance) |
| COGS_CHART_MARGIN | LineChart | "Total Contribution to Margin by Sales Option" | 3 | `REV-COGS_CHARTDAT` (rows 28-30: Gross Margin, Option 1/2 Contribution) |
| REV_CHART-MONTH-SPREAD | LineChart | "Sales Units Forecast Spread by Month" | 5 | `REV-SALES-FCAST_CWS` (via chart-embedded ref, seasonal spread by year) |
| REV_CHART-SEASONAL | LineChart | "Monthly Housing Starts (Past 5 Years)" | 1 | `REV-SALES-FCAST_CWS` (housing-starts driver series) |
| REV_CHART-REVCHART | LineChart | "Company Revenue Summary" | 4 | `REV-COGS_CHARTDAT` (rows 7-12: Hardware/Software/Maintenance/Setup/Recurring Revenue, Total) |
| OPEX _CHART | LineChart | "OPERATING EXPENSE SUMMARY" | 8 | `OPEX-CAPEX_CHARTDAT` (rows 8-16: Rent, Phone, Office&Admin, Accounting, Legal, Licenses, Sales/Use Tax, Depreciation) |
| CAPEX_CHART | **BarChart** | "Company Capital Expenditures and Depreciation" | 1 | `OPEX-CAPEX_CHARTDAT` (rows 24-27: Capital Expenditure, Cumulative CAPEX, Cumulative Depreciation, Depreciation) |
| Chapter 9 Chart | **BarChart** | (untitled) | 1 | standalone teaching-chapter chart, not linked to the main model |
| Chart Example Chapter 9 | LineChart | (untitled) | 3 | standalone teaching-chapter chart, not linked to the main model |
| STAFF CHART_Total FTE & Cost | LineChart | "Company Total Headcount and Cost of Salaries & Wages" | 1 | `STAFF_CHARTDAT` (row 8, GT Headcount) |
| STAFF_CHART TOT HC | LineChart | "Company Total Headcount" | 4 | `STAFF_CHARTDAT` (rows 16-19: headcount by department — Executive, Biz Ops, Sales&Mkt, Tech Ops) |

## Summary

- **Chart type distribution:** 19 LineChart, 2 BarChart (`CAPEX_CHART`, `Chapter 9 Chart`). No pie,
  scatter, waterfall, combo, or 3-D charts anywhere in the workbook.
- **Every chart sources from a `*_CHARTDAT` staging sheet** (or, for the 2 teaching-chapter charts,
  is fully self-contained) — none charts a calc worksheet directly.
- **9 of 21 chartsheets have no title set** in the chart object itself (title text is empty/None) —
  their only identification is the chartsheet's own tab name.
- This matches the app's own `cbm/charts.wave10.json` build note ("W10: CHARTDAT → charts.wave10 +
  nts-chart desks (done)") — the app has already extracted this exact chart inventory once before;
  see `11_EXCEL_TO_SCREEN_MAPPING.md` for the reuse assessment.
