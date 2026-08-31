# 01 — Workbook Inventory

Source file: `Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx` (project root, ~1.4MB, 42 worksheets + 21 chartsheets + `Table of Contents` + `NAMING` meta sheet).

## What this workbook actually is

This is a **CFI-style ("Pro Excel Financial Modeling") training workbook**, not a document authored for financial-app. It builds a fully-linked, cell-referenced 3-statement operating model for a **fictional hardware/software/services tech company** selling a product called "Green Devil Energy Control System (ECS)" plus attached software licenses and recurring maintenance/service revenue. It is generic Western/US-GAAP-style corporate finance, **not** Vietnamese-specific and **not** industry-matched to financial-app's domain (the app is a VN enterprise financial-analysis platform governed by VB-11/VB-14/VB-17/VB-18 legal citations — see `.claude/docs/`). Two sheets (`Chapter 11 Example`, `Chapter 10-12 Top Model`) are self-contained **teaching appendices** (a monthly mini 3-statement model and an NPV toy example) bundled with the course file — they are not part of the CBM company model and are excluded from the domain/aggregate-root analysis in `05`-`09`.

Despite the industry mismatch, the workbook is valuable as a **fully worked, internally consistent reference implementation** of standard corporate-finance mechanics: revenue build (units × price − discount), COGS/margin, AR/inventory/AP roll-forwards, CAPEX → fixed assets → straight-line depreciation, payroll build (FTE × comp × tax/benefit load), a linked Income Statement → Cash Flow → Balance Sheet, ratio analysis, and a build-up-method discount rate feeding NPV-based round valuation and cap-table dilution. That mechanical skeleton is what `05`–`09` extract; VN-specific legal formulas already live in the app's own `finance-formula-full-catalog.ts` and are not duplicated here (see `10-ui-gap-analysis.md`).

## Sheet inventory (42 worksheets)

| Sheet | Rows × Cols | Role |
|---|---|---|
| `Table of Contents` | 65×3 | Navigation index (alphabetical + sheet-order), no business data |
| `NAMING` | 98×11 | Internal sheet-renaming changelog (SORT/SPREADSHEET, MODEL/WORKSHEET tables) — meta, no business data |
| `Chapter 11 Example` | 42×7 | **Teaching appendix** — standalone NPV/investor-return toy example |
| `Chapter 10-12 Top Model` | 63×15 | **Teaching appendix** — standalone monthly 3-statement mini-model |
| `FIN-STMT-ANALYSIS_DB` | 182×55 | Ratio analysis (Liquidity/Cash Mgmt/Profitability) + full P&L/CF/BS re-presentation, pulled from the `FIN-*_CWS` sheets below |
| `FIN-M-SCHEDULE_DB` | 155×37 | Investment/financing round dates schedule |
| `FIN-P&L_CWS` | 208×65 | **Income Statement** calculation worksheet — pulls Revenue, COGS, dept costs (COSM/DEV), Payroll (STAFF), OPEX, Depreciation (CAPEX) → Net Income |
| `FIN-CASHFLOW_CWS` | 70×64 | **Cash Flow Statement** — Net Income + non-cash/WC adjustments + investing (CAPEX) + financing (equity) |
| `FIN-BALANCE_CWS` | 83×64 | **Balance Sheet** — assembled from Cash Flow, AR, Inventory, Fixed Assets, AP, Equity |
| `FIN-VALUE_DB` | 41×15 | Valuation discount-rate build-up method (CAPM-like qualitative risk-premium stack → "CAP RATE") |
| `FIN-VALUE_CWS` | 75×64 | Valuation & cap table — NPV per financing round, founder/investor ownership %, dilution, investor returns |
| `FIN_CHARTDAT` | 59×64 | Chart data feed (headcount, revenue, tech-ops cost, cash curve) — presentation layer only |
| `DEV_CHARTDAT` | 13×62 | Chart data feed for DEV (Technical Operations) department |
| `DEV_DB` | 395×75 | **Technical Operations department** budget rollup — headcount (IT/SysInt/SW/HW/Test eng roles) × comp, + dept opex + dept capex |
| `DEV_CWS` | 99×64 | Technical Operations dept opex line-item detail (IT, Systems Integration, SW Dev, HW Mfg, Test Eng — each has Software/Hardware/Maintenance/Lease/Training sub-lines) |
| `COSM_CHARTDAT` | 53×63 | Chart data feed for COSM (Sales & Marketing) department |
| `COSM-BONUS_CWS` | 96×67 | Sales commission/bonus plan calculation |
| `COSM_DB` | 168×75 | **Sales & Marketing department** budget rollup — headcount × comp, marketing/CRM/trip opex, dept capex |
| `COSM_CWS` | 49×63 | Sales & Marketing dept opex line-item detail |
| `REV-SALES-FCAST_CWS` | 54×20 | Unit sales forecast driven by a seasonality curve ("% Housing Starts") |
| `REV_DB` | 48×11 | Revenue summary (Hardware/Software/Service revenue, COGS, margin) |
| `COSM-TRIPCALC_CWS` | 37×4 | Per-trip cost calculator (T&E) |
| `COSM-TRIPPLAN_CWS` | 199×76 | Trip planning schedule (T&E, feeds COSM dept opex) |
| `COGS-INVENTORY_CWS` | 70×69 | Inventory unit/$ roll-forward + inventory-driven AP roll-forward |
| `COGS-PRICE-MARGIN_CWS` | 106×8 | Price list, discount tiers, product-bundle margin by service-adoption % |
| `COGS_DB` | 83×66 | COGS / gross margin by revenue option (hardware+license vs hardware+service bundles) |
| `REV-COGS_CHARTDAT` | 76×66 | Chart data feed combining revenue, COGS, margin, inventory, seasonality |
| `REV-REVCALC_CWS` | 42×66 | Revenue calculation detail (units × price − discount; COGS; service/maintenance) |
| `REV-REC-MAINT_CWS` | 144×72 | **Revenue recognition waterfall** for maintenance/subscription revenue (smoothing schedule) |
| `REV-AR_CWS` | 23×64 | Accounts Receivable roll-forward (Beg + Additions − Collections = End) |
| `CAPEX _CWS ` | 104×67 | CAPEX plan by department (Facilities/Marketing/Technical Operations) |
| `CAPEX-FA_CWS ` | 26×64 | Fixed asset roll-forward (Beginning + CAPEX = Ending; depreciation; net) |
| `CAPEX-FA_DB ` | 50×67 | Fixed asset summary (mirrors `CAPEX-FA_CWS`) |
| `CAPEX-DEP_CWS ` | 70×66 | Straight-line depreciation schedule (per-vintage CAPEX spread over useful-life months) |
| `OPEX-Y_DB ` | 40×9 | G&A operating expense yearly summary (Rent/Phone/Office/Accounting/Legal/Licenses/Taxes) |
| `OPEX-CAPEX_CHARTDAT ` | 27×63 | Chart data feed for OPEX + CAPEX/depreciation |
| `OPEX-M_CWS` | 41×66 | G&A operating expense monthly calculation worksheet |
| `OPEX _CWS ` | 47×64 | G&A operating expense detail (source for CAPEX Facilities/Marketing line items too) |
| `STAFF_CWS` | 572×79 | **Company-wide staffing** calculation worksheet — every role × every department × every month, FTE/salary/tax/benefit |
| `STAFFPLAN_CWS` | 183×7 | Headcount hiring plan (role start dates) |
| `STAFF_DB` | 71×102 | Staffing summary by department (Executive/Business Ops/Marketing&Sales/Technical Ops) × FTE/salary/tax/benefit |
| `STAFF_CHARTDAT` | 20×63 | Chart data feed for staffing |

Plus **21 dedicated Chartsheets** (separate sheet tabs holding only a chart, no grid) — see `09-chart-registry.md`.

## Methodology note — row-template deduplication (read before using `02`/`03`)

Excel models like this one build one formula per cell and **drag-fill** it across every time column (12 months × up to 6 years ⇒ up to ~79 columns per row). Registering every literal cell separately would produce tens of thousands of near-identical rows (`=STAFF_CWS!G87` copy-pasted across 79 columns with only the column letter changing) and would bury the actual business logic in noise — directly against §24-26 of the source instructions ("don't hardcode Excel results / don't copy Excel row → DB entity 1:1").

Instead, every row was scanned and formulas were collapsed into **templates**: cells in the same row that have the *same formula shape* (same relative-reference pattern once normalized to an offset from the current cell) collapse into one template entry, with a representative cell/formula and a count of how many literal cells share that shape. A row can still produce more than one template — e.g. a P&L row typically has one template for the 6 "YR n" annual columns and a different template for the 60 monthly columns underneath, because those are structurally different formulas (annual = `SUM` of 12 months; monthly = pulled from a driver sheet).

Result: **5,055 formula-template rows** (from what would otherwise be tens of thousands of literal cells) across the 40 in-scope worksheets (2 teaching appendices tagged separately), plus **167 pure-input rows** (hardcoded numeric assumptions, no formula). This is the granularity used in `02-input-registry.md` and `03-formula-registry.md` — it is complete/exhaustive at the *metric* level (no row skipped, no sheet skipped) while remaining traceable back to a real cell (`Cell` and `Col range` columns let you jump to the literal Excel location).

Classification convention used throughout `docs/excel-analysis/`: **[EVIDENCED]** = read directly from a workbook cell. **[INFERRED]** = derived from structural pattern (e.g. sheet purpose, domain boundary). **[ASSUMED]** = would need user confirmation. **[CONFLICT]** = Excel and current app logic disagree — see `10-ui-gap-analysis.md`.

## Charts (21 total)

All charts are `lineChart` or `barChart`+`lineChart` combos reading from a `*_CHARTDAT` worksheet (never directly from a `_CWS`/`_DB` calc sheet) — i.e. the model has a dedicated **presentation/chart-feed layer** decoupled from calculation, one instance of the "don't compute in the view" discipline this app's own `screen-runtime`/MVVM convention already follows. Full registry: `09-chart-registry.md`.

## Files in this analysis set

| # | File | Status |
|---|---|---|
| 01 | `01-workbook-inventory.md` | this file |
| 02 | `02-input-registry.md` | generated (167 rows; reconciled 100% in `14`) |
| 03 | `03-formula-registry.md` | generated (5,087 rows after 2026-08-03 gap-closure; reconciled 100% in `13`) |
| 04 | `04-dependency-tree.md` | domain-level narrative; cross-checked exhaustively in `15` |
| 05 | `05-domain-map.md` | 18 domains; confirmed complete in `18` |
| 06 | `06-aggregate-roots.md` | 12 roots as originally written; corrected to 11 in `18` |
| 07 | `07-kpi-registry.md` | ~55 claimed; corrected to ~40 in `19` |
| 08 | `08-table-registry.md` | 16 logical tables; corrected to 22 in `16` |
| 09 | `09-chart-registry.md` | 21 charts/85 series; verified exact in `17` |
| 10 | `10-ui-gap-analysis.md` | formalized into ID'd matrix in `20` |
| 11 | `11-screen-mapping.md` | — |
| 12 | `12-validation-matrix.md` | — |
| **13** | **`13-exhaustive-formula-coverage.md`** | **2026-08-03 audit — Gate #1/#2, formula coverage 100%** |
| **14** | **`14-input-coverage-audit.md`** | **input coverage 100%** |
| **15** | **`15-cross-sheet-dependency-map.md`** | **exhaustive 80-edge sheet dependency graph, 100%** |
| **16** | **`16-table-coverage-audit.md`** | **table coverage 100% (16→22 logical tables)** |
| **17** | **`17-chart-coverage-audit.md`** | **chart/series coverage 100%, verified vs raw XML** |
| **18** | **`18-domain-coverage-audit.md`** | **domain/aggregate-root audit, roots corrected 12→11** |
| **19** | **`19-kpi-coverage-audit.md`** | **KPI coverage 100%, count corrected ~55→~40** |
| **20** | **`20-excel-to-application-coverage.md`** | **19 material elements, ID'd coverage matrix** |
| **21** | **`21-zero-omission-register.md`** | **19 entries, zero silent omissions** |
| **22** | **`22-model-reconciliation-report.md`** | **final coverage report, all 5 STOP-gates pass** |
| **23** | **`23-ui-implementation-specification.md`** | **3 traced gap specs + 1 blocked formula gap, spec only — no code** |
