import { currentLang } from '@/composables/useLanguage'

/**
 * CAS001 - Bảng điều khiển Dòng tiền
 * ViewModel
 */
import { ref } from 'vue'

export const i18n = {
    vi: {
        CAS001_1: 'Bảng điều khiển Dòng tiền',
        CAS001_2: 'Tài khoản NH',
        CAS001_3: 'Kỳ',
        CAS001_4: 'Thêm',
        CAS001_5: 'Tổng số dư khả dụng',
        CAS001_6: 'Dòng tiền thuần lũy kế',
        CAS001_7: 'Hệ số thanh toán nhanh',
        CAS001_8: 'Hệ số tiền mặt',
        CAS001_9: 'Phân bổ theo ngân hàng',
        CAS001_10: 'Thu / Chi theo tuần',
        CAS001_11: 'Làm mới',
        CAS001_12: 'Xuất Excel',
        CAS001_13: 'Nguồn dữ liệu',
        CAS001_14: 'Xem dự báo',
        CAS001_15: 'Loại tiền',
        CAS001_16: 'Từ ngày',
        CAS001_17: 'Đến ngày',
        CAS001_18: 'Ngày giao dịch',
        CAS001_19: 'Nội dung',
        CAS001_20: 'Thu',
        CAS001_21: 'Chi',
        CAS001_22: 'Số dư',
        CAS001_23: 'Đối chiếu',
        CAS001_24: 'Thao tác',
        CAS001_25: 'Chưa liên kết tài khoản ngân hàng',
        CAS001_26: 'Cấu hình ngay',
        CAS001_27: 'Không có giao dịch trong khoảng thời gian đã chọn',
        CAS001_28: 'Feed lỗi',
        CAS001_29: 'Làm mới số dư',
        CAS001_30: 'Đang tải',
        CAS001_31: 'Giao dịch gần đây',
        CAS001_32: 'Áp dụng',
        CAS001_33: 'Tuần',
        CAS001_34: 'Tổng',
        CAS001_35: 'giao dịch',
        CAS001_36: 'Trang',
    },
    en: {
        CAS001_1: 'Cash Flow Dashboard',
        CAS001_2: 'Bank Account',
        CAS001_3: 'Period',
        CAS001_4: 'Add',
        CAS001_5: 'Total Available Balance',
        CAS001_6: 'Net Cash Flow YTD',
        CAS001_7: 'Quick Ratio',
        CAS001_8: 'Cash Ratio',
        CAS001_9: 'Allocation by Bank',
        CAS001_10: 'Inflow / Outflow Weekly',
        CAS001_11: 'Refresh',
        CAS001_12: 'Export Excel',
        CAS001_13: 'Data Source',
        CAS001_14: 'View Forecast',
        CAS001_15: 'Currency',
        CAS001_16: 'From Date',
        CAS001_17: 'To Date',
        CAS001_18: 'Transaction Date',
        CAS001_19: 'Description',
        CAS001_20: 'Inflow',
        CAS001_21: 'Outflow',
        CAS001_22: 'Balance',
        CAS001_23: 'Reconciliation',
        CAS001_24: 'Action',
        CAS001_25: 'No Bank Accounts Linked',
        CAS001_26: 'Configure Now',
        CAS001_27: 'No Transactions in Selected Range',
        CAS001_28: 'Feed Error',
        CAS001_29: 'Refresh Balance',
        CAS001_30: 'Loading',
        CAS001_31: 'Recent Transactions',
        CAS001_32: 'Apply',
        CAS001_33: 'Week',
        CAS001_34: 'Total',
        CAS001_35: 'transactions',
        CAS001_36: 'Page',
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

