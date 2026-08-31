# MASTER SEAL — UI Constitution SoI (sau M1+M2)

**Date:** 2026-08-04 · **Readable copy Round 2:** under `vue-ui-components/_tools/` (not `_tools_merge` ignore)  
**SSOT:** `.claude/` only  
**U1:** `fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md`  
**Audit:** `audit_screen_shell.py` → **SoI AP0 = 0** (was “P0”; full-repo AP0=36 = legacy/demo only)

---

## M1+M2 (docs)

| Item | Status |
|------|--------|
| Merge `.claude` → `.cursor` | DONE (581 copy · 7 replace) |
| `fn-uk-constitution.mdc` | DONE |
| README 09=P1 | DONE |
| Path rewrite active | DONE (0 `.claude/` in active docs) |
| AGENTS / CLAUDE / CONSOLIDATION | DONE — SoT `.cursor` + UI Constitution |
| Skills: 09 before 00 | DONE (`fn-screen-shell`, `vue-ui-components`, `screen-agent`) |
| `ui-research-standard` P2 = 09 | DONE |
| `.claude/` stub | DONE (DEPRECATED README) |

---

## W0 — R1–R12 (checklist)

1. Shell `screen-layout` + `app-*-layout` / `ScreenModal`  
2. `#actions` → `#functions-area`  
3. primary / danger  
4. Form `nts-form-label` + editor ngang  
5. `useErrors` khi non-mock (Phase 0 mock exempt)  
6. Dialog service — cấm `alert`  
7. `useAjax` loading  
8. `nts-grid*` — cấm raw table nghiệp vụ (matrix DEFER OK)  
9. Reuse catalog  
10. Dashboard → 07  
11. Không `frp/fov/ffr/siif/hbm`  
12. Wave ≤ 8; BA→OK→code→SEAL  

---

## W1–W8 — kết quả (đã đại tu trước seal; verify sau M2)

| Wave | Màn | Verdict |
|------|-----|---------|
| W1 HOT | home/001, cfo/001–002, cf/004, apar/001, data/004, gov/001, sys/101 | **SKIP** (SoI P0=0) |
| W2 DATA | data/001–003,005–006,101–103 | **SKIP** |
| W3 CFO | cfo/003–009 | **SKIP** |
| W4 CFO+ | cfo/010–011,101–104 | **SKIP** |
| W5 CF | cf/001–003,101–103 | **SKIP** |
| W6 APAR | apar/002–003,101 | **SKIP** |
| W7 FORM+SYS | form/001–002,101–102, sys/102–106 | **SKIP** |
| W8 | func/001, demo/001 | **SKIP** (demo catalog P1 OK; func shell OK) |

**FIXED (wave UI trước M1):** zoning `#actions`, `nts-tab-panel`, `nts-grid-list`, `fmt*`, banner→notification, AP-22 nav/link, shell-css rename — ~82 file SoI.

**DEFERRED (không P0):** ma trận năm×editor / heatmap.

**Legacy:** không đụng.

---

## W9 — Audit

```
SoI P0 = 0
Full-repo P0 = 36  (frp/fov/ffr/siif/hbm/demo — ngoài scope)
```

SMOKE: `fn-sceen/vue-ui-components/_tools/SMOKE-hot-screens.md`  
Verifier: `_tools/count_soi_p0.py` (nếu có)

---

## Commit

**Không commit** trừ khi user yêu cầu.

## Việc tuỳ chọn sau SEAL

1. Xóa hẳn cây `.claude/` (đã stub)  
2. Commit diff docs + view SoI  
3. Wave fmt/matrix DEFER nếu product muốn hết table
