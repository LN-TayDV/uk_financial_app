---
name: fn-set
description: >-
  /fn-set — SET master-detail form chrome. Label left, S-UK-005 widths,
  short list header "Mã", master 360, page max-width 1400, no max-content
  form overflow. Use for /fn-set, form/101, cf/10x, data/10x, sys/*, SET MD.
---

# `/fn-set` — SET MD + form chrome (Lane C)

Read `.claude/LAW.md` first. Do not load FINAL-UI-CONSTITUTION / archive 15 mdc / financial-ui constitution 01–13 unless a step names ONE file.

## Trigger

`/fn-set` · `/fn-set form/101` · `/fn-set cf` · NL: «căn label», «width control», «header Mã»

## SoT rules (do not re-litigate)

| Topic | Source |
|-------|--------|
| Gold MD | LAW.md (B2, cards, 1400 SET) · archive gold chỉ khi LAW im |
| Label + chrome | LAW.md B2 + help/unit |
| Field width | S-UK-005 — `NtsTextEditor` `width` prop; maxLength ≠ UI width |
| Form label SoT | `vue-ui/.../forms-shim.scss` — `justify-self: start` · `text-align: left` · nowrap |
| Header list | Short `"Mã"` in master grid; form keeps `vm.codeLabel`; SoT wrap in `tgrid-uk-app.scss` |

## Checklist (every screen)

1. **Page** `:max-width="1400"` (MD SET) — not 2400.  
2. **Master** `:master-width="360"` and CSS master column **360** (not 400 mismatch).  
3. **Labels** `.uk-app-form-row > .nts-form-label` → `start` + `left` + `nowrap` (never end/right).  
4. **Form CSS** — no `width: max-content` on detail form/rows; control-col intentional (~340).  
5. **Widths** tiers: code ~110 · token/combo ~300 · name/mô tả ~340 (`:width` on text/combo).  
6. **Master columns** total ≤ pane (~348); list header `"Mã"` if `codeLabel` long; no clip of first glyph.  
7. Do **not** right-align money in tables/KPI while fixing labels.

## Workflow

1. Resolve screens under `view/{form,sys,cf/10x,data/10x,apar/101,cfo/10x}/`.  
2. Apply checklist; prefer prop `:width` over CSS-only hacks.  
3. If `NtsTextEditor` / tgrid / forms-shim changed → `npm run vite:common`.  
4. Validate with `.claude/fn-run/VALIDATE.md` § SET.  
5. Report + no commit unless asked.

## Gold references

- Form width / MD: recent `form/101`, `cf/101`–`103`  
- Label left: `forms-shim.scss` + screen `*.style.css`
