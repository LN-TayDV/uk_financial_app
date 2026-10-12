/**
 * SYS102 — Thuế suất mô hình (Model Tax Rates)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/SYS/102/a/sys-102.html
 *
 * Simple static form mock (no i18nData / DomainDataSource script in source).
 * Keys below are derived from visible text; values mirror the HTML defaults.
 */
import { ref, computed } from 'vue';

// ============================================================
// LAYER 1: I18N (derived from visible text — source has no i18nData)
// ============================================================
export const i18n = {
    vi: {
        'SYS102_1': 'Thuế suất mô hình',
        'SYS102_2': 'Thuế suất cho phân tích',
        'SYS102_3': 'Thuế TNDN (%)',
        'SYS102_4': 'Dùng cho WACC: Rd×(1−T) và NPV',
        'SYS102_5': 'Phương pháp VAT',
        'SYS102_6': 'Tham chiếu cho phân tích',
        'SYS102_7': 'Kỳ kê khai VAT',
        'SYS102_8': 'Truy thu khấu trừ',
        'SYS102_9': 'Trực tiếp',
        'SYS102_10': 'Hàng tháng',
        'SYS102_11': 'Hàng quý',
        'SYS102_12': 'Hủy',
        'SYS102_13': 'Lưu thay đổi'
    },
    en: {
        'SYS102_1': 'Model Tax Rates',
        'SYS102_2': 'Tax Rates for Analysis',
        'SYS102_3': 'Corporate Income Tax (%)',
        'SYS102_4': 'Used for WACC: Rd×(1−T) and NPV',
        'SYS102_5': 'VAT Method',
        'SYS102_6': 'Reference for analysis',
        'SYS102_7': 'VAT Filing Period',
        'SYS102_8': 'Deduction Method',
        'SYS102_9': 'Direct Method',
        'SYS102_10': 'Monthly',
        'SYS102_11': 'Quarterly',
        'SYS102_12': 'Cancel',
        'SYS102_13': 'Save Changes'
    }
}

const currentLang = ref<'vi' | 'en'>('vi')

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export type VatMethod = 'DEDUCTION' | 'DIRECT'
export type VatPeriod = 'MONTHLY' | 'QUARTERLY'

export interface TaxRateSettings {
    corporateIncomeTax: number
    vatMethod: VatMethod
    vatPeriod: VatPeriod
}

const DomainDataSource = {
    getTaxRates(): TaxRateSettings {
        return {
            corporateIncomeTax: 20,
            vatMethod: 'DEDUCTION',
            vatPeriod: 'MONTHLY'
        }
    }
}

let original: TaxRateSettings = DomainDataSource.getTaxRates()

// ============================================================
// LAYER 3: FORM STATE & ACTIONS
// ============================================================
export const corporateIncomeTax = ref<number>(original.corporateIncomeTax)
export const vatMethod = ref<VatMethod>(original.vatMethod)
export const vatPeriod = ref<VatPeriod>(original.vatPeriod)

export const vatMethodOptions = computed(() => [
    { value: 'DEDUCTION' as VatMethod, labelKey: 'SYS102_8' },
    { value: 'DIRECT' as VatMethod, labelKey: 'SYS102_9' }
])

export const vatPeriodOptions = computed(() => [
    { value: 'MONTHLY' as VatPeriod, labelKey: 'SYS102_10' },
    { value: 'QUARTERLY' as VatPeriod, labelKey: 'SYS102_11' }
])

export function save() {
    console.log('[Mock] SYS102 tax rates saved:', {
        corporateIncomeTax: corporateIncomeTax.value,
        vatMethod: vatMethod.value,
        vatPeriod: vatPeriod.value
    })
    original = {
        corporateIncomeTax: corporateIncomeTax.value,
        vatMethod: vatMethod.value,
        vatPeriod: vatPeriod.value
    }
}

export function cancel() {
    corporateIncomeTax.value = original.corporateIncomeTax
    vatMethod.value = original.vatMethod
    vatPeriod.value = original.vatPeriod
}
