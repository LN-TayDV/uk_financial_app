import {currentLang} from '@/composables/useLanguage'

/**
 * SYS103 ViewModel — Tài khoản thanh khoản mặc định (Liquidity Default)
 *
 * Capability: C6 — `LiquidityDefault` (con trỏ tới 1 trong N tài khoản).
 * Contract:   `GET/PUT /api/v1/sys/coa-defaults` → `uk.core/fixtures/api_registry/sys-coa-defaults.json`
 * Master list: CAS-101 (Cấu hình nguồn dữ liệu dòng tiền) — cross-link, KHÔNG phải parent.
 *
 * Bằng chứng: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C6), §4, §5 (BR-SYS103-01/02)
 * Thiết kế:   `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.3, §6
 */

import {computed, reactive, ref} from 'vue'
import {getCoaDefaults, updateCoaDefaults} from '@/services/sysApi'
import type {CashAccount} from '@/services/sysFixtures'

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR'
    | 'EMPTY_ACCOUNTS'

export interface FormErrors {
    defaultAccountId?: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        SYS103_TITLE: 'Tài khoản thanh khoản mặc định',
        SYS103_SUBTITLE: 'Tài khoản hiển thị mặc định trên bảng điều khiển dòng tiền (CAS-001)',
        SYS103_LOADING: 'Đang tải…',
        SYS103_ERROR: 'Đã xảy ra lỗi',
        SYS103_SAVE: 'Lưu',
        SYS103_CANCEL: 'Hủy',
        SYS103_LINK_CAS101: 'Cấu hình tài khoản ngân hàng → CAS-101',
        SYS103_SECTION_ACCOUNTS: 'Danh sách tài khoản thanh khoản',
        SYS103_DEFAULT_ACCOUNT: 'Tài khoản mặc định',
        SYS103_SELECT_ACCOUNT: 'Chọn một tài khoản làm mặc định',
        SYS103_COL_BANK: 'Ngân hàng',
        SYS103_COL_ACCOUNT: 'Số tài khoản',
        SYS103_COL_GL: 'TK kế toán',
        SYS103_COL_CURRENCY: 'Tiền tệ',
        SYS103_EMPTY_ACCOUNTS: 'Chưa có tài khoản thanh khoản',
        SYS103_EMPTY_ACCOUNTS_HINT:
            'Chưa có tài khoản nào được liên kết. Hãy cấu hình tài khoản ngân hàng tại CAS-101 trước khi chọn mặc định.',
        SYS103_EMPTY_ACCOUNTS_LINK: 'Cấu hình tài khoản → CAS-101',
        SYS103_SAVED: 'Đã lưu tài khoản thanh khoản mặc định',
        SYS103_ERROR_RETRY: 'Không lưu được tài khoản mặc định.',
        SYS103_CHANGES_DISCARDED: 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        SYS103_RETRY: 'Thử lại',
        SYS103_HINT: 'Chọn tài khoản nào là nguồn thanh khoản mặc định của dashboard dòng tiền.',
        SYS103_VALIDATION_REQUIRED: 'Vui lòng chọn một tài khoản mặc định.',
        SYS103_VALIDATION_UNKNOWN: 'Tài khoản đã chọn không còn tồn tại trong danh sách.',
        SYS103_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
    },
    en: {
        SYS103_TITLE: 'Default liquidity account',
        SYS103_SUBTITLE: 'Account shown by default on the cash-flow dashboard (CAS-001)',
        SYS103_LOADING: 'Loading…',
        SYS103_ERROR: 'Something went wrong',
        SYS103_SAVE: 'Save',
        SYS103_CANCEL: 'Cancel',
        SYS103_LINK_CAS101: 'Configure bank accounts → CAS-101',
        SYS103_SECTION_ACCOUNTS: 'Liquidity accounts',
        SYS103_DEFAULT_ACCOUNT: 'Default account',
        SYS103_SELECT_ACCOUNT: 'Select one account as the default',
        SYS103_COL_BANK: 'Bank',
        SYS103_COL_ACCOUNT: 'Account number',
        SYS103_COL_GL: 'GL account',
        SYS103_COL_CURRENCY: 'Currency',
        SYS103_EMPTY_ACCOUNTS: 'No liquidity accounts',
        SYS103_EMPTY_ACCOUNTS_HINT:
            'No bank account is linked yet. Configure bank accounts in CAS-101 before picking a default.',
        SYS103_EMPTY_ACCOUNTS_LINK: 'Configure accounts → CAS-101',
        SYS103_SAVED: 'Default liquidity account saved',
        SYS103_ERROR_RETRY: 'Could not save the default account.',
        SYS103_CHANGES_DISCARDED: 'You have unsaved changes. Discard?',
        SYS103_RETRY: 'Retry',
        SYS103_HINT: 'Choose which account is the default liquidity source of the cash-flow dashboard.',
        SYS103_VALIDATION_REQUIRED: 'Please select a default account.',
        SYS103_VALIDATION_UNKNOWN: 'The selected account no longer exists in the list.',
        SYS103_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const state = ref<ScreenState>('INITIAL')
export const cashFlowAccounts = ref<CashAccount[]>([])
export const defaultAccountId = ref<string>('')
export const originalDefaultAccountId = ref<string>('')
export const hasChanges = ref(false)
export const errors = reactive<FormErrors>({})
export const saveError = ref<string | null>(null)
export const loadError = ref<string | null>(null)

// ============ Computed ============

export const isLoading = computed((): boolean => state.value === 'LOADING')
export const isSaving = computed((): boolean => state.value === 'SAVING')
export const isError = computed((): boolean => state.value === 'ERROR')
export const isSaved = computed((): boolean => state.value === 'SAVED')
export const isEmptyAccounts = computed((): boolean => state.value === 'EMPTY_ACCOUNTS')
export const isDirty = computed((): boolean => state.value === 'DIRTY')

export const canSave = computed((): boolean => {
    return (
        (state.value === 'LOADED' || state.value === 'DIRTY') &&
        !!defaultAccountId.value &&
        hasChanges.value
    )
})

export const showSaveOrCancel = computed((): boolean => hasChanges.value)

export const getStateLabel = computed((): string => {
    switch (state.value) {
        case 'LOADING': return t('SYS103_LOADING')
        case 'ERROR': return saveError.value || loadError.value || t('SYS103_ERROR')
        case 'SAVED': return t('SYS103_SAVED')
        case 'EMPTY_ACCOUNTS': return t('SYS103_EMPTY_ACCOUNTS_HINT')
        default: return ''
    }
})

/** Nhãn hiển thị của một tài khoản — dùng cho radio list. */
export function accountLabel(account: CashAccount): string {
    return `${account.bank} · ${account.accountId}`
}

// ============ Validation ============

export function validateForm(): boolean {
    if (!defaultAccountId.value) {
        errors.defaultAccountId = t('SYS103_VALIDATION_REQUIRED')
        return false
    }
    const exists = cashFlowAccounts.value.some(a => a.accountId === defaultAccountId.value)
    if (!exists) {
        errors.defaultAccountId = t('SYS103_VALIDATION_UNKNOWN')
        return false
    }
    errors.defaultAccountId = undefined
    return true
}

// ============ Actions ============

export async function loadData(): Promise<void> {
    state.value = 'LOADING'
    loadError.value = null
    saveError.value = null
    errors.defaultAccountId = undefined

    try {
        const res = await getCoaDefaults()
        cashFlowAccounts.value = res.cashAccounts
        defaultAccountId.value = res.defaultCf01AccountId
        originalDefaultAccountId.value = res.defaultCf01AccountId
        hasChanges.value = false
        state.value = res.cashAccounts.length === 0 ? 'EMPTY_ACCOUNTS' : 'LOADED'
    } catch (e) {
        loadError.value = t('SYS103_ERROR')
        state.value = 'ERROR'
    }
}

export function onAccountChange(accountId: string): void {
    defaultAccountId.value = accountId
    hasChanges.value = true
    errors.defaultAccountId = undefined
    state.value = 'DIRTY'
}

export async function onSave(): Promise<boolean> {
    if (!validateForm()) {
        state.value = 'ERROR'
        return false
    }

    state.value = 'SAVING'
    saveError.value = null

    try {
        await updateCoaDefaults({defaultCf01AccountId: defaultAccountId.value})
        originalDefaultAccountId.value = defaultAccountId.value
        hasChanges.value = false
        state.value = 'SAVED'

        setTimeout(() => {
            if (state.value === 'SAVED') {
                state.value = 'LOADED'
            }
        }, 3000)

        return true
    } catch (e) {
        saveError.value = t('SYS103_ERROR_RETRY')
        state.value = 'ERROR'
        return false
    }
}

export function onCancel(): boolean {
    if (hasChanges.value) {
        const confirmed = confirm(t('SYS103_CHANGES_DISCARDED'))
        if (!confirmed) return false
    }
    defaultAccountId.value = originalDefaultAccountId.value
    hasChanges.value = false
    errors.defaultAccountId = undefined
    state.value = 'LOADED'
    return true
}

export async function onRetry(): Promise<void> {
    await loadData()
}
