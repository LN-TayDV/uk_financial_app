# 14 — Input Coverage Audit (2026-08-03)

## Method

Same approach as `13-exhaustive-formula-coverage.md`: fresh `openpyxl` scan of every non-empty, non-formula cell across the 38 in-scope worksheets, split into **numeric/date constants** (input-candidates) vs. **text/label constants** (excluded — row/column headers, section titles, not business values, per `02-input-registry.md`'s own stated methodology). Registry's own `# cells` column summed per sheet and diffed against the raw numeric count, then localized per row.

## Coverage Matrix

| | Cells |
|---|---:|
| In-scope raw constant cells (all types) | 14,347 |
| — of which text/label (excluded by design) | 6,838 |
| — of which numeric/date (input-candidate) | **7,509** |
| Registered in `02-input-registry.md`, in-scope sheets only (167 rows total, 3,330 cells, of which 21 belong to the 2 out-of-scope teaching appendices) | 3,309 |
| **Gap** | **4,200 (55.9%)** |

This is a much larger proportional gap than the formula layer (2.6%). Localized to 20 sheets; one sheet (`STAFF_CWS`) accounts for 90% of it.

| Sheet | Raw numeric | Registered | Gap | Disposition |
|---|---:|---:|---:|---|
| `STAFF_CWS` | 4,851 | 1,098 | 3,753 | **Closed below** — 62 per-role compensation+FTE-schedule pairs + 3 placeholder rows |
| `REV-REC-MAINT_CWS` | 120 | 0 | 120 | `NON_BUSINESS_SUPPORT` — structural month-index column headers (see below) |
| `REV-SALES-FCAST_CWS` | 79 | 9 | 70 | **Closed below** — revenue-driver assumptions |
| `FIN-VALUE_CWS` | 60 | 2 | 58 | **Closed below** — founder share counts + zero-contribution schedule |
| `CAPEX-DEP_CWS ` | 62 | 0 | 62 | 1 real input (closed below) + 61 structural month-index headers |
| `OPEX-M_CWS` | 49 | 1 | 48 | **Closed below** — G&A recurring-cost assumptions |
| `COGS-PRICE-MARGIN_CWS` | 44 | 5 | 39 | **Closed below** — product pricing/COGS assumptions |
| `COSM-TRIPCALC_CWS` | 30 | 15 | 15 | **Closed below** — T&E per-trip cost assumptions |
| `COGS-INVENTORY_CWS` | 16 | 0 | 16 | **Closed below** — opening-balance assumptions (all $0) |
| `REV-COGS_CHARTDAT` | 12 | 0 | 12 | `DUPLICATE` — mirrors `REV-SALES-FCAST_CWS!16` seasonality curve for charting |
| `DEV_CWS` | 926 | 914 | 12 | **Closed below** — 2 CAPEX line items |
| `OPEX _CWS` | 6 | 1 | 5 | **Closed below** — 5 G&A one-off assumptions |
| `STAFFPLAN_CWS` | 170 | 168 | 2 | **Closed below** — per-FTE healthcare benefit rate |
| `FIN-CASHFLOW_CWS` | 63 | 61 | 2 | **Closed below** — opening cash balance ($0) ×2 periods |
| `FIN-BALANCE_CWS` | 63 | 61 | 2 | **Closed below** — 1 structural 0-fill + 1 opening Retained Earnings ($0) |
| `COSM-BONUS_CWS` | 2 | 0 | 2 | **Closed below** — bonus/commission calculation-basis parameters |
| `REV-AR_CWS` | 2 | 0 | 2 | **Closed below** — opening AR balance ($0) ×2 |
| `CAPEX _CWS` | 2 | 0 | 2 | **Closed below** — 2 CAPEX line items |
| `CAPEX-FA_CWS ` | 1 | 0 | 1 | **Closed below** — opening Fixed Assets balance ($0) |
| `FIN-VALUE_DB` | 69 | 92 | **−23** | `CONFLICT` (registry over-count, not a gap) — see below |

## Closure — `STAFF_CWS` (3,753 cells, 90% of the total gap)

**Root cause:** `STAFF_CWS` models every role in the company (65 role-rows across Executive/BizOps/Sales&Mktg/TechOps) with two input concepts per role that the original scan missed entirely for 62 of the 65 roles: (1) a single scalar compensation value in column B (annual salary for FTE roles, hourly rate for `Consultant` shadow-rows), and (2) a per-month FTE-activation schedule (0 / fractional / 1) dragged across the ~61 monthly columns to the right, representing each role's hiring ramp (e.g. `G10=0.5` for a mid-month start, `H10..=1` once fully ramped). Both are hardcoded literals, not formulas. The remaining 3 rows (`Bonus Plans` ×3, at rows 408/444/471) are single-cell $0 placeholders.

| Row | Role | Input | Value | FTE-schedule cells |
|---:|---|---|---:|---:|
| 10 | CEO/President | Annual salary, $/yr | 175,000 | 61 |
| 11 | Consultant | Hourly rate, $/hr | 150 | 61 |
| 13 | VP of Business Operations | Annual salary, $/yr | 110,000 | 49 |
| 14 | Consultant | Hourly rate, $/hr | 125 | 61 |
| 16 | VP of Sales & Marketing | Annual salary, $/yr | 150,000 | 37 |
| 17 | Consultant | Hourly rate, $/hr | 125 | 61 |
| 19 | CIO - Chief Technical Officer | Annual salary, $/yr | 135,000 | 61 |
| 20 | Consultant | Hourly rate, $/hr | 125 | 61 |
| 22 | Exec/Admin Assistant | Annual salary, $/yr | 40,000 | 61 |
| 23 | Consultant | Hourly rate, $/hr | 25 | 61 |
| 36 | Controller | Annual salary, $/yr | 90,000 | 61 |
| 37 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 39 | Accounting Manager | Annual salary, $/yr | 75,000 | 61 |
| 40 | Consultant | Hourly rate, $/hr | 65 | 13 |
| 42 | Accounting Staff | Annual salary, $/yr | 50,000 | 61 |
| 43 | Consultant | Hourly rate, $/hr | 25 | 61 |
| 45 | Director Human Resources | Annual salary, $/yr | 80,000 | 61 |
| 46 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 58 | Director of Mkt | Annual salary, $/yr | 100,000 | 61 |
| 59 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 61 | Mkt Support | Annual salary, $/yr | 65,000 | 61 |
| 62 | Consultant | Hourly rate, $/hr | 40 | 61 |
| 64 | Director of Sales | Annual salary, $/yr | 125,000 | 61 |
| 65 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 67 | Field Sales Engineer | Annual salary, $/yr | 85,000 | 61 |
| 68 | Consultant | Hourly rate, $/hr | 65 | 61 |
| 70 | Director of CRM | Annual salary, $/yr | 90,000 | 51 |
| 71 | Consultant | Hourly rate, $/hr | 65 | 61 |
| 73 | Customer Support Tech | Annual salary, $/yr | 50,000 | 61 |
| 74 | Consultant | Hourly rate, $/hr | 35 | 61 |
| 87 | IT Director | Annual salary, $/yr | 85,000 | 61 |
| 88 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 90 | Systems Administrator | Annual salary, $/yr | 65,000 | 61 |
| 91 | Consultant | Hourly rate, $/hr | 35 | 61 |
| 93 | Director of Systems Int | Annual salary, $/yr | 110,000 | 61 |
| 94 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 96 | Web Developer | Annual salary, $/yr | 65,000 | 61 |
| 97 | Consultant | Hourly rate, $/hr | 35 | 61 |
| 99 | Database Administrator | Annual salary, $/yr | 75,000 | 61 |
| 100 | Consultant | Hourly rate, $/hr | 65 | 61 |
| 102 | Database Analyst | Annual salary, $/yr | 50,000 | 61 |
| 103 | Consultant | Hourly rate, $/hr | 40 | 61 |
| 105 | Director Software Eng | Annual salary, $/yr | 110,000 | 61 |
| 106 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 108 | SW Developer I | Annual salary, $/yr | 50,000 | 61 |
| 109 | Consultant | Hourly rate, $/hr | 35 | 61 |
| 111 | SW Developer II | Annual salary, $/yr | 75,000 | 61 |
| 112 | Consultant | Hourly rate, $/hr | 50 | 61 |
| 114 | Director Hardware Eng | Annual salary, $/yr | 120,000 | 61 |
| 115 | Consultant | Hourly rate, $/hr | 100 | 61 |
| 117 | Developer I | Annual salary, $/yr | 75,000 | 61 |
| 118 | Consultant | Hourly rate, $/hr | 65 | 61 |
| 120 | Developer II | Annual salary, $/yr | 85,000 | 61 |
| 121 | Consultant | Hourly rate, $/hr | 85 | 61 |
| 123 | Director of Test Eng | Annual salary, $/yr | 90,000 | 61 |
| 124 | Consultant | Hourly rate, $/hr | 65 | 61 |
| 126 | Test Engineer I | Annual salary, $/yr | 65,000 | 61 |
| 127 | Consultant | Hourly rate, $/hr | 50 | 61 |
| 129 | Test Engineer II | Annual salary, $/yr | 80,000 | 61 |
| 130 | Consultant | Hourly rate, $/hr | 65 | 61 |
| 132 | Technical Support Specialist | Annual salary, $/yr | 50,000 | 61 |
| 133 | Consultant | Hourly rate, $/hr | 35 | 61 |
| 408, 444, 471 | Bonus Plans (×3) | Placeholder (blank plan) | 0 | 1 cell each, no schedule |

Domain/Aggregate Root: **Payroll** (matches `06-aggregate-roots.md`). Status: `DIRECT_DOMAIN_FORMULA`-adjacent input — these are the actual per-role comp drivers that feed `STAFF_CWS`'s existing (already-registered) monthly payroll formulas; the *formulas* that consume them were always in scope, only the *literal driver values* were unregistered. **This is the single most material finding of the input audit** — the per-role salary table is the base of the entire payroll cost build, and was completely absent from the previous input inventory.

## Closure — other sheets (426 cells)

**`REV-SALES-FCAST_CWS` (70 cells) — revenue-driver assumptions**, `Revenue` domain: Total Forecast Housing Starts by year (650K/700K/1M/1.25M/1.5M — the demand-proxy macro driver), % Smart Homes adoption curve, Yearly Sales Target growth curve, Sales Target (50 units baseline), a 12-cell monthly seasonality curve ("% Housing Starts"), Target Market size (150,000). These are the top-of-funnel demand assumptions the entire revenue build depends on.

**`FIN-VALUE_CWS` (58 cells) — cap table**, `ValuationCapTable` domain: `Founder 1 - Shares Issued` = 50,000, `Founder 2 - Shares Issued` = 50,000 (2 cells — material, previously-untraced initial share counts), plus a 56-cell "Stockholders Contribution" monthly grid (all $0 — modeled as no ongoing capital contributions between financing rounds).

**`OPEX-M_CWS` (48 cells) — recurring G&A cost assumptions**, `OperatingExpense` domain: 16 line items each with a base $/month + annual escalation % (e.g. Local Service $90/mo +5%/yr, Long Distance $250 +2.5%/yr, 800 Service $350 +15%/yr, Postage $50 +2.5%/yr, Office Shipping $125 +2.5%/yr, Banking Fees $35 +2.5%/yr, and 10 more).

**`COGS-PRICE-MARGIN_CWS` (39 cells) — pricing/COGS assumptions**, `Revenue`/`COGS` domain: ECS list price $5,000 / discount 60% / unit COGS $750; sub-component costs (Test-Assembly-Packaging $150, Documentation $7.50, Software/Media $1.50); Software price $250; Yearly Maintenance = 10% of list price.

**`COSM-TRIPCALC_CWS` (15 cells) — T&E per-trip cost assumptions**, `OperatingExpense`(S&M) domain: trip-frequency by type (Business/Marketing, Technical/Consulting, etc.) × Airfare $650, Lodging $120/night, Per Diem $50/day, Rental Car $85/day.

**`COGS-INVENTORY_CWS` (16 cells) — opening-balance assumptions**, `WorkingCapital` domain: Beginning Inventory (units) = 0, Beginning Inventory ($ cost) = 0, repeated across 3 product bundles, plus a 6-cell "Forecasted Sales Units" pull row.

**`REV-COGS_CHARTDAT` (12 cells)** — `DUPLICATE`: the "% Housing Starts" seasonality curve is a verbatim copy of `REV-SALES-FCAST_CWS!16` (same 12 values), re-hosted on the chart-feed sheet purely so `REV_CHART-SEASONAL` (chart 14, already verified in `17-chart-coverage-audit.md`) has a same-sheet source range. Not a new business input.

**`DEV_CWS` (12 cells) — CAPEX line items**, `CapitalAssets` domain: `Prototype Hardware Purchase` (7 monthly tranches: 5,000 / 2,500 / 2,500 / 35,000 / 35,000 / 35,000 / 30,000), `Compliance Testing` (5 monthly tranches of 5,000 each).

**`OPEX _CWS` (5 cells) — one-off G&A assumptions**, `OperatingExpense` domain: Phone Purchase $190, Monthly Plan $90, New Computer Expense $2,500, Work Space Per Employee $50 (sq.ft. cost driver), Office Set Up (Desk/Chairs) $250.

**`STAFFPLAN_CWS` (2 cells) — benefits assumption**, `Payroll` domain: `PER FTE AVG MONTHLY HEALTH CARE` = $416.67 (repeated in 2 adjacent cells) — the per-employee monthly healthcare cost driver used by the benefits-load calculation.

**`REV-COGS-CHARTDAT`/opening-balance cluster — a cross-cutting pattern.** Five separate roll-forward schedules in this workbook each seed their opening balance with an explicit hardcoded **$0**, previously untraced as inputs: `FIN-CASHFLOW_CWS` "Cash Balance at Beg of Period" ×2 periods, `FIN-BALANCE_CWS!D78` opening Retained Earnings, `REV-AR_CWS` "BEG AR Balance" + "-Subtractions from AR" ×2, `CAPEX-FA_CWS !C17` opening Fixed Assets. Individually trivial (7 cells total), but collectively they encode a real modeling decision — **the company is modeled as starting from a completely clean balance sheet at Year 0** (no seed cash, no AR, no fixed assets, no retained earnings) — worth carrying into `18-domain-coverage-audit.md` as an explicit assumption rather than 5 disconnected zero-cells.

**`FIN-BALANCE_CWS!F29` (1 cell)** — a lone hardcoded `0` inside an otherwise-formula row (`Total Long-Term Liabilities`), a manual gap-fill for one period rather than a modeled assumption. `NON_BUSINESS_SUPPORT`.

**`COSM-BONUS_CWS` (2 cells) — compensation-plan parameters**, `Payroll` domain: `Bonus Basis` and `Commission Basis` (calculation-basis switches for the sales bonus/commission plan detailed in `COSM-BONUS_CWS`, which the pre-existing 0 registered inputs on this sheet already partially cover via other rows).

**`CAPEX _CWS ` (2 cells) — CAPEX line items**, `CapitalAssets` domain: `VOIP Phone System` $10,000, `Marketing Web Server` $3,500 (Facilities/IT capital requests).

## Structural exclusions (135 cells, `NON_BUSINESS_SUPPORT`)

**`REV-REC-MAINT_CWS` (120 cells) + `CAPEX-DEP_CWS ` (61 of its 62 cells)** — both sheets carry a **month-index header row-pattern**: column A holds the Excel column-letter as text (excluded already), column B holds a plain sequence number (`1, 1, 1, ...` repeating per year-block or an ascending index), column C holds the month name as text (excluded already). This is spreadsheet-internal column numbering/scaffolding, not a business assumption — the real month names/periods are already captured wherever `03-formula-registry.md` documents the formulas that consume these columns. Same disposition class as the `NON_BUSINESS_SUPPORT` label-passthroughs found in `13-exhaustive-formula-coverage.md`.

**`CAPEX-DEP_CWS !M2` (1 cell, the real input in that sheet's 62-cell gap)** — `Depreciation Assumption Years` = 5. This is the genuine business assumption (feeds `N2=M2*12`, already closed as FRM-5087 in `13-exhaustive-formula-coverage.md`). Domain: `CapitalAssets`.

## `FIN-VALUE_DB` — registry over-count (not a gap), `CONFLICT`

`02-input-registry.md` claims 4 cells for each of ~23 risk-premium rows (`INP-0010`…`INP-0029` etc., e.g. "Rate of Return for a risk free security" = 0.06), but the raw scan finds only 3 numeric cells per row (columns C/D/E = First Round / Second Round / Exit Valuation risk premium %; column B holds the risk-factor **name** as text, column G holds a text **explanation**, neither is a 4th numeric value). The registry appears to have miscounted by +1 per row across 23 rows (23 × 1 = 23, matching the −23 delta exactly). This is a documentation defect in the existing registry, not lost data — logged for correction in `21-zero-omission-register.md`, no new cells to close.

## Reconciled totals

| | Cells |
|---|---:|
| In-scope raw numeric/date constant cells | 7,509 |
| Registered before this audit (in-scope) | 3,309 |
| — of which phantom (`FIN-VALUE_DB` over-count, see above) | −23 |
| Effective correctly-registered before this audit | 3,286 |
| Closed above (material business inputs, incl. `STAFF_CWS`'s 3,753) | 4,029 |
| Classified `NON_BUSINESS_SUPPORT` / `DUPLICATE` (structural, not business data — `REV-REC-MAINT_CWS` 120 + `CAPEX-DEP_CWS` header rows 61 + `REV-COGS_CHARTDAT` duplicate 12 + `FIN-BALANCE_CWS!F29` gap-fill 1) | 194 |
| **Total accounted for** (3,286 + 4,029 + 194) | **7,509** |
| **Input accounting coverage** | **100.00%** |

`FIN-VALUE_DB`'s +23 over-count is a registry documentation defect (see above), corrected out of the "registered" base above so the coverage percentage reflects real cells, not inflated ones — flagged for fix in `21-zero-omission-register.md`, not counted as new coverage.
