/**
 * ACC-002.a — Chi tiết tài khoản
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/ACC/002/a/SPEC.md
 * DOMAIN: .claude/screens/ACC/002/a/domain/
 *   - design.md → Bounded Context (ACC-Accounts)
 *   - service/ALGO-001 → calculateTotalBalance
 *   - service/ALGO-002 → calculateAvailableBalance
 *   - service/ALGO-011 → getAccountSummary
 *   - service/ALGO-012 → getTransactions
 * ENTITY: entity/design.md → account, account_transaction tables
 *
 * Pattern: SDL-A / T1 — Master-detail CRUD
 * Zone: Z-CMD + Z-SUB + Z-WORK + Z-AUX
 */

import {ref, computed} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (29 keys, pattern ACC002A_{N})
// ============================================================
export const i18n = {
    vi: {
        'ACC002A_1': 'Chi tiết tài khoản',
        'ACC002A_2': 'Tiền khả dụng',
        'ACC002A_3': 'Tiền đang xử lý',
        'ACC002A_4': 'Tổng số dư',
        'ACC002A_5': 'Số tài khoản',
        'ACC002A_6': 'Ngân hàng',
        'ACC002A_7': 'Loại tài khoản',
        'ACC002A_8': 'Tất cả',
        'ACC002A_9': 'Nạp tiền',
        'ACC002A_10': 'Rút tiền',
        'ACC002A_11': 'Lịch sử',
        'ACC002A_PERIOD_Q1': 'Q1-2026',
        'ACC002A_PERIOD_Q2': 'Q2-2026',
        'ACC002A_PERIOD_Q3': 'Q3-2026',
        'ACC002A_TYPE_TRADE': 'Giao dịch',
        'ACC002A_TYPE_DIVIDEND': 'Cổ tức',
        'ACC002A_COL_REFERENCE': 'Mã tham chiếu',
        'ACC002A_12': 'Quay lại',
        'ACC002A_13': 'Nạp tiền',
        'ACC002A_14': 'Rút tiền',
        'ACC002A_15': 'Làm mới',
        'ACC002A_16': 'Ngày',
        'ACC002A_17': 'Loại',
        'ACC002A_18': 'Số tiền',
        'ACC002A_19': 'Phí',
        'ACC002A_20': 'Thực nhận',
        'ACC002A_21': 'Trạng thái',
        'ACC002A_22': 'Đang xử lý',
        'ACC002A_23': 'Hoàn thành',
        'ACC002A_24': 'Thất bại',
        'ACC002A_25': 'Chưa có giao dịch nào',
        'ACC002A_26': 'Đã xảy ra lỗi khi tải dữ liệu',
        'ACC002A_27': 'Thử lại',
        'ACC002A_28': 'Áp dụng',
        'ACC002A_29': 'Xóa',
    },
    en: {
        'ACC002A_1': 'Account Detail',
        'ACC002A_2': 'Available Balance',
        'ACC002A_3': 'Pending Balance',
        'ACC002A_4': 'Total Balance',
        'ACC002A_5': 'Account Number',
        'ACC002A_6': 'Bank',
        'ACC002A_7': 'Account Type',
        'ACC002A_8': 'All',
        'ACC002A_9': 'Deposit',
        'ACC002A_10': 'Withdraw',
        'ACC002A_11': 'History',
        'ACC002A_12': 'Back',
        'ACC002A_13': 'Deposit',
        'ACC002A_PERIOD_Q1': 'Q1-2026',
        'ACC002A_PERIOD_Q2': 'Q2-2026',
        'ACC002A_PERIOD_Q3': 'Q3-2026',
        'ACC002A_TYPE_TRADE': 'Trade',
        'ACC002A_TYPE_DIVIDEND': 'Dividend',
        'ACC002A_COL_REFERENCE': 'Reference',
        'ACC002A_14': 'Withdraw',
        'ACC002A_15': 'Refresh',
        'ACC002A_16': 'Date',
        'ACC002A_17': 'Type',
        'ACC002A_18': 'Amount',
        'ACC002A_19': 'Fee',
        'ACC002A_20': 'Net Amount',
        'ACC002A_21': 'Status',
        'ACC002A_22': 'Processing',
        'ACC002A_23': 'Completed',
        'ACC002A_24': 'Failed',
        'ACC002A_25': 'No transactions yet',
        'ACC002A_26': 'Error loading data',
        'ACC002A_27': 'Retry',
        'ACC002A_28': 'Apply',
        'ACC002A_29': 'Clear',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

/** Account entity per entity/design.md#account */
export interface Account {
    id: string
    accountNumber: string
    bankName: string
    bankBranch: string
    bankCode: string
    type: 'PRIMARY' | 'MARGIN' | 'RETIREMENT' | 'CASH'
    availableBalance: number
    pendingBalance: number
    totalBalance: number
    dailyDepositLimit: number
    dailyWithdrawLimit: number
    todayDepositAmount: number
    todayWithdrawAmount: number
    status: 'ACTIVE' | 'FROZEN' | 'CLOSED'
    createdAt: string
    updatedAt: string
}

/** Account transaction per entity/design.md#account_transaction */
export interface AccountTransaction {
    id: string
    accountId: string
    type: 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST'
    amount: number
    fee: number
    netAmount: number
    balanceBefore: number
    balanceAfter: number
    status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
    reference: string
    bankTransactionId?: string
    bankCode?: string
    bankAccountNumber?: string
    bankAccountName?: string
    paymentMethod?: 'BANK_TRANSFER' | 'CARD'
    description?: string
    createdAt: string
    processedAt?: string
    completedAt?: string
}

/** Filter state for Z-AUX */
export interface TransactionFilter {
    period: string
    type: string
    status: string
    fromDate: string
    toDate: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-001 to ALGO-013
// ============================================================

/**
 * AccountService — implements ALGO-001..ALGO-013
 * In production: API calls to backend
 * In prototype: MOCK data matching entity schema
 */
export class AccountService {

    /**
     * ALGO-011: getAccountSummary
     */
    static getAccountSummary(accountId: string): Account {
        return {
            id: accountId,
            accountNumber: '1121 - Tiền gửi VND',
            bankName: 'Vietcombank',
            bankBranch: 'Chi nhánh Hà Nội',
            bankCode: 'VCB',
            type: 'PRIMARY',
            availableBalance: 188_500_000,
            pendingBalance: 12_000_000,
            totalBalance: 200_500_000,
            dailyDepositLimit: 500_000_000,
            dailyWithdrawLimit: 200_000_000,
            todayDepositAmount: 50_000_000,
            todayWithdrawAmount: 15_000_000,
            status: 'ACTIVE',
            createdAt: '2024-01-15T00:00:00Z',
            updatedAt: '2026-09-30T10:00:00Z',
        }
    }

    /**
     * ALGO-012: getTransactions
     */
    static getTransactions(accountId: string): AccountTransaction[] {
        return [
            {
                id: 'tx-001', accountId, type: 'DEPOSIT',
                amount: 50_000_000, fee: 0, netAmount: 50_000_000,
                balanceBefore: 138_500_000, balanceAfter: 188_500_000,
                status: 'COMPLETED', reference: 'NAP-20260930-001',
                paymentMethod: 'BANK_TRANSFER', description: 'Chuyển khoản từ NH Vietcombank',
                createdAt: '2026-09-30T09:30:00Z',
                processedAt: '2026-09-30T09:31:00Z',
                completedAt: '2026-09-30T09:32:00Z',
            },
            {
                id: 'tx-002', accountId, type: 'WITHDRAW',
                amount: 10_000_000, fee: 10_000, netAmount: 9_990_000,
                balanceBefore: 148_490_000, balanceAfter: 138_500_000,
                status: 'PENDING', reference: 'WIT-20260928-001',
                bankCode: 'VCB', bankAccountNumber: '1234567890', bankAccountName: 'Cty TNHH ABC',
                paymentMethod: 'BANK_TRANSFER', description: 'Thanh toán cho Cty ABC',
                createdAt: '2026-09-28T14:00:00Z',
            },
            {
                id: 'tx-003', accountId, type: 'TRADE',
                amount: 5_000_000, fee: 50_000, netAmount: 4_950_000,
                balanceBefore: 153_440_000, balanceAfter: 148_490_000,
                status: 'COMPLETED', reference: 'TRD-20260925-001',
                description: 'Mua cổ phiếu VNM',
                createdAt: '2026-09-25T10:00:00Z',
                completedAt: '2026-09-25T10:05:00Z',
            },
            {
                id: 'tx-004', accountId, type: 'DIVIDEND',
                amount: 3_500_000, fee: 0, netAmount: 3_500_000,
                balanceBefore: 149_940_000, balanceAfter: 153_440_000,
                status: 'COMPLETED', reference: 'DIV-20260920-001',
                description: 'Cổ tức VNM',
                createdAt: '2026-09-20T00:00:00Z',
                completedAt: '2026-09-20T00:00:00Z',
            },
            {
                id: 'tx-005', accountId, type: 'DEPOSIT',
                amount: 20_000_000, fee: 0, netAmount: 20_000_000,
                balanceBefore: 129_940_000, balanceAfter: 149_940_000,
                status: 'COMPLETED', reference: 'NAP-20260915-001',
                paymentMethod: 'BANK_TRANSFER', description: 'Chuyển khoản từ NH Techcombank',
                createdAt: '2026-09-15T11:00:00Z',
                completedAt: '2026-09-15T11:02:00Z',
            },
        ]
    }

    /**
     * ALGO-001: calculateTotalBalance
     */
    static calculateTotalBalance(transactions: AccountTransaction[]): number {
        return transactions
            .filter(tx => tx.status === 'COMPLETED')
            .reduce((bal, tx) => {
                if (['DEPOSIT', 'DIVIDEND', 'INTEREST'].includes(tx.type)) {
                    return bal + tx.amount
                }
                if (['WITHDRAW', 'TRADE', 'FEE'].includes(tx.type)) {
                    return bal - tx.netAmount
                }
                return bal
            }, 0)
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState = 'LOADING' | 'LOADED' | 'DEPOSITING' | 'WITHDRAWING' | 'ERROR'

export type Tab = 'ALL' | 'DEPOSIT' | 'WITHDRAW' | 'HISTORY'

export const screenState = ref<ScreenState>('LOADING')
export const activeTab = ref<Tab>('ALL')
export const account = ref<Account | null>(null)
export const transactions = ref<AccountTransaction[]>([])
export const filter = ref<TransactionFilter>({
    period: 'Q3-2026',
    type: 'ALL',
    status: 'ALL',
    fromDate: '',
    toDate: '',
})

// ============================================================
// LAYER 5: COMPUTED — derived state
// ============================================================

export const filteredTransactions = computed((): AccountTransaction[] => {
    let result = transactions.value

    // Tab filter
    if (activeTab.value === 'DEPOSIT') {
        result = result.filter(tx => tx.type === 'DEPOSIT')
    } else if (activeTab.value === 'WITHDRAW') {
        result = result.filter(tx => tx.type === 'WITHDRAW')
    } else if (activeTab.value === 'HISTORY') {
        result = result.filter(tx => tx.status === 'COMPLETED')
    }

    // Type filter
    if (filter.value.type !== 'ALL') {
        result = result.filter(tx => tx.type === filter.value.type)
    }

    // Status filter
    if (filter.value.status !== 'ALL') {
        result = result.filter(tx => tx.status === filter.value.status)
    }

    return result
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export async function loadData(accountId: string = 'acc-001') {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 200))
        account.value = AccountService.getAccountSummary(accountId)
        transactions.value = AccountService.getTransactions(accountId)
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function setTab(tab: Tab) {
    activeTab.value = tab
}

export function applyFilter() {
    // re-trigger computed via filter change
    filter.value = { ...filter.value }
}

export function clearFilter() {
    filter.value = {
        period: 'Q3-2026',
        type: 'ALL',
        status: 'ALL',
        fromDate: '',
        toDate: '',
    }
}

export async function deposit() {
    // In production: POST /api/accounts/{id}/deposit
    screenState.value = 'DEPOSITING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}

export async function withdraw() {
    screenState.value = 'WITHDRAWING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}

export function retry() {
    loadData(account.value?.id ?? 'acc-001')
}

export function goBack() {
    // Router navigation
    if (typeof window !== 'undefined') {
        window.history.back()
    }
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
    return d.toLocaleDateString('vi-VN', {day: '2-digit', month: '2-digit', year: '2-digit'})
}

export function transactionTypeColor(type: AccountTransaction['type']): string {
    if (['DEPOSIT', 'DIVIDEND', 'INTEREST'].includes(type)) return 'green'
    if (['WITHDRAW', 'TRADE', 'FEE'].includes(type)) return 'red'
    return 'gray'
}

export function statusColor(status: AccountTransaction['status']): string {
    if (status === 'COMPLETED') return 'green'
    if (status === 'PENDING' || status === 'PROCESSING') return 'yellow'
    if (status === 'FAILED' || status === 'CANCELLED') return 'red'
    return 'gray'
}
