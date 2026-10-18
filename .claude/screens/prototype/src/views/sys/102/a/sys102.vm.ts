import {currentLang} from '@/composables/useLanguage'

/**
 * SYS102 ViewModel — Thuế suất Mô hình
 */
import {reactive, ref} from 'vue'

// ============ i18n ============
export const i18n = {
    vi: {
        SYS102_1: 'Thuế suất mô hình',
        SYS102_2: 'Thuế suất cho phân tích',
        SYS102_3: 'Thuế TNDN (%)',
        SYS102_4: 'Dùng cho WACC: Rd×(1−T) và NPV',
        SYS102_5: 'Phương pháp VAT',
        SYS102_6: 'Tham chiếu cho phân tích',
        SYS102_7: 'Truy thu khấu trừ',
        SYS102_8: 'Trực tiếp',
        SYS102_9: 'Kỳ kê khai VAT',
        SYS102_10: 'Hàng tháng',
        SYS102_11: 'Hàng quý',
        SYS102_12: 'Lưu thay đổi',
        SYS102_13: 'Hủy',
    },
    en: {
        SYS102_1: 'Tax Rate Model',
        SYS102_2: 'Tax Rate for Analysis',
        SYS102_3: 'Corporate Tax (%)',
        SYS102_4: 'Used for WACC: Rd×(1−T) and NPV',
        SYS102_5: 'VAT Method',
        SYS102_6: 'Reference for analysis',
        SYS102_7: 'Deduction',
        SYS102_8: 'Direct',
        SYS102_9: 'VAT Filing Period',
        SYS102_10: 'Monthly',
        SYS102_11: 'Quarterly',
        SYS102_12: 'Save Changes',
        SYS102_13: 'Cancel',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============
const INITIAL_TAX_RATE = 20
const INITIAL_VAT_METHOD = 'deduction'
const INITIAL_VAT_PERIOD = 'monthly'

export const taxRate = ref(INITIAL_TAX_RATE)
export const vatMethod = ref(INITIAL_VAT_METHOD)
export const vatPeriod = ref(INITIAL_VAT_PERIOD)
export const hasChanges = ref(false)
export const originalData = reactive({
    taxRate: INITIAL_TAX_RATE,
    vatMethod: INITIAL_VAT_METHOD,
    vatPeriod: INITIAL_VAT_PERIOD,
})

// ============ Actions ============
export function onFieldChange() {
    hasChanges.value = true
}

export function onSave(): boolean {
    originalData.taxRate = taxRate.value
    originalData.vatMethod = vatMethod.value
    originalData.vatPeriod = vatPeriod.value
    hasChanges.value = false
    return true
}

export function restoreOriginal() {
    taxRate.value = INITIAL_TAX_RATE
    vatMethod.value = INITIAL_VAT_METHOD
    vatPeriod.value = INITIAL_VAT_PERIOD
    hasChanges.value = false
}


