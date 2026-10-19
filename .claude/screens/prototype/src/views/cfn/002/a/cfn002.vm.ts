import {currentLang} from '@/composables/useLanguage'

import {computed, ref} from 'vue'

export const i18n = {
    vi: {
        CFN002_1: 'Đánh giá Sức khỏe Tài chính (Z-Score)',
        CFN002_2: 'Z-Score',
        CFN002_3: 'Dư địa covenant',
        CFN002_4: 'Dải kỳ',
        CFN002_5: '12 quý',
        CFN002_6: '8 quý',
        CFN002_7: '4 quý',
        CFN002_8: 'Xuất Excel',
        CFN002_9: 'Giải thích',
        CFN002_10: 'TS Hub',
        CFN002_11: 'SET-CFN-02',
        CFN002_12: 'Điểm Z',
        CFN002_13: 'Vùng rủi ro',
        CFN002_14: 'An toàn',
        CFN002_15: 'Cảnh báo',
        CFN002_16: 'Nguy hiểm',
        CFN002_17: 'Kỳ',
        CFN002_18: 'Thành phần',
        CFN002_19: 'Hệ số',
        CFN002_20: 'Giá trị',
        CFN002_21: 'Đóng góp',
        CFN002_22: 'X1 — Vốn lưu / Tổng tài sản',
        CFN002_23: 'X2 — Lợi nhuận giữ lại / Tổng tài sản',
        CFN002_24: 'X3 — EBIT / Tổng tài sản',
        CFN002_25: 'X4 — Giá trị thị trường / Tổng nợ',
        CFN002_26: 'X5 — Doanh thu / Tổng tài sản',
        CFN002_27: 'Bộ trọng số',
        CFN002_28: 'Altman gốc',
        CFN002_29: 'Điều chỉnh VN',
        CFN002_30: 'Khả năng trả lãi (ICR)',
        CFN002_31: 'Nợ / EBITDA',
        CFN002_32: 'DSCR',
        CFN002_33: 'Nợ ròng / EBITDA',
        CFN002_34: 'Ngưỡng',
        CFN002_35: '% còn tới ngưỡng',
        CFN002_36: 'Z theo kỳ',
        CFN002_37: 'Thiếu chỉ tiêu BCTC cho Z-Score.',
        CFN002_38: 'Nháp',
        CFN002_39: 'Đang tải...',
        CFN002_40: 'Không có dữ liệu',
        CFN002_41: 'Đã xảy ra lỗi',
        CFN002_42: 'Thử lại',
        CFN002_43: 'Đang xuất...',
        CFN002_44: 'Đã xuất thành công',
        CFN002_45: 'Công thức Z-Score',
    },
    en: {
        CFN002_1: 'Financial Health Assessment (Z-Score)',
        CFN002_2: 'Z-Score',
        CFN002_3: 'Covenant headroom',
        CFN002_4: 'Period Range',
        CFN002_5: '12 Quarters',
        CFN002_6: '8 Quarters',
        CFN002_7: '4 Quarters',
        CFN002_8: 'Export Excel',
        CFN002_9: 'Explanation',
        CFN002_10: 'TS Hub',
        CFN002_11: 'SET-CFN-02',
        CFN002_12: 'Z Score',
        CFN002_13: 'Risk Zone',
        CFN002_14: 'Safe',
        CFN002_15: 'Warning',
        CFN002_16: 'Danger',
        CFN002_17: 'Period',
        CFN002_18: 'Component',
        CFN002_19: 'Coefficient',
        CFN002_20: 'Value',
        CFN002_21: 'Contribution',
        CFN002_22: 'X1 — WC / Total Assets',
        CFN002_23: 'X2 — RE / Total Assets',
        CFN002_24: 'X3 — EBIT / Total Assets',
        CFN002_25: 'X4 — Market Value / Total Debt',
        CFN002_26: 'X5 — Revenue / Total Assets',
        CFN002_27: 'Weight Set',
        CFN002_28: 'Original Altman',
        CFN002_29: 'VN Adjusted',
        CFN002_30: 'Interest Coverage (ICR)',
        CFN002_31: 'Debt / EBITDA',
        CFN002_32: 'DSCR',
        CFN002_33: 'Net Debt / EBITDA',
        CFN002_34: 'Threshold',
        CFN002_35: '% to threshold',
        CFN002_36: 'Z by Period',
        CFN002_37: 'Missing financial statement items for Z-Score.',
        CFN002_38: 'Draft',
        CFN002_39: 'Loading...',
        CFN002_40: 'No data',
        CFN002_41: 'Error occurred',
        CFN002_42: 'Retry',
        CFN002_43: 'Exporting...',
        CFN002_44: 'Export successful',
        CFN002_45: 'Z-Score Formula',
    }
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'EMPTY' | 'MISSING_INPUT'>('INITIAL')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error' | 'info'>('success')
export const activeTab = ref<'zscore' | 'covenant'>('zscore')

export const periodRange = ref('12')
export const weightSet = ref('original')

export const currentZScore = ref(3.42)
export const covenantHeadroom = ref(42.8)

export const errorMessage = ref('')
export const missingInputMessage = ref('')

export const zScoreZone = computed(() => {
    if (currentZScore.value >= 2.99) return 'safe'
    if (currentZScore.value >= 1.81) return 'grey'
    return 'danger'
})

export const gaugePointerLeft = computed(() => {
    // Map Z score 0-4 to gauge position 0-100%
    const z = currentZScore.value
    const pct = Math.min(Math.max((z / 4) * 100, 0), 100)
    return `${pct}%`
})

export const zoneText = computed(() => {
    if (currentZScore.value >= 2.99) return 'Vùng An toàn'
    if (currentZScore.value >= 1.81) return 'Vùng Cảnh báo'
    return 'Vùng Nguy hiểm'
})

export function zoneClass(zScore: number): string {
    if (zScore >= 2.99) return 'zone--safe'
    if (zScore >= 1.81) return 'zone--grey'
    return 'zone--danger'
}

export function zoneBadgeClass(zScore: number): string {
    if (zScore >= 2.99) return 'zone-badge--safe'
    if (zScore >= 1.81) return 'zone-badge--grey'
    return 'zone-badge--danger'
}

export function zoneShortText(zScore: number): string {
    if (zScore >= 2.99) return 'SAFE'
    if (zScore >= 1.81) return 'GREY'
    return 'DISTRESS'
}

export const zScoreHistory = ref([
    {period: 'Q4-2023', zScore: 3.42, x1: 0.35, x2: 0.28, x3: 0.18, x4: 1.85, x5: 0.69},
    {period: 'Q3-2023', zScore: 3.28, x1: 0.32, x2: 0.26, x3: 0.17, x4: 1.72, x5: 0.68},
    {period: 'Q2-2023', zScore: 3.15, x1: 0.30, x2: 0.24, x3: 0.16, x4: 1.65, x5: 0.70},
    {period: 'Q1-2023', zScore: 3.05, x1: 0.28, x2: 0.22, x3: 0.15, x4: 1.58, x5: 0.72},
    {period: 'Q4-2022', zScore: 2.98, x1: 0.25, x2: 0.20, x3: 0.14, x4: 1.52, x5: 0.75},
])

export const zComponents = ref([
    {code: 'X1', name: 'X1 — Vốn lưu / Tổng tài sản', weight: 1.2, value: 0.35, contribution: 0.42},
    {code: 'X2', name: 'X2 — LN giữ lại / Tổng tài sản', weight: 1.4, value: 0.28, contribution: 0.39},
    {code: 'X3', name: 'X3 — EBIT / Tổng tài sản', weight: 3.3, value: 0.18, contribution: 0.59},
    {code: 'X4', name: 'X4 — GT thị trường / Tổng nợ', weight: 0.6, value: 1.85, contribution: 1.11},
    {code: 'X5', name: 'X5 — Doanh thu / Tổng tài sản', weight: 1.0, value: 0.69, contribution: 0.69},
])

export const debtMetrics = ref({
    icr: 4.8,
    debtEbitda: 2.1,
    dscr: 1.85,
    netDebtEbitda: 1.45,
})

export const thresholds = ref({
    icr: 1.5,
    debtEbitda: 4.0,
    dscr: 1.0,
    netDebtEbitda: 3.0,
})

export function showToastMsg(msg: string, type: 'success' | 'error' | 'info' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function fmtNum(n: number, decimals = 2) {
    return n.toFixed(decimals)
}

export function setActiveTab(tab: 'zscore' | 'covenant') {
    activeTab.value = tab
}

export async function exportExcel() {
    showToastMsg(i18n.vi.CFN002_43, 'success')
    await new Promise(r => setTimeout(r, 1000))
    showToastMsg(i18n.vi.CFN002_44, 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 500))
        const hasData = true // TODO: replace with real API check
        if (!hasData) {
            screenState.value = 'MISSING_INPUT'
            missingInputMessage.value = i18n.vi.CFN002_37
            return
        }
        screenState.value = 'LOADED'
    } catch (err) {
        screenState.value = 'ERROR'
        errorMessage.value = i18n.vi.CFN002_41
    }
}

export function setError(msg: string) {
    screenState.value = 'ERROR'
    errorMessage.value = msg
}

export function setEmpty() {
    screenState.value = 'EMPTY'
}


