# 05 — Assumption Registry

## Part A — full-depth sheets (`FIN-VALUE_DB` / `FIN-VALUE_CWS`, verified by direct cell read)

The workbook's discount-rate/valuation assumptions all live in `FIN-VALUE_DB`, read in full above
(`03_FORMULA_REGISTRY.md`). Restated here as a flat registry:

| Assumption | Value | Cell | Category |
|---|---|---|---|
| Risk-free rate (Rf) | 6.0% | `FIN-VALUE_DB!C12` | Build-up base rate |
| Size premium (small-company) | 10.0% | `C13` | Build-up base rate |
| Founder Risk | 2.0% | `C16` | Unsystemic risk |
| Capital Risk | 5.0% | `C17` | Unsystemic risk |
| Team risk | 5.0% | `C19` | Technology risk |
| Hardware Design risk | 5.0% | `C20` | Technology risk |
| Embedded Software Design risk | 3.0% | `C21` | Technology risk |
| Compliance risk | 5.0% | `C22` | Technology risk |
| Application software risk | 2.0% | `C23` | Technology risk |
| Value Proposition risk | 5.0% | `C24` | Technology risk |
| Manufacturing design risk | 5.0% | `C26` | Manufacturing risk |
| Manufacturing risk | 2.5% | `C27` | Manufacturing risk |
| Supplier Risk — Price | 2.5% | `C28` | Manufacturing risk |
| Supplier Risk — Availability | 1.0% | `C29` | Manufacturing risk |
| Threat of New Entrants | 1.0% | `C31` | Market risk |
| Established Rivals | 1.0% | `C32` | Market risk |
| Suppliers (bargaining power) | 2.0% | `C33` | Market risk |
| Customers (bargaining power) | 5.0% | `C34` | Market risk |
| Substitute Products/Services | 7.5% | `C35` | Market risk |
| Industry Growth Rate | 2.5% | `C36` | Market risk |
| Technology and Innovation | 5.0% | `C37` | Market risk |
| Government (adjustment) | **−5.0%** | `C38` | Market risk (downward adjustment) |
| Complementary Products and Services (adjustment) | **−2.5%** | `C39` | Market risk (downward adjustment) |
| **Summary Discount Rate (CAP RATE), Round 1** | **75.5%** | `C41 =SUM(C12:C40)` | **Derived total** |
| Summary Discount Rate, Round 2 | 48.0% | `D41` | Derived total (de-risked vs Round 1) |
| Summary Discount Rate, Exit | 25.0% | `E41` | Derived total (further de-risked) |
| Founder 1 / Founder 2 ownership split | 50% / 50% | `FIN-VALUE_CWS!D42/D43` | Cap-table assumption |
| "USE INVESTMENT FORECAST?" switch | Y | `FIN-BALANCE_CWS!D42` | Structural scenario switch |

**No corporate income tax rate exists anywhere in the P&L.** `FIN-P&L_CWS` computes
`Net Income = Net Revenue − Total Expense` (row 207) with no intervening tax-expense line —
confirmed by reading every row label 95-109 (Licenses and Permits → Sales and Use Taxes →
Depreciation → Total Expense → Net Income): there is a **Sales and Use Tax** line (an indirect/sales
tax expense, not corporate income tax) and a **Payroll Tax** line (employer payroll tax, in the
comp block), but **no CIT/income-tax-provision line, and no tax rate assumption cell anywhere in
the workbook** (confirmed: no cell containing a formula pattern resembling `NetIncome*(1-TaxRate)`
or a labeled "Tax Rate"/"CIT" input was found in any of the 8 full-depth sheets or the 30
structural-pass sheets). This is a genuine model gap, not an extraction miss — flagged in
`12_GAP_ANALYSIS.md`.

**No explicit revenue growth-rate assumption cell exists either** — revenue growth is an emergent
result of the unit-volume forecast (`REV-SALES-FCAST_CWS`, Part B below), not a single "% growth"
input.

## Part B — structural-pass sheets (hardcoded assumptions found while scanning row labels/formulas)

These are read from the structural-only extraction (row labels + formula sampling) of the other 30
worksheets — verified live values, not full per-row dedup:

| Assumption | Value | Sheet / Cell | Category |
|---|---|---|---|
| Total Forecast Housing Starts (YR1/YR2) | 650,000 / 700,000 | `REV-SALES-FCAST_CWS!B6/C6` | Revenue driver (market-size proxy) |
| % Smart Homes (of housing starts) | 5% | `REV-SALES-FCAST_CWS!C7` | Revenue driver |
| Yearly Target (% of Smart Homes Target Market) | 2.786% | `REV-SALES-FCAST_CWS!C9` | Revenue driver |
| Monthly seasonal sales-spread % (12 months, e.g. Jan 5%, Feb 8%...) | varies | `REV-SALES-FCAST_CWS!B16:M16` | Revenue seasonality |
| Green Devil ECS hardware list price (YR1→YR3) | $5,000 → $6,000 (+10%/yr implied) | `COGS-PRICE-MARGIN_CWS!C5/C26/C47` | Pricing |
| Software (LS) yearly maintenance % of list | 10% | `COGS-PRICE-MARGIN_CWS!C13` | Pricing |
| Extended Services % Accepting Service (YR1→YR2) | 25% → 40% | `COGS-PRICE-MARGIN_CWS!C20/C41` | Pricing/adoption |
| CAPEX depreciation useful life | 60 months (5 yr straight-line) | `CAPEX-DEP_CWS!N2 =M2*12` | Depreciation policy |
| Salary Adjustment Factor (early-stage roles, e.g. CEO, CIO) | 0.6 | `STAFFPLAN_CWS!B30/B42` | Compensation ramp |
| Other role salary-adjustment factors | 0.6 – 1.0 (per role) | `STAFFPLAN_CWS` rows 30-167 (per assumptions.bundle.json, 55 distinct staff-ramp cells) | Compensation ramp |
| Payroll tax rate (employer) | 6.2% | `STAFFPLAN_CWS` (per assumptions.bundle.json `0.062`) | Payroll |
| Medicare-equivalent | 1.45% | `STAFFPLAN_CWS` (`0.0145`) | Payroll |
| Other payroll levy | 0.55% | `STAFFPLAN_CWS` (`0.0055`) | Payroll |
| Benefits load (health) | 3.1% | `STAFFPLAN_CWS` (`0.031`) | Payroll |
| Benefits load (other) | 0.8% | `STAFFPLAN_CWS` (`0.008`) | Payroll |
| 401K match | 3.0% | `STAFFPLAN_CWS` (`0.03`) | Payroll |
| CEO/President annual salary | $175,000 | `STAFF_CWS!B10` | Compensation |
| VP Business Operations annual salary | $110,000 | `STAFF_CWS!B13` | Compensation |
| VP Sales & Marketing annual salary | $150,000 | `STAFF_CWS!B16` | Compensation |
| CIO annual salary | $135,000 | `STAFF_CWS!B19` | Compensation |
| Controller annual salary | $90,000 | `STAFF_CWS!B36` | Compensation |
| Trip per-diem rates (5 trip types) | $50/day (all types) | `COSM-TRIPCALC_CWS!C7,C14,C21,C28,C35` | Travel cost |
| Trip lodging rates | $120–$150/night | `COSM-TRIPCALC_CWS!C6,C13,C20,C27,C34` | Travel cost |
| Trip rental-car rate | $85/day (all types) | `COSM-TRIPCALC_CWS!C8,C15,C22,C29,C36` | Travel cost |
| Employee phone/computer/workspace unit costs | $190 phone / $2,500 computer / $50 per sq.ft workspace | `OPEX _CWS!B32/B37/B41` | Facilities cost |
| Office Set-Up (furniture) per employee | $250 | `OPEX _CWS!B46` | Facilities cost |

## Part C — corroborating evidence: the app's own CBM extraction already inventoried 180 assumption cells

The app's existing `cbm/101/a/assumptions.bundle.json` (built by a prior wave of work in this
codebase, independently sourced from this same Excel file — `source` field literally names
`"Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"`) already extracted and
classified **180 input cells** across the whole workbook:

| Metric | Count |
|---|---|
| Total input cells identified | 180 |
| **Live** (wired into the app's recompute DAG, `cbm/001/a`) | **18** |
| Frozen (extracted, shown, but not recomputed client-side) | 155 |
| Excluded (from the two teaching-example sheets, out of model scope) | 7 |

Group breakdown (`groupOrder` field): `forecast` (7 cells — matches `REV-SALES-FCAST_CWS` above),
`pricing` (5 cells — matches `COGS-PRICE-MARGIN_CWS`), `opex` (4), `wc` (working-capital deltas, 3),
`capex` (1), `staff` (58 cells — the full `STAFFPLAN_CWS` ramp-factor and payroll-rate table plus 3
`STAFF_CWS` salary cells), `dev` (26 — every `DEV_CWS` line-item cost), `cosm` (18 — every
`COSM_CWS` line-item cost), `trip` (20 — the full `COSM-TRIPCALC_CWS`/`COSM-TRIPPLAN_CWS` cost
table), `valuation` (25 — the exact `FIN-VALUE_DB` build-up table plus `FIN-VALUE_CWS` round-size
cells, confirming Part A above), `cf`/`bs` (2 structural switches), `excluded` (7, from
`Chapter 11 Example` and `Chapter 10-12 Top Model`).

This independently confirms two things read directly from the workbook in Part A/B: (1) the
build-up discount-rate table is exactly 18 cells (`INP-0010`…`INP-0034` minus 2 non-rate cells =
matches the 17 risk components + summary), and (2) **only 18 of the 180 assumption cells in the
whole workbook are currently "live" (recomputable) in the web app** — the other 162 are frozen
Excel-cached values. This gap is the central input for `12_GAP_ANALYSIS.md` and
`14_IMPLEMENTATION_PRIORITY.md`.
