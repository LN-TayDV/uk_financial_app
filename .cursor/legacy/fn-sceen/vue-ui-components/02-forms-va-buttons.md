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
| `nts-slider` | `NtsSlider` | `modelValue: number, min, max, step, enable, label, showValue, formatValue: (v)=>string` | Kéo real-time (thêm 2026-07-28) — dùng cho khối "thử giả định"/sim-panel; emit `update:modelValue` liên tục + `change` khi thả tay |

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
