# C1–C6 fleet fix turn 2

Date: 2026-08-30

Scope: remaining suspects from `_fix_turn_c1c6_fleet.md` — cbm/001–006, cfo/003, cf/004, cfo/004–006; plus desk letterbox / Giải thích greps.
Bean IDs unchanged (no `.vm.ts` Bean edits). No commit.

## Screens fixed

| Path | Defects fixed |
|------|----------------|
| `view/cbm/001/a` | C10: drop `:max-width="1600"` letterbox; page `width:100%; max-width:none`. Criteria + driver fields → `uk-app-criteria-strip` (fields stay horizontal). |
| `view/cbm/002/a`–`006/a` | Shared `cbm-desk.style.css` full-width; criteria `uk-app-criteria-strip`; strip user-visible `meta.code` (MAIN-CBM-*) from notes — title only. |
| `view/cfo/003/a` | Worst/Base/Best → horizontal `uk-app-criteria-strip` on tab Kịch bản (dataset toggle, not #actions). Page full-width. Charts already `table-chart-modal`. Giải thích already in `#actions`. |
| `view/cf/004/a` | Criteria strip + horizontal fields; form-row KPI gap; grid host `width:100%`; page full-width. Chart already modal. |
| `view/cfo/004/a` | Page full-width; APV scenario radios → horizontal criteria strip. No orphan Giải thích. |
| `view/cfo/005/a` | Strip screen code `` `fn-cfo-001` `` from SGR banner; loan-type radios → horizontal criteria strip; page full-width. |
| `view/cfo/006/a` | Page full-width; payment-structure combo → criteria strip; drop SET-ish source badges (“Tham số vốn” / “Tham số M&A”). No orphan Giải thích. |
| `view/cfo/002/a` | Desk letterbox: drop `:max-width="1400"`; CSS `max-width:none`. |

## Grep results

### `Giải thích` in `view/**/index.vue`
All `text="Giải thích…"` buttons remain inside `#actions` (cfo/001–003, 008–011, apar/001–003, cf/002). Dialog titles only elsewhere. No body orphans left.

### `max-width: (960\|1200\|1100\|1000)` / `:max-width`
- Desk letterboxes cleared: cbm/001 `1600`, cfo/002 `1400`.
- Left intentionally: `form/101` / `sys/104` centered settings; `demo/001` catalog `1200px`; `@media (max-width: 1100px)` breakpoints on home/siif/demo (not page letterbox).

## Paths touched (relative to `uk.fn/.../webapp/`)

- `view/cbm/001/a/index.vue`
- `view/cbm/001/a/cbm001.a.style.css`
- `view/cbm/002/a/index.vue`
- `view/cbm/003/a/index.vue`
- `view/cbm/004/a/index.vue`
- `view/cbm/005/a/index.vue`
- `view/cbm/006/a/index.vue`
- `view/cbm/cbm-desk.style.css`
- `view/cfo/002/a/index.vue`
- `view/cfo/002/a/cfo002.a.style.css`
- `view/cfo/003/a/index.vue`
- `view/cfo/003/a/cfo003.a.style.css`
- `view/cfo/004/a/index.vue`
- `view/cfo/004/a/cfo004.a.style.css`
- `view/cfo/005/a/index.vue`
- `view/cfo/005/a/cfo005.a.style.css`
- `view/cfo/006/a/index.vue`
- `view/cfo/006/a/cfo006.a.style.css`
- `view/cf/004/a/index.vue`
- `view/cf/004/a/cf004.a.style.css`
- `docs/rebuild/_fix_turn_c1c6_fleet2.md` (this file)

## Remaining / out of scope

- `frp/003`, `frs/*`, `fst/*`, `fov/001/b` — settings forms still unaudited.
- `siif/001`, `home/001` — hub patterns.
- HTML statement / heatmap matrices (ADR-FE-07) kept on purpose.
- `cfo/009` body `Đề xuất phương án B` — optional later.
