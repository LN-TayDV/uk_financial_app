# C1–C6 open batch — Settings MD / Dialogs / Hubs

Date: 2026-08-30

Scope: prioritize OPEN Settings MD (B/C), Pattern G dialogs `/b` `/c`, and hubs.
Bean IDs unchanged. No commit.

## Result

- Before: pass=32/90 · open=58 · next=`apar/101/a`
- After: **pass=52/90 · open=38 · next=`data/103/a`**
- Marked PASS this turn: **20**

## Screens fixed / verified

### Settings MD (B/C)

| Path | Defects fixed |
|------|----------------|
| `view/apar/101/a` | Custom fields → `uk-app-form-row` gap 10; width 100%; `ui-notification`; #actions already OK |
| `view/cf/101/a` | Form gap 10 (was `--uk-app-gap`); width 100%; MD shared 20 |
| `view/cf/103/a` | Form gap 10; width 100%; MD shared 20 |
| `view/cfo/101/a` | Form `#actions` → page `#actions`; body Beta CTA → #actions; form gap 10; strip CERT/source badges; width 100% |
| `view/cfo/102/a` | Fields → form-row gap 10; strip `VB-10`; content in `#detail`; width 100% |
| `view/cfo/103/a` | Fields → form-row; strip `VB-11`; width 100% |
| `view/cfo/104/a` | Form `#actions` → page `#actions`; strip source badge; form gap 10; width 100% |
| `view/data/101/a` | Fields → form-row gap 10; `#detail` slot; width 100% |
| `view/data/102/a` | Fields → form-row; criteria `uk-app-criteria-strip`; width 100% |
| `view/form/101/a` | Fields → form-row gap 10; center + max-width ADR kept |
| `view/sys/102/a` | Nested form `#actions` → page `#actions`; form-row; center OK |
| `view/sys/104/a` | Verified center form + #actions; page width 100% |

### Dialogs Pattern G

| Path | Note |
|------|------|
| `view/data/002/b` | Form-row + footer; gap 10; shared CSS OK |
| `view/data/003/b` | Already compliant after shared CSS |
| `view/data/004/b` | Already compliant after shared CSS |
| `view/data/006/b` | Already compliant after shared CSS |

### Hubs

| Path | Defects fixed |
|------|----------------|
| `view/cbm/000/a` | Strip hub screen codes; criteria strip; #actions; width 100% |
| `view/cbm/101/a` | Criteria strip; width 100% via desk CSS; #actions |
| `view/home/001/a` | Width 100% no letterbox; criteria class; #actions |
| `view/siif/001/a` | Wrap `app-page-layout` + `#actions`; criteria strip; strip decision card nums; width 100% |

## Matrix / JSON

- Updated `docs/rebuild/_pattern_gate_batch_auto.json` (audit=PASS, fixStatus=DONE, defects=[], note)
- Ran `node docs/rebuild/_sync_matrix_from_json.cjs`

## Next still OPEN

`data/103/a` (then demo/001/*, ffr/*, fov/*, frp/*, frs/*, fse/*, fst/*, func/001, hbm/001, sys/101/103/105/106…)
