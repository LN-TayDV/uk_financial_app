import {currentLang} from '@/composables/useLanguage'

/**
 * SYS106 ViewModel — Chính sách hiển thị (Display policy)
 *
 * Capability: C5 — `DisplayPolicy` (hợp nhất SYS-107 vào màn này — cùng ghi 1 resource `/sys/locale`).
 * Contract:   `GET/PUT /api/v1/sys/locale` → `uk.core/fixtures/api_registry/sys-locale.json`
 *             (`locale, language, dateFormat, numberFormat, currencySymbol, currencyCode`)
 *
 * Quy tắc áp dụng (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS106-01 — `locale` = ISO 639-1 + ISO 3166-1 alpha-2 (`vi-VN`).
 *   - BR-SYS106-04 — dấu thập phân ≠ dấu phân nghìn.
 *   - BR-SYS106-12 — mã ngôn ngữ lowercase, mã quốc gia uppercase.
 *   - BR-SYS106-11 — locale mặc định `vi-VN` không được tắt → khoá ở MVP.
 *   - BR-SYS107-01 — ngôn ngữ khoá ở MVP (fixture: `ERR_LOCALE_LOCKED_P1`).
 *   - BR-SYS107-02 — định dạng ngày khoá `dd/MM/yyyy` ở MVP.
 *
 * ⚠ DOMAIN_GAP-12 — contract chỉ lưu **một** chuỗi `numberFormat` (ví dụ `#.###`),
 *   không có `decimalSeparator` / `thousandSeparator` riêng như domain design.
 *   Xử lý: UI duyợt pattern theo quy tắc tài liệu hoá (xem `parseNumberFormat`),
 *   ghi lại bằng **một** chuỗi duy nhất để không phá contract.
 */

import {computed, reactive, ref} from 'vue'
import {getDisplayPolicy, updateDisplayPolicy} from '@/services/sysApi'

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR'

export interface LocaleForm {
    locale: string
    language: string
    dateFormat: string
    numberFormat: string
    currencySymbol: string
    currencyCode: string
}

export interface FieldError {
    field: string
    message: string
}

export const THOUSANDS_OPTIONS = ['.', ',', ' ', "'"] as const
export const DECIMAL_OPTIONS = [',', '.'] as const

// ============ i18n ============

export const i18n = {
    vi: {
        SYS106_TITLE: 'Chính sách hiển thị',
        SYS106_SUBTITLE: 'Định dạng ngày, số và tiền tệ dùng trên toàn hệ thống',
        SYS106_LOADING: 'Đang tải…',
        SYS106_ERROR: 'Đã xảy ra lỗi',
        SYS106_SAVE: 'Lưu',
        SYS106_CANCEL: 'Hủy',
        SYS106_SECTION_IDENTITY: 'Định danh địa phương',
        SYS106_LOCALE: 'Mã địa phương',
        SYS106_LANGUAGE: 'Ngôn ngữ',
        SYS106_DATE_FORMAT: 'Định dạng ngày',
        SYS106_SECTION_NUMBER: 'Định dạng số',
        SYS106_NUMBER_FORMAT: 'Mẫu định dạng số',
        SYS106_THOUSANDS: 'Dấu phân nghìn',
        SYS106_DECIMAL: 'Dấu thập phân',
        SYS106_SHOW_DECIMAL: 'Hiển thị phần thập phân',
        SYS106_SECTION_CURRENCY: 'Định dạng tiền tệ',
        SYS106_CURRENCY_SYMBOL: 'Ký hiệu tiền tệ',
        SYS106_CURRENCY_CODE: 'Mã tiền tệ (ISO 4217)',
        SYS106_SECTION_PREVIEW: 'Xem trước',
        SYS106_PREVIEW_NUMBER: 'Ví dụ số',
        SYS106_PREVIEW_DATE: 'Ví dụ ngày',
        SYS106_PREVIEW_CURRENCY: 'Ví dụ tiền tệ',
        SYS106_LOCKED: 'Khoá ở MVP',
        SYS106_SAVED: 'Đã lưu chính sách hiển thị',
        SYS106_BROADCAST: 'Các màn hình khác sẽ áp dụng định dạng mới.',
        SYS106_ERROR_RETRY: 'Không lưu được chính sách hiển thị.',
        SYS106_CHANGES_DISCARDED: 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        SYS106_RETRY: 'Thử lại',
        SYS106_HINT: 'Định dạng áp dụng cho mọi báo cáo, bảng và file xuất.',
        SYS106_ERROR_LOCALE: 'Mã địa phương phải có dạng <mã ngôn ngữ>-<MÃ QUỐC GIA>, ví dụ vi-VN.',
        SYS106_ERROR_SEPARATORS: 'Dấu thập phân và dấu phân nghìn phải khác nhau.',
        SYS106_ERROR_CURRENCY_CODE: 'Mã tiền tệ phải là 3 chữ cái theo ISO 4217, ví dụ VND.',
        SYS106_ERROR_SYMBOL: 'Ký hiệu tiền tệ không được để trống.',
        SYS106_ERROR_NUMBER_FORMAT: 'Mẫu định dạng số phải chứa ít nhất một ký tự #.',
        SYS106_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
    },
    en: {
        SYS106_TITLE: 'Display policy',
        SYS106_SUBTITLE: 'Date, number and currency formats used across the system',
        SYS106_LOADING: 'Loading…',
        SYS106_ERROR: 'Something went wrong',
        SYS106_SAVE: 'Save',
        SYS106_CANCEL: 'Cancel',
        SYS106_SECTION_IDENTITY: 'Locale identity',
        SYS106_LOCALE: 'Locale code',
        SYS106_LANGUAGE: 'Language',
        SYS106_DATE_FORMAT: 'Date format',
        SYS106_SECTION_NUMBER: 'Number format',
        SYS106_NUMBER_FORMAT: 'Number pattern',
        SYS106_THOUSANDS: 'Thousand separator',
        SYS106_DECIMAL: 'Decimal separator',
        SYS106_SHOW_DECIMAL: 'Show decimal part',
        SYS106_SECTION_CURRENCY: 'Currency format',
        SYS106_CURRENCY_SYMBOL: 'Currency symbol',
        SYS106_CURRENCY_CODE: 'Currency code (ISO 4217)',
        SYS106_SECTION_PREVIEW: 'Preview',
        SYS106_PREVIEW_NUMBER: 'Number example',
        SYS106_PREVIEW_DATE: 'Date example',
        SYS106_PREVIEW_CURRENCY: 'Currency example',
        SYS106_LOCKED: 'Locked at MVP',
        SYS106_SAVED: 'Display policy saved',
        SYS106_BROADCAST: 'Other screens will apply the new formats.',
        SYS106_ERROR_RETRY: 'Could not save the display policy.',
        SYS106_CHANGES_DISCARDED: 'You have unsaved changes. Discard?',
        SYS106_RETRY: 'Retry',
        SYS106_HINT: 'Formats apply to every report, table and exported file.',
        SYS106_ERROR_LOCALE: 'Locale code must look like <language>-<COUNTRY>, e.g. vi-VN.',
        SYS106_ERROR_SEPARATORS: 'Decimal and thousand separators must differ.',
        SYS106_ERROR_CURRENCY_CODE: 'Currency code must be 3 ISO 4217 letters, e.g. VND.',
        SYS106_ERROR_SYMBOL: 'Currency symbol must not be empty.',
        SYS106_ERROR_NUMBER_FORMAT: 'The number pattern must contain at least one # character.',
        SYS106_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const state = ref<ScreenState>('INITIAL')
export const form = reactive<LocaleForm>({
    locale: '',
    language: '',
    dateFormat: '',
    numberFormat: '',
    currencySymbol: '',
    currencyCode: '',
})
export const original = reactive<LocaleForm>({
    locale: '',
    language: '',
    dateFormat: '',
    numberFormat: '',
    currencySymbol: '',
    currencyCode: '',
})
export const hasChanges = ref(false)
export const fieldErrors = ref<FieldError[]>([])
export const saveError = ref<string | null>(null)
export const loadError = ref<string | null>(null)

/** Phần thập phân có trong pattern hay không (contract chỉ có 1 chuỗi — DOMAIN_GAP-12). */
export const showDecimal = ref(false)
export const thousandsSeparator = ref<string>('.')
export const decimalSeparator = ref<string>(',')

// ============ Computed ============

export const isLoading = computed((): boolean => state.value === 'LOADING')
export const isSaving = computed((): boolean => state.value === 'SAVING')
export const isError = computed((): boolean => state.value === 'ERROR')
export const isSaved = computed((): boolean => state.value === 'SAVED')

export const canSave = computed((): boolean => {
    return (state.value === 'LOADED' || state.value === 'DIRTY') && hasChanges.value
})

export const showSaveOrCancel = computed((): boolean => hasChanges.value)

export const getStateLabel = computed((): string => {
    switch (state.value) {
        case 'LOADING': return t('SYS106_LOADING')
        case 'ERROR': return saveError.value || loadError.value || t('SYS106_ERROR')
        case 'SAVED': return t('SYS106_SAVED')
        default: return ''
    }
})

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

// ============ Pattern helpers ============

const SEPARATORS = ['.', ',', ' ', "'"]

/**
 * Quy tắc đọc pattern (DOMAIN_GAP-12):
 *   1. Ký tự phân cách xuất hiện **đầu tiên trong chuỗi** là **dấu phân nghìn**.
 *   2. Ký tự phân cách khác xuất hiện tiếp theo là **dấu thập phân**.
 *   3. Không có phần thập phân → dấu thập phân mặc định `,` (chuẩn Việt Nam).
 *
 * ⚠ Thứ tự dấu phân cách được xác định theo **vị trí trong chuỗi**, không theo thứ tự
 *   khai báo của `SEPARATORS` — nếu không, `#,###.##` sẽ bị đọc sai (`.` bị hiểu là phân nghìn).
 */
export function parseNumberFormat(pattern: string): {
    thousands: string
    decimal: string
    hasDecimalPart: boolean
} {
    const found: string[] = []
    for (const ch of pattern) {
        if (SEPARATORS.includes(ch) && !found.includes(ch)) {
            found.push(ch)
        }
    }

    if (found.length === 0) {
        return {thousands: '.', decimal: ',', hasDecimalPart: false}
    }

    return {
        thousands: found[0],
        decimal: found[1] ?? ',',
        hasDecimalPart: found.length > 1,
    }
}

/** Dựng lại pattern duy nhất mà contract lưu được. */
export function composeNumberFormat(
    thousands: string,
    decimal: string,
    withDecimalPart: boolean,
): string {
    const intPart = `#${thousands}###`
    return withDecimalPart ? `${intPart}${decimal}##` : intPart
}

// ============ Preview ============

const SAMPLE_NUMBER = 1234567.89
const SAMPLE_DATE = new Date(2026, 9, 20)

export function formatNumber(value: number, thousands: string, decimal: string, withDecimal: boolean): string {
    const fixed = value.toFixed(withDecimal ? 2 : 0)
    const [intPart, fracPart] = fixed.split('.')
    const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousands)
    return withDecimal && fracPart ? `${grouped}${decimal}${fracPart}` : grouped
}

export function formatDate(pattern: string): string {
    const d = SAMPLE_DATE.getDate()
    const m = SAMPLE_DATE.getMonth() + 1
    const y = SAMPLE_DATE.getFullYear()
    return pattern
        .replace('dd', String(d).padStart(2, '0'))
        .replace('MM', String(m).padStart(2, '0'))
        .replace('yyyy', String(y))
}

export const previewNumber = computed((): string =>
    formatNumber(SAMPLE_NUMBER, thousandsSeparator.value, decimalSeparator.value, showDecimal.value),
)

export const previewDate = computed((): string => formatDate(form.dateFormat || 'dd/MM/yyyy'))

export const previewCurrency = computed((): string => {
    const amount = formatNumber(
        SAMPLE_NUMBER,
        thousandsSeparator.value,
        decimalSeparator.value,
        showDecimal.value,
    )
    return `${form.currencySymbol} ${amount}`
})

// ============ Validation ============

export function validateForm(): FieldError[] {
    const errors: FieldError[] = []

    // BR-SYS106-01 / BR-SYS106-12
    if (!/^[a-z]{2,3}-[A-Z]{2}$/.test(form.locale)) {
        errors.push({field: 'locale', message: t('SYS106_ERROR_LOCALE')})
    }

    // BR-SYS106-04
    if (thousandsSeparator.value === decimalSeparator.value) {
        errors.push({field: 'separators', message: t('SYS106_ERROR_SEPARATORS')})
    }

    if (!form.currencySymbol.trim()) {
        errors.push({field: 'currencySymbol', message: t('SYS106_ERROR_SYMBOL')})
    }

    if (!/^[A-Z]{3}$/.test(form.currencyCode)) {
        errors.push({field: 'currencyCode', message: t('SYS106_ERROR_CURRENCY_CODE')})
    }

    if (!form.numberFormat.includes('#')) {
        errors.push({field: 'numberFormat', message: t('SYS106_ERROR_NUMBER_FORMAT')})
    }

    return errors
}

// ============ Actions ============

function assign(target: LocaleForm, source: LocaleForm) {
    Object.assign(target, source)
}

export async function loadData(): Promise<void> {
    state.value = 'LOADING'
    loadError.value = null
    saveError.value = null
    fieldErrors.value = []

    try {
        const res = await getDisplayPolicy()
        assign(form, {
            locale: res.locale,
            language: res.language,
            dateFormat: res.dateFormat,
            numberFormat: res.numberFormat,
            currencySymbol: res.currencySymbol,
            currencyCode: res.currencyCode,
        })
        assign(original, {...form})
        const parsed = parseNumberFormat(res.numberFormat)
        thousandsSeparator.value = parsed.thousands
        decimalSeparator.value = parsed.decimal
        showDecimal.value = parsed.hasDecimalPart
        hasChanges.value = false
        state.value = 'LOADED'
    } catch (e) {
        loadError.value = t('SYS106_ERROR')
        state.value = 'ERROR'
    }
}

export function onFieldChange(): void {
    fieldErrors.value = validateForm()
    hasChanges.value = true
    state.value = 'DIRTY'
}

export function onThousandsChange(value: string): void {
    thousandsSeparator.value = value
    form.numberFormat = composeNumberFormat(value, decimalSeparator.value, showDecimal.value)
    onFieldChange()
}

export function onDecimalChange(value: string): void {
    decimalSeparator.value = value
    form.numberFormat = composeNumberFormat(thousandsSeparator.value, value, showDecimal.value)
    onFieldChange()
}

export function onShowDecimalChange(value: boolean): void {
    showDecimal.value = value
    form.numberFormat = composeNumberFormat(
        thousandsSeparator.value,
        decimalSeparator.value,
        value,
    )
    onFieldChange()
}

export async function onSave(): Promise<boolean> {
    fieldErrors.value = validateForm()
    if (fieldErrors.value.length > 0) {
        state.value = 'ERROR'
        return false
    }

    state.value = 'SAVING'
    saveError.value = null

    try {
        const res = await updateDisplayPolicy({
            locale: form.locale,
            language: form.language,
            dateFormat: form.dateFormat,
            numberFormat: form.numberFormat,
            currencySymbol: form.currencySymbol,
            currencyCode: form.currencyCode,
        })
        assign(form, {
            locale: res.locale,
            language: res.language,
            dateFormat: res.dateFormat,
            numberFormat: res.numberFormat,
            currencySymbol: res.currencySymbol,
            currencyCode: res.currencyCode,
        })
        assign(original, {...form})
        hasChanges.value = false
        state.value = 'SAVED'

        setTimeout(() => {
            if (state.value === 'SAVED') {
                state.value = 'LOADED'
            }
        }, 3000)

        return true
    } catch (e) {
        saveError.value = t('SYS106_ERROR_RETRY')
        state.value = 'ERROR'
        return false
    }
}

export function onCancel(): boolean {
    if (hasChanges.value) {
        const confirmed = confirm(t('SYS106_CHANGES_DISCARDED'))
        if (!confirmed) return false
    }
    assign(form, {...original})
    const parsed = parseNumberFormat(original.numberFormat)
    thousandsSeparator.value = parsed.thousands
    decimalSeparator.value = parsed.decimal
    showDecimal.value = parsed.hasDecimalPart
    hasChanges.value = false
    fieldErrors.value = []
    state.value = 'LOADED'
    return true
}

export async function onRetry(): Promise<void> {
    await loadData()
}
