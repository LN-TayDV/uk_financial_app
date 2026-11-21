import {currentLang} from '@/composables/useLanguage'

/**
 * ACC101 — Cài đặt tài khoản (Account Settings)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/ACC/101/a/acc-101.html
 *
 * Screen Type: S4 Detail-Settings
 * Pattern: SDL-A rút gọn / T2 (Settings Form), Density: D1
 * Anchor: settingsForm (primary)
 *
 * Domain trace:
 *   ALGO-006: AccountSettingsDto -> settingsForm
 *   ALGO-007: BankAccountsList -> bankAccountsTable
 * Invariants:
 *   INV-SET-003: dailyWithdrawLimit <= 50% dailyDepositLimit (warning)
 * State machine: INITIAL / LOADING / LOADED / DIRTY / SAVING / SAVED / ERROR
 */
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC101A_1': 'Cài đặt tài khoản',
        'ACC101A_10': 'Hạn mức rút phải lớn hơn 0',
        'ACC101A_11': 'Ngưỡng thông báo phải >= 0',
        'ACC101A_12': 'Tài khoản',
        'ACC101A_13': 'Vượt quá hạn mức hệ thống',
        'ACC101A_14': 'Tài khoản không hoạt động — không thể sửa',
        'ACC101A_15': 'Đang tải cài đặt...',
        'ACC101A_16': 'Không thể tải cài đặt',
        'ACC101A_17': 'Không thể lưu cài đặt',
        'ACC101A_18': 'VND',
        'ACC101A_19': 'Trang chủ',
        'ACC101A_2': 'Email khi số dư thay đổi lớn',
        'ACC101A_20': 'Tài khoản',
        'ACC101A_21': 'Tài khoản ngân hàng',
        'ACC101A_22': 'Số TK',
        'ACC101A_23': 'Cài đặt hạn mức',
        'ACC101A_24': 'Tên tài khoản',
        'ACC101A_25': 'Loại',
        'ACC101A_26': 'TK kế toán',
        'ACC101A_27': 'Trạng thái',
        'ACC101A_28': 'Lần đồng bộ cuối',
        'ACC101A_29': 'Hoạt động',
        'ACC101A_3': 'Ngưỡng thay đổi lớn (VND)',
        'ACC101A_30': 'Lỗi',
        'ACC101A_31': 'Hạn mức nạp hàng ngày (VND)',
        'ACC101A_32': 'Hạn mức rút hàng ngày (VND)',
        'ACC101A_33': 'Hạn mức rút nên <= 50% hạn mức nạp',
        'ACC101A_34': 'Cài đặt thông báo',
        'ACC101A_35': 'Email khi có tiền vào',
        'ACC101A_36': 'Email khi có tiền ra',
        'ACC101A_4': 'SMS khi có tiền vào',
        'ACC101A_5': 'SMS khi có tiền ra',
        'ACC101A_6': 'Lưu cài đặt',
        'ACC101A_7': 'Hủy',
        'ACC101A_8': 'Cài đặt đã được lưu',
        'ACC101A_9': 'Hạn mức nạp phải lớn hơn 0'
    },
    en: {
        'ACC101A_1': 'Account Settings',
        'ACC101A_10': 'Withdrawal Limit Must Be > 0',
        'ACC101A_11': 'Alert Threshold Must Be >= 0',
        'ACC101A_12': 'Account',
        'ACC101A_13': 'Exceeds System Limit',
        'ACC101A_14': 'Account Inactive — Cannot Edit',
        'ACC101A_15': 'Loading Settings...',
        'ACC101A_16': 'Failed to Load Settings',
        'ACC101A_17': 'Failed to Save Settings',
        'ACC101A_18': 'VND',
        'ACC101A_19': 'Home',
        'ACC101A_2': 'Email on Large Balance Change',
        'ACC101A_20': 'Account',
        'ACC101A_21': 'Bank Accounts',
        'ACC101A_22': 'Account No.',
        'ACC101A_23': 'Limit Settings',
        'ACC101A_24': 'Account Name',
        'ACC101A_25': 'Type',
        'ACC101A_26': 'GL Account',
        'ACC101A_27': 'Status',
        'ACC101A_28': 'Last Sync',
        'ACC101A_29': 'Active',
        'ACC101A_3': 'Large Change Threshold (VND)',
        'ACC101A_30': 'Error',
        'ACC101A_31': 'Daily Deposit Limit (VND)',
        'ACC101A_32': 'Daily Withdrawal Limit (VND)',
        'ACC101A_33': 'Withdrawal limit should be <= 50% of deposit limit',
        'ACC101A_34': 'Notification Settings',
        'ACC101A_35': 'Email on Deposit',
        'ACC101A_36': 'Email on Withdrawal',
        'ACC101A_4': 'SMS on Deposit',
        'ACC101A_5': 'SMS on Withdrawal',
        'ACC101A_6': 'Save Settings',
        'ACC101A_7': 'Cancel',
        'ACC101A_8': 'Settings Saved',
        'ACC101A_9': 'Deposit Limit Must Be > 0'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export interface NotificationSettings {
    emailOnDeposit: boolean
    emailOnWithdraw: boolean
    emailOnLargeBalanceChange: boolean
    largeBalanceThreshold: number
    smsOnDeposit: boolean
    smsOnWithdraw: boolean
}

export interface AccountSettings {
    accountId: string
    dailyDepositLimit: number
    dailyWithdrawLimit: number
    notifications: NotificationSettings
    updatedAt: string
}

export interface BankAccount {
    accountNumber: string
    name: string
    type: string
    glAccount: string
    status: 'ACTIVE' | 'ERROR'
    lastSync: string
}

const DomainDataSource = {
    // ALGO-006: AccountSettingsDto
    getSettings(): AccountSettings {
        return {
            accountId: 'ACC-001',
            dailyDepositLimit: 1000000000,
            dailyWithdrawLimit: 500000000,
            notifications: {
                emailOnDeposit: true,
                emailOnWithdraw: true,
                emailOnLargeBalanceChange: false,
                largeBalanceThreshold: 100000000,
                smsOnDeposit: false,
                smsOnWithdraw: false
            },
            updatedAt: '2026-09-30T10:00:00Z'
        }
    },

    // ALGO-007: BankAccountsList
    getBankAccounts(): BankAccount[] {
        return [
            {
                accountNumber: '1234567890',
                name: 'TK Chinh VND',
                type: 'TK chinh',
                glAccount: '1121',
                status: 'ACTIVE',
                lastSync: '30/06/2026 10:00'
            },
            {
                accountNumber: '0987654321',
                name: 'TK Phu VND',
                type: 'TK phu',
                glAccount: '1121',
                status: 'ACTIVE',
                lastSync: '30/06/2026 10:00'
            },
            {
                accountNumber: '5678901234',
                name: 'TK USD',
                type: 'TK ngoai te',
                glAccount: '1122',
                status: 'ERROR',
                lastSync: '28/06/2026 14:23'
            }
        ]
    },

    updateSettings(_data: AccountSettings): { success: boolean; updatedAt: string } {
        return {success: true, updatedAt: new Date().toISOString()}
    }
}

export const bankAccounts = computed<BankAccount[]>(() => DomainDataSource.getBankAccounts())

// ============================================================
// LAYER 3: FORM STATE & ACTIONS
// ============================================================
let original: AccountSettings = DomainDataSource.getSettings()

export const saving = ref(false)
export const toastVisible = ref(false)
export const errorVisible = ref(false)
export const errorText = ref('')

// Form model (populated from DomainDataSource)
export const depositLimit = ref<number>(original.dailyDepositLimit)
export const withdrawLimit = ref<number>(original.dailyWithdrawLimit)
export const emailOnDeposit = ref(original.notifications.emailOnDeposit)
export const emailOnWithdraw = ref(original.notifications.emailOnWithdraw)
export const emailOnLargeChange = ref(original.notifications.emailOnLargeBalanceChange)
export const largeBalanceThreshold = ref<number>(original.notifications.largeBalanceThreshold)
export const smsOnDeposit = ref(original.notifications.smsOnDeposit)
export const smsOnWithdraw = ref(original.notifications.smsOnWithdraw)

export const dirty = computed<boolean>(() => {
    const o = original
    return depositLimit.value !== o.dailyDepositLimit
        || withdrawLimit.value !== o.dailyWithdrawLimit
        || emailOnDeposit.value !== o.notifications.emailOnDeposit
        || emailOnWithdraw.value !== o.notifications.emailOnWithdraw
        || emailOnLargeChange.value !== o.notifications.emailOnLargeBalanceChange
        || largeBalanceThreshold.value !== o.notifications.largeBalanceThreshold
        || smsOnDeposit.value !== o.notifications.smsOnDeposit
        || smsOnWithdraw.value !== o.notifications.smsOnWithdraw
})

// INV-SET-003: withdraw should be <= 50% of deposit
export const limitWarningVisible = computed<boolean>(() =>
    withdrawLimit.value > depositLimit.value * 0.5 && depositLimit.value > 0
)

function currentSettings(): AccountSettings {
    return {
        accountId: original.accountId,
        dailyDepositLimit: Number(depositLimit.value) || 0,
        dailyWithdrawLimit: Number(withdrawLimit.value) || 0,
        notifications: {
            emailOnDeposit: emailOnDeposit.value,
            emailOnWithdraw: emailOnWithdraw.value,
            emailOnLargeBalanceChange: emailOnLargeChange.value,
            largeBalanceThreshold: Number(largeBalanceThreshold.value) || 0,
            smsOnDeposit: smsOnDeposit.value,
            smsOnWithdraw: smsOnWithdraw.value
        },
        updatedAt: new Date().toISOString()
    }
}

export function clearError() {
    errorVisible.value = false
}

export function save() {
    // Validation (ACC101_17-19)
    if (!(Number(depositLimit.value) > 0)) {
        errorText.value = t('ACC101_17')
        errorVisible.value = true
        return
    }
    if (!(Number(withdrawLimit.value) > 0)) {
        errorText.value = t('ACC101_18')
        errorVisible.value = true
        return
    }
    if (emailOnLargeChange.value && !(Number(largeBalanceThreshold.value) >= 0)) {
        errorText.value = t('ACC101_19')
        errorVisible.value = true
        return
    }
    if (saving.value) return

    saving.value = true
    clearError()

    setTimeout(() => {
        const data = currentSettings()
        const result = DomainDataSource.updateSettings(data)
        saving.value = false
        if (result.success) {
            original = data

            toastVisible.value = true
            setTimeout(() => {
                toastVisible.value = false
            }, 3000)
        } else {
            errorText.value = t('ACC101_24')
            errorVisible.value = true
        }
    }, 800)
}

export function cancel() {
    depositLimit.value = original.dailyDepositLimit
    withdrawLimit.value = original.dailyWithdrawLimit
    emailOnDeposit.value = original.notifications.emailOnDeposit
    emailOnWithdraw.value = original.notifications.emailOnWithdraw
    emailOnLargeChange.value = original.notifications.emailOnLargeBalanceChange
    largeBalanceThreshold.value = original.notifications.largeBalanceThreshold
    smsOnDeposit.value = original.notifications.smsOnDeposit
    smsOnWithdraw.value = original.notifications.smsOnWithdraw
    clearError()
}


