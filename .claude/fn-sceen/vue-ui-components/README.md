# vue-ui component catalog — dùng lại, không tạo mới

> Đóng gói từ `uk.vue/src/main/webapp/vue-ui/src/` (SSOT: `vue/components/registry.ts`) và
> `uk.vue/src/main/webapp/screen-runtime/src/layout/` (SSOT: `register-screen-layouts.ts`,
> `financial-layout-guide.ts`). Đây là tài liệu tra cứu — code thật luôn đúng hơn tài liệu này
> nếu lệch, kiểm tra lại 2 file registry trên trước khi tin tài liệu.

## Hierarchy SoT UI (Round 2 — U0–U4)

| U | File | Vai trò |
|---|------|---------|
| **U0** | [**CHECKLIST-vue-edit.md**](./CHECKLIST-vue-edit.md) | Đọc ngắn trước mọi sửa `view/**` (Lane C) |
| **U1** | [**09-uk-fn-vue-design-constitution.md**](./09-uk-fn-vue-design-constitution.md) | **Luật UI màn FN** (Articles I–XII) |
| **U1b** | [UniversalK-UI-Design-Constitution.md](../../UniversalK-UI-Design-Constitution.md) | Evidence JSF — **không** copy vào Vue |
| **U2** | [00](./00-uks-fe-layout-interaction-contract.md) · [00b](./00b-uks-fe-interaction-playbook.md) · [11](./11-spatial-density-contract.md) · [12](./12-component-interaction-behavior.md) · [14](./14-chrome-density-budget.md) | On-demand khi U1 im |
| **U3** | [01](./01-screen-layouts.md)–[08](./08-external-refs-gap-map.md), [10](./10-fill-width-layout.md), [13](./13-financial-layout-systems-library.md), [15](./15-component-selection-matrix.md), **[16](./16-uk-classic-viewport.md)** | Layout / component / **UK Classic viewport** |
| **U4** | `.claude/fn-router.md` · `.claude/fn-uk-constitution.md` · `fn-screen-shell` | Enforce `view/**` — path-scoped reference (đọc theo path, không auto-attach glob như Cursor `.mdc` cũ) |

**P0/P1** = product Decision-Pack · **AP0** = audit blocker — không nhầm với U0/U1.

## Luật bắt buộc khi code màn (Coder phase)

0. **Trước khi touch `uk.fn/**/view/**`** — đọc **[U0 CHECKLIST](./CHECKLIST-vue-edit.md)** + **[U1 Constitution](./09-uk-fn-vue-design-constitution.md) Articles I–III**. File 00/00b/10–15 = **on-demand theo symptom**. Xung đột: **U1 thắng luật UI**; `00`/`00b` thắng shell-dialog khi U1 im; **15 thắng chọn tag**; **10 thắng chiều rộng**; **11**/`14` thắng density/chrome; `01`–`04` thắng tên/API. **Không** Gate SPA (Lane E only).
1. **Trước khi viết `.vue`/`.vm.ts`** — quét catalog này để tái dùng component.
2. **Không tạo component mới** nếu catalog đáp ứng — hỏi user nếu cần pattern mới.
3. **Không import trực tiếp** `.vue` của `vue-ui` — dùng tag kebab-case đã đăng ký.
4. Sửa component dùng chung → `vue-ui/src/vue/**` + `registry.ts`.

## Cấu trúc 2 tầng

```
Tầng 1 — Screen layout (screen-runtime)   → khung màn: shell + content layout
Tầng 2 — UI component (vue-ui)            → control/grid/dialog/... bên trong content layout
```

## Tài liệu chi tiết

| File | Nội dung |
|---|---|
| [**CHECKLIST-vue-edit.md**](./CHECKLIST-vue-edit.md) | **U0 / Lane C** — checklist ngắn trước mọi sửa view |
| [**09-uk-fn-vue-design-constitution.md**](./09-uk-fn-vue-design-constitution.md) | **U1 — UI Constitution FN Vue** (Articles I–XII; anti-patterns) |
| [00-uks-fe-layout-interaction-contract.md](./00-uks-fe-layout-interaction-contract.md) | **U2 — SoT tương tác/bố cục từ `uks.fe`**. Khi xung đột *hành vi* và U1 im, file 00 thắng; `01`–`04` thắng *tên component FN*. |
| [00b-uks-fe-interaction-playbook.md](./00b-uks-fe-interaction-playbook.md) | **PROMPT 6 — Interaction Playbook (I-01…I-10 + I-10b)** cho Coder: dialog local/store, stack z-index, delete confirm, Enter-as-click, loading, focus, validation disable, EmployeeFilter (ADR-FE-01 doc-only), tabindex, `#actions`→dialog only, master CRUD trên `#actions`. |
| [01-screen-layouts.md](./01-screen-layouts.md) | `screen-layout` + 16 content layout (`app-page-layout`, `app-dashboard-layout`, ...) + bảng chọn theo nghiệp vụ tài chính (`financial-layout-guide.ts`) + áp dụng cho từng màn `fn-*` |
| [02-forms-va-buttons.md](./02-forms-va-buttons.md) | Input/editor (date, number, text, combo, checkbox, radio...) + buttons |
| [03-grid-tree-list.md](./03-grid-tree-list.md) | `NtsGrid`/`NtsTGrid`/`NtsGridList`, cell renderer, tree, list, fixed-table |
| [04-dialog-feedback-layout.md](./04-dialog-feedback-layout.md) | Dialog/modal/popup, feedback/icon/notification, accordion/tab/panel/wizard/widget, upload/image/pdf/help/search, app shell |
| [05-composables-va-services.md](./05-composables-va-services.md) | `useAjax`, `useI18nText`, `useErrors`, validator factory, directives — dùng thay vì tự viết logic |
| [07-financial-dashboard-visual-patterns.md](./07-financial-dashboard-visual-patterns.md) | Pattern trực quan hóa cho màn dashboard/tổng quan: cấu trúc KPI card, tone màu (SSOT từ `app-layout-patterns.scss`), chọn dạng biểu đồ theo câu chuyện dữ liệu tài chính |
| [08-external-refs-gap-map.md](./08-external-refs-gap-map.md) | **PROMPT 8** — reference ngoài chỉ vá GAP (map token UK / ADR) |
| [15-component-selection-matrix.md](./15-component-selection-matrix.md) | **Chọn component** (tGrid/grid/form/dialog/shell) — R-comp-nn · mẫu formatter · ADR `<table>` |
| [10-fill-width-layout.md](./10-fill-width-layout.md) | **Fill-width** — R-fill-* · max-width 2400 + grid `width=100%` · GOLD DATA-005 |
| [11-spatial-density-contract.md](./11-spatial-density-contract.md) | **Pixel foundation** — spacing 4/8 · density desktop · type roles · detail hierarchy · semantic visual tokens · audit gates |
| [12-component-interaction-behavior.md](./12-component-interaction-behavior.md) | **Hành vi thao tác thống nhất** — R-ix-* · APG→uk.vue · selection replace/toggle · focus-visible · loading≠disabled · checklist đại tu · gap control §5 |
| [13-financial-layout-systems-library.md](./13-financial-layout-systems-library.md) | **Thư viện layout tài chính thế giới→UK** — Bloomberg/FactSet/OpenBB/Stripe/Fiori/Carbon/AG Grid · R-fin-L-* · R-fin-IX-* · map component · gap ADR |
| [14-chrome-density-budget.md](./14-chrome-density-budget.md) | **Chrome budget + KPI pack + density cascade** — R-chrome-* · AP-chrome-* · archetype×density · Carbon/Primer/Fiori phương pháp |
| [PIPELINE-uks-fe-shell.md](./PIPELINE-uks-fe-shell.md) | Card phase 1→8 + vận hành (shell TERMINATED) |
| [_tools/audit_screen_shell.py](./_tools/audit_screen_shell.py) | Audit **AP0**/AP1 toàn `view/**` — trước PR |
| [_tools/MASTER-SEAL-REPORT.md](./_tools/MASTER-SEAL-REPORT.md) | Seal SoI **AP0**=0 (Round 2 copy — readable) |
| [_tools/SMOKE-hot-screens.md](./_tools/SMOKE-hot-screens.md) | Smoke checklist màn nóng |

## Bảng tra cực nhanh — theo nhu cầu

| Cần gì | Dùng gì | File chi tiết |
|---|---|---|
| Khung màn mới | `screen-layout` + 1 content layout | 01 · **13** archetype |
| Chọn loại màn tài chính (Pulse/Blotter/Inquiry…) | R-fin-L-* decision tree | **13** · `fn-financial-layout` |
| Shell SoT (tabs/alert/actions/layout) | `app-page-layout` props PROMPT 3 + `#alert`/`#actions` | 00 · 01 |
| Format số/tiền/%/tỷ lệ | `fmtNum`/`fmtMoney`/`fmtPct`/`fmtRatio` (+ `ensureGridColumnFormats`) | screen-runtime/src/format/fmt.ts |
| Fill-width bảng (không co) | max-width 2400 + grid `width="100%"` | 10 |
| Dialog title\|content\|actions | `<app-shell-dialog>` / `shellConfirm` | 00 · 01-playbook · 04 |
| State machine dialog/focus/loading | [00b-uks-fe-interaction-playbook.md](./00b-uks-fe-interaction-playbook.md) I-01…I-10 | playbook |
| Keyboard / selection / focus-visible trong control | [12-component-interaction-behavior.md](./12-component-interaction-behavior.md) R-ix-* | 12 · `fn-component-interaction` |
| Dashboard/tổng quan | `app-dashboard-layout` + `app-metric-strip-layout`/`app-metric-card` | 01 |
| Form nhập/sửa | `app-form-layout` | 01 |
| Tra cứu (search + kết quả) | `app-inquiry-layout` | 01 |
| Nhiều tab 1 bản ghi | `app-tabbed-detail-layout` | 01 |
| Danh sách → chi tiết | `app-master-detail-layout` | 01 |
| Xem/in báo cáo | `app-report-layout` | 01 |
| So sánh 2 bên | `app-compare-layout` | 01 |
| Ngày/tháng/năm | `nts-date-picker`, `nts-date-range-picker` | 02 |
| Số/tiền tệ/% | `nts-number-editor` | 02 |
| Text 1 dòng / nhiều dòng | `nts-text-editor` / `nts-multiline-editor` | 02 |
| Dropdown chọn | `nts-combo-box` | 02 |
| Checkbox/radio | `nts-checkbox`, `nts-radio-box(-group)` | 02 |
| Label field | `nts-form-label` | 02 |
| Nút hành động thường (không link/toggle) | `nts-button` | 02 |
| Nút hành động/link | `nts-button-link`, `nts-link-button`, `nts-button-functional` | 02 |
| Bảng dữ liệu / matrix kỳ | `nts-grid` / `nts-t-grid` + `fmt*` — **không** `<table>` | 09 · 03 |
| Cây thư mục/phân cấp | `nts-tree-view`, `nts-tree-grid-view` | 03 |
| List chọn 2 cột hoán đổi | `nts-swap-list` | 03 |
| Dialog xác nhận/lỗi | `nts-dialog`, `nts-error-dialog` + `dialog-service`/`popup-service` | 04 |
| Toast/banner thông báo | `ui-notification` | 04 |
| Icon | `nts-icon`/`svg-icon` (tra `SVG_ICONS` trước) | 04 |
| Accordion/Tab nội khối/Wizard | `nts-accordion`, `nts-tab-panel`, `nts-wizard` | 04 |
| Upload file/ảnh/PDF preview | `nts-file-upload`, `nts-image-editor`, `nts-pdf-preview` | 04 |
| Ô tìm kiếm/lọc | `nts-search-box` | 04 |
| Gọi API | `useAjax` | 05 |
| Chữ hiển thị (i18n) | `useI18nText` / `viLocale` | 05 |
| Quản lý lỗi validate | `useErrors` + `constraint` | 05 |
| Click ra ngoài đóng dropdown | `useClickOutside` | 05 |

## Danh sách đầy đủ export component (từ `registry.ts`, để grep nhanh)

```
NtsAccordion, NtsAccordionItem, NtsButton, NtsButtonFunctional, NtsButtonLink, NtsButtonSchedule,
NtsCharsetSetting, NtsCheckbox, NtsColorPicker, NtsComboBox, NtsDatePicker,
NtsDateRangePicker, NtsDateTimePairEditor, NtsDateTimePairRangeEditor, NtsDialog, NtsModal,
NtsErrorButton, NtsErrorDialog, NtsFileUpload, NtsFixedTable, NtsFormLabel,
NtsFunctionPanel, NtsGrid, NtsGridList, NtsHelpButton, NtsIcon, NtsImageEditor,
NtsLegendButton, NtsLet, NtsLinkButton, NtsListBox, NtsListboxHiring, NtsMonthDays,
NtsMultiCheckbox, NtsMultilineEditor, NtsMultiFileUpload, NtsNotification, NtsNumberEditor,
NtsPanel, NtsPdfPreview, NtsPrettify, NtsRadioBox, NtsRadioBoxGroup, NtsSearchBox,
NtsSidebar, NtsSortable, NtsSvgIcon, NtsSwapList, NtsSwitchButton, NtsTGrid, NtsTabPanel,
NtsTabRounded, NtsTableButton, NtsTextEditor, NtsTimeEditor, NtsTimeWithDayEditor,
NtsTreeDragDrop, NtsTreeGridView, NtsTreeView, NtsUpDown, NtsUserGuide, NtsWidget,
NtsWidgetContent, NtsWidgetTitle, NtsWizard, UiContents, UiFloating, UiFunctionBar,
UiHeader, UiHeaderMegaMenu, UiKibanLayout, UiMasterLayout, UiMasterNotification, UiPgName,
UiScreenErrorPopup
```

Layout cấp màn (screen-runtime, không nằm trong `registry.ts` ở trên):
```
ScreenLayout, AppPageLayout, AppWorkspaceLayout, AppMasterDetailLayout, AppInquiryLayout,
AppTabbedDetailLayout, AppReportLayout, AppApprovalLayout, AppCompareLayout,
AppMetricStripLayout, AppMetricCard, AppSplitLayout, AppDashboardLayout, AppDashboardTile,
AppFormLayout, AppToolbarLayout, HeaderNavigationMenu
```

## Khi tài liệu này lỗi thời

Component library thay đổi theo code, không theo tài liệu này. Trước khi khẳng định "không có
component nào phù hợp", kiểm tra trực tiếp:
```bash
cat uk.vue/src/main/webapp/vue-ui/src/vue/components/registry.ts
cat uk.vue/src/main/webapp/screen-runtime/src/layout/register-screen-layouts.ts
cat uk.vue/src/main/webapp/screen-runtime/src/layout/financial-layout-guide.ts
```
