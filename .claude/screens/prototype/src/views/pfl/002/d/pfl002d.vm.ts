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
        'PFL002D_2': 'Xuất',
        'PFL002D_3': 'Xóa bộ lọc',
        'PFL002D_4': 'Loại',
        'PFL002D_5': 'Từ ngày',
        'PFL002D_6': 'Đến ngày',
        'PFL002D_7': 'Tìm kiếm',
        'PFL002D_8': 'Ngày',
        'PFL002D_9': 'Loại',
        'PFL002D_10': 'Mã',
        'PFL002D_11': 'SL',
        'PFL002D_12': 'Giá',
        'PFL002D_13': 'Tổng',
        'PFL002D_14': 'Phí',
        'PFL002D_15': 'Lãi đã thực hiện',
        'PFL002D_16': 'Trạng thái',
        'PFL002D_17': 'Mua',
        'PFL002D_18': 'Bán',
        'PFL002D_19': 'Cổ tức',
        'PFL002D_20': 'Phí',
        'PFL002D_21': 'Nạp tiền',
        'PFL002D_22': 'Rút tiền',
        'PFL002D_23': 'Chờ khớp',
        'PFL002D_24': 'Đã khớp',
        'PFL002D_25': 'Thất bại',
        'PFL002D_26': 'Đã hủy',
        'PFL002D_27': 'Chưa có giao dịch nào',
        'PFL002D_28': 'Đã xảy ra lỗi khi tải. Thử lại?',
        'PFL002D_29': 'Xuất file thất bại. Thử lại?',
        'PFL002D_30': 'Đang tải...',
        'PFL002D_31': 'đ',
        'PFL002D_32': 'Thử lại',
        'PFL002D_54': 'Đóng',
        'PFL002D_55': 'Thao tác hàng loạt',
    },
    en: {
        'PFL002D_1': 'Transactions',
        'PFL002D_2': 'Export',
        'PFL002D_3': 'Clear Filters',
        'PFL002D_4': 'Type',
        'PFL002D_5': 'From Date',
        'PFL002D_6': 'To Date',
        'PFL002D_7': 'Search',
        'PFL002D_8': 'Date',
        'PFL002D_9': 'Type',
        'PFL002D_10': 'Symbol',
        'PFL002D_11': 'Qty',
        'PFL002D_12': 'Price',
        'PFL002D_13': 'Amount',
        'PFL002D_14': 'Fee',
        'PFL002D_15': 'Realized Gain',
        'PFL002D_16': 'Status',
        'PFL002D_17': 'Buy',
        'PFL002D_18': 'Sell',
        'PFL002D_19': 'Dividend',
        'PFL002D_20': 'Fee',
        'PFL002D_21': 'Deposit',
        'PFL002D_22': 'Withdraw',
        'PFL002D_23': 'Pending',
        'PFL002D_24': 'Completed',
        'PFL002D_25': 'Failed',
        'PFL002D_26': 'Cancelled',
        'PFL002D_27': 'No transactions yet',
        'PFL002D_28': 'Failed to load. Retry?',
        'PFL002D_29': 'Export failed. Retry?',
        'PFL002D_30': 'Loading...',
        'PFL002D_31': 'VND',
        'PFL002D_32': 'Retry',
        'PFL002D_54': 'Close',
        'PFL002D_55': 'Bulk Action',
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
    return new Intl.NumberFormat('vi-VN').format(value) + ' ' + t('PFL002D_31')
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
    formatVND
}
