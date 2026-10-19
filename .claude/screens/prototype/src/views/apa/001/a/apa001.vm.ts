import { currentLang, setLanguage } from '@/composables/useLanguage'
import { computed, reactive, ref } from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        // Page
        'APA001_1': 'Phải thu & Tuổi nợ',
        'APA001_2': 'Ngày snapshot',
        'APA001_3': 'Dải',
        'APA001_4': 'Dải DSO',
        'APA001_5': 'Tổng phải thu',
        'APA001_6': 'Tỷ lệ quá hạn',
        'APA001_7': 'Kỳ thu tiền BQ',
        'APA001_8': 'Chu kỳ tiền mặt',
        'APA001_9': 'tỷ VND',
        'APA001_10': '%',
        'APA001_11': 'ngày',
        'APA001_12': 'Tất cả',
        'APA001_13': 'Trong hạn',
        'APA001_14': '1–30 ngày',
        'APA001_15': '31–60 ngày',
        'APA001_16': '61–90 ngày',
        'APA001_17': '>90 ngày',
        'APA001_18': 'Khách hàng',
        'APA001_19': 'Hóa đơn',
        'APA001_20': 'Ngày phát hành',
        'APA001_21': 'Hạn thanh toán',
        'APA001_22': 'Còn nợ',
        'APA001_23': 'Quá hạn',
        'APA001_24': 'Nhóm tuổi nợ',
        'APA001_25': '% HM',
        'APA001_26': 'Kỳ',
        'APA001_27': 'DSO',
        'APA001_28': 'Δ',
        'APA001_29': 'YoY',
        'APA001_30': 'Đã chứng thực',
        'APA001_31': 'Xuất Excel',
        'APA001_32': 'Lọc quá hạn',
        'APA001_33': 'Mở nguồn dữ liệu',
        'APA001_34': 'Đưa vào kế hoạch dòng tiền',
        'APA001_35': 'Đang tải dữ liệu phải thu...',
        'APA001_36': 'Không thể tải dữ liệu. Thử lại.',
        'APA001_37': 'Chưa nạp phải thu mở.',
        'APA001_38': 'Trong hạn',
        'APA001_39': '1–30 ngày',
        'APA001_40': '31–60 ngày',
        'APA001_41': '61–90 ngày',
        'APA001_42': '>90 ngày',
        'APA001_43': 'Cơ cấu tuổi nợ 5 bucket + DSO 24 tháng',
        'APA001_44': 'DSO thực tế',
        'APA001_45': 'Số ngày phải thu bình quân (DSO) là gì?',
        'APA001_46': 'Cập nhật ngày',
        'APA001_47': 'Lọc',
        'APA001_48': 'Đưa vào CF-02 thu',
        'APA001_49': 'Dữ liệu mới',
        'APA001_50': 'Cùng kỳ năm ngoái',
        'APA001_51': 'DSO (ngày)',
        'APA001_52': 'Số ngày phải thu bình quân',
        // Table
        'APA001_60': 'Số hóa đơn',
        'APA001_61': 'Khách hàng',
        'APA001_62': 'Ngày đáo hạn',
        'APA001_63': 'Số tiền mở',
        'APA001_64': 'Số tiền nợ',
        'APA001_65': 'Ngày quá hạn',
        'APA001_66': 'Tuổi nợ',
        'APA001_70': 'Kỳ',
        'APA001_71': 'AR trung bình',
        'APA001_72': 'DSO',
        'APA001_73': 'Xu hướng',
        'APA001_74': 'ngày',
        'APA001_90': 'Trống',
        'APA001_91': 'Đóng',
        'APA001_92': 'Sửa hóa đơn',
        'APA001_93': 'Xóa hóa đơn',
        // Toast
        'APA001_100': 'Thao tác thành công',
        'APA001_101': 'Số tiền phải lớn hơn 0',
    },
    en: {
        // Page
        'APA001_1': 'AR Aging & Overdue Analysis',
        'APA001_2': 'Snapshot Date',
        'APA001_3': 'Range',
        'APA001_4': 'DSO Range',
        'APA001_5': 'Total Receivables',
        'APA001_6': 'Overdue Rate',
        'APA001_7': 'DSO (Days)',
        'APA001_8': 'Cash Conversion Cycle',
        'APA001_9': 'billion VND',
        'APA001_10': '%',
        'APA001_11': 'days',
        'APA001_12': 'All',
        'APA001_13': 'Current',
        'APA001_14': '1–30 days',
        'APA001_15': '31–60 days',
        'APA001_16': '61–90 days',
        'APA001_17': 'Over 90 days',
        'APA001_18': 'Customer',
        'APA001_19': 'Invoice',
        'APA001_20': 'Issue Date',
        'APA001_21': 'Due Date',
        'APA001_22': 'Open Amount',
        'APA001_23': 'Days Past Due',
        'APA001_24': 'Aging Bucket',
        'APA001_25': 'Credit Util %',
        'APA001_26': 'Period',
        'APA001_27': 'DSO',
        'APA001_28': 'Δ',
        'APA001_29': 'YoY',
        'APA001_30': 'Certified',
        'APA001_31': 'Export Excel',
        'APA001_32': 'Filter Overdue',
        'APA001_33': 'Open Data Source',
        'APA001_34': 'Add to Cash Flow Plan',
        'APA001_35': 'Loading AR aging data...',
        'APA001_36': 'Cannot load data. Retry.',
        'APA001_37': 'No open receivables loaded.',
        'APA001_38': 'Current',
        'APA001_39': '1–30 days',
        'APA001_40': '31–60 days',
        'APA001_41': '61–90 days',
        'APA001_42': 'Over 90 days',
        'APA001_43': 'Aging bucket composition + DSO 24 months',
        'APA001_44': 'Actual DSO',
        'APA001_45': 'What is Days Sales Outstanding (DSO)?',
        'APA001_46': 'Refresh date',
        'APA001_47': 'Filter',
        'APA001_48': 'Add to CF-02 cash flow',
        'APA001_49': 'Data fresh',
        'APA001_50': 'Same period last year',
        'APA001_51': 'DSO (days)',
        'APA001_52': 'Average days to collect receivables',
        // Table
        'APA001_60': 'Invoice No',
        'APA001_61': 'Customer',
        'APA001_62': 'Due Date',
        'APA001_63': 'Open Amount',
        'APA001_64': 'Amount Due',
        'APA001_65': 'Days Past Due',
        'APA001_66': 'Aging Bucket',
        'APA001_70': 'Period',
        'APA001_71': 'Avg AR',
        'APA001_72': 'DSO',
        'APA001_73': 'Trend',
        'APA001_74': 'days',
        'APA001_90': 'Empty',
        'APA001_91': 'Close',
        'APA001_92': 'Edit Invoice',
        'APA001_93': 'Delete Invoice',
        // Toast
        'APA001_100': 'Action succeeded',
        'APA001_101': 'Amount must be greater than 0',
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
    { period: '2025-Q2', dsoDays: 45, deltaVsPrevMonth: '+2', deltaVsLastYear: '-1', certStatus: 'VERIFIED' },
    { period: '2025-Q3', dsoDays: 47, deltaVsPrevMonth: '+2', deltaVsLastYear: '0', certStatus: 'VERIFIED' },
    { period: '2025-Q4', dsoDays: 52, deltaVsPrevMonth: '+5', deltaVsLastYear: '+2', certStatus: 'PENDING' },
]

export function getInvoiceList(query?: { bucket?: string }): Invoice[] {
    let data = [..._mockInvoices]
    if (query?.bucket && query.bucket.length > 0) {
        data = data.filter((r) => r.bucket === query.bucket)
    }
    return data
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
        CURRENT: 'Trong hạn',
        PD1_30: '1–30 ngày',
        PD31_60: '31–60 ngày',
        PD61_90: '61–90 ngày',
        PD90P: 'Trên 90 ngày',
    }
    return labels[bucket] || bucket
}

export const buckets = [
    { id: '', labelKey: 'APA001_12', label: 'Tất cả' },
    { id: 'CURRENT', labelKey: 'APA001_13', label: 'Trong hạn' },
    { id: 'PD1_30', labelKey: 'APA001_14', label: '1–30 ngày' },
    { id: 'PD31_60', labelKey: 'APA001_15', label: '31–60 ngày' },
    { id: 'PD61_90', labelKey: 'APA001_16', label: '61–90 ngày' },
    { id: 'PD90P', labelKey: 'APA001_17', label: 'Trên 90 ngày' },
]

export function bucketCount(bucketId: string): number {
    return getInvoiceList({ bucket: bucketId || undefined }).length
}

// ============================================================
// LAYER 4: Screen State & Actions
// ============================================================
export const loading = ref(false)
export const asOfDate = ref('30/06/2026')
export const dsoRange = ref('24m')
export const bucketFilter = ref('')
export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR'>('LOADED')
export const dataFreshness = ref<'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA'>('FRESH')

export const summary = computed(() => getInvoiceSummary())
export const dsoTrend = computed(() => getDSOTrend())

export const filteredInvoices = computed<Invoice[]>(() => {
    return getInvoiceList({ bucket: bucketFilter.value || undefined })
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

export function filterOverdue(): void {
    bucketFilter.value = ''
    showToast('Đã lọc hóa đơn quá hạn', 'success')
}

export function exportExcel(): void {
    const data = getInvoiceList({ bucket: bucketFilter.value || undefined })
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
    showToast('Đã xuất Excel', 'success')
}

export function explainDso(): void {
    showToast(t('APA001_45'), 'info')
}

export function openSource(): void {
    showToast('Mở nguồn dữ liệu gốc (DATA-04 AR).', 'info')
}

export function goToCashFlow(): void {
    showToast('Điều hướng đến CF-02 kế hoạch dòng tiền.', 'info')
}

// Format helpers
export function formatCurrency(value: number): string {
    return value.toLocaleString('vi-VN')
}

// Navigation context (kept for compatibility)
export function updateCurrentParams(_params: Record<string, string>) {
    // Navigation context update
}