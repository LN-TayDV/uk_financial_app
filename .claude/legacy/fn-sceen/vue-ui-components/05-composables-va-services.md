# Composables & Services — dùng thay vì tự viết logic mới

> Base path: `uk.vue/src/main/webapp/vue-ui/src/`. Đây là các hàm/composable **import trực tiếp**
> (`import {useAjax} from 'vue-ui'` hoặc path cụ thể), khác nhóm component (dùng qua tag toàn cục).

## Gọi API (`request/composables/`)

| Hàm | File | Chữ ký | Dùng khi |
|---|---|---|---|
| `useAjax<T>()` | `useAjax.ts` | `useAjax<T = unknown>()` | **SSOT gọi API trong composable/VM** — luôn dùng thay vì `fetch`/`axios` trực tiếp |
| `ajaxPost<T>(...)` | `useAjax.ts` | hàm async POST độc lập | Gọi 1 lần ngoài composable context |
| `ajaxRequest<T>(req: AjaxRequest)` | `useAjax.ts` | `(req: AjaxRequest) => Promise<T>` | Request tùy chỉnh method/header |
| `useNavigate<TTransfer>()` | `useNavigate.ts` | soft/hard navigate giữa màn | Điều hướng trong app — xem thêm `screen-runtime/CLAUDE.md` § routing |
| `useLocation()` | `useLocation.ts` | đọc location/query hiện tại | Đọc param URL |

**Cấm:** import `useAjax` biến thể khác/tự viết lại wrapper axios — `vue-ui-hygiene.mdc` liệt kê đây là 1 trong các SSOT phải giữ duy nhất.

## i18n / Text (`vue/composables/useI18n.ts`)

| Hàm | Chữ ký | Dùng khi |
|---|---|---|
| `useI18nText(text: I18nInput)` | trả `ComputedRef<string>` | **Mọi chữ hiển thị cho user** trong component — bọc key/chuỗi qua đây thay vì nối chuỗi tay |
| `resolveI18nKey(text)` | `(text) => string` | Lấy key i18n thô |
| `i18n(messageId, ...params)` | `(id, ...params) => string` | Gọi trực tiếp ngoài reactive context |
| `getMessage(messageId, params?)` | `(id, params?) => string` | Lấy message thấp cấp |

Kết hợp với `viLocale` (`vue-ui/src/locale/vi.ts`) theo nguyên tắc "Người Việt trước tiên" — xem `uk.vue/src/main/webapp/vue-ui/CLAUDE.md`.

## Click ngoài / Popper (`vue/composables/`)

| Hàm | File | Dùng khi |
|---|---|---|
| `useClickOutside(...)` | `useClickOutside.ts` | Đóng dropdown/menu khi click ra ngoài — thay cho tự bind `document.addEventListener('click', ...)` |
| `useConstraintPopper(anchorRef)` | `usePopper.ts` | Định vị tooltip/popover theo anchor (Popper.js) |

## Lỗi & Validate

| Hàm | File | Dùng khi |
|---|---|---|
| `useErrors(dialogOptions?)` | `vue/errors/useErrors.ts` | Composable chính quản lý danh sách lỗi màn/dialog — dùng trong mọi ViewModel có validate |
| `useNtsControlError(inputRef)` | `vue/errors/useNtsControlError.ts` | Gắn style lỗi + focus cho 1 control cụ thể |
| `getErrors()` / `setErrors(vm)` | `useErrors.ts` | Truy cập/khởi tạo error state ngoài component |
| `ERROR_SCOPE_KEY` (inject key), `ErrorScope: 'screen'\|'modal'` | `vue/errors/error-scope.ts` | Phân biệt lỗi thuộc màn hay modal — dùng cùng `NtsErrorButton`/`NtsErrorDialog` (xem `04-dialog-feedback-layout.md`) |
| `beginModalErrors` / `endModalErrors` / `openParentErrorDialog` | `vue/errors/modal-error-scope.ts` | Scope lỗi trong modal — dùng khi màn có `ScreenModal` |
| `createEditorValidator(...)` | `vue/validation/editor-validator-factory.ts` | Tạo validator cho `NtsTextEditor`/tương tự theo `constraint` |
| `createNumberEditorValidator(...)` | `vue/validation/number-editor-validator-factory.ts` | Validator riêng cho `NtsNumberEditor` |
| `getConstraint(...)` | `vue/validation/validators.ts` | Lấy constraint registry cơ bản |
| `writeConstraint` / `writeConstraints` / `getConstraintFromContext` | re-export từ `view-context` qua `validation/index.ts` | Ghi/đọc constraint theo context màn — dùng khi field bind theo `constraint: 'tên context'` |

**Quy tắc:** validate field số/text nghiệp vụ (vd. thuế suất phải 0–100%, D/E phải ≥0) → dùng `constraint` + validator factory có sẵn, không viết `if/else` validate rải trong `.vm.ts`.

## Dialog service (message box info/caution/error/confirm)

| Hàm | File | Dùng khi |
|---|---|---|
| `getDialogService()` | `vue/dialog/dialog-service.ts` | Lấy service thật — `.info/.caution/.error/.alertError(messageId)/.confirm(msg)` (confirm trả `Promise<boolean>`) |
| `setDialogService(impl)` | cùng file | Đăng ký implementation — **đã wire sẵn cho production** (2026-07-28) qua `screen-runtime/src/dialog/register-screen-dialog-service.ts`, gọi 1 lần trong `ensureCommonSyncBootstrap()`. Không cần tự gọi lại trong màn `fn-*`. |

Implementation thật dùng `NtsDialog` (import trực tiếp path, không qua tag `<nts-dialog>` — tag đó bị
`mount-screen.ts` alias thành `ScreenDialog` cho mục đích khác: mở 1 màn con làm modal). Host component:
`screen-runtime/src/dialog/ScreenDialogServiceHost.vue`, tự mount cạnh mọi màn (trong `mount-screen.ts`).
**Sau khi sửa gì trong `vue-ui`/`screen-runtime` liên quan service này — nhớ chạy lại
`npm run vite:common`**, vì `nts.uk.vue.web`/`@common/screen` mà mọi `.vm.ts` import đều trỏ tới
`screen-runtime/dist-runtime/common.bundle.js` (artifact đã build sẵn, không phải source trực tiếp).

## Directives toàn cục (`vue/directives/`, đăng ký qua `registerDirectives`)

| Directive | Tương đương KO/jQuery cũ | Dùng khi |
|---|---|---|
| `v-i18n` | `i18n-ko-ext` | Bind text qua i18n trực tiếp trong template |
| `v-draggable` | jQuery UI `.draggable` | Kéo phần tử tự do |
| `v-uk-click` | `click-ko-ext` | Click "an toàn" có debounce mặc định 500ms — dùng thay `@click` khi cần chống double-click (submit, save) |
| `v-sortable` | `ntsSortable` KO binding | Sắp xếp kéo-thả (thường qua `NtsSortable` component hơn là directive trực tiếp) |
| `v-floating` | — | Gắn `.floating-btn` định vị tuyệt đối |
| `v-date` / `v-time` | `date-time-ko-ext` | Bind ngày/giờ thấp cấp (ưu tiên dùng component `NtsDatePicker`/`NtsTimeEditor` trước) |
| `v-mutable` | `mutable-ko-ext` | Toggle disabled theo chế độ edit/dev |
| `v-label-constraint` | — | Tooltip constraint cho `c-form-label` |

**Quy tắc:** ưu tiên dùng **component** (`nts-date-picker`, `nts-sortable`) trước; chỉ dùng directive trần khi cần gắn hành vi lên element không phải component UK.

## Style / Theme (chỉ đọc khi task liên quan theme, không phải use hàng ngày)

`vue/style/load-base-styles.ts`, `style-stack.ts` (`STYLE_CASCADE_ORDER`), `theme-variant.ts` (`applyThemeVariant`, `UK_APP_THEME_NAME`) — hạ tầng nạp CSS/theme. Không tự thêm `<link>` CSS hay `import 'xxx.css'` rải trong page; nếu cần đổi theme/token, sửa ở đây.

## Quy tắc dùng lại (bắt buộc)

1. Gọi API → luôn `useAjax`/`ajaxRequest`, không `fetch` trực tiếp trong `.vm.ts`.
2. Chữ hiển thị → luôn qua `useI18nText`/`viLocale`, không nối chuỗi tay.
3. Lỗi validate → `useErrors` + `constraint` trên editor, không tự quản mảng lỗi riêng trong từng màn.
4. Click ngoài để đóng dropdown/menu tự chế → `useClickOutside`, không tự `addEventListener`.
