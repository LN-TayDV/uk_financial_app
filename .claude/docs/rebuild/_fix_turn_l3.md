# L3 — strip screen codes from USER-VISIBLE template text

Date: 2026-08-30

## Scope
Replace labels like `DATA-04`, `CF-02`, `APAR-01`, `MAIN-CFO-05`, `#19`, `#237`, `#89/90/232` in **template** / user-visible strings with Vietnamese business names. Keep codes in comments, file headers, ADR docs. Do not change route/Bean IDs. No commit.

## Files touched: **7**

| Path | Before → After |
|------|----------------|
| `view/data/005/a/index.vue` | `Xem trên CF-02` → `Xem trên dòng tiền thu/chi`; body `CF-02` → `dòng tiền thu/chi` |
| `view/data/004/a/index.vue` | `Ma trận dữ liệu (DATA-01)` → `Ma trận dữ liệu` |
| `view/data/002/a/index.vue` | `(DATA-01)` / `(DATA-03)` stripped from link labels |
| `view/data/001/a/index.vue` | notification `(DATA-06)` stripped |
| `view/cfo/101/a/index.vue` | badge `#89/90/232 — tham khảo` → `tham khảo` |
| `view/cfo/006/a/index.vue` | `Accretion/Dilution EPS (#237)` → `Accretion/Dilution EPS` |
| `view/cfo/103/a/index.vue` | `MAIN-CFO-05` → `màn hình Dư nợ & hạn mức` |

## Residual grep
Pattern `(DATA|CF|CFO|APAR|CBM|GOV)-\d{2}|MAIN-CFO-\d{2}|#\d{2,3}` over `view/**/index.vue`: **only comments / file headers / HTML comments remain** (kept by design). No further user-visible hits in templates or quoted UI strings.

## Notes
- Method names (`goToCf02`) and Bean IDs unchanged.
- Prior turns already stripped codes on some Pattern A screens (`apar/002`, `cf/002`, `cfo/007`, `cfo/010`); not re-touched here.
