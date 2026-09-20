---
name: fn-screen-shell
description: >-
  Enforce uks.fe→FN layout/interaction SoT before any FN Vue/.vm.ts edit: shell,
  Area/Title, Dialog, StatusMessage, anti-patterns AP-01…20. Use when touching
  financial-app uk.fn view/**, AppPageLayout/shell, migrate screen layout, or
  user says fn-screen-shell / SoT layout / toolbar Area.
---

# fn-screen-shell — Layout & Interaction gate (FN)

> **Checklist (U0):** [`CHECKLIST-vue-edit.md`](../../fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md)  
> **U1 UI Constitution:** [`09-uk-fn-vue-design-constitution.md`](../../fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md) + [`fn-uk-constitution.md`](../../fn-uk-constitution.md) (path-scoped reference, không auto-attach — xem `LAW.md`)  
> **SoT hành vi (U2, on-demand):** [`00`](../../fn-sceen/vue-ui-components/00-uks-fe-layout-interaction-contract.md) · playbook [`00b`](../../fn-sceen/vue-ui-components/00b-uks-fe-interaction-playbook.md)  
> **Component selection:** [`15`](../../fn-sceen/vue-ui-components/15-component-selection-matrix.md) + `Skill(fn-component-selection)`  
> **Fill-width / IX / layout / chrome:** [`10`](../../fn-sceen/vue-ui-components/10-fill-width-layout.md) · [`12`](../../fn-sceen/vue-ui-components/12-component-interaction-behavior.md) · [`13`](../../fn-sceen/vue-ui-components/13-financial-layout-systems-library.md) · [`14`](../../fn-sceen/vue-ui-components/14-chrome-density-budget.md)  
> **UK Classic viewport (y hệt ảnh Kinjiro):** [`16`](../../fn-sceen/vue-ui-components/16-uk-classic-viewport.md) — thắng khi Wave D chềEgắn tab/switch mà MD vẫn “card SaaS —  
> **Per-screen UK review + upgrade:** [`Skill(uk-viewport-upgrade)`](../uk-viewport-upgrade/SKILL.md) · fleet [`uk-viewport-reviews/`](../../fn-sceen/uk-viewport-reviews/README.md)  
> **Tên component FN:** `01`–`04` thắng khi xung đột *tên tag*.  
> **FRONTIER:** ADR-FE-01…03 trong `ADR-BLOCKED-NODES.md` — không mềE ADR-FE-04/05 DONE.

## Bắt buộc trước khi touch Vue / `.vm.ts` màn FN

1. **Đọc U0** CHECKLIST + **U1** Articles I–III + [`fn-uk-constitution.md`](../../fn-uk-constitution.md).
2. **On-demand:** `00` / `00b` nếu đụng shell, dialog, Area, Status.
3. **Tra** `Skill(vue-ui-components)` cho tên layout/`nts-*`.
4. **Không** implement ADR-FE-01…03 trừ khi user + BA mềE
5. Diff chềEtrong scope ticket — không “cleanup layout — lan.
6. **Không** Gate SPA / build-spa (Lane E).

## Cấm trong phase skill/rule (PROMPT 2) và khi chưa có PROMPT 3+ OK

- Sửa màn nghiệp vụ `uk.fn/**/view/**` **chềEđềE“align SoT — * khi user chưa mềEPROMPT 3/4 migrate.
- Port `swap-list` demo, EmployeeFilter, copy StepProgress CSS (ADR-FE-02/01/03).
- Banner lỗi full-width; ép `width`/`height` nút toolbar (xem hard rules dưới).

## Hard rules hay tái phát trên FN (trích từ SoT — nội dung sống tại đây, không còn tách file `.mdc` riêng)

### R-area-04 / BTN-HEIGHT-001 — Chiều cao nút thống nhất mọi màn (P0)
- Mọi `nts-button` (primary / default / danger) trên **mọi màn** uk.fn:  
  `height: var(--uk-app-action-height, 30px)` — `#actions`, criteria, form actions, dialog footer.
- Hàng nút: `display:flex; align-items:center; gap: var(--uk-app-action-gap, 12px)`.
- Area: `min-width` ~100px; **không** ép width/height toolbar kỳ dềE(vd 200ÁE0).
- **Cấm:** CSS từng `view/**` lệch height/min-height/padding; invent 32/36/40.
- Evidence SoT: `00` § BTN-HEIGHT-001 · R-area-04b · AP-05.

### R-body-09b — Nhãn — control nằm ngang
- Cặp `nts-form-label` + control: dải filter/criteria dùng `.uk-app-field`, form detail dùng `.uk-app-form-row` — **cấm** `flex-direction: column` cho cặp nhãn+control trong CSS màn.
- Escape `.uk-app-field--stack` chềEcho textarea nhiều dòng. Evidence SoT: `00` § R-body-09b · audit `R-body-09b`.

### R-status-01 — Cấm banner full-width
- Lỗi list = StatusMessage / `c-error` / error dialog bảng — **không** banner cảnh báo full-width cắt toolbar‖body.
- Evidence SoT: `00` § R-status-01 · AP-04.

### R-fill-01 / R-fill-02 — Bảng không co / khoảng trắng phải
- Màn grid chính: `align="start"` + `:max-width="2400"` — **cấm** max-width &lt;1800 (trừ form SYS).
- Body **`nts-t-grid`** (+ `createTGridOptions`): host `.uk-app-grid-host` (`width:100%`) + defaults `fillParent`/`stretch:'fill'` — **cấm** `width:'100%'` parse thành 100px.
- Master/catalog: `selectionMode: 'row'` + `selectedRowId` + `@row-click` (R-comp-03). **Cấm** `nts-grid-list`.
- Evidence: `10-fill-width-layout.md` · `03`/`11` R-table-07 · GOLD `cf/101` (MD) · `cfo/001` / `data/005` / `cfo/010` (MAIN).

## Checklist tối thiểu trước commit FE (rút §13)

- [ ] Shell: `screen-layout` / tương đương — không fixed toolbar/header trùng shell
- [ ] Title: không `<h2>/<h3 class="title">` tự viết (AP-01)
- [ ] Actions: proceed/登録 trong `#actions` / function bar — không dưới grid (trừ wizard Prev/Next)
- [ ] R-area-04 + R-status-01 thỏa
- [ ] Field: nhãn — control **ngang** (`.uk-app-field` / `.uk-app-form-row`) — R-body-09b
- [ ] Dialog: title‖content‖footer; confirm/error qua dialog
- [ ] Loading/focus: không overlay tự chế; focus sau lỗi

## Mapping nhanh uks.fe →FN

| SoT (uks.fe) | FN |
|--------------|-----|
| `page-container` + toolbar + content | `screen-layout` + `app-page-layout` (01 + PROMPT 3) |
| `TitleComponent` | pg-name / layout title |
| `AreaComponent` / ButtonItem | `#actions` Teleport function-bar |
| StatusMessage | `#alert` →`c-error` / error dialog |
| Dialog title\|content\|actions | `<app-shell-dialog>` / `shellInfo|Error|Confirm` |
| Wizard QET027 | `layout="wizard"` + `nts-wizard` (ADR-FE-03) |
| formatNumber | `fmtNum/fmtMoney/fmtPct/fmtRatio` + `ensureGridColumnFormats` |

Chi tiết prop/slot: [`01-screen-layouts.md`](../../fn-sceen/vue-ui-components/01-screen-layouts.md) § AppPageLayout mapping.

## Orchestration

- `Skill(screen-agent)` / `Skill(screen-coder)`: nếu task đụng `uk.fn/**/view/**/*.{vue,ts}` →**đọc skill này + contract 00 trước** `Skill(vue-ui-components)`.
- PROMPT 3 (shell runtime `AppPageLayout`) — chềEsau user xác nhận PROMPT 2.

## TERMINATION PROMPT 2

- [x] Skill `fn-screen-shell`
- [x] Rule `.mdc` globs view FN + R-area-04 / R-status-01
- [x] Link README + screen-agent
- [x] User xác nhận PROMPT 2

## TERMINATION PROMPT 3 (shell runtime)

- [x] `AppPageLayout` additive: `layout`, `tabs`, `v-model:tab`, `#alert`, `#actions`
- [x] `fmt.ts` + `AppShellDialog` + `shell-dialog.ts`
- [x] Demo catalog `demo/001/c` · mapping § `01-screen-layouts.md`
- [x] Unit: `app-page-layout-shell.test.ts` **6/6 PASS**
- [x] User xác nhận PROMPT 3

## TERMINATION PROMPT 4 —  (pipeline sealed 2026-08-01)

- [x] P4 mẫu `cfo/001` · `cf/004`
- [x] P5 audit `_tools/audit_screen_shell.py` · Lot A/B/C migrate · **P0=0**
- [x] P6 playbook I-01…I-10 · ADR-FE-05 DONE
- [x] P7 recursive — P0=0 · distill ADR-FE-06 (dashboard intentional)
- [x] P8 external refs `08-external-refs-gap-map.md`
- [x] Card [PIPELINE-uks-fe-shell.md](../../fn-sceen/vue-ui-components/PIPELINE-uks-fe-shell.md)
