# 10 — UI Gap Analysis

Compares the Excel-derived domain model (`05`-`09`) against financial-app's **current UI inventory** (44 fe-built `fn-*` screens, audited directly from each screen's `business-analysis.md`; full inventory: see companion research notes referenced in `11-screen-mapping.md`). Classification per source-prompt §16: **MATCH / MISSING / INCORRECT / SUPERFICIAL / DUPLICATED / MISPLACED / LEGACY**.

**Framing caveat, read first:** financial-app and this Excel are *not* solving the same problem. The Excel is an **internal operating model** for a startup (build your own revenue forecast, staff plan, department budgets, capex plan, then derive financial statements from them, then raise capital against them). financial-app is an **external financial-analysis platform** — it *consumes* a company's already-filed financial statements (BCTC) and analyzes them (ratios, valuation, credit risk, M&A, cash forecasting from bank/AR/AP data). Roughly a third of the Excel's domains (Sales Forecasting, Pricing & Margin unit-economics, Payroll/HR budgeting, Department Budgets) have **no reason to exist** in financial-app — that's a scope difference, not a gap, and is called out as such below rather than mis-marked MISSING.

## MATCH

| Excel domain / aggregate root | financial-app screen(s) | Note |
|---|---|---|
| `IncomeStatement`, `BalanceSheet`, `CashFlowStatement` | `fn-data-002` (BCTC B01/B02/B03) | Same 3-statement structure (VN B01/B02/B03 forms vs the Excel's US-style layout — same content, different legal presentation format). App version is TT99/2025-compliant; Excel is not VN-specific by nature. |
| `FinancialRatioAnalysis` (Current/Quick Ratio, Profit Margin, ROE) | `fn-cfo-001` (ROE via 3-/5-factor DuPont), scattered ratio KPIs across `fn-apar-*`/`fn-cfo-002` | App's ROE computation is **more rigorous** than the Excel's (full DuPont decomposition + multi-period series vs the Excel's single-point `NetIncome/(Equity/2)`) — not a gap, an improvement already in place. |
| `WorkingCapital` (AR side) | `fn-apar-001` (AR aging + DSO) | Different view (aging-by-due-date vs Excel's period roll-forward) but same underlying AR domain, same DSO metric. |
| `WorkingCapital` (AP side) | `fn-apar-002` (AP aging + DPO) | Same relationship as above. |
| `ValuationCapTable`'s discount-rate half | `fn-cfo-101` (WACC/CAPM) | App uses true CAPM+WACC (appropriate for a going-concern operating company); Excel uses a qualitative build-up method (appropriate for an early-stage private company raising rounds) — different methodologies for different contexts, both legitimate, **not a conflict to resolve**, just two tools for two situations. |
| NPV-based decision analysis | `fn-cfo-003` (NPV/IRR/MIRR/PI + Monte Carlo + real options) | App's investment-appraisal screen is substantially more sophisticated than the Excel's simple `NPV()` per financing round. |

## MISSING (Excel has it, financial-app has no equivalent anywhere)

| Excel table/domain | Why it matters | Recommendation |
|---|---|---|
| **Inventory roll-forward / Inventory register** (`WorkingCapital`, TBL-08 half) | financial-app has AR aging (`fn-apar-001`) and AP aging (`fn-apar-002`) but **nothing for Inventory** — no screen anywhere tracks inventory balance, turnover, or a roll-forward. For a platform doing full financial-statement analysis this is a real hole: `Inventory` is a Balance Sheet line item (`fn-data-002` shows it as a flat field) but has no dedicated analysis screen the way AR/AP do. | Flag for a future BA cycle — likely an `fn-apar-1xx`-style or new module screen: Inventory position + DIO. Do **not** design silently as part of this task; this is `new-logic` scope per the standing rule. |
| **DIO (Days Inventory Outstanding) & CCC (Cash Conversion Cycle)** | The Excel doesn't compute this either (confirmed in `06`/`07`) — so this isn't "the Excel does it and the app doesn't," it's "neither does it, but the app's `fn-apar-001` already has a CCC KPI slot that renders `N/A` for exactly this missing-DIO reason." This *independently* confirms the gap `fn-apar-001`'s own business-analysis.md already flagged — the Excel doesn't hand us a working DIO formula to copy, so a CCC screen would need fresh formula design, not extraction from this workbook. | Already known to the team (flagged in `fn-apar-001` BA doc). This analysis adds no new formula to import — just corroborates the gap is real and cross-module (not an oversight isolated to one screen). |
| **CAPEX / Fixed Asset register with depreciation schedule** (`CapitalAssets`) | No financial-app screen tracks a company's fixed-asset base, capex trend, or depreciation schedule as a first-class analysis object — `fn-cfo-004` Tab 3 (Lease vs Buy) touches capex decisions but doesn't maintain an asset register. | Potential future screen if the platform wants to analyze a target company's capex intensity / asset efficiency (e.g. for M&A due diligence in `fn-cfo-006`, which currently has no capex/asset visibility). |
| **Cap table / ownership dilution / investor-returns** (`ValuationCapTable`'s equity half) | No financial-app screen models share ownership %, dilution across financing rounds, or investor returns at exit. `fn-cfo-006` (M&A) computes deal NPV/synergies/premium but not a post-deal ownership/dilution table. | Likely genuinely out of scope — financial-app analyzes established companies' financials, not early-stage cap tables. Flag as a **scope decision for the user**, not an automatic backlog item. |
| **Financing round schedule** (`FinancingSchedule`) | Minor/thin aggregate even in the source Excel (mostly empty placeholders). | Not worth pursuing independently of the cap-table gap above. |

## OUT OF SCOPE (Excel has it, financial-app deliberately doesn't need it — not a gap)

| Excel domain | Why it's out of scope |
|---|---|
| `Revenue` demand/pricing/unit-economics model (units × price − discount, bundle margin by adoption %) | financial-app analyzes a company's *actual reported* revenue (via `fn-data-002`), it doesn't build a bottom-up unit-economics forecast for that company's products. |
| `Payroll` / Human Capital (FTE × role × comp) | financial-app is not an internal HR/payroll budgeting tool. |
| `DepartmentBudget[SalesMkt]`, `DepartmentBudget[TechOps]` (internal cost-center budgets, T&E, commission plans) | Same reasoning — internal departmental budgeting is out of financial-app's product scope (external financial analysis, not internal ERP). |
| `REV-SALES-FCAST_CWS` seasonality/demand curve | Same — this is *the analyzed company's own* internal sales-ops tool, not something an external analysis platform would rebuild. |

## INCORRECT / CONFLICT

No case was found where a financial-app screen's formula **contradicts** the Excel's formula for the same metric — the ROE-averaging difference noted under MATCH is a methodology *upgrade* in the app, not a conflict to resolve in the app's favor of the (less rigorous) Excel.

One genuine **[CONFLICT]** worth recording, discovered by the UI audit but *not* related to this Excel comparison — surfacing it here anyway since it sits inside the `WorkingCapital`/`FinancialRatioAnalysis` domain this analysis also covers: `fn-data-003` hard-codes a BCTC-vs-bank cash reconciliation threshold at 0.15% while `fn-data-103` (the screen meant to be the SSOT for that exact threshold) mocks it at 2% — these were never reconciled. Not something this Excel analysis can resolve (the Excel has no equivalent reconciliation-tolerance concept at all); flagged here only because it was seen during the cross-reference pass.

## SUPERFICIAL / DUPLICATED / MISPLACED / LEGACY

Not assessed — determining these categories requires reading each screen's actual `.vm.ts`/`.vue` implementation (does the KPI shown on screen have a real underlying calculation, or is it a static mock number with no formula behind it?), which is outside what `business-analysis.md` documents alone can answer, and outside this task's scope (Phase 9 in the source prompt calls for reading "Screen / Component / Table / Chart / KPI / Input / Filter / Calculation / API / Domain" — the API/Calculation layer wasn't inspected here). **[BLOCKED]** — Reason: would require reading `*.vm.ts` source for all 44 screens, a much larger task than the docs-based inventory performed. Required information: explicit user request to extend this audit into source-code inspection, screen-by-screen.

## Net assessment

The Excel is genuinely useful as: (1) a **worked, internally-consistent example** of standard 3-statement mechanics (roll-forwards, depreciation schedules, ratio formulas) that can sanity-check formula correctness in `fn-data-002`/`fn-cfo-001` if ever needed (see `12-validation-matrix.md`); (2) a **prompt for two possibly-worth-scoping gaps** (Inventory analysis, CAPEX/asset register) that exist independently of this Excel but that the Excel's structure makes easy to see clearly. It is **not** a template to copy screens from — financial-app's own screens are, domain-for-domain, already more sophisticated than this training workbook everywhere they overlap.
