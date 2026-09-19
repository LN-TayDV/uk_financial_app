# UK Fleet / SPA Phase D — chart inline ADR (updated)

> Screens flagged `CHART_INLINE_REVIEW` in the migration matrix.

| Screen | Pattern | Decision | Justification |
|--------|---------|----------|---------------|
| CF004_A | A (FX) | **KEEP inline** under DETAIL B2 | Chart is exposure readout for selected contract criteria — not a secondary viz of a catalog table. |
| CFO008_A | A (DuPont) | **KEEP inline** | Statement/analysis desk: ROE series is primary result of the form, not table companion. |
| CFO011_A | A (cap table) | **KEEP dual charts** | Dilution + valuation are primary outputs of the round model (report-like). |
| DATA005_A | A | **MODAL** (Phase D) | List drivers + metrics stay on page; **[Biểu đồ]** opens `table-chart-modal` (13w preview). Matrix `chart-btn-modal-or-J`; SPA Phase D on-demand chart. |

## Helper (shipped Phase D)

- `<table-chart-modal v-model title :option>` — `screen-runtime/src/dialog/TableChartModal.vue`
- Registered as `table-chart-modal` / `TableChartModal` via `register-screen-layouts.ts`
- Also registered missing `app-shell-dialog` (used by explain dialogs)
