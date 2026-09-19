# 08 — Business Logic Map (full-depth sheets)

For each of the 8 full-depth sheets: what problem it solves, what's user input vs. system-derived,
what it outputs, and who it feeds / who feeds it (the real formula-traced dependency, not a guess).

## FIN-P&L_CWS — "What does the company earn and spend, month by month?"

- **Problem solved:** consolidate every department's revenue and cost into one profit-and-loss
  statement, monthly for 5 years, with an annual roll-up.
- **User input vs. derived:** nothing on this sheet is user-entered — it is a pure consolidation
  layer. All numbers trace to `STAFF_CWS`, `DEV_CWS`, `COSM_CWS`, `OPEX-M_CWS`, `REV-REVCALC_CWS`.
- **Output:** Net Revenue, Total Expense, Net Income, Cumulative Net Income (monthly + annual).
- **Feeds:** `FIN-CASHFLOW_CWS` (Net Income, Depreciation), `FIN-STMT-ANALYSIS_DB` (full mirror),
  `FIN_CHARTDAT` / `REV-COGS_CHARTDAT` / `COSM_CHARTDAT` (chart series).
- **Fed by:** `STAFF_CWS` (headcount & pay), `DEV_CWS` (tech-ops cost), `COSM_CWS` (sales & marketing
  cost), `OPEX-M_CWS` (general opex incl. depreciation), `REV-REVCALC_CWS` (revenue/COGS/margin).

## FIN-CASHFLOW_CWS — "Does the company have enough cash, and does it need the funding round?"

- **Problem solved:** translate accrual Net Income into cash-flow reality via the indirect method,
  and explicitly compare two financing scenarios (with vs. without the modeled investment round).
- **User input vs. derived:** the "no cash investment" scenario's financing line is a **hardcoded
  0** (a deliberate scenario input); everything else is derived.
- **Output:** Net Cash from Operating/Investing/Financing Activities, Net Change in Cash, Cash
  Balance (both scenarios).
- **Feeds:** `FIN-BALANCE_CWS` (Cash line, via the Y/N switch), `FIN-VALUE_CWS` (the cash-flow
  stream that gets discounted for NPV), `FIN_CHARTDAT` (feeds all 3 FIN chartsheets).
- **Fed by:** `FIN-P&L_CWS` (Net Income, Depreciation), `REV-AR_CWS` (ΔAR), `COGS-INVENTORY_CWS`
  (ΔInventory, ΔAP), `CAPEX _CWS` (capital spend), `FIN-VALUE_CWS` (financing inflow).

## FIN-BALANCE_CWS — "What does the company own and owe, month by month?"

- **Problem solved:** produce a monthly balance sheet consistent with the P&L and Cash Flow, with a
  manual toggle to view either financing scenario.
- **User input vs. derived:** the **"USE INVESTMENT FORECAST?" (Y/N) cell is the one true user
  input** on this sheet — it re-routes both the Cash and Stockholders Contribution formulas between
  the two Cash Flow scenarios. Everything else is derived.
- **Output:** Total Assets, Total Liabilities, Total Equity (implicitly balanced by construction,
  no explicit cross-check formula found).
- **Feeds:** `FIN-STMT-ANALYSIS_DB` (full mirror + 6 ratios), `FIN-P&L_CWS`... no — `FIN-BALANCE_CWS`
  is a terminal node in the FIN chain, feeding only the dashboard.
- **Fed by:** `FIN-CASHFLOW_CWS` (Cash, Stockholders Contribution, Net Income), `REV-AR_CWS` (AR),
  `COGS-INVENTORY_CWS` (Inventory, AP), `CAPEX-FA_CWS` (Fixed Assets, Accumulated Depreciation).

## FIN-VALUE_DB — "How risky is this venture, and what discount rate does that imply?"

- **Problem solved:** derive a per-round cost-of-capital / discount rate using the **build-up
  method** — sum a risk-free rate, a size premium, and 15 hand-scored company-specific risk factors
  across technology, manufacturing, and market-risk categories.
- **User input vs. derived:** every rate on this sheet is user-entered (a judgment call by the
  model author); only the final `SUM()` per round is derived.
- **Output:** Summary Discount Rate (CAP RATE) per round: 75.5% / 48.0% / 25.0%.
- **Feeds:** `FIN-VALUE_CWS` (the NPV formula's discount rate).
- **Fed by:** nothing — a pure assumption sheet.

## FIN-VALUE_CWS — "What is the company worth, and who owns how much after each round?"

- **Problem solved:** two linked problems — (1) DCF-value the company each round by discounting the
  projected monthly cash-flow stream at the build-up rate, and (2) run a founder/investor
  cap-table simulation that dilutes ownership proportionally at each new round and computes each
  party's return at a modeled exit.
- **User input vs. derived:** the founders' 50/50 split is a user assumption; the size of each
  funding round is *derived* (from the no-investment scenario's cash shortfall) rather than
  user-entered — an interesting modeling choice: the model asks "how much financing do we need to
  survive" rather than "how much did we decide to raise."
- **Output:** Round-by-round NPV, Investment $, implied ownership %, share counts, value per share,
  and each party's exit value + return multiple.
- **Feeds:** `FIN-CASHFLOW_CWS` (Stockholders Contribution — this is the one place the valuation
  model *writes back* into the cash-flow statement, making the loop: CF → Value → CF).
- **Fed by:** `FIN-CASHFLOW_CWS` (monthly cash-flow stream), `FIN-VALUE_DB` (discount rate).

## FIN-STMT-ANALYSIS_DB — "Summarize the model's health in a handful of ratios."

- **Problem solved:** present 6 headline ratios (2 liquidity, 2 turnover, 2 profitability) alongside
  a full read-only mirror of all 3 statements, as the workbook's single financial-analysis screen.
- **User input vs. derived:** 100% derived — every cell either computes a ratio from statement
  totals or links to a source statement cell.
- **Output:** Current Ratio, Quick Ratio, AR Turnover, Inventory Turnover, AP Turnover, Profit
  Margin, ROE — plus the mirrored statements.
- **Feeds:** nothing further downstream — this is the terminal analysis surface.
- **Fed by:** `FIN-P&L_CWS`, `FIN-CASHFLOW_CWS`, `FIN-BALANCE_CWS`.

## FIN-M-SCHEDULE_DB — "When do key company/product milestones happen?"

- **Problem solved:** a static reference calendar of value-inflection milestones (Startup → Proof of
  Product/Market/Scale) and detailed engineering/sales/marketing task dates, organized to mirror
  classic product-development-lifecycle project planning.
- **User input vs. derived:** entirely user-entered dates (no formulas at all — 0 formula cells).
- **Output:** none computed — reference only.
- **Feeds / fed by:** nothing — an isolated planning artifact, not wired into any calc chain.

## FIN_CHARTDAT — "Reshape model output into chart-ready series."

- **Problem solved:** pure staging — pull one row per chart series from the calc sheets so the 3
  FIN chartsheets have simple contiguous ranges to plot.
- **User input vs. derived:** 100% derived (links + same-row copies).
- **Output:** the 3 FIN chartsheets' data.
- **Feeds:** `FIN_CHART-Cash Curve Monthly`, `FIN_CHART-NO-INVEST`, `FIN_CHART-YES-INVEST`.
- **Fed by:** `STAFF_CWS`, `REV-REVCALC_CWS`, `DEV_CWS`, `FIN-P&L_CWS`, `FIN-CASHFLOW_CWS`.

## The single overarching business question this workbook answers

Read end-to-end, the model exists to answer one venture-finance question: **"Given our
headcount-driven cost structure and a housing-starts-based unit sales forecast for a smart-home
hardware product, how much cash do we burn, do we survive without external financing, and if not —
how much should we raise, at what valuation, and what does that cost each founder in ownership?"**
Every module (STAFF/DEV/COSM/OPEX/CAPEX/COGS/REV) exists to produce an accurate monthly cash-burn
number; the FIN module exists to turn that burn number into a financing decision.
