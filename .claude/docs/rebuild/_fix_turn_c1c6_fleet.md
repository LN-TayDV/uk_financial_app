# C1–C6 fleet fix turn

Date: 2026-08-30

Scope: continue fleet C1–C6 on remaining `uk.fn/.../view/**/index.vue` screens.
Skipped (already good this HOT): gov/001, cf/003, cf/002, cf/102, apar/003, data/005.
Bean IDs unchanged. No commit.

## Screens fixed (15)

| Path | Defects fixed |
|------|----------------|
| `view/apar/001/a` | C1/C4: inline explain card → `app-shell-dialog`; button → Giải thích in `#actions`. C3: strip `RANGE 24M` / `CERT` UI labels. C10: page `width:100%; max-width:none` + criteria strip class. |
| `view/apar/002/a` | Same explain→dialog; rename `? DPO` → Giải thích; strip `RANGE 24M`; page full-width + criteria strip. |
| `view/cfo/010/a` | Explain→dialog; rename `? Khấu hao`; move `asOf` out of `#actions` into criteria meta; page full-width. |
| `view/cfo/011/a` | Explain→dialog (Build-up grid inside dialog); rename `? Phương pháp Build-up`; page full-width. |
| `view/cfo/009/a` | `? Explain` → Giải thích + shell dialog (was info-service); page full-width. |
| `view/cfo/008/a` | `? Explain EFN/ROE` → Giải thích + shell dialogs; page full-width. |
| `view/cfo/001/a` | C3: chart titles `RANGE 8Q` → `8 quý`; page full-width. |
| `view/cf/001/a` | C1: move body `Xuất Excel` into `#actions`; criteria `uk-app-criteria-strip` + row flex; page full-width. |
| `view/frp/002/a` | C1: tab compute buttons → `#actions`; criteria strip on forecast toolbar; fix garbled labels (`Cấp độ`, `Số kỳ`, …); chart height 320; page full-width. |
| `view/data/006/a` | Criteria `uk-app-criteria-strip` + explicit row flex; page full-width. |
| `view/data/001/a` | Criteria strip class + row flex; page full-width. |
| `view/data/002/a` | Criteria strip class + row flex; page full-width. |
| `view/data/004/a` | Criteria strip class + row flex; page full-width. |
| `view/fov/001/a` | Header criteria `uk-app-criteria-strip` + row flex. |
| `view/cfo/007/a` | Criteria strip class + row flex; page full-width. |

## Not found / N/A this turn

- `height="100%"` on `nts-chart`: none remaining (siif/001 already 280px).
- `app-pair-layout` + chart: none remaining.
- Template user text `RANGE_5Y` / `DATA-0` / `APAR-0` / `CF-0`: no user-visible hits beyond already-stripped L3 residual comments.

## Remaining FAIL suspects (next turn)

| Screen | Suspect |
|--------|---------|
| `cfo/003` | Body scenario Worst/Base/Best buttons (may be OK as form control; re-audit C1). Nested dialog `#actions` OK. |
| `cfo/009` | Body action `Đề xuất phương án B` still in card (domain confirm) — optional move. |
| `cbm/001`–`006` | Criteria/drivers + `:max-width="1600"` letterbox risk; HTML statement tables (C5 ADR). |
| `frp/003`, `frs/*`, `fst/*`, `fov/001/b` | Settings-style forms — criteria stacking / page width not fully audited. |
| `siif/001` | Hub toolbar (not page `#actions` pattern); chart 280px OK. |
| `home/001` | Hub layout — separate pattern. |
| `cf/004` | Large MAIN — re-check criteria/actions after FX hedge work. |
| `cfo/004`–`006` | Spot-check orphan toolbars / letterbox if any. |
| Explain VM methods still present (`toggleExplain`, `explainEfn`, …) | Harmless leftover; templates no longer rely on inline panels for fixed screens. |
