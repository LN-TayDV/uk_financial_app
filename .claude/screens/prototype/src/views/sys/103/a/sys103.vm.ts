import {currentLang} from '@/composables/useLanguage'

/**
 * SYS103 ViewModel — Ngân hàng
 */
import {ref} from 'vue'

// ============ Types ============
export interface BankAccount {
    bank: string
    accountNumber: string
    isDefault: boolean
}

// ============ i18n ============
export const i18n = {
    vi: {
        SYS103_1: 'Ngân hàng',
        SYS103_2: 'Tài khoản nguồn thanh khoản',
        SYS103_3: 'Mặc định',
        SYS103_4: 'Mở cấu hình chi tiết',
        SYS103_5: 'Tài khoản mặc định',
        SYS103_6: 'Hiển thị mặc định trên CF-01',
        SYS103_7: 'Lưu thay đổi',
        SYS103_8: 'Hủy',
    },
    en: {
        SYS103_1: 'Banks',
        SYS103_2: 'Liquidity Source Accounts',
        SYS103_3: 'Default',
        SYS103_4: 'Open detail configuration',
        SYS103_5: 'Default Account',
        SYS103_6: 'Display default on CF-01',
        SYS103_7: 'Save Changes',
        SYS103_8: 'Cancel',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============
export const bankAccounts = ref<BankAccount[]>([
    {bank: 'Vietcombank', accountNumber: '1234567890', isDefault: true},
    {bank: 'VietinBank', accountNumber: '9876543210', isDefault: false},
    {bank: 'Quỹ tiền mặt', accountNumber: 'CASH-001', isDefault: false},
])

export const defaultAccount = ref('Vietcombank — 1234567890')
export const hasChanges = ref(false)
export const originalDefaultAccount = ref('Vietcombank — 1234567890')

// ============ Actions ============
export function onFieldChange() {
    hasChanges.value = true
}

export function onSave(): boolean {
    originalDefaultAccount.value = defaultAccount.value
    hasChanges.value = false
    return true
}

export function restoreOriginal() {
    defaultAccount.value = originalDefaultAccount.value
    hasChanges.value = false
}

// ============ Handlers (UI calls these) ============
export function handleSave(): boolean {
    return onSave()
}

export function handleCancel() {
    restoreOriginal()
}

export function handleOpenDetail() {
    // Open detail configuration (per SYS103_4 = 'Mở cấu hình chi tiết')
    // For now, mark hasChanges for demo; in production would navigate to detail page
    hasChanges.value = true
}


