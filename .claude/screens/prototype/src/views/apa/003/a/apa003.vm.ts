/**
 * APA-003.a — Ghi nhận & Đối soát Thu (AR Receipt Recording)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/APA/003/a/SPEC.md
 * DOMAIN: .claude/screens/APA/003/a/domain/
 *   - design.md          → APAR BC, PaymentReceipt aggregate
 *   - service/ALGO-APA-008 → createReceipt
 *   - service/ALGO-APA-009 → autoMatch (FIFO)
 *   - service/ALGO-APA-010 → applyToInvoice
 *   - service/ALGO-APA-011 → writeOff
 * ENTITY: entity/design.md → payment_receipt, receipt_line
 *
 * Pattern: SDL-B / T2 — R-fin-L-08 Cash Application / Receipt Recording
 * Zone:    Z-CMD (KPIs + tabs) + Z-WORK (split panel)
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (86 keys, pattern APA003_{N})
// ============================================================
export const i18n = {
    vi: {
        'APA003A_1': 'Ghi nhận & Đối soát Thu',
        'APA003A_10': 'Chi tiết',
        'APA003A_11': 'Hành động',
        'APA003A_12': 'Ghi nhận Thu',
        'APA003A_13': 'Tìm kiếm...',
        'APA003A_14': 'Ngày phiếu',
        'APA003A_15': 'Phương thức TT',
        'APA003A_16': 'Tham chiếu',
        'APA003A_17': 'Ghi chú',
        'APA003A_18': 'Tổng tiền',
        'APA003A_19': 'Đã soát',
        'APA003A_2': 'KH có nợ',
        'APA003A_20': 'Còn lại',
        'APA003A_21': 'Hóa đơn mở',
        'APA003A_22': 'Auto Match',
        'APA003A_23': 'Tạo phiếu thu',
        'APA003A_24': 'Áp dụng đã chọn',
        'APA003A_25': 'Chọn KH này',
        'APA003A_26': 'Khách hàng nợ',
        'APA003A_27': 'Tổng nợ',
        'APA003A_28': 'Hạn mức',
        'APA003A_29': '% SD',
        'APA003A_3': 'Số phiếu',
        'APA003A_30': 'Trạng thái',
        'APA003A_31': 'Ghi nhận thu',
        'APA003A_32': 'Sửa phiếu',
        'APA003A_33': 'Xóa phiếu',
        'APA003A_34': 'Phiếu thu',
        'APA003A_35': 'Lưu',
        'APA003A_36': 'Hủy',
        'APA003A_37': 'Phiếu thu: Tạo mới',
        'APA003A_38': 'Phiếu thu: Chi tiết',
        'APA003A_39': 'Phiếu thu: Sửa',
        'APA003A_4': 'Khách hàng',
        'APA003A_40': 'Hóa đơn đã chọn',
        'APA003A_41': 'Auto Match — Tự động khớp với hóa đơn mở',
        'APA003A_42': 'Số tiền khớp',
        'APA003A_43': 'Số tiền phải lớn hơn 0',
        'APA003A_44': 'Khách hàng không được để trống',
        'APA003A_45': 'Đối soát',
        'APA003A_46': 'Ngày phiếu không được trong tương lai',
        'APA003A_47': 'Đã thêm phiếu thu thành công',
        'APA003A_48': 'Đã cập nhật phiếu thu thành công',
        'APA003A_49': 'Đã hủy phiếu thu thành công',
        'APA003A_5': 'Ngày',
        'APA003A_50': 'Đã đối soát thành công',
        'APA003A_51': 'Bạn có chắc muốn hủy phiếu thu này?',
        'APA003A_52': 'Hủy phiếu',
        'APA003A_53': 'Đã đối soát',
        'APA003A_54': 'Chưa đối soát',
        'APA003A_55': 'Đã đóng',
        'APA003A_56': 'Danh sách KH nợ',
        'APA003A_57': 'Tất cả',
        'APA003A_58': 'Tất cả KH',
        'APA003A_59': 'Không có phiếu thu nào',
        'APA003A_6': 'Số tiền',
        'APA003A_60': 'Không có KH nào có công nợ',
        'APA003A_61': 'Không có hóa đơn mở cho KH này',
        'APA003A_62': 'Không tải được dữ liệu',
        'APA003A_63': 'Thử lại',
        'APA003A_64': 'Đang tải...',
        'APA003A_65': 'Ngày đáo hạn',
        'APA003A_66': 'Số hóa đơn',
        'APA003A_67': 'Tổng thu tháng',
        'APA003A_68': 'Số tiền còn mở',
        'APA003A_69': 'Ngày hóa đơn',
        'APA003A_7': 'CK sớm',
        'APA003A_70': 'Số ngày quá hạn',
        'APA003A_71': 'CK sớm khả dụng',
        'APA003A_72': 'An toàn',
        'APA003A_73': 'Cảnh báo',
        'APA003A_74': 'Quá hạn mức',
        'APA003A_75': 'Đã chọn',
        'APA003A_76': 'Ghi nhận',
        'APA003A_77': 'Tiền mặt',
        'APA003A_78': 'Đã đối soát',
        'APA003A_79': 'Chuyển khoản',
        'APA003A_8': 'Trạng thái',
        'APA003A_80': 'Sec',
        'APA003A_81': 'Thẻ',
        'APA003A_82': 'Đang xử lý...',
        'APA003A_83': 'Khớp chính xác',
        'APA003A_84': 'Khớp một phần',
        'APA003A_85': 'Đã đối soát',
        'APA003A_86': 'Chưa đối soát',
        'APA003A_9': 'Hành động'
    },
    en: {
        'APA003A_1': 'Receipt & Cash Application',
        'APA003A_10': 'Details',
        'APA003A_11': 'Actions',
        'APA003A_12': 'Record Receipt',
        'APA003A_13': 'Search...',
        'APA003A_14': 'Receipt Date',
        'APA003A_15': 'Payment Method',
        'APA003A_16': 'Reference',
        'APA003A_17': 'Notes',
        'APA003A_18': 'Total Amount',
        'APA003A_19': 'Applied',
        'APA003A_2': 'Customers with Debt',
        'APA003A_20': 'Remaining',
        'APA003A_21': 'Open Invoices',
        'APA003A_22': 'Auto Match',
        'APA003A_23': 'New Receipt',
        'APA003A_24': 'Apply Selected',
        'APA003A_25': 'Select This Customer',
        'APA003A_26': 'Customers with Debt',
        'APA003A_27': 'Total Debt',
        'APA003A_28': 'Credit Limit',
        'APA003A_29': '% Used',
        'APA003A_3': 'Receipt No',
        'APA003A_30': 'Status',
        'APA003A_31': 'Record Receipt',
        'APA003A_32': 'Edit Receipt',
        'APA003A_33': 'Delete Receipt',
        'APA003A_34': 'Receipt',
        'APA003A_35': 'Save',
        'APA003A_36': 'Cancel',
        'APA003A_37': 'Receipt: Create New',
        'APA003A_38': 'Receipt: Details',
        'APA003A_39': 'Receipt: Edit',
        'APA003A_4': 'Customer',
        'APA003A_40': 'Selected Invoices',
        'APA003A_41': 'Auto Match — Automatically match with open invoices',
        'APA003A_42': 'Matched Amount',
        'APA003A_43': 'Amount must be greater than 0',
        'APA003A_44': 'Customer is required',
        'APA003A_45': 'Reconciliation',
        'APA003A_46': 'Receipt date cannot be in the future',
        'APA003A_47': 'Receipt added successfully',
        'APA003A_48': 'Receipt updated successfully',
        'APA003A_49': 'Receipt cancelled successfully',
        'APA003A_5': 'Date',
        'APA003A_50': 'Reconciliation successful',
        'APA003A_51': 'Are you sure you want to cancel this receipt?',
        'APA003A_52': 'Cancel Receipt',
        'APA003A_53': 'Applied',
        'APA003A_54': 'Unapplied',
        'APA003A_55': 'Closed',
        'APA003A_56': 'Debtor List',
        'APA003A_57': 'All',
        'APA003A_58': 'All Customers',
        'APA003A_59': 'No receipts',
        'APA003A_6': 'Amount',
        'APA003A_60': 'No customers with outstanding debt',
        'APA003A_61': 'No open invoices for this customer',
        'APA003A_62': 'Failed to load data',
        'APA003A_63': 'Retry',
        'APA003A_64': 'Loading...',
        'APA003A_65': 'Due Date',
        'APA003A_66': 'Invoice Number',
        'APA003A_67': 'Monthly Receipts',
        'APA003A_68': 'Open Amount',
        'APA003A_69': 'Invoice Date',
        'APA003A_7': 'Early Discount',
        'APA003A_70': 'Days Past Due',
        'APA003A_71': 'Early Discount Available',
        'APA003A_72': 'Within Limit',
        'APA003A_73': 'Warning',
        'APA003A_74': 'Over Limit',
        'APA003A_75': 'Selected',
        'APA003A_76': 'Record',
        'APA003A_77': 'Cash',
        'APA003A_78': 'Applied',
        'APA003A_79': 'Bank Transfer',
        'APA003A_8': 'Status',
        'APA003A_80': 'Cheque',
        'APA003A_81': 'Card',
        'APA003A_82': 'Processing...',
        'APA003A_83': 'Exact Match',
        'APA003A_84': 'Partial Match',
        'APA003A_85': 'Applied',
        'APA003A_86': 'Unapplied',
        'APA003A_9': 'Actions'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

/** PaymentReceipt aggregate root per entity/design.md#payment_receipt */
export interface PaymentReceipt {
    id: string
    receiptNumber: string
    companyId: string
    customerId: string
    customerName: string
    receiptDate: string
    totalAmount: number
    currency: string
    paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'CHEQUE' | 'CARD'
    reference: string | null
    unappliedAmount: number
    status: 'OPEN' | 'FULLY_APPLIED'
    notes: string | null
    createdBy: string
    createdAt: string
    updatedAt: string
    lines: ReceiptLine[]
}

/** ReceiptLine embedded in PaymentReceipt */
export interface ReceiptLine {
    id: string
    receiptId: string
    invoiceId: string
    invoiceNumber: string
    invoiceDate: string
    dueDate: string
    appliedAmount: number
    discountTaken: number
    writeOffAmount: number
    appliedAt: string
    notes: string | null
}

/** AROpenItem from APA-001 (read-model consumed by APA-003) */
export interface AROpenItem {
    id: string
    customerId: string
    invoiceNumber: string
    invoiceDate: string
    dueDate: string
    openAmount: number
    bucket: 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
    status: 'OPEN' | 'PARTIAL' | 'CLOSED'
}

/** ARCustomerDto — customer with summary */
export interface ARCustomer {
    customerId: string
    customerName: string
    totalOpenAmount: number
    invoiceCount: number
    oldestDueDate: string | null
    creditLimit: number
    utilizationPct: number
    warningStatus: 'WITHIN' | 'NEAR' | 'OVER'
}

/** CashPositionSummaryDto — KPI strip data */
export interface CashPositionSummary {
    totalReceived: number
    totalApplied: number
    totalUnapplied: number
    todayReceived: number
    weekReceived: number
    customerDebtCount: number
}

/** AutoMatchResultDto — auto-match result */
export interface AutoMatchResult {
    invoiceId: string
    invoiceNumber: string
    customerId: string
    customerName: string
    openAmount: number
    matchedAmount: number
    confidence: number
    matchReason: string
    matchType: 'EXACT' | 'PARTIAL' | 'ROUNDED'
}

/** Modal form state for create/edit */
export interface ReceiptFormData {
    customerId: string
    receiptDate: string
    totalAmount: number
    currency: string
    paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'CHEQUE' | 'CARD'
    reference: string
    notes: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-APA-008 to ALGO-APA-011
// ============================================================

export class ReceiptService {

    /** ALGO-APA-008: getCashPositionSummary */
    static getCashPositionSummary(): CashPositionSummary {
        return {
            totalReceived: 23_500_000_000,
            totalApplied: 18_200_000_000,
            totalUnapplied: 5_300_000_000,
            todayReceived: 850_000_000,
            weekReceived: 4_200_000_000,
            customerDebtCount: 47,
        }
    }

    /** ALGO-APA-008: listReceipts */
    static getReceipts(): PaymentReceipt[] {
        return [
            {
                id: 'r-001',
                receiptNumber: 'PT-20260901-001',
                companyId: 'cmp-001',
                customerId: 'cus-001',
                customerName: 'Công ty ABC',
                receiptDate: '2026-09-01',
                totalAmount: 500_000_000,
                currency: 'VND',
                paymentMethod: 'BANK_TRANSFER',
                reference: 'VCB-REF-001',
                unappliedAmount: 0,
                status: 'FULLY_APPLIED',
                notes: null,
                createdBy: 'user-001',
                createdAt: '2026-09-01T09:00:00Z',
                updatedAt: '2026-09-01T09:30:00Z',
                lines: [],
            },
            {
                id: 'r-002',
                receiptNumber: 'PT-20260902-001',
                companyId: 'cmp-001',
                customerId: 'cus-002',
                customerName: 'Công ty XYZ',
                receiptDate: '2026-09-02',
                totalAmount: 120_000_000,
                currency: 'VND',
                paymentMethod: 'BANK_TRANSFER',
                reference: 'TCB-REF-002',
                unappliedAmount: 120_000_000,
                status: 'OPEN',
                notes: null,
                createdBy: 'user-001',
                createdAt: '2026-09-02T10:00:00Z',
                updatedAt: '2026-09-02T10:00:00Z',
                lines: [],
            },
            {
                id: 'r-003',
                receiptNumber: 'PT-20260905-002',
                companyId: 'cmp-001',
                customerId: 'cus-001',
                customerName: 'Công ty ABC',
                receiptDate: '2026-09-05',
                totalAmount: 500_000_000,
                currency: 'VND',
                paymentMethod: 'BANK_TRANSFER',
                reference: 'VCB-REF-003',
                unappliedAmount: 453_000_000,
                status: 'OPEN',
                notes: 'Thanh toán hợp đồng HĐ-2026-09',
                createdBy: 'user-002',
                createdAt: '2026-09-05T11:00:00Z',
                updatedAt: '2026-09-05T11:00:00Z',
                lines: [],
            },
        ]
    }

    /** ALGO-APA-008: listCustomers */
    static getCustomers(): ARCustomer[] {
        return [
            {
                customerId: 'cus-001', customerName: 'Công ty ABC',
                totalOpenAmount: 47_000_000, invoiceCount: 3,
                oldestDueDate: '2026-08-15', creditLimit: 500_000_000,
                utilizationPct: 9, warningStatus: 'WITHIN',
            },
            {
                customerId: 'cus-002', customerName: 'Công ty XYZ',
                totalOpenAmount: 23_000_000, invoiceCount: 1,
                oldestDueDate: '2026-09-01', creditLimit: 300_000_000,
                utilizationPct: 8, warningStatus: 'WITHIN',
            },
            {
                customerId: 'cus-003', customerName: 'Công ty MNO',
                totalOpenAmount: 12_000_000, invoiceCount: 2,
                oldestDueDate: '2026-08-20', creditLimit: 200_000_000,
                utilizationPct: 6, warningStatus: 'WITHIN',
            },
            {
                customerId: 'cus-004', customerName: 'Công ty DEF',
                totalOpenAmount: 480_000_000, invoiceCount: 5,
                oldestDueDate: '2026-05-01', creditLimit: 500_000_000,
                utilizationPct: 96, warningStatus: 'NEAR',
            },
        ]
    }

    /** ALGO-APA-010: getCustomerOpenItems */
    static getOpenItems(customerId: string): AROpenItem[] {
        if (customerId === 'cus-001') {
            return [
                {
                    id: 'oi-001', customerId,
                    invoiceNumber: 'INV-001',
                    invoiceDate: '2026-07-25', dueDate: '2026-08-08',
                    openAmount: 45_000_000, bucket: 'PD1_30', status: 'OPEN',
                },
                {
                    id: 'oi-003', customerId,
                    invoiceNumber: 'INV-003',
                    invoiceDate: '2026-08-10', dueDate: '2026-08-15',
                    openAmount: 2_000_000, bucket: 'CURRENT', status: 'OPEN',
                },
                {
                    id: 'oi-004', customerId,
                    invoiceNumber: 'INV-004',
                    invoiceDate: '2026-08-15', dueDate: '2026-08-30',
                    openAmount: 180_000_000, bucket: 'PD1_30', status: 'OPEN',
                },
            ]
        }
        return []
    }

    /** ALGO-APA-009: autoMatch (FIFO by due date) */
    static autoMatch(_receiptId: string, customerId: string): AutoMatchResult[] {
        const openItems = this.getOpenItems(customerId)
        return openItems.map(item => ({
            invoiceId: item.id,
            invoiceNumber: item.invoiceNumber,
            customerId: item.customerId,
            customerName: 'Công ty ABC',
            openAmount: item.openAmount,
            matchedAmount: item.openAmount,
            confidence: 0.95,
            matchReason: 'FIFO by due date',
            matchType: 'EXACT' as const,
        }))
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'MODAL_OPEN' | 'ERROR'
export type Tab = 'RECEIPTS' | 'RECONCILE' | 'CUSTOMERS'

export const screenState = ref<ScreenState>('INITIAL')
export const activeTab = ref<Tab>('RECEIPTS')

export const cashPosition = ref<CashPositionSummary | null>(null)
export const receipts = ref<PaymentReceipt[]>([])
export const customers = ref<ARCustomer[]>([])
export const openItems = ref<AROpenItem[]>([])

export const selectedCustomerId = ref<string>('')
export const searchQuery = ref<string>('')
export const filterStatus = ref<'ALL' | 'OPEN' | 'FULLY_APPLIED'>('ALL')
export const searchCustomer = ref<string>('')

export const modalOpen = ref<boolean>(false)
export const modalMode = ref<'CREATE' | 'EDIT' | 'VIEW'>('CREATE')
export const editingReceipt = ref<PaymentReceipt | null>(null)

export const receiptForm = ref<ReceiptFormData>({
    customerId: '',
    receiptDate: new Date().toISOString().slice(0, 10),
    totalAmount: 0,
    currency: 'VND',
    paymentMethod: 'BANK_TRANSFER',
    reference: '',
    notes: '',
})

export const selectedInvoiceIds = ref<string[]>([])

export const loading = ref<boolean>(false)
export const errorMessage = ref<string>('')

// Toast state
export const showToast = ref<boolean>(false)
export const toastMessage = ref<string>('')
export const toastType = ref<'success' | 'error'>('success')

// ============================================================
// LAYER 5: COMPUTED — derived state
// ============================================================

export const filteredReceipts = computed((): PaymentReceipt[] => {
    let result = receipts.value
    if (filterStatus.value !== 'ALL') {
        result = result.filter(r => r.status === filterStatus.value)
    }
    if (searchQuery.value) {
        const q = searchQuery.value.toLowerCase()
        result = result.filter(r =>
            r.receiptNumber.toLowerCase().includes(q) ||
            r.customerName.toLowerCase().includes(q)
        )
    }
    return result
})

export const filteredCustomers = computed((): ARCustomer[] => {
    if (!searchCustomer.value) return customers.value
    const q = searchCustomer.value.toLowerCase()
    return customers.value.filter(c => c.customerName.toLowerCase().includes(q))
})

export const selectedCustomer = computed((): ARCustomer | null => {
    if (!selectedCustomerId.value) return null
    return customers.value.find(c => c.customerId === selectedCustomerId.value) ?? null
})

export const matchedTotal = computed((): number => {
    return selectedInvoiceIds.value.reduce((sum, id) => {
        const item = openItems.value.find(i => i.id === id)
        return sum + (item?.openAmount ?? 0)
    }, 0)
})

export const totalReceivedFormatted = computed(() => {
    const v = cashPosition.value?.totalReceived ?? 0
    if (v >= 1e9) return `${(v / 1e9).toFixed(1)} tỷ`
    if (v >= 1e6) return `${(v / 1e6).toFixed(0)} triệu`
    return v.toLocaleString('vi-VN') + ' đ'
})

export const totalAppliedFormatted = computed(() => {
    const v = cashPosition.value?.totalApplied ?? 0
    if (v >= 1e9) return `${(v / 1e9).toFixed(1)} tỷ`
    if (v >= 1e6) return `${(v / 1e6).toFixed(0)} triệu`
    return v.toLocaleString('vi-VN') + ' đ'
})

export const totalUnappliedFormatted = computed(() => {
    const v = cashPosition.value?.totalUnapplied ?? 0
    if (v >= 1e9) return `${(v / 1e9).toFixed(1)} tỷ`
    if (v >= 1e6) return `${(v / 1e6).toFixed(0)} triệu`
    return v.toLocaleString('vi-VN') + ' đ'
})

export const customerCountFormatted = computed(() => {
    return String(cashPosition.value?.customerDebtCount ?? 0)
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = ''
    try {
        await new Promise(r => setTimeout(r, 200))
        cashPosition.value = ReceiptService.getCashPositionSummary()
        receipts.value = ReceiptService.getReceipts()
        customers.value = ReceiptService.getCustomers()
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = i18n[currentLang.value]['APA003_65'] as string
    } finally {
        loading.value = false
    }
}

export function setTab(tab: Tab) {
    activeTab.value = tab
}

export function openCreateModal(prefillCustomerId: string = '') {
    modalMode.value = 'CREATE'
    editingReceipt.value = null
    receiptForm.value = {
        customerId: prefillCustomerId,
        receiptDate: new Date().toISOString().slice(0, 10),
        totalAmount: 0,
        currency: 'VND',
        paymentMethod: 'BANK_TRANSFER',
        reference: '',
        notes: '',
    }
    modalOpen.value = true
    screenState.value = 'MODAL_OPEN'
}

export function openEditModal(receipt: PaymentReceipt) {
    modalMode.value = 'EDIT'
    editingReceipt.value = receipt
    receiptForm.value = {
        customerId: receipt.customerId,
        receiptDate: receipt.receiptDate,
        totalAmount: receipt.totalAmount,
        currency: receipt.currency,
        paymentMethod: receipt.paymentMethod,
        reference: receipt.reference ?? '',
        notes: receipt.notes ?? '',
    }
    modalOpen.value = true
    screenState.value = 'MODAL_OPEN'
}

export function closeModal() {
    modalOpen.value = false
    editingReceipt.value = null
    selectedInvoiceIds.value = []
    screenState.value = 'LOADED'
}

export function selectCustomer(customerId: string) {
    selectedCustomerId.value = customerId
    openItems.value = ReceiptService.getOpenItems(customerId)
    selectedInvoiceIds.value = []
}

export function toggleInvoiceSelection(invoiceId: string) {
    const idx = selectedInvoiceIds.value.indexOf(invoiceId)
    if (idx === -1) {
        selectedInvoiceIds.value.push(invoiceId)
    } else {
        selectedInvoiceIds.value.splice(idx, 1)
    }
}

export function runAutoMatch() {
    if (!selectedCustomerId.value) return
    const results = ReceiptService.autoMatch('r-current', selectedCustomerId.value)
    selectedInvoiceIds.value = results.map(r => r.invoiceId)
}

export async function applySelected() {
    // ALGO-APA-010 stub — in production: POST /receipts/{id}/lines
    await new Promise(r => setTimeout(r, 300))
    showToastMsg(i18n[currentLang.value]['APA003_54'] as string, 'success')
    screenState.value = 'LOADED'
}

export async function saveReceipt() {
    if (!receiptForm.value.customerId) {
        errorMessage.value = i18n[currentLang.value]['APA003_49'] as string
        screenState.value = 'ERROR'
        return
    }
    if (receiptForm.value.totalAmount <= 0) {
        errorMessage.value = i18n[currentLang.value]['APA003_48'] as string
        screenState.value = 'ERROR'
        return
    }
    await new Promise(r => setTimeout(r, 300))
    closeModal()
    showToastMsg(i18n[currentLang.value]['APA003_51'] as string, 'success')
    screenState.value = 'LOADED'
    await loadData()
}

export function cancelReceipt(receipt: PaymentReceipt) {
    receipts.value = receipts.value.filter(r => r.id !== receipt.id)
}

export async function retry() {
    await loadData()
}

export function recordForCustomer(customerId: string) {
    activeTab.value = 'RECEIPTS'
    openCreateModal(customerId)
}

export function viewReceiptDetail(receipt: PaymentReceipt) {
    modalMode.value = 'VIEW'
    editingReceipt.value = receipt
    modalOpen.value = true
    screenState.value = 'MODAL_OPEN'
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// ============================================================
// LAYER 7: FORMAT HELPERS
// ============================================================

export function formatVND(amount: number): string {
    if (amount >= 1_000_000_000) {
        return (amount / 1_000_000_000).toFixed(1) + ' tỷ'
    }
    if (amount >= 1_000_000) {
        return (amount / 1_000_000).toFixed(1) + ' triệu'
    }
    return amount.toLocaleString('vi-VN') + ' đ'
}

export function formatDate(iso: string): string {
    if (!iso) return ''
    const d = new Date(iso)
    return d.toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: 'numeric'})
}

export function receiptStatusColor(status: PaymentReceipt['status']): string {
    if (status === 'FULLY_APPLIED') return 'green'
    if (status === 'OPEN') return 'yellow'
    return 'gray'
}

export function customerWarningColor(status: ARCustomer['warningStatus']): string {
    if (status === 'OVER') return 'red'
    if (status === 'NEAR') return 'yellow'
    return 'green'
}

export function bucketLabel(bucket: AROpenItem['bucket']): string {
    const map: Record<AROpenItem['bucket'], string> = {
        CURRENT: 'CURRENT',
        PD1_30: 'PD1_30',
        PD31_60: 'PD31_60',
        PD61_90: 'PD61_90',
        PD90P: 'PD90P',
    }
    return map[bucket]
}
