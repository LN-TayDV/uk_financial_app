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
        'SYS106A_1': 'Chính sách hiển thị',
        'SYS106A_10': 'Định dạng ngày',
        'SYS106A_11': 'Định dạng số',
        'SYS106A_12': 'Mẫu định dạng số',
        'SYS106A_13': 'Dấu phân nghìn',
        'SYS106A_14': 'Dấu thập phân',
        'SYS106A_15': 'Hiển thị phần thập phân',
        'SYS106A_16': 'Định dạng tiền tệ',
        'SYS106A_17': 'Ký hiệu tiền tệ',
        'SYS106A_18': 'Mã tiền tệ (ISO 4217)',
        'SYS106A_19': 'Xem trước',
        'SYS106A_2': 'Định dạng ngày, số và tiền tệ dùng trên toàn hệ thống',
        'SYS106A_20': 'Ví dụ số',
        'SYS106A_21': 'Ví dụ ngày',
        'SYS106A_22': 'Ví dụ tiền tệ',
        'SYS106A_23': 'Khoá ở MVP',
        'SYS106A_24': 'Đã lưu chính sách hiển thị',
        'SYS106A_25': 'Các màn hình khác sẽ áp dụng định dạng mới.',
        'SYS106A_26': 'Không lưu được chính sách hiển thị.',
        'SYS106A_27': 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        'SYS106A_28': 'Thử lại',
        'SYS106A_29': 'Định dạng áp dụng cho mọi báo cáo, bảng và file xuất.',
        'SYS106A_3': 'Đang tải…',
        'SYS106A_30': 'Mã địa phương phải có dạng <mã ngôn ngữ>-<MÃ QUỐC GIA>, ví dụ vi-VN.',
        'SYS106A_31': 'Dấu thập phân và dấu phân nghìn phải khác nhau.',
        'SYS106A_32': 'Mã tiền tệ phải là 3 chữ cái theo ISO 4217, ví dụ VND.',
        'SYS106A_33': 'Ký hiệu tiền tệ không được để trống.',
        'SYS106A_34': 'Mẫu định dạng số phải chứa ít nhất một ký tự #.',
        'SYS106A_35': 'Dữ liệu mô phỏng theo contract backend (fixture).',
        'SYS106A_4': 'Đã xảy ra lỗi',
        'SYS106A_5': 'Lưu',
        'SYS106A_6': 'Hủy',
        'SYS106A_7': 'Định danh địa phương',
        'SYS106A_8': 'Mã địa phương',
        'SYS106A_9': 'Ngôn ngữ'
    },
    en: {
        'SYS106A_1': 'Display policy',
        'SYS106A_10': 'Date format',
        'SYS106A_11': 'Number format',
        'SYS106A_12': 'Number pattern',
        'SYS106A_13': 'Thousand separator',
        'SYS106A_14': 'Decimal separator',
        'SYS106A_15': 'Show decimal part',
        'SYS106A_16': 'Currency format',
        'SYS106A_17': 'Currency symbol',
        'SYS106A_18': 'Currency code (ISO 4217)',
        'SYS106A_19': 'Preview',
        'SYS106A_2': 'Date, number and currency formats used across the system',
        'SYS106A_20': 'Number example',
        'SYS106A_21': 'Date example',
        'SYS106A_22': 'Currency example',
        'SYS106A_23': 'Locked at MVP',
        'SYS106A_24': 'Display policy saved',
        'SYS106A_25': 'Other screens will apply the new formats.',
        'SYS106A_26': 'Could not save the display policy.',
        'SYS106A_27': 'You have unsaved changes. Discard?',
        'SYS106A_28': 'Retry',
        'SYS106A_29': 'Formats apply to every report, table and exported file.',
        'SYS106A_3': 'Loading…',
        'SYS106A_30': 'Locale code must look like <language>-<COUNTRY>, e.g. vi-VN.',
        'SYS106A_31': 'Decimal and thousand separators must differ.',
        'SYS106A_32': 'Currency code must be 3 ISO 4217 letters, e.g. VND.',
        'SYS106A_33': 'Currency symbol must not be empty.',
        'SYS106A_34': 'The number pattern must contain at least one # character.',
        'SYS106A_35': 'Simulated data following the backend contract (fixture).',
        'SYS106A_4': 'Something went wrong',
        'SYS106A_5': 'Save',
        'SYS106A_6': 'Cancel',
        'SYS106A_7': 'Locale identity',
        'SYS106A_8': 'Locale code',
        'SYS106A_9': 'Language'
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
