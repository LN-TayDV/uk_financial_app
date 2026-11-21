/**
 * ACC-002.c — Rút tiền (Withdraw Modal)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/ACC/002/c/SPEC.md
 * DOMAIN: .claude/screens/ACC/002/c/domain/
 *   - design.md → Bounded Context (Account Management)
 *   - service/ALGO-003 → calculateWithdrawalFee (INV-FEE-001)
 *   - service/ALGO-006 → validateWithdrawal (INV-WIT-001..005)
 *   - service/ALGO-007 → executeWithdrawal (WithdrawResponseVO)
 * ENTITY: ACC-002/a/entity/design.md → account, account_transaction
 *
 * Pattern: SDL-G / T6 — Setting Dialog (set-modal)
 * Zone: Z-DLG-BODY + Z-DLG-CMD
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (32 keys, pattern ACC002C_{N})
// ============================================================
export const i18n = {
    vi: {
        'ACC002C_1': 'Rút tiền',
        'ACC002C_10': 'Thực nhận',
        'ACC002C_11': 'Thời gian xử lý',
        'ACC002C_12': 'Xác nhận rút',
        'ACC002C_13': 'Hủy',
        'ACC002C_14': 'Số tiền phải lớn hơn 0',
        'ACC002C_15': 'Số tiền vượt quá số dư khả dụng',
        'ACC002C_16': 'Số tiền vượt quá hạn mức rút',
        'ACC002C_17': 'Vui lòng nhập số tài khoản',
        'ACC002C_18': 'Vui lòng nhập tên chủ tài khoản',
        'ACC002C_19': 'Rút tiền thành công',
        'ACC002C_2': 'Tài khoản',
        'ACC002C_20': 'Đã xảy ra lỗi khi rút tiền',
        'ACC002C_21': 'Đang xử lý...',
        'ACC002C_22': 'Đóng',
        'ACC002C_23': 'Số dư khả dụng',
        'ACC002C_24': 'ngày làm việc',
        'ACC002C_25': 'Đang xác thực...',
        'ACC002C_27': 'Rút tối đa',
        'ACC002C_28': 'Hạn mức rút hôm nay',
        'ACC002C_29': 'Đã rút hôm nay',
        'ACC002C_3': 'Mã tham chiếu',
        'ACC002C_30': 'Tài khoản nguồn',
        'ACC002C_31': 'Chọn ngân hàng',
        'ACC002C_32': 'Yêu cầu rút tiền đã được gửi. Thời gian xử lý 1-3 ngày làm việc.',
        'ACC002C_33': 'Thử lại',
        'ACC002C_34': 'Mở rút tiền',
        'ACC002C_35': 'Đã đóng',
        'ACC002C_36': 'Lưu ý',
        'ACC002C_4': 'Số tiền rút',
        'ACC002C_5': 'Khả dụng',
        'ACC002C_6': 'Ngân hàng nhận',
        'ACC002C_7': 'Số tài khoản',
        'ACC002C_8': 'Tên chủ tài khoản',
        'ACC002C_9': 'Phí rút tiền',
    },
    en: {
        'ACC002C_1': 'Withdraw Funds',
        'ACC002C_10': 'Net Amount',
        'ACC002C_11': 'Processing Time',
        'ACC002C_12': 'Confirm Withdrawal',
        'ACC002C_13': 'Cancel',
        'ACC002C_14': 'Amount must be greater than 0',
        'ACC002C_15': 'Amount exceeds available balance',
        'ACC002C_16': 'Amount exceeds withdrawal limit',
        'ACC002C_17': 'Please enter the account number',
        'ACC002C_18': 'Please enter the account holder name',
        'ACC002C_19': 'Withdrawal successful',
        'ACC002C_2': 'Account',
        'ACC002C_20': 'An error occurred during withdrawal',
        'ACC002C_21': 'Processing...',
        'ACC002C_22': 'Close',
        'ACC002C_23': 'Available Balance',
        'ACC002C_24': 'business days',
        'ACC002C_25': 'Validating...',
        'ACC002C_27': 'Maximum Withdrawal',
        'ACC002C_28': 'Daily Withdrawal Limit',
        'ACC002C_29': 'Withdrawn Today',
        'ACC002C_3': 'Reference',
        'ACC002C_30': 'Source Account',
        'ACC002C_31': 'Select bank',
        'ACC002C_32': 'Withdrawal request submitted. Processing takes 1-3 business days.',
        'ACC002C_33': 'Retry',
        'ACC002C_34': 'Open withdrawal',
        'ACC002C_35': 'Closed',
        'ACC002C_36': 'Note',
        'ACC002C_4': 'Withdrawal Amount',
        'ACC002C_5': 'Available',
        'ACC002C_6': 'Destination Bank',
        'ACC002C_7': 'Account Number',
        'ACC002C_8': 'Account Holder Name',
        'ACC002C_9': 'Withdrawal Fee',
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

/** TransactionStatus per design.md */
export type WithdrawStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'

/** Account summary pre-filled from parent ACC-002a */
export interface AccountSummary {
    accountId: string
    accountNumber: string
    bankName: string
    availableBalance: number
    pendingBalance: number
    totalBalance: number
    dailyWithdrawLimit: number
    todayWithdrawAmount: number
}

/** BankAccountVO per design.md §4 */
export interface BankAccountVO {
    bankCode: string
    bankAccountNumber: string
    bankAccountName: string
}

/** FeeBreakdown per design.md §4 (INV-FEE-001) */
export interface FeeBreakdown {
    amount: number
    fee: number
    netAmount: number
}

/** WithdrawRequestVO per design.md §4 + ALGO-006 input */
export interface WithdrawRequestVO {
    accountId: string
    amount: number
    bankCode: string
    bankAccountNumber: string
    bankAccountName: string
    reference: string
}

/** WithdrawResponseVO per design.md §4 + ALGO-007 output */
export interface WithdrawResponseVO {
    transactionId: string
    accountId: string
    amount: number
    fee: number
    netAmount: number
    reference: string
    status: WithdrawStatus
    availableBalance: number
    processingTime: string
    transactionDate: string
}

/** Validation error (INV-WIT-001..005) */
export interface ValidationError {
    field: 'amount' | 'bankAccountNumber' | 'bankAccountName' | 'bankCode'
    code: 'INV-WIT-001' | 'INV-WIT-002' | 'INV-WIT-003' | 'INV-WIT-004' | 'INV-WIT-005'
    message: string
}

/** Bank list for select (per ALGO-006) */
export const BANK_LIST = [
    {code: 'VCB', name: 'Vietcombank'},
    {code: 'CTG', name: 'VietinBank'},
    {code: 'BIDV', name: 'BIDV'},
    {code: 'TCB', name: 'Techcombank'},
    {code: 'MB', name: 'MBBank'},
    {code: 'ACB', name: 'ACB'},
    {code: 'VPB', name: 'VPBank'},
] as const

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-003, ALGO-006, ALGO-007
// ============================================================

/** Minimum and maximum withdrawal per design.md (INV-WIT-001/002/003) */

/**
 * WithdrawService — implements ALGO-003, ALGO-006, ALGO-007
 * In production: API calls to backend
 * In prototype: MOCK data matching entity schema
 */
export class WithdrawService {

    /**
     * ALGO-011: getAccountSummary (pre-fill from parent ACC-002a)
     */
    static getAccountSummary(accountId: string): AccountSummary {
        return {
            accountId,
            accountNumber: '1121 - Tiền gửi VND',
            bankName: 'VietinBank',
            availableBalance: 188_500_000,
            pendingBalance: 12_000_000,
            totalBalance: 200_500_000,
            dailyWithdrawLimit: 200_000_000,
            todayWithdrawAmount: 15_000_000,
        }
    }

    /**
     * Generate auto reference per ALGO-007 (INV-WIT-006)
     * Format: WIT_{YYYYMMDD}_{random4}
     */
    static generateReference(): string {
        const now = new Date()
        const yyyy = now.getFullYear()
        const mm = String(now.getMonth() + 1).padStart(2, '0')
        const dd = String(now.getDate()).padStart(2, '0')
        const rand4 = String(Math.floor(1000 + Math.random() * 9000))
        return `WIT_${yyyy}${mm}${dd}_${rand4}`
    }

    /**
     * ALGO-003: calculateWithdrawalFee (INV-FEE-001, INV-FEE-002)
     * fee = amount × 0.001, min 10,000, max 50,000 VND
     * netAmount = amount - fee
     */
    static calculateWithdrawalFee(amount: number): FeeBreakdown {
        const computedFee = amount * 0.001
        const fee = Math.min(50_000, Math.max(10_000, computedFee))
        return {
            amount,
            fee: Math.round(fee),
            netAmount: amount - Math.round(fee),
        }
    }

    /**
     * ALGO-006: validateWithdrawal
     * Returns array of validation errors (INV-WIT-001..005)
     */
    static validateWithdrawal(
        request: WithdrawRequestVO,
        account: AccountSummary,
    ): ValidationError[] {
        const errors: ValidationError[] = []

        // INV-WIT-001: amount > 0
        if (!request.amount || request.amount <= 0) {
            errors.push({
                field: 'amount',
                code: 'INV-WIT-001',
                message: 'ACC002C_14',
            })
        } else {
            // INV-WIT-002: amount <= availableBalance
            if (request.amount > account.availableBalance) {
                errors.push({
                    field: 'amount',
                    code: 'INV-WIT-002',
                    message: 'ACC002C_15',
                })
            }
            // INV-WIT-003: amount <= dailyWithdrawLimit - todayWithdrawAmount
            const remaining = account.dailyWithdrawLimit - account.todayWithdrawAmount
            if (request.amount > remaining) {
                errors.push({
                    field: 'amount',
                    code: 'INV-WIT-003',
                    message: 'ACC002C_16',
                })
            }
        }

        // INV-WIT-004: bankAccountNumber required
        if (!request.bankAccountNumber || request.bankAccountNumber.trim() === '') {
            errors.push({
                field: 'bankAccountNumber',
                code: 'INV-WIT-004',
                message: 'ACC002C_17',
            })
        }

        // INV-WIT-005: bankAccountName required
        if (!request.bankAccountName || request.bankAccountName.trim() === '') {
            errors.push({
                field: 'bankAccountName',
                code: 'INV-WIT-005',
                message: 'ACC002C_18',
            })
        }

        return errors
    }

    /**
     * ALGO-007: executeWithdrawal
     * In production: POST /api/accounts/{id}/withdraw
     */
    static async executeWithdrawal(request: WithdrawRequestVO): Promise<WithdrawResponseVO> {
        const feeBreakdown = WithdrawService.calculateWithdrawalFee(request.amount)
        return {
            transactionId: 'TXN_' + Date.now(),
            accountId: request.accountId,
            amount: request.amount,
            fee: feeBreakdown.fee,
            netAmount: feeBreakdown.netAmount,
            reference: request.reference,
            status: 'PENDING',
            availableBalance: 188_500_000 - request.amount,
            processingTime: '1-3 ngày làm việc',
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
export const request = ref<WithdrawRequestVO>({
    accountId: '',
    amount: 0,
    bankCode: '',
    bankAccountNumber: '',
    bankAccountName: '',
    reference: '',
})
export const errors = ref<ValidationError[]>([])
export const response = ref<WithdrawResponseVO | null>(null)
export const isOpen = ref(false)

// ============================================================
// LAYER 5: COMPUTED — derived state
// ============================================================

/** Remaining daily withdraw limit (display hint) */
export const remainingDailyLimit = computed((): number => {
    if (!account.value) return 0
    return account.value.dailyWithdrawLimit - account.value.todayWithdrawAmount
})

/** Fee breakdown — recomputed on amount change (INV-FEE-001) */
export const feeBreakdown = computed((): FeeBreakdown => {
    return WithdrawService.calculateWithdrawalFee(request.value.amount || 0)
})

/** Form valid? Used to enable [PRI Xác nhận] per SDL R36 */
export const isFormValid = computed((): boolean => {
    return (
        request.value.amount > 0 &&
        request.value.amount <= (account.value?.availableBalance ?? 0) &&
        request.value.amount <= remainingDailyLimit.value &&
        request.value.bankCode !== '' &&
        request.value.bankAccountNumber.trim() !== '' &&
        request.value.bankAccountName.trim() !== ''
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
        account.value = WithdrawService.getAccountSummary(accountId)
        request.value = {
            accountId: account.value.accountId,
            amount: 0,
            bankCode: '',
            bankAccountNumber: '',
            bankAccountName: '',
            reference: WithdrawService.generateReference(),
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
        errors.value = WithdrawService.validateWithdrawal(request.value, account.value)
    }
}

export function setBankCode(code: string) {
    request.value.bankCode = code
    if (account.value) {
        errors.value = WithdrawService.validateWithdrawal(request.value, account.value)
    }
}

export function setBankAccountNumber(num: string) {
    request.value.bankAccountNumber = num
    if (account.value) {
        errors.value = WithdrawService.validateWithdrawal(request.value, account.value)
    }
}

export function setBankAccountName(name: string) {
    request.value.bankAccountName = name
    if (account.value) {
        errors.value = WithdrawService.validateWithdrawal(request.value, account.value)
    }
}

export function regenerateReference() {
    request.value.reference = WithdrawService.generateReference()
}

export async function confirmWithdrawal() {
    if (!account.value) return
    // Re-validate
    const v = WithdrawService.validateWithdrawal(request.value, account.value)
    errors.value = v
    if (v.length > 0) return

    screenState.value = 'PROCESSING'
    try {
        const res = await WithdrawService.executeWithdrawal(request.value)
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

/** Copy text to clipboard (helper) */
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
