/**
 * SYS103 — Ngân hàng (Bank)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/SYS/103/a/sys-103.html
 *
 * Simple static form mock (no i18nData / DomainDataSource script in source).
 * Keys below are derived from visible text; values mirror the HTML defaults.
 */
import { ref, computed } from 'vue'

// ============================================================
// LAYER 1: I18N (derived from visible text — source has no i18nData)
// ============================================================
export const i18n = {
    vi: {
        'SYS103_1': 'Ngân hàng',
        'SYS103_2': 'Tài khoản nguồn thanh khoản',
        'SYS103_3': 'Mặc định',
        'SYS103_4': 'Mở cấu hình chi tiết',
        'SYS103_5': 'Tài khoản mặc định',
        'SYS103_6': 'Hiển thị mặc định trên CF-01',
        'SYS103_7': 'Hủy',
        'SYS103_8': 'Lưu thay đổi'
    },
    en: {
        'SYS103_1': 'Bank',
        'SYS103_2': 'Liquidity Source Accounts',
        'SYS103_3': 'Default',
        'SYS103_4': 'Open Detailed Configuration',
        'SYS103_5': 'Default Account',
        'SYS103_6': 'Default Display on CF-01',
        'SYS103_7': 'Cancel',
        'SYS103_8': 'Save Changes'
    }
}

const currentLang = ref<'vi' | 'en'>('vi')

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export interface LiquidityAccount {
    bank: string
    accountNumber: string
    isDefault: boolean
}

const DomainDataSource = {
    getLiquidityAccounts(): LiquidityAccount[] {
        return [
            { bank: 'Vietcombank', accountNumber: '1234567890', isDefault: true },
            { bank: 'VietinBank', accountNumber: '9876543210', isDefault: false },
            { bank: 'Quỹ tiền mặt', accountNumber: 'CASH-001', isDefault: false }
        ]
    },

    getDefaultAccount(): string {
        return '1234567890'
    }
}

export const accounts = computed<LiquidityAccount[]>(() =>
    DomainDataSource.getLiquidityAccounts()
)

// ============================================================
// LAYER 3: FORM STATE & ACTIONS
// ============================================================
let original: string = DomainDataSource.getDefaultAccount()

export const defaultAccount = ref(original)

export function openDetailConfig() {
    console.log('[Mock] SYS103 open detailed configuration')
}

export function save() {
    console.log('[Mock] SYS103 default account saved:', defaultAccount.value)
    original = defaultAccount.value
}

export function cancel() {
    defaultAccount.value = original
}
