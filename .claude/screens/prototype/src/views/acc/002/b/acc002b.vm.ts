/**
 * ACC-002.b — Nạp tiền (Deposit Modal)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/ACC/002/b/SPEC.md
 * DOMAIN: .claude/screens/ACC/002/b/domain/
 *   - design.md → Bounded Context (Account Management)
 *   - service/ALGO-004 → validateDeposit (INV-DEP-001..003)
 *   - service/ALGO-005 → executeDeposit (DepositResponseVO)
 * ENTITY: ACC-002/a/entity/design.md → account, account_transaction
 *
 * Pattern: SDL-G / T6 — Setting Dialog (set-modal)
 * Zone: Z-DLG-BODY + Z-DLG-CMD
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (32 keys, pattern ACC002B_{N})
// ============================================================
export const i18n = {
    vi: {
        'ACC002B_1': 'Nạp tiền',
        'ACC002B_10': 'Nội dung',
        'ACC002B_11': 'Xác nhận nạp',
        'ACC002B_12': 'Hủy',
        'ACC002B_13': 'Số tiền phải lớn hơn 0',
        'ACC002B_14': 'Số tiền vượt quá hạn mức',
        'ACC002B_15': 'Vui lòng chọn phương thức',
        'ACC002B_16': 'Nạp tiền thành công',
        'ACC002B_17': 'Đã xảy ra lỗi khi nạp tiền',
        'ACC002B_18': 'Đang xử lý...',
        'ACC002B_19': 'Đóng',
        'ACC002B_2': 'Tài khoản',
        'ACC002B_20': 'Số dư khả dụng',
        'ACC002B_21': 'Nạp tối thiểu',
        'ACC002B_22': 'Nạp tối đa',
        'ACC002B_23': 'Đang xác thực...',
        'ACC002B_24': 'Tài khoản nhận',
        'ACC002B_25': 'Lưu ý',
        'ACC002B_26': 'Vui lòng ghi đúng nội dung chuyển khoản để hệ thống tự động xử lý.',
        'ACC002B_27': 'Copy',
        'ACC002B_28': 'Số dư sau nạp',
        'ACC002B_29': 'Mã giao dịch',
        'ACC002B_3': 'Số tài khoản',
        'ACC002B_30': 'Ngày giờ',
        'ACC002B_31': 'Chuyển khoản ngân hàng',
        'ACC002B_32': 'Thẻ',
        'ACC002B_33': 'Thử lại',
        'ACC002B_34': 'Đã copy',
        'ACC002B_35': 'Copy thất bại',
        'ACC002B_36': 'Phí',
        'ACC002B_37': 'Mở nạp tiền',
        'ACC002B_38': 'Đã đóng',
        'ACC002B_4': 'Số tiền nạp',
        'ACC002B_5': 'Phương thức thanh toán',
        'ACC002B_6': 'Nội dung chuyển khoản',
        'ACC002B_7': 'Thông tin chuyển khoản',
        'ACC002B_8': 'Ngân hàng',
        'ACC002B_9': 'Số tài khoản',
    },
    en: {
        'ACC002B_1': 'Deposit Funds',
        'ACC002B_10': 'Reference',
        'ACC002B_11': 'Confirm Deposit',
        'ACC002B_12': 'Cancel',
        'ACC002B_13': 'Amount must be greater than 0',
        'ACC002B_14': 'Amount exceeds deposit limit',
        'ACC002B_15': 'Please select a payment method',
        'ACC002B_16': 'Deposit successful',
        'ACC002B_17': 'An error occurred during deposit',
        'ACC002B_18': 'Processing...',
        'ACC002B_19': 'Close',
        'ACC002B_2': 'Account',
        'ACC002B_20': 'Available Balance',
        'ACC002B_21': 'Minimum Deposit',
        'ACC002B_22': 'Maximum Deposit',
        'ACC002B_23': 'Validating...',
        'ACC002B_24': 'Destination Account',
        'ACC002B_25': 'Note',
        'ACC002B_26': 'Please use the exact transfer reference for automatic processing.',
        'ACC002B_27': 'Copy',
        'ACC002B_28': 'Balance After Deposit',
        'ACC002B_29': 'Transaction ID',
        'ACC002B_3': 'Account Number',
        'ACC002B_30': 'Date Time',
        'ACC002B_31': 'Bank Transfer',
        'ACC002B_32': 'Card',
        'ACC002B_33': 'Retry',
        'ACC002B_34': 'Copied',
        'ACC002B_35': 'Copy failed',
        'ACC002B_36': 'Fee',
        'ACC002B_37': 'Open deposit',
        'ACC002B_38': 'Closed',
        'ACC002B_4': 'Deposit Amount',
        'ACC002B_5': 'Payment Method',
        'ACC002B_6': 'Transfer Reference',
        'ACC002B_7': 'Transfer Details',
        'ACC002B_8': 'Bank',
        'ACC002B_9': 'Account Number',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per domain/design.md §4
// ============================================================

/** PaymentMethod per design.md */
export type PaymentMethod = 'BANK_TRANSFER' | 'CARD'

/** TransactionStatus per design.md */
export type DepositStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED'

/** Account summary pre-filled from parent ACC-002a */
export interface AccountSummary {
    accountId: string
    accountNumber: string
    bankName: string
    bankAccountName: string
    availableBalance: number
    pendingBalance: number
    totalBalance: number
    dailyDepositLimit: number
    todayDepositAmount: number
}

/** DepositRequestVO per design.md §4 + ALGO-004 input */
export interface DepositRequestVO {
    accountId: string
    amount: number
    paymentMethod: PaymentMethod
    reference: string
}

/** DepositResponseVO per design.md §4 + ALGO-005 output */
export interface DepositResponseVO {
    transactionId: string
    accountId: string
    amount: number
    fee: number
    netAmount: number
    reference: string
    status: DepositStatus
    availableBalance: number
    transactionDate: string
}

/** Validation error (INV-DEP-001..003) */
export interface ValidationError {
    field: 'amount' | 'paymentMethod' | 'reference'
    code: 'INV-DEP-001' | 'INV-DEP-002' | 'INV-DEP-003'
    message: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-004, ALGO-005
// ============================================================

/** Minimum and maximum deposit per design.md (INV-DEP-001/002) */
const MAX_DAILY_DEPOSIT = 500_000_000

/**
 * DepositService — implements ALGO-004, ALGO-005
 * In production: API calls to backend
 * In prototype: MOCK data matching entity schema
 */
export class DepositService {

    /**
     * ALGO-011: getAccountSummary (pre-fill from parent ACC-002a)
     */
    static getAccountSummary(accountId: string): AccountSummary {
        return {
            accountId,
            accountNumber: '1121 - Tiền gửi VND',
            bankName: 'VietinBank',
            bankAccountName: 'Cty TNHH ABC',
            availableBalance: 188_500_000,
            pendingBalance: 12_000_000,
            totalBalance: 200_500_000,
            dailyDepositLimit: MAX_DAILY_DEPOSIT,
            todayDepositAmount: 50_000_000,
        }
    }

    /**
     * Generate auto reference per ALGO-005 (INV-DEP-004)
     * Format: NAP_{YYYYMMDD}_{random4}
     */
    static generateReference(): string {
        const now = new Date()
        const yyyy = now.getFullYear()
        const mm = String(now.getMonth() + 1).padStart(2, '0')
        const dd = String(now.getDate()).padStart(2, '0')
        const rand4 = String(Math.floor(1000 + Math.random() * 9000))
        return `NAP_${yyyy}${mm}${dd}_${rand4}`
    }

    /**
     * ALGO-004: validateDeposit
     * Returns array of validation errors (INV-DEP-001, INV-DEP-002, INV-DEP-003)
     */
    static validateDeposit(
        request: DepositRequestVO,
        account: AccountSummary,
    ): ValidationError[] {
        const errors: ValidationError[] = []

        // INV-DEP-001: amount > 0
        if (!request.amount || request.amount <= 0) {
            errors.push({
                field: 'amount',
                code: 'INV-DEP-001',
                message: 'ACC002B_13',
            })
        } else {
            // INV-DEP-002: amount <= dailyDepositLimit - todayDepositAmount
            const remaining = account.dailyDepositLimit - account.todayDepositAmount
            if (request.amount > remaining) {
                errors.push({
                    field: 'amount',
                    code: 'INV-DEP-002',
                    message: 'ACC002B_14',
                })
            }
        }

        // INV-DEP-003: paymentMethod required
        if (!request.paymentMethod) {
            errors.push({
                field: 'paymentMethod',
                code: 'INV-DEP-003',
                message: 'ACC002B_15',
            })
        }

        return errors
    }

    /**
     * ALGO-005: executeDeposit
     * In production: POST /api/accounts/{id}/deposit
     */
    static async executeDeposit(request: DepositRequestVO): Promise<DepositResponseVO> {
        // INV-DEP-005: fee = 0 for deposit
        return {
            transactionId: 'TXN_' + Date.now(),
            accountId: request.accountId,
            amount: request.amount,
            fee: 0,
            netAmount: request.amount,
            reference: request.reference,
            status: 'PENDING',
            availableBalance: 188_500_000 + request.amount,
            transactionDate: new Date().toISOString(),
        }
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'IDLE'
    | 'PROCESSING'
    | 'SUCCESS'
    | 'ERROR'
    | 'CLOSED'

export const screenState = ref<ScreenState>('INITIAL')
export const account = ref<AccountSummary | null>(null)
export const request = ref<DepositRequestVO>({
    accountId: '',
    amount: 0,
    paymentMethod: 'BANK_TRANSFER',
    reference: '',
})
export const errors = ref<ValidationError[]>([])
export const response = ref<DepositResponseVO | null>(null)
export const isOpen = ref(false)

// ============================================================
// LAYER 5: COMPUTED — derived state
// ============================================================

/** Remaining daily limit (display hint) */
export const remainingDailyLimit = computed((): number => {
    if (!account.value) return 0
    return account.value.dailyDepositLimit - account.value.todayDepositAmount
})

/** Form valid? Used to enable [PRI Xác nhận] per SDL R36 */
export const isFormValid = computed((): boolean => {
    return (
        request.value.amount > 0 &&
        request.value.amount <= remainingDailyLimit.value &&
        request.value.paymentMethod !== undefined &&
        request.value.paymentMethod !== null &&
        request.value.paymentMethod !== ('' as unknown as PaymentMethod)
    )
})

/** Error for a specific field */
export function fieldError(field: ValidationError['field']): string | null {
    const err = errors.value.find(e => e.field === field)
    return err ? err.message : null
}

// ============================================================
// LAYER 6: ACTIONS — per SPEC §6
// ============================================================

export async function openModal(accountId: string = 'acc-001') {
    isOpen.value = true
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 150))
        account.value = DepositService.getAccountSummary(accountId)
        request.value = {
            accountId: account.value.accountId,
            amount: 0,
            paymentMethod: 'BANK_TRANSFER',
            reference: DepositService.generateReference(),
        }
        errors.value = []
        response.value = null
        screenState.value = 'IDLE'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function closeModal() {
    isOpen.value = false
    screenState.value = 'CLOSED'
    errors.value = []
    response.value = null
}

export function setAmount(value: number) {
    request.value.amount = value
    if (account.value) {
        errors.value = DepositService.validateDeposit(request.value, account.value)
    }
}

export function setPaymentMethod(method: PaymentMethod) {
    request.value.paymentMethod = method
    if (account.value) {
        errors.value = DepositService.validateDeposit(request.value, account.value)
    }
}

export function regenerateReference() {
    request.value.reference = DepositService.generateReference()
}

export async function confirmDeposit() {
    if (!account.value) return
    // Re-validate
    const v = DepositService.validateDeposit(request.value, account.value)
    errors.value = v
    if (v.length > 0) return

    screenState.value = 'PROCESSING'
    try {
        const res = await DepositService.executeDeposit(request.value)
        response.value = res
        screenState.value = 'SUCCESS'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function retry() {
    screenState.value = 'IDLE'
    errors.value = []
}

/** Copy text to clipboard (helper for copy buttons) */
export async function copyToClipboard(text: string): Promise<boolean> {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return false
    try {
        await navigator.clipboard.writeText(text)
        return true
    } catch {
        return false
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

export function formatDateTime(iso: string): string {
    if (!iso) return ''
    const d = new Date(iso)
    return d.toLocaleString('vi-VN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    })
}
