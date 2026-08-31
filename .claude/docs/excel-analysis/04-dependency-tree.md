# 04 — Formula Dependency Tree

Built by resolving every cross-sheet cell reference in `03-formula-registry.md` down to its Aggregate Root (see `06`), then counting edges. **[EVIDENCED]** — every edge below is backed by at least one real `='SheetName'!Cell` formula found in the workbook (edge weight = number of formula-template entries carrying that reference; full edge list generated during this analysis, available on request).

## Top-level flow (Input → KPI → Valuation)

```text
STAFFPLAN_CWS (hiring plan, role start dates)          COGS-PRICE-MARGIN_CWS (price list, discount tiers)
        │                                                          │
        ▼                                                          ▼
   Payroll ◄──────────────┐                              Pricing/Margin (part of Revenue)
   (STAFF_CWS/_DB)        │                                         │
        │                 │                              REV-SALES-FCAST_CWS (seasonality-driven unit fcast)
        │  headcount×comp │                                         │
        ▼                 │                                         ▼
   DepartmentBudget[SalesMkt]   DepartmentBudget[TechOps]      Revenue
   (COSM_CWS/_DB,                (DEV_CWS/_DB,                 (REV_DB, REV-REVCALC_CWS,
    COSM-BONUS, COSM-TRIP*)       feeds CapitalAssets via         COGS_DB, REV-REC-MAINT_CWS)
        │                         DEV_CWS!D80-D97 capex lines)          │
        │                                │                              │
        └────────────┬───────────────────┘                              │
                      │                                                  │
        OperatingExpense (OPEX-Y_DB/OPEX-M_CWS: Rent/Phone/Office/       │
        Accounting/Legal/Licenses/Taxes)                                 │
                      │                                                  │
        CapitalAssets (CAPEX _CWS → CAPEX-FA_CWS roll-forward            │
        → CAPEX-DEP_CWS straight-line depreciation schedule)             │
                      │                                                  │
                      ▼                                                  ▼
              ┌─────────────────────────────────────────────────────────┐
              │            IncomeStatement (FIN-P&L_CWS)                │
              │  Revenue − COGS = Gross Margin                          │
              │  − DepartmentBudget[SalesMkt] − DepartmentBudget[TechOps]│
              │  − Payroll (Exec/BizOps/Sales/TechOps salary+tax+bene)  │
              │  − OperatingExpense − Depreciation = Net Income         │
              └─────────────────────────────────────────────────────────┘
                      │                                    │
                      ▼                                    │
         WorkingCapital ◄── Revenue (drives AR via          │
         (REV-AR_CWS: AR roll-fwd;                          │
          COGS-INVENTORY_CWS: Inventory+AP roll-fwd)        │
                      │                                    │
                      ▼                                    ▼
              ┌─────────────────────────────────────────────────────────┐
              │       CashFlowStatement (FIN-CASHFLOW_CWS)              │
              │  Net Income + Depreciation − ΔAR − ΔInventory + ΔAP     │
              │  (Operating) − CAPEX (Investing) + Stockholders          │
              │  Contribution (Financing) = Net Δ Cash                  │
              └─────────────────────────────────────────────────────────┘
                      │                                    │
                      ▼                                    ▼
              ┌─────────────────────────────────────────────────────────┐
              │          BalanceSheet (FIN-BALANCE_CWS)                 │
              │  Assets: Cash(←CF) + AR(←WC) + Inventory(←WC) +         │
              │          Fixed Assets(←CapitalAssets)                   │
              │  Liab+Equity: AP(←WC) + Stockholders Contribution(←CF)  │
              │               + Retained Earnings + Net Income          │
              └─────────────────────────────────────────────────────────┘
                      │                                    │
                      ▼                                    ▼
         FinancialRatioAnalysis                    ValuationCapTable
         (FIN-STMT-ANALYSIS_DB: Current/Quick        (FIN-VALUE_DB build-up discount
          Ratio, AR/Inv/AP turnover,                  rate → FIN-VALUE_CWS NPV per
          Profit Margin, ROE — pure                   round → founder/investor
          pull-through, no new calc)                  ownership % & dilution)
```

## Example traced chain (one KPI end-to-end)

```text
COGS-PRICE-MARGIN_CWS!C5 (List Price, INPUT)
  → COGS-PRICE-MARGIN_CWS!E5 (Sale Price = List×(1−Discount))
  → REV-REVCALC_CWS!E7 (List Price pulled per unit)
  → REV-REVCALC_CWS!E10 (Sale Revenue = Price×Units)
  → REV_DB / COGS_DB!E82 (Total Revenue)
  → FIN-P&L_CWS!D10 (Product Revenue)
  → FIN-P&L_CWS!D129 (Net Revenue = ΣRevenue streams)
  → FIN-P&L_CWS!D207 (Net Income = Net Revenue − Total Expense)
  → FIN-CASHFLOW_CWS!C35 (Net Income, CF operating section)
  → FIN-BALANCE_CWS!D79 (Net Income, equity section)
  → FIN-STMT-ANALYSIS_DB!D14 (Profit Margin = Net Income / Revenue)
  → FIN-STMT-ANALYSIS_DB!D15 (Return on Equity = Net Income / Avg Equity)
```

Direction: List Price↑ (with Discount% held constant) → Sale Revenue↑ → Net Revenue↑ → Net Income↑ (if cost structure held constant) → Profit Margin↑ and ROE↑, *provided* the same price increase doesn't suppress Units (the workbook does not model price elasticity — Units and Price are independent input streams; this is a modeling simplification worth flagging if reused as validation ground truth).

## Presentation layer (chart feeds) — not a dependency in the business sense

Every `*_CHARTDAT` sheet and its Chartsheet consumers sit **downstream of everything**, pulling already-computed values (never raw inputs, never doing new calculation). This confirms the workbook keeps calculation and presentation separated — see `09-chart-registry.md`.

## Cross-cutting dependency not shown above

- `DepartmentBudget[SalesMkt] → DepartmentBudget[TechOps]` (1 reference): `COSM_CWS!C46/C47` (VOIP phone system, marketing web server) are pulled into `CAPEX _CWS!E12:E13` (Marketing capex), and `CAPEX _CWS` also pulls `DEV_CWS!D80-D97` for Technical Operations capex — i.e. **CapitalAssets is a shared consumer of both departments' capex requests**, not a producer-consumer relationship between the two departments themselves.
- `ValuationCapTable → CashFlowStatement` (1 reference): `FIN-CASHFLOW_CWS!C53` (Stockholders Contribution) pulls from `FIN-VALUE_CWS!C13`, i.e. financing-round cash injections modeled in the cap table flow back into the cash flow statement's financing section.
