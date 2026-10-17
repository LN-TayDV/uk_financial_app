import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        screenId: 'CFN-001',
        screenName: 'CFN-001 — Phân tích Dupont',
        fields_AnalysisMode: 'Chế độ',
        fields_OnlyCertified: 'Chỉ CERT',
        fields_VongQuayTaiSan: 'Vòng quay TS',
        fields_HeSoDonBay: 'Đòn bẩy',
        fields_EVA: 'EVA / LN kinh tế',
        loading: 'Đang tải...',
        error: 'Đã xảy ra lỗi',
        noData: 'Chưa có dữ liệu',
        save: 'Lưu',
        cancel: 'Hủy',
        delete: 'Xóa',
        edit: 'Sửa',
        add: 'Thêm mới',
        export: 'Xuất Excel',
        mode_Standard: 'Tiêu chuẩn',
        mode_Detailed: 'Chi tiết',
        refresh: 'Làm mới',
        search: 'Tìm kiếm',
        filter: 'Lọc',
        confirm: 'Xác nhận',
        success: 'Thành công',
        required: 'Bắt buộc',
        invalid: 'Không hợp lệ',
        kpi_ROE: 'ROE',
        kpi_ROA: 'ROA',
        kpi_ProfitMargin: 'Biên Lợi nhuận',
        tab_Chart: 'Biểu đồ Dupont',
        tab_Table: 'Bảng số liệu',
        tab_Formula: 'Công thức',
    },
    en: {
        screenId: 'CFN-001',
        screenName: 'CFN-001 — Dupont Analysis',
        fields_AnalysisMode: 'Mode',
        fields_OnlyCertified: 'CERT Only',
        fields_VongQuayTaiSan: 'Asset Turnover',
        fields_HeSoDonBay: 'Leverage',
        fields_EVA: 'EVA / Economic Profit',
        loading: 'Loading...',
        error: 'Error occurred',
        noData: 'No data',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        add: 'Add new',
        export: 'Export Excel',
        mode_Standard: 'Standard',
        mode_Detailed: 'Detailed',
        refresh: 'Refresh',
        search: 'Search',
        filter: 'Filter',
        confirm: 'Confirm',
        success: 'Success',
        required: 'Required',
        invalid: 'Invalid',
        kpi_ROE: 'ROE',
        kpi_ROA: 'ROA',
        kpi_ProfitMargin: 'Profit Margin',
        tab_Chart: 'Dupont Chart',
        tab_Table: 'Data Table',
        tab_Formula: 'Formula',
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
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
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


