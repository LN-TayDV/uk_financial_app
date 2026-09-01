# CBM Chart Interaction Spec

## RE-AUDIT ADDENDUM (2026-09-01)

Independently re-verified against `cbm001/a/index.vue`, `cbm002/a/index.vue`, `cbm005/a/index.vue`,
and `.claude/docs/excel-analysis/runtime/scripts/extract_cbm_charts.py`/`extract_cbm_catalog.py`
directly. Two corrections, everything else in this document CONFIRMED:

1. **Position.** `<CbmDeskCharts :charts="vm.chartOptions"/>` in `cbm002.a`/`cbm005.a`'s actual
   templates renders **before** (above) the `v-for="block in vm.blocks"` table section, not "below
   every table" as the current-state section originally stated. The always-visible/no-trigger
   violation itself is confirmed exactly as written; only the position claim needed correcting.
2. **An implementation precedent already exists.** `cbm/001/a`'s `index.vue` already has 3 working
   modal charts using a `table-chart-modal` component (`v-model="marginChartOpen"` etc.), triggered
   by buttons in the actions bar ("Biểu đồ Gross Margin", "Biểu đồ Cash", "Biểu đồ Rev & NI"). The
   target interaction pattern this document specifies for the other 18 charts is not a new pattern to
   build — `table-chart-modal` already exists and is already proven in this exact module; the
   remediation is "reuse `table-chart-modal` for the `CbmDeskCharts`-rendered charts too," not "build a
   modal component." This lowers the implementation risk/cost of the whole RESTRUCTURE relative to
   what this document originally implied. Note also that `cbm/001/a` retains its own separate
   `<CbmDeskCharts :charts="vm.catalogChartOptions"/>` inline strip alongside its 3 modal charts — the
   inline-strip violation described below is real for that subset, just not for the 3 already-modal
   ones.

Dataset-separation claim independently CONFIRMED at the build-script level: `extract_cbm_catalog.py`
(Wave 8, writes `catalog.wave3.json`) and `extract_cbm_charts.py` (Wave 10, writes
`charts.wave10.json`) are two separate Python scripts, each independently reading the same source
`.xlsx` and each hand-encoding its own row/column mapping (`CHART_DEFS`'s `seriesRows` lists in the
charts script) — `charts.wave10.json` is not derived from `catalog.wave3.json` at build time, so the
"two independently-maintainable extracts of one source" drift risk this document names is real, not
theoretical.

---

**Status: RESEARCH — NO CODE.** Per the task's rule #3 (charts are contextual modals triggered from a
table's `[Xem biểu đồ]` button, sharing the table's own dataset — never a separate route, a separate
always-visible section, or a separately-sourced `chartData`). This document classifies all 21
workbook charts already catalogued in `07_CHART_REGISTRY.md` and specifies the target interaction for
each, plus the current-state violation verified by direct source reading.

## Current-state architecture (verified violation, not assumed)

Read directly from `cbm-domain-desk.ts` and `cbm-desk-charts.vue`:

```
CbmDomainDesk (shared base class for cbm/002-006/a):
    readonly blocks       = computed(() => resolveBlocks(this.screenPath))       // TABLE data, from catalog.wave3.json
    readonly deskCharts    = computed(() => chartsForScreen(this.screenPath))     // CHART data, from charts.wave10.json
    readonly chartOptions  = computed(() => this.deskCharts.value.map(...))       // derived from deskCharts, NOT from blocks
```

`cbm-desk-charts.vue` renders every chart in `charts` as an **always-visible inline `<section>`**
(`v-if="charts.length"` — shown whenever any exist, no trigger, no dismiss) directly below the desk's
table blocks. **Two confirmed violations of task rule #3:**

1. **No trigger/modal** — charts render inline as a permanent page section, not behind a
   `[Xem biểu đồ]` button in a modal.
2. **Separate dataset** — `blocks` (table) and `deskCharts` (chart) are two independent `computed()`s
   sourced from two different static JSON files (`catalog.wave3.json` vs. `charts.wave10.json`).
   Even though both ultimately trace to the same source Excel cells, the **live application code path**
   does not share one dataset between a table and its chart — exactly the anti-pattern rule #3 exists
   to prevent (a table and its chart silently drifting because they're two independently-maintained
   extracts, not two views of one in-memory dataset).

`cbm/001/a` (`cbm001.a.vm.ts`) uses a related but distinct mechanism (`chartToOption`, `chartsForScreen`,
`overlayEngineSeries` from `cbm-charts.ts`) — also renders charts as page sections, not modals, though
at least `overlayEngineSeries` suggests some attempt to overlay live-engine values onto the chart,
which is a partial mitigation of the dataset-separation issue for this one screen specifically (not
independently verified deeper than the function's existence in this pass).

## Per-chart classification (all 21, from `07_CHART_REGISTRY.md`)

`KEEP` = chart concept and series are sound, convert interaction pattern only · `MERGE` = combine with
a sibling chart covering the same table · `REPLACE` = swap for a different visualization better suited
to the underlying table · `DYNAMICALLY_DERIVE` = don't extract as a separate artifact at all; compute
the chart option from the table's own row data at render time · `DROP` = no parent table/screen home,
remove.

| Chart | Parent table (desk screen) | Trigger | Modal | Type | Dataset | Classification |
|---|---|---|---|---|---|---|
| `FIN_CHART-Cash Curve Monthly` | `cbm/001/a` annual/CF rows | `[Xem biểu đồ]` on the P&L/CF row block | Yes | Line | Same rows as `cfRows`/`annualRows` (`cbm001.a.vm.ts`) | **DYNAMICALLY_DERIVE** — engine already computes these series live; chart should read `this.cfRows`/`this.annualRows`, not a separate JSON |
| `FIN_CHART-NO-INVEST` | `cbm/001/a` CF rows (no-invest branch) | Same table, alternate toggle | Yes | Line | Same as above, filtered to the no-invest branch | **DYNAMICALLY_DERIVE** |
| `FIN_CHART-YES-INVEST` | `cbm/001/a` CF rows (funded branch) | Same table | Yes | Line | Same as above, funded branch | **DYNAMICALLY_DERIVE** |
| `REV_CHART-REV-HC` (untitled) | `cbm/002/a` revenue block | `[Xem biểu đồ]` | Yes | Line | `cbm/002/a`'s own revenue table rows | **KEEP** (interaction only) |
| `DEV_CHART-Operating Expense` (typo in source) | `cbm/003/a` dev-cost block | `[Xem biểu đồ]` | Yes | Line, 6 series | Same table's dev-cost rows | **KEEP**; fix the display title (drop the source typo "Expensee") since this is presentation text, not workbook-fidelity data |
| `DEV_CHART-TECHOPS-COST` (untitled) | `cbm/003/a` | `[Xem biểu đồ]` | Yes | Line, 6 series | Same rows as above | **MERGE** into `DEV_CHART-Operating Expense` — both chart the same dept-cost breakdown from `FIN_CHARTDAT` rows 30/34-38, per `07_CHART_REGISTRY.md`; two charts for one table is a redundant-artifact pattern the modal redesign should collapse |
| `DEV_CHART-HC-DEPTCOST` (untitled) | `cbm/003/a` | `[Xem biểu đồ]` | Yes | Line, 1 series | Same table, 1 row | **MERGE** into the same consolidated dev-cost chart (single-series view is a filter/toggle on the merged chart, not a separate artifact) |
| `COSM_CHART-HC-UNITSSOLD` | `cbm/003/a` COSM block | `[Xem biểu đồ]` | Yes | Line | Table rows | **KEEP** |
| `COSM_CHART-SAL-WAGES` | `cbm/003/a` | `[Xem biểu đồ]` | Yes | Line, 5 series | Table rows | **KEEP** |
| `COSM_CHART-REVPERHEAD` (untitled) | `cbm/003/a` | `[Xem biểu đồ]` | Yes | Line, 2 series | Table rows | **KEEP** |
| `COGS_CHART-INVENTORY` | `cbm/004/a` inventory block | `[Xem biểu đồ]` | Yes | Line, 5 series | Table rows | **KEEP** |
| `COGS_CHART_MARGIN` | `cbm/004/a` | `[Xem biểu đồ]` | Yes | Line, 3 series | Table rows | **KEEP** |
| `REV_CHART-MONTH-SPREAD` | `cbm/002/a` forecast block | `[Xem biểu đồ]` | Yes | Line, 5 series | Table rows | **KEEP** |
| `REV_CHART-SEASONAL` | `cbm/002/a` | `[Xem biểu đồ]` | Yes | Line, 1 series | Table rows | **KEEP**, but see `EXCEL_TIME_SERIES_CANDIDATE_MATRIX.md` — its title ("Past 5 Years") should not be surfaced verbatim without a caption clarifying this is the workbook's own seasonal-spread assumption, not sourced macro history |
| `REV_CHART-REVCHART` | `cbm/002/a` revenue summary | `[Xem biểu đồ]` | Yes | Line, 4 series | Table rows | **KEEP** |
| `OPEX _CHART` | `cbm/003/a` OPEX block | `[Xem biểu đồ]` | Yes | Line, 8 series | Table rows | **KEEP** |
| `CAPEX_CHART` | `cbm/004/a` CAPEX block | `[Xem biểu đồ]` | Yes | Bar | Table rows | **KEEP** |
| `Chapter 9 Chart` (untitled) | none — standalone teaching-chapter example, not linked to the main model (`07_CHART_REGISTRY.md`) | n/a | n/a | Bar | n/a | **DROP** — no parent table exists in any CBM desk screen; not wired into `catalog.wave3.json`'s module map |
| `Chart Example Chapter 9` (untitled) | none — same teaching-chapter status | n/a | n/a | Line, 3 series | n/a | **DROP** |
| `STAFF CHART_Total FTE & Cost` | `cbm/006/a` staff block | `[Xem biểu đồ]` | Yes | Line, 1 series | Table rows | **KEEP** |
| `STAFF_CHART TOT HC` | `cbm/006/a` | `[Xem biểu đồ]` | Yes | Line, 4 series | Table rows | **MERGE** with `STAFF CHART_Total FTE & Cost` if the modal design supports multi-series toggle (both source `STAFF_CHARTDAT`, rows 8 vs. 16-19 — same table, different row selection) — **KEEP** as a distinct chart is also acceptable if the merged view becomes visually crowded (5 series); left as an implementation-time UI call, not a hard requirement |

## Ratio dashboard chart — a gap, not a violation

`FIN-STMT-ANALYSIS_DB` (the ratio-analysis sheet, capability 13) has **zero charts in the source
workbook** (`07_CHART_REGISTRY.md` confirms all 21 charts belong to FIN(3)/REV/DEV/COSM/COGS/OPEX/
CAPEX/STAFF — none to the ratio dashboard). This means `cbm/005/a` — once its ratio table sources from
`func/001/a` per `CBM_SCREEN_ARCHITECTURE_AUDIT.md` §3a — has no source-workbook chart to convert; if
a ratio trend chart is desired there in the future, it would be a genuinely `NEW` chart (not extracted
from the workbook), out of this document's scope (which only classifies the 21 that exist).

## Target interaction pattern (applies uniformly to every KEEP/MERGE/DYNAMICALLY_DERIVE chart)

1. Each table block already rendered by `CbmDomainDesk`'s `blocks` (or, for `cbm/001/a`, its
   `annualRows`/`cfRows`/`valuationRows`/`ratioRows`/`bsRows`) grows one `[Xem biểu đồ]` button where
   a corresponding chart exists (per `chartsForScreen(screenPath)`'s existing sheet→screen mapping —
   no new mapping logic needed, only a new trigger).
2. Clicking opens a modal rendering the chart via the **same row data already bound to the table** —
   i.e. `chartToOption()` should accept the table's own resolved rows as its input, replacing the
   current separate read of `charts.wave10.json`. Where `charts.wave10.json`'s series selection
   differs from the full table (e.g. a chart plotting only 5 of a table's 8 rows), that becomes a
   `seriesFilter` parameter to the same `chartToOption()` call, not a separately-sourced dataset.
3. `cbm-desk-charts.vue`'s always-visible `<section>` is replaced by the modal trigger; the component
   itself can be reused for the modal's internal layout (its chart-rendering logic, `<nts-chart>`
   binding, is sound and does not need to change — only its visibility/trigger mechanism does).
4. **[RE-AUDIT 2026-09-01]** The modal component itself does not need to be built — `table-chart-modal`
   already exists and is already in production use on `cbm/001/a` (3 instances). The implementation
   task is "add a `[Xem biểu đồ]` button per table block that opens a `table-chart-modal` bound to that
   block's own chart option," reusing the existing component as-is, not authoring a new one.

## Summary

| Classification | Count | Charts |
|---|---:|---|
| KEEP (interaction-only fix) | 15 | REV_CHART-REV-HC, DEV_CHART-Operating Expense, COSM×3, COGS×2, REV×3 more, OPEX, CAPEX, STAFF×1-2 |
| MERGE | 3 (into 2 consolidated charts, plus 1 optional) | DEV_CHART-TECHOPS-COST + DEV_CHART-HC-DEPTCOST → merged into DEV_CHART-Operating Expense; STAFF_CHART TOT HC optionally into STAFF CHART_Total FTE & Cost |
| DYNAMICALLY_DERIVE | 3 | The 3 FIN chartsheets (`cbm/001/a`'s live engine already computes the underlying series — these should never have been a separate static extract in the first place) |
| REPLACE | 0 | No chart's type is a poor fit for its underlying table — all 21 are Line/Bar over simple period series, appropriately so |
| DROP | 2 | `Chapter 9 Chart`, `Chart Example Chapter 9` — no parent table, standalone teaching artifacts |

**19 of 21 charts are architecturally sound in *content*** (the extraction and series selection are
correct) **and need only the interaction-pattern fix** (modal + shared dataset) that this document's
"current-state architecture" section identifies as the real, verified gap — not a chart-by-chart
content problem. This is a materially different, and more scoped, remediation than a full chart
redesign would be.
