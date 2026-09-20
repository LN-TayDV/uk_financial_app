# 00 — uks.fe Layout & Interaction Contract (SoT FE Payroll)

> **PHASE:** RESEARCH_ONLY — rút quy luật từ `uks.fe`. Không refactor màn FN trong file này.  
> **ACTIVE_CORPUS:** `uks.fe` (`uk.pr/uks.fe`)  
> **Áp dụng:** mọi màn mới / migrate `financial-app` phải tuân SoT này; không tự chế layout/interaction.
> **Pixel/density companion:** [11-spatial-density-contract.md](./11-spatial-density-contract.md) thắng về spacing token, type role, density và composition khi file 00 không quy định trực tiếp.

---

## 0. Meta

| Field | Value |
|-------|-------|
| Nguồn SoT | `uks.fe` (Nuxt + Vuetify + `components/common` + `templates/Q*`) |
| Ngày quét | 2026-08-01 · **PROMPT 1b seal** (wizard / chrome / format / FRONTIER=ADR-only) |
| Shell | `layouts/default.vue`, `layouts/default.scss`, `layouts/baseHeader/*`, `assets/{main,settings,colors,font}.scss` |
| Common đã phủ | area, button, title, form-label, dialog, status-message, loading, table, table-virtual, table-dynamic, table-checkbox, table-drag-drop, table-multip-header, tab, accordion, swap-list, select, text-field, radio, date-range-picker, vue3-date-picker, employee-filter, employee-range, menus/menu, profile, select-output-item |
| Util format | `utils/numbers.ts` (`formatNumber`), `utils/helper.ts` (`formatDateTime`, `focusFieldByKey`) |
| Store/JS | `store/modules/settings/*`, `store/modules/dialogSetup/*`, `default.vue` keyboard lock |
| Archetype đã đọc (≥14) | QMF003, QET015 (+contentDialog), QET002, QET003, QMD019, QMD015, QMD022, QMD029, QSM003, QMO029, QMO005, QPA001, QPA002, **QET027 wizard**, SelectOutputItem dual-list (QET001/QPR016/…) |
| Grep corpus (`uks.fe/src`, *.vue) | `page-container` 112 · `toolbar-area` 144 · `AreaComponent` 175 · `TitleComponent` 100 · `StatusMessage` 151 · `EmployeeFilter` 57 · `TableVirtual` 10 · `TabComponent` 6 · `card-right` 8 · `SwapList` in templates **0** · `<h3 class="title">` 2 |
| Note pages vs templates | `pages/{family}/{nn}` = thin store wrapper; layout SoT nằm `templates/{screenId}/` |

### Evidence index (file cốt lõi)

- Shell viewport: `uks.fe/src/assets/main.scss:248-266`, `layouts/baseHeader/header.scss:1-18`, `layouts/default.vue`
- Area: `components/common/area/{index.vue,area.scss,area.i.ts}`
- Button: `components/common/button/{index.vue,button.scss}`
- Title: `components/common/title/{index.vue,title.scss}`
- Dialog: `components/common/dialog/{index.vue,dialog.scss}`
- StatusMessage: `components/common/status-message/{index.vue,status-message.scss}`
- Tokens: `assets/settings.scss`, `assets/colors.scss`, `assets/font.scss`
- Format: `utils/numbers.ts` (`formatNumber`), `utils/helper.ts` (`formatDateTime`, `focusFieldByKey`)
- Wizard: `templates/qet027/{index.vue,StepProgress.vue,qet027.scss}`
- Chrome: `layouts/baseHeader/index.vue`

### RULE_CLUSTERS (index nhanh)

| Cluster | Rule IDs chính | Nội dung |
|---------|----------------|----------|
| **Shell** | R-shell-01…04, R-chrome-01, R-drawer-01 | page-container, viewport px, overlay layout, BaseHeader, employee drawer |
| **Actions** | R-area-01…07, R-title-01…02 | TitleComponent, Area/ButtonItem, types proceed/default/danger/link |
| **Dialog** | R-dlg-01…08 | title\|content\|actions, stack, Esc/Tab, minWidth |
| **Form** | R-form-01…04, R-fmt-01…03 | FormLabel, focus/error, formatNumber/date |
| **Table** | R-table-01…07, R-table-detail · **R-grid-viewport-01…03** ([11](./11-spatial-density-contract.md)) | header/count/virtual; fill-parent rows 10–15; stretch profile; host + scrollbar chrome; format ở VM |
| **Body** | R-body-01…10, R-wizard-01, R-tab-01, R-acc-01 | layout families + wizard QET027 |
| **Spatial/density** | R-space/R-density/R-type/R-compose | File 11 — lưới 4px, desktop compact, hierarchy, semantic visual token |
| **JS-Focus** | R-js-01…06, R-status-01…04 | callbacks, store notify, loading keyboard, setFocus |

---

## 1. Screen Shell Contract (viewport)

### R-shell-01 — Cấu trúc bắt buộc `page-container`
- **Bắt buộc**
- **Mô tả:** Mọi màn nghiệp vụ bọc trong `.page-container` với đúng 2 vùng: `.toolbar-area` (fixed) + `.content-area` (scroll body).
- **Evidence:** `main.scss:248-266`; archetype `templates/qmd019/index.vue:1-28`, `qet002/index.vue:1-47`
- **Áp dụng khi:** Mọi màn chính (không phải modal-only `registerOnly`)
- **Cấm đi kèm:** Tự `position:fixed` thêm header/toolbar; scroll `html` dọc
- **Checklist verify:** Grep `page-container` + `toolbar-area` + `content-area` trong template màn

### R-shell-02 — Kích thước viewport (px / calc từ code)
- **Bắt buộc**
- **Mô tả:**
  - App header (`BaseHeader`): `position:fixed; top:0; max-height:62px` (tab menu: `64px`); wrapper `margin-top: 64.2px` — `header.scss:2-18`
  - Toolbar màn: `position:fixed; top:64px; height:80px; left:0; right:0; z-index:999; background:white` — `main.scss:249-257`
  - Content: `padding:10px; margin-top:80px; height:calc(100vh - 64px - 80px); overflow-x:hidden; overflow-y:auto` — `main.scss:259-265`
  - `html`: `overflow-x:auto; overflow-y:hidden` — `main.scss:14-17` (**chỉ content-area cuộn dọc**)
  - Token phụ: `$size.heightFixedHeader: 142px` (= 62+80) — `settings.scss:66-68`
- **Evidence:** như trên
- **Áp dụng khi:** Shell chuẩn
- **Cấm đi kèm:** `overflow-y` trên `html`/`body` song song với `.content-area` → double scroll
- **Checklist verify:** DevTools: content height = `100vh - 144px`; chỉ `.content-area` scroll

### R-shell-03 — Global overlays thuộc layout, không thuộc màn
- **Bắt buộc**
- **Mô tả:** `LoadingComponent`, `DialogComponent` notify, stacked `notifyDialogs`, dialog feature header — mount trong `layouts/default.vue`, không nhân bản trong từng màn.
- **Evidence:** `layouts/default.vue:30-74`, `290-305` (loading → disable keyboard)
- **Áp dụng khi:** Loading / permission deny / global confirm
- **Cấm đi kèm:** Tự dựng overlay loading trong body màn
- **Checklist verify:** Màn không import `LoadingComponent` cho full-screen lock

### R-shell-04 — Permission deny
- **Bắt buộc**
- **Mô tả:** `hasPermission === false` → notify dialog `typeTitle:"error"` + callback `router.push("/")`.
- **Evidence:** `layouts/default.vue:266-288`
- **Checklist verify:** Store `settings.hasPermission`

---

## 2. Title rules

### R-title-01 — `TitleComponent` là SoT tiêu đề màn
- **Bắt buộc**
- **Mô tả:** Toolbar dùng `TitleComponent` với `displayName: { programId, screenId }` (lấy tên từ store) hoặc prop `title`. Render `<h4>` trong `.title`.
- **Evidence:** `title/index.vue:1-54`, `title.scss:1-12` — `min-height:31px; padding:0 2px 0 10px; line-height:30px; font-size:16px; h4: 14px / weight 500 / Noto Sans JP Medium`
- **Áp dụng khi:** Mọi màn chính
- **Cấm đi kèm:** `<h1>/<h2>/<h3 class="title">` tự viết trong toolbar (xem AP-01)
- **Checklist verify:** Không có `<h3 class="title">` trong template màn

### R-title-02 — Không double title trong body
- **Cấm**
- **Mô tả:** Không lặp tiêu đề chương trình trong `.content-area` bằng heading lớn.
- **Evidence:** Pattern chuẩn QMD019/QET015 chỉ có Title trong toolbar
- **Checklist verify:** Content không có `h1`/`h2` trùng program name

---

## 3. Function Bar / Actions (`AreaComponent`)

### R-area-01 — Chỉ đặt nút màn chính trong `.toolbar-area` → `AreaComponent`
- **Bắt buộc**
- **Mô tả:** Hành động chính (実行/登録/削除/出力/オプション…) đăng ký qua `listDataArea: ButtonItem[]`, không rải `ButtonComponent` dưới bảng / giữa form.
- **Evidence:** `area/index.vue:1-22`; `qmd019/index.vue:11`; `qet002/index.vue:10-24`
- **Áp dụng khi:** Mọi màn có action
- **Cấm đi kèm:** Nút `proceed` / 実行-of-screen trong `.content-area` / dưới grid
- **Ngoại lệ có chủ đích (R-wizard-01):** Prev/Next **bước wizard** được phép trong `.button-container` body (QET027) — không thay Area cho hành động nghiệp vụ toàn màn
- **Checklist verify:** Grep `type: 'proceed'` chỉ trong `list-data-area` / `listDataArea` (trừ wizard step buttons không dùng type Area)

### R-area-02 — `ButtonItem` data-driven
- **Bắt buộc**
- **Mô tả:** Mỗi nút: `title`, `type`, `isDisabled`, `callbackFunction?`, `mouseDownFunction?`, `handleKeydown?`, `tabIndex?`, `loading?`, `class?`, `prependIcon?`.
- **Evidence:** `area/area.i.ts:1-13`
- **Checklist verify:** Không hardcode `<ButtonComponent>` song song Area cho cùng action

### R-area-03 — Type nút: proceed | default | danger | link
- **Bắt buộc**
- **Mô tả:**
  | type | Khi dùng | Màu (button.scss) |
  |------|----------|-------------------|
  | `proceed` | Hành động chính (実行/登録/出力 PDF…) | primary bg, white text; focus `outLineButton` |
  | `default` | Phụ (オプション/履歴/照会/新規…) | secondary `#cfcfcf`, text `#545454` |
  | `danger` | Xóa / phá hủy | danger `#db4f51`; focus `borderErrorFocus` |
  | `link` | Điều hướng / secondary text | transparent, `primaryDark`; hover `#f3f3f3` |
- **Evidence:** `button.scss:22-95`; archetype QMO029: new=default, register=proceed, delete=danger — `qmo029/index.vue:10-61`
- **Cấm đi kèm:** Dùng `proceed` cho tab / navigate; dùng `danger` cho cancel thường
- **Checklist verify:** Visual: đúng 1 proceed nổi bật / màn (trừ multi-export đặc thù)

### R-area-04 — CSS Area (không ép size nút cứng)
- **Bắt buộc**
- **Mô tả:** `.list-area`: `padding:5px 0 0; min-height:42px; flex-wrap:wrap`. Button trong area: `min-width:100px; font-size:13px`. Margin trái nút `12px`. `hr.hr-area`: `border-top:1px solid #b1b1b1` khi `isBottomLine` (default `true`).
- **Evidence:** `area.scss:1-34`
- ButtonComponent defaults: `height:30px`, `padding:0 7px`, `fontSize:14px`, `radius:5px`, `width:auto` — `button/index.vue:70-88`
- **Cấm đi kèm:** Ép `width`/`height` nút toolbar lớn bất thường (ngoài dialog footer chuẩn)
- **Checklist verify:** Nút toolbar wrap khi hẹp; không fixed 200×60

#### R-area-04b — Hàng nút là flex row (FN)
- **Bắt buộc**
- **Mô tả:** Hàng nút thanh chức năng là **flex**, `gap: var(--uk-app-action-gap, 12px)`, `align-items:center`; mỗi `<button>` `height: var(--uk-app-action-height, 30px)` (đúng `%btn-default`). Không dùng `margin-left` thủ công để tạo khoảng cách.
- **Vì sao:** `#actions` của `AppPageLayout`/`AppFormLayout` **Teleport** vào `#functions-area > .button-group` — phần tử KO gốc là **block**. Nếu không bật flex tại đích Teleport thì `margin-left:auto` của nhóm `__nav` vô hiệu và nhóm điều hướng rớt xuống dòng dưới.
- **Evidence FN:** `uk-app-components.scss` — `html.uk-vue-app div#master-wrapper div#master-content #functions-area > .button-group` `@include prim.uk-app-actions-row`; mixin `_uk-app-primitives.scss::uk-app-actions-row`; token `--uk-app-action-gap` / `--uk-app-action-height` trong `_uk-app-emit-preset.scss`
- **Cấm đi kèm:** Bật flex cho `.button-group` **toàn cục** (footer dialog `functions-area-bottom` và màn KO uk.com/uk.at dùng chung class) — chỉ scope `html.uk-vue-app … #functions-area`
- **Checklist verify:** DevTools `#functions-area > .button-group` có `display:flex; gap:12px`; nhóm `__nav` nằm cùng dòng, sát mép phải

### BTN-HEIGHT-001 — Chiều cao nút thống nhất mọi màn (P0)
- **Bắt buộc · fleet**
- **WHEN** bất kỳ `nts-button` / `button` (variant primary / default / danger) trong `#actions`, criteria / filter row, form actions, dialog footer trên **uk.fn**
- **THEN**
  - `height` / `min-height` = `var(--uk-app-action-height, 30px)` — **mọi màn · mọi variant** chuẩn
  - Hàng nút (`.button-group` / `.fn-actions` / **`.fn-actions__main`** / `.fn-actions__support`): `display: flex`; `align-items: center`; `gap: var(--uk-app-action-gap, 12px)` — **CẤM** `gap: 0` / nút dính
  - Spacing chỉ qua **gap** — không dựa `margin-left` legacy (dễ bị `%btn-default { margin: 0 }` triệt → hai nút xám dính)
  - Sửa tại **SoT only**: `%btn-default` · `buttons-shim` · `uk-app-actions-row` / tokens — **không** CSS từng `view/**`
- **BECAUSE** UK desk density · R-area-04 / R-area-04b · 16-uk-classic (~30px)
- **EXCEPTION** Dialog footer / control đặc thù chỉ khi ADR ghi rõ; button chuẩn vẫn cùng token. Size SoT `.small` / `.large` / `.x-large` / `.link` tile / `.schedule` / `fit-to-editor` giữ theo `_button.scss` (không invent Carbon 32/36/40).
- **FORBIDDEN** `height` / `min-height` / `padding` lệch per-screen; invent 32/36/40 “normalize”; style riêng nút criteria vs `#actions`; **`flex-wrap: wrap` + `width:100%` trên `.fn-actions` đẩy `nts-link-button` xuống hàng 2**
- **Evidence:** `--uk-app-action-height` (`_uk-app-emit-preset.scss`) · `%btn-default` · `html.uk-vue-app button…` (`buttons-shim.scss`) · `#functions-area > .button-group` (`uk-app-components.scss`)
- **VALIDATE:** CF-01 một hàng: Làm mới | +Thêm | Xuất Excel | Xem dự báo | Cấu hình nguồn — gap ~12, cùng ~30px; spot-check HOME / CFO / GOV

### R-area-05 — Slot `message-status`
- **Khuyến nghị**
- **Mô tả:** `AreaComponent` có slot `message-status` dưới hr — dùng cho StatusMessage gần function bar khi cần.
- **Evidence:** `area/index.vue:21`
- **Checklist verify:** StatusMessage thường absolute gần toolbar (QMD019 `top:88px`) hoặc trong toolbar (QET002)

### R-area-06 — Enter-as-click
- **Khuyến nghị**
- **Mô tả:** Prop `useEnterAsClick`: Enter → `mouseDownFunction` rồi `callbackFunction`.
- **Evidence:** `area/index.vue:47-81`
- **Checklist verify:** Keyboard Enter trên nút focused chạy cùng handler click

### R-area-07 — Mapping FN
- **Bắt buộc (migrate)**
- **Mô tả:** uks.fe `AreaComponent` ↔ FN `ui-function-bar` / Teleport `#actions` trong `ScreenLayout` + `app-*-layout`.
- **Evidence FN:** `screen-runtime/.../ScreenLayout.vue` (`ui-function-bar`); docs `01-screen-layouts.md`, `04-dialog-feedback-layout.md`

### R-area-08 — Trật tự 3 nhóm trong `#actions`
- **Bắt buộc**
- **Mô tả:** Thanh chức năng đọc từ trái sang phải theo đúng 3 nhóm, không trộn:

| # | Nhóm | Control | Số lượng | Vị trí |
|---|------|---------|----------|--------|
| 1 | Hành động chính | `nts-button variant="primary"` | **đúng 1** (0 nếu màn chỉ tra cứu) | đầu thanh |
| 2 | Hành động phụ | `nts-button` (default), `variant="danger"` cho xoá — xếp cuối nhóm | 0…n, wrap | giữa |
| 3 | Điều hướng sang màn khác | `nts-link-button` bọc trong `<div class="uk-app-page-actions__nav">` | 0…n | cuối thanh (`margin-left:auto` — cần R-area-04b) |

- **Evidence FN:** `uk-app-components.scss` `.uk-app-page-actions` / `.uk-app-page-actions__nav`
- **Cấm:** ≥2 `primary` cùng thanh · nút điều hướng dùng `nts-button` xám lẫn vào nhóm 2 · badge trạng thái đặt trong `#actions` (→ `#alert`)
- **Checklist verify:** Đếm `variant="primary"` trong 1 `#actions` ≤ 1; mọi `go*/open*` điều hướng nằm trong `__nav`

### R-area-09 — Nhãn nút
- **Bắt buộc**
- **Mô tả:** Nhãn ≤ 4 từ, động từ trước (`Publish nháp`, `Xem trước`, `Xuất lỗi dòng`). **Không** nhét mã màn vào nhãn (`Mở Ma trận dữ liệu (DATA-01)` → link `Ma trận dữ liệu`).
- **Cấm:** Toggle bật/tắt làm `variant="primary"` — toggle thuộc vùng filter (`nts-checkbox` / `nts-switch`), không phải nút chính.
- **Checklist verify:** Không nhãn nào chứa `(` + mã màn; không nút nào `:variant="cond ? 'primary' : 'default'"`

---

## 4. Body layout families

Chọn **đúng 1** family cho body trong `.content-area`.

### R-body-01 — Master–Detail list ‖ form (`card` ‖ `card-right`)
- **Bắt buộc khi:** Chọn dòng trái → sửa/xem phải (export options, master list)
- **ASCII:**
```
.content-area
 └─ .content-group / .container (flex, gap:10px, margin-left:40px)
     ├─ .card.show-count (table / drag-drop)   ~520×444
     └─ .card-right (form grid)               ~490–600×444
```
- **CSS token card:** `border:2px solid #b1b1b1; border-radius:7px; padding:10px`
- **Evidence:** `qet002/qet002.scss:3-35`, `qsm003/qsm003.scss:8-40`; templates `qet002`, `qsm003`
- **Anti-pattern:** Nút proceed trong `card-right` thay vì Area
- **FN — phân tầng cột (bắt buộc):**
  - **List (trái):** chỉ cột nhận diện / tóm tắt (≤ 3 cột cơ bản: tên · loại · 1 KPI). Cấm nhét toàn bộ field form vào list.
  - **Detail (phải):** toàn bộ field; mỗi field = hàng ngang `.uk-app-form-row` (label ‖ control) theo R-body-09 — **cấm** `flex-direction:column` label-trên / input-dưới trong pane detail.

### R-body-02 — Master–Detail cols (QMD019)
- **Khi:** List search trái + form detail phải (Vuetify cols)
- **ASCII:**
```
.content-area > v-row
  ├─ .col-list (FormList)
  └─ .col-detail (FormDetail)
```
- **Evidence:** `qmd019/index.vue:28-76`
- **FN map:** `app-master-detail-layout`

### R-body-03 — Process left-tree ‖ right-content
- **Khi:** Process/export chọn category cây trái, form phải
- **ASCII:**
```
.content-area
  ├─ .content__left (menuTree)
  └─ .content__right (ContentItem)
```
- **Evidence:** `qmf003/index.vue:28-57`
- **FN map:** `app-workspace-layout` / inquiry+form hybrid

### R-body-04 — Single form
- **Khi:** Ít field, 1 proceed
- **Evidence:** `qet015/index.vue:36-58` (year + label); `qpa001` setting/submit
- **FN map:** `app-page-layout` + `app-form-layout`

### R-body-05 — Table-primary / Full-bleed table
- **Khi:** Bảng là nội dung chính (+ optional filter)
- **Evidence:** QSM003 table+card-right; virtual: `qmd015/form-decide` + `table-virtual`
- **Token table header:** `#6a6a6a` (`headerTable`) — `table-virtual.scss:8-14`
- **show-count:** `.card.show-count .selected-count` absolute `bottom:-28px` — `default.scss:27-35`

### R-body-06 — Tabbed body
- **Khi:** Nhiều lịch sử/section trong cùng màn
- **Evidence:** `qmo005/index.vue` — `TabComponent` trong content; tabs **không** nằm Area
- **Cấm:** Nút `proceed` giả tab

### R-body-07 — Dialog-heavy / nested
- **Khi:** Setting phức tạp, confirm stack, history CRUD
- **Evidence:** `qmo005` nhiều `DialogComponent`; `qet015` content dialog; layout `default.vue` stacked notify `z-index:9999+index`, offset `maginLeft/Top`
- **Rule:** Actions nested nằm **footer dialog**, không Area màn

### R-body-08 — EmployeeFilter / search phức tạp
- **Khi:** Lọc nhân viên trước process/export
- **Evidence:** `qmf003/index.vue:59+`, `qsm003/index.vue:22-51` — `EmployeeFilter` thường **giữa toolbar và cards**, không thay Area (57 màn dùng)
- **FN GAP:** Không có analog EmployeeFilter trong FN Decision Pack — giữ GAP
- **Accordion:** chỉ nằm **trong** EmployeeFilter advance search (`employee-range/.../search-details`) — **0** screen template gọi Accordion trực tiếp

### R-body-08b — Vertical sidebar tabs (`v-tabs` + sticky Area)
- **Khi:** Nhiều tab nghiệp vụ, mỗi tab có Area + content riêng
- **ASCII:**
```
[ TitleComponent (đôi khi ngoài toolbar — deviant) ]
+--------+----------------------------------+
| v-tabs | title-fa + Area + StatusMessage  |
| vert.  | content / EmployeeFilter / table |
+--------+----------------------------------+
```
- **Evidence:** `templates/qmd022/index.vue`, `templates/qet024/index.vue`
- **Anti-pattern kèm:** `title-fa` thay TitleComponent per-tab; Title ngoài `toolbar-area` (AP-15)

### R-body-08c — Dual-list / “SwapList” production = `SelectOutputItem`
- **Khi:** Chọn cột/output trái→phải trong dialog
- **ASCII:**
```
Dialog
 [ Area CRUD ]
 [ tabs | left table | btn-move | right table ]
```
- **Evidence:** `components/common/select-output-item/{index.vue,action.vue}`; dùng ở QET001/QPR016/QPR019/QPR026
- **Cấm:** Port `components/common/swap-list` (demo `<h1>`, **0** screen import) — SoT dual-list = SelectOutputItem
- **FN map:** dual list / `nts-sortable` + 2 grid — chưa có 1:1; GAP component FN

### R-body-09 — Form grid label‖input
- **Bắt buộc trong form family** (đặc biệt pane detail của master-detail)
- **Mô tả:** `.input-container { display:grid; gap:10px; grid-template-columns: 120px auto }` (QET002) hoặc `200px auto` (QSM003)
- **Evidence:** `qet002.scss:43-56`, `qsm003.scss:42-55`
- **FN map:** `.uk-app-form-row` (`grid-template-columns: var(--uk-app-form-label-width, 160px) minmax(0,1fr)`) bọc `nts-form-label` + control. Token `--uk-app-form-label-width` chỉnh theo màn nếu cần.

### R-body-09b — Nhãn ‖ control nằm ngang trong dải filter / criteria
- **Bắt buộc** cho mọi cặp `nts-form-label` + control ngoài form detail (dải `#criteria`, toolbar, card tham số)
- **Mô tả:** Ưu tiên trình bày **title – component trên cùng một hàng**. Dùng token L2 `.uk-app-field` (flex row · `align-items:center` · gap `--uk-space-3`); nhiều cặp xếp cạnh nhau trong dải filter. Bề ngang riêng của từng field vẫn để CSS màn (`min-width`), **không** khai lại `display:flex`.
- **Cấm:** `display:flex; flex-direction:column` cho cặp nhãn+control trong CSS màn (nhãn nằm trên, tốn một dòng chiều cao mỗi field).
- **Escape:** `.uk-app-field--stack` — chỉ khi control rất rộng (textarea nhiều dòng) và BA chấp nhận.
- **Evidence:** `uk-app-components.scss` `.uk-app-field`; DATA-002/003/004/006 · CF-001/002/003 · APAR-001/002 · CFO-002/003/004/101 · GOV-001 · FORM-001

### R-body-10 — Fill height / gap / border
- **Khuyến nghị**
- **Mô tả:** Card cặp cùng height (444px phổ biến); `gap:10px`; border `#b1b1b1` = `borderWrapContent`
- **Evidence:** settings `$colors.borderWrapContent: #b1b1b1`

### R-body-11 — Cặp trái–phải dùng `.uk-app-split` (FN)
- **Bắt buộc**
- **Mô tả:** Mọi cặp 50/50 trong thân màn (table‖chart, table‖detail, table‖n-chart) dùng class shell, **không** tự chế `.<màn>-a-viz-pair`:

```html
<div class="uk-app-split">           <!-- 50/50; --table-detail = 1fr | 360px -->
    <div class="uk-app-split__pane">…bảng…</div>
    <div class="uk-app-split__pane">…biểu đồ…</div>
</div>
```

- **Tinh chỉnh riêng màn:** chỉ qua token `--uk-app-split-gap`, `--uk-app-split-min-height`, `--uk-app-split-detail-width` trên class riêng của màn — cấm khai lại `display:grid` / `grid-template-columns`.
- **Evidence FN:** `uk-app-components.scss` `.uk-app-split*`; đã gom 5 bản tự chế (`HOM/001/a`, `CFN/001/a`, `CFN/002/a`, `CAS/002/a`, `APA/001/a`)
- **Cấm đi kèm:** `@media (max-width: 640px)` riêng từng màn để bẻ 1 cột — shell đã có breakpoint 900px
- **Checklist verify:** `rg "viz-pair|grid-template-columns:\s*1fr 1fr" view/**/*.css` = 0

### R-wizard-01 — Multi-step (QET027 archetype)
- **Bắt buộc khi:** Quy trình ≥2 bước tuần tự (import/zip → setting → confirm)
- **ASCII:**
```
.page-container
├── toolbar: TitleComponent + Area (có thể trống / chỉ hr)
└── content-area
    └── .container (flex, column-gap:50px)
        ├── .container__left → StepProgress (rail 220px)
        └── .container__right
            ├── .container__step (nội dung bước; border-bottom #b1b1b1)
            └── .button-container (Prev/Next, justify flex-end, gap 10px)
```
- **StepProgress tokens:** rail width `220px`; header bg `#f2ffcf` height `86px` color `#30cc40`; inactive step bg `#dcdcdc` height `80px`; active white + number `#30cc40`; number box `32×32`
- **Evidence:** `templates/qet027/index.vue:1-78`, `StepProgress.vue:1-102`, `qet027.scss:5-28`
- **Area:** QET027 Area **rỗng** (chỉ `isBottomLine`) — step nav không đăng ký Area
- **Anti-pattern trong wizard:** `StepProgress` dùng `<h3 class="title">` cho tiêu đề rail (không phải title màn) — FN nên dùng `nts-wizard` / label component, không copy h3
- **FN map:** `nts-wizard` (`04-dialog-feedback-layout.md`) — **ADR-FE-03**: không copy StepProgress per-screen CSS; map semantics rail+steps

### R-chrome-01 — App chrome (BaseHeader) ngoài body màn
- **Bắt buộc**
- **Mô tả:** `menus` / hamburger web-menu / `profile` / logo / mega-nav thuộc `layouts/baseHeader` — màn nghiệp vụ **không** tái dựng. Header có thể host StatusMessage riêng (`baseHeader/index.vue:3-18`, position `top:3px`).
- **Evidence:** `layouts/baseHeader/index.vue`; components `menus`, `menu`, `profile`
- **Cấm:** Import Profile/Menus vào `templates/Q*` để làm toolbar phụ
- **FN map:** `ui-header` / `ui-header-mega-menu` / `ui-master-layout` — đã có; màn FN không đụng

---

## 5. Tabs / Accordion / Sectioning

### R-tab-01 — Tab tách khỏi action bar
- **Bắt buộc**
- **Mô tả:** Tab trong `.content-area` (hoặc trong dialog). Selected: underline `primaryDark` + chữ đậm màu primary; item **không** mang hình nút (`%btn-default`: nền xám, `border-radius:5px`, `height:30px` phải bị reset).
- **Evidence:** `tab/tab.scss:10-34`; `qmo005`, `qmo003`; FN `NtsTabPanel.vue` + `tabpanel-shim.scss`
- **FN map (bắt buộc):** `<nts-tab-panel v-model="vm.activeTab" :data-source="tabs" direction="horizontal">` — `data-source` item = `{id, title}` (không phải `label`). Nội dung tab nằm trong slot mặc định, `v-if` theo `vm.activeTab`.
- **Cấm:** prop `:tabs` / `.uk-app-page-tabs` tự chế trên `app-page-layout` (đã lỗi thời) · hàng `nts-button` giả tab · trộn tab + export + navigate trong `#actions`

### R-acc-01 — Accordion
- **Khuyến nghị**
- **Mô tả:** Section thu gọn; item border `#9f9f9f` (`borderSelect`), min-height 38px, content padding 12px; open = border-radius top only.
- **Evidence:** `accordion/accordion.scss:1-56`
- **Dùng khi:** Nhiều khối setting độc lập (employee search details)
- **FN map:** `nts-accordion`

---

## 6. Forms

### R-form-01 — `FormLabelComponent` + （必須）
- **Bắt buộc**
- **Mô tả:** Label mặc định `fontSize:14px`, `fontFamily: Noto Sans JP Regular`. Required → `<span class="color-danger">（必須）</span>` (`#c12017`).
- **Evidence:** `form-label/index.vue:12-14`, `colors.scss:16-17`
- **Cấm:** `<label>` tay / tự viết `*` đỏ khác chuẩn
- **FN map:** `nts-form-label` (`required`)

### R-form-02 — TextField focus / error
- **Bắt buộc**
- **Mô tả:** Input font 13px; focus ring `box-shadow:0 0 0 2px #8cd3ff` + color `#0096f2`; error outline `rgb(255,102,102)`. Global text-field min-height 32px (`main.scss:25-28`).
- **Evidence:** `text-field.scss:17-50`, `main.scss:25-28`, `select-focus` `main.scss:268-274`
- **FN map:** `nts-text-editor` + constraint

### R-form-03 — Validation display
- **Bắt buộc**
- **Mô tả:** Lỗi field → outline đỏ + **StatusMessage** (nút lỗi → dialog bảng), **không** banner full-width cắt toolbar‖body.
- **Evidence:** StatusMessage pattern §9; QET015/QMD019
- **FN map:** `c-error` / `nts-error-dialog`

### R-form-04 — Radio / Select / Date
- **Khuyến nghị**
- **Mô tả:** Dùng common `radio`, `select`, `date-range-picker` / `vue3-date-picker` — không raw Vuetify lệch token.
- **Evidence:** `components/common/{radio,select,date-range-picker,vue3-date-picker}`
- **FN map:** `nts-radio-box*`, `nts-combo-box`, `nts-date-picker` / `nts-date-range-picker`

### R-fmt-01 — `formatNumber` (SoT số thập phân)
- **Bắt buộc khi:** Nhập/hiển thị số có số lẻ cố định (bảo hiểm, tỷ lệ…)
- **Mô tả:** Import `@/utils/numbers` → `formatNumber(input, decimalDigits, min?, max?, isFormate?)`. Clamp min/max; `toFixed(decimalDigits)`; optional `toLocaleString("en-US")` khi `isFormate`. Non-numeric → `0.toFixed` hoặc min.
- **Evidence:** `utils/numbers.ts:3-34`; dùng dày ở `qmo029`, `qmo005/healthInsurance.vue`
- **Cấm:** `Number` thô / `toFixed` rải template không qua util (hoặc editor component)
- **FN map:** `nts-number-editor` (+ util `fmtNum`/`fmtMoney` đề xuất PROMPT 3) — không copy rounding quirks uks.fe trừ khi BA yêu cầu

### R-fmt-02 — Ngày giờ
- **Bắt buộc khi:** Format ngày trước bind API/UI
- **Mô tả:** `formatDateTime(date, format="YYYY-MM-DD")` via dayjs — `utils/helper.ts:118-121`. Month/day đặc thù: `formatMonthDay` trong `numbers.ts`.
- **Evidence:** `helper.ts:118-121`; QMF003 dùng `formatDateTime`
- **FN map:** `nts-date-picker` valueFormat — không parse tay trong template

### R-fmt-03 — Focus field sau lỗi
- **Bắt buộc**
- **Mô tả:** Ngoài store `SETTINGS_SET_ELEMENT_FOCUS`, util `focusFieldByKey(key)` (id → input[name] → wrapper ref) — `helper.ts:178+`
- **Evidence:** `helper.ts:178-189`
- **FN map:** view-context / tương đương setFocus

---

## 7. Tables / Grids

### R-table-01 — Header / border
- **Bắt buộc**
- **Mô tả:** Header bg `#6a6a6a`, text white; cell border `#cccccc`; sticky header z-index 1 (virtual).
- **Evidence:** `table-virtual.scss:8-25`; token `headerTable`, `borderGray`

### R-table-02 — Selected / count
- **Khuyến nghị**
- **Mô tả:** `show-count` trên `.card` → `.selected-count` dưới card (`bottom:-28px`). Selected row token `bgSelectedRow`.
- **Evidence:** `default.scss:27-35`; QET002 `is-show-count`

### R-table-03 — Virtual vs normal
- **Khuyến nghị**
- **Mô tả:** Bảng lớn / history → `table-virtual` / `table-dynamic-virtual`. Normal `table` / `table-dynamic` cho master nhỏ.
- **Evidence:** `qmd015/form-decide` imports `TableVirtual`; `qmd019/form-detail`

### R-table-04 — Checkbox / drag-drop
- **Khuyến nghị**
- **Mô tả:** `table-checkbox`, `table-drag-drop` (`TableDragDropCommon`) cho chọn all + reorder/grid mode.
- **Evidence:** `qet002/index.vue:51-63`, `qsm003/index.vue:57-68`
- **FN map:** `nts-grid-list` / `nts-fixed-table` / `nts-sortable` — map semantic, không copy SCSS mù

### R-table-05 — Format số / ngày trong cell
- **Bắt buộc (lớp dữ liệu), không phải trong table\***
- **Mô tả:** `components/common/table*` **không** có formatter cột SoT. Format tại VM/màn bằng `formatNumber` / `formatDateTime` (R-fmt-*) **trước** khi bind `data`/`items`. Table chỉ render string đã format.
- **Evidence:** không có `format` prop trong table-virtual/table-drag-drop headers SoT; QMO029 format ở script rồi gán `inputValues`
- **FN map:** cột grid phải có `format` / dùng `nts-number-editor` display — implement util ở PROMPT 3; **không** GAP “thiếu util uks.fe” nữa
- **ADR-FE-04:** Heuristic audit Number thô trong template → PROMPT 5 (tooling), không chặn SoT layout

### R-table-06 — Viewport rows × 30px (không kéo dài theo thẻ cha)
- **Bắt buộc** với `nts-grid-list` / `nts-t-grid` trên màn (`width="100%"`)
- **Mô tả:** Chiều cao grid = `rows × 30px` + chrome, với `rows = clamp(số dòng, minRows, maxRows)`, mặc định `[10, 15]` (`GRID_MIN/MAX_VIEWPORT_ROWS`). Bảng đủ dữ liệu rơi vào nhịp **12…15 row**; bảng ít dòng dừng ở **sàn 10 row** (300px). Prop: `fill-parent` (mặc định ON khi width %), `min-rows` / `max-rows`. Escape: `:fill-parent="false"` (dialog nhỏ).
- **Cấm:**
  - `:rows="list.length"` / khóa `height` theo số record trong từng màn — để engine kẹp sàn/trần.
  - **Khung nở đầy vùng cha:** engine không lấy `clientHeight` thẻ cha làm chiều cao grid; `.uk-app-grid-host` để `flex: 0 1 auto` (ôm sát grid), không `flex: 1`.
- **Evidence:** `gtt-shell-size.ts` `resolveGttShellHeightPx` (ưu tiên `rows`, cha không nở khung); `useTGridShellLayout.ts` `viewportRows` / `totalHeightPx`
- **FN map:** mọi màn FN khai `fillParent: true, minRows: 10, maxRows: 15`

### R-table-07 — Width cột do grid quyết, không mặc định 100%
- **Bắt buộc** khi `width="100%"` và không overflow ngang
- **Mô tả:**
  1. **Đo natural:** cột có `width` cố định giữ nguyên; cột còn lại lấy `length` khai sẵn, nếu không thì **đo header + nội dung thật** (`inferColLength`, mẫu `GRID_AUTOFIT_SAMPLE_ROWS = 50`, sàn 4 / trần 15 ký tự).
  2. **Có giãn hay không** (`shouldStretchColumns`, prop `stretch`):
     | mode | Hành vi |
     |------|---------|
     | `auto` | giãn khi natural ≥ `GRID_STRETCH_MIN_RATIO` (0,75) × shell **hoặc** có cột bị cắt chữ; bảng ít cột / chữ ngắn giữ đúng bề ngang nội dung |
     | `fill` | luôn giãn đầy shell — **opt-in**, chỉ khi bảng đứng cạnh chart trong split và vùng chết ngang gây lệch hai nửa |
     | `content` (mặc định `nts-t-grid`) | không bao giờ giãn — cột giữ đúng bề ngang khai báo |
  3. **Phần dư khi giãn** — thứ tự ưu tiên: cột **đang bị cắt chữ** (`overflowsMaxWidth`) → ma trận kỳ (`length` tường minh bằng nhau, chia đều) → **cột flex đầu**. Cột ngắn (“Đủ”, “100%”) luôn giữ natural.
  4. Không giãn → khung grid co đúng nội dung (`maxWidth:100%`), không để trống bên phải trong border.
- **`nts-t-grid` — `fillParent` **không** fill:** cao theo số hàng (R-table-06), ngang giữ bề ngang khai báo (`stretch: 'content'` mặc định), thẻ cha chỉ chặn trần. Cần lấp hết pane thì khai `stretch: 'fill'` — `distributeStretchWidths` chia phần dư theo tỉ lệ width gốc (cột cuối nhận phần lẻ); cột người dùng kéo tay (`widthOverrides`) giữ nguyên.
- **Evidence:** `grid-list-logic.ts` `inferColLength` / `withInferredColLengths` / `shouldStretchColumns` / `distributeFlexColWidthsPx`; `NtsGridList.vue` `syncMeasuredShellWidth` (đo **thẻ cha**, không đo host); `tgrid/grid-layout.ts` `distributeStretchWidths` + `useTGridShellLayout` (ResizeObserver thẻ cha) + `useTGridColumnResize` `getBaseWidth`/`getEffectiveWidth`
- **Cấm:** ép mọi cột cùng width khi nội dung lệch độ dài; dùng `stretch="fill"` cho bảng vài cột ngắn hoặc cho bảng chạy tự do trong body (chỉ dành cho cặp bảng‖chart trong split)

---

## 8. Dialog / Modal

### R-dlg-01 — Khi **bắt buộc** dialog
- **Bắt buộc** dùng dialog khi:
  1. Confirm Yes/No/Cancel (đăng ký, xóa, hủy tiến trình)
  2. Option / setting phụ (QMF003 option, QET015 setting)
  3. Explain / error list (StatusMessage)
  4. Nested history / CRUD trong màn master
  5. Global notify (Msg permission, business message từ store)
- **Evidence:** QMO005 stacked dialogs; QET015; `default.vue` notify
- **Cấm:** In-line expand phình L1 thay confirm xóa/đăng ký quan trọng

### R-dlg-02 — Cấu trúc
- **Bắt buộc**
- **Mô tả:** Title bar (draggable handle `.dialog-title`) | content (`VCardText` padding 20px) | actions đáy (`.dialog-actions`, `margin-top:auto`)
- **Evidence:** `dialog/index.vue:47-188`, `dialog.scss:13-20,56-66`
- **Card:** `min-height:166px; border-radius:0; flex column`

### R-dlg-03 — Màu title
- **Bắt buộc**
- **Mô tả:** `typeTitle === 'error'` → theme error; else → theme primary. StatusMessage error list title override `#ff9999` (`bgErrorTitle`), height 31px.
- **Evidence:** `dialog/index.vue:50-54`; `status-message.scss:26-30`

### R-dlg-04 — Buttons trong dialog
- **Bắt buộc**
- **Mô tả:**
  - Footer buttons: `min-width:80px`, `min-height:34px`, margin `0 10px`, group center `gap:12px` (`dialog.scss:22-26,48-54,75-79`)
  - Default Yes/No/Cancel widths often `90px` × `height:30px` in template props
  - Yes: class `proceed` / `btn-yes` (primary)
  - Delete Yes: `btn-delete-yes` (danger) unless `isPrimary`
  - Cancel/No: secondary gray `rgb(207,207,207)`
- **Evidence:** `dialog/index.vue:98-172`, `button.scss:41-80`
- **Cấm:** Actions lệch phải lung tung / không ở đáy card

### R-dlg-05 — Overlay / z-index / stacked
- **Bắt buộc**
- **Mô tả:** `persistent` (không đóng click overlay mặc định Vuetify). `showOverLay` / `privateShowOverLay` điều khiển scrim. Stacked notify: `z-index: 9999 + index`, offset `index*100` / `index*50`.
- **Evidence:** `dialog/index.vue:12-13`; `default.vue:58-73`
- **Click-outside:** Chỉ khi `hasClickOutside` — emit `handleClickOutside` — `dialog/index.vue:676-678`

### R-dlg-06 — Drag / resize
- **Khuyến nghị**
- **Mô tả:** `VueDraggableResizable`; drag handle `.dialog-title` (`cursor:move`); handles tl/tm/tr/mr/br/bm/bl/ml; SE icon 14×14.
- **Evidence:** `dialog/index.vue:22-36`, `dialog.scss:174-216`

### R-dlg-07 — Focus / keyboard
- **Bắt buộc**
- **Mô tả:**
  - `retain-focus` prop (Vuetify)
  - Esc (`keyCode === 27`) → emit `handleKeyDownEsc`
  - Optional `hasKeyDown` → emit raw keydown
  - Tab cycle giữa Yes/No qua `handleCancelKeydown` + `tabIndex` ids
- **Evidence:** `dialog/index.vue:11,680-682,149-160`
- **Sau đóng notify:** `SETTINGS_SET_ELEMENT_FOCUS` + optional callback — `default.vue:218-227`

### R-dlg-08 — Min width / focus timing
- **Bắt buộc / Khuyến nghị**
- **Mô tả:**
  - Global notify layout: `min-width:'278px'` — `default.vue:38`
  - Dialog JS default: `isFooterDefault` → `"328px"`, else `props.minWidth || "278px"` — `dialog/index.vue:497-499`
  - StatusMessage dialog default `dialogWidth:'600px'` — `status-message/index.vue:94-98`
  - Open: center sau ~200ms; `buttonFocus` focus sau **300ms** — `dialog/index.vue:698-714`
  - `isTabInDefault`: Tab cycle footer Yes→No→Cancel (skip disabled) — `dialog/index.vue:566-618`
  - `retainFocus` Dialog default `true` — `dialog/index.vue:233-237`

### R-drawer-01 — EmployeeFilter / EmployeeRange slide-out
- **Bắt buộc khi dùng filter nhân viên**
- **Mô tả:** Drawer fixed `max-width:500px`, `top:142px` (= `heightFixedHeader`), `height:calc(100% - 142px)`, `z-index:999`, bg `#f8f8f8`; ẩn `translateX(-100%)`. Handle `40×32` `#6c6c6c`. Click-outside đóng.
- **Evidence:** `employee-range/employee-filter.scss` (top/height/z-index); `settings.scss:67` `$size.heightFixedHeader: 142px`
- **Cấm:** Đặt drawer che luôn toolbar Area (phải bắt đầu dưới 142px)
- **FN GAP:** Không port trừ khi có màn cần lọc nhân viên

### R-table-detail — Hàng / ảo hóa (bổ sung từ common scan)
- **Khuyến nghị**
- **Mô tả (px từ code):**
  | Variant | Height mặc định | Row | Selected / hover / zebra |
  |---------| | ---------------- | --- | ------------------------ |
  | `table` | height 400, itemHeight 30 | odd `#fcfcfc` even `#f3f3f3` | selected `#a6a6a6`, hover `#eeeedf` |
  | `table-virtual` | height JS 600, col default 100 | sticky header z=1 | border `#cccccc` |
  | `table-drag-drop` | height 400px, row ~32–40 | header `#6a6a6a` | selected `#a6a6a6` |
  | `table-checkbox` | wrapper 360× min 465 | itemHeight 32, indent level×20 | checked row `#a6a6a6` |
  | `table-dynamic` | — | select-mode row 30px | selected `#a6a6a6`, focusRow `#cfedff` |
  | `table-multip-header` | wrapper `40vh`, thead sticky z=999 h=96px | td h=29px | th `#6a6a6a` |
- **Evidence:** common report — `table/*.scss`, `table-virtual`, `table-drag-drop`, `table-checkbox`, `table-dynamic`, `table-multip-header`
- **Keyboard chung:** container thường `tabindex="0"`; ArrowUp/Down scroll theo itemHeight; checkbox thường `tabindex="-1"`

---

## 9. Status / Notify / Loading

### R-status-01 — StatusMessage = nút lỗi → dialog bảng (không banner)
- **Bắt buộc**
- **Mô tả:** Nút absolute (`z-index:1000`), icon `mdi-close-circle-outline`, text trắng trên nền error; click mở dialog `type-title="error"` + `table-dynamic` lỗi; footer Close.
- **Evidence:** `status-message/index.vue:1-47`, `status-message.scss:8-22`
- **Position ví dụ:** QMD019 `{ top:'88px', left:'12px' }`; QET015 `{ top:'132px', left:'10px' }`
- **Cấm:** Banner cảnh báo full-width cắt toolbar‖body

### R-status-02 — Global Dialog notify từ store
- **Bắt buộc**
- **Mô tả:** `SETTINGS_SET_NOTIFY` / `SETTINGS_GET_NOTIFY_DIALOG` → một `DialogComponent` trong layout.
- **Evidence:** `settings/index.ts:482-487`; `default.vue:36-46`

### R-status-03 — Loading overlay + disable keyboard
- **Bắt buộc**
- **Mô tả:** Khi `SETTINGS_GET_LOADING` true → `document.addEventListener('keydown', disableKeyboard, true)` (preventDefault+stopPropagation); clear khi false / unmount.
- **Evidence:** `default.vue:229-235,290-295,307-309`
- Loading UI: `v-overlay` + `v-progress-circular` size 64 primary — `default.vue:30-35`, `loading/index.vue`

### R-status-04 — Disable proceed khi invalid / loading
- **Bắt buộc**
- **Mô tả:** `isDisabled: errorList.length > 0 || isLoading` trên ButtonItem proceed.
- **Evidence:** `qet002/index.vue:12-14`; `qet015/index.vue:27-28`

---

## 10. Interaction / JS patterns

### R-js-01 — Đăng ký nút bằng data
- **Bắt buộc** — xem R-area-02

### R-js-02 — callbackFunction vs mouseDownFunction vs handleKeydown
- **Bắt buộc**
- **Mô tả:** Click → `callbackFunction`. Mousedown riêng khi cần (focus/prevent). Keydown → `handleKeydown` hoặc Enter-as-click.
- **Evidence:** `area/index.vue:15-17,74-81`

### R-js-03 — Dialog qua state/store
- **Bắt buộc**
- **Mô tả:** Màn: `ref` boolean + `DialogComponent :dialog=`. Global/feature: `dialogSetup` / `SETTINGS_SET_NOTIFY`.
- **Evidence:** `dialogSetup` usage in `default.vue:157-164`; màn QPA001 `modalConfirm.show`

### R-js-04 — Focus sau lỗi / sau đóng dialog
- **Bắt buộc**
- **Mô tả:** StatusMessage `@item-focus` → `setFocus(refInput)`. Notify close → `SETTINGS_SET_ELEMENT_FOCUS` (clear sau 500ms).
- **Evidence:** `qet002/index.vue:38-44`; `settings/index.ts:476-480`; `default.vue:225-227`

### R-js-05 — Navigation vs action
- **Bắt buộc**
- **Mô tả:** Điều hướng dùng `type:'link'` hoặc router — không đội lốt `proceed`.
- **Evidence:** button `link` style; header actions redirect types

### R-js-06 — msgID trên dialog
- **Khuyến nghị**
- **Mô tả:** Hiển thị mã message góc footer (`.control.pre`) khi có `msgID`.
- **Evidence:** `dialog/index.vue:99,176`; `dialog.scss:68-73`

---

## 11. Spacing / Color / Typography tokens

| Token | Value | Ý nghĩa | Chỗ dùng |
|-------|-------|---------|----------|
| `borderWrapContent` | `#b1b1b1` | Viền card / hr Area | card, hr-area |
| `headerTable` | `#6a6a6a` | Header bảng | table* |
| `borderGray` | `#cccccc` | Border cell | table |
| `danger` / `warning` | `#db4f51` / `#c12017` | Danger button / required text | button, form-label |
| `primaryInput` / `shadowPrimary` | `#0096f2` / `#8cd3ff` | Focus input | text-field, select-focus |
| `borderErrorFocus` | `#a73436` | Focus danger btn / status btn | button, status-message |
| `bgErrorTitle` / `bgErrorHeader` | `#ff9999` / `#808080` | Error dialog chrome | status-message dialog |
| `secondary` | `#cfcfcf` | Default button | button.scss |
| `textBlack` / `textDisable` | `#545454` / `#e1e1e1` | Text default / disabled | button |
| `titlePage` | `#2b2e44` | (token sẵn) | — |
| Font body | `Noto Sans JP Regular` | `:root` | `main.scss:10-12`, `font.scss` |
| Font title h4 | `Noto Sans JP Medium` | TitleComponent | `title.scss:10` |
| Card radius | `7px` | Body cards | qet002.scss |
| Button radius default | `5px` | ButtonComponent | button/index.vue |
| Input radius field | `4px` ends | text-field.scss | |
| Checkbox control | 20×20, border `#c5c5c4` | main.scss selection | |

**Evidence:** `settings.scss:1-68`, `colors.scss`, `font.scss`, component scss cited above.

---

## 12. Anti-patterns (cấm) — ≥12

| ID | Mô tả | Evidence | Rule thay thế |
|----|-------|----------|---------------|
| AP-01 | Tự viết `<h3 class="title">` trong toolbar | `qmf003/index.vue:4` | `TitleComponent` (R-title-01) |
| AP-02 | Nút hành động chính dưới bảng / giữa content | (cấm suy diễn từ FN; SoT Area) | R-area-01 |
| AP-03 | Trộn tab + export + navigate cùng 1 hàng nút Area giống nhau | SoT tab vs Area | R-tab-01, R-js-05 |
| AP-04 | Banner cảnh báo full-width cắt toolbar‖body | StatusMessage design | R-status-01 |
| AP-05 | Ép width/height nút toolbar lệch SoT (32/36/40 per-view) | `--uk-app-action-height` / BTN-HEIGHT-001 | R-area-04 · BTN-HEIGHT-001 |
| AP-06 | Explain / confirm quan trọng in-line phình L1 | Dialog SoT | R-dlg-01 |
| AP-07 | Double scroll (`html` overflow-y + content) | `main.scss:14-17` cố ý hidden | R-shell-02 |
| AP-08 | Dialog actions không ở đáy / lệch phải lung tung | `dialog.scss` center footer | R-dlg-02/04 |
| AP-09 | Tự fixed toolbar/header trùng shell | `main.scss` toolbar đã fixed | R-shell-01 |
| AP-10 | Loading overlay tự chế trong màn | layout LoadingComponent | R-shell-03 |
| AP-11 | Proceed không disable khi còn lỗi validation | QET015/QET002 pattern ngược | R-status-04 |
| AP-12 | Click-outside đóng dialog khi `persistent` + không `hasClickOutside` | dialog props | R-dlg-05 |
| AP-13 | Dùng `danger` cho Cancel thường | button semantics | R-area-03 |
| AP-14 | Nhân bản Title trong body | R-title-02 | Title chỉ toolbar |
| AP-15 | `title-fa` / Title ngoài `toolbar-area` (vertical tabs) | `qmd022/index.vue:27`, `qet024/index.vue:24` | Title + Area trong cùng toolbar sticky |
| AP-16 | Bypass `AreaComponent` — loop `ButtonComponent` tự chế | `qmo005/index.vue:121-145` | R-area-01/02 |
| AP-17 | StatusMessage float **trên** `page-container` | `qet015/index.vue:2-17` | Slot/absolute trong toolbar (QMD019/QET002) |
| AP-18 | Port `swap-list` demo thay SelectOutputItem | `swap-list` 0 imports; SelectOutputItem 4 | R-body-08c |
| AP-19 | Custom button-tabs trong dialog thay TabComponent | `qet015/contentDialog/index.vue:46-58` | R-tab-01 |
| AP-20 | Raw `<button class="link">` navigate trong body | `qmd029/index.vue:37-53` | `type:'link'` trong Area hoặc router |
| AP-21 | ≥2 nút `variant="primary"` cùng `#actions` (2 màu xanh tranh nhau) | FN `DAT/006/a`, `DAT/002/a` (trước fix) | R-area-08 |
| AP-22 | Nút điều hướng `Mở <Màn> (MÃ)` xám lẫn nhóm hành động | FN `DAT/002/a…005` (trước fix) | R-area-08 nhóm 3 + R-area-09 |
| AP-23 | Toggle bật/tắt render bằng `:variant="cond ? 'primary' : 'default'"` | FN `DAT/002/a` (trước fix) | R-area-09 → `nts-checkbox` vùng filter |
| AP-24 | Badge trạng thái (`Đã publish`) nằm trong `#actions` | FN `DAT/005/a` (trước fix) | R-status-01 → `#alert` |

---

## 13. Checklist audit (máy / mắt) — ≥15

- [ ] Màn có đúng 1 `.page-container` (hoặc shell FN tương đương `screen-layout`)
- [ ] Có `.toolbar-area` + `AreaComponent` / FN `#actions` / `ui-function-bar`
- [ ] Có `TitleComponent` (hoặc `pg-name` / layout title) — không `<h2>/<h3 class="title">` tự viết
- [ ] Không CSS tự chế `-toolbar/-header` duplicate `top:64px;height:80px`
- [ ] Nút `proceed` không nằm trong `.content-area`
- [ ] `html` không `overflow-y: scroll` song song content
- [ ] Dialog actions nằm `.dialog-actions` / footer
- [ ] Confirm xóa dùng danger Yes (`btn-delete-yes`) khi destructive
- [ ] Lỗi list dùng StatusMessage / `c-error` — không banner full-width
- [ ] Loading đi qua store — keyboard bị lock khi loading
- [ ] Focus sau đóng error dialog có `elementFocus` / `setFocus`
- [ ] Proceed `isDisabled` khi `errors.length > 0` hoặc loading
- [ ] Form label dùng FormLabel / `nts-form-label` + required marker chuẩn
- [ ] Card pair dùng border `#b1b1b1` radius ~7px (hoặc layout FN tương đương)
- [ ] Tab không nằm trong Area listDataArea
- [ ] EmployeeFilter (nếu có) không thay function bar
- [ ] Grep: `type:\s*'proceed'` chỉ trong listDataArea / actions slot
- [ ] Grep: không `position:\s*fixed` header trong scss màn (trừ exception documented)

---

## 14. Mapping → financial-app

| uks.fe | financial-app hiện tại | Hành động migrate |
|--------|------------------------|-------------------|
| `.page-container` + toolbar + content | `screen-layout` + content layout | Luôn bọc `screen-layout`; chọn 1 content layout từ `01-screen-layouts.md` |
| `.toolbar-area` + `TitleComponent` | `pg-name` / layout `title` prop | Không tự h1 trong body |
| `AreaComponent` + `ButtonItem[]` | `#actions` Teleport / `ui-function-bar` + `nts-button` / `nts-button-link` | Map type: proceed→primary/Lưu, default→nts-button, danger→danger, link→nts-link-button |
| `DialogComponent` | `nts-dialog` / `nts-modal` + `dialog-service` **hoặc** `app-shell-dialog` | Footer `#footer`/`#actions` bắt buộc; error title; không tự overlay. **Màn mới:** ưu tiên `app-shell-dialog`. **Sub-component catalog** (vd `TSX/001/a` FormulaPathStepModal) giữ `nts-modal`+#footer = SoT OK |
| `StatusMessage` | `c-error` + `nts-error-dialog` | Nút lỗi → bảng lỗi |
| Loading store + overlay | platform loading / disable | Không tự `v-overlay` màn |
| `.card` ‖ `.card-right` | `app-master-detail-layout` / viz-pair | Dùng layout sẵn; token border tương đương |
| Process tree‖content | `app-workspace-layout` / inquiry | Chọn layout đúng family |
| Dense Pulse / cash KPI tiles | `app-page-layout` + nested `app-dashboard-layout` / `app-dashboard-tile` | **ADR-FE-06:** intentional P1 trên HOME/CF-001 — không ép page-only |
| `TabComponent` | `nts-tab-panel` / `app-tabbed-detail-layout` | Tab trong content |
| `Accordion` | `nts-accordion` | Section setting |
| Dual-list (SelectOutputItem) | 2× grid + move / `nts-sortable` | Pattern SoT = SelectOutputItem. **ADR-FE-02:** chưa có dual-list 1:1 FN — không port cho đến BA mở |
| `SwapList` component | — | **Library dead** (0 template import) — bỏ khỏi migrate |
| `TableDragDrop` / virtual | `nts-grid-list` / `nts-fixed-table` | Virtual khi list lớn |
| `EmployeeFilter` / drawer | — | **ADR-FE-01:** ngoài Decision Pack — không port |
| QET027 StepProgress wizard | `nts-wizard` | **ADR-FE-03:** map semantics; cấm copy StepProgress CSS per-screen |
| `formatNumber` / `formatDateTime` | `nts-number-editor` + util fmt* (PROMPT 3) | R-fmt-01…03 — format ở VM |
| `focusFieldByKey` / `SETTINGS_SET_ELEMENT_FOCUS` | view-context / setFocus | Wire sau lỗi |
| `FormLabel` + （必須） | `nts-form-label` `required` | Giữ semantics bắt buộc |
| BaseHeader menus/profile | `ui-header` / mega-menu | R-chrome-01 — màn không đụng |

Docs FN liên quan (không override SoT này khi xung đột layout/interaction):  
`01-screen-layouts.md`, `02-forms-va-buttons.md`, `03-grid-tree-list.md`, `04-dialog-feedback-layout.md`.

**Ưu tiên xung đột:** File **00** thắng *hành vi shell* (chỗ đặt nút, dialog, lỗi, scroll). File **01-playbook** thắng *state machine* dialog/loading/focus màn. File **12** thắng *keyboard/selection/focus-visible trong component*. File **09** thắng *chọn tag*. File 01–04 catalog thắng *tên/API* component FN.

---

## 15. FRONTIER / TERMINATION

### SEALED (PROMPT 1 + 1b)
- Shell viewport px/calc · chrome BaseHeader (R-chrome-01)
- Title / Area / Button types (+ ngoại lệ wizard step nav)
- Body families gồm **Wizard QET027** (R-wizard-01)
- Dialog deep · StatusMessage · Loading · Focus
- Format số/ngày util (R-fmt-01…03) · table format-at-VM (R-table-05)
- Tokens · RULE_CLUSTERS
- Anti-pattern ≥20 · audit checklist ≥18
- Mapping §14 đầy đủ + ADR cho GAP sản phẩm

### FRONTIER — chỉ còn GAP có ADR (không mở nghiên cứu layout thêm)

| ADR | GAP | Lý do | Mở lại khi |
|-----|-----|-------|------------|
| **ADR-FE-01** | EmployeeFilter / EmployeeRange | Ngoài Decision Pack FN | Màn FN cần lọc nhân viên + BA OK |
| **ADR-FE-02** | Dual-list 1:1 (SelectOutputItem) | FN chưa có component dual-list SoT | Ticket component + BA |
| **ADR-FE-03** | Copy StepProgress CSS | Dùng `nts-wizard`; không nhân bản QET027 style | — (đã có hướng map) |
| **ADR-FE-04** | Audit script | ~~PROMPT 5~~ **DONE** `_tools/audit_screen_shell.py` | CI `--fail-on-p0` optional |
| **ADR-FE-05** | Interaction Playbook | ~~PROMPT 6~~ **DONE** [00b-uks-fe-interaction-playbook.md](./00b-uks-fe-interaction-playbook.md) | — |
| **ADR-FE-08** | Tabs/GridList APG keyboard | **DONE 2026-08-01** — [12](./12-component-interaction-behavior.md) §5 | — |
| **ADR-FE-09** | User-saved Launchpad View | FRONTIER — [13](./13-financial-layout-systems-library.md) P-fin-10 | Ticket BA |
| **ADR-FE-06** | `app-dashboard-layout` HOME/CF-001 | **ACTIVE scope hẹp** — tile density Pulse; file viện dẫn `ADR-FE-06` → audit miễn `AP-dashboard-decision` | BA đổi family |

Chi tiết map reference ngoài → UK/ADR: [08-external-refs-gap-map.md](./08-external-refs-gap-map.md) (PROMPT 8).

Deviant đã ghi AP (không FRONTIER): QMO005 bypass Area, QMD022 `title-fa`, QET015 StatusMessage ngoài shell, QMF003 h3 title.

### TERMINATION pipeline 1→8

- [x] Contract §0–§15 · skill/rule · shell runtime · migrate mẫu + lô A/B/C
- [x] Audit **P0=0** toàn `view/**/a`
- [x] Playbook I-01…I-10 · External refs `08-external-refs-gap-map.md`
- [x] FRONTIER chỉ ADR-FE-01…03 · 06
- [x] Card: [PIPELINE-uks-fe-shell.md](./PIPELINE-uks-fe-shell.md)

---

## Appendix A — 10 quy luật xương sống (tóm tắt)

1. Viewport = header ~64px + toolbar fixed 80px @ top 64 + content `calc(100vh-144px)` chỉ cuộn dọc.  
2. Title chỉ `TitleComponent` / tương đương — cấm h1–h3 tự viết (trừ tiêu đề rail wizard nội bộ → dùng nts-wizard).  
3. Action nghiệp vụ màn trong Area — proceed không nằm body (**trừ** Prev/Next bước wizard).  
4. Button types: proceed / default / danger / link — semantic cứng.  
5. Body chọn 1 family (card‖card-right, cols, tree‖content, form, table, tabbed, **wizard**…).  
6. Form: FormLabel + （必須）; grid ~120px‖auto; số/ngày qua util; lỗi → StatusMessage.  
7. Dialog: title‖content‖footer; confirm/error/option bắt buộc dialog; Esc + retainFocus.  
8. Loading khóa bàn phím; permission deny → error dialog + redirect.  
9. Focus sau lỗi qua store / `focusFieldByKey`; proceed disable khi invalid.  
10. Token: card border `#b1b1b1`, font Noto Sans JP; chrome BaseHeader không copy vào màn.

---

*End of SoT — RESEARCH_ONLY SEAL 2026-08-01 · PROMPT 1b patch cùng ngày*
