# FN validate checklists (commands)

Use after `/fn-set`, `/fn-main`, `/fn-fix`. Tick in report.

## SET (MD + form)

- [ ] Page `:max-width="1400"` (not 2400)
- [ ] Master prop + CSS = **360**
- [ ] Labels: `justify-self: start` + `text-align: left` + nowrap
- [ ] No `width: max-content` on detail form / form-row
- [ ] Text/combo `:width` tiers (code ~110 · M ~300 · L ~340)
- [ ] Master list header short `"Mã"` (or wrap); no clipped first letter
- [ ] Column widths sum ≤ ~348; no pointless h-scroll
- [ ] Form still shows full `codeLabel` on detail

**Gold smoke:** FORM-101, CF-102

## Main (analysis)

- [ ] `:max-width="1400"`
- [ ] KPI = metric-strip + metric-card (compact 2 lines)
- [ ] No forced min-height ≥56 on cards
- [ ] No empty delta padding height
- [ ] Table ‖ chart pair present (no XOR toggle)
- [ ] Vue compiles (no encoding/`'` break → Vite 500)

**Gold smoke:** APAR-002 @ 100%

## After SoT change

- [ ] `npm run vite:common` in `uk.vue/src/main/webapp` when editing vue-ui SCSS/controls

## Commit

- [ ] Only if user asked
