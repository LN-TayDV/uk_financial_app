# 08 — Interaction

## IX-001 (P0)
Primary actions in `#actions` / dialog footer (U1) — not orphan mid-grid  
Predictable primary; secondary must not equal-compete (SPACE-014)  

## IX-002 (P0)
Confirm / explain / error via dialog SoT — no `alert`/`confirm`  

## IX-003 (P1)
Drill: decision → summary → why → evidence → raw (progressive)  

## IX-004 (P0)
Modal = short confirm/edit/select — **not** full analysis / large table / multi-step sim  

## IX-005 (P1)
Loading via `useAjax().loading` — no full-screen custom overlay  

## IX-006 (P1)
**MUST NOT** 10–15 equal-weight buttons in one row — group / overflow (SPACE-014)  

## IX-007 (P1)
Filters before results; context zone coherent (SPACE-013/014)  

## BTN-HEIGHT-001 (P0) — fleet button height

**WHEN** any `nts-button` / standard action `button` (primary · default · danger) in `#actions`, criteria, form actions, or dialog footer on **any** uk.fn screen  
**THEN** `height: var(--uk-app-action-height, 30px)`; row `display:flex; align-items:center; gap: var(--uk-app-action-gap, 12px)`  
**MUST** fix only at SoT (`%btn-default` · `buttons-shim` · `uk-app-actions-row` · emit tokens) — **MUST NOT** per-view height/min-height/padding  
**MUST NOT** invent 32 / 36 / 40 (“Carbon normalize”)  
**EXCEPTION** `.small` / `.large` / `.link` tile / `.schedule` / `fit-to-editor` per `_button.scss`; ADR-only specials  
**SoT:** `00` § BTN-HEIGHT-001 · R-area-04b · `--uk-app-action-height`  
**VALIDATE:** same height across `#actions` and body criteria on one screen; spot-check HOME / CFO / GOV; no view CSS button height overrides  

## CRITERIA-GAP-001 (P0) — criteria row gap + baseline

**WHEN** criteria / filter row (`.cf-group-control` · `__fields` · inquiry criteria-bar) with label-top fields — **mọi** `.uk-app-field` / control (combo · date-range · button), không chỉ combo↔combo  
**THEN** `align-items: flex-end`; `gap: var(--uk-app-action-gap, 12px)` trên cha (một giá trị — không 8/16/20 lẫn); field `margin: 0`; control `max-width: 100%` + `box-sizing: border-box` (không tràn khe); mỗi field = label|spacer + control; control height = BTN-HEIGHT-001  
**MUST** spacer label khi nút criteria không có text label (cùng cao label thật)  
**MUST NOT** chỉ margin giữa `nts-combo-box`; date-range `margin-left` âm; `align-items: center` trên hàng label-top; per-view button height 32/36/40  
**SoT:** `12-spatial` § SPACE-015 / CRITERIA-GAP-001 · `buttons-shim`  
**View:** giữ row guard trên màn (flex row + gap 12 + flex-end) đến khi SoT vào common.bundle — **MUST NOT** cắt CSS hàng “vì đã có SoT”  
**VALIDATE:** mép phải box field A → mép trái box field B ≈ 12px (DevTools, kể cả Đơn vị → Khoảng TG); đáy combo/date/button thẳng một đường; spot CF-001 · CF-002 · HOME  

