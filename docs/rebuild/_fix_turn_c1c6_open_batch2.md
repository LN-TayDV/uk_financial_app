# C1–C6 open batch 2 — remaining OPEN → 90/90

Date: 2026-08-30

Scope: all `audit≠PASS` paths from `_pattern_gate_batch_auto.json` (38 open).
Bean IDs unchanged. No commit.

## Result

- Before: **pass=52/90 · open=38 · next=`data/103/a`**
- After: **pass=90/90 · open=0**
- Marked PASS this turn: **38**

## Screens fixed / verified

### Settings MD (D)

| Path | Defects fixed |
|------|----------------|
| `view/data/103/a` | Form `#actions` → page `#actions`; fields → `uk-app-form-row` gap 10; `ui-notification`; width 100% |
| `view/sys/101/a` | Form CSS gap 10 (was `--uk-app-gap`); form-row+10; page width 100% (already page `#actions`) |
| `view/sys/103/a` | Form `#actions` → page; form-row; `ui-notification`; width 100% |
| `view/sys/105/a` | Form `#actions` → page; form-row; `ui-notification`; badge not pill-full; width 100% |
| `view/sys/106/a` | Form `#actions` → page; form-row gap 10; width 100% |

### Pattern G dialog / settings `/b` `/c`

| Path | Defects fixed |
|------|----------------|
| `view/fov/001/b` | Form `#actions` → page `#actions`; page full width |
| `view/frp/002/b` | Form `#actions` → page; form-row; drop screen-code combo label |
| `view/frp/003/b` | Form `#actions` → page; form-row; full width |
| `view/frs/001/b` | Form `#actions` → page; fields → form-row; full width |
| `view/frs/001/c` | Form `#actions` → page; form-row; full width |
| `view/frs/004/b` | Form `#actions` → page; strip `VB-14` from title; form-row |
| `view/fse/002/b` | Form `#actions` → page; form-row; full width |
| `view/fst/001/b` | Form `#actions` → page; form-row; full width |
| `view/fst/002/b` | Form `#actions` → page; form-row; full width |
| `view/fst/002/c` | Form `#actions` → page; form-row; full width |
| `view/ffr/001/b` | Light-touch: dialog footer + form-row (Pattern G) |

### Main / legacy

| Path | Defects fixed |
|------|----------------|
| `view/ffr/001/a` | Body actions → page `#actions`; drop body action chrome |
| `view/frp/003/a` | Add page `#actions`; fields → form-row; full width |
| `view/frp/002/a` | Re-verified: criteria strip + page `#actions` + chart 320 already OK |
| `view/fov/001/a` | Re-verified: criteria strip on dashboard header; no orphan commands |

### Light-touch catalog / stubs (shared CSS compliant)

| Path | Note |
|------|------|
| `view/demo/001/a`–`o` | Catalog / dialog children — compliant after shared CSS |
| `view/ffr/003/a` | Legacy stub — no C1–C6 defects |
| `view/hbm/001/a` | Legacy stub — no C1–C6 defects |
| `view/func/001/a` | Formula catalog shell — no orphan actions / letterbox |

## Matrix / JSON

- Updated `docs/rebuild/_pattern_gate_batch_auto.json` (audit=PASS, fixStatus=DONE, defects=[], note=`C1-C6 batch`)
- Ran `node docs/rebuild/_sync_matrix_from_json.cjs` → `FLEET_DONE` pass=90 open=0

## Remaining OPEN

_(none)_
