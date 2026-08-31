# 07 — KPI Registry (curated headline metrics, narrative depth)

`03-formula-registry.md` is the exhaustive mechanical index (5,055 entries). This file is the curated subset — the ~55 metrics an executive or analyst would actually look at — with full business-rule narrative per source-prompt §5 (Domain → Aggregate Root → Metric → Dependencies → Formula → Direction). All **[EVIDENCED]** directly from workbook cells unless marked otherwise.

---

## Revenue & Margin

**Sale Revenue** — Domain: Revenue · Aggregate Root: `Revenue`
Formula: `Sale Revenue = List Price × (1 − Discount %)` (`REV-REVCALC_CWS!E10`)
Dependencies: List Price (input, `COGS-PRICE-MARGIN_CWS`), Discount % (input), Units (from `REV-SALES-FCAST_CWS`)
Direction: List Price↑ → Revenue↑ · Discount%↑ → Revenue↓ · Units↑ → Revenue↑ (linear, no elasticity modeled)

**Gross Margin %** — Domain: Revenue · Aggregate Root: `Revenue`
Formula: `= Gross Margin $ / Sale Revenue`, guarded `IF(Revenue>0, ..., 0)`
Dependencies: Sale Revenue, Total COGS
Direction: COGS↑ (holding Revenue constant) → Gross Margin %↓

**Total Revenue** — Domain: Revenue · Aggregate Root: `Revenue`
Formula: `= Product Revenue + Total Software Revenue + Total Service Revenue` (`FIN-P&L_CWS!D129`)
Direction: any of the 3 streams↑ → Total Revenue↑ (additive, no cannibalization modeled)

**Maintenance / Recurring Subscription Revenue** — Domain: Revenue Recognition · Aggregate Root: `Revenue`
Formula: pulled from `REV-REC-MAINT_CWS` waterfall (smoothing schedule) into `COGS_DB!E74/E79`
Dependencies: % Accepting Service (input), Yearly Access Fee (= Software list price, `COGS-PRICE-MARGIN_CWS!D5`)
Note [INFERRED]: no deferred-revenue liability recognized — full amount hits P&L in-period (see `06-aggregate-roots.md` note on `Revenue`).

---

## Working Capital

**Accounts Receivable (Ending)** — Domain: Working Capital · Aggregate Root: `WorkingCapital`
Formula: `= Beg AR + Additions(Sales) − Subtractions(Collections)` (`REV-AR_CWS!C19`)
Dependencies: Total Sales (from `Revenue`)
Direction: Sales↑ (collections lagging) → AR↑ → (feeds Balance Sheet Assets↑, Cash Flow Operating↓)

**Inventory ($, Ending)** — Domain: Working Capital · Aggregate Root: `WorkingCapital`
Formula: `= Beg Inventory$ + Inventory In − Inventory Out` (`COGS-INVENTORY_CWS!C48`); Inventory In is a **look-ahead build** driven by forecasted future sale units, not just replenishment of what sold
Direction: forecasted demand↑ → Inventory build↑ → Cash tied up↑

**Accounts Payable (Ending)** — Domain: Working Capital · Aggregate Root: `WorkingCapital`
Formula: `= Beg Payable + Inventory Purchases − Payable Reductions` (`COGS-INVENTORY_CWS!C69`)
Direction: Inventory Purchases↑ → AP↑ → (Cash Flow Operating↑, a source of financing)

**Current Ratio** — Domain: Financial Ratio Analysis · Aggregate Root: `FinancialRatioAnalysis`
Formula: `= Total Current Assets / Total Current Liabilities` (`FIN-STMT-ANALYSIS_DB!D5`)
Direction: Current Assets↑ or Current Liabilities↓ → ratio↑ (more liquid)

**Quick (Acid Test) Ratio** — Domain: Financial Ratio Analysis · Aggregate Root: `FinancialRatioAnalysis`
Formula: `= (Cash + AR) / Total Current Liabilities` — excludes Inventory (`FIN-STMT-ANALYSIS_DB!D6`)

**AR Turnover** — Formula: `= Total Revenue / AR` (`FIN-STMT-ANALYSIS_DB!D9`)
**Inventory Turnover** — Formula: `= COGS / (Inventory/2)` (`FIN-STMT-ANALYSIS_DB!D10`) — [INFERRED simplification, see `06`]
**AP Turnover** — Formula: `= COGS / (AP/2)` (`FIN-STMT-ANALYSIS_DB!D11`)

---

## Cost Structure

**Total Payroll Expense** — Domain: Human Capital · Aggregate Root: `Payroll`
Formula: `= Salary&Wages + Taxes + Benefits`, summed across Executive/BizOps/Sales&Mkt/TechOps departments (`STAFF_DB!B14`)
Direction: Headcount↑ or per-role comp↑ → Payroll↑

**Taxes as % Employee Wages / Benefits as % Employee Wages** — Aggregate Root: `Payroll`
Formula: `= Total Taxes / Total Wages`, `= Total Benefits / Total Wages` — outputs, not fixed assumptions (per-role tax/benefit inputs drive the blended rate)

**Total Operating Expense (G&A)** — Aggregate Root: `OperatingExpense`
Formula: `= ΣRent + ΣPhone + ΣOffice&Admin + ΣAccounting + ΣLegal + ΣLicenses + ΣTaxes` (`FIN-P&L_CWS!D205` component)

**Department Total (Sales & Marketing / Technical Operations)** — Aggregate Root: `DepartmentBudget[×2]`
Formula: `= ΣMarketing + ΣDirectSales + ΣCRM&TechSupport + ΣTripCosts + Commission` (S&M) / `= ΣIT + ΣSysInt + ΣSWDev + ΣHWMfg + ΣTestEng + ΣTripCosts` (TechOps)

**Total Capital Plan** — Aggregate Root: `CapitalAssets`
Formula: `= ΣFacilities + ΣMarketing&Sales(capex) + ΣTechnicalOperations(capex)` (`CAPEX _CWS!E40`)

**Depreciation (period)** — Aggregate Root: `CapitalAssets`
Formula: straight-line, per-CAPEX-vintage schedule (`CAPEX-DEP_CWS`); feeds `IncomeStatement` as non-cash expense and `CashFlowStatement` as add-back.

---

## Income Statement / Profitability

**Gross Margin $ (company total)** — Aggregate Root: `IncomeStatement`
Formula: `Revenue − COGS`

**Net Income** — Aggregate Root: `IncomeStatement`
Formula: `= Net Revenue − Total Expense`, where `Total Expense = Payroll + OperatingExpense + DeptBudget[SalesMkt] + DeptBudget[TechOps] + Depreciation` (`FIN-P&L_CWS!D207`)
Direction: Revenue↑ or any cost component↓ → Net Income↑

**Cumulative Net Income** — running total across periods (`FIN-P&L_CWS!D208`)

**Profit Margin** — Aggregate Root: `FinancialRatioAnalysis`
Formula: `= Net Income / Revenue` (`FIN-STMT-ANALYSIS_DB!D14`)

**Return on Equity (ROE)** — Aggregate Root: `FinancialRatioAnalysis`
Formula: `= Net Income / (Total Equity / 2)` (`FIN-STMT-ANALYSIS_DB!D15`) — single-point "average" simplification, see `06`
Cross-reference: financial-app's `fn-cfo-001` computes ROE via full 3-factor / 5-factor DuPont decomposition (Net Margin × Asset Turnover × Equity Multiplier) with proper multi-period series — **more rigorous than this Excel's ROE**, not a gap (see `10`).

---

## Cash Flow

**Net Cash from Operating Activities** — Aggregate Root: `CashFlowStatement`
Formula: `= Net Income + Total Adjustments`, where `Total Adjustments = Depreciation − ΔAR − ΔInventory + ΔAP` (`FIN-CASHFLOW_CWS!C45`)

**Net Cash Used in Investing** — Formula: `= −CAPEX` (`FIN-CASHFLOW_CWS!C50`)

**Net Cash from Financing** — Formula: `= Stockholders Contribution` (from `ValuationCapTable` round proceeds)

**Net Δ Cash** / **Ending Cash Balance** — Formula: `= Operating + Investing + Financing`; `Ending = Beginning + NetΔ` roll-forward

---

## Balance Sheet

**Total Assets** — `= Cash + AR + Inventory + Net Fixed Assets`
**Total Liabilities + Equity** — `= AP + LongTermLiab(=0) + StockholdersContribution + RetainedEarnings + NetIncome`
**Net Fixed Assets** — `= Fixed Assets(gross) + Accumulated Depreciation` (accumulated depreciation stored as a negative)

---

## Valuation & Cap Table

**Summary Discount Rate ("CAP RATE")** — Aggregate Root: `ValuationCapTable`
Formula: `= Σ(Rf + Risk Premium + 12 company-specific risk add-ons)` — a **build-up method**, not CAPM (`FIN-VALUE_DB!C41`). Components: Founder Risk(2%), Capital Risk(5%), Team(5%), Hardware Design(5%), Embedded SW Design(3%), Compliance(5%), App SW Risk(2%), Value Proposition(5%), Manufacturing Design(5%), Manufacturing(2.5%), Supplier Risk-Price(2.5%), Supplier Risk-Availability(1%), Threat of New Entrants(1%), Established Rivals(1%), Suppliers(2%), Customers(5%), Substitutes(7.5%), Industry Growth(2.5%), Tech Innovation(5%), Government(−5%), Complementary Products(−2.5%), on top of Rf(6%)+base risk premium(10%).
Direction: any risk factor↑ → discount rate↑ → Round NPV↓ → Company Value↓ → founders' effective ownership retained per dollar raised↓ (more dilution needed to raise the same amount)

**Round NPV (First/Second Round, Exit)** — Formula: `= NPV(discount rate, cash flow series)` (Excel `NPV()` function)

**Investor Shares Issued** — Formula: `= ExistingShares/(1 − TargetOwnership%) − ExistingShares` (standard post-money dilution)

**Value Per Share** — Formula: `= Company Value / Total Shares Issued`

---

## Cross-cutting metric NOT found anywhere in this workbook (relevant to gap analysis)

- **Days Inventory Outstanding (DIO) in days**, and **Cash Conversion Cycle (CCC) = DSO + DIO − DPO** — the workbook computes Inventory *Turnover* (COGS/AvgInventory, a "times per year" ratio) but never converts it to a days-based DIO, and never computes CCC. This matches a gap already present in financial-app (`fn-apar-001`'s CCC KPI renders "N/A" for the same missing-DIO reason) — see `10-ui-gap-analysis.md`.
- **WACC / CAPM-based cost of capital** — the workbook's `ValuationCapTable` uses a qualitative build-up method instead; financial-app's `fn-cfo-101` already implements true CAPM+WACC, which is the more standard approach for an *operating* company's discount rate (the build-up method here is more appropriate for an early-stage/illiquid private valuation context, which is what this Excel is actually modeling — a startup raising rounds).
