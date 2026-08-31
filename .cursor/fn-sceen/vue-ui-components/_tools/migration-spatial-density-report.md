# Migration report — FOUNDATION_SPATIAL_DENSITY

**Date:** 2026-08-01  
**Phase:** root → leaf UX overhaul (user override: full rewrite authorized)  
**SoT:** [11-spatial-density-contract.md](../11-spatial-density-contract.md) · [00](../00-uks-fe-layout-interaction-contract.md) · [09](../15-component-selection-matrix.md) · [10](../10-fill-width-layout.md)

---

## Outcome

| Gate | Result |
|---|---|
| Fleet coverage | **38 / 38** `index.vue` screens |
| `audit_screen_shell.py --fail-on-p0` | **P0=0** · shell P1=2 (HOME nested dashboard = ADR-FE-06) |
| `audit_spatial_density.py` | **P0=0 · P1=0** |
| `probe_screen_fleet_gaps.py` | **0 gaps** |
| `run-view-vm-tests.cjs` | **38/38 PASS** (includes FUNC-001) |
| `npm run vite:ui` | **PASS** (prior wave) |

Business logic / mock data / DB: **unchanged**.

---

## Fleet matrix (no screen skipped)

| Group | Screens | Fill / form | Notes |
|---|---:|---|---|
| DATA | 001–006, 101–103 (9) | 8 fill · 103 form | Master list ADR `list-btn` |
| HOME | 001 (1) | fill | ADR-FE-06 nested dashboard |
| CF | 001–004, 101–103 (7) | fill | CF-101 password ADR |
| APAR | 001, 002, 101 (3) | fill | 101 editable combo |
| CFO | 001–004, 101–102 (6) | fill | 003/004 TGrid delete via ref |
| GOV | 001 (1) | fill | Wizard GridList ADR |
| FORM | 001, 002, 101, 102 (4) | 3 fill · 002 form | Token fallbacks stripped |
| FUNC | 001 (1) | fill | Catalog SCSS + `nts-button` hygiene |
| SYS | 101–106 (6) | 102/104 fill · rest form | Short settings forms OK |
| SET | 0 | — | Folder absent |

**Short forms (no `--fill` by design):** `form/002`, `sys/101`, `sys/103`, `sys/105`, `sys/106`, `data/103`.

---

## Waves

| Wave | Scope | Result |
|---|---|---|
| P0 foundation | file `11` · tokens · shared chrome · TGrid `fillParent` | Sealed |
| P0 screens | All groups above | Shell + density P0=0 |
| P1 residual CSS | Decision + FUNC taxonomy ADR | Spatial P1=0 |
| Fleet seal | FUNC buttons · CSS fallbacks · FUNC vm test · probe | **38/38** |

---

## Intentional ADR leftovers (not debt)

1. GOV-001 wizard GridList 7-col + `@row-click`
2. FUNC-001 taxonomy 9-kind hex palette + list-btn formula/path rows
3. HOME-001 `@media 900px` + ADR-FE-06 nested dashboards
4. CF-101 native password
5. DATA-001 / FUNC list `app-master-detail__list-btn`
6. CFO-003/004 TGrid delete via `ref`+`watch`

---

## Remaining non-audit gaps

1. Browser visual QA — chart / TGrid fillParent spot-check
2. Optional: `catalog-page-layout` wrapper → `uk-app-*` (FUNC demo chrome; SCSS coupled)
3. Optional CI: spatial `--fail-on-p1`

---

## Commands

```bash
python .cursor/fn-sceen/vue-ui-components/_tools/audit_screen_shell.py --fail-on-p0
python .cursor/fn-sceen/vue-ui-components/_tools/audit_spatial_density.py --fail-on-p0
python .cursor/fn-sceen/vue-ui-components/_tools/probe_screen_fleet_gaps.py
node uk.vue/src/main/webapp/build/cli/run-view-vm-tests.cjs
```
