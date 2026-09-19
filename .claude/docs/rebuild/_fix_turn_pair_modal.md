# Pattern A chart→Modal — fix turn summary

Date: 2026-08-30

| Path | Change |
|------|--------|
| `view/apar/002/a/index.vue` | pair→modal (aging + DPO); L3 strip DATA-04 / CF-02 / #19 from links & labels |
| `view/cf/001/a/index.vue` | pair→modal (portfolio + thu/chi); L3 n/a |
| `view/cf/002/a/index.vue` | pair→modal (week chart); table full width; L3 strip “Feed APAR” badge |
| `view/cfo/010/a/index.vue` | pair→modal (CAPEX + Net PP&E); L3 strip CFO-04 from explain |
| `view/cfo/007/a/index.vue` | pair→modal (radar + trend); L3 strip CFO-01/02 / TS Hub from links |
| `view/cfo/008/a/index.vue` | inline nts-chart→modal (Dupont ROE); L3 n/a |

## Pattern applied
- Full-width tables on main
- `#actions` `fn-actions__main`: “Biểu đồ…” buttons
- `<table-chart-modal v-model="…" title="…" :option="…" chart-height="360px" :width="880"/>`
- Bean/route IDs unchanged; no commit
