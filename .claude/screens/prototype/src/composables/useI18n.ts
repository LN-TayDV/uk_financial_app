import {ref, computed} from 'vue'

// ============================================================
// Global Navigation I18N
// ============================================================
export const i18nNav = {
    vi: {
        NAV_HOME: 'Trang chủ',
        NAV_PORTFOLIO: 'Danh mục',
        NAV_PFL_LIST: 'Danh sách danh mục',
        NAV_SECURITIES: 'Chứng khoán',
        NAV_SEC_SEARCH: 'Tìm kiếm chứng khoán',
        NAV_SEC_WATCHLIST: 'Danh sách theo dõi',
        NAV_ORDERS: 'Lệnh',
        NAV_ORD_LIST: 'Danh sách lệnh',
        NAV_ORD_ENTRY: 'Nhập lệnh',
        NAV_ACCOUNTS: 'Tài khoản / Dòng tiền',
        NAV_ACC_CASH: 'Dòng tiền & Thanh khoản',
        NAV_ACC_TXN: 'Giao dịch',
        NAV_ACC_BALANCE: 'Số dư tài khoản',
        NAV_ACC_RECON: 'Đối soát',
        NAV_ANALYTICS: 'Phân tích',
        NAV_ANL_PERF: 'Hiệu suất',
        NAV_ANL_RISK: 'Rủi ro',
        NAV_APPROVAL: 'Phê duyệt',
        NAV_APA_LIST: 'Danh sách phê duyệt',
        NAV_CASH: 'Quản lý tiền',
        NAV_CAS_DEPOSIT: 'Nạp tiền',
        NAV_CAS_WITHDRAW: 'Rút tiền',
        NAV_CASH_FLOW: 'Dòng tiền',
        NAV_CFN_FORECAST: 'Dự báo dòng tiền',
        NAV_DATA: 'Quản lý dữ liệu',
        NAV_DAT_IMPORT: 'Import BCTC',
        NAV_FORMS: 'Form',
        NAV_FRM_LIST: 'Danh sách form',
        NAV_GOV: 'Quản trị',
        NAV_SETTINGS: 'Cài đặt',
        NAV_SET_GENERAL: 'Cài đặt chung',
        NAV_SYSTEM: 'Hệ thống',
        NAV_SYS_USERS: 'Người dùng',
        NAV_SYS_ROLES: 'Vai trò & Quyền',
        NAV_TAX: 'Thuế',
        NAV_TRANSACTIONS: 'Giao dịch',
        NAV_TSX_LIST: 'Danh sách giao dịch',
        NAV_UID: 'UI Design',
        NAV_COLLAPSE: 'Thu gọn',
        NAV_EXPAND: 'Mở rộng',
    },
    en: {
        NAV_HOME: 'Home',
        NAV_PORTFOLIO: 'Portfolio',
        NAV_PFL_LIST: 'Portfolio List',
        NAV_SECURITIES: 'Securities',
        NAV_SEC_SEARCH: 'Security Search',
        NAV_SEC_WATCHLIST: 'Watchlist',
        NAV_ORDERS: 'Orders',
        NAV_ORD_LIST: 'Order List',
        NAV_ORD_ENTRY: 'Order Entry',
        NAV_ACCOUNTS: 'Accounts / Cash Flow',
        NAV_ACC_CASH: 'Cash Flow & Liquidity',
        NAV_ACC_TXN: 'Transactions',
        NAV_ACC_BALANCE: 'Account Balance',
        NAV_ACC_RECON: 'Reconciliation',
        NAV_ANALYTICS: 'Analytics',
        NAV_ANL_PERF: 'Performance',
        NAV_ANL_RISK: 'Risk',
        NAV_APPROVAL: 'Approval',
        NAV_APA_LIST: 'Approval List',
        NAV_CASH: 'Cash Management',
        NAV_CAS_DEPOSIT: 'Deposit',
        NAV_CAS_WITHDRAW: 'Withdraw',
        NAV_CASH_FLOW: 'Cash Flow',
        NAV_CFN_FORECAST: 'Cash Flow Forecast',
        NAV_DATA: 'Data Management',
        NAV_DAT_IMPORT: 'Import Financial Statements',
        NAV_FORMS: 'Forms',
        NAV_FRM_LIST: 'Form List',
        NAV_GOV: 'Governance',
        NAV_SETTINGS: 'Settings',
        NAV_SET_GENERAL: 'General Settings',
        NAV_SYSTEM: 'System',
        NAV_SYS_USERS: 'Users',
        NAV_SYS_ROLES: 'Roles & Permissions',
        NAV_TAX: 'Tax',
        NAV_TRANSACTIONS: 'Transactions',
        NAV_TSX_LIST: 'Transaction List',
        NAV_UID: 'UI Design',
        NAV_COLLAPSE: 'Collapse',
        NAV_EXPAND: 'Expand',
    },
} as const

const currentLang = ref<'vi' | 'en'>('vi')

export function useI18n() {
    function t(key: keyof typeof i18nNav.vi): string {
        return i18nNav[currentLang.value]?.[key] || key
    }

    function setLang(lang: 'vi' | 'en') {
        currentLang.value = lang
    }

    const locale = computed(() => currentLang.value)

    return {t, setLang, locale}
}

// For components that need the global nav t function directly
export function t(key: keyof typeof i18nNav.vi): string {
    return i18nNav[currentLang.value]?.[key] || key
}

export function setLang(lang: 'vi' | 'en') {
    currentLang.value = lang
}

export function getLocale(): 'vi' | 'en' {
    return currentLang.value
}