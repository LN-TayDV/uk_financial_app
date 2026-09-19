# Pattern A chart→Modal — turn 2 summary

Date: 2026-08-30

## Paths fixed

| Path | Change |
|------|--------|
| `view/cfo/003/a/index.vue` | pair/split→full DCF grid; CF + hòa vốn → `table-chart-modal` (360px); actions buttons |
| `view/cfo/003/a/cfo003.a.vm.ts` | added `cashflowChartOption` + `hoaVonChartOption` for modal binds |
| `view/cfo/002/a/index.vue` | table‖gauge split→full-width Z table + weights; gauge → modal; L3 n/a |
| `view/cfo/001/a/index.vue` | Dupont + ROIC splits→full grids; ROE/ROIC → modals + action buttons |
| `view/cbm/001/a/index.vue` | 3× table‖chart → full statements; margin/cash/NI → modals; strip “SET”/“CBM” from support links |
| `view/cf/003/a/index.vue` | under-report charts → modals; strip “CF-01” from support link |
| `view/cf/004/a/index.vue` | height:100% exposure chart → modal; action button on overview |
| `view/cfo/011/a/index.vue` | inline dilution + valuation charts → modals + action buttons |
| `view/siif/001/a/index.vue` | bottleneck chart height 200→**280px** (dashboard hub; no `#actions` Pattern A) |

## Pattern applied
- Full-width tables/grids on main
- `#actions` `fn-actions__main`: “Biểu đồ…” buttons (where `app-page-layout` actions exist)
- `<table-chart-modal v-model="…" title="…" :option="…" chart-height="360px" :width="880"/>`
- Bean/route IDs unchanged; no commit

## ESCALATE
1. **`cfo/003` index↔vm desync (pre-existing / concurrent edits)** — `index.vue` still uses tab ids / field names from an older lineage (`du_an`, `cashflowYearRows`, …) while `cfo003.a.vm.ts` uses `tab1`/`dongTien`/…. Chart options were restored on the VM for Pattern A binds; **full screen wiring still needs a reconcile pass** (not done here to avoid Bean-ID churn).
2. **Concurrent agents** — multiple subagents touched the same Vue files during this turn; working tree lineage flipped between `app-pair-layout` and `uk-app-split`. Final state verified as split-free + modal-present on the paths above.
3. **`siif/001`** — intentionally **height bump only** (not modal): `app-dashboard-layout` has no Pattern A `#actions` slot; escalate if product wants modal CTA on dashboard tiles.
4. **`cbm/001` Pattern K** — matrix statements kept full-width; charts moved to modal per §4b (no J justification to keep inline squeeze).
