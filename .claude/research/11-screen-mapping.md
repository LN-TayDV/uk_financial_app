# 11 — Screen Mapping

Traces `Excel Cell → Formula → Domain → Aggregate Root → KPI → Table → Chart → Screen` per source-prompt §17, for every point where the Excel domain model and an existing financial-app screen cover the same ground. Screens not listed have no Excel counterpart (see `10-ui-gap-analysis.md` MISSING/OUT-OF-SCOPE).

## Traced chains

```text
Excel: FIN-STMT-ANALYSIS_DB!D15 (Return on Equity)
Formula: = D113/(D180/2)   [Net Income / (Total Equity/2)]
Domain: Financial Ratio Analysis
Aggregate Root: FinancialRatioAnalysis
KPI: Return on Equity (ROE)
Table: TBL-04 Ratio Analysis
Chart: none in Excel
financial-app: fn-cfo-001 (MAIN-CFO-01) — ROE via 3-factor DuPont (Net Margin × Asset Turnover ×
  Equity Multiplier) + 5-factor Extended DuPont, RANGE 8Q, line chart + waterfall on compare.
  App methodology supersedes Excel's single-point average — see 10-ui-gap-analysis.md MATCH row.
```

```text
Excel: FIN-STMT-ANALYSIS_DB!D5 / D6 (Current Ratio / Quick Ratio)
Formula: =D153/D168 ; =(D150+D151)/D168
Domain: Financial Ratio Analysis
Aggregate Root: FinancialRatioAnalysis
KPI: Current Ratio, Quick Ratio
Table: TBL-04
financial-app: fn-cf-001 (MAIN-CF-01) — "Hệ số thanh toán nhanh" (quick ratio equivalent),
  "Hệ số tiền mặt" (cash ratio, a stricter variant Excel doesn't compute at all).
```

```text
Excel: REV-AR_CWS!C19 (Ending AR Balance, roll-forward) + FIN-STMT-ANALYSIS_DB!D9 (AR Turnover)
Domain: Working Capital
Aggregate Root: WorkingCapital
KPI: Accounts Receivable, AR Turnover / DSO
Table: TBL-07 (AR roll-forward)
financial-app: fn-apar-001 (MAIN-APAR-01) — DSO KPI + 5-bucket aging table (a due-date-bucketed
  view, richer than Excel's simple roll-forward, but the roll-forward table itself — Beg+Additions
  −Collections=End — has no equivalent screen; see 10-ui-gap-analysis.md).
```

```text
Excel: COGS-INVENTORY_CWS!C48 / C69 (Ending Inventory$ / AP Balance, roll-forward)
Domain: Working Capital
Aggregate Root: WorkingCapital
KPI: Inventory, AP Turnover / DPO
Table: TBL-08
financial-app: fn-apar-002 (MAIN-APAR-02) covers the AP half (DPO + aging). The Inventory half
  has NO financial-app screen at all — MISSING, see 10-ui-gap-analysis.md.
```

```text
Excel: FIN-VALUE_DB!C41 (Summary Discount Rate / "CAP RATE", build-up method)
Domain: Valuation & Cap Table
Aggregate Root: ValuationCapTable
KPI: Discount Rate
Table: TBL-14
financial-app: fn-cfo-101 (SET-CFO-01) — WACC via CAPM (Re=Rf+β×(Rm−Rf); WACC=E/V×Re+D/V×Rd(1−T)),
  a different (more standard, going-concern-appropriate) methodology — see 10 MATCH row for why
  this isn't a conflict.
```

```text
Excel: FIN-P&L_CWS!D207 (Net Income) → FIN-CASHFLOW_CWS → FIN-BALANCE_CWS
Domain: Income Statement / Cash Flow / Balance Sheet
Aggregate Root: IncomeStatement / CashFlowStatement / BalanceSheet
Table: TBL-01, TBL-02, TBL-03
financial-app: fn-data-002 (MAIN-DATA-02) — Bộ BCTC B01(CĐKT)/B02(KQKD, implied)/B03(LCTT).
  Same 3-statement content, VN legal form (TT99/2025) instead of the Excel's US-style layout.
```

```text
Excel: FIN-VALUE_CWS rows 39-65 (ownership %, dilution, investor shares issued)
Domain: Valuation & Cap Table
Aggregate Root: ValuationCapTable
Table: TBL-15, TBL-16
financial-app: NO SCREEN — see 10-ui-gap-analysis.md MISSING.
```

```text
Excel: CAPEX-FA_CWS!C5-C24 (Fixed Asset roll-forward), CAPEX-DEP_CWS (depreciation schedule)
Domain: CAPEX & Fixed Assets
Aggregate Root: CapitalAssets
Table: TBL-09, TBL-10
financial-app: NO SCREEN (fn-cfo-004 Tab3 Lease-vs-Buy touches capex *decisions*, not an asset
  register) — see 10-ui-gap-analysis.md MISSING.
```

## Domain → Aggregate Root → Screen summary table

| Aggregate Root | financial-app screen(s) | Coverage |
|---|---|---|
| `Revenue` | — | Out of scope (see `10`) |
| `WorkingCapital` (AR) | `fn-apar-001` | Match (different view) |
| `WorkingCapital` (Inventory+AP) | `fn-apar-002` (AP only) | Partial — Inventory missing |
| `CapitalAssets` | — | Missing |
| `OperatingExpense` | — (embedded in `fn-data-002` BCTC line items only) | Out of scope as standalone analysis |
| `Payroll` | — | Out of scope |
| `DepartmentBudget[×2]` | — | Out of scope |
| `IncomeStatement` | `fn-data-002` | Match |
| `CashFlowStatement` | `fn-data-002` (B03), `fn-cf-001`/`fn-cf-002`/`fn-cf-003` | Match (app has *more* — dashboard, 13W forecast, FX hedging on top) |
| `BalanceSheet` | `fn-data-002` (B01) | Match |
| `FinancialRatioAnalysis` | `fn-cfo-001`, `fn-apar-001/002`, scattered | Match (app is more rigorous, but scattered across screens rather than one ratio dashboard) |
| `ValuationCapTable` (discount rate) | `fn-cfo-101` | Match (different methodology, both valid) |
| `ValuationCapTable` (cap table/dilution) | — | Missing / likely out of scope, needs user decision |
| `FinancingSchedule` | — | Missing (minor, not worth pursuing alone) |
