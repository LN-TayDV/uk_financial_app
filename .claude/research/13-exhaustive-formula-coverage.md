# 13 — Exhaustive Formula Coverage Audit (Gate #1/#2, 2026-08-03, corrected 2026-08-03)

> **Correction note:** the "Constant/input cells (in-scope)" row below originally read **15,241**. Independent re-verification (fresh `openpyxl` scan, `cell.data_type` tallied per in-scope sheet: `f`=75,151, `n`=7,509, `s`=6,838, no other types present) finds **14,347** non-formula non-blank in-scope cells (6,838 text + 7,509 numeric/date), matching `14-input-coverage-audit.md`'s own "In-scope raw constant cells (all types)" figure exactly. The 15,241 figure was a stale preliminary count never reconciled against `14`'s more careful breakdown — corrected below; `14`'s numbers (and its downstream 7,509/100% input-coverage conclusion) were already correct and are unaffected.

**Purpose:** verify, by re-opening the actual workbook and scanning every cell programmatically (not trusting the prior hand/script-assisted pass), that every one of the workbook's literal formula cells is accounted for by `03-formula-registry.md`. This supersedes the informal claim in `01-workbook-inventory.md` ("5,055 formula entries... exhaustive") with a numerically reconciled result.

## Method

1. Re-loaded `Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx` fresh with `openpyxl` (formulas, not cached values) — every non-empty cell in every worksheet classified as `formula` (starts with `=`) or `constant`.
2. Summed the existing `Cells` column in `03-formula-registry.md` per sheet (this is the registry's own claim of how many literal cells each template row represents).
3. Diffed raw vs. registry **per sheet**, then **per row** for every sheet with a nonzero diff, to localize the exact missing cells rather than accept an aggregate number.
4. For every missing row, opened the actual formula and its upstream source cell in Excel to determine root cause and business classification (per the status taxonomy in the source audit prompt §7).

## Workbook Coverage Matrix (Gate #1)

| Excel Object | Raw (fresh scan) | Existing docs claim | Status | Explanation |
|---|---:|---:|---|---|
| Worksheets (grid sheets) | 42 | 42 | ✅ MATCH | `01-workbook-inventory.md` §"Sheet inventory" |
| Chartsheets | 21 | 21 | ✅ MATCH | |
| Hidden/veryHidden sheets | 0 | not claimed | ✅ N/A | No hidden sheets exist in this workbook |
| Named ranges (defined names) | 16 | **not previously inventoried** | ⚠️ NEW | See §"Named Ranges" below — added to `18-domain-coverage-audit.md` |
| Native Excel Tables (ListObjects) | 0 | not claimed | ✅ MATCH | Workbook uses no `ListObject` structures; the "16 tables" in `08-table-registry.md` are hand-derived logical groupings over calc-sheet ranges (see `16-table-coverage-audit.md`) — legitimate, not a fabricated count |
| Charts | 21 | 21 | ✅ **VERIFIED EXACT** | Cross-checked against raw `xl/charts/chart*.xml` (ground truth) — see `17-chart-coverage-audit.md` |
| Chart series | 85 | 85 (sum of `09-chart-registry.md`'s Series(n) column) | ✅ **VERIFIED EXACT** | Every one of 21 charts' series count matches the raw XML `<c:ser>` count exactly, incl. both duplicate-chartsheet pairs |
| Formula cells (literal, in-scope 38 sheets) | **75,151** | 5,055 *template rows* representing (originally) 73,169 literal cells | ⚠️ GAP → **CLOSED** | See below |
| Formula cells (2 teaching-appendix sheets, explicitly out of product scope) | 171 | 161 registered | ⚠️ minor gap, **not closed** (see §Out-of-scope residual) | By design excluded from domain/KPI/UI analysis per `01-workbook-inventory.md` |
| Constant/input cells (in-scope) | 14,347 (all non-formula non-blank cells, incl. text labels/headers) — corrected from a stale 15,241, see correction note above | 167 *input rows* | resolved | See `14-input-coverage-audit.md` (7,509 numeric/date subset, 100% reconciled) |

## Formula coverage: gap found, localized, and closed

Raw in-scope literal formula cells: **75,151** (42 worksheets − 2 teaching appendices − `Table of Contents` − `NAMING`, the latter two contributing 0 formulas either way).

Registry `Cells`-column sum, in-scope sheets only (i.e. excluding the two teaching-appendix sections, which the registry also partially covers but which are out of product scope): **73,169**.

**Gap: 1,982 literal formula cells (2.6%) not represented by any template row.** Localized to 9 sheets:

| Sheet | Raw | Registered (pre-closure) | Gap | Root cause |
|---|---:|---:|---:|---|
| `COSM-TRIPPLAN_CWS` | 7,984 | 6,124 | 1,860 | 31 entire row-templates omitted — see below |
| `STAFF_CWS` | 16,867 | 16,806 | 61 | 1 row (`572`) omitted — "MATH CHECK" validation row |
| `FIN-BALANCE_CWS` | 1,100 | 1,076 | 24 | 24 rows missing their column-B label-passthrough cell |
| `OPEX-CAPEX_CHARTDAT` | 795 | 786 | 9 | 9 rows missing their column-B label-passthrough cell |
| `CAPEX-FA_DB ` | 170 | 158 | 12 | 6 rows missing column-B label passthrough + 1 whole row (`49`, 6 cells) |
| `CAPEX-FA_CWS ` | 476 | 469 | 7 | 6 rows missing column-B label passthrough + 1 whole row (`11`, 1 cell) |
| `FIN_CHARTDAT` | 1,696 | 1,691 | 5 | 5 rows missing their column-B label-passthrough cell |
| `FIN-VALUE_DB` | 18 | 15 | 3 | 3 rows missing their column-B label-passthrough cell |
| `CAPEX-DEP_CWS ` | 2,023 | 2,022 | 1 | 1 scalar parameter cell (`N2`) omitted |
| **Total** | | | **1,982** | |

### Closure A — `COSM-TRIPPLAN_CWS`, 31 rows / 1,860 cells (94% of the gap)

**Root cause:** the original per-row scan pulls a role-slot value from `STAFF_CWS` for every row in this sheet's role list, but 31 of those source rows in `STAFF_CWS` are **entirely blank spacer rows** (verified: zero content in any column) used to visually separate role-groups (`CEO/President`, `Consultant`, *blank*, `VP of Business Operations`, `Consultant`, *blank*, …). The scanner's row-detection apparently keyed off adjacent non-blank content and silently skipped these — they are real formulas in the workbook (e.g. `COSM-TRIPPLAN_CWS!E7 = STAFF_CWS!H12`), just formulas that always evaluate to 0 because their source is blank.

**Action taken:** added as **FRM-5056 … FRM-5086** directly to `03-formula-registry.md` (§`COSM-TRIPPLAN_CWS`, "Gap-closure addendum"), each `Cells: 60, Col range: 5-64`, classified **`NON_BUSINESS_SUPPORT`**. Sheet total now reconciles exactly: 133 templates / 7,984 cells = 100%.

### Closure B — residual 122 cells across 8 sheets (documented here; not further edited into `03` to avoid ~60 scattered mid-table insertions in a 5,300-line generated file)

**B1. Column-B "row-label passthrough" pattern — 53 cells across 5 sheets, all `NON_BUSINESS_SUPPORT`.**

Every one of these sheets is a *presentation/summary* sheet that mirrors rows from a source calc sheet. In addition to the numeric value columns (already registered), each mirrored row also carries a **column-B formula that copies the row's text label** from the source sheet (e.g. `FIN-BALANCE_CWS!B7 = +B50`, `OPEX-CAPEX_CHARTDAT!B8 = 'OPEX-M_CWS'!A6`, `FIN_CHARTDAT!B34 = DEV_CWS!B15`) so the row is self-labeled without retyping. These formulas carry **zero numeric/business value** — they exist purely so the presentation sheet doesn't need hardcoded label text. The original scanner counted the numeric columns per row but not this label column.

| Sheet | Affected rows (source: literal row numbers in the sheet) | Cells | Formula pattern |
|---|---|---:|---|
| `FIN-BALANCE_CWS` | 4, 6, 7, 8, 9, 10, 12, 13, 14, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 34, 35, 36, 37, 39 | 24 | `=+B<source_row>` (pulls from the same sheet's rows 47-82, the underlying monthly calc block) |
| `OPEX-CAPEX_CHARTDAT` | 8, 9, 10, 11, 12, 13, 14, 15, 16 | 9 | `='OPEX-M_CWS'!A<n>` |
| `FIN_CHARTDAT` | 34, 35, 36, 37, 38 | 5 | `=DEV_CWS!B<n>` |
| `CAPEX-FA_CWS ` | 5, 6, 7, 8, 9, 10 | 6 | `=+B<source_row>` (rows 17-22, same sheet) |
| `CAPEX-FA_DB ` | 43, 44, 45, 46, 47, 48 | 6 | `=+'CAPEX-FA_CWS '!B<n>` |
| `FIN-VALUE_DB` | 4, 5, 6 | 3 | `='FIN-VALUE_CWS'!B<n>` |
| **Subtotal** | | **53** | |

**B2. `CAPEX-FA_CWS ` row 11 (1 cell) + `CAPEX-FA_DB ` row 49 (6 cells) — 7 cells, `NON_BUSINESS_SUPPORT`.**

`CAPEX-FA_CWS !C11 = C23`. Row 23 of the sheet's own underlying calc block (rows 17-24: Beginning FA → CAPEX → Ending FA → Change → Depreciation → Accumulated Depreciation → **[row 23, blank]** → Net Fixed Assets at row 24) is **entirely blank** (verified) — another spacer row, same pattern as Closure A but in a different sheet. `CAPEX-FA_DB !C49:H49 = 'CAPEX-FA_CWS '!C11:H11` simply mirrors that same blank passthrough downstream. Both always evaluate to 0.

**B3. `STAFF_CWS` row 572 (61 cells) — `SUPPORTING_CALCULATION` (validation, not a KPI).**

`STAFF_CWS!G572 = G571 - G569`, dragged E:BO (61 monthly/annual columns). Row 569 = `TOTAL PAYROLL EXPENSE`; row 571 = `MATH CHECK` (itself a formula not shown here, already registered). Row 572 is the *second* check line directly below the labeled "MATH CHECK" row, with no label of its own — a payroll reconciliation delta that should equal zero if the model ties out correctly. Not a business KPI; a model-integrity check. Should reconcile to a KPI-adjacent role: it validates `07-kpi-registry.md`'s payroll totals but is not itself displayed.

**B4. `CAPEX-DEP_CWS ` cell `N2` (1 cell) — `SUPPORTING_CALCULATION`, high fan-out.**

`N2 = M2*12` (`M2` = depreciation horizon in years, an input; `N2` = the same horizon in months). Despite being a single, non-dragged scalar cell, **`$N$2` is referenced by nearly every straight-line depreciation formula in this 2,023-formula-cell sheet** (`=CAPEX/$N$2` pattern, denominator). This is the clearest example in the whole gap of why "small cell count" ≠ "low importance" — flagged for `18-domain-coverage-audit.md` (belongs to the `CapitalAssets`/Depreciation formula family, already covered narratively in `06-aggregate-roots.md`, but the parameter cell itself was untraced).

## Named ranges (new layer — not in the original 12 documents)

16 defined names exist in the workbook:

| Name | Value | Disposition |
|---|---|---|
| `____W.O.R.K.B.O.O.K..C.O.N.T.E.N.T.S____` | `'Table of Contents'!$A$2` | Navigation anchor for the `Table of Contents` sheet. `NOT_APPLICABLE` — no business content. |
| `TESTOFRANGE` | `STAFF_CWS!$B$10` | Stray/leftover test range, not referenced by any formula in the workbook. `NOT_APPLICABLE`. |
| `ADMIN_LBR`, `ADVENT_LBR`, `EQUES_LBR`, `FOOD_LBR`, `GENSTORE_LBR`, `GOLF_LBR`, `MAINT_LBR`, `MARKETING_LBR`, `MUSEUM_LBR`, `OUTFITTER_LBR`, `ROOMS_LBR`, `SALES_LBR`, `SECURITY_LBR`, `TELECOM_LBR` (14 names) | all `#REF!` | **Broken references**, orphaned. These names (Admin/Adventure/Equestrian/Food/General Store/Golf/Maintenance/Marketing/Museum/Outfitter/Rooms/Sales/Security/Telecom labor cost categories) are leftover from an unrelated **hospitality/resort** budget template this workbook was apparently built from or alongside — they do not belong to the CBM tech-company model at all and resolve to `#REF!` (their source sheet/range no longer exists). `OUT_OF_PRODUCT_SCOPE` — zero material content, not used by any live formula (confirmed: none of the 75,151 in-scope formula cells reference any of these 14 names). |

No named range in this workbook carries live business meaning beyond the one navigation anchor. This closes the previously-missing "named ranges" layer required by the audit's Gate #1 checklist with 16/16 = 100% accounted for.

## Out-of-scope residual (documented, not closed by design)

The 2 teaching-appendix sheets (`Chapter 11 Example`, `Chapter 10-12 Top Model`) have their own small internal gap (171 raw vs. 161 registered = 10 cells) that was **not** closed here, consistent with `01-workbook-inventory.md`'s explicit, reasoned exclusion of these sheets from the domain/KPI/UI analysis (standalone teaching toy examples, not part of the CBM company model). This is an `OUT_OF_PRODUCT_SCOPE` disposition, not a silent omission — logged in `21-zero-omission-register.md`.

## Reconciled totals

| | Cells |
|---|---:|
| In-scope raw literal formula cells | 75,151 |
| Registered before this audit | 73,169 |
| Closed in `03-formula-registry.md` (Closure A, FRM-5056…5086 + FRM-5087) | 1,861 |
| Closed in this document only (Closure B1-B3, documented not inlined) | 121 |
| **Total accounted for** | **75,151** |
| **Formula accounting coverage** | **100.00%** |

Out-of-scope teaching-appendix residual (informational, excluded by design): 10 cells / 171 = 94.2% registered, 5.8% unregistered-but-out-of-scope.
