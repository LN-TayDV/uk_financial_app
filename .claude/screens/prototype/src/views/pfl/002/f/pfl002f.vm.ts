/**
 * PFL-002.f — Chi tiết giao dịch (Page)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/PFL/002/f/SPEC.md
 * DOMAIN: .claude/screens/PFL/002/f/domain/design.md
 *
 * Pattern: Page-level detail screen (child of PFL-002d)
 * State: INITIAL → LOADING → LOADED → ERROR
 */

import {ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// DOMAIN TYPES
// ============================================================

export type TransactionVO = {
    id: string
    portfolioId: string
    securityId?: string
    symbol?: string
    type: 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW'
    quantity?: number
    executedPrice?: number
    executedValue?: number
    brokerFee?: number
    realizedGain?: number
    dividendAmount?: number
    cashAmount?: number
    status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
    executedAt: string
    createdAt: string
}

// ============================================================
// MOCK DATA (per domain/design.md PFL-002/d)
// ============================================================

export const allTransactions = ref<TransactionVO[]>([
    {id: 'TXN-001', portfolioId: 'pf-001', securityId: 'SEC-VNM', symbol: 'VNM', type: 'BUY', quantity: 100, executedPrice: 85000, executedValue: 8500000, brokerFee: 85000, status: 'COMPLETED', executedAt: '2026-09-19T09:30:00Z', createdAt: '2026-09-19T09:30:00Z'},
    {id: 'TXN-002', portfolioId: 'pf-001', securityId: 'SEC-VNM', symbol: 'VNM', type: 'SELL', quantity: 50, executedPrice: 90000, executedValue: 4500000, brokerFee: 45000, realizedGain: 250000, status: 'COMPLETED', executedAt: '2026-09-20T10:15:00Z', createdAt: '2026-09-20T10:15:00Z'},
    {id: 'TXN-003', portfolioId: 'pf-001', securityId: 'SEC-VNM', symbol: 'VNM', type: 'DIVIDEND', dividendAmount: 1200000, status: 'COMPLETED', executedAt: '2026-09-21T08:00:00Z', createdAt: '2026-09-21T08:00:00Z'},
    {id: 'TXN-004', portfolioId: 'pf-001', securityId: 'SEC-HPG', symbol: 'HPG', type: 'BUY', quantity: 200, executedPrice: 28500, executedValue: 5700000, brokerFee: 57000, status: 'COMPLETED', executedAt: '2026-09-15T11:00:00Z', createdAt: '2026-09-15T11:00:00Z'},
    {id: 'TXN-005', portfolioId: 'pf-001', securityId: 'SEC-VIC', symbol: 'VIC', type: 'BUY', quantity: 50, executedPrice: 125000, executedValue: 6250000, brokerFee: 62500, status: 'COMPLETED', executedAt: '2026-09-21T08:00:00Z', createdAt: '2026-09-21T08:00:00Z'},
    {id: 'TXN-006', portfolioId: 'pf-001', securityId: 'SEC-FPT', symbol: 'FPT', type: 'BUY', quantity: 150, executedPrice: 92000, executedValue: 13800000, brokerFee: 138000, status: 'COMPLETED', executedAt: '2026-09-22T11:00:00Z', createdAt: '2026-09-22T11:00:00Z'},
    {id: 'TXN-007', portfolioId: 'pf-001', type: 'DEPOSIT', cashAmount: 10000000, status: 'COMPLETED', executedAt: '2026-09-22T14:00:00Z', createdAt: '2026-09-22T14:00:00Z'},
    {id: 'TXN-008', portfolioId: 'pf-001', type: 'WITHDRAW', cashAmount: 5000000, status: 'COMPLETED', executedAt: '2026-09-05T15:30:00Z', createdAt: '2026-09-05T15:30:00Z'},
])

// ============================================================
// STATE
// ============================================================

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const transaction = ref<TransactionVO | null>(null)
export const errorMessage = ref('')
export const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

// ============================================================
// PURE FUNCTIONS
// ============================================================

export function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => { toast.value = null }, 4000)
}

export function fmtMoney(value: number): string {
    return new Intl.NumberFormat('vi-VN').format(value) + ' đ'
}

export function formatQuantity(qty: number): string {
    return qty.toLocaleString('vi-VN')
}

export function formatDate(iso: string): string {
    return iso.substring(0, 10).split('-').reverse().join('/')
}

export function typeLabel(type: string): string {
    const labels: Record<string, string> = {
        BUY: 'Mua', SELL: 'Bán', DIVIDEND: 'Cổ tức', FEE: 'Phí', DEPOSIT: 'Nạp tiền', WITHDRAW: 'Rút tiền'
    }
    return labels[type] || type
}

export function statusBadgeClass(status: string): string {
    return 'badge--' + status.toLowerCase()
}

export function statusLabel(status: string): string {
    const labels: Record<string, string> = {
        PENDING: 'Chờ khớp', COMPLETED: 'Đã khớp', FAILED: 'Thất bại', CANCELLED: 'Đã hủy'
    }
    return labels[status] || status
}

// ============================================================
// LOAD LOGIC
// ============================================================

export function loadTransaction(transactionId: string, portfolioId: string): void {
    screenState.value = 'LOADING'
    transaction.value = null
    errorMessage.value = ''
    const tx = allTransactions.value.find(t => t.id === transactionId && t.portfolioId === portfolioId)
    if (tx) {
        transaction.value = tx
        screenState.value = 'LOADED'
    } else {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không tìm thấy giao dịch'
    }
}

export function deleteTransaction(transactionId: string) {
    const idx = allTransactions.value.findIndex(t => t.id === transactionId)
    if (idx === -1) return
    const removed = allTransactions.value[idx]
    allTransactions.value = allTransactions.value.filter(t => t.id !== transactionId)
    showToast('Đã xóa giao dịch ' + (removed?.id || transactionId), 'success')
}

// ============================================================
// LAYER 1: I18N — vi/en keys (pattern PFL002F_{N}) — per hard rule {SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}
// ============================================================

export const i18n = {
    vi: {
        'PFL002F_1': 'Chi tiết giao dịch',
        'PFL002F_10': 'Giá trị',
        'PFL002F_11': 'Phí giao dịch',
        'PFL002F_12': 'Lãi đã thực hiện',
        'PFL002F_13': 'Trạng thái',
        'PFL002F_14': 'Ngày tạo',
        'PFL002F_15': 'Sửa giao dịch',
        'PFL002F_16': 'Xóa giao dịch',
        'PFL002F_17': 'Đang tải...',
        'PFL002F_18': 'Đã xảy ra lỗi khi tải giao dịch',
        'PFL002F_19': 'Thử lại',
        'PFL002F_2': 'Quay lại',
        'PFL002F_20': 'Màn hình PFL-002f — Chi tiết giao dịch',
        'PFL002F_21': 'Quay lại danh sách giao dịch',
        'PFL002F_22': 'Chi tiết giao dịch',
        'PFL002F_23': 'Tổng quan giao dịch',
        'PFL002F_3': 'Thông tin giao dịch',
        'PFL002F_4': 'Mã giao dịch',
        'PFL002F_5': 'Ngày giao dịch',
        'PFL002F_6': 'Loại giao dịch',
        'PFL002F_7': 'Mã CK',
        'PFL002F_8': 'Số lượng',
        'PFL002F_9': 'Giá thực hiện'
    },
    en: {
        'PFL002F_1': 'Transaction Detail',
        'PFL002F_10': 'Value',
        'PFL002F_11': 'Broker Fee',
        'PFL002F_12': 'Realized Gain',
        'PFL002F_13': 'Status',
        'PFL002F_14': 'Created At',
        'PFL002F_15': 'Edit Transaction',
        'PFL002F_16': 'Delete Transaction',
        'PFL002F_17': 'Loading...',
        'PFL002F_18': 'Failed to Load Transaction',
        'PFL002F_19': 'Retry',
        'PFL002F_2': 'Back',
        'PFL002F_20': 'PFL-002f — Transaction Detail',
        'PFL002F_21': 'Back to transactions list',
        'PFL002F_22': 'Transaction Detail Grid',
        'PFL002F_23': 'Transaction Summary',
        'PFL002F_3': 'Transaction Information',
        'PFL002F_4': 'Transaction ID',
        'PFL002F_5': 'Transaction Date',
        'PFL002F_6': 'Transaction Type',
        'PFL002F_7': 'Security Code',
        'PFL002F_8': 'Quantity',
        'PFL002F_9': 'Executed Price'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}
