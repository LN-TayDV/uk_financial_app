# 06 — Table Registry

## Native Excel Tables (ListObjects): zero

Confirmed via `wb_inventory.txt`'s full 63-sheet scan (`tables=0` on every single sheet, worksheet
and chartsheet alike) and re-verified during this pass — **the workbook contains no native Excel
Table objects (`ListObject`s, i.e. no `Insert > Table` structured ranges anywhere)**. Every
tabular structure in the workbook is a plain formatted cell range with manual row labels and
column headers, not a structured Table with a name, header-row toggle, or filter buttons.

Because there are no native tables to catalogue, this registry instead documents the **logical
("virtual") tables** — the row/column blocks in the 8 full-depth sheets that function as a table
for analysis purposes (fixed row labels down the side, repeating period columns across), since
these are what a web screen would render as an actual `<table>`/grid component.

## Virtual tables in the full-depth sheets

| Virtual table | Sheet | Row range | Column range | Row axis | Column axis | Purpose |
|---|---|---|---|---|---|---|
| Ratio Analysis | FIN-STMT-ANALYSIS_DB | 4-15 | C:H (5-6 sample periods) | 6 ratio names, grouped (Liquidity / Cash Mgmt / Profitability) | Period (YR0…) | Headline KPI table |
| P&L mirror | FIN-STMT-ANALYSIS_DB | 17-114 | C:H | ~90 P&L line items, grouped by statement section | Period | Statement display |
| Cash Flow mirror | FIN-STMT-ANALYSIS_DB | 117-143 | C:H | ~20 CF line items | Period | Statement display |
| Balance Sheet mirror | FIN-STMT-ANALYSIS_DB | 145-182 | C:H | ~20 BS line items | Period | Statement display |
| P&L annual summary | FIN-P&L_CWS | 3-114 | C:H (5 years) + I (annual total variant) | ~90 line items | Year | Annual view |
| P&L monthly detail | FIN-P&L_CWS | 111-208 | D:BL (60 months) + BM (grand total) | ~90 line items (same set, offset +100 rows) | Month | Monthly drill-down, source of the annual summary via `SUM()` |
| Cash Flow (YR0 seed block) | FIN-CASHFLOW_CWS | 4-28 | C only | ~15 CF line items | single period | Bridge/seed block referencing the full monthly block below |
| Cash Flow monthly (3 scenarios: base, no-invest split) | FIN-CASHFLOW_CWS | 32-70 | C:BL (60 months) | ~15 CF line items x 3 scenario sub-blocks | Month | Full monthly cash flow, 3 parallel financing scenarios |
| Balance Sheet | FIN-BALANCE_CWS | 44-82 | D:BL (60 months) | ~20 BS line items, grouped Assets/Liabilities/Equity | Month | Full monthly balance sheet |
| Build-up discount-rate table | FIN-VALUE_DB | 10-41 | C:E (3 rounds) | 17 risk components + Rf + size premium, grouped into 4 categories | Round (First/Second/Exit) | Discount-rate derivation |
| NPV/Investment summary | FIN-VALUE_CWS | 32-36 | C:F | 3 round names | Discount Rate / NPV / Investment / Implied % | Round-by-round valuation |
| Cap table (dilution) | FIN-VALUE_CWS | 39-65 | B:H | 4 parties (Founder 1/2, Investor 1/2) x 3 rounds | Company Value / Shares / Value-per-Share / Ownership % | Ownership-dilution waterfall |
| Investor Returns | FIN-VALUE_CWS | 67-75 | B:G | 4 parties | Investment $ / Exit Value / Return Multiple | Exit-return summary |

## Virtual tables in structural-pass sheets (representative, not exhaustive)

| Virtual table | Sheet | Purpose |
|---|---|---|
| Staffing roster | STAFF_CWS | ~30 named roles x 60 months x (headcount, salary, tax, benefits, 401k) — the workbook's largest table by cell count |
| Trip plan | COSM-TRIPPLAN_CWS | ~15 roles x 60 months x 5 trip types x (count, cost) |
| Inventory roll-forward | COGS-INVENTORY_CWS | Beg/In/Out/Change/End x (units, $) x monthly + yearly blocks |
| Depreciation schedule | CAPEX-DEP_CWS | Every CAPEX line item x 60 months, straight-line schedule |
| Product pricing by year | COGS-PRICE-MARGIN_CWS | Hardware/Software/Service line items x YR1-YR5, each with its own List/Discount/Net/Margin sub-block |

## Implication for the web app

Since there are no native Table objects to preserve schema/typing metadata for, any web
reconstruction of these grids must derive column headers and types from the row-label/period-header
convention observed above (label column + repeating period columns, with sub-total rows
distinguished only by bold formatting and `SUM()` formulas, not by any structural marker) — this is
already exactly the pattern the existing `cbm-catalog.ts` / `catalog.wave3.json` extraction uses
(`CatalogRow = {row, label, values[]}`), which is a reasonable-and-already-implemented approach.
