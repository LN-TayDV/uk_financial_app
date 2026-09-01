# 01 — Workbook Inventory

Source file: `.claude/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`
(1.38 MB). Read with `openpyxl` (`data_only=False` for formulas, `data_only=True` for cached
calculated values). All findings below trace to a live cell read (formula text or cached value),
never to a sheet name or defined-name label alone.

## 1. What this workbook actually is

This is **not** a resort/hospitality model (an early, corrected hypothesis — see the task brief).
Reading the live cell content of the core sheets shows a **generic technology hardware+software
startup 3-statement financial model / textbook teaching workbook**, titled "Pro Excel Financial
Modeling." It builds, chapter by chapter (see `Table of Contents`, `NAMING`, `Chapter 9 Chart`,
`Chapter 11 Example`, `Chapter 10-12 Top Model`):

1. A monthly **staffing plan** (`STAFF_CWS`) with named executive/functional roles — CEO/President,
   VP Business Operations, VP Sales & Marketing, CIO/Chief Technical Officer, Controller,
   Accounting Manager, Director HR, Director of Marketing, Director of Sales, Field Sales Engineer,
   Director of CRM, Customer Support Tech, IT Director, Systems Administrator, SW/HW developers,
   Test Engineers — each with employee-vs-consultant pay bases, taxes, benefits, bonus/commission.
2. Headcount-driven **OPEX** (phone/computer/workspace cost per employee, `OPEX _CWS`, `OPEX-M_CWS`).
3. **CAPEX** for facilities, IT, systems-integration, software-dev, hardware-dev and test-engineering
   equipment (`CAPEX _CWS`, `CAPEX-FA_CWS`, `CAPEX-DEP_CWS`).
4. Unit-based **COGS/inventory** for a physical hardware product ("Green Devil Energy Control System
   (ECS)") plus attached software/service options (`COGS-INVENTORY_CWS`, `COGS-PRICE-MARGIN_CWS`).
5. Unit-based **revenue forecast** seeded from "Total Forecast Housing Starts" × "% Smart Homes" ×
   "Yearly Target" (`REV-SALES-FCAST_CWS` — an IoT/smart-home hardware go-to-market), spread
   seasonally by month, plus software license/maintenance and recurring service revenue
   (`REV-REVCALC_CWS`, `REV-REC-MAINT_CWS`).
6. **Cost of Sales & Marketing** ("COSM" — confirmed by `NAMING!E17` = *"Cost of Sales & Marketing
   Calculation Worksheet"*, not a guess) — marketing expense, direct sales expense, CRM & tech
   support, and travel/trip costs (`COSM_CWS`, `COSM-BONUS_CWS`, `COSM-TRIPCALC_CWS`,
   `COSM-TRIPPLAN_CWS`).
7. Consolidated **P&L → Cash Flow → Balance Sheet** (`FIN-P&L_CWS`, `FIN-CASHFLOW_CWS`,
   `FIN-BALANCE_CWS`), a **ratio-analysis dashboard** (`FIN-STMT-ANALYSIS_DB`), and a **build-up-method
   discount-rate / NPV founder-investor valuation & cap-table model** (`FIN-VALUE_DB`, `FIN-VALUE_CWS`).
8. A **master schedule** of product/company milestones (`FIN-M-SCHEDULE_DB`) — dates only, no formulas.

The `NAMING` sheet (read in full) is the workbook's own legend and independently confirms every
module abbreviation's meaning — this resolves the STAFF/REV/COGS/COSM/DEV/OPEX/CAPEX/FIN naming
question from live cell content, not inference:

| Prefix | `NAMING` sheet's own description |
|---|---|
| STAFF | "Staff - Calculation Worksheet" / "Staff - Staffing Plan Worksheet" |
| REV | "Revenue Calculation Worksheet" / "Accounts Receivable Worksheet" |
| COGS | "Inventory and Inventory AP Worksheet" / "Product Pricing & Margin Worksheet" |
| COSM | "Cost of Sales & Marketing Calculation Worksheet" |
| DEV | "Cost of Product Development Calculation Worksheet" |
| OPEX | "Operational Expenditure Calculation Worksheet" |
| CAPEX | "Capital Plan Calculation Worksheet" / "Fixed Assets Calculation Worksheet" |
| FIN | "Company Profit & Loss / Cash Flow / Balance Sheet / Value and Investment Worksheet" |

`Chapter 10-12 Top Model` and `Chapter 11 Example` are small, self-contained **teaching examples**
(2-month toy P&L→CF→BS→ratio walkthrough, and a 3-round venture-financing NPV/ownership-dilution
example) — they are not wired into the main CBM engine; they exist to illustrate the mechanics the
big model implements at scale.

## 2. Sheet count, type, visibility

**63 sheets total: 42 worksheets + 21 chartsheets.** Verified via `wb.worksheets` / `wb.chartsheets`.
**No hidden sheets** — every sheet's `sheet_state == 'visible'`, confirmed by a fresh read of
`sheet_state` on all 63 sheets (matches the prior `wb_inventory.txt` scan, all listed `state=visible`).
**Total formula cells (workbook-wide, scanned): 75,322.** No embedded (in-worksheet) charts were
found — all 21 charts live on dedicated chartsheets (`ws._charts` is empty on every worksheet;
charts only exist on the `CHARTSHEET`-typed tabs).

Sheet order in the file (also the order in `Table of Contents!C2:C65`, "Contents -- In Sheet
Order") is grouped by module: meta → FIN → REV → DEV → COSM → COGS → REV(cont'd) → CAPEX → OPEX →
STAFF, each module's `_CWS` (calc worksheet) sheets followed by its `_DB` (dashboard) and
`_CHARTDAT` (chart-data staging) sheets and finally its chartsheets.

## 3. Defined names — 16 total, 14 dead

Read from `wb.defined_names` directly (not inferred):

| Name | Value | Destination | Status |
|---|---|---|---|
| `____W.O.R.K.B.O.O.K..C.O.N.T.E.N.T.S____` | `'Table of Contents'!$A$2` | resolves | live — anchor for the TOC hyperlink block |
| `TESTOFRANGE` | `STAFF_CWS!$B$10` | resolves | live — used once, in `STAFF_CWS!C10` (`=TESTOFRANGE/12`, CEO monthly salary) |
| `ADMIN_LBR` | `#REF!` | none | **dead** |
| `ADVENT_LBR` | `#REF!` | none | **dead** |
| `EQUES_LBR` | `#REF!` | none | **dead** |
| `FOOD_LBR` | `#REF!` | none | **dead** |
| `GENSTORE_LBR` | `#REF!` | none | **dead** |
| `GOLF_LBR` | `#REF!` | none | **dead** |
| `MAINT_LBR` | `#REF!` | none | **dead** |
| `MARKETING_LBR` | `#REF!` | none | **dead** |
| `MUSEUM_LBR` | `#REF!` | none | **dead** |
| `OUTFITTER_LBR` | `#REF!` | none | **dead** |
| `ROOMS_LBR` | `#REF!` | none | **dead** |
| `SALES_LBR` | `#REF!` | none | **dead** |
| `SECURITY_LBR` | `#REF!` | none | **dead** |
| `TELECOM_LBR` | `#REF!` | none | **dead** |

**These 14 `#REF!` names are the entire basis of the earlier "resort/hospitality" hypothesis and are
confirmed broken template artifacts** — no live formula in any of the 75,322 formula cells scanned
references any of them. They are cruft left over from an earlier/different template this workbook
was built from and carry zero business logic. This is the single most important correction from the
prior pass: **name ≠ logic**; only the two resolvable defined names (`TESTOFRANGE`,
`____W.O.R.K.B.O.O.K...`) do anything.

## 4. Cross-sheet reference pattern

The workbook follows a strict **layered calc-worksheet → dashboard → chart-data → chartsheet**
pipeline per module, and a strict **module → FIN roll-up** pipeline at the top:

```
STAFF_CWS (headcount+pay, 16,867 formulas, the largest sheet)
   -> STAFFPLAN_CWS (headcount summary + salary-adjustment factors)
   -> STAFF_DB, STAFF_CHARTDAT (dashboards/chart feeds)
   -> OPEX _CWS, COSM-TRIPPLAN_CWS, COSM-BONUS_CWS (headcount-driven cost)
   -> FIN-P&L_CWS (salaries/wages/bonus/tax rows, e.g. D46 =STAFF_CWS!G212)

REV-SALES-FCAST_CWS (unit sales driver, housing-starts based)
   -> REV-REVCALC_CWS (unit price x volume -> revenue, COGS, gross margin)
   -> COGS-INVENTORY_CWS, COGS-PRICE-MARGIN_CWS, COGS_DB (inventory/margin)
   -> REV-AR_CWS, REV-REC-MAINT_CWS (AR + recurring revenue)
   -> FIN-P&L_CWS (D114 ='REV-REVCALC_CWS'!D10 etc.)

DEV_CWS / COSM_CWS / OPEX-M_CWS (department opex, headcount + trip driven)
   -> DEV_DB / COSM_DB / OPEX-Y_DB (yearly roll-ups)
   -> FIN-P&L_CWS (D141 =DEV_CWS!D15, D133 =COSM_CWS!C19, D172 ='OPEX-M_CWS'!E6)

CAPEX _CWS -> CAPEX-FA_CWS, CAPEX-DEP_CWS -> FIN-BALANCE_CWS (D56 ='CAPEX-FA_CWS '!C19)
             -> FIN-CASHFLOW_CWS (C48 ='CAPEX _CWS '!E40*-1)

FIN-P&L_CWS -> FIN-CASHFLOW_CWS (C35 ='FIN-P&L_CWS'!D207)
            -> FIN-BALANCE_CWS (D79 ='FIN-CASHFLOW_CWS'!C35)
            -> FIN-VALUE_CWS (C4 ='FIN-CASHFLOW_CWS'!C65) -> FIN-VALUE_DB (discount-rate build-up)
            -> FIN-STMT-ANALYSIS_DB (read-only mirror of P&L/CF/BS + 6 ratios)
            -> FIN_CHARTDAT -> FIN_CHART-* chartsheets (3)
```

Every module's `_CHARTDAT` sheet is a **staging/reshaping layer** (row-per-series, one formula per
period column, e.g. `COSM_CHARTDAT!C16 =COSM_DB!C110`) that exists solely to feed its chartsheets —
chartsheets never reference calc worksheets directly.

## 5. Master sheet list (all 63, type/visibility/size)

| # | Sheet | Type | Formulas | Notes |
|---|---|---|---|---|
| 1 | Table of Contents | Worksheet | 0 | Alphabetical + sheet-order hyperlink index |
| 2 | Chapter 11 Example | Worksheet | 33 | Teaching example — venture financing NPV/dilution |
| 3 | NAMING | Worksheet | 0 | Sheet-abbreviation legend (source of Section 1 table above) |
| 4 | Chapter 10-12 Top Model | Worksheet | 138 | Teaching example — 2-month P&L→CF→BS→ratios walkthrough |
| 5 | FIN-STMT-ANALYSIS_DB | Worksheet | 599 | Ratio dashboard + full P&L/CF/BS mirror |
| 6 | FIN-M-SCHEDULE_DB | Worksheet | 0 | Milestone/date schedule, no formulas |
| 7 | FIN-P&L_CWS | Worksheet | 4,494 | Consolidated monthly P&L, 5 years |
| 8 | FIN-CASHFLOW_CWS | Worksheet | 1,116 | Consolidated monthly cash flow |
| 9 | FIN-BALANCE_CWS | Worksheet | 1,100 | Consolidated monthly balance sheet |
| 10 | FIN-VALUE_DB | Worksheet | 18 | Build-up discount-rate dashboard |
| 11 | FIN-VALUE_CWS | Worksheet | 505 | NPV valuation + founder/investor cap table |
| 12 | FIN_CHART-Cash Curve Monthly | Chartsheet | — | LineChart, "Monthly Profit and Loss and Cash Flow" |
| 13 | FIN_CHART-NO-INVEST | Chartsheet | — | LineChart, "Cash Curve With No Investment" |
| 14 | FIN_CHART-YES-INVEST | Chartsheet | — | LineChart, "Cash Curve with Investment" |
| 15 | FIN_CHARTDAT | Worksheet | 1,696 | Chart-data staging for the 3 FIN chartsheets |
| 16 | REV_CHART-REV-HC | Chartsheet | — | LineChart, untitled, revenue series |
| 17 | DEV_CHART-Operating Expense | Chartsheet | — | LineChart, "DEV_CHART-Operating Expensee" (sic) |
| 18 | DEV_CHARTDAT | Worksheet | 420 | Chart-data staging for DEV chartsheets |
| 19 | DEV_DB | Worksheet | 12,966 | Product-development dashboard (largest `_DB`) |
| 20 | DEV_CHART-TECHOPS-COST | Chartsheet | — | LineChart, untitled |
| 21 | DEV_CHART-HC-DEPTCOST | Chartsheet | — | LineChart, untitled |
| 22 | DEV_CWS | Worksheet | 490 | Product-development cost calc worksheet |
| 23 | COSM_CHART-HC-UNITSSOLD | Chartsheet | — | LineChart, "SALES & MKT HEADCOUNT AND UNITS SOLD" |
| 24 | COSM_CHART-SAL-WAGES | Chartsheet | — | LineChart, "COSM-SALARIES & WAGES" |
| 25 | COSM_CHART-REVPERHEAD | Chartsheet | — | LineChart, untitled |
| 26 | COSM_CHARTDAT | Worksheet | 1,515 | Chart-data staging for COSM chartsheets |
| 27 | COSM-BONUS_CWS | Worksheet | 2,042 | Bonus & commission plan calc |
| 28 | COSM_DB | Worksheet | 4,813 | Sales & marketing dashboard |
| 29 | COSM_CWS | Worksheet | 366 | Sales & marketing cost calc worksheet |
| 30 | REV-SALES-FCAST_CWS | Worksheet | 110 | Top-level unit sales forecast (housing-starts driven) |
| 31 | REV_DB | Worksheet | 199 | Revenue summary dashboard |
| 32 | COSM-TRIPCALC_CWS | Worksheet | 20 | Per-trip-type cost assumptions |
| 33 | COSM-TRIPPLAN_CWS | Worksheet | 7,984 | Full trip plan by role x month (2nd-largest sheet) |
| 34 | COGS_CHART-INVENTORY | Chartsheet | — | LineChart, "Yearly Inventory and AP Balance" |
| 35 | COGS-INVENTORY_CWS | Worksheet | 1,242 | Inventory + AP roll-forward |
| 36 | COGS-PRICE-MARGIN_CWS | Worksheet | 187 | Product pricing & margin by year |
| 37 | COGS_DB | Worksheet | 2,943 | Contribution-to-margin analysis dashboard |
| 38 | COGS_CHART_MARGIN | Chartsheet | — | LineChart, "Total Contribution to Margin by Sales Option" |
| 39 | REV_CHART-MONTH-SPREAD | Chartsheet | — | LineChart, "Sales Units Forecast Spread by Month" |
| 40 | REV-COGS_CHARTDAT | Worksheet | 1,682 | Chart-data staging for REV/COGS chartsheets |
| 41 | REV-REVCALC_CWS | Worksheet | 1,340 | Unit price x volume -> revenue/COGS/margin calc |
| 42 | REV_CHART-SEASONAL | Chartsheet | — | LineChart, "Monthly Housing Starts (Past 5 Years)" |
| 43 | REV-REC-MAINT_CWS | Worksheet | 990 | Recurring service + maintenance revenue by cohort-month |
| 44 | REV-AR_CWS | Worksheet | 403 | Accounts-receivable roll-forward |
| 45 | REV_CHART-REVCHART | Chartsheet | — | LineChart, "Company Revenue Summary" |
| 46 | CAPEX _CWS  | Worksheet | 1,174 | Capital plan by department |
| 47 | CAPEX-FA_CWS  | Worksheet | 476 | Fixed-asset roll-forward |
| 48 | CAPEX-FA_DB  | Worksheet | 170 | Capital plan & fixed-assets dashboard |
| 49 | CAPEX-DEP_CWS  | Worksheet | 2,023 | Straight-line depreciation schedule (60-month) |
| 50 | OPEX _CHART | Chartsheet | — | LineChart, "OPERATING EXPENSE SUMMARY" |
| 51 | CAPEX_CHART | Chartsheet | — | BarChart, "Company Capital Expenditures and Depreciation" |
| 52 | OPEX-Y_DB  | Worksheet | 139 | Yearly OPEX dashboard |
| 53 | Chapter 9 Chart | Chartsheet | — | BarChart, untitled (teaching-chapter example) |
| 54 | OPEX-CAPEX_CHARTDAT  | Worksheet | 795 | Chart-data staging for OPEX/CAPEX chartsheets |
| 55 | OPEX-M_CWS | Worksheet | 1,272 | Monthly OPEX calc (rent/phone/admin/legal/tax/depreciation) |
| 56 | OPEX _CWS  | Worksheet | 1,636 | Headcount-driven phone/computer/workspace cost calc |
| 57 | STAFF_CWS | Worksheet | 16,867 | Staffing + pay calc (largest sheet in the workbook) |
| 58 | STAFFPLAN_CWS | Worksheet | 538 | Staffing plan summary + salary-adjustment factors |
| 59 | STAFF_DB | Worksheet | 277 | Staff executive dashboard |
| 60 | Chart Example Chapter 9 | Chartsheet | — | LineChart, untitled (teaching-chapter example) |
| 61 | STAFF_CHARTDAT | Worksheet | 544 | Chart-data staging for STAFF chartsheets |
| 62 | STAFF CHART_Total FTE & Cost | Chartsheet | — | LineChart, "Company Total Headcount and Cost of Salaries & Wages" |
| 63 | STAFF_CHART TOT HC | Chartsheet | — | LineChart, "Company Total Headcount" |

**Total: 75,322 formula cells across the 42 worksheets.** The three largest sheets — `STAFF_CWS`
(16,867), `DEV_DB` (12,966), `COSM-TRIPPLAN_CWS` (7,984) — account for over half the workbook's
formula volume, consistent with the model's core mechanic: **almost everything downstream is driven
by monthly, per-role headcount**.
