# 02 — Sheet Analysis (all 63 sheets)

Classification is based on live cell content read via openpyxl (row labels + formula sampling for
every sheet; full row-by-row dedup for the 8 full-depth sheets — see `03_FORMULA_REGISTRY.md`).
Type taxonomy: **Meta** (docs/nav, no model role), **Input/Assumption**, **Calculation**,
**Dashboard** (roll-up/mirror, mostly `=OtherSheet!Cell` links), **Chart-data staging**,
**Financial Statement**, **Valuation**, **Chart**.

## Meta sheets

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| Table of Contents | Alphabetical + sheet-order hyperlink index of all 63 sheets | Meta | none | none | 0 | 0 | none |
| NAMING | Legend: sheet code -> full worksheet name/description/type, plus a P&L/CF/BS/Investment "feeds" matrix | Meta | none | none | 0 | 0 | none |
| Chapter 11 Example | Teaching example: 3-round venture financing, build-up discount rate, NPV valuation, founder/investor dilution table | Input+Calc (standalone) | hardcoded cash-flow/discount-rate assumptions | ownership %, return multiples | 33 | 0 | none — self-contained |
| Chapter 10-12 Top Model | Teaching example: 2-month toy P&L -> indirect-method CF -> BS -> 5 ratios, fully worked | Input+Calc (standalone) | hardcoded sales/COGS/opex | Current Ratio, Quick Ratio, AR/Inventory/AP turnover, Profit Margin, ROE | 138 | 0 | none — self-contained |

## FIN module (financial statements, ratios, valuation) — full-depth sheets

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| FIN-P&L_CWS | Consolidated monthly P&L, 60 months + 5 annual columns; rolls up every module's revenue/cost lines | Financial Statement | STAFF_CWS, DEV_CWS, COSM_CWS, OPEX-M_CWS, REV-REVCALC_CWS | Net Revenue, Total Expense, Net Income, Cumulative Net Income | 4,494 | 0 | STAFF_CWS, DEV_CWS, COSM_CWS, OPEX-M_CWS, REV-REVCALC_CWS |
| FIN-CASHFLOW_CWS | Consolidated monthly indirect-method cash flow, with/without founder cash investment scenarios | Financial Statement | FIN-P&L_CWS, REV-AR_CWS, COGS-INVENTORY_CWS, CAPEX _CWS, FIN-VALUE_CWS | Net Cash from Operating/Investing/Financing, Cash Balance | 1,116 | 0 | FIN-P&L_CWS, REV-AR_CWS, COGS-INVENTORY_CWS, CAPEX _CWS, FIN-VALUE_CWS |
| FIN-BALANCE_CWS | Consolidated monthly balance sheet with a Y/N switch for "use investment forecast" cash source | Financial Statement | FIN-CASHFLOW_CWS, REV-AR_CWS, COGS-INVENTORY_CWS, CAPEX-FA_CWS | Total Assets, Total Liabilities, Total Equity (self-balancing) | 1,100 | 0 | FIN-CASHFLOW_CWS, REV-AR_CWS, COGS-INVENTORY_CWS, CAPEX-FA_CWS |
| FIN-VALUE_DB | Build-up-method discount-rate assumption panel (Rf + size premium + 15 named specific-risk factors) | Assumption/Input | hardcoded % assumptions | Summary Discount Rate (CAP RATE), per-round rate labels | 18 | 0 | referenced by FIN-VALUE_CWS |
| FIN-VALUE_CWS | NPV valuation of 3 funding rounds + founder/investor ownership-dilution cap table | Valuation | FIN-CASHFLOW_CWS, FIN-VALUE_DB | Round NPVs, ownership %, value/share, investor return multiples | 505 | 0 | FIN-CASHFLOW_CWS, FIN-VALUE_DB |
| FIN-STMT-ANALYSIS_DB | Read-only mirror of P&L/CF/BS + 6 headline ratios (Current, Quick, AR/Inv/AP turnover, Profit Margin, ROE) | Dashboard/KPI | FIN-P&L_CWS, FIN-CASHFLOW_CWS, FIN-BALANCE_CWS | 6 ratios + full 3-statement mirror | 599 | 0 | FIN-P&L_CWS, FIN-CASHFLOW_CWS, FIN-BALANCE_CWS |
| FIN-M-SCHEDULE_DB | Product/company milestone master schedule (dates only — Startup, Proof of Product/Market/Scale, hardware/software release gates) | Input (static dates) | none (hardcoded dates) | none — reference only | 0 | 0 | none |
| FIN_CHARTDAT | Chart-data staging for the 3 FIN chartsheets (headcount, sales, tech-ops cost, cash curves) | Chart-data staging | STAFF_CWS, REV-REVCALC_CWS, DEV_CWS, FIN-P&L_CWS, FIN-CASHFLOW_CWS | series feeding 3 chartsheets | 1,696 | 0 | STAFF_CWS, REV-REVCALC_CWS, DEV_CWS, FIN-P&L_CWS, FIN-CASHFLOW_CWS |
| FIN_CHART-Cash Curve Monthly | "Monthly Profit and Loss and Cash Flow" | Chart (LineChart) | FIN_CHARTDAT rows 49-50 | visual | — | 1 | FIN_CHARTDAT |
| FIN_CHART-NO-INVEST | "Cash Curve With No Investment" | Chart (LineChart) | FIN_CHARTDAT rows 42-45 | visual | — | 1 | FIN_CHARTDAT |
| FIN_CHART-YES-INVEST | "Cash Curve with Investment" | Chart (LineChart) | FIN_CHARTDAT rows 55-59 | visual | — | 1 | FIN_CHARTDAT |

## REV module (revenue forecast, AR)

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| REV-SALES-FCAST_CWS | Top-level unit sales forecast: Total Housing Starts x %Smart Homes x Yearly Target = Sales Target, spread by seasonal monthly %; 5-year model-input feed | Input/Assumption | hardcoded housing-starts data, target %, seasonal spread % | monthly unit sales by year 1-5 | 110 | 0 | none (root driver) |
| REV-REVCALC_CWS | Unit price x volume -> hardware sale revenue, COGS, gross margin; plus software license/maintenance and service revenue | Calculation | REV-SALES-FCAST_CWS (indirectly), COGS-PRICE-MARGIN_CWS, REV-REC-MAINT_CWS | Total Revenue, Net Revenue, Gross Margin $/% | 1,340 | 0 | COGS-PRICE-MARGIN_CWS, REV-REC-MAINT_CWS |
| REV-REC-MAINT_CWS | Recurring service revenue + software maintenance, modeled per sales-cohort-month (subscription decay/accrual by month-of-life) | Calculation | REV-REVCALC_CWS unit counts, COGS-PRICE-MARGIN_CWS pricing | monthly recurring/maintenance revenue by cohort | 990 | 0 | REV-REVCALC_CWS, COGS-PRICE-MARGIN_CWS |
| REV-AR_CWS | Accounts-receivable roll-forward (beginning + additions - collections = ending) | Calculation | REV-REVCALC_CWS (Total Sales) | AR balance, change in AR | 403 | 0 | REV-REVCALC_CWS |
| REV_DB | Revenue summary dashboard, yearly roll-up mirror of REV-REVCALC_CWS | Dashboard | REV-REVCALC_CWS | annual revenue/COGS/margin summary | 199 | 0 | REV-REVCALC_CWS |
| REV-COGS_CHARTDAT | Chart-data staging: revenue summary, cumulative P&L, contribution to margin, inventory | Chart-data staging | REV-REVCALC_CWS, FIN-P&L_CWS, COGS_DB, COGS-INVENTORY_CWS | series for 5 chartsheets | 1,682 | 0 | REV-REVCALC_CWS, FIN-P&L_CWS, COGS_DB, COGS-INVENTORY_CWS |
| REV_CHART-REV-HC | Untitled — revenue series | Chart (LineChart) | FIN_CHARTDAT!B22 | visual | — | 1 | FIN_CHARTDAT |
| REV_CHART-MONTH-SPREAD | "Sales Units Forecast Spread by Month" | Chart (LineChart) | REV-SALES-FCAST_CWS via REV-COGS_CHARTDAT | visual | — | 1 | REV-COGS_CHARTDAT |
| REV_CHART-SEASONAL | "Monthly Housing Starts (Past 5 Years)" | Chart (LineChart) | REV-SALES-FCAST_CWS | visual | — | 1 | REV-SALES-FCAST_CWS |
| REV_CHART-REVCHART | "Company Revenue Summary" | Chart (LineChart) | REV-COGS_CHARTDAT | visual | — | 1 | REV-COGS_CHARTDAT |

## COGS module (inventory, pricing, margin)

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| COGS-INVENTORY_CWS | Yearly + monthly inventory roll-forward (units and $) and inventory-driven accounts-payable roll-forward | Calculation | REV-REVCALC_CWS (forecast units), COGS-PRICE-MARGIN_CWS (unit cost) | Ending Inventory, AP balance, change in payables | 1,242 | 0 | REV-REVCALC_CWS, COGS-PRICE-MARGIN_CWS |
| COGS-PRICE-MARGIN_CWS | Per-year product pricing (hardware list price, software/services options) and gross-margin-by-option calc | Input/Assumption | hardcoded list prices, discount %, service-acceptance % | list/net price, $ margin, % margin per year (YR1-5) | 187 | 0 | none (root pricing driver) |
| COGS_DB | Contribution-to-margin analysis by sales option (Option 1 ECS+LS vs Option 2 ECS+ES), yearly + monthly | Dashboard | STAFF_CWS (headcount), COGS-PRICE-MARGIN_CWS | Gross Margin $/%, Contribution to Margin by option | 2,943 | 0 | STAFF_CWS, COGS-PRICE-MARGIN_CWS |
| COGS_CHART-INVENTORY | "Yearly Inventory and AP Balance" | Chart (LineChart) | REV-COGS_CHARTDAT rows 49-53 | visual | — | 1 | REV-COGS_CHARTDAT |
| COGS_CHART_MARGIN | "Total Contribution to Margin by Sales Option" | Chart (LineChart) | REV-COGS_CHARTDAT rows 28-30 | visual | — | 1 | REV-COGS_CHARTDAT |

## COSM module (Cost of Sales & Marketing, incl. bonus/trip)

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| COSM_CWS | Marketing expense, direct sales expense, CRM & tech support, trip costs, capital requirements | Calculation | hardcoded per-line cost assumptions, COSM-TRIPPLAN_CWS | Total Sales & Marketing Costs | 366 | 0 | COSM-TRIPPLAN_CWS |
| COSM-BONUS_CWS | Bonus pool (executive) + commission plan (sales) allocation, headcount-weighted | Calculation | STAFF_CWS headcount, REV-REVCALC_CWS revenue basis | per-role bonus/commission $ | 2,042 | 0 | STAFF_CWS, REV-REVCALC_CWS |
| COSM-TRIPCALC_CWS | Per-trip-type cost assumptions (airfare/lodging/per-diem/rental car x trip days) for 5 trip categories | Input/Assumption | hardcoded lodging/per-diem/car rates, airfare | Total Trip Cost per trip-type | 20 | 0 | none (root driver) |
| COSM-TRIPPLAN_CWS | Full trip plan: trip count by role x month x trip-type, cost = STAFF_CWS headcount x COSM-TRIPCALC_CWS unit cost | Calculation | STAFF_CWS headcount, COSM-TRIPCALC_CWS unit costs | monthly trip cost by department | 7,984 | 0 | STAFF_CWS, COSM-TRIPCALC_CWS |
| COSM_DB | Sales & marketing dashboard: headcount, compensation, opex roll-up | Dashboard | STAFF_CWS, COSM_CWS | Sales & Marketing Total ($ and headcount) | 4,813 | 0 | STAFF_CWS, COSM_CWS |
| COSM_CHARTDAT | Chart-data staging: headcount/units-sold, salaries & wages, revenue-per-head | Chart-data staging | COSM_DB, FIN-P&L_CWS, REV-REVCALC_CWS | series for 3 chartsheets | 1,515 | 0 | COSM_DB, FIN-P&L_CWS, REV-REVCALC_CWS |
| COSM_CHART-HC-UNITSSOLD | "SALES & MKT HEADCOUNT AND UNITS SOLD" | Chart (LineChart) | COSM_CHARTDAT | visual | — | 1 | COSM_CHARTDAT |
| COSM_CHART-SAL-WAGES | "COSM-SALARIES & WAGES" | Chart (LineChart) | COSM_CHARTDAT rows 33-38 | visual | — | 1 | COSM_CHARTDAT |
| COSM_CHART-REVPERHEAD | Untitled — revenue-per-headcount | Chart (LineChart) | COSM_CHARTDAT rows 26-28 | visual | — | 1 | COSM_CHARTDAT |

## DEV module (Cost of Product Development)

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| DEV_CWS | IT / Systems Integration / Software Dev / Hardware & Manufacturing / Test Engineering opex, itemized (software licenses, hardware, maintenance, training) | Calculation | hardcoded per-line cost assumptions, COSM-TRIPPLAN_CWS (trips) | Total Tech Ops cost by sub-department | 490 | 0 | COSM-TRIPPLAN_CWS |
| DEV_DB | Product-development dashboard: headcount (IT Director...Test Engineer II roles), compensation, opex/capex roll-up | Dashboard | STAFF_CWS, DEV_CWS, REV_DB | Total Headcount, Total Employee Costs, Total Operating Budget | 12,966 | 0 | STAFF_CWS, DEV_CWS, REV_DB |
| DEV_CHARTDAT | Chart-data staging: operating expense by sub-department | Chart-data staging | DEV_DB | series for DEV chartsheets | 420 | 0 | DEV_DB |
| DEV_CHART-Operating Expense | "DEV_CHART-Operating Expensee" (source typo) | Chart (LineChart) | DEV_CHARTDAT rows 7-12 | visual | — | 1 | DEV_CHARTDAT |
| DEV_CHART-TECHOPS-COST | Untitled — tech-ops headcount & department cost | Chart (LineChart) | FIN_CHARTDAT rows 30, 34-38 | visual | — | 1 | FIN_CHARTDAT |
| DEV_CHART-HC-DEPTCOST | Untitled — tech-ops dept cost | Chart (LineChart) | FIN_CHARTDAT row 30 | visual | — | 1 | FIN_CHARTDAT |

## OPEX module

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| OPEX _CWS  | Headcount-driven phone/computer/workspace cost calc (per-employee unit cost x headcount by department) | Calculation | STAFF_CWS headcount, STAFFPLAN_CWS | Phone/Computer/Workspace/Furniture expense | 1,636 | 0 | STAFF_CWS, STAFFPLAN_CWS |
| OPEX-M_CWS | Monthly general OPEX: rent (from OPEX _CWS), phone, office & admin, accounting, legal, licenses, sales/use tax, depreciation (from CAPEX-DEP_CWS) | Calculation | OPEX _CWS, CAPEX-DEP_CWS, hardcoded monthly-escalation assumptions | Total Expense (monthly opex) | 1,272 | 0 | OPEX _CWS, CAPEX-DEP_CWS |
| OPEX-Y_DB  | Yearly OPEX dashboard, mirror/roll-up of OPEX-M_CWS | Dashboard | OPEX-M_CWS | annual opex by category | 139 | 0 | OPEX-M_CWS |
| OPEX-CAPEX_CHARTDAT  | Chart-data staging: operating expense summary + capex/depreciation | Chart-data staging | OPEX-M_CWS, CAPEX _CWS, CAPEX-DEP_CWS | series for OPEX/CAPEX chartsheets | 795 | 0 | OPEX-M_CWS, CAPEX _CWS, CAPEX-DEP_CWS |
| OPEX _CHART | "OPERATING EXPENSE SUMMARY" | Chart (LineChart) | OPEX-CAPEX_CHARTDAT rows 8-16 | visual | — | 1 | OPEX-CAPEX_CHARTDAT |

## CAPEX module

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| CAPEX _CWS  | Capital plan by department (facilities, marketing/sales, IT, systems integration, software dev, hardware dev, test engineering) | Calculation | DEV_CWS, OPEX _CWS, COSM_CWS, hardcoded per-item costs | Total Capital Plan by month | 1,174 | 0 | DEV_CWS, OPEX _CWS, COSM_CWS |
| CAPEX-FA_CWS  | Fixed-asset roll-forward: beginning + CAPEX - depreciation = ending; net fixed assets | Calculation | CAPEX _CWS, CAPEX-DEP_CWS | Net Fixed Assets by month | 476 | 0 | CAPEX _CWS, CAPEX-DEP_CWS |
| CAPEX-FA_DB  | Capital plan and fixed-assets dashboard, mirror of CAPEX _CWS + CAPEX-FA_CWS | Dashboard | CAPEX _CWS, CAPEX-FA_CWS | fixed-asset summary | 170 | 0 | CAPEX _CWS, CAPEX-FA_CWS |
| CAPEX-DEP_CWS  | Straight-line depreciation schedule: each CAPEX item depreciated over 60 months from purchase month | Calculation | CAPEX _CWS (monthly capex), 60-month useful-life assumption | monthly + cumulative depreciation | 2,023 | 0 | CAPEX _CWS |
| CAPEX_CHART | "Company Capital Expenditures and Depreciation" | Chart (BarChart) | OPEX-CAPEX_CHARTDAT rows 24-27 | visual | — | 1 | OPEX-CAPEX_CHARTDAT |

## STAFF module

| Sheet | Purpose | Type | Inputs | Outputs | Formulas | Charts | Dependencies |
|---|---|---|---|---|---|---|---|
| STAFF_CWS | Per-role monthly headcount, salary (employee) / hourly rate (consultant), tax, benefits, 401k for every named role across Exec/Biz Ops/Sales&Mkt/Tech Ops | Calculation | hardcoded per-role annual salary/hourly rate, STAFFPLAN_CWS ramp/adjustment factors, TESTOFRANGE | monthly $ cost and FTE count per role, aggregated to department | 16,867 | 0 | STAFFPLAN_CWS, TESTOFRANGE |
| STAFFPLAN_CWS | Headcount ramp plan (hiring-month gating) + salary-adjustment factors (e.g. 0.6 for early-stage roles) by function | Input/Assumption | hardcoded ramp %/factors, STAFF_CWS role references | Executive/Biz Ops/Sales&Mkt/Tech Ops FTE totals | 538 | 0 | STAFF_CWS (circular summary reference) |
| STAFF_DB | Staff executive dashboard: FTE, salary & wages, taxes (% of wages), benefits (% of wages), total payroll expense, by department | Dashboard | STAFF_CWS | Total FTE, Total Payroll Expense | 277 | 0 | STAFF_CWS |
| STAFF_CHARTDAT | Chart-data staging: total FTE/cost, headcount by department | Chart-data staging | STAFF_CWS | series for 2 STAFF chartsheets | 544 | 0 | STAFF_CWS |
| Chart Example Chapter 9 | Untitled teaching-chapter example chart | Chart (LineChart) | (teaching, standalone) | visual | — | 1 | none |
| STAFF CHART_Total FTE & Cost | "Company Total Headcount and Cost of Salaries & Wages" | Chart (LineChart) | STAFF_CHARTDAT row 8 | visual | — | 1 | STAFF_CHARTDAT |
| STAFF_CHART TOT HC | "Company Total Headcount" | Chart (LineChart) | STAFF_CHARTDAT rows 16-19 | visual | — | 1 | STAFF_CHARTDAT |
| Chapter 9 Chart | Untitled teaching-chapter example (BarChart) | Chart (BarChart) | (teaching, standalone) | visual | — | 1 | none |

## Totals cross-check

42 worksheets + 21 chartsheets = 63. Formula-cell sum across the 42 worksheets = 75,322 (matches
`wb_inventory.txt`'s scan total). Chartsheets carry 0 worksheet-style formula cells by definition —
their "formulas" are chart series references, catalogued in `07_CHART_REGISTRY.md`.
