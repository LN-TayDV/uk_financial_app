/**
 * PFL-002.d — Transactions Tab
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/PFL/002/d/SPEC.md
 * DOMAIN: .claude/screens/PFL/002/d/domain/design.md
 *   - Bounded Context: Portfolio Management (BC-14)
 *   - Use cases: UC-PFL002D-001 (filter/list) · UC-PFL002D-002 (export) · UC-PFL002D-003 (record via ORD)
 *   - ALGO: ALGO-PFL002D-001 (filter), ALGO-PFL002D-002 (export), ALGO-PFL002D-003 (record)
 * ENTITY: .claude/screens/PFL/002/d/entity/design.md — Transaction entity
 *
 * Pattern: SDL-A rút gọn / T2 — List Table + Filter Bar
 * Zone: Z-CMD + Z-AUX + Z-WORK
 * State: INITIAL → LOADING → LOADED → FILTERING → EXPORTING → ERROR
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (36 keys, pattern PFL002D_{N}) per hard rule
// ============================================================
export const i18n = {
    vi: {
        'PFL002D_1': 'Giao dịch',
        'PFL002D_10': 'Loại',
        'PFL002D_100': 'Quay lại',
        'PFL002D_11': 'Mã',
        'PFL002D_12': 'SL',
        'PFL002D_13': 'Giá',
        'PFL002D_14': 'Tổng',
        'PFL002D_15': 'Phí',
        'PFL002D_16': 'Lãi đã thực hiện',
        'PFL002D_17': 'Trạng thái',
        'PFL002D_18': 'Mua',
        'PFL002D_19': 'Bán',
        'PFL002D_2': 'Xuất',
        'PFL002D_20': 'Cổ tức',
        'PFL002D_21': 'Phí',
        'PFL002D_22': 'Nạp tiền',
        'PFL002D_23': 'Rút tiền',
        'PFL002D_24': 'Chờ khớp',
        'PFL002D_25': 'Đã khớp',
        'PFL002D_26': 'Thất bại',
        'PFL002D_27': 'Đã hủy',
        'PFL002D_28': 'Chưa có giao dịch nào',
        'PFL002D_29': 'Đã xảy ra lỗi khi tải. Thử lại?',
        'PFL002D_3': 'Xóa bộ lọc',
        'PFL002D_30': 'Xuất file thất bại. Thử lại?',
        'PFL002D_31': 'Đang tải...',
        'PFL002D_32': 'đ',
        'PFL002D_33': 'Thử lại',
        'PFL002D_34': 'Lọc từ ngày',
        'PFL002D_35': 'Lọc đến ngày',
        'PFL002D_36': 'Chi tiết giao dịch',
        'PFL002D_37': 'Tìm kiếm và lọc giao dịch',
        'PFL002D_38': 'giao dịch',
        'PFL002D_39': 'Tổng quan KPI giao dịch',
        'PFL002D_4': 'Loại',
        'PFL002D_40': 'Tìm kiếm theo mã chứng khoán',
        'PFL002D_41': 'Tóm tắt giao dịch',
        'PFL002D_42': 'Tổng hợp giao dịch',
        'PFL002D_43': 'Bảng danh sách giao dịch',
        'PFL002D_44': 'Lọc theo loại giao dịch',
        'PFL002D_45': 'Dữ liệu tham chiếu (MOCK/DERIVED) — chưa phản ánh thực tế. Dùng cho prototype.',
        'PFL002D_5': 'Tất cả',
        'PFL002D_54': 'Đóng',
        'PFL002D_55': 'Thao tác hàng loạt',
        'PFL002D_6': 'Từ ngày',
        'PFL002D_7': 'Đến ngày',
        'PFL002D_8': 'Tìm kiếm',
        'PFL002D_81': 'Hủy',
        'PFL002D_82': 'Lưu',
        'PFL002D_9': 'Ngày',
        'PFL002D_92': 'Xóa giao dịch',
        'PFL002D_93': 'Bạn có chắc muốn xóa giao dịch ',
        'PFL002D_94': ' không?',
        'PFL002D_95': 'Hành động này không thể hoàn tác.',
        'PFL002D_97': 'Đã cập nhật giao dịch',
        'PFL002D_98': 'Đã thêm giao dịch',
        'PFL002D_99': 'Đã xóa giao dịch'
    },
    en: {
        'PFL002D_1': 'Transactions',
        'PFL002D_10': 'Type',
        'PFL002D_100': 'Back',
        'PFL002D_11': 'Symbol',
        'PFL002D_12': 'Qty',
        'PFL002D_13': 'Price',
        'PFL002D_14': 'Amount',
        'PFL002D_15': 'Fee',
        'PFL002D_16': 'Realized Gain',
        'PFL002D_17': 'Status',
        'PFL002D_18': 'Buy',
        'PFL002D_19': 'Sell',
        'PFL002D_2': 'Export',
        'PFL002D_20': 'Dividend',
        'PFL002D_21': 'Fee',
        'PFL002D_22': 'Deposit',
        'PFL002D_23': 'Withdraw',
        'PFL002D_24': 'Pending',
        'PFL002D_25': 'Completed',
        'PFL002D_26': 'Failed',
        'PFL002D_27': 'Cancelled',
        'PFL002D_28': 'No transactions yet',
        'PFL002D_29': 'Failed to load. Retry?',
        'PFL002D_3': 'Clear Filters',
        'PFL002D_30': 'Export failed. Retry?',
        'PFL002D_31': 'Loading...',
        'PFL002D_32': 'VND',
        'PFL002D_33': 'Retry',
        'PFL002D_34': 'Filter From Date',
        'PFL002D_35': 'Filter To Date',
        'PFL002D_36': 'Transaction Detail',
        'PFL002D_37': 'Search and Filter Transactions',
        'PFL002D_38': 'transaction',
        'PFL002D_39': 'Transactions KPI Overview',
        'PFL002D_4': 'Type',
        'PFL002D_40': 'Search by Symbol',
        'PFL002D_41': 'Transactions Summary',
        'PFL002D_42': 'Transaction Summary',
        'PFL002D_43': 'Transactions Table',
        'PFL002D_44': 'Filter by Transaction Type',
        'PFL002D_45': 'Reference data (MOCK/DERIVED) — not reflecting reality. For prototype use.',
        'PFL002D_5': 'All',
        'PFL002D_54': 'Close',
        'PFL002D_55': 'Bulk Action',
        'PFL002D_6': 'From Date',
        'PFL002D_7': 'To Date',
        'PFL002D_8': 'Search',
        'PFL002D_81': 'Cancel',
        'PFL002D_82': 'Save',
        'PFL002D_9': 'Date',
        'PFL002D_92': 'Delete Transaction',
        'PFL002D_93': 'Are you sure you want to delete transaction ',
        'PFL002D_94': '?',
        'PFL002D_95': 'This action cannot be undone.',
        'PFL002D_97': 'Transaction updated',
        'PFL002D_98': 'Transaction added',
        'PFL002D_99': 'Transaction deleted'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'FILTERING' | 'EXPORTING' | 'ERROR'
export type TransactionType = 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW'
export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'

/** TransactionFilterVO — per SPEC §7.1 */
export interface TransactionFilterVO {
    type?: TransactionType | 'ALL'
    dateFrom?: string
    dateTo?: string
    search?: string
}

/** TransactionDTO — per SPEC §7.2 */
export interface TransactionDTO {
    id: string
    portfolioId: string
    securityId?: string
    securitySymbol?: string
    type: TransactionType
    quantity?: number
    executedPrice?: number
    executedValue?: number
    brokerFee?: number
    realizedGain?: number
    dividendAmount?: number
    cashAmount?: number
    status: TransactionStatus
    executedAt: string
    createdAt: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-PFL002D-001/002
// ============================================================

export class TransactionService {

    /**
     * UC-PFL002D-001: listTransactions
     */
    static listTransactions(_portfolioId: string, _filter: TransactionFilterVO): TransactionDTO[] {
        return [
            {
                id: 'tx-001', portfolioId: _portfolioId, securityId: 'sec-vnm', securitySymbol: 'VNM',
                type: 'BUY', quantity: 100, executedPrice: 85_000, executedValue: 8_500_000,
                brokerFee: 85_000, status: 'COMPLETED',
                executedAt: '2026-09-19T09:30:00Z', createdAt: '2026-09-19T09:30:00Z'
            },
            {
                id: 'tx-002', portfolioId: _portfolioId, securityId: 'sec-vnm', securitySymbol: 'VNM',
                type: 'SELL', quantity: 50, executedPrice: 90_000, executedValue: 4_500_000,
                brokerFee: 45_000, realizedGain: 250_000, status: 'COMPLETED',
                executedAt: '2026-09-20T10:15:00Z', createdAt: '2026-09-20T10:15:00Z'
            },
            {
                id: 'tx-003', portfolioId: _portfolioId, type: 'DIVIDEND',
                dividendAmount: 1_200_000, status: 'COMPLETED',
                executedAt: '2026-09-21T08:00:00Z', createdAt: '2026-09-21T08:00:00Z'
            },
            {
                id: 'tx-004', portfolioId: _portfolioId, type: 'DEPOSIT',
                cashAmount: 10_000_000, status: 'COMPLETED',
                executedAt: '2026-09-22T14:00:00Z', createdAt: '2026-09-22T14:00:00Z'
            },
            {
                id: 'tx-005', portfolioId: _portfolioId, securityId: 'sec-fpt', securitySymbol: 'FPT',
                type: 'BUY', quantity: 50, executedPrice: 95_000, executedValue: 4_750_000,
                brokerFee: 47_500, status: 'PENDING',
                executedAt: '2026-09-25T11:00:00Z', createdAt: '2026-09-25T11:00:00Z'
            }
        ]
    }

    /**
     * UC-PFL002D-002: exportTransactions — generates a mock blob
     */
    static exportTransactions(_portfolioId: string, _filter: TransactionFilterVO): Blob {
        const csv = 'id,date,type,symbol,qty,price,amount,fee,status\n' +
            'tx-001,2026-09-19,BUY,VNM,100,85000,8500000,85000,COMPLETED\n' +
            'tx-002,2026-09-20,SELL,VNM,50,90000,4500000,45000,COMPLETED\n'
        return new Blob([csv], {type: 'text/csv'})
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const transactions = ref<TransactionDTO[]>([])
const filter = ref<TransactionFilterVO>({
    type: 'ALL',
    dateFrom: '2026-08-26',
    dateTo: '2026-09-25',
    search: ''
})
const errorMessage = ref('')
const selectedTransactionId = ref<string | null>(null)
const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const filteredTransactions = computed(() => {
    let list = [...transactions.value]
    if (filter.value.type && filter.value.type !== 'ALL') {
        list = list.filter(tx => tx.type === filter.value.type)
    }
    if (filter.value.search && filter.value.search.trim()) {
        const q = filter.value.search.trim().toUpperCase()
        list = list.filter(tx => (tx.securitySymbol || '').includes(q))
    }
    if (filter.value.dateFrom) {
        const from = new Date(filter.value.dateFrom).getTime()
        list = list.filter(tx => new Date(tx.executedAt).getTime() >= from)
    }
    if (filter.value.dateTo) {
        const to = new Date(filter.value.dateTo).getTime() + 24 * 60 * 60 * 1000
        list = list.filter(tx => new Date(tx.executedAt).getTime() < to)
    }
    return list.sort((a, b) => new Date(b.executedAt).getTime() - new Date(a.executedAt).getTime())
})

const selectedTransaction = computed(() => {
    if (!selectedTransactionId.value) return null
    return filteredTransactions.value.find(tx => tx.id === selectedTransactionId.value) ?? null
})

const totalAmount = computed(() =>
    filteredTransactions.value.reduce((s, tx) => s + (tx.executedValue ?? 0), 0)
)

const totalFee = computed(() =>
    filteredTransactions.value.reduce((s, tx) => s + (tx.brokerFee ?? 0), 0)
)

const totalRealizedGain = computed(() =>
    filteredTransactions.value.reduce((s, tx) => s + (tx.realizedGain ?? 0), 0)
)

function typeBadgeClass(type: TransactionType): string {
    switch (type) {
        case 'BUY':
            return 'badge--buy'
        case 'SELL':
            return 'badge--sell'
        case 'DIVIDEND':
            return 'badge--dividend'
        case 'FEE':
            return 'badge--fee'
        case 'DEPOSIT':
            return 'badge--deposit'
        case 'WITHDRAW':
            return 'badge--withdraw'
    }
}

function typeLabel(type: TransactionType): string {
    switch (type) {
        case 'BUY':
            return t('PFL002D_17')
        case 'SELL':
            return t('PFL002D_18')
        case 'DIVIDEND':
            return t('PFL002D_19')
        case 'FEE':
            return t('PFL002D_20')
        case 'DEPOSIT':
            return t('PFL002D_21')
        case 'WITHDRAW':
            return t('PFL002D_22')
    }
}

function statusBadgeClass(status: TransactionStatus): string {
    switch (status) {
        case 'PENDING':
            return 'badge--pending'
        case 'COMPLETED':
            return 'badge--completed'
        case 'FAILED':
            return 'badge--failed'
        case 'CANCELLED':
            return 'badge--cancelled'
    }
}

function statusLabel(status: TransactionStatus): string {
    switch (status) {
        case 'PENDING':
            return t('PFL002D_23')
        case 'COMPLETED':
            return t('PFL002D_24')
        case 'FAILED':
            return t('PFL002D_25')
        case 'CANCELLED':
            return t('PFL002D_26')
    }
}

function gainColorClass(value: number | undefined): string {
    if (value === undefined) return ''
    if (value > 0) return 'gain--positive'
    if (value < 0) return 'gain--negative'
    return 'gain--neutral'
}

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData(portfolioId: string) {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const data = TransactionService.listTransactions(portfolioId, filter.value)
        transactions.value = data
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('PFL002D_28')
    }
}

function applyFilter(portfolioId: string) {
    screenState.value = 'FILTERING'
    loadData(portfolioId)
}

function clearFilters(portfolioId: string) {
    filter.value = {
        type: 'ALL',
        dateFrom: '2026-08-26',
        dateTo: '2026-09-25',
        search: ''
    }
    applyFilter(portfolioId)
}

async function exportTransactions(portfolioId: string) {
    screenState.value = 'EXPORTING'
    try {
        const blob = TransactionService.exportTransactions(portfolioId, filter.value)
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `transactions-${portfolioId}.csv`
        a.click()
        URL.revokeObjectURL(url)
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('PFL002D_29')
    }
}

function retry(portfolioId: string) {
    loadData(portfolioId)
}

function formatDate(iso: string): string {
    return iso.substring(0, 10).split('-').reverse().join('/')
}

function formatVND(value: number | undefined): string {
    if (value === undefined) return '—'
    return new Intl.NumberFormat('vi-VN').format(value) + ' ' + t('PFL002D_32')
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    transactions,
    filter,
    errorMessage,
    filteredTransactions,
    selectedTransaction,
    selectedTransactionId,
    totalAmount,
    totalFee,
    totalRealizedGain,
    typeBadgeClass,
    typeLabel,
    statusBadgeClass,
    statusLabel,
    gainColorClass,
    loadData,
    applyFilter,
    clearFilters,
    exportTransactions,
    retry,
    formatDate,
    formatVND,
    showToast,
    toast
}
