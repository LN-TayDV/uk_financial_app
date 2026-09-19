# 11 — Chart Audit

**Status: RESEARCH — NO CODE CHANGED.** Source: the tables/charts/modals research agent, 2026-09-02
(`[CRUD-AGENT]` item 2). **Important correction to this audit's own originally-assumed premise**:
`.claude/LAW.md:25` mandates *"Pair table‖chart: luôn 2 pane cùng lúc (cấm toggle XOR)"* — charts
paired with a table must render **simultaneously**, not behind a button toggle. This is the opposite
of "every chart must be button-gated." Two legitimate, coexisting patterns were found; neither
violates LAW.md as actually written.

## Pattern A — inline, always-rendered, paired with an adjacent table (the LAW.md-mandated shape)

`APAR002A` (`index.vue:289-291,315-317`, both `agingChartOption`/`dpoChartOption` confirmed derived
from the same `apRows`/`dpo24m` computed family as the adjacent tables), `CFO003A` (`cfo003-a-pair`
div, grid + chart both always-rendered), `CF002A` (`cf002-a-pair` div, same shape), and the same
unconditional-render shape (not individually re-verified for same-source pairing) at `CFO002A`
(gauge), `CFO010A`, `CFO011A`, `APAR001A`, `APAR003A`.

## Pattern B — button-triggered, opened via `<table-chart-modal>` (the "table→button→modal" convention)

`SBIZ009A` is the clean, fully-real example end-to-end: `[Xem biểu đồ]` button → `table-chart-modal`
→ chart option built from the exact same `postFormulaEvaluate` result the KPI/table already show
(confirmed by the screen's own header comment: *"never a second, hardcoded dataset"*). Same pattern,
data-reality not independently re-verified: `CFO001A` (`roeChartOpen`/`roicChartOpen` modals),
`CFO007A` (`trendChartOpen`), `CBM001A` (per-tab shared modal trigger, comment: *"one trigger per
tab, always opening the shared table-chart-modal"*).

## No standalone, un-paired, auto-computed chart found

Every `<nts-chart>` instance located traces back to the same VM `computed()` family as either an
adjacent table (Pattern A) or a modal-opened chart sharing its parent screen's already-computed
result (Pattern B). No chart was found rendering from a dataset disjoint from any table on its own
screen, and no chart was found auto-rendering with genuinely no backing data.

## What IS wrong: the dataset itself, not the chart mechanism

Per `03_SCREEN_REGISTRY.md`, the correctness of chart-vs-table pairing is orthogonal to whether the
underlying data is real. `APAR002A`'s aging/DPO chart is a textbook-correct table‖chart pair — of
100% mock data (`apar002.a.vm.ts:60,93`'s own TODO-BE comments). The chart audit's finding is:
**charts in this app do not independently fabricate a second, disconnected dataset from their table
— they correctly reuse it. The unreality, where it exists, is upstream of the chart, in the same
place `03`/`17` already documented it.**

## Filter/date-range responsiveness

Not exhaustively re-verified this pass for every chart-bearing screen — flagged as a follow-up:
whether changing a screen's date-range/filter control actually recomputes the chart (not just the
table) was confirmed structurally likely (same `computed()` source) but not individually clicked
through for every screen. Live-verification of at least one representative case (e.g. `SBIZ009A`,
already real end-to-end) is scoped into the Phase 20 E2E pass, `19_E2E_USER_JOURNEYS.md`.
