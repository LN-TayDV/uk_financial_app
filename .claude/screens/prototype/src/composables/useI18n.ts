import {computed} from 'vue'
import {currentLang, setLanguage} from './useLanguage'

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
        NAV_ACC_CODES: 'Mã tài khoản',
        NAV_ACC_SETTINGS: 'Cài đặt tài khoản',
        NAV_ANALYTICS: 'Phân tích',
        NAV_ANL_PORTFOLIO: 'Phân tích danh mục',
        NAV_ANL_PERF: 'Hiệu suất',
        NAV_ANL_RISK: 'Rủi ro',
        NAV_APPROVAL: 'Phê duyệt',
        NAV_APA_AR: 'Công nợ phải thu',
        NAV_APA_AP: 'Công nợ phải trả',
        NAV_APA_LIMITS: 'Hạn mức phê duyệt',
        NAV_CASH: 'Quản lý tiền',
        NAV_CAS_DASHBOARD: 'Bảng điều khiển tiền',
        NAV_CAS_CONFIG: 'Cấu hình tiền',
        NAV_CASH_FLOW: 'Dòng tiền',
        NAV_CFN_FORECAST: 'Dự báo dòng tiền',
        NAV_CORPFIN: 'Tài chính doanh nghiệp',
        NAV_CFN_DUPONT: 'Phân tích DuPont',
        NAV_CFN_ZSCORE: 'Điểm Z-Score',
        NAV_CFN_APPRAISAL: 'Định giá tài sản',
        NAV_CFN_COMMAND: 'Bảng chỉ huy',
        NAV_CFN_WACC: 'Cấu trúc WACC',
        NAV_DATA: 'Quản lý dữ liệu',
        NAV_DAT_READINESS: 'Sẵn sàng dữ liệu',
        NAV_DAT_SOURCES: 'Nguồn dữ liệu',
        NAV_DAT_MAPPING: 'Ánh xạ dữ liệu',
        NAV_DAT_STALE: 'Dữ liệu cũ',
        NAV_DAT_IMPORT: 'Import BCTC',
        NAV_FORMS: 'Form',
        NAV_FRM_LIBRARY: 'Thư viện công thức',
        NAV_FRM_VARIABLES: 'Biến số công thức',
        NAV_FORMULAS: 'Công thức',
        NAV_GOV: 'Quản trị',
        NAV_GOV_CLOSE: 'Kết thúc kỳ',
        NAV_GOVERNANCE: 'Quản trị rủi ro',
        NAV_SETTINGS: 'Cài đặt',
        NAV_SET_GENERAL: 'Cài đặt chung',
        NAV_SYSTEM: 'Hệ thống',
        NAV_SYS_COMPANY: 'Công ty',
        NAV_SYS_BANKS: 'Ngân hàng',
        NAV_SYS_PERMS: 'Quyền hạn',
        NAV_SYS_PERIODS: 'Kỳ kế toán',
        NAV_SYS_LOCALE: 'Ngôn ngữ & Vùng',
        NAV_TAX: 'Thuế',
        NAV_TAX_MGMT: 'Quản lý thuế',
        NAV_TRANSACTIONS: 'Giao dịch',
        NAV_TSX_WORKSPACE: 'Không gian giao dịch',
        NAV_TSX_FAVORITES: 'Yêu thích',
        NAV_TSX_PERIODS: 'Kỳ giao dịch',
        NAV_UID: 'UI Design',
        NAV_UID_KPI: 'KPI Card',
        NAV_UID_PERIOD: 'Period Selector',
        NAV_UIDEV: 'UI Dev',
        NAV_COLLAPSE: 'Thu gọn',
        NAV_EXPAND: 'Mở rộng',
        NAV_NEW_WORKSPACE: 'Workspace mới',
        NAV_FILTERS: 'Bộ lọc',
        NAV_RESET_FILTERS: 'Đặt lại bộ lọc',
        NAV_SAVE_TEMPLATE: 'Lưu dưới dạng mẫu',
        NAV_SEARCH: 'Tìm kiếm...',
        NAV_SEARCH_LABEL: 'Tìm kiếm',
        NAV_APP_NAME: 'Finora',
        NAV_APP_TAGLINE: 'Prototype',
        NAV_PROFILE: 'Hồ sơ',
        NAV_LOGOUT: 'Đăng xuất',
        NAV_LANG_VI: 'Tiếng Việt',
        NAV_LANG_EN: 'English',
        NAV_TERMS: 'Điều khoản sử dụng',
        NAV_PRIVACY: 'Chính sách bảo mật',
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
        NAV_ACC_CODES: 'Account Codes',
        NAV_ACC_SETTINGS: 'Account Settings',
        NAV_ANALYTICS: 'Analytics',
        NAV_ANL_PORTFOLIO: 'Portfolio Analysis',
        NAV_ANL_PERF: 'Performance',
        NAV_ANL_RISK: 'Risk',
        NAV_APPROVAL: 'Approval',
        NAV_APA_AR: 'Accounts Receivable',
        NAV_APA_AP: 'Accounts Payable',
        NAV_APA_LIMITS: 'Approval Limits',
        NAV_CASH: 'Cash Management',
        NAV_CAS_DASHBOARD: 'Cash Dashboard',
        NAV_CAS_CONFIG: 'Cash Config',
        NAV_CASH_FLOW: 'Cash Flow',
        NAV_CFN_FORECAST: 'Cash Flow Forecast',
        NAV_CORPFIN: 'Corporate Finance',
        NAV_CFN_DUPONT: 'DuPont Analysis',
        NAV_CFN_ZSCORE: 'Z-Score',
        NAV_CFN_APPRAISAL: 'Asset Appraisal',
        NAV_CFN_COMMAND: 'Command Dashboard',
        NAV_CFN_WACC: 'WACC Structure',
        NAV_DATA: 'Data Management',
        NAV_DAT_READINESS: 'Data Readiness',
        NAV_DAT_SOURCES: 'Data Sources',
        NAV_DAT_MAPPING: 'Data Mapping',
        NAV_DAT_STALE: 'Stale Data',
        NAV_DAT_IMPORT: 'Import Financial Statements',
        NAV_FORMS: 'Forms',
        NAV_FRM_LIBRARY: 'Formula Library',
        NAV_FRM_VARIABLES: 'Formula Variables',
        NAV_FORMULAS: 'Formulas',
        NAV_GOV: 'Governance',
        NAV_GOV_CLOSE: 'Period Close',
        NAV_GOVERNANCE: 'Risk Governance',
        NAV_SETTINGS: 'Settings',
        NAV_SET_GENERAL: 'General Settings',
        NAV_SYSTEM: 'System',
        NAV_SYS_COMPANY: 'Company',
        NAV_SYS_BANKS: 'Banks',
        NAV_SYS_PERMS: 'Permissions',
        NAV_SYS_PERIODS: 'Accounting Periods',
        NAV_SYS_LOCALE: 'Language & Region',
        NAV_TAX: 'Tax',
        NAV_TAX_MGMT: 'Tax Management',
        NAV_TRANSACTIONS: 'Transactions',
        NAV_TSX_WORKSPACE: 'Transaction Workspace',
        NAV_TSX_FAVORITES: 'Favorites',
        NAV_TSX_PERIODS: 'Transaction Periods',
        NAV_UID: 'UI Design',
        NAV_UID_KPI: 'KPI Card',
        NAV_UID_PERIOD: 'Period Selector',
        NAV_UIDEV: 'UI Dev',
        NAV_COLLAPSE: 'Collapse',
        NAV_EXPAND: 'Expand',
        NAV_NEW_WORKSPACE: 'New Workspace',
        NAV_FILTERS: 'Filters',
        NAV_RESET_FILTERS: 'Reset Filters',
        NAV_SAVE_TEMPLATE: 'Save as Template',
        NAV_SEARCH: 'Search...',
        NAV_SEARCH_LABEL: 'Search',
        NAV_APP_NAME: 'Finora',
        NAV_APP_TAGLINE: 'Prototype',
        NAV_PROFILE: 'Profile',
        NAV_LOGOUT: 'Logout',
        NAV_LANG_VI: 'Tiếng Việt',
        NAV_LANG_EN: 'English',
        NAV_TERMS: 'Terms of Service',
        NAV_PRIVACY: 'Privacy Policy',
    },
} as const

// Shared language state from useLanguage.ts
// This ensures that language changes in AppHeader propagate to all components
// including screen-specific viewmodels that also import currentLang.

export function useI18n() {
    function t(key: string): string {
        return i18nNav[currentLang.value]?.[key as keyof typeof i18nNav.vi] || key
    }

    function setLang(lang: 'vi' | 'en') {
        setLanguage(lang)
    }

    const locale = computed(() => currentLang.value)

    return {t, setLang, locale}
}

// For components that need the global nav t function directly
export function t(key: string): string {
    return i18nNav[currentLang.value]?.[key as keyof typeof i18nNav.vi] || key
}

export function setNavLang(lang: 'vi' | 'en') {
    setLanguage(lang)
}

export function getLocale(): 'vi' | 'en' {
    return currentLang.value
}