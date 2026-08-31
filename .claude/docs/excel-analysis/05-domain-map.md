# 05 — Financial Domain Map

Domains grouped by **business meaning**, not by sheet name (per source-prompt §8). 18 leaf domains found, organized under 6 business capability groups. **[EVIDENCED]** unless flagged.

```text
Company (CBM tech-hardware/software/services business)
│
├── DEMAND & REVENUE
│   ├── Sales Forecasting           (unit demand driven by a seasonality curve, "% Housing Starts")
│   ├── Pricing & Margin            (price list, discount tiers, per-bundle margin by service-adoption %)
│   ├── Revenue                     (Hardware/Software/Service revenue recognition, gross margin)
│   └── Revenue Recognition         (maintenance/subscription smoothing waterfall — sub-calc of Revenue,
│                                     [INFERRED] not a separate balance-sheet liability in this model —
│                                     no deferred-revenue line exists on the Balance Sheet)
│
├── COST STRUCTURE
│   ├── COGS / Gross Margin         (product-level: hardware BOM cost, packaging, docs, software media)
│   ├── Operating Expense (G&A)     (Rent, Phone, Office/Admin, Accounting, Legal, Licenses, Taxes)
│   ├── Human Capital / Payroll     (FTE plan × role × department → salary, tax, benefits)
│   └── Department Budgets          (Sales & Marketing, Technical Operations — each combines a
│                                     Payroll subset + its own opex line items + its own capex + T&E)
│       ├── Sales & Marketing dept  (COSM: headcount, commission/bonus plan, marketing/CRM opex, trip costs)
│       └── Technical Operations dept (DEV: IT/SysInt/SW/HW/Test-eng headcount + opex + capex)
│
├── CAPITAL & ASSETS
│   ├── CAPEX Planning              (capital requests, aggregated by department)
│   ├── Fixed Assets                (roll-forward: Beginning + CAPEX − Disposals = Ending)
│   └── Depreciation                (straight-line schedule, per-vintage CAPEX spread over useful-life months)
│
├── WORKING CAPITAL
│   ├── Accounts Receivable         (Beg + Additions(Sales) − Collections = End)
│   └── Inventory & Payables        (unit/$ inventory roll-forward; AP roll-forward driven by purchases)
│
├── FINANCIAL STATEMENTS (aggregate/presentation layer, EVIDENCED as pure pull-through — no new
│   │                      calculation logic beyond simple sums/differences of the domains above)
│   ├── Income Statement            (Revenue − COGS − Dept Budgets − Payroll − OPEX − Depreciation)
│   ├── Cash Flow Statement         (Net Income + non-cash/WC adjustments + investing + financing)
│   ├── Balance Sheet               (assembled from Cash Flow + Working Capital + Fixed Assets + Equity)
│   └── Financial Ratio Analysis    (Liquidity: Current/Quick; Cash Mgmt: AR/Inv/AP turnover;
│                                     Profitability: Profit Margin, ROE)
│
└── CAPITAL RAISING & VALUATION
    ├── Financing Schedule          (investment round dates/amounts)
    └── Valuation & Cap Table       (build-up-method discount rate [qualitative CAPM-style risk-premium
                                      stack] → NPV per round → founder/investor ownership % → dilution
                                      → investor returns)
```

## Notes on domain boundaries (why grouped this way, not 1:1 with sheets)

- **Department Budgets is one domain with two instances**, not two domains, because `COSM_*` and `DEV_*` share an identical structural pattern (headcount subset from Payroll + opex line items + capex + optional T&E) and both roll up into Income Statement the same way. Executive and Business Operations departments appear in Payroll and Income Statement but have **no** dedicated opex/capex worksheet — [EVIDENCED] from `FIN-P&L_CWS` rows 46-49 (`Executive`, `Business Operations`, `Marketing and Sales`, `Technical Operations` all pull from `STAFF_CWS`, but only the latter two also pull dept-level opex from `COSM_CWS`/`DEV_CWS`).
- **Revenue Recognition is folded into Revenue**, not made a standalone domain, because `REV-REC-MAINT_CWS`'s output (`Maintenance Revenue`, `Recurring Subscription Revenue`) feeds straight into `COGS_DB`/`REV-REVCALC_CWS` revenue lines with no corresponding deferred-revenue liability anywhere in `FIN-BALANCE_CWS`. [INFERRED] — a real ASC606/VAS revenue-recognition domain would need its own liability account; this workbook simplifies that away, which is worth flagging if this model is ever used as a literal validation baseline for a screen that *does* need deferred revenue.
- **Financial Statements is a presentation/aggregation layer, not a primary domain** — every formula in `FIN-P&L_CWS`/`FIN-CASHFLOW_CWS`/`FIN-BALANCE_CWS`/`FIN-STMT-ANALYSIS_DB` either sums/differences values already computed by an upstream domain, or does a simple ratio of two such values. This matters for the Aggregate Root design in `06`: these four sheets don't own new business rules, they compose other aggregates' outputs.
- **Chart-feed sheets (`*_CHARTDAT`) are not a domain** — confirmed in `04-dependency-tree.md`, every chart pulls from a `*_CHARTDAT` sheet which itself only re-references already-computed cells. Pure presentation.
- **Two sheets excluded entirely**: `Chapter 11 Example` and `Chapter 10-12 Top Model` are self-contained teaching appendices with their own mini P&L/CF (see `01-workbook-inventory.md`) — not part of the CBM company's domain model.

## Comparison note vs. financial-app's existing domain vocabulary

financial-app already has its own, more legally-grounded domain vocabulary (VN Circular-based BCTC B01/B02/B03, WACC/CAPM with NĐ132 interest-deduction cap, Altman Z″ with VB-14 bankruptcy-law overlay, AR/AP aging with VB-11 credit-limit rules — see `10-ui-gap-analysis.md`). The mapping below is **structural** (which Excel domain corresponds to which app concept), not a claim that the app is missing these — most already exist, often more rigorously:

| Excel domain | financial-app equivalent concept |
|---|---|
| Income Statement / Balance Sheet / Cash Flow Statement | `fn-data-002` (BCTC B01/B02/B03) |
| Accounts Receivable / Inventory & Payables | `fn-apar-001`/`fn-apar-002` (AR/AP aging), `fn-data-004` (open items) — **Inventory has no equivalent anywhere** (see `10`) |
| Financial Ratio Analysis (Liquidity/Cash Mgmt/Profitability) | `fn-cfo-001` (DuPont/ROE), `fn-apar-001/002` (DSO/DPO), scattered — no single "ratio dashboard" screen |
| Valuation & Cap Table (build-up discount rate, NPV rounds, dilution) | `fn-cfo-101` (WACC/CAPM) covers the discount-rate half; **no cap-table/dilution/ownership screen exists** |
| CAPEX / Fixed Assets / Depreciation | `fn-cfo-004` Tab3 (Lease vs Buy) touches this tangentially; **no CAPEX/fixed-asset register screen exists** |
| Human Capital / Payroll, Department Budgets | **No equivalent** — financial-app is an external financial-analysis platform, not an internal ERP/HR/budgeting system; this is an intentional scope difference, not a gap |
| Sales Forecasting / Pricing & Margin | **No equivalent** — same reasoning (financial-app analyzes a company's *filed* financials, it doesn't build its own unit-economics model) |
