import {currentLang} from '@/composables/useLanguage'

/**
 * ACC102 — Chi tiết giao dịch (Transaction Detail)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/ACC/102/a/acc-102.html
 *
 * Screen Type: S3 Detail
 * Pattern: SDL-A / T1 (Read-only Detail), Density: D2
 * Anchor: detailCard (primary)
 *
 * Domain trace:
 *   ALGO-005: TransactionDetailDto -> detailCard
 * Invariants:
 *   INV-TXN-V-004: balanceBefore + netAmount === balanceAfter (reconciliation)
 */
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC102_1': 'Chi tiết giao dịch',
        'ACC102_2': 'Mã giao dịch',
        'ACC102_3': 'Mã tham chiếu',
        'ACC102_4': 'Loại giao dịch',
        'ACC102_5': 'Nạp tiền',
        'ACC102_6': 'Rút tiền',
        'ACC102_7': 'Số tiền',
        'ACC102_8': 'Phí giao dịch',
        'ACC102_9': 'Số tiền thực nhận',
        'ACC102_10': 'Hóa đơn liên quan',
        'ACC102_11': 'Chưa có hóa đơn liên quan',
        'ACC102_12': 'Trạng thái',
        'ACC102_13': 'Hoàn tất',
        'ACC102_14': 'Đang xử lý',
        'ACC102_15': 'Tài khoản',
        'ACC102_16': 'Số tiền',
        'ACC102_17': 'Phí giao dịch',
        'ACC102_18': 'Số tiền thực nhận',
        'ACC102_19': 'Số dư trước GD',
        'ACC102_20': 'Số dư sau GD',
        'ACC102_21': 'Số dư đã được đối chiếu',
        'ACC102_22': 'Ngân hàng',
        'ACC102_23': 'Mã GD ngân hàng',
        'ACC102_24': 'Tên ngân hàng',
        'ACC102_25': 'Số TK ngân hàng',
        'ACC102_26': 'Chủ TK ngân hàng',
        'ACC102_27': 'Phương thức thanh toán',
        'ACC102_28': 'Mô tả',
        'ACC102_29': 'Dòng thời gian',
        'ACC102_30': 'Thời lượng xử lý',
        'ACC102_31': 'Không thể tải chi tiết giao dịch',
        'ACC102_32': 'Đang tải chi tiết giao dịch...',
        'ACC102_33': 'Quay lại',
        'ACC102_34': 'Trang chủ',
        'ACC102_35': 'Tài khoản',
        'ACC102_36': 'Thông tin giao dịch',
        'ACC102_37': 'Số dư',
        'ACC102_38': 'Mã ngân hàng',
        'ACC102_39': 'Đã tạo',
        'ACC102_40': 'Đã xử lý',
        'ACC102_41': 'Hoàn tất',
        'ACC102_42': 'Chuyển khoản',
        'ACC102_RETRY': 'Thử lại',
        'TRANSACTION_TYPE.DEPOSIT': 'Nạp tiền',
        'TRANSACTION_TYPE.WITHDRAW': 'Rút tiền',
        'TRANSACTION_STATUS.COMPLETED': 'Hoàn tất',
        'TRANSACTION_STATUS.PENDING': 'Đang xử lý',
        'TRANSACTION_STATUS.PROCESSING': 'Đang xử lý',
        'TRANSACTION_STATUS.FAILED': 'Thất bại',
        'TRANSACTION_STATUS.CANCELLED': 'Đã hủy'
    },
    en: {
        'ACC102_1': 'Transaction Detail',
        'ACC102_2': 'Transaction ID',
        'ACC102_3': 'Reference',
        'ACC102_4': 'Transaction Type',
        'ACC102_5': 'Deposit',
        'ACC102_6': 'Withdraw',
        'ACC102_7': 'Amount',
        'ACC102_8': 'Fee',
        'ACC102_9': 'Net Amount',
        'ACC102_10': 'Related Invoice',
        'ACC102_11': 'No related invoice',
        'ACC102_12': 'Status',
        'ACC102_13': 'Completed',
        'ACC102_14': 'Processing',
        'ACC102_15': 'Account',
        'ACC102_16': 'Amount',
        'ACC102_17': 'Transaction Fee',
        'ACC102_18': 'Net Amount',
        'ACC102_19': 'Balance Before',
        'ACC102_20': 'Balance After',
        'ACC102_21': 'Balance Reconciled',
        'ACC102_22': 'Bank',
        'ACC102_23': 'Bank Transaction ID',
        'ACC102_24': 'Bank Name',
        'ACC102_25': 'Bank Account No.',
        'ACC102_26': 'Bank Account Holder',
        'ACC102_27': 'Payment Method',
        'ACC102_28': 'Description',
        'ACC102_29': 'Timeline',
        'ACC102_30': 'Processing Duration',
        'ACC102_31': 'Failed to load transaction detail',
        'ACC102_32': 'Loading transaction detail...',
        'ACC102_33': 'Back',
        'ACC102_34': 'Home',
        'ACC102_35': 'Account',
        'ACC102_36': 'Transaction Info',
        'ACC102_37': 'Balance',
        'ACC102_38': 'Bank Code',
        'ACC102_39': 'Created',
        'ACC102_40': 'Processed',
        'ACC102_41': 'Completed',
        'ACC102_42': 'Bank Transfer',
        'ACC102_RETRY': 'Retry',
        'TRANSACTION_TYPE.DEPOSIT': 'Deposit',
        'TRANSACTION_TYPE.WITHDRAW': 'Withdraw',
        'TRANSACTION_STATUS.COMPLETED': 'Completed',
        'TRANSACTION_STATUS.PENDING': 'Processing',
        'TRANSACTION_STATUS.PROCESSING': 'Processing',
        'TRANSACTION_STATUS.FAILED': 'Failed',
        'TRANSACTION_STATUS.CANCELLED': 'Cancelled'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export type TransactionType = 'DEPOSIT' | 'WITHDRAW'
export type TransactionStatus = 'COMPLETED' | 'PENDING' | 'PROCESSING' | 'FAILED' | 'CANCELLED'

export interface TransactionDetail {
    transactionId: string
    accountId: string
    accountNumber: string
    type: TransactionType
    amount: number
    fee: number
    netAmount: number
    balanceBefore: number
    balanceAfter: number
    status: TransactionStatus
    reference: string
    bankTransactionId: string
    bankCode: string
    bankName: string
    bankAccountNumber: string
    bankAccountName: string
    paymentMethod: 'BANK_TRANSFER'
    description: string
    createdAt: string
    processedAt: string | null
    completedAt: string | null
}

const DomainDataSource = {
    // ALGO-005: TransactionDetailDto
    getTransactionDetail(_id: string): TransactionDetail {
        return {
            transactionId: 'GD-001',
            accountId: 'ACC-001',
            accountNumber: '1234567890',
            type: 'DEPOSIT',
            amount: 50000000,
            fee: 0,
            netAmount: 50000000,
            balanceBefore: 138500000,
            balanceAfter: 188500000,
            status: 'COMPLETED',
            reference: 'NAP-001',
            bankTransactionId: 'NH-20260630-001',
            bankCode: 'VCB',
            bankName: 'Vietcombank',
            bankAccountNumber: '0987654321',
            bankAccountName: 'Cong ty ABC',
            paymentMethod: 'BANK_TRANSFER',
            description: 'Thanh toan tu khach hang ABC',
            createdAt: '2026-06-30T08:00:00Z',
            processedAt: '2026-06-30T08:15:00Z',
            completedAt: '2026-06-30T08:30:00Z'
        }
    },

    // INV-TXN-V-004: balanceBefore + netAmount === balanceAfter
    checkBalanceReconciliation(data: TransactionDetail): boolean {
        return data.balanceBefore + data.netAmount === data.balanceAfter
    }
}

export const currentTransactionId = 'GD-001'
export const tx = computed<TransactionDetail>(() =>
    DomainDataSource.getTransactionDetail(currentTransactionId)
)

// ============================================================
// LAYER 4/5: VIEW STATE & ACTIONS
// ============================================================
export const error = ref(false)

export function retry() {
    error.value = false
}

export const typeText = computed(() => t('TRANSACTION_TYPE.' + tx.value.type))
export const typeBadgeClass = computed(() =>
    tx.value.type === 'DEPOSIT' ? 'badge--deposit' : 'badge--withdraw'
)

export const statusText = computed(() => t('TRANSACTION_STATUS.' + tx.value.status))
export const statusBadgeClass = computed(() => {
    switch (tx.value.status) {
        case 'COMPLETED':
            return 'badge--completed'
        case 'PENDING':
        case 'PROCESSING':
            return 'badge--pending'
        default:
            return 'badge--failed'
    }
})

export const sign = computed(() => (tx.value.type === 'DEPOSIT' ? '+' : '-'))
export const amountClass = computed(() =>
    tx.value.type === 'WITHDRAW' ? 'amount-value--negative' : ''
)

// INV-TXN-V-004
export const reconciled = computed(() =>
    DomainDataSource.checkBalanceReconciliation(tx.value)
)

export interface TimelineStep {
    labelKey: string
    time: string
    done: boolean
    current: boolean
}

export const timelineSteps = computed<TimelineStep[]>(() => {
    const d = tx.value
    return [
        {
            labelKey: 'ACC102_39',
            time: fmtDateTime(d.createdAt),
            done: true,
            current: false
        },
        {
            labelKey: 'ACC102_40',
            time: d.processedAt ? fmtDateTime(d.processedAt) : '—',
            done: !!d.processedAt,
            current: !!d.processedAt && !d.completedAt
        },
        {
            labelKey: 'ACC102_41',
            time: d.completedAt ? fmtDateTime(d.completedAt) : '—',
            done: !!d.completedAt,
            current: false
        }
    ]
})

export const durationText = computed(() =>
    formatDuration(tx.value.createdAt, tx.value.completedAt)
)

export const paymentMethodText = computed(() => t('ACC102_42'))

// ============================================================
// FORMATTERS
// ============================================================
export function fmtNum(v: number): string {
    return v.toLocaleString('vi-VN')
}

export function fmtMoney(v: number): string {
    return fmtNum(v) + ' VND'
}

/**
 * Deterministic ISO → '30/06/2026 08:00:00' (no timezone drift).
 * Mock timestamps carry no offset; slicing keeps display identical to the HTML mock.
 */
export function fmtDateTime(iso: string): string {
    return `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)} ${iso.slice(11, 19)}`
}

export function formatDuration(startIso: string | null, endIso: string | null): string {
    if (!startIso || !endIso) return '—'
    const ms = new Date(endIso).getTime() - new Date(startIso).getTime()
    const minutes = Math.round(ms / 60000)
    if (minutes < 60) return minutes + ' phút'
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours + ' giờ ' + mins + ' phút'
}


