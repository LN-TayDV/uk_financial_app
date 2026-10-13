import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        screenId: 'CFN-003',
        screenName: 'CFN-003 — Phân tích Dòng tiền',
        loading: 'Đang tải...',
        error: 'Đã xảy ra lỗi',
        noData: 'Chưa có dữ liệu',
        save: 'Lưu',
        cancel: 'Hủy',
        export: 'Xuất Excel',
        refresh: 'Làm mới',
        inflow: 'Dòng tiền vào',
        outflow: 'Dòng tiền ra',
        netCashFlow: 'Dòng tiền ròng',
        operating: 'Hoạt động kinh doanh',
        investing: 'Hoạt động đầu tư',
        financing: 'Hoạt động tài chính',
    },
    en: {
        screenId: 'CFN-003',
        screenName: 'CFN-003 — Cash Flow Analysis',
        loading: 'Loading...',
        error: 'Error occurred',
        noData: 'No data',
        save: 'Save',
        cancel: 'Cancel',
        export: 'Export Excel',
        refresh: 'Refresh',
        inflow: 'Inflow',
        outflow: 'Outflow',
        netCashFlow: 'Net Cash Flow',
        operating: 'Operating',
        investing: 'Investing',
        financing: 'Financing',
    }
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref('INITIAL')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const activeTab = ref('summary')

export const kpiData = ref({
    totalInflow: 12500000000,
    totalOutflow: 9800000000,
    netCashFlow: 2700000000,
    endingBalance: 1720000000,
})

export const cashFlowByType = ref({
    operating: {inflow: 8500000000, outflow: 6200000000, net: 2300000000},
    investing: {inflow: 500000000, outflow: 1800000000, net: -1300000000},
    financing: {inflow: 3500000000, outflow: 1800000000, net: 1700000000},
})

export const cashFlowHistory = ref([
    {period: 'Q4-2024', operating: 680000000, investing: -350000000, financing: 420000000, net: 750000000},
    {period: 'Q3-2024', operating: 720000000, investing: -280000000, financing: -150000000, net: 290000000},
    {period: 'Q2-2024', operating: 650000000, investing: -420000000, financing: 500000000, net: 730000000},
    {period: 'Q1-2024', operating: 580000000, investing: -250000000, financing: -100000000, net: 230000000},
])

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function fmtMoney(n: number) {
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
}

export function setActiveTab(tab: string) {
    activeTab.value = tab
}

export async function exportExcel() {
    showToastMsg('Đang xuất Excel...', 'success')
    await new Promise(r => setTimeout(r, 1000))
    showToastMsg('Đã xuất Excel thành công!', 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}


