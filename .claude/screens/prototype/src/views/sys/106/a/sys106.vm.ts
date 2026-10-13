import {currentLang} from '@/composables/useLanguage'

/**
 * SYS106 ViewModel — Cài đặt Ngôn ngữ & Địa phương
 * ALGO-SYS106-001: LocaleDataLoad
 * ALGO-SYS106-002: LocaleFormatValidation
 */
import {reactive, ref} from 'vue'

// ============ Types ============
export interface LocaleSettings {
    localeId: string
    dateFormat: { pattern: string }
    decimalSeparator: string
    thousandSeparator: string
    currencySymbol: string
    symbolPosition: string
    decimalPlaces: number
}

export interface ValidationError {
    field: string
    message: string
}

// ============ i18n ============
export const i18n = {
    vi: {
        SYS106_1: 'Cài đặt Ngôn ngữ & Địa phương',
        SYS106_2: 'Trang chủ',
        SYS106_3: 'Cài đặt',
        SYS106_4: 'Ngôn ngữ & Địa phương',
        SYS106_5: 'Định danh địa phương',
        SYS106_6: 'Mã địa phương',
        SYS106_7: 'Ngôn ngữ',
        SYS106_8: 'Quốc gia',
        SYS106_9: 'Tiếng Việt',
        SYS106_10: 'Việt Nam',
        SYS106_11: 'Định dạng ngày',
        SYS106_12: 'Pattern ngày',
        SYS106_13: 'Ví dụ ngày',
        SYS106_14: 'Định dạng số',
        SYS106_15: 'Dấu thập phân',
        SYS106_16: 'Dấu phân nghìn',
        SYS106_17: 'Ví dụ số',
        SYS106_18: 'Định dạng tiền tệ',
        SYS106_19: 'Ký hiệu tiền tệ',
        SYS106_20: 'Vị trí ký hiệu',
        SYS106_21: 'Số thập phân',
        SYS106_22: 'Ví dụ tiền tệ',
        SYS106_23: 'Xem trước',
        SYS106_24: 'Lưu',
        SYS106_25: 'Hủy',
        SYS106_26: 'Dấu thập phân và dấu phân nghìn phải khác nhau',
        SYS106_27: 'Ký hiệu tiền tệ phải là mã ISO 4217 (3 chữ cái)',
        SYS106_28: 'Đã lưu cài đặt ngôn ngữ',
        SYS106_29: 'Không thể lưu cài đặt',
        SYS106_30: 'Dấu phẩy (,)',
        SYS106_31: 'Dấu chấm (.)',
        SYS106_32: 'Dấu cách',
        SYS106_33: 'Trước số tiền',
        SYS106_34: 'Sau số tiền',
    },
    en: {
        SYS106_1: 'Language & Locale Settings',
        SYS106_2: 'Home',
        SYS106_3: 'Settings',
        SYS106_4: 'Language & Locale',
        SYS106_5: 'Locale Identity',
        SYS106_6: 'Locale code',
        SYS106_7: 'Language',
        SYS106_8: 'Country',
        SYS106_9: 'Vietnamese',
        SYS106_10: 'Vietnam',
        SYS106_11: 'Date Format',
        SYS106_12: 'Date pattern',
        SYS106_13: 'Date example',
        SYS106_14: 'Number Format',
        SYS106_15: 'Decimal separator',
        SYS106_16: 'Thousand separator',
        SYS106_17: 'Number example',
        SYS106_18: 'Currency Format',
        SYS106_19: 'Currency symbol',
        SYS106_20: 'Symbol position',
        SYS106_21: 'Decimal places',
        SYS106_22: 'Currency example',
        SYS106_23: 'Preview',
        SYS106_24: 'Save',
        SYS106_25: 'Cancel',
        SYS106_26: 'Decimal and thousand separators must differ',
        SYS106_27: 'Currency symbol must be a valid ISO 4217 code (3 letters)',
        SYS106_28: 'Locale settings saved',
        SYS106_29: 'Cannot save settings',
        SYS106_30: 'Comma (,)',
        SYS106_31: 'Dot (.)',
        SYS106_32: 'Space',
        SYS106_33: 'Before amount',
        SYS106_34: 'After amount',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============
const defaultLocaleData = {
    localeId: 'vi-VN',
    language: 'Tiếng Việt',
    country: 'Việt Nam',
    dateFormat: {pattern: 'dd/MM/yyyy'},
    decimalSeparator: ',',
    thousandSeparator: '.',
    currencySymbol: 'VND',
    symbolPosition: 'before',
    decimalPlaces: 0,
}

export const state = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'EDITING' | 'SAVING' | 'SAVED' | 'ERROR'>('INITIAL')
export const formData = reactive({...defaultLocaleData})
export const originalSettings = reactive({...defaultLocaleData})
export const hasChanges = ref(false)
export const toastVisible = ref(false)
export const errorBannerVisible = ref(false)
export const errorText = ref('')
export const separatorWarning = ref(false)
export const symbolWarning = ref(false)

// Preview state
export const previewNumber = ref('')
export const previewDate = ref('')
export const previewCurrency = ref('')
export const dateExample = ref('')
export const numberExample = ref('')
export const currencyExample = ref('')

// ============ Computed Preview ============
const sampleNumber = 1234567
const sampleDate = new Date(2026, 9, 6)

function formatNumber(num: number, decSep: string, thouSep: string, decPlaces: number): string {
    const numStr = num.toFixed(decPlaces)
    const parts = numStr.split('.')
    const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, thouSep)
    return decPlaces > 0 ? intPart + decSep + parts[1] : intPart
}

function formatDate(pattern: string): string {
    const d = sampleDate.getDate()
    const m = sampleDate.getMonth() + 1
    const y = sampleDate.getFullYear()
    return pattern
        .replace('dd', String(d).padStart(2, '0'))
        .replace('MM', String(m).padStart(2, '0'))
        .replace('yyyy', String(y))
}

function updatePreview() {
    const num = formatNumber(
        sampleNumber,
        formData.decimalSeparator,
        formData.thousandSeparator,
        formData.decimalPlaces
    )
    const date = formatDate(formData.dateFormat.pattern)
    const curr = formData.symbolPosition === 'before'
        ? `${formData.currencySymbol} ${num}`
        : `${num} ${formData.currencySymbol}`

    previewNumber.value = num
    previewDate.value = date
    previewCurrency.value = curr
    dateExample.value = date
    numberExample.value = num
    currencyExample.value = curr
}

// ============ Validation ============
export function validateSettings(): ValidationError[] {
    const errors: ValidationError[] = []

    if (formData.decimalSeparator === formData.thousandSeparator) {
        errors.push({field: 'separator', message: t('SYS106_26')})
    }

    if (!/^[A-Z]{3}$/i.test(formData.currencySymbol)) {
        errors.push({field: 'symbol', message: t('SYS106_27')})
    }

    return errors
}

// ============ Actions ============
export async function loadLocale() {
    state.value = 'LOADING'
    await new Promise(resolve => setTimeout(resolve, 300))

    Object.assign(formData, defaultLocaleData)
    Object.assign(originalSettings, defaultLocaleData)
    updatePreview()
    state.value = 'LOADED'
    hasChanges.value = false
}

export function onFieldChange() {
    state.value = 'EDITING'
    hasChanges.value = true

    const errors = validateSettings()

    separatorWarning.value = errors.some(e => e.field === 'separator')
    symbolWarning.value = errors.some(e => e.field === 'symbol')

    updatePreview()
}

export async function save() {
    const errors = validateSettings()
    if (errors.length > 0) {
        errorText.value = errors[0].message
        errorBannerVisible.value = true
        return false
    }

    errorBannerVisible.value = false
    state.value = 'SAVING'

    await new Promise(resolve => setTimeout(resolve, 500))

    Object.assign(originalSettings, formData)
    hasChanges.value = false
    state.value = 'SAVED'

    toastVisible.value = true
    setTimeout(() => {
        toastVisible.value = false
    }, 3000)

    state.value = 'LOADED'
    return true
}

export function cancel() {
    Object.assign(formData, originalSettings)
    separatorWarning.value = false
    symbolWarning.value = false
    errorBannerVisible.value = false
    updatePreview()
    state.value = 'LOADED'
    hasChanges.value = false
}


