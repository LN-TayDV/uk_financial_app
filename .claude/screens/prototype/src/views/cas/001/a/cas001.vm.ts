import { currentLang } from '@/composables/useLanguage'

/**
 * CAS001 - Bảng điều khiển Dòng tiền
 * ViewModel
 */
import { ref } from 'vue'

export const i18n = {
    vi: {
        'CAS001A_1': 'Bảng điều khiển Dòng tiền',
        'CAS001A_10': 'Ngày giao dịch',
        'CAS001A_11': 'Nội dung',
        'CAS001A_12': 'Tài khoản NH',
        'CAS001A_13': 'Thu',
        'CAS001A_14': 'Chi',
        'CAS001A_15': 'Số dư',
        'CAS001A_16': 'Đối chiếu',
        'CAS001A_17': 'Thao tác',
        'CAS001A_18': 'Chưa liên kết tài khoản ngân hàng',
        'CAS001A_19': 'Cấu hình ngay',
        'CAS001A_2': 'Thu / Chi theo tuần',
        'CAS001A_20': 'Không có giao dịch trong khoảng thời gian đã chọn',
        'CAS001A_21': 'Feed lỗi',
        'CAS001A_22': 'Làm mới số dư',
        'CAS001A_23': 'Kỳ',
        'CAS001A_24': 'Đang tải',
        'CAS001A_25': 'Giao dịch gần đây',
        'CAS001A_26': 'Áp dụng',
        'CAS001A_27': 'Tuần',
        'CAS001A_28': 'Tổng',
        'CAS001A_29': 'giao dịch',
        'CAS001A_3': 'Làm mới',
        'CAS001A_30': 'Trang',
        'CAS001A_31': 'Xem chi tiết',
        'CAS001A_32': 'Thêm',
        'CAS001A_33': 'Tổng số dư khả dụng',
        'CAS001A_34': 'Dòng tiền thuần lũy kế',
        'CAS001A_35': 'Hệ số thanh toán nhanh',
        'CAS001A_36': 'Hệ số tiền mặt',
        'CAS001A_37': 'Phân bổ theo ngân hàng',
        'CAS001A_4': 'Xuất Excel',
        'CAS001A_5': 'Nguồn dữ liệu',
        'CAS001A_6': 'Xem dự báo',
        'CAS001A_7': 'Loại tiền',
        'CAS001A_8': 'Từ ngày',
        'CAS001A_9': 'Đến ngày'
    },
    en: {
        'CAS001A_1': 'Cash Flow Dashboard',
        'CAS001A_10': 'Transaction Date',
        'CAS001A_11': 'Description',
        'CAS001A_12': 'Bank Account',
        'CAS001A_13': 'Inflow',
        'CAS001A_14': 'Outflow',
        'CAS001A_15': 'Balance',
        'CAS001A_16': 'Reconciliation',
        'CAS001A_17': 'Action',
        'CAS001A_18': 'No Bank Accounts Linked',
        'CAS001A_19': 'Configure Now',
        'CAS001A_2': 'Inflow / Outflow Weekly',
        'CAS001A_20': 'No Transactions in Selected Range',
        'CAS001A_21': 'Feed Error',
        'CAS001A_22': 'Refresh Balance',
        'CAS001A_23': 'Period',
        'CAS001A_24': 'Loading',
        'CAS001A_25': 'Recent Transactions',
        'CAS001A_26': 'Apply',
        'CAS001A_27': 'Week',
        'CAS001A_28': 'Total',
        'CAS001A_29': 'transactions',
        'CAS001A_3': 'Refresh',
        'CAS001A_30': 'Page',
        'CAS001A_31': 'View details',
        'CAS001A_32': 'Add',
        'CAS001A_33': 'Total Available Balance',
        'CAS001A_34': 'Net Cash Flow YTD',
        'CAS001A_35': 'Quick Ratio',
        'CAS001A_36': 'Cash Ratio',
        'CAS001A_37': 'Allocation by Bank',
        'CAS001A_4': 'Export Excel',
        'CAS001A_5': 'Data Source',
        'CAS001A_6': 'View Forecast',
        'CAS001A_7': 'Currency',
        'CAS001A_8': 'From Date',
        'CAS001A_9': 'To Date'
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const totalBalance = ref(12500000000)
export const netCashFlow = ref(850000000)
export const quickRatio = ref(1.45)
export const cashRatio = ref(0.82)

// Z-CMD state
export const period = ref('Q2-2026')
export const activeAccount = ref<string | null>(null)

// Z-SUB state
export const currency = ref('VND')
export const fromDate = ref('')
export const toDate = ref('')

// Z-WORK state
export const activeTab = ref<'summary' | 'forecast' | 'detail'>('summary')

export interface BankAccount {
    id: string
    name: string
    balance: number
    currency: string
}

export interface Transaction {
    id: string
    date: string
    description: string
    inflow: number
    outflow: number
    balance: number
}

export const accounts = ref<BankAccount[]>([
    { id: '1', name: 'Vietcombank', balance: 8500000000, currency: 'VND' },
    { id: '2', name: 'Techcombank', balance: 4000000000, currency: 'VND' },
])

export const transactions = ref<Transaction[]>([
    { id: '1', date: '2025-07-15', description: 'Thu bán hàng', inflow: 150000000, outflow: 0, balance: 8500000000 },
    { id: '2', date: '2025-07-14', description: 'Thanh toán NCC', inflow: 0, outflow: 45000000, balance: 8350000000 },
    { id: '3', date: '2025-07-13', description: 'Thu cổ tức', inflow: 320000000, outflow: 0, balance: 8395000000 },
])

export const toastMessage = ref('')
export const toastType = ref<'success' | 'error' | 'info'>('success')
export const showToast = ref(false)

export function fmtMoney(n: number) {
    return new Intl.NumberFormat('vi-VN').format(n) + ' VND'
}

export function showToastMsg(msg: string, type: 'success' | 'error' | 'info' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise((r) => setTimeout(r, 400))
    screenState.value = 'LOADED'
}

export function onRefresh() {
    loadData()
    showToastMsg(`${t('CAS001_11')} ✓`, 'success')
}

export function onExport() {
    showToastMsg(`${t('CAS001_12')} — ${t('CAS001_30')}`, 'success')
}

export function onAdd() {
    showToastMsg(`${t('CAS001_4')} ✓`, 'success')
}

export function setActiveAccount(id: string) {
    activeAccount.value = id
}

export function goHome() {
    // Navigate to HOM-001
    showToastMsg('Điều hướng đến HOM-001 Trung tâm quyết định.', 'info')
}

export function viewB03() {
    showToastMsg('Mở chi tiết B03 (CAS-003).', 'info')
}

export function viewForecast() {
    activeTab.value = 'forecast'
}

export function goToAcc001(accountId: string) {
    activeTab.value = 'detail'
    showToastMsg(`Drill vào ACC-001 cho tài khoản ${accountId}.`, 'info')
}

export function openSource() {
    showToastMsg('Mở nguồn dữ liệu (SET-CF-01).', 'info')
}

