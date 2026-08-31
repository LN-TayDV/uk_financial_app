# UK chrome inventory (W0)

Scan-only. Không sửa SoT UK. Không invent Vue chrome.

SoT (đọc): `UniversalK/.../lib/nittsu/ui/style/sass/components/*.scss` + `frame/` + `base`.

Target: `vue-ui/src/vue/controls/**` · `style/legacy-ref/` · `style/shims/` · `style/theme/`.

## Luật (nhắc)

- Class HTML giữ UK (`.nts-editor`, `.nts-input`, `.ntsControl`, `.symbol-right`, `button.proceed`, …).
- Visual = UK. Shim **chỉ** glue: host/slot/`display:contents`.
- Cấm shim/theme/màn đè `height/padding/color/border` của `.nts-input` `.ntsControl` `button.proceed` `.nts-help-button` `.tabs-panel` `.ui-igcombo`.
- CSS màn: width cell OK; không restyle chrome control.
- `NtsSlider`: không có KO — ngoại lệ, density UK (`height: 30`, `gap: 15`).

## Overlay hiện tại

```
UK sass (SoT)
  → legacy-ref  (copy; 44/47 file CONTENT-DIFF vs UK)
  → theme/hr-theme + _hr-mixins  (đè chrome editor/button)
  → shims/*  (glue + chrome invented)
  → view/**/*.css  (width + một số đè chrome)
```

`legacy-ref` vs UK `components/`: **IDENT 2** (`_checkbox.scss`, `_datetime.scss`) · **WS-ONLY 1** (`_assy.scss`) · **CONTENT-DIFF 44** · **NO-LR 0**.

W1 sync: copy SoT → `legacy-ref`, ghi chú diff còn lại (Vue host-only).

## W1 priority — NtsX ↔ UK sass ↔ shim đang đè

| Nts | Class UK | UK sass | vs legacy-ref | Shim | Đè chrome (W2 cắt) |
|-----|----------|---------|---------------|------|-------------------|
| `NtsNumberEditor` `NtsTextEditor` `NtsMultilineEditor` | `.nts-editor-wrapped.ntsControl` + `input.nts-editor.nts-input` + `.symbol-right` | `_editor.scss` | CONTENT (uk 1765 / lr 2350) | `forms-shim.scss` | **`.symbol-right .nts-input { padding-right: 4.5em }`** — UK = **20px**. `width:100%` trên input (glue có điều kiện: chỉ khi wrapper ≠ input width). `top:50%` symbol vs UK `top:6px; right:5px`. |
| `NtsButton` | `button` / `.proceed` (không phải `.proceed-button`) | `_button.scss` `%btn-default` height **30**, pad **0 7px**, radius **5px**, xám `#CFCFCF` | CONTENT (7667 / 8303) | `buttons-shim.scss` | `height/min-height: 30px !important` trên fleet button; radius HR; `uk-app-action-button-height`. |
| `NtsLinkButton` | `.link-button` / `nts-link` | `_linkbutton.scss` | CONTENT | `buttons-shim.scss` | radius / màu HR. |
| `NtsHelpButton` | `.ntsHelpButton` `.nts-help-button-image` | `_helpbutton.scss` popup pad 18×12, radius **5px**, shadow | CONTENT nhỏ (307 / 363) | `helpbutton-shim.scss` | **invent**: `.img-icon.icon-help` vòng 22px, `border-radius:50%`, `#cfcfcf !important`; popup `border-radius: var(--uk-app-radius-lg)`. Glue `nts-help-button { display:inline-block }` = giữ. |
| `NtsComboBox` | `.ui-igcombo-wrapper.ntsControl` `.ui-igcombo` | `_combobox.scss` | CONTENT (2197 / 2772) | `combobox-shim.scss` | dropdown `border-radius: hr.$hr-radius-sm`; restyle list/field. Glue host Vue-dropdown (không Ignite) = giữ cấu trúc, cắt radius/màu. |
| `NtsTabPanel` | `.tabs-panel` `.nts-tab-panel` | `_tabpanel.scss` | CONTENT (2514 / 4529) | `tabpanel-shim.scss` | `border-radius: hr.$hr-radius-sm` trên tab. |
| `NtsFormLabel` | `.nts-form-label` / `label.form-label` | `_form-label.scss` | CONTENT (1399 / 2160) | `forms-shim.scss` (`.uk-app-form-row` grid) | Glue hàng label+cell OK. Cấm restyle font/color label nếu khác UK. |
| Dialog `NtsDialog` / `app-shell-dialog` | `.nts-dialog` | `_dialog.scss` | CONTENT (4018 / 5639) | `dialog-shim.scss` | `border-radius: hr.$hr-radius-button` trên nút trong dialog. |
| `NtsCheckbox` | `.checkbox-wrapper.nts-input` | `_checkbox.scss` | **IDENT** | `forms-shim` gap/flex wrap | Glue `display:inline-flex` OK. |
| `NtsRadioBox` | `.radio-wrapper` | `_radiobox.scss` | CONTENT | `forms-shim` | Cùng nhóm checkbox glue. |
| TGrid header | `.ui-iggrid` / tgrid | `_tgrid.scss` | CONTENT | `tgrid.scss` + theme | W1/W2 header chrome = UK; không radius mới. |
| `NtsSlider` | **không có KO** | — | — | **scoped trong `.vue`** | `gap: 6px` (cần **15**), track height 4, thumb 16, pill radius. W2: height hàng 30, gap 15, không pill invented. |

UK nút primary = class **`.proceed`** (`_button.scss` L186), không `.proceed-button`. Vue `NtsButton` đã emit `'proceed'`. Màn `cfo003` đè `.proceed-button` — W3.

## Theme đè chrome (cùng hàng W2)

`theme/hr-theme.scss` áp `@include hr.hr-editor-field` lên `.nts-input` / `.ntsControl input` — mixin set **border, radius, font, focus**. Đây là đè SoT `_editor.scss` (`border 1px #cfd4da`, radius **3px**, pad **6px 10px**, focus box-shadow).

W2: bỏ hoặc thu hẹp mixin này trên selector UK; để `_editor.scss` (sau sync) thắng.

## Shim — phân loại

| File | Glue (giữ) | Chrome đè (cắt W2) |
|------|------------|-------------------|
| `forms-shim` | `display:contents` host; `.uk-app-form-row` / `.uk-app-value-cell`; symbol `::after` + `data-content` (UK gắn `.ntsControl.symbol`) | `padding-right: 4.5em`; year-picker min-width 88/168 |
| `buttons-shim` | host `nts-button`; size variants `.large/.small` đã có UK | `height !important`; HR radius/màu trên default button |
| `helpbutton-shim` | `nts-help-button { display:inline-block }`; popup `position:absolute` | vòng `?` 22px; radius-lg popup |
| `combobox-shim` | Vue dropdown portal (không Ignite runtime) | radius/list chrome |
| `tabpanel-shim` | vertical tab host / `display` | radius tab |
| `dialog-shim` | overlay/slot | radius nút |
| `frame-shim` `shell-shim` | page chrome app — ngoài phạm vi control UK | không đụng control nts-* |
| còn lại | host/slot | radius HR rải rác (listbox, panel, widget, accordion, pdf…) — W2 chỉ cắt chỗ đè class UK trên bảng trên |

**Không thấy** `padding-right: 5.5em` hay `min-width: 16rem` trên editor trong shim (đã thành 4.5em). Vẫn cấm; W2 đưa symbol về **20px** như UK.

## CSS màn (W3) — đè nts-* 

Width trên `.nts-editor-wrapped` = **OK** (cell). Đè input/combo/button = **cắt**.

| Màn | Vấn đề |
|-----|--------|
| `cfo/003` | `.proceed-button` màu xám; `textarea.nts-input` size/chrome |
| `cf/001` `cf/002` | `.nts-input` width **và** màu credit/debit; `.ui-igcombo*` height/field |
| `cf/003` `cf/004` | `.ui-igcombo` + `.nts-editor-wrapped` |
| `cfo/101` | `.nts-help-button-image` |
| `cfo/002` | `.nts-input` trong weights (width — giữ nếu chỉ width) |
| `data/006` `data/002` | combo + editor-wrapped |
| `demo/001` `func/001` calculator | restyle `.nts-input` / `.ntsControl` hàng loạt |
| nhiều CFO/APAR/DATA | **chỉ** `.nts-editor-wrapped { width:… }` → giữ |

## HTML class — khớp UK

`NtsNumberEditor` wrapper: `nts-editor-wrapped ntsControl symbol symbol-right` + `data-content` + input `nts-editor nts-input`. **Đúng UK.** W2 chỉ CSS symbol padding, không đổi markup.

## Verify (sau W2/W3, hard-refresh `common.bundle`)

1. `NtsNumberEditor` `symbol-char` nằm **trong** ô, `::after` right **5px**, pad input **20px** (UK), không 4.5em.
2. Help: popup `_helpbutton` (pad 18×12, radius 5px), không vỡ; nút `?` không invent vòng khác UK icon.
3. `button.proceed` / default = UK height 30, radius 5, màu proceed SoT.
4. Tab `.tabs-panel` = UK `_tabpanel.scss`.
5. Combo field = UK `_combobox` / ignite commons, không HR radius.
6. Catalog `demo/001` so từng control với màn KO UK (W4).

## Next

- **W1** Sync `legacy-ref` từ UK sass (editor, button, help, combo, tab, form-label, dialog) — ghi chú diff Vue-host.
- **W2** Cắt shim/theme chrome trên selector cấm; giữ glue.
- **W3** Màn: xóa restyle nts-input/button/combo; rebuild bundle; không `npm run dev` trong wave này (rebuild `vite:ui`/`common.bundle` khi user xin).
- **W4** Catalog demo/001.

Không đụng BE công thức / Excel Pro / CBM.
