# 06 — DDD Aggregate Root Map

> **Correction note (2026-08-04):** Originally listed 12 aggregate roots. `18-domain-coverage-audit.md` re-verified aggregate root #12 (`FinancingSchedule`) against a fresh full-cell scan and found its source sheet (`FIN-M-SCHEDULE_DB`) is 100% empty (150 text-header cells, 0 formulas, 0 inputs) — not "headers + 2 input rows" as originally stated. It has been removed as a standalone aggregate root (see §12 below); the financing-round dates/amounts it was thought to own live directly in `ValuationCapTable`'s own sheet (`FIN-VALUE_CWS`). **11 aggregate roots, not 12.** Also refreshed `Payroll`'s formula-count stat (§5) from the original 1,061/5,055 to the mechanically re-counted 1,247/5,087, resolving the `UNRESOLVED` flag left in `18`.

11 aggregate roots identified (not 1-per-sheet, not 1-per-KPI — grouped by business ownership, consistency boundary, and calculation boundary per source-prompt §9). Each spec follows §10's structure. Classification: **[EVIDENCED]** = read directly from the workbook; **[INFERRED]** = derived from structural pattern, flagged inline.

---

### 1. `Revenue`
- **Purpose:** Convert unit demand + price list into recognized revenue and gross margin across three streams (Hardware/Product, Software+Maintenance, Service).
- **Business responsibility:** Owns the price list, discount tiers, unit forecast, and the Hardware/Software/Service revenue split.
- **Inputs:** List Price, Discount % (`COGS-PRICE-MARGIN_CWS`), seasonality curve `% Housing Starts` (`REV-SALES-FCAST_CWS`), unit-cost components (Energy Monitor, Packaging, Documentation, Software/Media).
- **Entities:** `ProductLine` (Green Devil ECS hardware), `SoftwareLicense`, `ServiceContract`.
- **Value Objects:** `Price` (list + discount%), `RevenueBundle` (Option 1: ECS+License+Service vs Option 2: ECS+Service, evidenced in `COGS_DB` rows 15-32).
- **Domain rules [EVIDENCED]:** `Sale Revenue = List Price × (1 − Discount%)`; `Gross Margin % = Gross Margin / Sale Revenue` guarded against divide-by-zero (`IF(E43>0,...,0)` pattern found in every margin formula); On-Line Service Units = `ROUNDUP(Units × %AcceptingService, 0)`.
- **Calculations:** Unit Sales → Sale Revenue → COGS → Gross Margin $ / % (see `07-kpi-registry.md` for exact formulas).
- **Invariants:** Total Revenue = Product + Software(+Maintenance) + Service revenue (evidenced `FIN-P&L_CWS!D129 = D127+D122+D116`); Gross Margin % ∈ [effectively 0,1] under normal inputs, not enforced by the workbook itself.
- **Outputs:** Product/Software/Service Revenue, Total COGS, Gross Margin $/%.
- **Dependencies:** feeds `IncomeStatement`, `WorkingCapital` (AR), `DepartmentBudget` (only 3 references, S&M/TechOps capex requests reference `COSM_CWS`/`DEV_CWS` not the reverse).
- **Time dimension:** Annual (YR0-YR5) + Monthly (60 columns) parallel tracks, annual = SUM of monthly.
- **UI consumers (Excel):** `REV_CHART-REVCHART`, `REV_CHART-MONTH-SPREAD`, `COGS_CHART_MARGIN`.

---

### 2. `WorkingCapital`
- **Purpose:** Track the cash-conversion cycle components that aren't pure P&L: what's owed to the company (AR) and what the company owes for inventory (Inventory + AP).
- **Business responsibility:** Roll-forward accounting — every period's ending balance must reconcile to beginning + activity.
- **Inputs:** Total Sales (from `Revenue`), Cost of Inventory (from `Revenue`'s pricing model), forecasted sale units.
- **Entities:** `ReceivableBalance`, `InventoryPosition`, `PayableBalance`.
- **Domain rules [EVIDENCED]:** `Ending AR = Beg AR + Additions(Sales) − Subtractions(Collections)`; `Ending Inventory$ = Beg Inventory$ + Inventory In − Inventory Out`, where Inventory In is driven by forecasted future sales (a look-ahead build policy, `COGS-INVENTORY_CWS!C34 = C47-(C30-C38)`); `Payable Balance = Beg Payable + Inventory Purchases − Payable Reductions`.
- **Invariants:** Beg-of-period balance in period N = End-of-period balance in period N−1 (roll-forward chain, evidenced throughout).
- **Outputs:** AR balance, Inventory balance ($ and units), AP balance, ΔAR/ΔInventory/ΔAP (used by `CashFlowStatement`).
- **Dependencies:** consumes `Revenue`; feeds `CashFlowStatement` (as the 3 working-capital adjustment lines) and `BalanceSheet` directly.
- **Note [INFERRED]:** No DIO/Days-Inventory-Outstanding or CCC (Cash Conversion Cycle) metric is computed anywhere in this workbook despite Inventory being tracked — the workbook computes an `Inventory turnover` ratio in `FIN-STMT-ANALYSIS_DB` but not a DIO-in-days or CCC. Relevant: financial-app's `fn-apar-001` explicitly has a CCC KPI that renders "N/A" because DIO doesn't exist anywhere in the app either — this Excel confirms the same gap exists even in the reference model, so it is not something the app forgot to port from a working example; a DIO/CCC calc would need to be designed fresh either way (see `10-ui-gap-analysis.md`).

---

### 3. `CapitalAssets`
- **Purpose:** Plan, acquire, and depreciate fixed assets across all departments.
- **Business responsibility:** Owns the capital-request → asset roll-forward → depreciation-schedule chain.
- **Inputs:** Department capital requests (Facilities, Marketing & Sales, Technical Operations — evidenced `CAPEX _CWS` rows 7-38, sourced partly from `OPEX _CWS` (furniture/computers) and `COSM_CWS`/`DEV_CWS` (dept-specific equipment)).
- **Entities:** `CapitalRequestLine`, `FixedAssetPool`, `DepreciationVintage` (one per year's CAPEX cohort, depreciated on its own schedule).
- **Domain rules [EVIDENCED]:** `Total Capital Plan = ΣFacilities + ΣMarketing&Sales + ΣTechnicalOperations`; `Fixed Assets Ending = Beginning + CAPEX`; Depreciation is **straight-line per vintage**, each year's CAPEX amount is spread across its own useful-life month count starting the month it's incurred (evidenced by the `CAPEX-DEP_CWS` matrix referencing each `CAPEX _CWS!$col$40` total once per vintage row).
- **Invariants:** Accumulated Depreciation only increases (no evidence of asset disposal/write-off logic in this workbook — a simplification).
- **Outputs:** Fixed Assets (net), Accumulated Depreciation, period Depreciation expense (feeds `IncomeStatement` as a non-cash opex line and `CashFlowStatement` as an add-back).
- **Dependencies:** consumes department budgets' capital requests; feeds `IncomeStatement` (depreciation), `BalanceSheet` (net PP&E), `CashFlowStatement` (capex outflow + depreciation add-back).

---

### 4. `OperatingExpense`
- **Purpose:** Company-wide G&A costs not owned by any single department.
- **Business responsibility:** Rent, Phone (Local/Long-Distance/800/Cell), Office & Admin (Postage/Shipping/Banking/Misc), Accounting & Other, Legal (Corporate/Partnership/Patent), Licenses & Permits, Sales & Use Taxes.
- **Inputs:** Flat monthly/yearly cost assumptions per line item (all [EVIDENCED] as hardcoded inputs in `OPEX-Y_DB`/`OPEX-M_CWS`).
- **Domain rules [EVIDENCED]:** Each category totals its sub-lines (`Total Phone = Local + Long Distance + 800 + Cell`, etc.); no formula-driven scaling with headcount or revenue was found — these are static assumptions, not activity-based.
- **Outputs:** Total Operating Expense (G&A only — excludes department-specific opex and payroll, which are separate lines in `IncomeStatement`).
- **Dependencies:** feeds `IncomeStatement`, `CapitalAssets` (Furniture/Office Computers CAPEX sourced from `OPEX _CWS`).

---

### 5. `Payroll`
- **Purpose:** Convert a headcount plan into salary, tax, and benefit cost, split by role and department.
- **Business responsibility:** The single source of truth for compensation cost across the entire company (Executive, Business Operations, Sales & Marketing, Technical Operations — all 4 top-level departments pull from here).
- **Inputs:** `STAFFPLAN_CWS` hiring plan (role start dates), per-role FTE/salary assumptions.
- **Entities:** `Role` (e.g. "IT Director", "SW Developer I" — ~30 distinct roles evidenced across `DEV_DB`/`COSM_DB`/`STAFF_DB`), `Employee/Contractor FTE`, `CommissionBonusPlan` (`COSM-BONUS_CWS`, Sales dept only).
- **Domain rules [EVIDENCED]:** `Total Payroll Expense = Salary&Wages + Taxes + Benefits`; `Taxes as % Employee Wages` and `Benefits as % Employee Wages` are computed (not assumed) ratios (`=TotalTaxes/TotalWages`), i.e. the tax/benefit *rate* is an output metric derived from a separate per-role tax/benefit assumption, not a single flat company-wide rate.
- **Outputs:** FTE count, Salary & Wages, Taxes, Benefits, Total Payroll Expense — all sliceable by department.
- **Dependencies:** feeds `IncomeStatement` directly (Executive/BizOps payroll) and `DepartmentBudget` (Sales&Mkt / TechOps payroll, which those aggregates then re-expose as part of their own totals).
- **This is the single largest aggregate root by formula count** (1,247 of 5,087 formula entries, mechanically re-tallied from `03-formula-registry.md`'s per-section headers) — reflects the workbook's per-role × per-month granularity, not extra business complexity.

---

### 6. `DepartmentBudget` (2 instances: `[SalesMkt]`, `[TechOps]`)
- **Purpose:** Represent a department as a consistency-bounded budget owner: its own headcount subset (from `Payroll`), its own opex line items, its own capital requests, and (Sales & Marketing only) its own travel/trip planning and commission plan.
- **Business responsibility:** Each department "owns" the decision of how its allocated budget breaks down into sub-categories; Income Statement only needs the department *total*.
- **Entities `[SalesMkt]`:** Marketing Expense, Direct Sales Expense, CRM & Tech Support, Trip Costs (`COSM-TRIPCALC_CWS`/`COSM-TRIPPLAN_CWS`), Commission/Bonus (`COSM-BONUS_CWS`).
- **Entities `[TechOps]`:** IT, Systems Integration, Software Development, Hardware & Manufacturing, Test Engineering — each with its own Software/Hardware/Maintenance/Lease/Training sub-lines (evidenced `DEV_CWS` rows 6-97) and its own capex request lines (LAN Server, Database Server, Test Equipment, etc.).
- **Domain rules [EVIDENCED]:** `Dept Total = ΣSub-categories`; capex/opex line items for a department are 1:1 owned by that department (no shared line items found between COSM and DEV).
- **Outputs:** Total department opex (feeds `IncomeStatement`), department capex requests (feeds `CapitalAssets`).
- **Dependencies:** consumes `Payroll` (headcount subset) and `Revenue` (very thin — 3 references, mostly headcount-related, not revenue-share); feeds `IncomeStatement` and `CapitalAssets`.
- **Note:** Executive and Business Operations departments exist in `Payroll`/`IncomeStatement` but have **no** dedicated `DepartmentBudget` instance — they're payroll-only, no opex/capex sub-structure in this workbook.

---

### 7. `IncomeStatement`
- **Purpose:** Aggregate Revenue, COGS, department budgets, payroll, operating expense, and depreciation into Net Income.
- **Business responsibility:** Presentation/aggregation only — does not own new business rules beyond summation (see `05-domain-map.md` note).
- **Domain rules [EVIDENCED]:** `Net Revenue = ProductRevenue + SoftwareRevenue + ServiceRevenue`; `Total Expense = Payroll + OperatingExpense + DepartmentBudget[SalesMkt] + DepartmentBudget[TechOps] + Depreciation`; `Net Income = Net Revenue − Total Expense`; `Cumulative Net Income` is a running total across periods.
- **Invariants:** Every line item on this statement is traceable to exactly one upstream aggregate — no line item is computed twice from different sources (checked during formula extraction, no conflicting dual-sourcing found).
- **Outputs:** Net Income (feeds `CashFlowStatement`, `BalanceSheet`, `FinancialRatioAnalysis`).
- **Dependencies:** consumes `Revenue`, `Payroll`, `OperatingExpense`, `DepartmentBudget[×2]`, `CapitalAssets` (depreciation only).

---

### 8. `CashFlowStatement`
- **Purpose:** Reconcile accrual Net Income to the change in cash balance.
- **Domain rules [EVIDENCED]:** `Operating CF = Net Income + Depreciation − ΔAR − ΔInventory + ΔAP`; `Investing CF = −CAPEX`; `Financing CF = Stockholders Contribution`; `Net Δ Cash = Operating + Investing + Financing`; `Ending Cash = Beginning Cash + Net Δ Cash`.
- **Invariants:** Ending Cash(period N) = Beginning Cash(period N+1) (roll-forward chain, evidenced).
- **Dependencies:** consumes `IncomeStatement` (Net Income, Depreciation), `WorkingCapital` (the 3 deltas), `CapitalAssets` (capex), `ValuationCapTable` (financing inflows — `Stockholders Contribution` pulled from `FIN-VALUE_CWS!C13`); feeds `BalanceSheet`.
- **Modeling note [EVIDENCED]:** The workbook maintains **two parallel cash-flow tracks** — "with investment forecast" and "no investment" — toggled by a `USE INVESTMENT FORECAST? Y/N` flag (`FIN-BALANCE_CWS!$D$42`), used to compare runway with vs. without a planned financing round. This is a real modeling pattern (scenario toggle on a single aggregate), not two separate aggregates.

---

### 9. `BalanceSheet`
- **Purpose:** Point-in-time snapshot assembled from the other aggregates' ending balances.
- **Domain rules [EVIDENCED]:** `Total Assets = Cash + AR + Inventory + Net Fixed Assets`; `Total Liabilities = AP + Long-Term Liabilities`(evidenced always 0 in this model — no long-term debt instrument found); `Total Equity = Stockholders Contribution + Retained Earnings + Net Income`; `Total Assets = Total Liabilities + Total Equity` (the fundamental accounting identity — **not itself asserted by a formula**; it holds only because every line item traces back to the same upstream aggregates consistently — see `12-validation-matrix.md` for whether this actually balances numerically).
- **Dependencies:** consumes `CashFlowStatement` (ending cash, stockholders contribution), `WorkingCapital` (AR, Inventory, AP), `CapitalAssets` (net fixed assets).
- **Invariant risk:** No plug/balancing formula was found — if any upstream aggregate has an error, the balance sheet will not visibly flag it (no `IF(Assets<>Liab+Equity, "ERROR", "")` check exists in this workbook, unlike the `CHECKSUM` rows found on several `*_CWS` sheets for other reconciliations).

---

### 10. `FinancialRatioAnalysis`
- **Purpose:** Read-only ratio layer computed from `IncomeStatement` + `BalanceSheet`, no new state.
- **Domain rules [EVIDENCED]:** `Current Ratio = Total Current Assets / Total Current Liabilities`; `Quick Ratio = (Cash+AR) / Total Current Liabilities`; `AR Turnover = Revenue / AR`; `Inventory Turnover = COGS / (Avg Inventory)` i.e. `COGS/(Inventory/2)`; `AP Turnover = COGS / (Avg AP)`; `Profit Margin = Net Income / Revenue`; `Return on Equity = Net Income / (Avg Equity)` i.e. `/(Equity/2)`.
- **Note [INFERRED]:** using `/2` for "average" balance is a simplification that only approximates a true average (should be `(Begin+End)/2`, not `Ending/2`) — worth flagging as a **[CONFLICT]** candidate if a screen elsewhere in financial-app computes a proper two-point average (financial-app's `fn-cfo-001` DuPont already uses proper multi-period averaging based on the UI inventory — see `10`).
- **Dependencies:** pure consumer, no downstream consumers within this workbook (it's the terminal ratio-reporting layer).

---

### 11. `ValuationCapTable`
- **Purpose:** Determine company value at each financing round and how that dilutes founder/investor ownership.
- **Business responsibility:** Owns the discount-rate build-up methodology and the share-issuance/dilution math.
- **Entities:** `FinancingRound` (First Round, Second Round, Exit — each with its own date and NPV base), `Shareholder` (Founder 1/2, Investor 1/2), `ShareClass`.
- **Domain rules [EVIDENCED]:** Discount rate ("CAP RATE") = **sum of a qualitative risk-premium stack** — Rf (6%) + Risk premium (10%) + a dozen company-specific risk add-ons (Founder Risk, Capital Risk, Team, Hardware Design, Compliance, Manufacturing, Supplier Risk, competitive-forces risks modeled Porter's-5-Forces-style: Threat of New Entrants, Established Rivals, Suppliers, Customers, Substitutes, plus Industry Growth/Tech Innovation/Government/Complementary Products) — a **build-up method**, not CAPM. `Round NPV = NPV(discount rate, cash flow series from FIN-VALUE_CWS)`. `Value Per Share = Company Value / Total Shares Issued`. `New Investor Shares = ExistingShares/(1−OwnershipTarget%) − ExistingShares` (standard post-money dilution formula).
- **Invariants:** `Total Ownership % = Σ all shareholders' % = 1` (evidenced by a summing check row, though not asserted as an error condition).
- **Outputs:** Company Value per round, ownership % per shareholder, investor returns at exit.
- **Dependencies:** consumes `CashFlowStatement`'s no-investment cash curve (to determine cash *need*, which drives how much to raise); feeds `CashFlowStatement`'s financing section (`Stockholders Contribution`) back — a genuine two-way dependency between `CashFlowStatement` and `ValuationCapTable`.

---

### ~~12. `FinancingSchedule` (`FIN-M-SCHEDULE_DB`)~~ — removed, see correction note above

**[REMOVED, 2026-08-04]** Originally described as a thin supporting entity for `ValuationCapTable`. A fresh full-cell scan (`18-domain-coverage-audit.md`, `15-cross-sheet-dependency-map.md`) found `FIN-M-SCHEDULE_DB` is **100% empty**: 150 cells, all plain-text year/month column headers (`YR 0`, `YR 1`, `Jan`…`Dec`), zero formulas, zero numeric inputs — it is the only in-scope sheet with zero cross-sheet edges in the 80-edge dependency graph. There is no evidenced financing-schedule data anywhere in this workbook; the sheet is an unused authoring scaffold, not a populated aggregate. The financing-round dates and amounts `ValuationCapTable` actually uses are embedded directly in `FIN-VALUE_CWS`'s own column headers (e.g. "NPV from June YR 1") — already owned by aggregate root #11, no separate aggregate needed.

---

## Aggregate root dependency summary (from `04-dependency-tree.md` edge counts)

```
Payroll ──────► DepartmentBudget[TechOps]   (153 refs)
Payroll ──────► DepartmentBudget[SalesMkt]  (112 refs)
Payroll ──────► IncomeStatement              (29 refs)
Payroll ──────► OperatingExpense             (15 refs)
IncomeStatement ──► FinancialRatioAnalysis   (64 refs)
BalanceSheet ──────► FinancialRatioAnalysis  (17 refs)
CashFlowStatement ─► FinancialRatioAnalysis  (13 refs)
DepartmentBudget[×2] ──► CapitalAssets       (13 refs)
Revenue ──────► IncomeStatement, WorkingCapital, DepartmentBudget[×2]
CashFlowStatement ◄──► ValuationCapTable     (bidirectional, 6 refs)
WorkingCapital ──► CashFlowStatement, BalanceSheet
CapitalAssets ──► BalanceSheet, CashFlowStatement
```
