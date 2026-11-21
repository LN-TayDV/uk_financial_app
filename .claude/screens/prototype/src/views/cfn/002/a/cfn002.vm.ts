import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * CFN-002 — Financial Health (Altman Z / covenant headroom)
 * Evidence labels: FINANCIAL_REFERENCE (Altman Z-Score concept, distress classification);
 * DERIVED (headroom %, zone mapping from Z); MOCK (sample periods/metrics); UNVERIFIED (weights/threshold calibration vs VN firm-specific policy).
 * Source grounding (KB/extracts): Altman-style credit distress framing (academic credit risk); covenant headroom is a financing constraint monitor (corporate finance practice).
 */
export const i18n = {
    vi: {
        'CFN002A_1': 'Đánh giá Sức khỏe Tài chính (Z-Score)',
        'CFN002A_10': 'Thành phần',
        'CFN002A_11': 'Hệ số',
        'CFN002A_12': 'Z-Score',
        'CFN002A_13': 'Giá trị',
        'CFN002A_14': 'Đóng góp',
        'CFN002A_15': 'X1 — Vốn lưu / Tổng tài sản',
        'CFN002A_16': 'X2 — Lợi nhuận giữ lại / Tổng tài sản',
        'CFN002A_17': 'X3 — EBIT / Tổng tài sản',
        'CFN002A_18': 'X4 — Giá trị thị trường / Tổng nợ',
        'CFN002A_19': 'X5 — Doanh thu / Tổng tài sản',
        'CFN002A_2': 'TS Hub',
        'CFN002A_20': 'Bộ trọng số',
        'CFN002A_21': 'Altman gốc',
        'CFN002A_22': 'Điều chỉnh VN',
        'CFN002A_23': 'Dư địa covenant',
        'CFN002A_24': 'Khả năng trả lãi (ICR)',
        'CFN002A_25': 'Nợ / EBITDA',
        'CFN002A_26': 'DSCR',
        'CFN002A_27': 'Nợ ròng / EBITDA',
        'CFN002A_28': 'Ngưỡng',
        'CFN002A_29': '% còn tới ngưỡng',
        'CFN002A_3': 'SET-CFN-02',
        'CFN002A_30': 'Z theo kỳ',
        'CFN002A_31': 'Thiếu chỉ tiêu BCTC cho Z-Score.',
        'CFN002A_32': 'Nháp',
        'CFN002A_33': 'Đang tải...',
        'CFN002A_34': 'Dải kỳ',
        'CFN002A_35': 'Không có dữ liệu',
        'CFN002A_36': 'Đã xảy ra lỗi',
        'CFN002A_37': 'Thử lại',
        'CFN002A_38': 'Đang xuất...',
        'CFN002A_39': 'Đã xuất thành công',
        'CFN002A_4': 'Điểm Z',
        'CFN002A_40': 'Công thức Z-Score',
        'CFN002A_41': 'Thực tế',
        'CFN002A_42': 'Trạng thái',
        'CFN002A_43': 'Nguồn/ghi chú',
        'CFN002A_44': 'MOCK · FINANCIAL_REFERENCE (Altman) · UNVERIFIED (hiệu chỉnh VN)',
        'CFN002A_45': '12 quý',
        'CFN002A_46': '8 quý',
        'CFN002A_47': '4 quý',
        'CFN002A_48': 'Xuất Excel',
        'CFN002A_49': 'Giải thích',
        'CFN002A_5': 'Vùng rủi ro',
        'CFN002A_6': 'An toàn',
        'CFN002A_7': 'Cảnh báo',
        'CFN002A_8': 'Nguy hiểm',
        'CFN002A_9': 'Kỳ'
    },
    en: {
        'CFN002A_1': 'Financial Health Assessment (Z-Score)',
        'CFN002A_10': 'Component',
        'CFN002A_11': 'Coefficient',
        'CFN002A_12': 'Z-Score',
        'CFN002A_13': 'Value',
        'CFN002A_14': 'Contribution',
        'CFN002A_15': 'X1 — WC / Total Assets',
        'CFN002A_16': 'X2 — RE / Total Assets',
        'CFN002A_17': 'X3 — EBIT / Total Assets',
        'CFN002A_18': 'X4 — Market Value / Total Debt',
        'CFN002A_19': 'X5 — Revenue / Total Assets',
        'CFN002A_2': 'TS Hub',
        'CFN002A_20': 'Weight Set',
        'CFN002A_21': 'Original Altman',
        'CFN002A_22': 'VN Adjusted',
        'CFN002A_23': 'Covenant headroom',
        'CFN002A_24': 'Interest Coverage (ICR)',
        'CFN002A_25': 'Debt / EBITDA',
        'CFN002A_26': 'DSCR',
        'CFN002A_27': 'Net Debt / EBITDA',
        'CFN002A_28': 'Threshold',
        'CFN002A_29': '% to threshold',
        'CFN002A_3': 'SET-CFN-02',
        'CFN002A_30': 'Z by Period',
        'CFN002A_31': 'Missing financial statement items for Z-Score.',
        'CFN002A_32': 'Draft',
        'CFN002A_33': 'Loading...',
        'CFN002A_34': 'Period Range',
        'CFN002A_35': 'No data',
        'CFN002A_36': 'Error occurred',
        'CFN002A_37': 'Retry',
        'CFN002A_38': 'Exporting...',
        'CFN002A_39': 'Export successful',
        'CFN002A_4': 'Z Score',
        'CFN002A_40': 'Z-Score Formula',
        'CFN002A_41': 'Actual',
        'CFN002A_42': 'Status',
        'CFN002A_43': 'Source/note',
        'CFN002A_44': 'MOCK · FINANCIAL_REFERENCE (Altman) · UNVERIFIED (VN calibration)',
        'CFN002A_45': '12 Quarters',
        'CFN002A_46': '8 Quarters',
        'CFN002A_47': '4 Quarters',
        'CFN002A_48': 'Export Excel',
        'CFN002A_49': 'Explanation',
        'CFN002A_5': 'Risk Zone',
        'CFN002A_6': 'Safe',
        'CFN002A_7': 'Warning',
        'CFN002A_8': 'Danger',
        'CFN002A_9': 'Period'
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
    {period: 'Q4-2023', zScore: 3.42, x1: 0.35, x2: 0.28, x3: 0.18, x4: 1.85, x5: 0.69, source: 'MOCK/BCTC'},
    {period: 'Q3-2023', zScore: 3.28, x1: 0.32, x2: 0.26, x3: 0.17, x4: 1.72, x5: 0.68, source: 'MOCK/BCTC'},
    {period: 'Q2-2023', zScore: 3.15, x1: 0.30, x2: 0.24, x3: 0.16, x4: 1.65, x5: 0.70, source: 'MOCK/BCTC'},
    {period: 'Q1-2023', zScore: 3.05, x1: 0.28, x2: 0.22, x3: 0.15, x4: 1.58, x5: 0.72, source: 'MOCK/BCTC'},
    {period: 'Q4-2022', zScore: 2.98, x1: 0.25, x2: 0.20, x3: 0.14, x4: 1.52, x5: 0.75, source: 'MOCK/BCTC'},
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

export const covenantRows = ref([
    {bank: 'Vietcombank', metric: 'ICR', actual: 3.2, threshold: 2.0, direction: 'min', source: 'MOCK/Covenant'},
    {bank: 'Vietcombank', metric: 'Debt/EBITDA', actual: 3.5, threshold: 4.0, direction: 'max', source: 'MOCK/Covenant'},
    {bank: 'Vietcombank', metric: 'DSCR', actual: 1.5, threshold: 1.2, direction: 'min', source: 'MOCK/Covenant'},
    {bank: 'BIDV', metric: 'ICR', actual: 2.1, threshold: 2.5, direction: 'min', source: 'MOCK/Covenant'},
    {bank: 'BIDV', metric: 'Net Debt/EBITDA', actual: 4.2, threshold: 4.0, direction: 'max', source: 'MOCK/Covenant'},
])

export function covenantStatus(actual: number, threshold: number, direction: 'min' | 'max'): 'OK' | 'WARNING' | 'BREACH' {
    if (direction === 'min') {
        if (actual < threshold) return 'BREACH'
        if (actual < threshold * 1.2) return 'WARNING'
        return 'OK'
    }
    if (actual > threshold) return 'BREACH'
    if (actual > threshold * 0.9) return 'WARNING'
    return 'OK'
}

export function covenantHeadroomPct(actual: number, threshold: number, direction: 'min' | 'max'): number {
    if (!threshold) return 0
    return direction === 'min' ? ((actual - threshold) / threshold) * 100 : ((threshold - actual) / threshold) * 100
}

export function showToastMsg(msg: string, type: 'success' | 'error' | 'info' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => { showToast.value = false }, 3000)
}

export function fmtNum(n: number, decimals = 2) { return n.toFixed(decimals) }
export function setActiveTab(tab: 'zscore' | 'covenant') { activeTab.value = tab }

export async function exportExcel() {
    showToastMsg(i18n.vi.CFN002_43, 'success')
    await new Promise(r => setTimeout(r, 1000))
    showToastMsg(i18n.vi.CFN002_44, 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 500))
        const hasData = zScoreHistory.value.length > 0
        if (!hasData) {
            screenState.value = 'MISSING_INPUT'
            missingInputMessage.value = i18n.vi.CFN002_37
            return
        }
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = i18n.vi.CFN002_41
    }
}

export function setError(msg: string) { screenState.value = 'ERROR'; errorMessage.value = msg }
export function setEmpty() { screenState.value = 'EMPTY' }



