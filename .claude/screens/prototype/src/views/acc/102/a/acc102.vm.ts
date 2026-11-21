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
        'ACC102A_1': 'Chi tiết giao dịch',
        'ACC102A_10': 'Số tiền thực nhận',
        'ACC102A_11': 'Số dư trước GD',
        'ACC102A_12': 'Mã giao dịch',
        'ACC102A_13': 'Số dư sau GD',
        'ACC102A_14': 'Số dư đã được đối chiếu',
        'ACC102A_15': 'Ngân hàng',
        'ACC102A_16': 'Mã GD ngân hàng',
        'ACC102A_17': 'Tên ngân hàng',
        'ACC102A_18': 'Số TK ngân hàng',
        'ACC102A_19': 'Chủ TK ngân hàng',
        'ACC102A_2': 'Hóa đơn liên quan',
        'ACC102A_20': 'Phương thức thanh toán',
        'ACC102A_21': 'Mô tả',
        'ACC102A_22': 'Dòng thời gian',
        'ACC102A_23': 'Mã tham chiếu',
        'ACC102A_24': 'Thời lượng xử lý',
        'ACC102A_25': 'Không thể tải chi tiết giao dịch',
        'ACC102A_26': 'Đang tải chi tiết giao dịch...',
        'ACC102A_27': 'Quay lại',
        'ACC102A_28': 'Trang chủ',
        'ACC102A_29': 'Tài khoản',
        'ACC102A_3': 'Chưa có hóa đơn liên quan',
        'ACC102A_30': 'Thông tin giao dịch',
        'ACC102A_31': 'Số dư',
        'ACC102A_32': 'Mã ngân hàng',
        'ACC102A_33': 'Đã tạo',
        'ACC102A_34': 'Loại giao dịch',
        'ACC102A_35': 'Đã xử lý',
        'ACC102A_36': 'Hoàn tất',
        'ACC102A_37': 'Chuyển khoản',
        'ACC102A_38': 'Nạp tiền',
        'ACC102A_39': 'Rút tiền',
        'ACC102A_4': 'Trạng thái',
        'ACC102A_40': 'Số tiền',
        'ACC102A_41': 'Phí giao dịch',
        'ACC102A_42': 'Số tiền thực nhận',
        'ACC102A_43': 'Thử lại',
        'ACC102A_44': 'Đã hủy',
        'ACC102A_45': 'Hoàn tất',
        'ACC102A_46': 'Thất bại',
        'ACC102A_47': 'Đang xử lý',
        'ACC102A_48': 'Đang xử lý',
        'ACC102A_49': 'Nạp tiền',
        'ACC102A_5': 'Hoàn tất',
        'ACC102A_50': 'Rút tiền',
        'ACC102A_6': 'Đang xử lý',
        'ACC102A_7': 'Tài khoản',
        'ACC102A_8': 'Số tiền',
        'ACC102A_9': 'Phí giao dịch'
    },
    en: {
        'ACC102A_1': 'Transaction Detail',
        'ACC102A_10': 'Net Amount',
        'ACC102A_11': 'Balance Before',
        'ACC102A_12': 'Transaction ID',
        'ACC102A_13': 'Balance After',
        'ACC102A_14': 'Balance Reconciled',
        'ACC102A_15': 'Bank',
        'ACC102A_16': 'Bank Transaction ID',
        'ACC102A_17': 'Bank Name',
        'ACC102A_18': 'Bank Account No.',
        'ACC102A_19': 'Bank Account Holder',
        'ACC102A_2': 'Related Invoice',
        'ACC102A_20': 'Payment Method',
        'ACC102A_21': 'Description',
        'ACC102A_22': 'Timeline',
        'ACC102A_23': 'Reference',
        'ACC102A_24': 'Processing Duration',
        'ACC102A_25': 'Failed to load transaction detail',
        'ACC102A_26': 'Loading transaction detail...',
        'ACC102A_27': 'Back',
        'ACC102A_28': 'Home',
        'ACC102A_29': 'Account',
        'ACC102A_3': 'No related invoice',
        'ACC102A_30': 'Transaction Info',
        'ACC102A_31': 'Balance',
        'ACC102A_32': 'Bank Code',
        'ACC102A_33': 'Created',
        'ACC102A_34': 'Transaction Type',
        'ACC102A_35': 'Processed',
        'ACC102A_36': 'Completed',
        'ACC102A_37': 'Bank Transfer',
        'ACC102A_38': 'Deposit',
        'ACC102A_39': 'Withdraw',
        'ACC102A_4': 'Status',
        'ACC102A_40': 'Amount',
        'ACC102A_41': 'Fee',
        'ACC102A_42': 'Net Amount',
        'ACC102A_43': 'Retry',
        'ACC102A_44': 'Cancelled',
        'ACC102A_45': 'Completed',
        'ACC102A_46': 'Failed',
        'ACC102A_47': 'Processing',
        'ACC102A_48': 'Processing',
        'ACC102A_49': 'Deposit',
        'ACC102A_5': 'Completed',
        'ACC102A_50': 'Withdraw',
        'ACC102A_6': 'Processing',
        'ACC102A_7': 'Account',
        'ACC102A_8': 'Amount',
        'ACC102A_9': 'Transaction Fee'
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


