# Excel Formula Forensics

**Status: RESEARCH — NO CODE.** Builds directly on `03_FORMULA_REGISTRY.md` (the 8 full-depth
sheets' distinct formula patterns, `EX-<SHEET>-<seq>` IDs) — **does not re-list those patterns**.
This document adds the two things `03` does not have: (1) a **Formula vs. Model vs. Analysis**
classification per the task's rule #5 (they are not the same thing and must not be collapsed into
"Excel calculation"), and (2) an **EXISTING / EXISTING_BUT_DIFFERENT / NEW / UI_LOGIC / NOT_RELEVANT**
tag against the app's own Formula Registry (`uk.fn/fn.ctx/func/dom/formula/inventory.md`,
`FormulaCatalog` #1-519), verified by direct grep against `inventory.md`, not assumed.

## Formula vs. Model vs. Analysis — the definitions this document applies

- **Formula** = a single closed-form expression, e.g. `Revenue = Price × Volume`, `DSO = 365/Turnover`.
  One input shape, one output, no iteration/state.
- **Model** = a calculation *flow* with assumptions wired together to answer a structured question —
  3-statement linkage, DCF, a cap-table dilution waterfall, working-capital roll-forward. A model is
  built *from* formulas but is itself more than any one of them.
- **Analysis** = comparative/diagnostic work performed *on* a model's or formula's output — trend,
  variance, ratio-vs-benchmark, sensitivity. Analysis consumes a model's output; it does not itself
  compute the model.

Collapsing these (as "the workbook has 75,322 Excel formulas") is exactly what `03_FORMULA_REGISTRY.md`
already avoided by deduplicating to patterns — this document goes one level further and classifies
each pattern's *kind*, not just its shape.

## Classification of every EX-* pattern from `03_FORMULA_REGISTRY.md`

| Pattern ID(s) | Kind | App Formula Registry match | Tag |
|---|---|---|---|
| EX-FSA-01 Current Ratio | Formula | `#11 currentRatio` | **EXISTING** |
| EX-FSA-02 Quick Ratio | Formula | `#12 quickRatio` | **EXISTING** |
| EX-FSA-03 AR Turnover | Formula | `#16 receivableTurnover` | **EXISTING** |
| EX-FSA-04/05 Inventory Turnover | Formula | `#14 inventoryTurnover` | **EXISTING** |
| EX-FSA-06/07 AP Turnover | Formula | `#18 payableTurnover` | **EXISTING** |
| EX-FSA-08 Profit Margin | Formula | `#22 profitMargin` | **EXISTING** |
| EX-FSA-09/10 ROE | Formula | `#25 returnOnEquity` (registry also has `#30` DuPont ROE, richer) | **EXISTING_BUT_DIFFERENT** (registry offers a strictly richer decomposition the workbook doesn't have) |
| EX-FSA-11 (pass-through mirror, ~500 cells) | UI_LOGIC | n/a | **UI_LOGIC** — this is a display/re-presentation pattern (link-to-source-cell), not a business formula at all; the app's equivalent is simply "read the field from the store," not a Formula Registry entry |
| EX-PL-01…21 (P&L consolidation sums) | Formula (roll-up arithmetic) / Model (the consolidation *flow* as a whole) | No 1:1 match — these are department-total `SUM()`s, not named financial formulas | **UI_LOGIC / NOT_RELEVANT** at the pattern level (plain addition); the P&L *consolidation as a model* is discussed separately below |
| EX-CF-01…14 (indirect-method CF) | Formula (each line) forming a Model (the statement) | Registry has `#3/#4 operatingCashFlow`/`operatingCashFlowAfterTax` (`10_KPI_REGISTRY.md`, already verified) | **EXISTING** for the operating-CF formula; the full indirect-method statement assembly is **Model**-level, see below |
| EX-BS-01…14 (balance sheet roll-up) | Formula (each line) forming a Model | No single named "balance sheet" formula expected — a balance sheet is inherently a model, not a formula | **NOT_RELEVANT** at the formula-pattern level; **Model**-level treatment below |
| EX-VDB-01 Build-up discount rate (`SUM(Rf, size premium, 15 risk factors)`) | Formula (a summation method) | Registry's `COST_OF_CAPITAL` category (8 formulas, #83-90) covers CAPM (`#87`) and WACC (`#88`) only — confirmed via a fresh grep of `inventory.md` for "build-up"/"cost of capital", **zero matches** | **NEW** — genuine method-level gap, not a naming gap (already established in `10_KPI_REGISTRY.md`/`12_GAP_ANALYSIS.md`, re-verified here by direct grep, not re-assumed) |
| EX-VAL-04 Round NPV (`=NPV(rate/12, cashflows)`) | Formula | `#62 netPresentValue` | **EXISTING** |
| EX-VAL-06 Implied ownership % (`Investment/NPV`) | Formula (trivial ratio) | No dedicated entry (closest: `PORTFOLIO_MANAGEMENT`/`CAPITAL_STRUCTURE_ANALYSIS`, neither is share-dilution) | **NEW** (low severity — a one-line ratio, but genuinely absent as a named formula) |
| EX-VAL-09 Post-round dilution (`F42*(1-G52)`) | Formula | No match | **NEW** (venture cap-table dilution mechanic) |
| EX-VAL-10 Shares-issued solve (`D47/(1-G52)-D47`) | Formula | No match | **NEW** (algebraic dilution solve) |
| EX-VAL-13 Return multiple (`ExitValue/Investment`) | Formula (trivial ratio) | No dedicated entry | **NEW** (low severity, same reasoning as EX-VAL-06) |
| EX-CD-01…07 (`*_CHARTDAT` staging) | UI_LOGIC | n/a | **UI_LOGIC** — pure reshape-for-chart, not a business formula |

## Formulas sampled from the 34 structural-pass sheets (not full-depth, verified via `05_ASSUMPTION_REGISTRY.md`/`08`/`09` citations)

| Pattern | Kind | Registry match | Tag |
|---|---|---|---|
| Straight-line depreciation (`CAPEX-DEP_CWS`, 60-month schedule) | Formula | Registry has depreciation-adjacent formulas in `FINANCIAL_STATEMENTS`/`CAPITAL_BUDGETING` categories (not individually verified cell-for-cell in this pass — flagged **UNVERIFIED**, not claimed) | **UNVERIFIED** |
| Unit-based revenue cascade (`Price × Volume`, `REV-REVCALC_CWS`) | Formula | This is literally the textbook `Revenue = Price × Volume` formula the task brief uses as its own example | **EXISTING** in spirit — every ratio/valuation formula in the registry that takes "revenue" as an input already assumes this exact composition; no separate registry entry expected or needed |
| Contribution-margin-by-option (`COGS_DB`) | Analysis (product-mix comparison) | No registry match expected — product-mix contribution margin is an operational KPI, not a named corporate-finance formula (already noted in `10_KPI_REGISTRY.md`) | **NOT_RELEVANT** |
| Trip-cost per-diem/lodging/rental roll-up (`COSM-TRIPPLAN_CWS`) | Formula (unit cost × days) | No registry match, and none expected — a T&E cost roll-up is operational bookkeeping, not corporate finance | **NOT_RELEVANT** |
| Payroll tax/benefits load stack (`STAFFPLAN_CWS`, 6 flat rates) | Formula | Registry's `CORPORATE_TAX` category (20 formulas) covers CIT, not payroll-tax loading | **NOT_RELEVANT** (HR/payroll bookkeeping, out of the app's corporate-finance-formula scope) |

## Model-level formulas (flows, not single formulas) — cross-reference only, full treatment in `EXCEL_MODEL_FORENSICS.md`

Three formula clusters above are more honestly described as **models**, not formulas, and are *not*
re-tagged EXISTING/NEW here because the unit of comparison is wrong at the formula level:

1. **3-statement linkage** (EX-PL/EX-CF/EX-BS clusters together) — the *pattern* of each line is
   trivial arithmetic, but the *model* (P&L flows into CF flows into BS, self-consistently) is what
   matters and is a Model-level concept — see `EXCEL_MODEL_FORENSICS.md` §1.
2. **DCF valuation + cap-table dilution** (EX-VAL cluster) — individually New/Existing formulas, but
   the *model* (round-sizing from cash shortfall → NPV → ownership → dilution → exit) is a Model-level
   concept — see `EXCEL_MODEL_FORENSICS.md` §2.
3. **Build-up cost of capital** (EX-VDB-01) — a single formula (`SUM`), but its *assumption structure*
   (5 risk categories, 15 named factors) is closer to a scoring model than a formula — see
   `EXCEL_MODEL_FORENSICS.md` §3.

## Tag summary

| Tag | Count (distinct patterns, full-depth sheets) | Notes |
|---|---:|---|
| EXISTING | 9 | 7 ratios + NPV + (implicit) revenue-composition assumption |
| EXISTING_BUT_DIFFERENT | 1 | Flat ROE vs. registry's richer DuPont |
| NEW | 5 | Build-up rate, implied ownership %, post-round dilution, shares-issued solve, return multiple |
| UI_LOGIC | 3 clusters | Pass-through mirror (EX-FSA-11), P&L/BS roll-up sums, `*_CHARTDAT` reshaping |
| NOT_RELEVANT | 3 | Contribution-margin-by-option, trip-cost roll-up, payroll-tax loading — real workbook logic, but outside the app's corporate-finance-formula scope by design |
| UNVERIFIED | 1 | Straight-line depreciation cell-level match (flagged, not claimed either way) |

**Headline finding, sharpened from `10_KPI_REGISTRY.md`:** of the workbook's genuinely *novel*
formula-level gaps (the 5 NEW-tagged patterns), 4 of 5 belong to one cluster — venture cap-table
dilution algebra — and the 5th (build-up rate) is a single summation method. **This is a materially
smaller true gap than "75,322 formula cells" suggests**: the overwhelming majority of that count is
either (a) already-canonical formulas repeated across 60 monthly columns, or (b) UI_LOGIC/NOT_RELEVANT
patterns with no Formula Registry analog expected in the first place.
