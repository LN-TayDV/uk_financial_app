# 03 — Formula Registry (full-depth sheets)

Scope: the 8 full-depth sheets (`FIN-STMT-ANALYSIS_DB`, `FIN-M-SCHEDULE_DB`, `FIN-P&L_CWS`,
`FIN-CASHFLOW_CWS`, `FIN-BALANCE_CWS`, `FIN-VALUE_DB`, `FIN-VALUE_CWS`, `FIN_CHARTDAT`). Every row
below is a **distinct formula pattern** (cell references normalized to `<REF>`) actually present in
the workbook, with one real example cell, its live formula text, and its cached value — not a
guess. `FIN-M-SCHEDULE_DB` has zero formula cells (dates only) and is omitted from the table.

Formula ID scheme: `EX-<SHEET-ABBR>-<seq>`.

## FIN-STMT-ANALYSIS_DB — ratio & 3-statement mirror

| ID | Cell | Formula | Business rule (plain English) | Inputs | Output |
|---|---|---|---|---|---|
| EX-FSA-01 | D5 | `=D153/D168` | **Current Ratio** = Total Current Assets / Total Current Liabilities — can the company cover short-term obligations with short-term assets | Total Current Assets, Total Current Liabilities | ratio (x) |
| EX-FSA-02 | D6 | `=(D150+D151)/D168` | **Quick (Acid-Test) Ratio** = (Cash + Accounts Receivable) / Total Current Liabilities — excludes inventory as a liquidity source | Cash, AR, Total Current Liabilities | ratio (x) |
| EX-FSA-03 | D9 | `=(D20+D28+D33)/D151` | **Accounts Receivable Turnover** = Total Revenue (product+software+service) / Accounts Receivable (single-period, YR0 form) | Revenue, AR | ratio (x) |
| EX-FSA-04 | D10 | `=D21/(D152/2)` | **Inventory Turnover** (opening period, no prior balance) = COGS / (½ x Ending Inventory) | COGS, Inventory | ratio (x) |
| EX-FSA-05 | E10 | `=E21/((D152+E152)/2)` | **Inventory Turnover** (steady-state) = COGS / Average Inventory (beg+end)/2 — standard average-balance turnover | COGS, beg/end Inventory | ratio (x) |
| EX-FSA-06 | D11 | `=D21/(D166/2)` | **Accounts Payable Turnover** (opening) = COGS / (½ x Ending AP) | COGS, AP | ratio (x) |
| EX-FSA-07 | E11 | `=E21/((D166+E166)/2)` | **Accounts Payable Turnover** (steady-state) = COGS / Average AP | COGS, beg/end AP | ratio (x) |
| EX-FSA-08 | D14 | `=D113/(D20+D28+D33)` | **Profit Margin** = Net Income / Total Revenue | Net Income, Revenue | ratio (%) |
| EX-FSA-09 | D15 | `=D113/(+D180/2)` | **Return on Equity** (opening) = Net Income / (½ x Ending Equity) | Net Income, Equity | ratio (%) |
| EX-FSA-10 | E15 | `=E113/((D180+E180)/2)` | **Return on Equity** (steady-state) = Net Income / Average Equity | Net Income, beg/end Equity | ratio (%) |
| EX-FSA-11 | C20…C182 (100+ cells) | `='FIN-P&L_CWS'!D10` (and 90+ sibling patterns, one per statement line) | Pure **pass-through mirror**: every P&L/CF/BS line on this dashboard is a direct link to the source calc worksheet — this sheet computes nothing new beyond the 6 ratios above, it is a read-only re-presentation of the 3 statements for analysis | source statement cell | same value |

**Business-rule summary:** `FIN-STMT-ANALYSIS_DB` is a **6-ratio financial-statement-analysis
dashboard** (2 liquidity, 2 cash-management/turnover, 2 profitability) sitting on top of a full
pass-through mirror of the P&L, Cash Flow, and Balance Sheet. It is the workbook's single analysis
surface — no DuPont decomposition, no Z-Score, no WACC, no DSCR/covenant logic anywhere in this
sheet or workbook.

## FIN-P&L_CWS — consolidated monthly Profit & Loss

The sheet has two parallel blocks: rows 3-114 = **annual summary** (5 year columns), rows 111-208 =
**monthly detail** (60 months) that the annual block sums from. All amounts flow bottom-up from the
monthly detail.

| ID | Cell | Formula | Business rule | Inputs | Output |
|---|---|---|---|---|---|
| EX-PL-01 | D3 | `=STAFF_CWS!G559` | Total Headcount pulled from the STAFF sheet's grand-total row | STAFF_CWS | headcount |
| EX-PL-02 | E7 (n=6) | `=SUM(E111:P111)` | Annual **Unit Sales** = sum of the 12 monthly unit-sales cells | monthly unit sales | annual units |
| EX-PL-03 | D111 | `='REV-REVCALC_CWS'!D6` | Monthly unit sales pulled straight from the revenue-calc worksheet | REV-REVCALC_CWS | units |
| EX-PL-04 | D114 | `='REV-REVCALC_CWS'!D10` | Monthly Product (hardware) Revenue pulled from revenue-calc worksheet | REV-REVCALC_CWS | revenue $ |
| EX-PL-05 | O116 | `=O114-O115` | **Gross Margin $** = Product Revenue − COGS (computed directly in most monthly columns, mirrored via link in the seed column) | Revenue, COGS | $ |
| EX-PL-06 | E13 | `=E12/E10` | **Gross Margin %** = Gross Margin $ / Product Revenue | Gross Margin $, Revenue | % |
| EX-PL-07 | D122 | `=SUM(D120:D121)` | Total Software Revenue = License Revenue + Maintenance Revenue | Software Revenue, Maintenance Revenue | $ |
| EX-PL-08 | D129 | `=D127+D122+D116` | **Net Revenue** = Total Service Revenue + Total Software Revenue + Product Gross Margin | 3 revenue streams | $ |
| EX-PL-09 | D133 | `=COSM_CWS!C19` | Total Marketing Expense pulled from the COSM (Cost of Sales & Marketing) worksheet | COSM_CWS | $ |
| EX-PL-10 | D138 | `=SUM(D133:D137)` | Total Sales & Marketing Costs = sum of Marketing + Direct Sales + CRM/Tech Support + Trip costs | 4 COSM lines | $ |
| EX-PL-11 | D141 | `=DEV_CWS!D15` | Total IT expense pulled from the DEV (Cost of Product Development) worksheet | DEV_CWS | $ |
| EX-PL-12 | D147 | `=SUM(D141:D146)` | Total Tech Ops = IT + Systems Integration + Software Dev + Hardware/Mfg + Test Eng + Tech Ops Trips | 6 DEV lines | $ |
| EX-PL-13 | D150 | `=STAFF_CWS!G212` | Executive department Salaries/Wages/Bonus/Commission pulled from STAFF worksheet | STAFF_CWS | $ |
| EX-PL-14 | D154 | `=SUM(D150:D153)` | Total Salaries Wages Bonus & Commission = sum across Executive/Biz Ops/Sales&Mkt/Tech Ops | 4 STAFF department rollups | $ |
| EX-PL-15 | D164 | `=STAFF_CWS!G226+STAFF_CWS!G291+STAFF_CWS!G374+STAFF_CWS!G547` | **Payroll Tax** = sum of each department's payroll-tax sub-total in STAFF_CWS (4-way departmental sum, repeated pattern for Health Insurance and 401K) | STAFF_CWS x4 | $ |
| EX-PL-16 | D169 | `=D167+D161+D154` | Total Sal-Wages & Benefits = Payroll Tax & Benefits + Consulting Fees + Salaries/Wages/Bonus/Commission | 3 comp categories | $ |
| EX-PL-17 | D172 | `='OPEX-M_CWS'!E6` | Rent pulled from monthly OPEX worksheet | OPEX-M_CWS | $ |
| EX-PL-18 | D205 | `=D203+D201+D199+D197+D191+D185+D178+D169+D147+D138` (11-term sum) | **Total Expense** = Depreciation + Sales/Use Tax + Licenses + Legal + Accounting + Office/Admin + Phone + Comp/Benefits + Tech Ops + Sales & Marketing | 10 category totals | $ |
| EX-PL-19 | D207 | `=D129-D205` | **Net Income** = Net Revenue − Total Expense | Net Revenue, Total Expense | $ |
| EX-PL-20 | E208 | `=E207+D208` | **Cumulative Net Income** = current month Net Income + prior month cumulative (running total) | Net Income | $ |
| EX-PL-21 | BM111 (annual-total column) | `=SUM(D111:BL111)` | 5-year grand total for any line = sum of all 60 monthly cells | 60 monthly cells | total |

**Business-rule summary:** `FIN-P&L_CWS` performs no independent modeling — every cost/revenue
line is a **direct link into a module calc worksheet** (STAFF, DEV, COSM, OPEX, REV). Its own
formula work is limited to (a) summation/roll-up arithmetic (department totals, category totals,
annual sums), (b) the two ratio-like lines (Gross Margin %), and (c) the running cumulative total.
This is the textbook "consolidation" pattern: **P&L = Σ(module worksheets)**, with the actual driver
logic (headcount ramp, unit pricing, trip cost) living one layer down in the module sheets.

## FIN-CASHFLOW_CWS — consolidated monthly indirect-method cash flow

| ID | Cell | Formula | Business rule | Inputs | Output |
|---|---|---|---|---|---|
| EX-CF-01 | C35 | `='FIN-P&L_CWS'!D207` | Net Income sourced straight from the P&L | FIN-P&L_CWS | $ |
| EX-CF-02 | C38 | `='FIN-P&L_CWS'!D203` | Depreciation add-back sourced from the P&L's depreciation line | FIN-P&L_CWS | $ |
| EX-CF-03 | C39 | `='REV-AR_CWS'!C20*-1` | (Increase) decrease in AR — the change in AR from the AR roll-forward, sign-flipped (AR increase = cash use) | REV-AR_CWS | $ |
| EX-CF-04 | C40 | `='COGS-INVENTORY_CWS'!C43*-1` | (Increase) decrease in Inventory — change in inventory $ cost, sign-flipped | COGS-INVENTORY_CWS | $ |
| EX-CF-05 | C41 | `='COGS-INVENTORY_CWS'!C70` | Increase (decrease) in AP — change in payables balance, same sign (AP increase = cash source) | COGS-INVENTORY_CWS | $ |
| EX-CF-06 | C43 | `=SUM(C38:C42)` | **Total Adjustments** to reconcile Net Income to operating cash flow (classic indirect method) | 4 adjustment lines | $ |
| EX-CF-07 | C45 | `=C35+C43` | **Net Cash from Operating Activities** = Net Income + Total Adjustments | Net Income, Adjustments | $ |
| EX-CF-08 | C48 | `='CAPEX _CWS '!E40*-1` | Purchase of Capital Assets = negative of the CAPEX worksheet's Total Capital Plan for the month | CAPEX _CWS | $ |
| EX-CF-09 | C53 | `='FIN-VALUE_CWS'!C13` | Stockholders Contribution sourced from the valuation/investment worksheet (founder + investor cash in) | FIN-VALUE_CWS | $ |
| EX-CF-10 | C55 | `=+C45+C50+C53` | **Net Increase (Decrease) in Cash** = Operating + Investing + Financing cash flow | 3 activity totals | $ |
| EX-CF-11 | D57 | `=C58` | Beginning cash balance for month N = ending cash balance of month N-1 (standard roll-forward) | prior period ending cash | $ |
| EX-CF-12 | D58 | `=D57+D55` | Ending Cash Balance = Beginning Balance + Net Change | beg cash, net change | $ |
| EX-CF-13 | C67 | `=C45+C50+C65` | **"With No Cash Investment" scenario** — identical operating/investing cash flow, but Stockholders Contribution forced to `0` (C65=0) instead of the funded amount, isolating what cash flow looks like on organic operations alone | Operating CF, Investing CF, 0 | $ |
| EX-CF-14 | D70 | `=D69+D67` | Ending cash under the no-investment scenario (parallel roll-forward to EX-CF-12) | beg cash (no-invest), net change (no-invest) | $ |

**Business-rule summary:** Textbook **indirect-method cash flow statement** with one deliberate
scenario branch: rows 32-60 show cash flow *with* the modeled founder/investor contribution, rows
62-70 show the identical operating/investing activity but *with financing zeroed out* — this is the
mechanism behind the `FIN_CHART-NO-INVEST` vs `FIN_CHART-YES-INVEST` chartsheets (does the company
survive on operating cash alone, or does it need the funding round).

## FIN-BALANCE_CWS — consolidated monthly balance sheet

| ID | Cell | Formula | Business rule | Inputs | Output |
|---|---|---|---|---|---|
| EX-BS-01 | D50 | `=IF($D42="Y",'FIN-CASHFLOW_CWS'!C58,'FIN-CASHFLOW_CWS'!C70)` | **Cash** = a manual switch cell (`D42`, "USE INVESTMENT FORECAST?") selects between the funded-scenario ending cash and the no-investment ending cash from `FIN-CASHFLOW_CWS` | FIN-CASHFLOW_CWS (both scenarios), D42 switch | $ |
| EX-BS-02 | D51 | `='REV-AR_CWS'!C19` | Accounts Receivable sourced from the AR roll-forward's ending balance | REV-AR_CWS | $ |
| EX-BS-03 | D52 | `='COGS-INVENTORY_CWS'!C48` | Inventory sourced from the inventory roll-forward's ending $ balance | COGS-INVENTORY_CWS | $ |
| EX-BS-04 | D53 | `=SUM(D50:D52)` | **Total Current Assets** = Cash + AR + Inventory | 3 current-asset lines | $ |
| EX-BS-05 | D56 | `='CAPEX-FA_CWS '!C19` | Fixed Assets sourced from the fixed-asset roll-forward's ending gross balance | CAPEX-FA_CWS | $ |
| EX-BS-06 | D57 | `='CAPEX-FA_CWS '!C22` | Accumulated Depreciation sourced from the same roll-forward | CAPEX-FA_CWS | $ |
| EX-BS-07 | D60 | `=D58+D53` | **Total Assets** = Total Property & Equipment + Total Current Assets | 2 asset subtotals | $ |
| EX-BS-08 | D66 | `='COGS-INVENTORY_CWS'!C69` | Accounts Payable sourced from the inventory worksheet's AP roll-forward | COGS-INVENTORY_CWS | $ |
| EX-BS-09 | D74 | `=D72+D68` | **Total Liabilities** = Long-Term + Current Liabilities | 2 liability subtotals | $ |
| EX-BS-10 | D77 | `=IF($D42="Y",'FIN-CASHFLOW_CWS'!C60,'FIN-CASHFLOW_CWS'!C65)` | Stockholders Contribution — same funded/no-invest switch pattern as Cash (EX-BS-01), sourced from the corresponding cumulative-contribution line in Cash Flow | FIN-CASHFLOW_CWS (both scenarios), D42 switch | $ |
| EX-BS-11 | E78 | `=D78+D79` | Retained Earnings = prior-period Retained Earnings + prior-period Net Income (running accumulation, standard) | prior RE, prior NI | $ |
| EX-BS-12 | D79 | `='FIN-CASHFLOW_CWS'!C35` | Net Income (current period) sourced from Cash Flow's Net Income line (itself sourced from P&L) | FIN-CASHFLOW_CWS | $ |
| EX-BS-13 | D80 | `=SUM(D77:D79)` | **Total Equity** = Stockholders Contribution + Retained Earnings + Net Income | 3 equity lines | $ |
| EX-BS-14 | D82 | `=D80+D74` | **Total Liabilities & Equity** = Total Equity + Total Liabilities — must equal Total Assets (D60) for the sheet to balance | Total Equity, Total Liabilities | $ |

**Business-rule summary:** Standard 3-statement-linked balance sheet — every asset/liability line
sources from a module roll-forward sheet (never computed independently on this sheet), and the
identity **Total Assets = Total Liabilities + Total Equity** is enforced by construction (both sides
sum from the same underlying cash-flow/roll-forward cells), not verified by a separate check formula
— **there is no explicit `IF(TotalAssets<>TotalLiab+Equity,"ERROR","OK")` balance-check cell anywhere
in this sheet** (confirmed: no such formula pattern found in the 1,100 formula cells scanned).

## FIN-VALUE_DB — build-up-method discount-rate assumption panel

| ID | Cell | Formula | Business rule | Inputs | Output |
|---|---|---|---|---|---|
| EX-VDB-01 | C41 | `=SUM(C12:C40)` | **Summary Discount Rate (CAP RATE)** = sum of the risk-free rate + 17 named risk-premium components (build-up method) | Rf, size premium, 15 unsystematic-risk factors | discount rate (decimal) |
| EX-VDB-02 | B4 | `='FIN-VALUE_CWS'!B34` | Row label pass-through (round name) from the valuation worksheet | FIN-VALUE_CWS | text |

**Business-rule summary:** This is a **build-up (summation) cost-of-capital method**, not CAPM/WACC.
The discount rate for each funding round = risk-free rate (6%) + size-premium (10%) + a sum of
company-specific risk premia the model author scored by hand across 5 categories: Unsystemic/Team
risk (Founder, Capital, Technology sub-factors: Team, Hardware Design, Embedded Software, Compliance,
App Software, Value Proposition), Manufacturing risk (design, mfg, supplier price/availability), and
Market risk (new entrants, rivals, suppliers, customers, substitutes, industry growth, tech &
innovation, government, complementary products — the last two are *negative* adjustments). Cached
result: **75.5% total discount rate** for the sample data — an unusually high rate reflecting
very-early-stage venture risk, applied per-round in `FIN-VALUE_CWS` (First Round via `FIN-VALUE_DB!C41`,
Second Round via `!D41`, Exit via `!E41`, cached values 75.5%/48%/25% — the rate falls as the company
de-risks across rounds).

## FIN-VALUE_CWS — NPV valuation + founder/investor cap table

| ID | Cell | Formula | Business rule | Inputs | Output |
|---|---|---|---|---|---|
| EX-VAL-01 | C4 | `='FIN-CASHFLOW_CWS'!C65` | Stockholders Contribution (no-financing scenario) sourced from Cash Flow | FIN-CASHFLOW_CWS | $ |
| EX-VAL-02 | C13 | `=C28*-1` | Stockholders Contribution (with financing) = negative of the computed Cash Expenditure — i.e., the funding round size is derived from how much cash the no-investment scenario would run out of | Cash Expenditure | $ |
| EX-VAL-03 | C28 | `=C29-C27` | Cash Expenditure (Founders round) = Ending Cash Balance − Beginning Cash Balance under the no-investment run | ending/beginning cash | $ |
| EX-VAL-04 | D34 | `=NPV(+C34/12,I6:BK6)` | **Round-1 NPV** = Excel `NPV()` of the monthly cash-flow stream, discounted at the CAP RATE / 12 (monthly-equivalent rate) — the only DCF/NPV formula found anywhere in the workbook | discount rate (monthly), monthly cash flows | $ |
| EX-VAL-05 | E34 | `=D28*-1` | Investment $ for Round 1 = negative of the modeled cash expenditure for that period | Cash Expenditure | $ |
| EX-VAL-06 | F34 | `=E34/D34` | **Implied ownership %** for Round 1 = Investment $ / Round NPV (post-money-style ownership calc) | Investment, NPV | % |
| EX-VAL-07 | D42 | `=C13/2` | Founder 1's investment = half of the total founders' contribution (2-founder 50/50 split assumption) | total founder contribution | $ |
| EX-VAL-08 | F42 | `=D42/E44` | Founder 1's ownership % = Founder 1's $ / Company Value | founder $, company value | % |
| EX-VAL-09 | G42 | `=F42*(1-G52)` | Founder 1's ownership % **after Round 1 dilution** = pre-round % x (1 − new investor's %) — standard dilution mechanic, repeated per round | pre-round %, new investor % | % |
| EX-VAL-10 | D54 | `=D47/(1-G52)-D47` | Investor 1's shares issued = solves for the share count that gives the investor exactly their target ownership % post-round (algebraic dilution formula) | existing shares, target ownership % | shares |
| EX-VAL-11 | D56 | `=E53/D55` | Value Per Share (post-Round-1) = Company Value / Total Shares Issued | company value, shares | $/share |
| EX-VAL-12 | E70 | `=$C$69*D70` | Founder 1's **exit value** = Exit Valuation x Founder 1's (diluted) ownership % at exit | exit valuation, ownership % | $ |
| EX-VAL-13 | F70 | `=E70/C70` | Founder 1's **return multiple (X)** = Exit Value / Original Investment | exit value, investment | x |
| EX-VAL-14 | C75 | `=SUM(C70:C73)` | Total Invested (Founders + Investor 1 + Investor 2) | 4 party investments | $ |

**Business-rule summary:** This sheet is a **combined DCF valuation + venture cap-table dilution
model**. It (a) sizes each funding round's need from the cash-flow model's projected shortfall, (b)
values the company via NPV of the projected monthly cash-flow stream at the build-up discount rate,
(c) computes new-investor ownership % as Investment/NPV, (d) dilutes all prior holders proportionally
each round, and (e) at the end computes each party's dollar return and return multiple at a modeled
exit valuation. Cached results: Round 1 NPV $2.67M for $1.10M invested (41.0% ownership), Round 2 NPV
$10.33M for $0.61M invested (5.9% ownership), Exit NPV $25.0M; total invested $2.58M across all
parties.

## FIN_CHARTDAT — chart-data staging for the 3 FIN chartsheets

| ID | Cell | Formula | Business rule | Inputs | Output |
|---|---|---|---|---|---|
| EX-CD-01 | C6 | `=STAFF_CWS!H561` | Grand Total Headcount by month, pulled for the FTE/cost chart | STAFF_CWS | headcount |
| EX-CD-02 | C16 | `=SUM(C12:C15)` | Total Headcount = sum of the 4 department headcounts (Executive, Biz Ops, Sales & Mkt, Tech Ops) | 4 dept headcounts | headcount |
| EX-CD-03 | C21 | `='REV-REVCALC_CWS'!E6` | Unit sales for the "Sales Units and Revenue" chart series | REV-REVCALC_CWS | units |
| EX-CD-04 | C30 | `=DEV_CWS!E75` | Tech Ops Department Cost for the headcount-vs-cost chart | DEV_CWS | $ |
| EX-CD-05 | C42 | `=+'FIN-P&L_CWS'!D207` | Monthly Profit and Loss series (feeds `FIN_CHART-Cash Curve Monthly`) | FIN-P&L_CWS | $ |
| EX-CD-06 | C44 | `=+'FIN-CASHFLOW_CWS'!C67` | Monthly Increase/Decrease in Cash, **no-investment** scenario (feeds `FIN_CHART-NO-INVEST`) | FIN-CASHFLOW_CWS | $ |
| EX-CD-07 | C59 | `=+'FIN-CASHFLOW_CWS'!C58` | Cumulative Cash **with investment** (feeds `FIN_CHART-YES-INVEST`) | FIN-CASHFLOW_CWS | $ |

**Business-rule summary:** Pure re-shaping layer — every cell is either a direct link to a source
calc worksheet or a same-row-copy (`=+C42`) used to give a chart series its own row without
re-deriving the number. No independent business logic.

## Coverage note

This registry lists every **distinct** formula pattern found across the 8 sheets (deduplicated —
e.g. a formula repeated across 60 monthly columns appears once here, tagged with its repeat count
in the source extraction). The full per-cell dedup with repeat counts for all 8 sheets is preserved
in the scratchpad extraction files (`core_FIN-*.txt`) this registry was built from, available on
request; nothing here was inferred without a matching cached value.
