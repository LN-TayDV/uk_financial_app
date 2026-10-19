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
        APA002_1: 'Phải trả & Lịch đến hạn',
        APA002_2: 'Tính đến ngày',
        APA002_3: 'Dải thời gian',
        APA002_4: '24 tháng',
        APA002_5: '12 tháng',
        APA002_6: 'Tổng phải trả',
        APA002_7: 'Số ngày phải trả bình quân',
        APA002_8: 'Tiết kiệm chiết khấu sớm',
        APA002_9: 'Đến hạn trong 7 ngày',
        APA002_10: 'Ngày',
        APA002_11: 'Tất cả',
        APA002_12: 'Trong hạn',
        APA002_13: '1–30 ngày quá hạn',
        APA002_14: '31–60 ngày quá hạn',
        APA002_15: '61–90 ngày quá hạn',
        APA002_16: 'Trên 90 ngày quá hạn',
        APA002_17: 'Nhà cung cấp',
        APA002_18: 'Hợp đồng',
        APA002_19: 'Hạn thanh toán',
        APA002_20: 'Số tiền',
        APA002_21: '% chiết khấu trả sớm',
        APA002_22: 'Tiết kiệm được',
        APA002_23: 'Lịch thanh toán tuần này',
        APA002_24: 'Kỳ',
        APA002_25: 'Số ngày phải trả',
        APA002_26: 'Thay đổi',
        APA002_27: 'Cùng kỳ năm ngoái',
        APA002_28: 'Đã xác minh',
        APA002_29: 'Số ngày phải trả bình quân — 24 tháng',
        APA002_30: 'Số ngày phải trả bình quân & Nhóm quá hạn',
        APA002_31: 'Xuất lịch thanh toán',
        APA002_32: 'Đưa vào giả định dòng tiền',
        APA002_33: 'Số ngày phải trả bình quân (DPO) là gì?',
        APA002_34: 'Xem dữ liệu nguồn',
        APA002_35: 'Đang tải dữ liệu…',
        APA002_36: 'Không thể tải dữ liệu. Vui lòng thử lại.',
        APA002_37: 'Thử lại',
        APA002_38: 'Chưa có dữ liệu phải trả.',
        APA002_39: 'Không có khoản đến hạn tuần này.',
        APA002_40: 'Chọn kỳ khác để kiểm tra.',
        APA002_41: 'Cùng kỳ năm ngoái',
        APA002_42: 'Dữ liệu mới nhất',
        APA002_43: 'Dữ liệu cũ hơn 1 ngày',
        APA002_44: 'Dữ liệu lỗi thời',
        APA002_45: 'Tạo dữ liệu thất bại',
        APA002_46: 'Chưa có dữ liệu',
        APA002_47: 'Hóa đơn',
        APA002_48: 'Ngày đến hạn',
        APA002_49: 'Giải thích DPO',
        APA002_50: 'Làm mới',
        APA002_51: 'Hành động',
        APA002_52: 'Lọc theo tuổi nợ',
        APA002_53: 'Chiết khấu sớm nếu trả trước',
        APA002_54: 'Phải trả trong 7 ngày tới',
        APA002_55: 'Snapshot có thể không còn chính xác',
        APA002_56: 'CERT: TBD',
        APA002_57: 'CERT không phải metric chuẩn AP — đang chờ formal definition',
        APA002_58: 'Bộ lọc: ',
        APA002_59: 'Tỷ',
        APA002_60: 'Triệu',
    },
    en: {
        APA002_1: 'Accounts Payable & Aging Schedule',
        APA002_2: 'As of Date',
        APA002_3: 'Period Range',
        APA002_4: '24 Months',
        APA002_5: '12 Months',
        APA002_6: 'Total Payable',
        APA002_7: 'Avg Days Payable',
        APA002_8: 'Early Payment Savings',
        APA002_9: 'Due in 7 days',
        APA002_10: 'Days',
        APA002_11: 'All',
        APA002_12: 'Current',
        APA002_13: '1–30 days overdue',
        APA002_14: '31–60 days overdue',
        APA002_15: '61–90 days overdue',
        APA002_16: 'Over 90 days overdue',
        APA002_17: 'Supplier',
        APA002_18: 'Contract',
        APA002_19: 'Due Date',
        APA002_20: 'Amount',
        APA002_21: 'Early Discount %',
        APA002_22: 'Savings',
        APA002_23: 'Payment Schedule This Week',
        APA002_24: 'Period',
        APA002_25: 'DPO Days',
        APA002_26: 'Change',
        APA002_27: 'YoY',
        APA002_28: 'Verified',
        APA002_29: 'DPO — 24 Months',
        APA002_30: 'DPO & Aging Buckets',
        APA002_31: 'Export Payment Schedule',
        APA002_32: 'Feed Cash Flow Forecast',
        APA002_33: 'What is DPO?',
        APA002_34: 'Open Data Source',
        APA002_35: 'Loading data…',
        APA002_36: 'Cannot load data. Please retry.',
        APA002_37: 'Retry',
        APA002_38: 'No payable data.',
        APA002_39: 'No payments due this week.',
        APA002_40: 'Select different period to check.',
        APA002_41: 'YoY',
        APA002_42: 'Latest data',
        APA002_43: 'Data older than 1 day',
        APA002_44: 'Stale data',
        APA002_45: 'Data generation failed',
        APA002_46: 'No data',
        APA002_47: 'Invoice',
        APA002_48: 'Due Date',
        APA002_49: 'DPO Explanation',
        APA002_50: 'Refresh',
        APA002_51: 'Actions',
        APA002_52: 'Filter by aging',
        APA002_53: 'Early discount if paid sooner',
        APA002_54: 'Payables due next 7 days',
        APA002_55: 'Snapshot may not be accurate',
        APA002_56: 'CERT: TBD',
        APA002_57: 'CERT not standard AP metric — awaiting formal definition',
        APA002_58: 'Filter: ',
        APA002_59: 'bn',
        APA002_60: 'M',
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