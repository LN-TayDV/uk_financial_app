# vue-ui component catalog — dùng lại, không tạo mới

> Đóng gói từ `uk.vue/src/main/webapp/vue-ui/src/` (SSOT: `vue/components/registry.ts`) và
> `uk.vue/src/main/webapp/screen-runtime/src/layout/` (SSOT: `register-screen-layouts.ts`,
> `financial-layout-guide.ts`). Đây là tài liệu tra cứu — code thật luôn đúng hơn tài liệu này
> nếu lệch, kiểm tra lại 2 file registry trên trước khi tin tài liệu.

## Luật bắt buộc khi code màn (Coder phase)

1. **Trước khi viết bất kỳ `.vue`/`.vm.ts` nào** — quét file này để tìm component có sẵn khớp nhu cầu.
2. **Không tạo component mới** nếu 1 trong các component/layout liệt kê ở đây đáp ứng được, dù chỉ cần chỉnh nhỏ qua props/slot.
3. **Không import trực tiếp** đường dẫn `.vue` của component `vue-ui` — mọi tag ở nhóm "component" (không phải "layout") đã **đăng ký toàn cục**, dùng thẳng bằng kebab-case tag trong template, không cần `import`.
4. Thấy nhu cầu thật sự chưa có component nào đáp ứng → **dừng, báo user** theo luật "logic/pattern mới" ở `CLAUDE.md` root — không tự viết component mới trong `view/{module}/{screen}/` mà không hỏi.
5. Sửa/thêm component dùng chung → vào đúng `vue-ui/src/vue/**`, đăng ký lại ở `registry.ts` — không tạo bản sao trong `view/`.

## Cấu trúc 2 tầng

```
Tầng 1 — Screen layout (screen-runtime)   → khung màn: shell + content layout
Tầng 2 — UI component (vue-ui)            → control/grid/dialog/... bên trong content layout
```

## Tài liệu chi tiết

| File | Nội dung |
|---|---|
| [01-screen-layouts.md](./01-screen-layouts.md) | `screen-layout` + 16 content layout (`app-page-layout`, `app-dashboard-layout`, ...) + bảng chọn theo nghiệp vụ tài chính (`financial-layout-guide.ts`) + áp dụng cho từng màn `fn-*` |
| [02-forms-va-buttons.md](./02-forms-va-buttons.md) | Input/editor (date, number, text, combo, checkbox, radio...) + buttons |
| [03-grid-tree-list.md](./03-grid-tree-list.md) | `NtsGrid`/`NtsTGrid`/`NtsGridList`, cell renderer, tree, list, fixed-table |
| [04-dialog-feedback-layout.md](./04-dialog-feedback-layout.md) | Dialog/modal/popup, feedback/icon/notification, accordion/tab/panel/wizard/widget, upload/image/pdf/help/search, app shell |
| [05-composables-va-services.md](./05-composables-va-services.md) | `useAjax`, `useI18nText`, `useErrors`, validator factory, directives — dùng thay vì tự viết logic |
| [06-program-manager-registration.md](./06-program-manager-registration.md) | **Khác chủ đề 01-05/07** (không phải Vue component) — đăng ký màn vào menu điều hướng: `ProgramIdConsts` → `ProgramsManager` → `ProgramSubGroup` → `ProgramGroup` → `ProgramMaster` (Java, `uk.com.web`). Đọc khi màn mới cần hiện trên header menu |
| [07-financial-dashboard-visual-patterns.md](./07-financial-dashboard-visual-patterns.md) | Pattern trực quan hóa cho màn dashboard/tổng quan: cấu trúc KPI card, tone màu (SSOT từ `app-layout-patterns.scss`), chọn dạng biểu đồ theo câu chuyện dữ liệu tài chính |

## Bảng tra cực nhanh — theo nhu cầu

| Cần gì | Dùng gì | File chi tiết |
|---|---|---|
| Khung màn mới | `screen-layout` + 1 content layout | 01 |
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
| Kéo real-time (thử giả định) | `nts-slider` (thêm 2026-07-28) | 02 |
| Label field | `nts-form-label` | 02 |
| Nút hành động thường (không link/toggle) | `nts-button` | 02 |
| Nút hành động/link | `nts-button-link`, `nts-link-button`, `nts-button-functional` | 02 |
| Bảng dữ liệu | `nts-grid` (mặc định) → `nts-t-grid` (nâng cao) | 03 |
| Cây thư mục/phân cấp | `nts-tree-view`, `nts-tree-grid-view` | 03 |
| List chọn 2 cột hoán đổi | `nts-swap-list` | 03 |
| Dialog xác nhận/lỗi | `nts-dialog`, `nts-error-dialog` + `dialog-service`/`popup-service` | 04 |
| Toast/banner thông báo | `ui-notification` | 04 |
| Icon | `nts-icon`/`svg-icon` (tra `SVG_ICONS` trước) | 04 |
| Accordion/Tab nội khối/Wizard | `nts-accordion`, `nts-tab-panel`, `nts-wizard` | 04 |
| Upload file/ảnh/PDF preview | `nts-file-upload`, `nts-image-editor`, `nts-pdf-preview` | 04 |
| Ô tìm kiếm/lọc | `nts-search-box` | 04 |
| Biểu đồ (bar/line/pie/gauge/radar) | `nts-chart` (wrapper ECharts, thêm 2026-07-28) | 07 §4.1 |
| Gọi API | `useAjax` | 05 |
| Chữ hiển thị (i18n) | `useI18nText` / `viLocale` | 05 |
| Quản lý lỗi validate | `useErrors` + `constraint` | 05 |
| Click ra ngoài đóng dropdown | `useClickOutside` | 05 |

## Danh sách đầy đủ export component (từ `registry.ts`, để grep nhanh)

```
NtsAccordion, NtsAccordionItem, NtsButton, NtsButtonFunctional, NtsButtonLink, NtsButtonSchedule,
NtsCharsetSetting, NtsChart, NtsCheckbox, NtsColorPicker, NtsComboBox, NtsDatePicker,
NtsDateRangePicker, NtsDateTimePairEditor, NtsDateTimePairRangeEditor, NtsDialog, NtsModal,
NtsErrorButton, NtsErrorDialog, NtsFileUpload, NtsFixedTable, NtsFormLabel,
NtsFunctionPanel, NtsGrid, NtsGridList, NtsHelpButton, NtsIcon, NtsImageEditor,
NtsLegendButton, NtsLet, NtsLinkButton, NtsListBox, NtsListboxHiring, NtsMonthDays,
NtsMultiCheckbox, NtsMultilineEditor, NtsMultiFileUpload, NtsNotification, NtsNumberEditor,
NtsPanel, NtsPdfPreview, NtsPrettify, NtsRadioBox, NtsRadioBoxGroup, NtsSearchBox,
NtsSidebar, NtsSlider, NtsSortable, NtsSvgIcon, NtsSwapList, NtsSwitchButton, NtsTGrid, NtsTabPanel,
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
