---
name: fn-component-interaction
description: >-
  Enforce unified user-interaction behavior for FN components (keyboard, focus,
  selection, loading/disabled states) per APG + React Aria + Primer mapped to
  uk.vue. Use when editing uk.fn view/**, vue-ui controls, đại tu màn, tabs/grid
  selection, or user says fn-component-interaction / R-ix / interaction behavior.
---

# fn-component-interaction — Hành vi thao tác component (FN)

> **SoT:** [`fn-sceen/vue-ui-components/12-component-interaction-behavior.md`](../../fn-sceen/vue-ui-components/12-component-interaction-behavior.md)  
> **Chuẩn ngoài:** WAI-ARIA APG · React Aria (tham chiếu) · Primer states — **không** port runtime vào màn.  
> **Shell / dialog:** `Skill(fn-screen-shell)` + `00` + playbook `01`.  
> **Chọn tag:** `Skill(fn-component-selection)` + `09`.  
> **Rule gate:** `.cursor/rules/fn-component-interaction.mdc`.

## Bắt buộc trước khi touch view / control

1. Đọc **12** — R-ix-01…07 + §2 map APG→uk.vue + §3 checklist đại tu.
2. Nếu đụng dialog/loading/focus màn → playbook I-nn.
3. Nếu đụng bảng → 09 + G2-GRID (TGrid vs GridList).
4. Gap APG ở `NtsTabPanel` / `NtsGridList` / … → ghi §5 hoặc ADR — **cấm** `@keydown` tự chế trong `view/`.
5. Được **chỉnh SoT 12** khi cần: CHANGELOG cuối file 12 + cập nhật §5; không “đại tu ngầm” lệch rule.

## Hard rules

| ID | Rule |
|----|------|
| R-ix-01 | Composite = 1 Tab stop; mũi tên bên trong; cấm `tabindex>0` |
| R-ix-02 | `:focus-visible` — không chỉ `:focus` |
| R-ix-03 | Button Enter+Space; Link Enter; click = handler chính |
| R-ix-04 | States: rest/hover/focus-visible/active/disabled/**loading**/inactive — loading ≠ disabled |
| R-ix-05 | Master list selection **replace**; tách selection vs action |
| R-ix-06 | Focus: dialog trap/restore; đổi tab không nhảy chrome |
| R-ix-07 | Mọi click-action phải keyboard được (trừ ADR gesture) |

## Checklist đại tu màn (copy vào PR)

- [ ] Navigate = `nts-link-button`; proceed = `#actions` `nts-button`
- [ ] Tabs = `nts-tab-panel`; master = `nts-grid-list` replace; chi tiết = `nts-t-grid` khi ≥5 cột
- [ ] Confirm/explain = dialog SoT
- [ ] Không click-only div; không keydown homemade trong view
- [ ] `uk-app-page--fill` khi tab/grid chính cần khung ổn định
- [ ] Gap control → §5 / ADR, không vá màn

## Mapping nhanh

| Thao tác user | Component |
|---------------|-----------|
| Đổi tab | `nts-tab-panel` |
| Chọn dòng master | `nts-grid-list` + v-model |
| Sửa/xem bảng lớn | `nts-t-grid` + `.uk-app-grid-host` |
| Lưu / Publish | `nts-button` `#actions` |
| Sang màn khác | `nts-link-button` `__nav` |
| Xác nhận | `app-shell-dialog` / `shellConfirm` |
