import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'CFN001A_1': 'Thêm mới',
        'CFN001A_10': 'Đòn bẩy',
        'CFN001A_11': 'Chỉ CERT',
        'CFN001A_12': 'Vòng quay TS',
        'CFN001A_13': 'Lọc',
        'CFN001A_14': 'Không hợp lệ',
        'CFN001A_15': 'Biên Lợi nhuận',
        'CFN001A_16': 'ROA',
        'CFN001A_17': 'ROE',
        'CFN001A_18': 'Đang tải...',
        'CFN001A_19': 'Chi tiết',
        'CFN001A_2': 'Hủy',
        'CFN001A_20': 'Tiêu chuẩn',
        'CFN001A_21': 'Chưa có dữ liệu',
        'CFN001A_22': 'Làm mới',
        'CFN001A_23': 'Bắt buộc',
        'CFN001A_24': 'Lưu',
        'CFN001A_25': 'Tìm kiếm',
        'CFN001A_26': 'Thành công',
        'CFN001A_27': 'Biểu đồ Dupont',
        'CFN001A_28': 'Công thức',
        'CFN001A_29': 'Bảng số liệu',
        'CFN001A_3': 'Xác nhận',
        'CFN001A_4': 'Xóa',
        'CFN001A_5': 'Sửa',
        'CFN001A_6': 'Đã xảy ra lỗi',
        'CFN001A_7': 'Xuất Excel',
        'CFN001A_8': 'Chế độ',
        'CFN001A_9': 'EVA / LN kinh tế'
    },
    en: {
        'CFN001A_1': 'Add new',
        'CFN001A_10': 'Leverage',
        'CFN001A_11': 'CERT Only',
        'CFN001A_12': 'Asset Turnover',
        'CFN001A_13': 'Filter',
        'CFN001A_14': 'Invalid',
        'CFN001A_15': 'Profit Margin',
        'CFN001A_16': 'ROA',
        'CFN001A_17': 'ROE',
        'CFN001A_18': 'Loading...',
        'CFN001A_19': 'Detailed',
        'CFN001A_2': 'Cancel',
        'CFN001A_20': 'Standard',
        'CFN001A_21': 'No data',
        'CFN001A_22': 'Refresh',
        'CFN001A_23': 'Required',
        'CFN001A_24': 'Save',
        'CFN001A_25': 'Search',
        'CFN001A_26': 'Success',
        'CFN001A_27': 'Dupont Chart',
        'CFN001A_28': 'Formula',
        'CFN001A_29': 'Data Table',
        'CFN001A_3': 'Confirm',
        'CFN001A_4': 'Delete',
        'CFN001A_5': 'Edit',
        'CFN001A_6': 'Error occurred',
        'CFN001A_7': 'Export Excel',
        'CFN001A_8': 'Mode',
        'CFN001A_9': 'EVA / Economic Profit'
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
export const activeTab = ref('chart')

export const analysisMode = ref('standard')
export const onlyCertified = ref(false)

export const kpiData = ref({
    roe: 15.8,
    roa: 8.5,
    profitMargin: 12.3,
    assetTurnover: 0.69,
    financialLeverage: 1.86,
    eva: 125000000,
})

export const dupontData = ref([
    {year: '2020', profitMargin: 10.2, assetTurnover: 0.65, leverage: 1.75, roe: 11.6},
    {year: '2021', profitMargin: 11.5, assetTurnover: 0.68, leverage: 1.78, roe: 13.9},
    {year: '2022', profitMargin: 12.0, assetTurnover: 0.70, leverage: 1.80, roe: 15.1},
    {year: '2023', profitMargin: 12.3, assetTurnover: 0.69, leverage: 1.86, roe: 15.8},
])

export const metricsTable = ref([
    {indicator: 'Doanh thu thuần', value: 8500000000, unit: 'VND', change: '+8.5%'},
    {indicator: 'Lợi nhuận gộp', value: 3400000000, unit: 'VND', change: '+10.2%'},
    {indicator: 'EBIT', value: 1700000000, unit: 'VND', change: '+12.1%'},
    {indicator: 'LNST', value: 1044500000, unit: 'VND', change: '+15.8%'},
    {indicator: 'Tổng tài sản', value: 12294117647, unit: 'VND', change: '+5.2%'},
    {indicator: 'VCSH', value: 6608591952, unit: 'VND', change: '+12.3%'},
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
    return new Intl.NumberFormat('vi-VN').format(n) + ' VND'
}

export function fmtPct(n: number) {
    return n.toFixed(1) + '%'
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


