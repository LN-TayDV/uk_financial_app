# 09 — Chart Registry

21 charts total, all `lineChart` or `barChart`+`lineChart` combo, all reading exclusively from a `*_CHARTDAT` feed sheet (never a raw calc sheet — see `04-dependency-tree.md`). **[EVIDENCED]** from chart XML (`xl/charts/chart*.xml`) parsed directly; series formulas confirm exact source cells.

| Chart | Type | Series (n) | Source | Business question |
|---|---|---|---|---|
| `FIN_CHART-Cash Curve Monthly` | Line | 2 (P&L, Cash Flow) | `FIN_CHARTDAT!C49:BK50` | Is the company's monthly cash movement tracking its monthly profit, or diverging (accrual vs cash timing gap)? |
| `FIN_CHART-NO-INVEST` | Line | 4 (P&L, Cum P&L, ΔCash, Cum Cash) | `FIN_CHARTDAT!C42:AM45` | If no financing round happens, does the company run out of cash before it becomes self-funding — and when? |
| `FIN_CHART-YES-INVEST` | Line | 5 (same 4 + Cum Cash w/ Investment) | `FIN_CHARTDAT!C53:AM59` | With the planned financing round included, how much does the cash runway improve? (Direct with/without-investment comparison — the scenario toggle from `06-aggregate-roots.md` §8, visualized) |
| `REV_CHART-REV-HC` | Line | 2 (Units, Revenue) | `FIN_CHARTDAT!C21:BJ23` | Is revenue growing in proportion to unit sales, or is average price/mix shifting? |
| `DEV_CHART-Operating Expense` | Line | 6 (IT, SysInt, SWDev, HWMfg, TestEng, Trip) | `DEV_CHARTDAT!C7:BJ12` | Which Technical Operations sub-category is driving cost growth? |
| `DEV_CHART-TECHOPS-COST` | Line | 7 (TechOps HC + 6 opex categories) | `FIN_CHARTDAT!C26:BJ38` | Is Technical Operations cost growth driven by headcount or by non-headcount opex? |
| `DEV_CHART-HC-DEPTCOST` | Line | 2 (TechOps HC, TechOps Dept Cost) | `FIN_CHARTDAT!C29:BJ30` | Cost-per-head trend for Technical Operations — is the department scaling efficiently? |
| `COSM_CHART-HC-UNITSSOLD` | Line | 2 (S&M Headcount, Units Sold) | `COSM_CHARTDAT!C14:BK18` | Is the Sales & Marketing team's headcount growth translating into units sold (productivity)? |
| `COSM_CHART-SAL-WAGES` | Line | 5 | `COSM_CHARTDAT!D31:BK38` | How is Sales & Marketing salary cost trending, broken out by role group? |
| `COSM_CHART-REVPERHEAD` | Line | 3 | `COSM_CHARTDAT!D24:BO28` | Revenue-per-sales-head trend — is sales productivity improving or declining? |
| `COGS_CHART-INVENTORY` | Line | 5 | `REV-COGS_CHARTDAT!D47:BK53` | Is working capital (inventory + AP) growing faster or slower than the business, i.e. is the cash-conversion posture improving? |
| `COGS_CHART_MARGIN` | Line | 3 | `REV-COGS_CHARTDAT!C26:BJ30` | Which revenue-bundle option (Option 1 ECS+License vs Option 2 ECS+Service) contributes more margin over time — should sales mix shift? |
| `REV_CHART-MONTH-SPREAD` | Line | 5 | `REV-COGS_CHARTDAT!C71:N76` | How seasonal is unit demand within a year (5-year forecast spread by calendar month)? |
| `REV_CHART-SEASONAL` | Line | 2 | `REV-COGS_CHARTDAT!C64:N67` | What's the underlying seasonality driver (housing-starts proxy) and its cumulative share of the year — the demand model's raw input, charted for sanity-check. |
| `REV_CHART-REVCHART` | Line | 5 (all 5 revenue sub-streams) | `REV-COGS_CHARTDAT!C5:BJ11` | Company Revenue Summary — which revenue stream is the primary growth driver? |
| `OPEX _CHART` | Line | 8 | `OPEX-CAPEX_CHARTDAT!C5:BJ15` | Operating Expense Summary — is G&A cost growing in line with the business or creeping independently? |
| `CAPEX_CHART` (+ duplicate `Chapter 9 Chart`) | **Bar+Line combo** | 3 | `OPEX-CAPEX_CHARTDAT!C21:BJ26` | How does capital spending compare to the depreciation being recognized — is the asset base growing (capex > depreciation) or shrinking? (Bar for CAPEX/Depreciation, line for a 3rd cumulative/ratio series — the only combo-chart pattern in the workbook, deliberately chosen because CAPEX is a discrete/lumpy series better shown as bars against a smooth depreciation line) |
| `Chart Example Chapter 9` (+ `STAFF CHART_Total FTE & Cost`, duplicated) | Line | 4 | `STAFF_CHARTDAT!C6:BJ11` | Company Total Headcount and Cost of Salaries & Wages — are hiring and payroll cost growing at the same rate? |
| `STAFF_CHART TOT HC` | Line | 5 (Executive, BizOps, Sales&Mkt, TechOps, Total) | `STAFF_CHARTDAT!C14:BJ20` | Company Total Headcount broken down by department — which department is driving headcount growth? |

## Chart-type pattern (per source-prompt §13)

- **Line** is used for every time-series metric in this workbook — 19 of 21 charts — reflecting the model's primary concern (trend over YR0-YR5/monthly), not point-in-time comparison.
- **Bar+Line combo** appears exactly once (`CAPEX_CHART`/`Chapter 9 Chart`), for the one series pair where a discrete/lumpy metric (CAPEX, spent in chunks) is compared against a smooth cumulative one (Depreciation) — the standard rationale for combo charts (per `dataviz` skill guidance: bars for discrete/comparative values, lines for continuous trend, combo when both appear together meaningfully).
- **No pie/donut, no waterfall, no heatmap** exist in the source Excel — despite `Revenue-COGS-Gross Margin` being an obvious waterfall candidate and cap-table ownership (`FIN-VALUE_CWS`) being an obvious pie/donut candidate, the original author didn't build them. **[INFERRED]** these are chart-type opportunities if this model were rebuilt as a UI, not something to literally copy — matches financial-app's own `fn-cf-001` (already uses a donut for bank-balance allocation) and `fn-cfo-001` (already uses a waterfall for ΔROE compare) showing the app's existing screens already made better chart-type choices than this reference Excel in those two cases.

## Duplicate charts (same series feed, different Chartsheet tab)

`CAPEX_CHART` / `Chapter 9 Chart` and `Chart Example Chapter 9` / `STAFF CHART_Total FTE & Cost` are pairs reading identical or near-identical series — [INFERRED] leftover course-authoring duplication (the workbook is a training file with example/exercise variants), not a distinct business need. Not a pattern worth reproducing.
