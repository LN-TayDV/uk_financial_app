import {currentLang} from '@/composables/useLanguage'

import {computed, ref} from 'vue'

// ============================================================
// APA002 — Phải trả & Lịch đến hạn
// ViewModel — Logic & State
// Pattern: SDL-A (Analysis Dashboard) + Schedule Table
// Data Source: .claude/screens/APA/002/a/SPEC.md
// ============================================================

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'APA002A_1': 'Phải trả & Lịch đến hạn',
        'APA002A_10': 'Hợp đồng',
        'APA002A_11': 'Hạn thanh toán',
        'APA002A_12': 'Tính đến ngày',
        'APA002A_13': 'Số tiền',
        'APA002A_14': '% chiết khấu trả sớm',
        'APA002A_15': 'Tiết kiệm được',
        'APA002A_16': 'Lịch thanh toán tuần này',
        'APA002A_17': 'Kỳ',
        'APA002A_18': 'Số ngày phải trả',
        'APA002A_19': 'Thay đổi',
        'APA002A_2': 'Ngày',
        'APA002A_20': 'Cùng kỳ năm ngoái',
        'APA002A_21': 'Đã xác minh',
        'APA002A_22': 'Số ngày phải trả bình quân — 24 tháng',
        'APA002A_23': 'Dải thời gian',
        'APA002A_24': 'Số ngày phải trả bình quân & Nhóm quá hạn',
        'APA002A_25': 'Xuất lịch thanh toán',
        'APA002A_26': 'Đưa vào giả định dòng tiền',
        'APA002A_27': 'Số ngày phải trả bình quân (DPO) là gì?',
        'APA002A_28': 'Xem dữ liệu nguồn',
        'APA002A_29': 'Đang tải dữ liệu…',
        'APA002A_3': 'Tất cả',
        'APA002A_30': 'Không thể tải dữ liệu. Vui lòng thử lại.',
        'APA002A_31': 'Thử lại',
        'APA002A_32': 'Chưa có dữ liệu phải trả.',
        'APA002A_33': 'Không có khoản đến hạn tuần này.',
        'APA002A_34': '24 tháng',
        'APA002A_35': 'Chọn kỳ khác để kiểm tra.',
        'APA002A_36': 'Cùng kỳ năm ngoái',
        'APA002A_37': 'Dữ liệu mới nhất',
        'APA002A_38': 'Dữ liệu cũ hơn 1 ngày',
        'APA002A_39': 'Dữ liệu lỗi thời',
        'APA002A_4': 'Trong hạn',
        'APA002A_40': 'Tạo dữ liệu thất bại',
        'APA002A_41': 'Chưa có dữ liệu',
        'APA002A_42': 'Hóa đơn',
        'APA002A_43': 'Ngày đến hạn',
        'APA002A_44': 'Giải thích DPO',
        'APA002A_45': '12 tháng',
        'APA002A_46': 'Làm mới',
        'APA002A_47': 'Hành động',
        'APA002A_48': 'Lọc theo tuổi nợ',
        'APA002A_49': 'Chiết khấu sớm nếu trả trước',
        'APA002A_5': '1–30 ngày quá hạn',
        'APA002A_50': 'Phải trả trong 7 ngày tới',
        'APA002A_51': 'Snapshot có thể không còn chính xác',
        'APA002A_52': 'CERT: TBD',
        'APA002A_53': 'CERT không phải metric chuẩn AP — đang chờ formal definition',
        'APA002A_54': 'Bộ lọc: ',
        'APA002A_55': 'Tỷ',
        'APA002A_56': 'Tổng phải trả',
        'APA002A_57': 'Triệu',
        'APA002A_58': 'Số ngày phải trả bình quân',
        'APA002A_59': 'Tiết kiệm chiết khấu sớm',
        'APA002A_6': '31–60 ngày quá hạn',
        'APA002A_60': 'Đến hạn trong 7 ngày',
        'APA002A_7': '61–90 ngày quá hạn',
        'APA002A_8': 'Trên 90 ngày quá hạn',
        'APA002A_9': 'Nhà cung cấp'
    },
    en: {
        'APA002A_1': 'Accounts Payable & Aging Schedule',
        'APA002A_10': 'Contract',
        'APA002A_11': 'Due Date',
        'APA002A_12': 'As of Date',
        'APA002A_13': 'Amount',
        'APA002A_14': 'Early Discount %',
        'APA002A_15': 'Savings',
        'APA002A_16': 'Payment Schedule This Week',
        'APA002A_17': 'Period',
        'APA002A_18': 'DPO Days',
        'APA002A_19': 'Change',
        'APA002A_2': 'Days',
        'APA002A_20': 'YoY',
        'APA002A_21': 'Verified',
        'APA002A_22': 'DPO — 24 Months',
        'APA002A_23': 'Period Range',
        'APA002A_24': 'DPO & Aging Buckets',
        'APA002A_25': 'Export Payment Schedule',
        'APA002A_26': 'Feed Cash Flow Forecast',
        'APA002A_27': 'What is DPO?',
        'APA002A_28': 'Open Data Source',
        'APA002A_29': 'Loading data…',
        'APA002A_3': 'All',
        'APA002A_30': 'Cannot load data. Please retry.',
        'APA002A_31': 'Retry',
        'APA002A_32': 'No payable data.',
        'APA002A_33': 'No payments due this week.',
        'APA002A_34': '24 Months',
        'APA002A_35': 'Select different period to check.',
        'APA002A_36': 'YoY',
        'APA002A_37': 'Latest data',
        'APA002A_38': 'Data older than 1 day',
        'APA002A_39': 'Stale data',
        'APA002A_4': 'Current',
        'APA002A_40': 'Data generation failed',
        'APA002A_41': 'No data',
        'APA002A_42': 'Invoice',
        'APA002A_43': 'Due Date',
        'APA002A_44': 'DPO Explanation',
        'APA002A_45': '12 Months',
        'APA002A_46': 'Refresh',
        'APA002A_47': 'Actions',
        'APA002A_48': 'Filter by aging',
        'APA002A_49': 'Early discount if paid sooner',
        'APA002A_5': '1–30 days overdue',
        'APA002A_50': 'Payables due next 7 days',
        'APA002A_51': 'Snapshot may not be accurate',
        'APA002A_52': 'CERT: TBD',
        'APA002A_53': 'CERT not standard AP metric — awaiting formal definition',
        'APA002A_54': 'Filter: ',
        'APA002A_55': 'bn',
        'APA002A_56': 'Total Payable',
        'APA002A_57': 'M',
        'APA002A_58': 'Avg Days Payable',
        'APA002A_59': 'Early Payment Savings',
        'APA002A_6': '31–60 days overdue',
        'APA002A_60': 'Due in 7 days',
        'APA002A_7': '61–90 days overdue',
        'APA002A_8': 'Over 90 days overdue',
        'APA002A_9': 'Supplier'
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR' | 'STALE'
export type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
export type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA'

export interface ScheduleItem {
    id: string
    supplierName: string
    contractId: string | null
    dueDate: string
    amount: number
    earlyDiscountPct: number | null
    savingAmount: number | null
    daysToEarlyDiscount: number | null
    isPastDue: boolean
    bucket: AgingBucket
    dataFreshness: DataFreshness
}

export interface DPOSeriesItem {
    period: string
    dpoDays: number
    deltaVsPreviousMonth: number | null
    deltaVsSameMonthLastYear: number | null
    certStatus: 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD'
}

export interface APBuckets {
    current: number
    pd1_30: number
    pd31_60: number
    pd61_90: number
    pd90p: number
}

export interface KPIs {
    totalPayables: number
    dpo: number
    earlyPaymentSavings: number
    dueIn7Days: number
}

export interface SnapshotInfo {
    asOfDate: string
    generatedAt: string
    dataFreshness: DataFreshness
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
export const snapshotInfo = ref<SnapshotInfo>({
    asOfDate: '30/06/2026',
    generatedAt: '30/06/2026 08:00',
    dataFreshness: 'FRESH',
})

export const kpis = ref<KPIs>({
    totalPayables: 876000000000,
    dpo: 42,
    earlyPaymentSavings: 120000000,
    dueIn7Days: 230000000000,
})

export const agingBuckets = ref<APBuckets>({
    current: 450000000000,
    pd1_30: 200000000000,
    pd31_60: 100000000000,
    pd61_90: 70000000000,
    pd90p: 56000000000,
})

export const scheduleItems = ref<ScheduleItem[]>([
    {
        id: 'SI-001',
        supplierName: 'Nhà cung cấp A',
        contractId: 'CN-001',
        dueDate: '02/07/2026',
        amount: 500000000,
        earlyDiscountPct: 2.0,
        savingAmount: 10000000,
        daysToEarlyDiscount: 3,
        isPastDue: false,
        bucket: 'PD1_30',
        dataFreshness: 'FRESH',
    },
    {
        id: 'SI-002',
        supplierName: 'Nhà cung cấp B',
        contractId: null,
        dueDate: '05/07/2026',
        amount: 300000000,
        earlyDiscountPct: null,
        savingAmount: null,
        daysToEarlyDiscount: null,
        isPastDue: false,
        bucket: 'CURRENT',
        dataFreshness: 'FRESH',
    },
    {
        id: 'SI-003',
        supplierName: 'Nhà cung cấp C',
        contractId: 'CN-003',
        dueDate: '25/06/2026',
        amount: 120000000,
        earlyDiscountPct: 0,
        savingAmount: 0,
        daysToEarlyDiscount: null,
        isPastDue: true,
        bucket: 'PD31_60',
        dataFreshness: 'WARNING',
    },
])

export const dpoSeries = ref<DPOSeriesItem[]>([
    {period: '2025-06', dpoDays: 40, deltaVsPreviousMonth: 1, deltaVsSameMonthLastYear: -2, certStatus: 'VERIFIED'},
    {period: '2025-07', dpoDays: 41, deltaVsPreviousMonth: 1, deltaVsSameMonthLastYear: 0, certStatus: 'PARTIALLY_VERIFIED'},
    {period: '2025-08', dpoDays: 39, deltaVsPreviousMonth: -2, deltaVsSameMonthLastYear: 1, certStatus: 'VERIFIED'},
    {period: '2025-09', dpoDays: 42, deltaVsPreviousMonth: 3, deltaVsSameMonthLastYear: -1, certStatus: 'VERIFIED'},
    {period: '2025-10', dpoDays: 44, deltaVsPreviousMonth: 2, deltaVsSameMonthLastYear: 3, certStatus: 'VERIFIED'},
    {period: '2025-11', dpoDays: 43, deltaVsPreviousMonth: -1, deltaVsSameMonthLastYear: 2, certStatus: 'PARTIALLY_VERIFIED'},
    {period: '2025-12', dpoDays: 41, deltaVsPreviousMonth: -2, deltaVsSameMonthLastYear: 0, certStatus: 'VERIFIED'},
])

export const periodRanges = ref<string[]>(['24 tháng', '12 tháng'])

export const agingChipLabels: Record<AgingBucket, string> = {
    CURRENT: 'Trong hạn',
    PD1_30: '1–30 ngày',
    PD31_60: '31–60 ngày',
    PD61_90: '61–90 ngày',
    PD90P: '>90 ngày',
}

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const screenState = ref<ScreenState>('INITIAL')
export const errorMessage = ref('')
export const selectedBucket = ref<AgingBucket | null>(null)
export const selectedPeriodRange = ref('24 tháng')
export const snapshotDate = ref('30/06/2026')
export const loading = ref(false)

export const filteredSchedule = computed(() => {
    if (!selectedBucket.value) return scheduleItems.value
    return scheduleItems.value.filter(item => item.bucket === selectedBucket.value)
})

export const totalPayablesFormatted = computed(() => {
    const v = kpis.value.totalPayables
    if (v >= 1e9) return `${(v / 1e9).toFixed(1)} Tỷ`
    if (v >= 1e6) return `${(v / 1e6).toFixed(0)} triệu`
    return v.toString()
})

export const dueIn7Formatted = computed(() => {
    const v = kpis.value.dueIn7Days
    if (v >= 1e9) return `${(v / 1e9).toFixed(1)} Tỷ`
    return v.toString()
})

export const earlySavingsFormatted = computed(() => {
    const v = kpis.value.earlyPaymentSavings
    if (v >= 1e9) return `${(v / 1e9).toFixed(1)} Tỷ`
    if (v >= 1e6) return `${(v / 1e6).toFixed(0)} triệu`
    return v.toString()
})

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = ''
    await new Promise(r => setTimeout(r, 500))
    loading.value = false
    const empty = scheduleItems.value.length === 0
    if (empty) {
        screenState.value = 'EMPTY'
        return
    }
    if (snapshotInfo.value.dataFreshness === 'STALE') {
        screenState.value = 'STALE'
    } else {
        screenState.value = 'LOADED'
    }
}

export function selectBucket(bucket: AgingBucket | null) {
    selectedBucket.value = bucket
}

export function selectPeriodRange(range: string) {
    selectedPeriodRange.value = range
    loadData()
}

export function setSnapshotDate(date: string) {
    snapshotDate.value = date
    loadData()
}

export function setError(msg: string) {
    screenState.value = 'ERROR'
    errorMessage.value = msg
    loading.value = false
}

export async function retry() {
    await loadData()
}

export function onExport() {
    // Export schedule to Excel
}

export function onFeedCashFlow() {
    // Feed to CF-02
}

export function onDPOExplain() {
    // Open UID-001 explain panel for DPO
}

export function onOpenDataSource() {
    // Open DATA-04
}

export function getBucketColor(bucket: AgingBucket): string {
    const colors: Record<AgingBucket, string> = {
        CURRENT: '#16a34a',
        PD1_30: '#d97706',
        PD31_60: '#d97706',
        PD61_90: '#dc2626',
        PD90P: '#dc2626',
    }
    return colors[bucket]
}

export function getBucketLabel(bucket: AgingBucket): string {
    return agingChipLabels[bucket]
}

export function getFreshnessBadge(freshness: DataFreshness): string {
    return `freshness--${freshness.toLowerCase()}`
}