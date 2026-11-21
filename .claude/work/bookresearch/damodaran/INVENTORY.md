# Damodaran Workbook Inventory — WP3 (Finora 4-domain ANL/TSX/DAT/CFN)

> **Date:** 2026-11-12 · **Scope:** structural inventory of the Damodaran Excel archive
> **Method:** `inventory_reader.py` (xlrd for `.xls`, openpyxl `data_only` for `.xlsx`) — structure only: sheet counts, headers (rows 1–5), row counts, detected time ranges, entity/currency hints, metric labels, heuristic `dataKind`.
> **Rule of this document:** nothing here is `VERIFIED` / `FINANCIAL_REFERENCE`. Every structural finding below is **UNVERIFIED** (heuristic from cell content, not confirmed against a live source). No new numbers were created; all descriptions are of existing structure.

## 1. What was inventoried

Archive: `.claude/archive/docs/excel/damodaran/` (base repo, read-only from this worktree).

| Set | Count | Status |
|---|---|---|
| Root `.xls` workbooks | 38 | Read via xlrd — values cached at last save |
| Root `.xlsx` workbooks (no converted twin) | 3 (`capstru.xlsx`, `fcffginzu.xlsx`, `fcffsimpleginzu.xlsx`) | Read via openpyxl `data_only` |
| `converted/*.xlsx` twins of root `.xls` | 37 | **Not re-parsed** (duplicate exports of the same 37 models) |
| **Canonical models processed** | **41** | 0 failures, 262 sheets total |
| `README.md` | 1 | Methodology note only (not a workbook) |

> **Count discrepancy vs brief:** the task brief said "83 files". Actual on-disk count is 78 workbook files (38 + 3 + 37) + `README.md` = 79 items. Inventory reflects what physically exists.

> **`fcfest.xls`** has no `converted/` twin — it was read from the `.xls` original only.
> **`converted/` dedup note:** `converted/*.xlsx` are xlsx re-exports of the root `.xls`. Each canonical entry in `damodaran-inventory.json` records its twin in `convertedTwin` (37 pointers). Not re-parsed to avoid double-counting.

## 2. File → sheet → dataKind overview

`dataKind` ∈ {`time-series`, `cross-sectional`, `matrix`, `distribution`, `parameters`, `mixed`} — **all UNVERIFIED heuristics** (see §4 caveats). Empty/blank `SheetN` placeholders are classified `parameters` with 0 data rows.

| File | Sheets | dataKind (non-empty) | Notable structure |
|---|---:|---|---|
| `abandon.xls` | 1 | parameters (25r) | Project-delay / abandonment real option |
| `capbudg.xls` | 1 | cross-sectional (62r) | Capital budgeting / opportunity-cost NPV |
| `capstruo.xls` | 6 | parameters×3, mixed×2, cross-sectional×1 | Older optimal-capital-structure workbook |
| `ddm2st.xls` | 1 | cross-sectional (132r) | 2-stage dividend discount model |
| `ddm3st.xls` | 1 | cross-sectional (121r) | 3-stage DDM |
| `ddmst.xls` | 1 | mixed (56r) | Stable-growth DDM |
| `delay.xls` | 1 | parameters (25r) | Option value of delay |
| `dividends.xls` | 6 | parameters×2, mixed×2, cross-sectional×1, **time-series×1** | **`Historical Stock and T.Bills` row-years 1928–2025 UNVERIFIED** |
| `eqmult.xls` | 16 | mixed×1, parameters×15 (1 empty) | Equity multiple-valuation tables |
| `equity.xls` | 3 | parameters×2, mixed×1 | Equity-as-option; ~95-industry std-dev table |
| `evavaln.xls` | 16 | cross-sectional×2, parameters×14 | FCFF + EVA valuation |
| `expand.xls` | 1 | parameters (26r) | Expansion option |
| `fcfe2st.xls` | 1 | cross-sectional (139r) | 2-stage FCFE |
| `fcfe3st.xls` | 1 | cross-sectional (163r) | 3-stage FCFE |
| `fcfeginzu.xls` | 12 | parameters×6, cross-sectional×3, mixed×3 | Generalized FCFE (Levi's example) + embedded ref tables |
| `fcfest.xls` | 1 | mixed (73r) | Stable-growth FCFE |
| `fcff2st.xls` | 1 | cross-sectional (156r) | 2-stage FCFF |
| `fcff3st.xls` | 16 | cross-sectional×1, parameters×15 | 3-stage FCFF (14 empty placeholder sheets) |
| `fcffeva.xls` | 16 | cross-sectional×2, parameters×14 | FCFF + EVA |
| `fcffgen.xls` | 4 | parameters×2, mixed×1, cross-sectional×1 | Generalized FCFF + Amazon example |
| `fcffginzu.xlsx` | 16 | parameters×3, mixed×5, cross-sectional×8 | Amazon TTM model; R&D/lease converters; ref tables |
| `fcffginzulambda.xls` | 14 | parameters×5, mixed×5, **time-series×1**, cross-sectional×3 | **`Historical Numbers` col-years 2003–2007 UNVERIFIED** |
| `fcffneg.xls` | 3 | cross-sectional×2, mixed×1 | Negative-FCFF valuation + option |
| `fcffst.xls` | 2 | parameters×1, mixed×1 | Stable-growth FCFF |
| `firmmult.xls` | 16 | mixed×1, parameters×15 | Firm multiple-valuation |
| `flexval.xls` | 2 | mixed×2 | Flexibility / reinvestment-need valuation |
| `implprem.xls` | 16 | mixed×1, parameters×15 | Implied-premium (M&A) |
| `lboval.xls` | 1 | cross-sectional (122r) | LBO valuation |
| `levbeta.xls` | 16 | mixed×1, parameters×15 | Leverage / beta relever |
| `macrodur.xls` | 7 | parameters×1, mixed×2, cross-sectional×2, **time-series×2** | Macro duration; **`Annual Data` 1984–2025 + `Quarterly Data` 166r UNVERIFIED**; SIC table |
| `natres.xls` | 1 | mixed (43r) | Natural-resource option |
| `optlt.xls` | 2 | parameters×1, mixed×1 | Long-term option |
| `optst.xls` | 1 | mixed (54r) | Short-term option |
| `project.xls` | 1 | parameters (47r) | Project valuation |
| `ratings.xls` | 15 | cross-sectional×1, mixed×1, parameters×13 | Ratings estimator + leases |
| `risk.xls` | 1 | cross-sectional (94r) | Risk & returns worksheet |
| `synergyvaluation.xls` | 3 | mixed×1, parameters×2 | M&A synergy |
| `wacccalc.xls` | 8 | cross-sectional×3, mixed×4, parameters×1 | Cost of capital (Facebook example) + ref tables |
| `warrant.xls` | 1 | mixed (32r) | Warrant valuation |
| `capstru.xlsx` | 13 | parameters×4, cross-sectional×5, mixed×4 | Optimal capital structure (Disney example); ~252-row country tax-rate ref |
| `fcffsimpleginzu.xlsx` | 17 | cross-sectional×13, parameters×1, mixed×3 | Simple generalized FCFF (Saudi example) + failure-rate ref |

### Totals

- 41 files, **262 sheets** (0 unreadable after the empty-sheet index fix)
- **116 empty placeholder sheets** (`Sheet4`–`Sheet16` pattern in `eqmult`/`fcff*`/`ratings`/`implprem`/`levbeta`/`firmmult`/`evavaln`/`fcff3st`/`fcffeva`/`capstru.xlsx`)
- Non-empty sheets: 146

### dataKind distribution (all 262, UNVERIFIED)

| dataKind | sheets |
|---|---:|
| parameters | 154 (mostly empty placeholders) |
| cross-sectional | 56 |
| mixed | 48 |
| time-series | 4 |

> No sheet was classified `matrix` or `distribution` by the heuristic. That is an artifact of the simple classifier — the real signal (e.g. a 404-row SIC table) is better read as "wide reference table" = `cross-sectional`. Do **not** treat the absence of `matrix`/`distribution` as a claim those shapes don't exist.

## 3. Dataset → domain map (summary)

Full map with per-dataset notes: **`damodaran-map.json`** (same folder). Domain key meanings (DAT/CFN/ANL/TSX) are themselves **UNVERIFIED** — confirmed against program docs, not asserted here.

| Domain | Strong candidates |
|---|---|
| **ANL** (analysis & risk) | `risk.xls` (53-period stock+T-bill returns), `macrodur.xls` (duration/SIC 404r), `levbeta.xls`, `equity.xls` (~95-industry std-devs), **embedded ref tables** in `wacccalc.xls` / `fcfeginzu.xls` / `fcffginzu.xlsx` / `fcffsimpleginzu.xlsx` / `capstru.xlsx` (country-ERP 158–228r; US/Global industry-averages ~97r, many copies; ~252r country tax-rate in `capstru.xlsx`), `optst`/`optlt`/`warrant`, `delay`/`abandon`/`expand`/`flexval`/`natres` (real options) |
| **CFN** (corporate finance) | `wacccalc.xls` (WACC + synthetic rating + lease converter), `capstru.xlsx` / `capstruo.xls` (optimal capital structure), `fcff*` family (9 files), `fcfe*` (4 files), `ddm*` (3 files), `dividends.xls`, `lboval.xls`, `synergyvaluation.xls`, `implprem.xls`, `evavaln.xls`, `project.xls`, `capbudg.xls`, `firmmult`/`eqmult` |
| **DAT** (data/reference feeds) | `dividends.xls` → `Historical Stock and T.Bills` (1928–2025 UNVERIFIED), `macrodur.xls` → `Annual Data` (1984–2025) + `Quarterly Data` (166r), `capstru.xlsx` → `Marginal tax rate by country` (252r), plus embedded country-ERP & country-tax reference tables repeated across `wacccalc.xls` / `fcfeginzu.xls` / `fcffginzu.xlsx` / `fcffsimpleginzu.xlsx` / `capstru.xlsx` |
| **TSX** (trading/transactions) | **No clean match.** `risk.xls` returns and `dividends.xls` stock prices are the closest (currently mapped to ANL/DAT). TSX scope needs confirmation before re-mapping. |

## 4. UNVERIFIED items & tooling gaps

**All structural fields are UNVERIFIED until a human reads the workbook.** Specifically:

1. **`dataKind` for every sheet** — heuristic from column/row counts and numeric ratios; not confirmed by reading the model logic.
2. **Time ranges** (row/col year scans):
   - `dividends.xls` → 1928–2025 — **the 2025 upper bound may be a template/formula cell, not a real year.** Do not assume 98 years of data without inspection.
   - `macrodur.xls` `Annual Data` 1984–2025 and `Sector Averages by SIC` "2000–2100" — **2100 is implausible; almost certainly a misread numeric cell, not a time axis.** Treat as "no confirmed time axis."
   - `fcffginzulambda.xls` `Historical Numbers` 2003–2007 — plausible but UNVERIFIED.
3. **`entities` / `currencyHints`** — regex word-match against a fixed name list; high false-positive rate (e.g. "Gree" matched from a truncated "Greece"). Used only as leads.
4. **Cached-value zeroing in `.xlsx`** — openpyxl `data_only` returns 0 for any formula cell that wasn't computed at last save. Zero values in `capstru.xlsx` / `fcffginzu.xlsx` / `fcffsimpleginzu.xlsx` are **not proof the table is empty**. The `.xls` twins (xlrd) are more reliable for value inspection.
5. **Empty placeholder sheets** (116 of them) carry no usable structure — expected, not a defect.

### Tooling gaps (things the reader could not verify)

- **No live recomputation.** Python only reads cached values. Any `.xlsx` that was last saved without a full compute shows 0/blank in formula cells. To get true values, open each file in Excel/Sheets and force a recalculation, then re-read.
- **`xlrd` is legacy** (last release 2018) and only reads `.xls` (BIFF). It read all 38 root `.xls` fine, but it cannot read `.xlsm`/macro files or the newer formats — none were found here.
- **No formula extraction.** The archive `README.md` methodology (trace formula chains, extract formulas not values) was *not* performed — this inventory is structure-only. A follow-up task should read formulas (openpyxl `data_only=False`) to capture the actual computation logic per the README's 5-step method.
- **`macrodur.xls` `Quarterly Data`** (166 rows) was classified `cross-sectional` by the heuristic but the labels (`2025.03`, `2024.12`…) indicate a **quarterly time series**. The classifier does not handle `YYYY.MM` date labels — flagged for manual confirmation.
- **No data-quality checks** (duplicates, missing years in a series, out-of-range values) were run — out of scope for structural inventory.

## 5. Deliverables (3 files + reader)

All in this folder (`.claude/work/bookresearch/damodaran/`):

1. **`damodaran-inventory.json`** — 41 entries, each `{file, format, sheets:[{name, rows, cols, dataRows, headerPreview, sampleRows, timeRange, metrics, entities, currencyHints, dataKind, …}], convertedTwin, notes}`.
2. **`damodaran-map.json`** — dataset→domain mappings (34 datasets) + assumptions + `tsxNote`.
3. **`INVENTORY.md`** — this report.
4. **`inventory_reader.py`** — the reader script (re-runnable).

*No new numbers created; no `.vue`/`.ts` files touched; no commits; no branch changes.*
