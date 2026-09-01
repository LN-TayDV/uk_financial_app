# 10 — KPI Registry

Every KPI actually computed somewhere in the workbook (not merely a raw line item), with formula,
cadence, and — critically — whether an equivalent already exists in the UK Financial App's
production Formula Registry (`func/001/a`, backed by `FormulaCatalog` #1-519,
`uk.fn/fn.ctx/func/dom/formula/`). "Registry match" is verified against
`uk.fn/fn.ctx/func/dom/formula/inventory.md`, not assumed.

| KPI | Formula (Excel) | Sheet | Cadence | Registry match (verified) |
|---|---|---|---|---|
| Current Ratio | `=CurrentAssets/CurrentLiab` | FIN-STMT-ANALYSIS_DB | monthly | **Yes** — Formula #11, `FinancialRatioFormulas.currentRatio` |
| Quick (Acid-Test) Ratio | `=(Cash+AR)/CurrentLiab` | FIN-STMT-ANALYSIS_DB | monthly | **Yes** — Formula #12, `FinancialRatioFormulas.quickRatio` |
| Accounts Receivable Turnover | `=Revenue/AR` (or avg-AR) | FIN-STMT-ANALYSIS_DB | monthly | **Yes** — Formula #16, `receivableTurnover` (also #17 DSO, #99 receivable period) |
| Inventory Turnover | `=COGS/AvgInventory` | FIN-STMT-ANALYSIS_DB | monthly | **Yes** — Formula #14, `inventoryTurnover` (also #15 DIO, #98 inventory period) |
| Accounts Payable Turnover | `=COGS/AvgAP` | FIN-STMT-ANALYSIS_DB | monthly | **Yes** — Formula #18, `payableTurnover` (also #19 DPO, #100 payable period) |
| Profit Margin | `=NetIncome/Revenue` | FIN-STMT-ANALYSIS_DB | monthly | **Yes** — Formula #22, `profitMargin` |
| Return on Equity | `=NetIncome/AvgEquity` | FIN-STMT-ANALYSIS_DB | monthly | **Yes** — Formula #25, `returnOnEquity` (registry also has #30 DuPont ROE — a *richer* decomposition than this workbook has) |
| Gross Margin % | `=GrossMargin$/Revenue` | FIN-P&L_CWS | monthly | Partial — no single named "gross margin %" formula found in `inventory.md`'s sampled rows, but it is a trivial ratio computable from any two BCTC fields already in the app; **not a gap**, just not independently catalogued |
| Round NPV | `=NPV(rate/12, cashflows)` | FIN-VALUE_CWS | per financing round | **Yes** — Formula #62, `CapitalBudgetingFormulas.netPresentValue`; the app's `FUNC001_A` also has a dedicated "NPV" scenario tool beyond the generic evaluator |
| Implied Ownership % | `=Investment/NPV` | FIN-VALUE_CWS | per round | **No direct match** — this is a venture cap-table/dilution mechanic, not in the 519-formula catalog's named list (closest neighbors are portfolio/capital-structure formulas, not share-dilution) |
| Return Multiple (X) | `=ExitValue/Investment` | FIN-VALUE_CWS | at exit | **No direct match** — simple ratio, trivially computable, not independently named in the registry |
| Build-Up Discount Rate (CAP RATE) | `=Rf+SizePremium+Σ(15 risk factors)` | FIN-VALUE_DB | per round | **No match** — the registry's `COST_OF_CAPITAL` category (8 formulas, #83-90) covers CAPM cost of equity (#87) and WACC (#88), **not** the build-up/summation method; this is a genuine method-level gap, not a naming gap |
| Total Headcount (by dept & company) | `=SUM(department FTE)` | STAFF_DB, FIN_CHARTDAT | monthly | N/A — operational KPI, not a "financial formula"; the app tracks headcount only incidentally (e.g. via staffing-cost screens), no dedicated catalog entry expected |
| Net Cash from Operating Activities | indirect method | FIN-CASHFLOW_CWS | monthly | **Yes** — Formula #3/#4, `operatingCashFlow` / `operatingCashFlowAfterTax` |
| Free Cash Flow | (not explicitly computed in this workbook — no FCF line found) | — | — | Registry **has** Formula #10 `freeCashFlow`, but the **workbook itself never computes FCF** — this is a workbook gap, not an app gap |
| Total Contribution to Margin by Option | `Option1/Option2 GM$` | COGS_DB | monthly/yearly | operational/product KPI, no direct registry analog expected (product-mix contribution margin, not a named corporate-finance ratio) |

## KPIs the workbook does **not** compute (explicitly checked, confirmed absent)

Checked directly against every formula pattern in the 8 full-depth sheets and the sampled patterns
in the 30 structural sheets — none of the following appear anywhere in the workbook:

- **DuPont ROE decomposition** (Margin x Turnover x Leverage) — the workbook only has flat ROE.
- **Altman Z-Score / any bankruptcy-risk score.**
- **WACC** (weighted average cost of capital) — the workbook uses build-up, not WACC.
- **CAPM** (Re = Rf + β(Rm−Rf)) — no beta anywhere in the workbook.
- **Debt Service Coverage Ratio / interest coverage / any covenant-style ratio.**
- **DSCR, EBITDA, EBIT** — no EBITDA or EBIT line exists; the P&L goes straight from Gross Margin to
  Net Income with a single "Total Expense" bucket (no operating-income sub-total).
- **Cash Conversion Cycle** (DSO+DIO−DPO combined) — the three components exist as separate
  turnover ratios, but nothing sums them into CCC.
- **Corporate tax provision / effective tax rate** (see `05_ASSUMPTION_REGISTRY.md` — confirmed no
  income-tax line anywhere).

This is a materially **narrower** KPI surface than the app's existing Formula Registry / CFO module
already covers (DuPont, Z-Score, WACC, CAPM, DSCR/covenants, CCC are all already live in
`CFO001_A`/`CFO002_A`/`CFO101_A`/`APAR001-003_A` per `SYSTEM_SCREEN_AUDIT.md`) — see
`11_EXCEL_TO_SCREEN_MAPPING.md` and `12_GAP_ANALYSIS.md` for the resulting REUSE-heavy verdict.
