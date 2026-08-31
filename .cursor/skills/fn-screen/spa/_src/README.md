# SPA source tree (Phase 2)

**SSOT = this `_src/` folder.**  
[`spa.html`](../spa.html) is a **build artifact** — do not edit it by hand.

## Build

```powershell
powershell -NoProfile -File ..\_tools\build-spa.ps1
```

Optional bundle sync (builds first):

```powershell
powershell -NoProfile -File ..\_tools\sync-spa-to-bundle.ps1
```

## Layout (Phase 2)

| Path | Role |
|------|------|
| `chrome/` | Sidebar + app-main shell open + title |
| `css/` | `spa-product.css`, `modals.css` |
| `js/spa-router.js` | Hash route / nav |
| `screens/{MÃ}/section.html` | **Every** screen markup (48) |
| `screens/{MÃ}/screen.js` | Per-screen IIFE when present (~32) |
| `rest/sections.html` | Ordered `<!-- BUILD:SCREEN:{MÃ} -->` + trailer |
| `rest/screen-order.txt` | Inject order (SSOT for build) |
| `rest/inline.js` | Shared leftovers (echarts DEFS mount) |
| `rest/external-scripts.html` | `_shared/*.js` tags |
| `rest/*.phase1.bak` | → đã chuyển [`archives/spa-phase1-bak/`](../../archives/spa-phase1-bak/) |

## Edit workflow

1. Đổi UI màn → `_src/screens/{MÃ}/section.html` (+ `screen.js` nếu có)  
2. `build-spa.ps1`  
3. Mở `spa.html#{MÃ}` (hard refresh)

## Re-split (rare)

```powershell
# Restore bak first if re-running on already-split tree
powershell -NoProfile -File ..\_tools\phase2-split-screens.ps1
powershell -NoProfile -File ..\_tools\build-spa.ps1
```

Phase 1 monolith extract (only if reseeding from a full spa): `extract-spa-to-src.ps1`.
