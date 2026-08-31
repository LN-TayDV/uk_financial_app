# FLEET MANDATE — code fix report

**Date:** 2026-08-09 · **Commit:** không  
**Workspace:** `uk.fn/.../view/**`  
**Parent coexist:** CF-002 `WEEKLY_COL` / weekly H-scroll **không đụng**; CF-103 A2 + list-box multi + `ensureListSelection` **giữ**.

## Skips

| Scope | Reason |
|-------|--------|
| `demo/**` | Catalog only — mandate skip unless trivial |
| R11 (`frp`, `fov`, `ffr`, `siif`, `hbm`, `frs`, `fse`, `fst`) | Legacy — marked skip in extract waves |
| `cbm/**` | No `nts-t-grid` / mandate anti-patterns in scope |
| `home/**`, `sys/**`, `func/**`, `gov/**` | No t-grid column-width gaps this pass; sys `ui-notification` = status shells not Main SGR lecture |
| `form/001` `master-filters` | Main search strip (not SET) — left as residual |
| CF-002 weekly | Parent-owned; verify only |

## Confirm parent coexist

| Item | Status |
|------|--------|
| CF-002 `WEEKLY_COL` + weekly widths | Intact (`tuan: 56`, `ngay: 128`) |
| CF-103 Name-only list + list-box multi + danger `#actions` | Intact |
| CF-001 desk A1 portfolio columns | Not gutted — allocation/txn widths refined only |

## Report

| screenId | đổi | residual |
|----------|-----|----------|
| CF101_A | Verify OK — A2 Name+TK+Status; `#actions` danger; gap 12; `ensureListSelection` | — |
| CF102_A | Verify OK — A2 Name+Mặc định only; danger `#actions` | — |
| CF103_A | Verify OK — Name only; list-box multi; `ensureListSelection`; danger | — |
| CF001_A | Ranking/txn → `stretch:'content'` + differentiated px widths; MD `ensureAccountSelection` on list watch | A2 accounts thin by design |
| CF002_A | Weekly: `WEEKLY_COL` 56/128; tiền 100/88 (tỷ) · 120/108 (đồng); `fillParent` + host H-scroll; KPI strip 3 ô giữ | Tổng cột ~660px (tỷ) ≤ nửa pane; Đồng có H-scroll chủ đích |
| CF003_A | `stretch:'fill'` → `content`; years/chỉ tiêu already width | Desk 6 fixed rows (B03) |
| CF004_A | Verify contracts grid already width + `content` | Overview keyinfo (not metric-strip) |
| DATA002_A | **CRITICAL** — all tgrids: mã hẹp / nhãn rộng / tiền cố định; `stretch:'content'` | Validation `ui-notification` OK |
| DATA101_A | Verify SET A2 + list-box multi + danger | `detail-actions` class = sync row, not page actions |
| DATA102_A | Verify A2 Code+Name + list-box multi | Pack-rules tab |
| DATA103_A | Verify form-only SET | N/A MD |
| DATA001_A | History grid widths + `content` | — |
| DATA003_A | Accounts/txn/history widths + `content` | — |
| DATA004_A | AR/AP column widths in VM + `content` | — |
| DATA005_A | Loans/recurring widths + `content` | Import notifs OK |
| DATA006_A | Matrix widths + `content` | — |
| CFO001_A | Dupont/ROIC col widths + `content` | Prior lecture cleanup stands |
| CFO002_A | Verify KPI + decision card + explain modal | No desk t-grid |
| CFO003_A | All desk grids widths + `content` | — |
| CFO004_A | Plans/APV/leverage widths + `content` | — |
| CFO005_A | Room grid widths + `content`; decision cards | Meta KPI band (not metric-strip) |
| CFO006_A | Deals grid widths + `content` | Error `ui-notification` OK |
| CFO007_A | Metrics grid widths + `content` | — |
| CFO008_A | Bang độ nhạy + Dupont VM widths + `content` | — |
| CFO009_A | Verify decision card + explain; no peach SGR banner | Error notif OK |
| CFO010_A | Roll-forward widths + `content` | — |
| CFO011_A | Build-up/capital/exit widths + `content` | — |
| CFO102_A | Verify A2 + `ensureListSelection` | — |
| CFO103_A | Verify A2 + `ensureListSelection` | Roadmap tab |
| APAR001_A | Aging/DSO widths + `content` | — |
| APAR002_A | Lịch tuần/aging/DPO widths + `content` | — |
| APAR003_A | Trend widths + `content` | — |
| FORM102_A | Test-case grid widths + `content` | — |
| FORM001_A | No grid change | `master-filters` Main search |
| APAR101_A / FORM101_A | Verify prior A2 + auto-select | — |

## Fleet checklist sweep

| Check | Result |
|-------|--------|
| `stretch:'fill'` in view/** (non-demo) | **0** remaining |
| `nts-multi-checkbox` (non-demo) | Only demo catalog |
| `*-detail__actions` page chrome | None; `#actions` used on SET |
| Peach full-width SGR banners on Main CFO | Cleared prior wave; decision cards remain |
| CF-002 weekly parent logic | Coexists |

## Notes

- Prefer `stretch:'content'` + explicit widths fleet-wide for this mandate; H-scroll acceptable over equal-split zoom-out.
- `ui-notification` kept for **errors / validation / date** — not used as Main decision/SGR lecture.
