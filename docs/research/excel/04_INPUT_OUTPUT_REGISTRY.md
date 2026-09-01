# 04 — Input/Output Registry (full-depth sheets)

Scope: the 8 full-depth sheets. "Source" names the sheet that actually holds the number (for
derived items, the calculation; for user-entered items, the literal cell). "Frequency" is the
native grain in the workbook (monthly columns E:BL, or annual roll-up columns).

## FIN-P&L_CWS

| Variable | Type | Unit | Frequency | Source | Entered / Derived | Required / Optional |
|---|---|---|---|---|---|---|
| Total Headcount | Integer | count | monthly | `=STAFF_CWS!G559` | Derived | Required |
| Unit Sales | Integer | units | monthly | `='REV-REVCALC_CWS'!D6` | Derived | Required |
| Product Revenue | Currency | $ | monthly | `='REV-REVCALC_CWS'!D10` | Derived | Required |
| Cost of Goods Sold | Currency | $ | monthly | `='REV-REVCALC_CWS'!D19` | Derived | Required |
| Gross Margin % | Percentage | % | monthly | `=Gross Margin $/Revenue` | Derived | Required |
| Software Revenue / Maintenance Revenue | Currency | $ | monthly | `='REV-REVCALC_CWS'!D34,D35` | Derived | Optional (0 in sample data) |
| Service Set-Up / Recurring Service Revenue | Currency | $ | monthly | `='REV-REVCALC_CWS'!D38,D39` | Derived | Optional |
| Net Revenue | Currency | $ | monthly | sum of 3 revenue streams | Derived | Required |
| Total Marketing / Direct Sales / CRM&Tech / Trip cost | Currency | $ | monthly | `=COSM_CWS!*` | Derived | Required |
| Total IT / Systems Integration / SW Dev / HW&Mfg / Test Eng / Tech Ops Trips | Currency | $ | monthly | `=DEV_CWS!*` | Derived | Required |
| Salaries Wages Bonus & Commission (4 depts) | Currency | $ | monthly | `=STAFF_CWS!G212` etc. | Derived | Required |
| Consulting Fees (4 depts) | Currency | $ | monthly | `=STAFF_CWS!G214` etc. | Derived | Optional |
| Payroll Tax / Health Insurance / 401K | Currency | $ | monthly | 4-way sum of `STAFF_CWS` department sub-totals | Derived | Required |
| Rent / Phone (4 lines) / Office & Admin (4 lines) | Currency | $ | monthly | `='OPEX-M_CWS'!E*` | Derived | Required |
| Accounting & Other (3 lines) / Legal (3 lines) | Currency | $ | monthly | `='OPEX-M_CWS'!E*` | Derived | Optional |
| Licenses and Permits / Sales and Use Taxes | Currency | $ | monthly | `='OPEX-M_CWS'!E*` | Derived | Optional |
| Depreciation | Currency | $ | monthly | `='OPEX-M_CWS'!E38` (sourced from CAPEX-DEP_CWS) | Derived | Required |
| Total Expense | Currency | $ | monthly | 11-term sum | Derived | Required |
| **Net Income** | Currency | $ | monthly | Net Revenue − Total Expense | Derived | Required (key output) |
| Cumulative Net Income | Currency | $ | monthly, running | prior cumulative + current Net Income | Derived | Required |
| Annual roll-up (all above) | Currency/Integer | $/units | annual (5 yrs) | `=SUM(monthly range)` | Derived | Required |

## FIN-CASHFLOW_CWS

| Variable | Type | Unit | Frequency | Source | Entered / Derived | Required / Optional |
|---|---|---|---|---|---|---|
| Net Income | Currency | $ | monthly | `='FIN-P&L_CWS'!D207` | Derived | Required |
| Depreciation (add-back) | Currency | $ | monthly | `='FIN-P&L_CWS'!D203` | Derived | Required |
| (Increase) decrease in A/R | Currency | $ | monthly | `='REV-AR_CWS'!C20*-1` | Derived | Required |
| (Increase) decrease in Inventory | Currency | $ | monthly | `='COGS-INVENTORY_CWS'!C43*-1` | Derived | Required |
| Increase (decrease) in AP | Currency | $ | monthly | `='COGS-INVENTORY_CWS'!C70` | Derived | Required |
| Total Adjustments | Currency | $ | monthly | sum of 4 adjustment lines | Derived | Required |
| **Net Cash from Operating Activities** | Currency | $ | monthly | Net Income + Adjustments | Derived | Required (key output) |
| Purchase of Capital Assets | Currency | $ | monthly | `='CAPEX _CWS '!E40*-1` | Derived | Required |
| **Net Cash used in Investing Activities** | Currency | $ | monthly | = Purchase of Capital Assets | Derived | Required (key output) |
| Stockholders Contribution | Currency | $ | monthly | `='FIN-VALUE_CWS'!C13` | Derived | Required |
| **Net Increase (Decrease) in Cash** | Currency | $ | monthly | Operating + Investing + Financing | Derived | Required (key output) |
| Cash Balance Beg/End of Period | Currency | $ | monthly, roll-forward | prior End = current Beg | Derived | Required |
| "No cash investment" scenario Stockholders Contribution | Currency | $ | monthly | hardcoded `0` | **Entered** (scenario switch) | Required for scenario |
| Cumulative Stockholders Contribution | Currency | $ | monthly, running | running sum | Derived | Optional |

## FIN-BALANCE_CWS

| Variable | Type | Unit | Frequency | Source | Entered / Derived | Required / Optional |
|---|---|---|---|---|---|---|
| "USE INVESTMENT FORECAST?" switch (`D42`) | Text (Y/N) | flag | one-time | manual cell | **Entered** | Required (drives Cash & Stockholders Contribution formulas) |
| Cash | Currency | $ | monthly | `=IF(D42="Y",CF!C58,CF!C70)` | Derived | Required |
| Accounts Receivable | Currency | $ | monthly | `='REV-AR_CWS'!C19` | Derived | Required |
| Inventory | Currency | $ | monthly | `='COGS-INVENTORY_CWS'!C48` | Derived | Required |
| **Total Current Assets** | Currency | $ | monthly | sum of 3 lines | Derived | Required (key output) |
| Fixed Assets | Currency | $ | monthly | `='CAPEX-FA_CWS '!C19` | Derived | Required |
| Accumulated Depreciation | Currency | $ | monthly | `='CAPEX-FA_CWS '!C22` | Derived | Required |
| **Total Assets** | Currency | $ | monthly | Total Current + Total Property & Equipment | Derived | Required (key output) |
| Accounts Payable | Currency | $ | monthly | `='COGS-INVENTORY_CWS'!C69` | Derived | Required |
| **Total Liabilities** | Currency | $ | monthly | Current + Long-Term | Derived | Required (key output) |
| Stockholders Contribution | Currency | $ | monthly | scenario-switch link to Cash Flow | Derived | Required |
| Retained Earnings | Currency | $ | monthly, running | prior RE + prior Net Income | Derived | Required |
| Net Income (period) | Currency | $ | monthly | `='FIN-CASHFLOW_CWS'!C35` | Derived | Required |
| **Total Equity** | Currency | $ | monthly | sum of 3 lines | Derived | Required (key output) |
| **Total Liabilities & Equity** | Currency | $ | monthly | Total Equity + Total Liabilities | Derived | Required (key output — should equal Total Assets, no explicit check cell) |

## FIN-VALUE_DB (build-up discount rate)

| Variable | Type | Unit | Frequency | Source | Entered / Derived | Required / Optional |
|---|---|---|---|---|---|---|
| Rate of Return for a Risk-Free Security | Percentage | % | static, per model run | literal `0.06` | **Entered** | Required |
| Risk premium for small size | Percentage | % | static | literal `0.10` | **Entered** | Required |
| Founder Risk | Percentage | % | static | literal `0.02` | **Entered** | Optional (0 allowed) |
| Capital Risk | Percentage | % | static | literal `0.05` | **Entered** | Optional |
| Technology Risk (5 sub-factors: Team, HW Design, Embedded SW, Compliance, App SW) | Percentage | % each | static | literals `0.05/0.05/0.03/0.05/0.02` | **Entered** | Optional |
| Value Proposition risk | Percentage | % | static | literal `0.05` | **Entered** | Optional |
| Manufacturing risk (4 sub-factors) | Percentage | % each | static | literals `0.05/0.025/0.025/0.01` | **Entered** | Optional |
| Market Risk (8 sub-factors, incl. 2 negative adjustments for Government and Complementary Products) | Percentage | % each | static | literals ranging `-0.05` to `0.075` | **Entered** | Optional |
| **Summary Discount Rate (CAP RATE)** | Percentage | % | static, per round (3 columns) | `=SUM(C12:C40)` | Derived | Required (key output — feeds `FIN-VALUE_CWS` NPV) |

## FIN-VALUE_CWS (NPV valuation & cap table)

| Variable | Type | Unit | Frequency | Source | Entered / Derived | Required / Optional |
|---|---|---|---|---|---|---|
| Discount Rate (per round) | Percentage | % | per round (3 rounds) | `='FIN-VALUE_DB'!C41/D41/E41` | Derived | Required |
| **Round NPV** (First Round / Second Round / Exit) | Currency | $ | per round | `=NPV(rate/12, monthly cash flows)` | Derived | Required (key output) |
| Investment $ | Currency | $ | per round | derived from modeled cash shortfall | Derived | Required |
| **Implied ownership %** | Percentage | % | per round | Investment / Round NPV | Derived | Required (key output) |
| Founder 1 / Founder 2 split | Percentage | % | one-time | literal 50/50 (`C13/2` each) | **Entered** (assumption) | Required |
| Company Value (per round) | Currency | $ | per round | prior round's NPV | Derived | Required |
| Shares Issued (per party, per round) | Integer | shares | per round | algebraic dilution formula | Derived | Required |
| Value Per Share | Currency | $/share | per round | Company Value / Total Shares | Derived | Required |
| Total Ownership check | Percentage | % | per round | `=SUM(all parties)` (should = 100%) | Derived | Required (internal check) |
| Exit Valuation | Currency | $ | one-time | Exit-round NPV | Derived | Required |
| Per-party Exit Value | Currency | $ | one-time | Exit Valuation x diluted ownership % | Derived | Required (key output) |
| Per-party Return Multiple (X) | Number | x | one-time | Exit Value / Original Investment | Derived | Required (key output) |
| Total Invested | Currency | $ | one-time | sum of all 4 parties | Derived | Optional |

## FIN-STMT-ANALYSIS_DB (ratio dashboard)

| Variable | Type | Unit | Frequency | Source | Entered / Derived | Required / Optional |
|---|---|---|---|---|---|---|
| Current Ratio | Number | x | monthly (5 sample cols) | `=CurrentAssets/CurrentLiab` | Derived | Required (key output) |
| Quick (Acid-Test) Ratio | Number | x | monthly | `=(Cash+AR)/CurrentLiab` | Derived | Required (key output) |
| Accounts Receivable Turnover | Number | x | monthly | `=Revenue/AR` (or avg-AR) | Derived | Required (key output) |
| Inventory Turnover | Number | x | monthly | `=COGS/AvgInventory` | Derived | Required (key output) |
| Accounts Payable Turnover | Number | x | monthly | `=COGS/AvgAP` | Derived | Required (key output) |
| Profit Margin | Percentage | % | monthly | `=NetIncome/Revenue` | Derived | Required (key output) |
| Return on Equity | Percentage | % | monthly | `=NetIncome/AvgEquity` | Derived | Required (key output) |
| Full P&L/CF/BS mirror (100+ lines) | Currency | $ | monthly | direct link to source statement | Derived (pass-through) | Required (display only) |

## Cross-cutting observation

**Every genuinely user-entered input in these 8 sheets lives in `FIN-VALUE_DB`** (the 18 build-up
discount-rate percentages) plus two structural switches (`FIN-BALANCE_CWS!D42` Y/N, and the
founders' 50/50 split in `FIN-VALUE_CWS`). Everything else in the 8 full-depth sheets is **derived**
— sourced from a module calc worksheet or computed by summation/ratio. The workbook's true
"assumption surface" (hardcoded numbers a user would actually tune) lives in the 30 structural-only
sheets (`STAFF_CWS` salaries, `REV-SALES-FCAST_CWS` housing-starts %, `COGS-PRICE-MARGIN_CWS` list
prices, `COSM-TRIPCALC_CWS` per-diems, etc.) — catalogued at a coarser grain in
`05_ASSUMPTION_REGISTRY.md`.
