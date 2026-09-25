# Form controls & Buttons (`vue-ui/src/vue/controls/forms`, `controls/buttons`)

> SSOT đăng ký toàn cục: `vue-ui/src/vue/components/registry.ts`. Mọi tag dưới đây dùng thẳng
> trong template (`<nts-date-picker ...>`), **không cần import** — đã global-register qua
> `VuePlugin`. Base path: `uk.vue/src/main/webapp/vue-ui/src/vue/`.

## Input / Editor (`controls/forms/`)

| Tag | Component | Props chính | Ghi chú |
|---|---|---|---|
| `nts-text-editor` | `NtsTextEditor` | `modelValue, constraint (string \| {maxLength}), enable, required, readonly, checkInputAny, immediateValidate, error` | Ô nhập 1 dòng, validate qua `constraint` |
| `nts-multiline-editor` | `NtsMultilineEditor` | `modelValue, rows, constraint: {maxLength}, enable, readonly, error` | Textarea |
| `nts-number-editor` | `NtsNumberEditor` | `modelValue, min, max, decimallength, grouplength, symbolChar, symbolPosition, currencyformat, currencyposition, immediateValidate` | Số + định dạng tiền tệ — **dùng cho mọi field tiền/%/số trong màn `fn-*`** |
| `nts-date-picker` | `NtsDatePicker` | `modelValue, type ('dateWeek'\|'yearmonth'\|'year'\|'fiscalYear'\|...), dateFormat, valueFormat, valueType, startDate, endDate, autoHide, pickOnly, fiscalMonthsMode, acceptJapaneseCalendar` | 1 ngày/tháng/năm/năm tài chính |
| `nts-date-range-picker` | `NtsDateRangePicker` | `modelValue: DateRangeModel, maxRange, pickOnly, showNextPrevious, jumpUnit, start, end` | Khoảng ngày |
| `nts-datetime-pair-editor` | `NtsDateTimePairEditor` | `modelValue, enable, required, disabled, startDate, endDate` | Ngày+giờ kết hợp |
| `nts-datetime-pair-range-editor` | `NtsDateTimePairRangeEditor` | `modelValue: DateTimeRange, startName, endName, rangeUnit, maxRange, startDate, endDate` | Khoảng ngày-giờ |
| `nts-time-editor` | `NtsTimeEditor` | `modelValue, width, inputFormat, variant, mode` | Giờ |
| `nts-time-with-day-editor` | `NtsTimeWithDayEditor` | `modelValue: number, minutesPerDay` | Số ngày + giờ:phút (đơn vị phút) |
| `nts-month-days` | `NtsMonthDays` | `modelValue: number, enable, required` | Ngày trong tháng — value = month×100+day |
| `nts-checkbox` | `NtsCheckbox` | `modelValue, name, text, optionText, optionValue, value, readonly, disabled, enable` | 1 checkbox |
| `nts-multi-checkbox` | `NtsMultiCheckbox` | `modelValue: any[], options, optionText, optionValue, enable, error` | Nhóm checkbox |
| `nts-radio-box` | `NtsRadioBox` | `modelValue, name, text, value (bắt buộc), readonly, disabled, enable, textAlign, error` | 1 radio |
| `nts-radio-box-group` | `NtsRadioBoxGroup` | `modelValue, options: RadioOption[], optionsText, optionsValue, direction, switchbox, group, name, error` | Nhóm radio / switchbox |
| `nts-combo-box` | `NtsComboBox` | `modelValue, options, optionsText, optionsValue, columns: ComboColumn[], enable, editable, required, nullText, visibleItemsCount, dropDownAttachedToBody, selectFirstIfNull (mặc định true)` | Select/combo — **dùng cho mọi dropdown lựa chọn** (vd. chọn TT200/TT133, chọn ngành) |
| `nts-color-picker` | `NtsColorPicker` | `modelValue, enable, required, width, name` | Spectrum color picker |
| `nts-form-label` | `NtsFormLabel` | `html, text, constraint, required, enable` | Label chuẩn cho field — luôn dùng thay `<label>` tay |

## Buttons (`controls/buttons/`)

| Tag | Component | Props chính | Ghi chú |
|---|---|---|---|
| `nts-button` | `NtsButton` | `text, variant ('default'\|'primary'\|'danger'\|'transparent'), size ('small'\|'normal'\|'large'\|'x-large'), block, disabled` | Nút hành động thường (native `<button>` + class `_button.scss` có sẵn: proceed/danger/transparent) — **dùng cho mọi nút phụ/action đơn lẻ không phải Lưu chính và không phải điều hướng** (khác `.link` của `nts-button-link` vốn `min-width: 393px`, quá to cho nút phụ) |
| `btn-link`, `nts-button-link` | `NtsButtonLink` | `modelValue, value, text, icon, width, height, disabled, large` | Nút icon/link, hỗ trợ multi-select highlight — quy ước hiện tại: nút **Lưu** chính của mọi màn Setting dùng component này (dù tên là "link") |
| `btn-functional`, `nts-button-functional` | `NtsButtonFunctional` | `items: string[]` → emit `select` | Nút mở dropdown danh sách hành động |
| `dropdown-content` | `NtsDropdownContent` | `items, selectedIndex` → emit `select` | Nội dung dropdown dùng trong `NtsButtonFunctional` (không export riêng) |
| `btn-schedule` | `NtsButtonSchedule` | `modelValue, value, label, text, icon, width, height, enable, disabled` | Nút toggle kiểu lịch |
| `nts-link-button` | `NtsLinkButton` | `jump: {webId, path}, action, plain` | Nút điều hướng thuần |
| `nts-switch-button` | `NtsSwitchButton` | `modelValue, options: RadioOption[], direction` | Bọc `NtsRadioBoxGroup` dạng switchbox |
| `nts-legend-button` | `NtsLegendButton` | `items: LegendItem[], enable` | Mở panel chú giải |
| `nts-table-button` | `NtsTableButton` | `cells: TableButtonCell[], rows, cols, modelValue, width` | Lưới ô nút chọn |
| `nts-up-down` | `NtsUpDown` | `enable, height, tabindex` → emit `moveUp`/`moveDown` | Nút tăng/giảm thứ tự |

Composable đi kèm: `useTableButtonState` (`controls/buttons/useTableButton.ts`) — quản lý state chọn của `NtsTableButton`.

## Quy tắc dùng lại (bắt buộc)

1. **Field ngày** → luôn `nts-date-picker` / `nts-date-range-picker`, không dựng input text + parse tay.
2. **Field số/tiền** → luôn `nts-number-editor` (có sẵn `decimallength`, `symbolChar`, `currencyformat`) — không tự format số bằng JS trong template.
3. **Label field** → luôn `nts-form-label` (có `required` marker + tooltip `constraint` chuẩn), không viết `<label>` tay.
4. **Dropdown/lựa chọn** (chế độ kế toán, ngành, loại NH...) → `nts-combo-box`, không dựng `<select>` HTML.
5. **Validate** → dùng prop `constraint` / `required` / `error` có sẵn trên editor, không viết regex validate riêng trong màn (xem thêm `05-composables-va-services.md` § validation).
6. Comment/label trong `NtsFormLabel`, `NtsComboBox`... hiển thị cho user → qua `viLocale`/i18n BE (xem quy tắc "Người Việt trước tiên" ở `uk.vue/src/main/webapp/vue-ui/CLAUDE.md`), không hard-code chuỗi trong props.
7. **Chọn đúng loại nút:** nút hành động phụ đơn lẻ (tải mẫu, kiểm tra kết nối, tính lại...) → `nts-button`; nút Lưu/submit chính của màn → `nts-button-link` (quy ước hiện có ở mọi màn `b`/`c`); điều hướng sang màn khác → `nts-link-button`. Không dùng `nts-button-link` cho nút phụ — class `.link` có `min-width: 393px`, sẽ chiếm hết hàng.

---

## Pixel-precise form/interaction rules (nghiên cứu 2026-08-02)

> Tổng hợp từ design system uy tín bên ngoài (Material Design 3, Ant Design, Carbon Design
> System — IBM, Fluent UI/Fluent 2, Nielsen Norman Group, WCAG 2.2) để **tham chiếu** khi cần số
> cụ thể (px/ms/hex) mà catalog nội bộ chưa quy định. Đây là **rule đối chiếu**, không phải giá
> trị đã áp cứng vào component `nts-*` hiện có — khi có xung đột với style thực tế của `nts-*`,
> style thực tế (đọc trong `_button.scss`/component source) vẫn là nguồn đúng cho code hiện hành;
> bảng dưới dùng khi thiết kế control mới hoặc khi BA yêu cầu đối chiếu chuẩn ngành. Ghi
> "chưa tìm được nguồn" ở ô nào không tra được số cụ thể — không suy diễn.

### 1. Khoảng cách field-to-field / field-to-label / group-to-group

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Bậc thang spacing (vertical rhythm) | Công thức `y = 8 + 8×n` (8px, 16px, 24px...) | Ant Design dùng bậc 8px làm đơn vị cơ sở cho mọi khoảng cách dọc trong form | [Ant Design — Proximity](https://ant.design/docs/spec/proximity/) |
| Spacing token scale đầy đủ | `spacing-01`=2px … `spacing-05`=16px, `spacing-06`=24px, `spacing-07`=32px, `spacing-08`=40px, `spacing-09`=48px | Carbon dùng token này cho mọi khoảng cách trong form; không có token riêng "field-to-field" | [Carbon — Spacing overview (v10)](https://v10.carbondesignsystem.com/guidelines/spacing/overview/) |
| Khoảng cách dọc giữa các input liên tiếp | 24px (khuyến nghị chính) hoặc 32px (nếu cần thoáng hơn) | Group input độc lập trong 1 form (không cùng 1 field-group) | [Carbon — Forms pattern](https://carbondesignsystem.com/patterns/forms-pattern/) |
| Spacer trước section/nhóm field đầu tiên | 32px nếu input spacing = 24px; 40px nếu input spacing = 32px (tỷ lệ luôn hơn 1 bậc) | Đầu 1 section mới hoặc giữa 2 section trong cùng form | [Carbon — Forms pattern](https://carbondesignsystem.com/patterns/forms-pattern/) |
| Spacer giữa input cuối cùng và nút hành động (Submit/Cancel) | 48px | Cuối form, trước hàng nút Lưu/Hủy | [Carbon — Forms pattern](https://carbondesignsystem.com/patterns/forms-pattern/) |
| Padding label→input (M3, density chuẩn) | Trên label: 16dp · dưới label: 8dp · trên dòng nhập: 8dp · dưới dòng nhập: 8dp | Text field density mặc định (không dense) | [Material Design 3 — Text fields specs](https://m3.material.io/components/text-fields/specs) |
| Padding label→input (M3, density dense) | Trên label: 8dp · dưới label: 4dp · dưới field: 8dp · trên helper text: 4dp | Text field density "dense"/compact | [Material Design 3 — Text fields specs](https://m3.material.io/components/text-fields/specs) |
| Khoảng cách ngang giữa 2 field trên cùng hàng | Chưa tìm được số cụ thể (Ant Design chỉ nói dùng grid, không cho px cố định) | — | [Ant Design — Proximity](https://ant.design/docs/spec/proximity/) |

### 2. Chiều cao input/select/button theo density + touch target

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Text field height (M3) | Normal: 56dp · Dense: 44dp | Mỗi bước giảm density (density scale) trừ thêm 4px | [Material Design 3 — Text fields specs](https://m3.material.io/components/text-fields/specs); [M3 — Density](https://m3.material.io/foundations/layout/understanding-layout/density) |
| Input/field height (Carbon) | Large: 48px · Medium: 40px · Small: 32px | Chọn theo mật độ thông tin của form (dense table-form dùng Small) | [Carbon — Text input usage](https://carbondesignsystem.com/components/text-input/usage/) |
| Textarea height tối thiểu (Carbon) | 40px (2.5rem), không giới hạn max | Multiline field | [Carbon — Text input usage](https://carbondesignsystem.com/components/text-input/usage/) |
| Button height (Ant Design) | Large: 40px · Default: 32px · Small: 24px | Theo `size` prop của `Button` | [Ant Design — Button size demo](https://github.com/ant-design/ant-design/blob/master/components/button/demo/size.md) |
| Button height (Fluent UI) | Large: 40px · Medium (mặc định): 32px | Theo `size` prop | Web search tổng hợp (không fetch được trang gốc nguyên văn) — độ tin cậy trung bình |
| Min touch target (Material Design) | 48dp × 48dp | Mọi control chạm trên mobile/touch | [Material 1 — Accessibility](https://m1.material.io/usability/accessibility.html) |
| Min touch target (Apple HIG) | 44×44 pt | Control trên iOS/macOS touch | Tổng hợp từ khảo sát touch-target (không có trang HIG gốc fetch trực tiếp) |
| Min target size (WCAG 2.2, SC 2.5.8 — AA) | 24×24 CSS px (có thể nhỏ hơn nếu spacing bù đủ tổng vùng chạm) | Web control tối thiểu để đạt AA | Tổng hợp WCAG 2.5.8 qua khảo sát — chưa fetch trực tiếp trang W3C SC 2.5.8, độ tin cậy trung bình |
| Min target size (WCAG 2.2, SC 2.5.5 — AAA) | 44×44 CSS px | Mức AAA (cao hơn AA) | Tổng hợp WCAG 2.5.5 qua khảo sát — độ tin cậy trung bình |

### 3. Vị trí + màu + icon inline validation error

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Vị trí thông báo lỗi | Ngay dưới hoặc cạnh field lỗi (không dùng bản tổng hợp lỗi ở đầu form làm inline) — **không có số px cụ thể trong nguồn** | Validate khi user rời field (blur) hoặc submit | [NN/g — 10 Design Guidelines for Reporting Errors in Forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/) |
| Nền field lỗi | Semitransparent background cùng tông màu đỏ với border/text lỗi — không cho % opacity cụ thể | Field đang ở trạng thái lỗi | [NN/g — Errors in Forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/) |
| Icon lỗi | Đặt bên trái message lỗi hoặc validation summary; có thể pulse/bounce nhẹ trên icon (không animate chữ) | Thông báo lỗi cạnh field hoặc summary đầu form | [NN/g — Errors in Forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/) |
| Màu đỏ lỗi — Material Design 3 | `#B3261E` (token `error`) | Text field error state, error text/icon | Tổng hợp từ M3 baseline error palette (`md_theme_error`) — chưa fetch trực tiếp bảng token gốc, độ tin cậy trung bình |
| Màu đỏ lỗi — Ant Design | `#ff4d4f` (token `colorError`, họ màu "dust red") | `Form.Item` validateStatus="error", border/text input lỗi | [Ant Design — Colors](https://ant.design/docs/spec/colors/) |
| Màu đỏ lỗi — Carbon Design System | `#da1e28` (Red 60, token `support-error`) | Trạng thái lỗi/destructive trong form | Tổng hợp từ Carbon color token audit — chưa fetch trực tiếp trang `elements/color/tokens`, độ tin cậy trung bình |
| Màu đỏ lỗi — Fluent 2 | Chưa tìm được hex cụ thể (`colorPaletteRedForeground1` không fetch được giá trị) | — | — |

### 4. Trạng thái disabled/loading/readonly

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Opacity nội dung disabled (Material Design) | 38% opacity cho content (text/icon) | Mọi control disabled | Tổng hợp M3 state token (on-color 38%) — chưa fetch trực tiếp trang `states.html`, độ tin cậy trung bình |
| Opacity container disabled (Material Design) | 12% opacity cho nền/border/container | Nút hoặc field disabled | Tổng hợp M3 state token (on-color 12%) — cùng nguồn trên, độ tin cậy trung bình |
| Cursor disabled | `cursor: not-allowed` | Button/input disabled — pattern phổ biến trong Ant Design/GitLab UI (không phải spec chính thức Ant Design, ghi nhận qua issue tracker) | Web search tổng hợp — độ tin cậy trung bình, chưa có trang spec chính thức xác nhận |
| Kích thước spinner loading (Ant Design `Spin`) | Small: 14px · Default: 20px · Large: 30px | Chọn theo cấp độ loading: small=loading text, default=loading block/card, large=loading toàn trang | Tổng hợp từ CSS `.ant-spin-dot` font-size — chưa fetch trực tiếp trang doc, độ tin cậy trung bình |
| Overlay khi loading toàn khối | Dimmed overlay + spinner căn giữa | `Spin` bọc quanh 1 block/card đang tải | [Ant Design — Spin](https://ant.design/components/spin/) |
| Readonly styling | Chưa tìm được rule riêng biệt readonly (khác disabled) có số cụ thể trong các nguồn đã tra | — | — |

### 5. Focus order / keyboard navigation / focus ring (WCAG 2.2)

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Độ dày tối thiểu focus indicator | 2 CSS px (perimeter quanh control) | Mọi control nhận focus qua bàn phím | [WCAG 2.2 — Understanding SC 2.4.11/2.4.13 Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) |
| Contrast tối thiểu của focus indicator | ≥ 3:1 giữa pixel focused và unfocused (và giữa indicator với nền liền kề) | Focus ring / outline | [WCAG 2.2 — Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) |
| Diện tích tối thiểu nếu indicator lùi vào trong (inset) | Phải dày hơn 2px nếu không chạm biên control, để tổng diện tích ≥ diện tích perimeter 2px | Custom focus style không ôm sát mép | [WCAG 2.2 — Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html) |
| Offset khuyến nghị (thực hành phổ biến, không phải yêu cầu SC) | `outline-offset: 2px` | Tách focus ring khỏi mép control để dễ nhìn | Tổng hợp thực hành phổ biến (ví dụ `outline: 2px solid #0174FE; outline-offset: 2px`) — không phải giá trị bắt buộc theo WCAG, độ tin cậy trung bình |
| Tab order | Chưa tìm được số cụ thể (nguyên tắc chung: theo thứ tự DOM/visual, không dùng `tabindex` dương tùy tiện) | — | — |

### 6. Nút hành động (primary/secondary/danger) — khoảng cách & thứ tự

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Khoảng cách giữa 2 nút trong 1 group (Carbon) | 16px (nếu không cho nút full-width sát nhau) hoặc 1px border phân cách nếu dùng fluid/full-width button group | Button group 2-3 nút hành động liên quan | [Carbon — Button usage](https://v11.carbondesignsystem.com/components/button/usage/) |
| Số nút tối đa trong 1 group trước khi phải gộp menu | 2-3 nút; nhiều hơn → gộp vào menu button | Hàng nút hành động cuối form/dialog | [Carbon — Button usage](https://v11.carbondesignsystem.com/components/button/usage/) |
| Thứ tự nút — Windows | Affirmative (OK/Lưu) bên **trái**, Cancel bên **phải** | App theo convention Windows | Tổng hợp khảo sát UX platform convention — độ tin cậy trung bình, chưa fetch trực tiếp Microsoft HIG gốc |
| Thứ tự nút — macOS (Apple HIG) | Affirmative (nút khởi tạo hành động) **ngoài cùng bên phải**, Cancel bên **trái** của nó | App theo convention macOS | Tổng hợp khảo sát UX platform convention (Apple HIG) — độ tin cậy trung bình |
| Thứ tự nút — Material Design (Android) | Dismissive (Cancel/Hủy) bên **trái**, Affirmative bên **phải** | Dialog theo Material Design | Tổng hợp khảo sát UX platform convention (Google Material guideline) — độ tin cậy trung bình |
| Khuyến nghị chốt cho web app enterprise | Không có convention "đúng tuyệt đối" — quan trọng là **nhất quán trong toàn app**; phổ biến nhất trên web hiện đại (kể cả Ant Design/Carbon) là affirmative/primary bên phải | Áp dụng cho form/dialog trong `financial-app` — khớp quy ước hiện tại: nút Lưu (`nts-button-link`) luôn đặt bên phải nhóm hành động | [NN/g — OK-Cancel or Cancel-OK?](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/) |

### 7. Convention căn chỉnh số/tiền tệ trong input field (khác cell bảng — xem thêm `03-grid-tree-list.md`)

| Rule | Giá trị | Áp dụng khi nào | Nguồn |
|---|---|---|---|
| Căn lề số trong input | Right-align (căn phải) | Mọi input số/tiền tệ — giúp so sánh cột số dễ hơn | Tổng hợp thực hành chuẩn tài chính/UX (Orbeon, UX Patterns for Developers) — độ tin cậy trung bình, không có 1 spec chính thức duy nhất |
| Căn dấu thập phân | Căn thẳng hàng dấu phân cách thập phân giữa các field tiền tệ cùng cột | Form có nhiều field tiền tệ xếp dọc (bảng nhập liệu tài chính) | Tổng hợp thực hành UX cho dữ liệu tài chính — độ tin cậy trung bình |
| Vị trí ký hiệu tiền tệ | Đặt bên trái ô nhập số (symbol trước, số sau) theo convention phổ biến — khớp với prop `symbolPosition` đã có sẵn ở `nts-number-editor` | Field tiền tệ có prefix currency symbol | Tổng hợp thực hành UX — độ tin cậy trung bình |
| Font số | Khuyến nghị dùng monospace/tabular figures cho cột số để chữ số thẳng hàng theo chiều dọc | Bảng/form có nhiều số xếp cột — bổ sung cho quy tắc căn số ở `03-grid-tree-list.md` | Tổng hợp thực hành UX — độ tin cậy trung bình |
| RTL exception | Không right-align số trong giao diện RTL — theo locale convention | Không áp dụng cho `financial-app` (chỉ VN, LTR) — ghi lại để không áp nhầm nếu tương lai có locale khác | Tổng hợp thực hành UX — độ tin cậy trung bình |

**Ghi chú độ tin cậy:** các dòng đánh dấu "tổng hợp khảo sát/độ tin cậy trung bình" lấy từ kết quả tóm tắt search engine (không fetch trực tiếp được trang gốc do trang render JS hoặc bị cache rỗng khi fetch) — dùng tham khảo, khi cần độ chính xác pixel-level cao hơn (vd. để lock vào design token thật) nên fetch lại trực tiếp trang nguồn hoặc đối chiếu source code design system tại thời điểm dùng.
