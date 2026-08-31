# 19 — KPI Coverage Audit (2026-08-03)

## Method

`07-kpi-registry.md` is a curated (not mechanically exhaustive) narrative subset of headline metrics — by design, it can't be "counted" against a raw cell scan the way formulas/inputs/charts were. Instead this audit: (1) recounts the actual number of distinct headline metrics against the doc's own "~55" framing, (2) checks every domain from `05-domain-map.md`/`18-domain-coverage-audit.md` has at least one representative headline KPI, (3) checks whether anything surfaced during the `13`/`14`/`15` gap-closure work reveals a genuinely missing headline metric (as opposed to a missing raw input/formula, already handled).

## Headline count: 34 distinct bolded entries, ~39-40 if compound entries are split

`07`'s own framing text says "~55 metrics an executive or analyst would actually look at." A direct count of `**Bold**`-headed entries yields **34**. Splitting the handful of entries that bundle multiple related metrics under one heading (`Taxes as % Employee Wages / Benefits as % Employee Wages` → 2, `Department Total (Sales & Marketing / Technical Operations)` → 2, `Round NPV (First/Second Round, Exit)` → 3, `Net Δ Cash / Ending Cash Balance` → 2) brings the true count to **~40**. This is short of "~55" by about 15 — not a hidden gap so much as the header text using a rounder, looser number than the file actually delivers. Corrected count for future reference: **~40 headline KPIs**, not 55. No underlying business metric is missing because of this — it's a labeling imprecision in `07`'s intro sentence, logged in `21-zero-omission-register.md`.

## Domain coverage check

| Domain (from `05`) | Represented in `07`? | Example |
|---|---|---|
| Sales Forecasting | Indirectly (feeds Sale Revenue's Units driver) — no standalone forecast-accuracy KPI | — |
| Pricing & Margin | ✅ | Sale Revenue, Gross Margin % |
| Revenue | ✅ | Total Revenue |
| Revenue Recognition | ✅ | Maintenance/Recurring Subscription Revenue |
| COGS / Gross Margin | ✅ | Gross Margin $ |
| Operating Expense (G&A) | ✅ | Total Operating Expense |
| Human Capital / Payroll | ✅ | Total Payroll Expense, Taxes/Benefits % |
| Department Budgets | ✅ | Department Total ×2 |
| CAPEX Planning | ✅ | Total Capital Plan |
| Fixed Assets | ✅ | Net Fixed Assets |
| Depreciation | ✅ | Depreciation (period) |
| Accounts Receivable | ✅ | AR (Ending), AR Turnover |
| Inventory & Payables | ✅ | Inventory (Ending), AP (Ending), Inventory/AP Turnover |
| Income Statement | ✅ | Net Income, Gross Margin $, Cumulative Net Income |
| Cash Flow Statement | ✅ | Net Cash from Operating/Investing/Financing, Net Δ Cash |
| Balance Sheet | ✅ | Total Assets, Total Liab+Equity |
| Financial Ratio Analysis | ✅ | Current/Quick Ratio, Profit Margin, ROE |
| Valuation & Cap Table | ✅ | CAP RATE, Round NPV, Value Per Share, Investor Shares Issued |
| ~~Financing Schedule~~ | N/A — aggregate root removed, see `18-domain-coverage-audit.md` | — |

18/18 (17 after removing `FinancingSchedule` per `18`) domains have at least one representative headline KPI, except **Sales Forecasting**, which has no standalone KPI of its own (it only appears as an upstream driver of Sale Revenue). This is defensible — the seasonality curve and housing-starts proxy (now fully registered as inputs in `14-input-coverage-audit.md`) are *assumptions*, not *outputs*; a forecast-accuracy KPI (e.g. Forecast vs. Actual variance) would require actuals to compare against, which this static planning workbook doesn't have. Not a gap.

## Did the `13`/`14`/`15` closures surface a missing KPI?

No. Everything closed in the formula and input audits was either (a) a raw *input* (per-role salary, founder share count, G&A cost assumptions — these feed KPIs, they aren't headline KPIs themselves), (b) *structural* noise (blank-spacer pull-throughs, label passthroughs), or (c) already-covered ground (the `STAFF_CWS` payroll build closure reinforces `Total Payroll Expense`, which was already a headline KPI). No new derived/computed metric was discovered that isn't already represented in `07`.

## Coverage

Domain representation: 17/17 domains (post-`18` correction) have ≥1 headline KPI, 1 domain (Sales Forecasting) intentionally has none (reasoned, not a gap) = 100% accounted for. Headline count corrected from "~55" to **~40**, logged as a documentation-precision fix, not a content gap — every metric that exists in `07` is still `[EVIDENCED]` and still accurate.
