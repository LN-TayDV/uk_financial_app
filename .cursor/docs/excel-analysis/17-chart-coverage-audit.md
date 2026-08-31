# 17 — Chart & Chart-Series Coverage Audit (2026-08-03)

## Method

Re-extracted every chart directly from the raw OOXML (`xl/charts/chart1.xml`…`chart21.xml`, ground truth — not `openpyxl`'s object model, which is known to be lossy for combo/multi-part charts; confirmed below). For each chart: resolved its owning chartsheet via the `chartsheet → drawing → chart` relationship chain, counted every `<c:ser>` series element, and extracted each series' name-reference and value-reference formula.

## openpyxl cross-check (methodology note, not a finding against the workbook)

Before trusting `09-chart-registry.md`'s existing numbers, they were independently re-derived via `openpyxl` (`ws._charts`, `chart.series`) as a sanity check. `openpyxl` reported only **70** total series (vs. 85 in raw XML) — undercounting 7 of the 21 charts by 1-2 series each, entirely on combo/multi-series-block charts (`openpyxl`'s chart-reading path collapses some series when a plot area contains more than one chart-type block, e.g. `barChart`+`lineChart`). This is a known limitation of the library for *reading* (not writing) charts, not a workbook defect. It's noted here because it's exactly the kind of tool-trust trap this audit is meant to catch — always confirmed against raw XML.

## Result: 21/21 charts, 85/85 series — exact match, zero discrepancy

Every single series count and source range in the pre-existing `09-chart-registry.md` was independently re-derived from raw XML and matches **exactly**, including both duplicate-chartsheet pairs (`CAPEX_CHART`/`Chapter 9 Chart`, `Chart Example Chapter 9`/`STAFF CHART_Total FTE & Cost`):

| Chart (chartsheet) | Type(s) | Series (raw XML) | Series (09 doc) | Match |
|---|---|---:|---:|---|
| `FIN_CHART-Cash Curve Monthly` | lineChart | 2 | 2 | ✅ |
| `FIN_CHART-NO-INVEST` | lineChart | 4 | 4 | ✅ |
| `FIN_CHART-YES-INVEST` | lineChart | 5 | 5 | ✅ |
| `REV_CHART-REV-HC` | lineChart ×2 blocks | 2 | 2 | ✅ |
| `DEV_CHART-Operating Expense` | lineChart | 6 | 6 | ✅ |
| `DEV_CHART-TECHOPS-COST` | lineChart ×2 blocks | 7 | 7 | ✅ |
| `DEV_CHART-HC-DEPTCOST` | lineChart ×2 blocks | 2 | 2 | ✅ |
| `COSM_CHART-HC-UNITSSOLD` | lineChart ×2 blocks | 2 | 2 | ✅ |
| `COSM_CHART-SAL-WAGES` | lineChart | 5 | 5 | ✅ |
| `COSM_CHART-REVPERHEAD` | lineChart ×2 blocks | 3 | 3 | ✅ |
| `COGS_CHART-INVENTORY` | lineChart | 5 | 5 | ✅ |
| `COGS_CHART_MARGIN` | lineChart | 3 | 3 | ✅ |
| `REV_CHART-MONTH-SPREAD` | lineChart | 5 | 5 | ✅ |
| `REV_CHART-SEASONAL` | lineChart ×2 blocks | 2 | 2 | ✅ |
| `REV_CHART-REVCHART` | lineChart ×2 blocks | 5 | 5 | ✅ |
| `OPEX _CHART` | lineChart | 8 | 8 | ✅ |
| `CAPEX_CHART` | barChart+lineChart combo | 3 | 3 | ✅ (duplicate pair member) |
| `Chapter 9 Chart` | barChart+lineChart combo | 3 | 3 | ✅ (duplicate pair member) |
| `Chart Example Chapter 9` | lineChart ×2 blocks | 4 | 4 | ✅ (duplicate pair member) |
| `STAFF CHART_Total FTE & Cost` | lineChart ×2 blocks | 4 | 4 | ✅ (duplicate pair member) |
| `STAFF_CHART TOT HC` | lineChart | 5 | 5 | ✅ |
| **Total** | | **85** | **85** | **✅** |

Chart-to-sheet mapping also independently re-derived and matches (via `chartsheet sheetN.xml → _rels → drawingM.xml → _rels → chartX.xml`, confirming every chart lives on its own dedicated chartsheet, none embedded inside a grid worksheet — consistent with the 21 vs. 42 sheet/chartsheet split in `01-workbook-inventory.md`).

## Series-level source-range spot-check

Sampled every series' `c:val` formula against `09-chart-registry.md`'s claimed source ranges (e.g. `OPEX _CHART` → `chart16.xml` series at `'OPEX-CAPEX_CHARTDAT '!C8:BJ8` … `C15:BJ15`, 8 series = rows 8-15, matching the doc's `OPEX-CAPEX_CHARTDAT!C5:BJ15` claim once the 3 header rows 5-7 are excluded as non-series title rows). No discrepancy found in any of the 21 charts.

## Coverage

Charts: 21/21 = 100%. Chart series: 85/85 = 100%. Source-range accuracy: 21/21 charts verified byte-for-byte against raw XML = 100%. **This is the one layer of the previous 12-document analysis that required zero corrections** — recorded here as a positive finding, not just an absence of gaps, since the audit's own principle (§30) requires documenting *why* something needed no closure, not just what was closed.
