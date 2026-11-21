import { currentLang, setLanguage } from '@/composables/useLanguage'
import { computed, ref } from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'APA001A_1': 'Phải thu & Tuổi nợ',
        'APA001A_10': '1–30 ngày',
        'APA001A_11': '31–60 ngày',
        'APA001A_12': '61–90 ngày',
        'APA001A_13': '>90 ngày',
        'APA001A_14': 'Khách hàng',
        'APA001A_15': 'Hóa đơn',
        'APA001A_16': 'Ngày snapshot',
        'APA001A_17': 'Ngày phát hành',
        'APA001A_18': 'Hạn thanh toán',
        'APA001A_19': 'Còn nợ',
        'APA001A_2': '%',
        'APA001A_20': 'Quá hạn',
        'APA001A_21': 'Nhóm tuổi nợ',
        'APA001A_22': '% HM',
        'APA001A_23': 'Kỳ',
        'APA001A_24': 'DSO',
        'APA001A_25': 'Δ',
        'APA001A_26': 'YoY',
        'APA001A_27': 'Dải',
        'APA001A_28': 'Đã chứng thực',
        'APA001A_29': 'Xuất Excel',
        'APA001A_3': 'Thao tác thành công',
        'APA001A_30': 'Lọc quá hạn',
        'APA001A_31': 'Mở nguồn dữ liệu',
        'APA001A_32': 'Đưa vào kế hoạch dòng tiền',
        'APA001A_33': 'Đang tải dữ liệu phải thu...',
        'APA001A_34': 'Không thể tải dữ liệu. Thử lại.',
        'APA001A_35': 'Chưa nạp phải thu mở.',
        'APA001A_36': 'Trong hạn',
        'APA001A_37': '1–30 ngày',
        'APA001A_38': 'Dải DSO',
        'APA001A_39': '31–60 ngày',
        'APA001A_4': 'Số tiền phải lớn hơn 0',
        'APA001A_40': '61–90 ngày',
        'APA001A_41': '>90 ngày',
        'APA001A_42': 'Cơ cấu tuổi nợ 5 bucket + DSO 24 tháng',
        'APA001A_43': 'DSO thực tế',
        'APA001A_44': 'Số ngày phải thu bình quân (DSO) là gì?',
        'APA001A_45': 'Cập nhật ngày',
        'APA001A_46': 'Lọc',
        'APA001A_47': 'Đưa vào CF-02 thu',
        'APA001A_48': 'Dữ liệu mới',
        'APA001A_49': 'Tổng phải thu',
        'APA001A_5': 'Đã lọc hóa đơn quá hạn',
        'APA001A_50': 'Cùng kỳ năm ngoái',
        'APA001A_51': 'DSO (ngày)',
        'APA001A_52': 'Số ngày phải thu bình quân',
        'APA001A_53': 'Tỷ lệ quá hạn',
        'APA001A_54': 'Số hóa đơn',
        'APA001A_55': 'Khách hàng',
        'APA001A_56': 'Ngày đáo hạn',
        'APA001A_57': 'Số tiền mở',
        'APA001A_58': 'Số tiền nợ',
        'APA001A_59': 'Ngày quá hạn',
        'APA001A_6': 'Đã xuất Excel',
        'APA001A_60': 'Tuổi nợ',
        'APA001A_61': 'Kỳ thu tiền BQ',
        'APA001A_62': 'Kỳ',
        'APA001A_63': 'AR trung bình',
        'APA001A_64': 'DSO',
        'APA001A_65': 'Xu hướng',
        'APA001A_66': 'ngày',
        'APA001A_67': 'Chu kỳ tiền mặt',
        'APA001A_68': 'tỷ VND',
        'APA001A_69': 'Trống',
        'APA001A_7': 'ngày',
        'APA001A_70': 'Đóng',
        'APA001A_71': 'Sửa hóa đơn',
        'APA001A_72': 'Xóa hóa đơn',
        'APA001A_8': 'Tất cả',
        'APA001A_9': 'Trong hạn'
    },
    en: {
        'APA001A_1': 'AR Aging & Overdue Analysis',
        'APA001A_10': '1–30 days',
        'APA001A_11': '31–60 days',
        'APA001A_12': '61–90 days',
        'APA001A_13': 'Over 90 days',
        'APA001A_14': 'Customer',
        'APA001A_15': 'Invoice',
        'APA001A_16': 'Snapshot Date',
        'APA001A_17': 'Issue Date',
        'APA001A_18': 'Due Date',
        'APA001A_19': 'Open Amount',
        'APA001A_2': '%',
        'APA001A_20': 'Days Past Due',
        'APA001A_21': 'Aging Bucket',
        'APA001A_22': 'Credit Util %',
        'APA001A_23': 'Period',
        'APA001A_24': 'DSO',
        'APA001A_25': 'Δ',
        'APA001A_26': 'YoY',
        'APA001A_27': 'Range',
        'APA001A_28': 'Certified',
        'APA001A_29': 'Export Excel',
        'APA001A_3': 'Action succeeded',
        'APA001A_30': 'Filter Overdue',
        'APA001A_31': 'Open Data Source',
        'APA001A_32': 'Add to Cash Flow Plan',
        'APA001A_33': 'Loading AR aging data...',
        'APA001A_34': 'Cannot load data. Retry.',
        'APA001A_35': 'No open receivables loaded.',
        'APA001A_36': 'Current',
        'APA001A_37': '1–30 days',
        'APA001A_38': 'DSO Range',
        'APA001A_39': '31–60 days',
        'APA001A_4': 'Amount must be greater than 0',
        'APA001A_40': '61–90 days',
        'APA001A_41': 'Over 90 days',
        'APA001A_42': 'Aging bucket composition + DSO 24 months',
        'APA001A_43': 'Actual DSO',
        'APA001A_44': 'What is Days Sales Outstanding (DSO)?',
        'APA001A_45': 'Refresh date',
        'APA001A_46': 'Filter',
        'APA001A_47': 'Add to CF-02 cash flow',
        'APA001A_48': 'Data fresh',
        'APA001A_49': 'Total Receivables',
        'APA001A_5': 'Filtered overdue invoices',
        'APA001A_50': 'Same period last year',
        'APA001A_51': 'DSO (days)',
        'APA001A_52': 'Average days to collect receivables',
        'APA001A_53': 'Overdue Rate',
        'APA001A_54': 'Invoice No',
        'APA001A_55': 'Customer',
        'APA001A_56': 'Due Date',
        'APA001A_57': 'Open Amount',
        'APA001A_58': 'Amount Due',
        'APA001A_59': 'Days Past Due',
        'APA001A_6': 'Exported Excel',
        'APA001A_60': 'Aging Bucket',
        'APA001A_61': 'DSO (Days)',
        'APA001A_62': 'Period',
        'APA001A_63': 'Avg AR',
        'APA001A_64': 'DSO',
        'APA001A_65': 'Trend',
        'APA001A_66': 'days',
        'APA001A_67': 'Cash Conversion Cycle',
        'APA001A_68': 'billion VND',
        'APA001A_69': 'Empty',
        'APA001A_7': 'days',
        'APA001A_70': 'Close',
        'APA001A_71': 'Edit Invoice',
        'APA001A_72': 'Delete Invoice',
        'APA001A_8': 'All',
        'APA001A_9': 'Current'
    },
}

export function t(key: string): string {
    const langData = i18n[currentLang.value as 'vi' | 'en'] as Record<string, string>
    return langData?.[key] || key
}

export function toggleLang() {
    setLanguage(currentLang.value === 'vi' ? 'en' : 'vi')
}

// ============================================================
// LAYER 2: Domain Data Source (Mock)
// ============================================================
export interface Invoice {
    id: string
    invoiceNumber: string
    customerName: string
    issueDate: string
    dueDate: string
    openAmount: number
    amountDue: number
    daysPastDue: number
    bucket: 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
    creditLimit: number | null
    creditLimitUtilizationPct: number | null
    creditLimitStatus: 'WITHIN_LIMIT' | 'NEAR_LIMIT' | 'OVER_LIMIT' | 'UNKNOWN'
    snapshotAt: string
    dataFreshness: 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA'
}

export interface ARSummary {
    totalReceivables: number
    overdueRate: number
    dsoDays: number
    cccDays: number
}

export interface DSOPoint {
    period: string
    dsoDays: number
    deltaVsPrevMonth: number | null
    deltaVsLastYear: number | null
    certStatus: 'VERIFIED' | 'PENDING'
}

const _mockInvoices: Invoice[] = [
    {
        id: 'inv-001',
        invoiceNumber: 'INV-2026-001',
        customerName: 'Công ty ABC',
        issueDate: '01/05/2026',
        dueDate: '31/05/2026',
        openAmount: 45000000,
        amountDue: 45000000,
        daysPastDue: 30,
        bucket: 'PD1_30',
        creditLimit: 100000000,
        creditLimitUtilizationPct: 45,
        creditLimitStatus: 'WITHIN_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
    {
        id: 'inv-002',
        invoiceNumber: 'INV-2026-002',
        customerName: 'Công ty XYZ',
        issueDate: '15/04/2026',
        dueDate: '15/05/2026',
        openAmount: 300000000,
        amountDue: 300000000,
        daysPastDue: 46,
        bucket: 'PD31_60',
        creditLimit: 250000000,
        creditLimitUtilizationPct: 120,
        creditLimitStatus: 'OVER_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
    {
        id: 'inv-003',
        invoiceNumber: 'INV-2026-003',
        customerName: 'Công ty MNO',
        issueDate: '28/02/2026',
        dueDate: '30/04/2026',
        openAmount: 800000000,
        amountDue: 800000000,
        daysPastDue: 91,
        bucket: 'PD90P',
        creditLimit: 320000000,
        creditLimitUtilizationPct: 250,
        creditLimitStatus: 'OVER_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
    {
        id: 'inv-004',
        invoiceNumber: 'INV-2026-004',
        customerName: 'Công ty PQR',
        issueDate: '10/05/2026',
        dueDate: '10/06/2026',
        openAmount: 200000000,
        amountDue: 200000000,
        daysPastDue: 0,
        bucket: 'CURRENT',
        creditLimit: 900000000,
        creditLimitUtilizationPct: 22,
        creditLimitStatus: 'WITHIN_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
    {
        id: 'inv-005',
        invoiceNumber: 'INV-2026-005',
        customerName: 'Công ty STU',
        issueDate: '01/06/2026',
        dueDate: '01/07/2026',
        openAmount: 150000000,
        amountDue: 150000000,
        daysPastDue: -30,
        bucket: 'CURRENT',
        creditLimit: 500000000,
        creditLimitUtilizationPct: 30,
        creditLimitStatus: 'WITHIN_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
]

const _mockDSOTrend: DSOPoint[] = [
    { period: '2025-Q2', dsoDays: 45, deltaVsPrevMonth: 2, deltaVsLastYear: -1, certStatus: 'VERIFIED' },
    { period: '2025-Q3', dsoDays: 47, deltaVsPrevMonth: 2, deltaVsLastYear: 0, certStatus: 'VERIFIED' },
    { period: '2025-Q4', dsoDays: 52, deltaVsPrevMonth: 5, deltaVsLastYear: 2, certStatus: 'PENDING' },
]

export function getInvoiceList(query?: { bucket?: string }): Invoice[] {
    let data = [..._mockInvoices]
    if (query?.bucket && query.bucket.length > 0) {
        data = data.filter((r) => r.bucket === query.bucket)
    }
    return data
}

/**
 * BR-010 — "Lọc quá hạn" = multi-select các bucket PD*, BỎ CURRENT.
 * Mảng constant: 4 bucket quá hạn theo tuổi nợ (PD1_30 · PD31_60 · PD61_90 · PD90P).
 * Nguồn: `APA/001/a/domain/design.md` §6.1 BR-010.
 */
export const OVERDUE_BUCKETS: readonly Invoice['bucket'][] = [
    'PD1_30',
    'PD31_60',
    'PD61_90',
    'PD90P',
]

/**
 * Lấy danh sách hóa đơn theo nhiều bucket (multi-select).
 * `buckets` rỗng = không lọc (toàn bộ).
 */
export function getInvoiceListByBuckets(buckets: readonly string[]): Invoice[] {
    if (buckets.length === 0) return [..._mockInvoices]
    const set = new Set(buckets)
    return _mockInvoices.filter((r) => set.has(r.bucket))
}

export function getInvoiceSummary(): ARSummary {
    const data = _mockInvoices
    const totalReceivables = data.reduce((sum, inv) => sum + inv.openAmount, 0)
    const overdueAmount = data.filter((inv) => inv.daysPastDue > 0).reduce((sum, inv) => sum + inv.openAmount, 0)
    const overdueRate = totalReceivables > 0 ? (overdueAmount / totalReceivables) * 100 : 0
    const avgDSO = Math.round(data.reduce((sum, inv) => sum + inv.daysPastDue, 0) / data.length)
    const cccDays = 67 // SPEC wireframe value

    return { totalReceivables, overdueRate, dsoDays: avgDSO, cccDays }
}

export function getDSOTrend(): DSOPoint[] {
    return [..._mockDSOTrend]
}

// ============================================================
// LAYER 3: Bucket label helper
// ============================================================
export function bucketLabel(bucket: string): string {
    const labels: Record<string, string> = {
        CURRENT: t('APA001_13'),
        PD1_30: t('APA001_14'),
        PD31_60: t('APA001_15'),
        PD61_90: t('APA001_16'),
        PD90P: t('APA001_17'),
    }
    return labels[bucket] || bucket
}

export const buckets = [
    { id: '', labelKey: 'APA001_12', label: t('APA001_12') },
    { id: 'CURRENT', labelKey: 'APA001_13', label: t('APA001_13') },
    { id: 'PD1_30', labelKey: 'APA001_14', label: t('APA001_14') },
    { id: 'PD31_60', labelKey: 'APA001_15', label: t('APA001_15') },
    { id: 'PD61_90', labelKey: 'APA001_16', label: t('APA001_16') },
    { id: 'PD90P', labelKey: 'APA001_17', label: t('APA001_17') },
]

/**
 * Đếm số hóa đơn của 1 bucket.
 * Chip "Tất cả" ('') = tổng của phạm vi đang lọc (multi-select hiện hành), nên khi đang lọc
 * thì "Tất cả" hiện tổng của tập đã lọc — nhất quán với BR-010 (multi-select PD*).
 */
export function bucketCount(bucketId: string): number {
    if (bucketId === '') {
        return selectedBuckets.value.length === 0
            ? getInvoiceList().length
            : getInvoiceListByBuckets(selectedBuckets.value).length
    }
    return getInvoiceList({ bucket: bucketId }).length
}

// ============================================================
// LAYER 4: Screen State & Actions
// ============================================================
export const loading = ref(false)
export const asOfDate = ref('30/06/2026')
export const dsoRange = ref('24m')
/**
 * Multi-select bucket filter (BR-010). Trống = không lọc (hiện tất cả, kể cả CURRENT).
 * Trước P9: `bucketFilter: ref('')` (single-select) + "Lọc quá hạn" gộp về '' = hiện TẤT CẢ
 * → sai (Finding UX-APA001-01). P9: "Lọc quá hạn" chọn đúng 4 PD* (OVERDUE_BUCKETS), bỏ CURRENT.
 */
export const selectedBuckets = ref<string[]>([])
export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR'>('LOADED')
export const dataFreshness = ref<'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA'>('FRESH')

export const summary = computed(() => getInvoiceSummary())
export const dsoTrend = computed(() => getDSOTrend())

export const agingDistribution = computed(() => {
    const data = _mockInvoices
    const amounts: Record<string, number> = {
        CURRENT: 0,
        PD1_30: 0,
        PD31_60: 0,
        PD61_90: 0,
        PD90P: 0,
    }
    for (const inv of data) {
        amounts[inv.bucket] = (amounts[inv.bucket] || 0) + inv.openAmount
    }
    return [
        { bucket: 'CURRENT', label: t('APA001_13'), amount: amounts.CURRENT },
        { bucket: 'PD1_30', label: t('APA001_14'), amount: amounts.PD1_30 },
        { bucket: 'PD31_60', label: t('APA001_15'), amount: amounts.PD31_60 },
        { bucket: 'PD61_90', label: t('APA001_16'), amount: amounts.PD61_90 },
        { bucket: 'PD90P', label: t('APA001_17'), amount: amounts.PD90P },
    ]
})

export const filteredInvoices = computed<Invoice[]>(() => {
    return getInvoiceListByBuckets(selectedBuckets.value)
})

export const asOfOptions = computed(() => ['30/06/2026', '31/05/2026', '30/04/2026'])

// Detail panel state
export const selectedInvoiceId = ref<string | null>(null)

export const selectedInvoice = computed<Invoice | undefined>(() => {
    if (!selectedInvoiceId.value) return undefined
    return filteredInvoices.value.find((inv) => inv.id === selectedInvoiceId.value)
})

export function openDetail(id: string): void {
    selectedInvoiceId.value = id
}

export function closeDetail(): void {
    selectedInvoiceId.value = null
}

// Toast state
export const toast = ref<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)

export function showToast(message: string, type: 'success' | 'error' | 'info' = 'success') {
    toast.value = { message, type }
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

export function reloadData(): void {
    screenState.value = 'LOADING'
    setTimeout(() => {
        screenState.value = filteredInvoices.value.length > 0 ? 'LOADED' : 'EMPTY'
    }, 600)
}

export function refreshData(): void {
    reloadData()
}

/**
 * "Lọc quá hạn" — BR-010: chọn đúng 4 bucket PD*, BỎ CURRENT.
 * Trước P9 hàm này set `bucketFilter=''` (= hiện TẤT CẢ) → trả lời sai câu hỏi
 * "quá hạn" (Finding UX-APA001-01, HIGH).
 */
export function filterOverdue(): void {
    selectedBuckets.value = [...OVERDUE_BUCKETS]
    showToast(t('APA001_102'), 'success')
}

/** Bỏ mọi bộ lọc bucket (trả về toàn bộ danh sách). */
export function clearBucketFilter(): void {
    selectedBuckets.value = []
}

/** Toggle 1 bucket trong multi-select (BR-010). */
export function toggleBucket(bucketId: string): void {
    if (bucketId === '') {
        selectedBuckets.value = []
        return
    }
    const idx = selectedBuckets.value.indexOf(bucketId)
    if (idx === -1) {
        selectedBuckets.value = [...selectedBuckets.value, bucketId]
    } else {
        selectedBuckets.value = selectedBuckets.value.filter((b) => b !== bucketId)
    }
}

/** Bucket đang được chọn (dùng cho trạng thái active của chip). */
export function isBucketSelected(bucketId: string): boolean {
    if (bucketId === '') return selectedBuckets.value.length === 0
    return selectedBuckets.value.includes(bucketId)
}

export function exportExcel(): void {
    const data = getInvoiceListByBuckets(selectedBuckets.value)
    const headers = ['Khách hàng', 'Hóa đơn', 'Ngày phát hành', 'Hạn thanh toán', 'Còn nợ', 'Quá hạn', 'Nhóm tuổi nợ', '% HM']
    const rows = data.map((inv) => [
        inv.customerName,
        inv.invoiceNumber,
        inv.issueDate,
        inv.dueDate,
        formatCurrency(inv.openAmount),
        String(inv.daysPastDue > 0 ? inv.daysPastDue : '—'),
        bucketLabel(inv.bucket),
        String(inv.creditLimitUtilizationPct != null ? inv.creditLimitUtilizationPct.toFixed(0) : '—') + '%',
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `tuoi-cong-no-pha-thu-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast(t('APA001_103'), 'success')
}

/**
 * Deep-link helper — dùng global router (`window.__VUE_ROUTER__`, set ở main.ts).
 * KHÔNG dùng `useNavigation()`/`useRouter()` trong @click handler: `inject()` trả
 * `undefined` ngoài setup (vue-router 4) → `router.push` ném lỗi. Xem hom001.vm.ts.
 */
function navigateToRoute(path: string): void {
    const router = (window as unknown as { __VUE_ROUTER__?: { push?: (p: string) => void } }).__VUE_ROUTER__
    router?.push?.(path)
}

/**
 * "? DSO" — giải thích chỉ số (không phải điều hướng).
 * Trước P9: toast hiện *câu hỏi* (APA001_45) → vô nghĩa. P9: hiện *định nghĩa* (APA001_52).
 */
export function explainDso(): void {
    showToast(t('APA001_52'), 'info')
}

/** "Mở nguồn dữ liệu" — deep-link thật tới DATA-04 (UX-APA001-02: trước chỉ toast). */
export function openSource(): void {
    navigateToRoute('/view/dat/004/a')
}

/** "→ CF-02 thu" — deep-link thật tới CF-02 (UX-APA001-02: trước chỉ toast). */
export function goToCashFlow(): void {
    navigateToRoute('/view/cfn/002/a')
}

// Format helpers
export function formatCurrency(value: number): string {
    return value.toLocaleString('vi-VN')
}

// Navigation context (kept for compatibility)
export function updateCurrentParams(_params: Record<string, string>) {
    // Navigation context update
}