# Fix report — gov/001/a + data/003/a (detail-design L1–L6 + §4b)

Date: 2026-08-30  
SoT: `docs/rebuild/UK_UI_DESIGN_RULES.md` + `UK_FN_LAYOUT_CONTENT_TABLE_CHART_PATTERNS.md`  
Beans unchanged: `GOV001_A`, `DATA003_A` (dialog `DATA003_B` untouched).

---

## Verdict

| Path | Pattern | Audit |
|------|---------|-------|
| `gov/001/a` | **D+H** (matrix K only in wizard step 2) | **PASS** |
| `data/003/a` | **A+tabs×3** | **PASS** |

Remaining FAIL: **none** for these two screens.

---

## `gov/001/a` — what changed

| Law | Change |
|-----|--------|
| L1 | Screen commands stay on `app-page-layout` `#actions` (halves). Wizard Tiếp/Quay lại + presets stay in body. |
| L2 | `align="start"` · `.gov001-a-page { width:100%; max-width:none }` — no letterbox. |
| L3 | Tab label stripped `· G5`; label **Mã CERT** → **Mã chứng nhận**; nav uses VI labels only. |
| L4 | `nts-help-button` on kỳ chốt + matrix step; `ui-notification` kept for blocking / certified / no-ready. |
| L5 | No product chart. Matrix = HTML ADR fragment inside H step 2 only (allowlist) — **not** whole-screen K. |
| L6 | Period / grain / presets in contents / wizard body — not `#actions`. |
| §4b | Matrix `width:100%; max-width:none; table-layout:auto`. Chart N/A. |

Also: `nts-button-link` / raw `<a>` → `nts-link-button`. ADR `uk-design.md` updated to **D+H** primary.

Files: `index.vue`, `gov001.a.style.css`, `gov001.a.vm.ts` (tab title), `uk-design.md`.

---

## `data/003/a` — what changed

| Law | Change |
|-----|--------|
| L1 | CRUD/import/feed/publish on `#actions` halves; links RIGHT via `nts-link-button`. Import still opens `DATA003_B` (G). |
| L2 | `align="start"` · page + grid host `width:100%; max-width:none`. |
| L3 | No screen codes on UI (VI link labels only). |
| L4 | `nts-help-button` on asOf/status + lệch BCTC–NH; stale via `ui-notification`. |
| L5 | Replaced `nts-grid-list` → **`nts-t-grid`** ×3 (`stretch:'content'`, `fillParent`, `width:'100%'`). No chart → Modal N/A. |
| L6 | asOf / status / account filter in criteria / tab body — not `#actions`. |
| §4b | Full-width desks; columns `stretch:'content'`. Chart min-360 N/A (no chart). |

Files: `index.vue`, `data003.a.style.css`. VM Bean/API untouched.

---

## Notes

- Wizard preset buttons (8Q/12Q/…) remain in body as criteria helpers (SoT exception for H), not screen CRUD.
- HTML matrix for gov wizard step 2 remains on `html-table-adr-allowlist.json` with ADR justification.
