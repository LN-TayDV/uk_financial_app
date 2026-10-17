import {currentLang, setLanguage} from '@/composables/useLanguage'
import {useNavigationContext} from '@/composables/useNavigationContext'

/**
 * APA001 - Báo cáo tuổi công nợ phải thu (AR Aging Analysis)
 * ViewModel - Logic & State
 * Data Source: .claude/screens/APA/001/a/apa-001.html
 */
import {computed, reactive, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        // Page
        'APA001_1': 'Tuổi công nợ phải thu',
        'APA001_2': 'Xuất Excel',
        'APA001_3': 'Lọc quá hạn',
        'APA001_50': 'Nguồn dữ liệu',
        'APA001_51': 'Thao tác hàng loạt',
        // KPIs
        'APA001_10': 'Tổng công nợ mở',
        'APA001_11': '▲ Quá hạn',
        'APA001_12': 'Tất cả hóa đơn mở',
        'APA001_13': 'DSO (ngày)',
        'APA001_14': 'ngày',
        'APA001_15': '▲ Từ kỳ trước',
        'APA001_16': 'Lãi nhuận',
        'APA001_17': 'Tổng quá hạn',
        'APA001_18': 'Số hóa đơn',
        'APA001_19': '▲ Quá hạn',
        'APA001_20': 'Hóa đơn quá hạn',
        'APA001_21': 'Số KH nợ',
        'APA001_22': '▲ Có nợ',
        'APA001_23': 'Khách hàng nợ',
        // Search
        'APA001_40': 'Tìm kiếm hóa đơn...',
        'APA001_41': 'Lọc theo tuổi',
        'APA001_42': 'Tất cả tuổi',
        'APA001_43': 'Trong hạn',
        'APA001_44': '1–30 ngày',
        'APA001_45': '31–60 ngày',
        'APA001_46': '61–90 ngày',
        'APA001_47': 'Trên 90 ngày',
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
        'APA001_101': 'Số tiền phải lớn hơn 0'
    },
    en: {
        // Page
        'APA001_1': 'AR Aging Analysis',
        'APA001_2': 'Export Excel',
        'APA001_3': 'Filter Overdue',
        'APA001_50': 'Data Source',
        'APA001_51': 'Bulk Action',
        // KPIs
        'APA001_10': 'Total Open AR',
        'APA001_11': '▲ Overdue',
        'APA001_12': 'All open invoices',
        'APA001_13': 'DSO (Days)',
        'APA001_14': 'days',
        'APA001_15': '▲ From prior period',
        'APA001_16': 'P/L',
        'APA001_17': 'Total Overdue',
        'APA001_18': 'Invoice Count',
        'APA001_19': '▲ Overdue',
        'APA001_20': 'Overdue invoices',
        'APA001_21': 'Customers with Debt',
        'APA001_22': '▲ With debt',
        'APA001_23': 'Debtor customers',
        // Search
        'APA001_40': 'Search invoices...',
        'APA001_41': 'Filter by aging bucket',
        'APA001_42': 'All buckets',
        'APA001_43': 'Current',
        'APA001_44': '1–30 days',
        'APA001_45': '31–60 days',
        'APA001_46': '61–90 days',
        'APA001_47': 'Over 90 days',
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
        'APA001_101': 'Amount must be greater than 0'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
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
    dueDate: string
    openAmount: number
    amountDue: number
    daysPastDue: number
    bucket: 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
}

export interface InvoiceSummary {
    totalOpenAmount: number
    totalOverdue: number
    dsoDays: number
    customerCount: number
}

export interface DSOTrend {
    period: string
    avgAR: number
    dso: number
    trend: string
}

const _mockInvoices: Invoice[] = [
    {
        id: 'inv-001',
        invoiceNumber: 'INV-2026-001',
        customerName: 'Công ty ABC',
        dueDate: '05/09/2026',
        openAmount: 45000000,
        amountDue: 45000000,
        daysPastDue: 5,
        bucket: 'PD1_30'
    },
    {
        id: 'inv-002',
        invoiceNumber: 'INV-2026-002',
        customerName: 'Công ty XYZ',
        dueDate: '15/09/2026',
        openAmount: 120000000,
        amountDue: 120000000,
        daysPastDue: 0,
        bucket: 'CURRENT'
    },
    {
        id: 'inv-003',
        invoiceNumber: 'INV-2026-003',
        customerName: 'Công ty MNO',
        dueDate: '01/08/2026',
        openAmount: 80000000,
        amountDue: 80000000,
        daysPastDue: 40,
        bucket: 'PD31_60'
    },
    {
        id: 'inv-004',
        invoiceNumber: 'INV-2026-004',
        customerName: 'Công ty PQR',
        dueDate: '10/07/2026',
        openAmount: 200000000,
        amountDue: 200000000,
        daysPastDue: 75,
        bucket: 'PD61_90'
    },
    {
        id: 'inv-005',
        invoiceNumber: 'INV-2026-005',
        customerName: 'Công ty STU',
        dueDate: '01/06/2026',
        openAmount: 150000000,
        amountDue: 150000000,
        daysPastDue: 110,
        bucket: 'PD90P'
    }
]

const _mockDSOTrend: DSOTrend[] = [
    {period: 'Q2-2026', avgAR: 850000000, dso: 42, trend: '▲ 3'},
    {period: 'Q3-2026', avgAR: 920000000, dso: 45, trend: '▲ 3'},
    {period: 'Q4-2026', avgAR: 1050000000, dso: 48, trend: '▲ 3'}
]

export function getInvoiceList(query?: { search?: string; bucket?: string }): Invoice[] {
    let data = [..._mockInvoices]

    if (query?.search?.trim()) {
        const search = query.search.toLowerCase()
        data = data.filter(r => r.invoiceNumber.toLowerCase().includes(search) || r.customerName.toLowerCase().includes(search))
    }

    if (query?.bucket && query.bucket.length > 0) {
        data = data.filter(r => r.bucket === query.bucket)
    }

    return data
}

export function getInvoiceSummary(): InvoiceSummary {
    const data = _mockInvoices
    const totalOpenAmount = data.reduce((sum, inv) => sum + inv.openAmount, 0)
    const totalOverdue = data.filter(inv => inv.daysPastDue > 0).reduce((sum, inv) => sum + inv.openAmount, 0)
    const avgDSO = Math.round(data.reduce((sum, inv) => sum + inv.daysPastDue, 0) / data.length)
    const customerCount = new Set(data.map(inv => inv.customerName)).size

    return {
        totalOpenAmount,
        totalOverdue,
        dsoDays: avgDSO,
        customerCount
    }
}

export function getDSOTrend(): DSOTrend[] {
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
        PD90P: 'Trên 90 ngày'
    }
    return labels[bucket] || bucket
}

// ============================================================
// LAYER 4: Screen State & Actions
// ============================================================
export const loading = ref(false)
export const searchQuery = ref('')
export const bucketFilter = ref('')

export const summary = computed(() => getInvoiceSummary())
export const dsoTrend = computed(() => getDSOTrend())

export const filteredInvoices = computed<Invoice[]>(() => {
    return getInvoiceList({
        search: searchQuery.value,
        bucket: bucketFilter.value
    })
})

// Detail panel state (layout standard: click row → detail panel)
export const selectedInvoiceId = ref<string | null>(null)

export const selectedInvoice = computed<Invoice | undefined>(() => {
    if (!selectedInvoiceId.value) return undefined
    return filteredInvoices.value.find(inv => inv.id === selectedInvoiceId.value)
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
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

// Modal state (kept from original, minimal)
export const showCreateModal = ref(false)
export const showDeleteModal = ref(false)
export const showEditModal = ref(false)
export const deleteTarget = ref<Invoice | null>(null)

export function openCreateModal() {
    showCreateModal.value = true
}

export function closeCreateModal() {
    showCreateModal.value = false
}

export function confirmDelete(invoice: Invoice) {
    deleteTarget.value = invoice
    showDeleteModal.value = true
}

export function closeDeleteModal() {
    showDeleteModal.value = false
    deleteTarget.value = null
}

export function deleteInvoice() {
    if (deleteTarget.value) {
        const idx = _mockInvoices.findIndex(inv => inv.id === deleteTarget.value!.id)
        if (idx !== -1) {
            _mockInvoices.splice(idx, 1)
        }
    }
    closeDeleteModal()
    showToast('Đã xóa hóa đơn', 'success')
}

export const newInvoice = reactive<Partial<Invoice> & { customerName: string }>({
    invoiceNumber: '',
    customerName: '',
    dueDate: '',
    openAmount: 0,
    amountDue: 0,
    daysPastDue: 0,
    bucket: 'CURRENT'
})

export const editingInvoice = ref<Invoice | null>(null)
export const editForm = reactive<Partial<Invoice>>({
    invoiceNumber: '',
    customerName: '',
    dueDate: '',
    openAmount: 0,
    amountDue: 0,
    daysPastDue: 0,
    bucket: 'CURRENT'
})

export function openEditModal() {
    showEditModal.value = true
}

export function closeEditModal() {
    showEditModal.value = false
    editingInvoice.value = null
    editForm.invoiceNumber = ''
    editForm.customerName = ''
    editForm.dueDate = ''
    editForm.openAmount = 0
    editForm.amountDue = 0
    editForm.daysPastDue = 0
    editForm.bucket = 'CURRENT'
}

export function editInvoice(invoice: Invoice) {
    editingInvoice.value = invoice
    editForm.invoiceNumber = invoice.invoiceNumber
    editForm.customerName = invoice.customerName
    editForm.dueDate = invoice.dueDate
    editForm.openAmount = invoice.openAmount
    editForm.amountDue = invoice.amountDue
    editForm.daysPastDue = invoice.daysPastDue
    editForm.bucket = invoice.bucket
    showEditModal.value = true
}

export function saveEdit() {
    if (!editingInvoice.value) return
    const idx = _mockInvoices.findIndex(inv => inv.id === editingInvoice.value!.id)
    if (idx === -1) return
    _mockInvoices[idx] = {
        ..._mockInvoices[idx],
        invoiceNumber: editForm.invoiceNumber!,
        customerName: editForm.customerName!,
        dueDate: editForm.dueDate!,
        openAmount: editForm.openAmount!,
        amountDue: editForm.amountDue!,
        daysPastDue: editForm.daysPastDue!,
        bucket: editForm.bucket!
    }
    closeEditModal()
    showToast('Đã cập nhật hóa đơn', 'success')
}

export function createInvoice() {
    if (!newInvoice.invoiceNumber || !newInvoice.customerName || !newInvoice.openAmount) {
        showToast('Vui lòng điền đầy đủ thông tin bắt buộc', 'error')
        return
    }
    const created: Invoice = {
        id: 'inv-new-' + Date.now(),
        invoiceNumber: newInvoice.invoiceNumber,
        customerName: newInvoice.customerName,
        dueDate: newInvoice.dueDate || '',
        openAmount: newInvoice.openAmount,
        amountDue: newInvoice.openAmount,
        daysPastDue: 0,
        bucket: 'CURRENT'
    }
    _mockInvoices.push(created)
    closeCreateModal()
    showToast('Đã tạo hóa đơn mới', 'success')
}

export function filterOverdue() {
    bucketFilter.value = ''
    searchQuery.value = ''
    showToast('Đã lọc hóa đơn quá hạn', 'success')
}

export function openSource() {
    showToast('Mở nguồn dữ liệu gốc.', 'info')
}

export function exportExcel() {
    const data = getInvoiceList({search: searchQuery.value, bucket: bucketFilter.value})
    const headers = ['Số hóa đơn', 'Khách hàng', 'Ngày đáo hạn', 'Số tiền mở', 'Số tiền nợ', 'Ngày quá hạn', 'Tuổi nợ']
    const rows = data.map(inv => [
        inv.invoiceNumber,
        inv.customerName,
        inv.dueDate,
        formatCurrency(inv.openAmount),
        formatCurrency(inv.amountDue),
        String(inv.daysPastDue),
        bucketLabel(inv.bucket)
    ])
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `tuoi-cong-no-pha-thu-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Đã xuất Excel', 'success')
}

// Format helpers
export function formatCurrency(value: number): string {
    return value.toLocaleString('vi-VN')
}

// Navigation context (minimal, kept for compatibility)
export function updateCurrentParams(params: Record<string, string>) {
    // Navigation context update - kept for parity with PFL/ORD/SEC pattern
}