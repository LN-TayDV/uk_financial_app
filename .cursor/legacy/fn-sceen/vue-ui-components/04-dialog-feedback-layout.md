# Dialog, Feedback, Layout phụ trợ, Misc (`vue-ui/src/vue/dialog`, `feedback`, `controls/layout`, `controls/misc`, `controls/search`, `layout`)

> Base path: `uk.vue/src/main/webapp/vue-ui/src/vue/`.

## Dialog / Modal / Popup

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `nts-dialog` | `NtsDialog` | Dialog chung (Teleport + overlay) | `modelValue, title, width, modal, error, draggable, closeOnOverlayClick, dialogClass, compose: 'layer'\|'panel'` |
| `nts-modal` | `NtsModal` | Modal lớn, kích thước cố định hơn | `modelValue, title, width, height, modal, draggable, closeOnOverlayClick, dialogClass` |
| `nts-error-dialog` | `NtsErrorDialog` | Bảng liệt kê lỗi validate/nghiệp vụ | `modelValue, errors: ErrorListItemExt[], compose` |

**Service API (không phải component, import trực tiếp):**
- `dialog-service.ts` — API mở dialog cấp cao (export ở package root).
- `popup-service.ts` — `initPopup, showPopup, hidePopup, togglePopup, destroyPopup, openPopup, closeAllPopups` + types `PopupSetting/PopupPosition/PopupOpenOptions`.
- `notice-dialog-fallback.ts` — `showLegacyDialogAlert`, `showLegacyDialogError` (chỉ dùng khi tương thích ngược, không dùng cho code mới).

**Quy tắc:** mở dialog xác nhận/thông báo → dùng `dialog-service`/`popup-service` có sẵn, **không** tự viết `confirm()`/`alert()` JS hay tự dựng overlay bằng CSS.

Xem thêm quy trình modal `@Bean({ registerOnly: true })` + `ScreenModal` ở `uk.vue/src/main/webapp/screen-runtime/CLAUDE.md`.

## Feedback / Thông báo

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `c-error` | `NtsErrorButton` | Nút "có lỗi" mở danh sách lỗi màn/modal | `scope?: ErrorScope` (mặc định lấy từ scope inject) |
| `nts-icon` | `NtsIcon` | Icon theo mã số legacy, URL từ `static-path` | `no, width, height, extension` |
| `svg-icon` | `NtsSvgIcon` | Icon SVG inline theo tên trong registry | `name, size, width, height` — danh sách icon: `feedback/svg-icons.ts` (`SVG_ICONS`) |
| `ui-notification` | `NtsNotification` | Banner thông báo có thể dismiss, nhớ trạng thái qua sessionStorage | `message, storageKey, preview` → emit `hide` |
| `ui-master-notification` | `UiMasterNotification` | Host thông báo toàn app (đặt 1 lần ở layout gốc) | — |

**Quy tắc:** icon mới → kiểm tra `SVG_ICONS` trước, chỉ thêm icon mới khi chưa có sẵn (và thêm đúng vào `svg-icons.ts`, không tạo file icon riêng lẻ trong page).

## Layout phụ trợ trong màn (`controls/layout/`)

> Khác với screen-level layout ở `01-screen-layouts.md` — nhóm này là **khối UI bên trong** 1 content layout (accordion, tab, panel...), không phải khung màn.

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `nts-accordion` + `nts-accordion-item` | `NtsAccordion` / `NtsAccordionItem` | Nhóm section thu gọn/mở rộng | `animate, collapsible, event, header, heightStyle, enable, tabindex` |
| `nts-tab-panel` | `NtsTabPanel` | Tab nội dung trong 1 khối (khác `app-tabbed-detail-layout` cấp màn) | `modelValue, dataSource: TabModel[], direction` |
| `tab-rounded` | `NtsTabRounded` | Tab bo tròn kiểu pill | `modelValue, tabs: RoundedTab[], selectOnHover` |
| `nts-panel` | `NtsPanel` | Panel bên có thể thu gọn (trái/phải/trên/dưới) | `direction: top\|bottom\|left\|right, showIcon, visible, width, height, collapsed` |
| `nts-sidebar` | `NtsSidebar` | Sidebar nhiều tab | `tabs: SidebarTab[]` |
| `nts-wizard` | `NtsWizard` | Wizard nhiều bước | `modelValue: number, steps: WizardStepInput[]` → emit `update:modelValue`, `change` |
| `widget` / `widget-content` / (WidgetTitle không tag) | `NtsWidget` / `NtsWidgetContent` / `NtsWidgetTitle` | Widget dashboard cũ (kiểu KTG) — **ưu tiên `app-dashboard-tile`/`app-metric-card` cho màn mới**, dùng nhóm này chỉ khi bug/port màn cũ | `NtsWidget: title` (slot title+default) · `NtsWidgetContent: minHeight, defaultHeight, src, resizable, fixed, widgetId` · `NtsWidgetTitle: text` |
| `nts-sortable` | `NtsSortable` | Kéo sắp xếp danh sách | `options: NtsSortableBindingValue` |
| `nts-fixed-table` | xem `03-grid-tree-list.md` | — | — |
| `nts-let` | `NtsLet` | Truyền biến scope vào slot con (tương đương `bindingContext.extend` KO) | `bindings: Record<string, any>` (bắt buộc) |

## Misc (`controls/misc/`)

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `nts-file-upload` | `NtsFileUpload` | Upload 1 file | `filename, enable, maxSize, accept, aslink, text, stereoType` |
| `nts-multi-file-upload` | `NtsMultiFileUpload` | Upload nhiều file | `options: NtsMultiFileUploadOptions` |
| `nts-image-editor` | `NtsImageEditor` | Upload + crop/zoom ảnh (Cropper.js) | `modelValue, enable, editable, zoomble, width, height, maxWidth, maxHeight, freeResize, resizeRatio, accept, maxSize` |
| `nts-pdf-preview` | `NtsPdfPreview` | Xem PDF inline | `fileIds, files: PdfPreviewFileSource[], height, width, staticPrefix` |
| `nts-prettify` | `NtsPrettify` | Hiển thị code/markdown có highlight | `content, code, markdown, lang` |
| `nts-help-button` | `NtsHelpButton` | Nút "?" mở popup trợ giúp theo vị trí | `textId, textParams, image, popUpId, position, enable` |
| `nts-user-guide` | `NtsUserGuide` | Callout hướng dẫn thao tác theo target | `target, direction` |
| `nts-function-panel` | `NtsFunctionPanel` | Panel menu chức năng thu gọn | `items/dataSource: FunctionPanelItem[], headerText, width, enable, readonly, open` |
| `nts-charset-setting` | `NtsCharsetSetting` | Radio chọn charset (1/2/3) | `modelValue: number, enable` |

Composable liên quan: `useMultiFileUpload`, `useSingleFileUpload`/`uploadSingleFile` (`controls/misc/fileupload/`), `useImageEditor` (`image-editor/useImageEditor.ts`), `open-pdf-preview-dialog.ts` (mở `NtsPdfPreview` trong dialog).

## Search

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `nts-search-box` | `NtsSearchBox` | Ô tìm kiếm lọc/highlight trên danh sách hoặc grid | `modelValue, searchMode: 'filter'\|'highlight', mode, placeholder, searchText, enable, comId, targetKey, fields, items, childField` |

## App shell (layout cấp toàn ứng dụng — khác `screen-layout` cấp màn)

| Tag | Component | Vai trò |
|---|---|---|
| `ui-master-layout`, `vm` | `UiMasterLayout` | Shell app gốc (header + slot content) — đặt 1 lần ở root, không lặp trong từng màn |
| `ui-header`, `ui-master-header` | `UiHeader` | Header ứng dụng (user/công ty/tên trang, hamburger) |
| `ui-header-mega-menu` | `UiHeaderMegaMenu` | Mega menu điều hướng trong header |
| `ui-function-bar` | `UiFunctionBar` | Thanh chức năng trên/dưới trang, có nút lỗi |
| `ui-contents`, `ui-master-content` | `UiContents` | Vùng nội dung chính, tự tính chiều cao |
| `pg-name` | `UiPgName` | Thanh tiêu đề trang + nút back |
| `ui-floating`, `floating` | `UiFloating` | Container định vị nổi |
| `ui-kiban-layout`, `kb` | `UiKibanLayout` | Layout dạng bảng kiban |
| `ui-screen-error-popup` | `UiScreenErrorPopup` | Popup lỗi toàn màn (teleport) |

**Quy tắc:** nhóm `Ui*` này là hạ tầng app shell — màn nghiệp vụ bình thường **không** cần đụng tới, chỉ `screen-runtime`/bootstrap dùng. Nếu task yêu cầu sửa header/shell, xem `uk.vue/src/main/webapp/screen-runtime/CLAUDE.md` trước.

## Quy tắc dùng lại (bắt buộc)

1. Dialog xác nhận/lỗi → `nts-dialog`/`nts-error-dialog` + `dialog-service`/`popup-service`, không tự chế overlay.
2. Icon → tra `SVG_ICONS` (`feedback/svg-icons.ts`) trước khi thêm icon mới.
3. Block thu gọn/mở rộng, tab nội khối, wizard nhiều bước → dùng đúng component ở bảng "Layout phụ trợ", không tự viết bằng `v-show`/CSS transition tay.
4. `NtsWidget*` chỉ dùng khi port/sửa màn cũ đã dùng pattern này — màn `fn-*` mới ưu tiên `app-dashboard-tile`/`app-metric-card` (xem `01-screen-layouts.md`).
