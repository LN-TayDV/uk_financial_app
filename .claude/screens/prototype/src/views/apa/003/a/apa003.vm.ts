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
        'APA003_1': 'Ghi nhận & Đối soát Thu',
        'APA003_2': 'Ghi nhận Thu',
        'APA003_3': 'Tạo phiếu thu',
        'APA003_4': 'Phiếu thu',
        'APA003_5': 'Đối soát',
        'APA003_6': 'Danh sách KH nợ',
        'APA003_7': 'Tổng thu tháng',
        'APA003_8': 'Đã đối soát',
        'APA003_9': 'Chưa đối soát',
        'APA003_10': 'KH có nợ',
        'APA003_11': 'Số phiếu',
        'APA003_12': 'Khách hàng',
        'APA003_13': 'Ngày',
        'APA003_14': 'Số tiền',
        'APA003_15': 'CK sớm',
        'APA003_16': 'Trạng thái',
        'APA003_17': 'Hành động',
        'APA003_18': 'Chi tiết',
        'APA003_19': 'Hành động',
        'APA003_20': 'Tìm kiếm...',
        'APA003_21': 'Ngày phiếu',
        'APA003_22': 'Phương thức TT',
        'APA003_23': 'Tham chiếu',
        'APA003_24': 'Ghi chú',
        'APA003_25': 'Tổng tiền',
        'APA003_26': 'Đã soát',
        'APA003_27': 'Còn lại',
        'APA003_28': 'Hóa đơn mở',
        'APA003_29': 'Auto Match',
        'APA003_30': 'Áp dụng đã chọn',
        'APA003_31': 'Chọn KH này',
        'APA003_32': 'Khách hàng nợ',
        'APA003_33': 'Tổng nợ',
        'APA003_34': 'Hạn mức',
        'APA003_35': '% SD',
        'APA003_36': 'Trạng thái',
        'APA003_37': 'Ghi nhận thu',
        'APA003_38': 'Sửa phiếu',
        'APA003_39': 'Xóa phiếu',
        'APA003_40': 'Lưu',
        'APA003_41': 'Hủy',
        'APA003_42': 'Phiếu thu: Tạo mới',
        'APA003_43': 'Phiếu thu: Chi tiết',
        'APA003_44': 'Phiếu thu: Sửa',
        'APA003_45': 'Hóa đơn đã chọn',
        'APA003_46': 'Auto Match — Tự động khớp với hóa đơn mở',
        'APA003_47': 'Số tiền khớp',
        'APA003_48': 'Số tiền phải lớn hơn 0',
        'APA003_49': 'Khách hàng không được để trống',
        'APA003_50': 'Ngày phiếu không được trong tương lai',
        'APA003_51': 'Đã thêm phiếu thu thành công',
        'APA003_52': 'Đã cập nhật phiếu thu thành công',
        'APA003_53': 'Đã hủy phiếu thu thành công',
        'APA003_54': 'Đã đối soát thành công',
        'APA003_55': 'Bạn có chắc muốn hủy phiếu thu này?',
        'APA003_56': 'Hủy phiếu',
        'APA003_57': 'Đã đối soát',
        'APA003_58': 'Chưa đối soát',
        'APA003_59': 'Đã đóng',
        'APA003_60': 'Tất cả',
        'APA003_61': 'Tất cả KH',
        'APA003_62': 'Không có phiếu thu nào',
        'APA003_63': 'Không có KH nào có công nợ',
        'APA003_64': 'Không có hóa đơn mở cho KH này',
        'APA003_65': 'Không tải được dữ liệu',
        'APA003_66': 'Thử lại',
        'APA003_67': 'Đang tải...',
        'APA003_68': 'Ngày đáo hạn',
        'APA003_69': 'Số hóa đơn',
        'APA003_70': 'Số tiền còn mở',
        'APA003_71': 'Ngày hóa đơn',
        'APA003_72': 'Số ngày quá hạn',
        'APA003_73': 'CK sớm khả dụng',
        'APA003_74': 'An toàn',
        'APA003_75': 'Cảnh báo',
        'APA003_76': 'Quá hạn mức',
        'APA003_77': 'Đã chọn',
        'APA003_78': 'Ghi nhận',
        'APA003_79': 'Tiền mặt',
        'APA003_80': 'Chuyển khoản',
        'APA003_81': 'Sec',
        'APA003_82': 'Thẻ',
        'APA003_83': 'Đang xử lý...',
        'APA003_84': 'Khớp chính xác',
        'APA003_85': 'Khớp một phần',
        'APA003_86': 'Đã đối soát',
    },
    en: {
        'APA003_1': 'Receipt & Cash Application',
        'APA003_2': 'Record Receipt',
        'APA003_3': 'New Receipt',
        'APA003_4': 'Receipt',
        'APA003_5': 'Reconciliation',
        'APA003_6': 'Debtor List',
        'APA003_7': 'Monthly Receipts',
        'APA003_8': 'Applied',
        'APA003_9': 'Unapplied',
        'APA003_10': 'Customers with Debt',
        'APA003_11': 'Receipt No',
        'APA003_12': 'Customer',
        'APA003_13': 'Date',
        'APA003_14': 'Amount',
        'APA003_15': 'Early Discount',
        'APA003_16': 'Status',
        'APA003_17': 'Actions',
        'APA003_18': 'Details',
        'APA003_19': 'Actions',
        'APA003_20': 'Search...',
        'APA003_21': 'Receipt Date',
        'APA003_22': 'Payment Method',
        'APA003_23': 'Reference',
        'APA003_24': 'Notes',
        'APA003_25': 'Total Amount',
        'APA003_26': 'Applied',
        'APA003_27': 'Remaining',
        'APA003_28': 'Open Invoices',
        'APA003_29': 'Auto Match',
        'APA003_30': 'Apply Selected',
        'APA003_31': 'Select This Customer',
        'APA003_32': 'Customers with Debt',
        'APA003_33': 'Total Debt',
        'APA003_34': 'Credit Limit',
        'APA003_35': '% Used',
        'APA003_36': 'Status',
        'APA003_37': 'Record Receipt',
        'APA003_38': 'Edit Receipt',
        'APA003_39': 'Delete Receipt',
        'APA003_40': 'Save',
        'APA003_41': 'Cancel',
        'APA003_42': 'Receipt: Create New',
        'APA003_43': 'Receipt: Details',
        'APA003_44': 'Receipt: Edit',
        'APA003_45': 'Selected Invoices',
        'APA003_46': 'Auto Match — Automatically match with open invoices',
        'APA003_47': 'Matched Amount',
        'APA003_48': 'Amount must be greater than 0',
        'APA003_49': 'Customer is required',
        'APA003_50': 'Receipt date cannot be in the future',
        'APA003_51': 'Receipt added successfully',
        'APA003_52': 'Receipt updated successfully',
        'APA003_53': 'Receipt cancelled successfully',
        'APA003_54': 'Reconciliation successful',
        'APA003_55': 'Are you sure you want to cancel this receipt?',
        'APA003_56': 'Cancel Receipt',
        'APA003_57': 'Applied',
        'APA003_58': 'Unapplied',
        'APA003_59': 'Closed',
        'APA003_60': 'All',
        'APA003_61': 'All Customers',
        'APA003_62': 'No receipts',
        'APA003_63': 'No customers with outstanding debt',
        'APA003_64': 'No open invoices for this customer',
        'APA003_65': 'Failed to load data',
        'APA003_66': 'Retry',
        'APA003_67': 'Loading...',
        'APA003_68': 'Due Date',
        'APA003_69': 'Invoice Number',
        'APA003_70': 'Open Amount',
        'APA003_71': 'Invoice Date',
        'APA003_72': 'Days Past Due',
        'APA003_73': 'Early Discount Available',
        'APA003_74': 'Within Limit',
        'APA003_75': 'Warning',
        'APA003_76': 'Over Limit',
        'APA003_77': 'Selected',
        'APA003_78': 'Record',
        'APA003_79': 'Cash',
        'APA003_80': 'Bank Transfer',
        'APA003_81': 'Cheque',
        'APA003_82': 'Card',
        'APA003_83': 'Processing...',
        'APA003_84': 'Exact Match',
        'APA003_85': 'Partial Match',
        'APA003_86': 'Applied',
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
