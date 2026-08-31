# UK-FLEET-INVENTORY — SoI views (2026-08-07)

> Auto-scan `uk.fn/**/view/{home,data,gov,cfo,cf,apar,form,sys,func}/**/index.vue`. Legacy frp/siif/hbm/demo excluded.
> Museum? = strips>1 OR charts>1 in same file (may be OK if tab-switched — verify).

| Path | Layout | Strips | Charts | Grids | #actions | raw table | grid-list | purpose | Museum? |
|------|--------|-------:|-------:|------:|:--------:|:---------:|:---------:|:-------:|:--------:|
| `home/001/a` | app-dashboard-layout | 2 | 0 | 2 | N | N | N | N | Y |
| `data/001/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `data/002/a` | app-page-layout | 0 | 0 | 6 | Y | N | N | N |  |
| `data/003/a` | app-page-layout | 0 | 0 | 4 | Y | N | N | N |  |
| `data/004/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `data/005/a` | app-page-layout | 0 | 1 | 3 | Y | N | N | N |  |
| `data/006/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `data/101/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `data/102/a` | app-page-layout | 0 | 0 | 3 | Y | N | N | N |  |
| `data/103/a` | app-page-layout | 0 | 0 | 0 | Y | N | N | N |  |
| `gov/001/a` | app-page-layout | 0 | 0 | 0 | Y | Y | N | N |  |
| `cfo/001/a` | app-page-layout | 0 | 2 | 3 | Y | N | N | N | Y |
| `cfo/002/a` | app-page-layout | 0 | 2 | 0 | Y | Y | N | N | Y |
| `cfo/003/a` | app-page-layout | 0 | 0 | 4 | Y | Y | N | N |  |
| `cfo/004/a` | app-page-layout | 0 | 0 | 4 | Y | Y | N | N |  |
| `cfo/005/a` | app-page-layout | 0 | 0 | 2 | Y | Y | N | N |  |
| `cfo/006/a` | app-page-layout | 0 | 0 | 2 | Y | Y | N | N |  |
| `cfo/007/a` | app-page-layout | 0 | 1 | 2 | Y | N | N | N |  |
| `cfo/008/a` | app-page-layout | 0 | 1 | 3 | Y | N | N | N |  |
| `cfo/009/a` | app-page-layout | 0 | 0 | 0 | Y | Y | N | N |  |
| `cfo/010/a` | app-page-layout | 0 | 1 | 2 | Y | N | N | N |  |
| `cfo/011/a` | app-page-layout | 0 | 2 | 4 | Y | N | N | N | Y |
| `cfo/101/a` | app-page-layout | 0 | 0 | 0 | Y | Y | N | N |  |
| `cfo/102/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `cfo/103/a` | app-page-layout | 0 | 0 | 2 | Y | Y | N | N |  |
| `cfo/104/a` | app-page-layout | 0 | 0 | 0 | Y | N | N | N |  |
| `cf/001/a` | app-page-layout | 0 | 2 | 2 | Y | N | N | N | Y |
| `cf/002/a` | app-page-layout | 0 | 1 | 4 | Y | N | N | Y |  |
| `cf/003/a` | app-page-layout | 0 | 2 | 0 | Y | Y | N | N | Y |
| `cf/004/a` | app-page-layout | 0 | 1 | 2 | Y | N | N | N |  |
| `cf/101/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `cf/102/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `cf/103/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `apar/001/a` | app-page-layout | 0 | 2 | 3 | Y | N | N | N | Y |
| `apar/002/a` | app-page-layout | 0 | 2 | 4 | Y | N | N | N | Y |
| `apar/003/a` | app-page-layout | 0 | 1 | 2 | Y | N | N | N |  |
| `apar/101/a` | app-page-layout | 0 | 0 | 3 | Y | N | N | N |  |
| `form/001/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `form/002/a` | app-page-layout | 0 | 0 | 0 | Y | N | N | N |  |
| `form/101/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `form/102/a` | app-page-layout | 0 | 0 | 2 | Y | N | N | N |  |
| `sys/101/a` | app-page-layout | 0 | 0 | 0 | Y | N | N | N |  |
| `sys/102/a` | app-page-layout | 0 | 0 | 0 | Y | Y | N | N |  |
| `sys/103/a` | app-page-layout | 0 | 0 | 0 | Y | N | N | N |  |
| `sys/104/a` | app-page-layout | 0 | 0 | 0 | Y | Y | N | N |  |
| `sys/105/a` | app-page-layout | 0 | 0 | 0 | Y | N | N | N |  |
| `sys/106/a` | app-page-layout | 0 | 0 | 0 | Y | N | N | N |  |
| `func/001/a` | app-page-layout | 0 | 0 | 0 | N | N | N | N |  |

## Totals
- Screens: 48
- Museum candidates: 8
- raw table: 12 (many ADR-FE-07 DEFER)
- Missing #actions: 2
