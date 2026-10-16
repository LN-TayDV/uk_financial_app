import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'TSX001A_1': 'TSX-001 — Workspace Đa kỳ',
        'TSX001A_2': 'Workspace Đa kỳ',
        'TSX001A_3': 'Tháng',
        'TSX001A_4': 'Quý',
        'TSX001A_5': 'Năm',
        'TSX001A_6': 'Từ kỳ',
        'TSX001A_7': 'Đến kỳ',
        'TSX001A_8': 'Chế độ',
        'TSX001A_9': 'Dải',
        'TSX001A_10': 'YTD',
        'TSX001A_11': 'QTD',
        'TSX001A_12': 'CAGR',
        'TSX001A_13': '+ Thêm series',
        'TSX001A_14': 'Lưu view',
        'TSX001A_15': 'Gửi sang phân tích CFO',
        'TSX001A_16': 'Xuất Excel',
        'TSX001A_17': 'Chỉ tiêu:',
        'TSX001A_18': 'Kịch bản',
        'TSX001A_19': 'Thực tế',
        'TSX001A_20': 'Ngân sách',
        'TSX001A_21': 'Dự báo',
        'TSX001A_22': 'Chỉ kỳ đã chứng thực',
        'TSX001A_28': 'Bảng dữ liệu',
        'TSX001A_29': 'Chỉ tiêu',
        'TSX001A_35': 'Đang tải...',
        'TSX001A_36': 'Đã xảy ra lỗi',
        'TSX001A_37': 'Không có dữ liệu',
        'TSX001A_41': 'Thử lại',
        'TSX001A_51': 'Biểu đồ',
        'TSX001A_LOADING': 'Đang tải...',
        'TSX001A_ERROR': 'Đã xảy ra lỗi',
        'TSX001A_NO_DATA': 'Không có dữ liệu',
        'TSX001A_SAVE': 'Lưu',
        'TSX001A_CANCEL': 'Hủy',
        'TSX001A_DELETE': 'Xóa',
        'TSX001A_EDIT': 'Sửa',
        'TSX001A_ADD': 'Thêm',
        'TSX001A_EXPORT': 'Xuất Excel',
        'TSX001A_REFRESH': 'Làm mới',
        'TSX001A_SEARCH': 'Tìm kiếm',
        'TSX001A_FILTER': 'Lọc',
        'TSX001A_CONFIRM': 'Xác nhận',
        'TSX001A_SUCCESS': 'Thành công',
        'TSX001A_REQUIRED': 'Bắt buộc',
        'TSX001A_INVALID': 'Không hợp lệ',        'TSX001A_BI_N_L_I_NHU_N': 'Biên lợi nhuận (%)',
        'TSX001A_DOANH_THU_T': 'Doanh thu (Tỷ)',
        'TSX001A_L_I_NHU_N_T': 'Lợi nhuận (Tỷ)',

    },
    en: {
        'TSX001A_1': 'TSX-001 — Multi-Period Workspace',
        'TSX001A_2': 'Multi-Period Workspace',
        'TSX001A_3': 'Month',
        'TSX001A_4': 'Quarter',
        'TSX001A_5': 'Year',
        'TSX001A_6': 'From Period',
        'TSX001A_7': 'To Period',
        'TSX001A_8': 'Mode',
        'TSX001A_9': 'Range',
        'TSX001A_10': 'YTD',
        'TSX001A_11': 'QTD',
        'TSX001A_12': 'CAGR',
        'TSX001A_13': '+ Add series',
        'TSX001A_14': 'Save view',
        'TSX001A_15': 'Send to CFO Analysis',
        'TSX001A_16': 'Export Excel',
        'TSX001A_17': 'KPI:',
        'TSX001A_18': 'Scenario',
        'TSX001A_19': 'Actual',
        'TSX001A_20': 'Budget',
        'TSX001A_21': 'Forecast',
        'TSX001A_22': 'Certified periods only',
        'TSX001A_28': 'Data Table',
        'TSX001A_29': 'KPI',
        'TSX001A_35': 'Loading...',
        'TSX001A_36': 'An error occurred',
        'TSX001A_37': 'No data',
        'TSX001A_41': 'Retry',
        'TSX001A_51': 'Chart',
        'TSX001A_LOADING': 'Loading...',
        'TSX001A_ERROR': 'An error occurred',
        'TSX001A_NO_DATA': 'No data',
        'TSX001A_SAVE': 'Save',
        'TSX001A_CANCEL': 'Cancel',
        'TSX001A_DELETE': 'Delete',
        'TSX001A_EDIT': 'Edit',
        'TSX001A_ADD': 'Add',
        'TSX001A_EXPORT': 'Export Excel',
        'TSX001A_REFRESH': 'Refresh',
        'TSX001A_SEARCH': 'Search',
        'TSX001A_FILTER': 'Filter',
        'TSX001A_CONFIRM': 'Confirm',
        'TSX001A_SUCCESS': 'Success',
        'TSX001A_REQUIRED': 'Required',
        'TSX001A_INVALID': 'Invalid',        'TSX001A_BI_N_L_I_NHU_N': 'Biên lợi nhuận (%)',
        'TSX001A_DOANH_THU_T': 'Doanh thu (Tỷ)',
        'TSX001A_L_I_NHU_N_T': 'Lợi nhuận (Tỷ)',

    }
}
export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg;
    toastType.value = type;
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function fmtMoney(n: number) {
    if (Math.abs(n) >= 1e9) return `${(n / 1e9).toFixed(1)} Tỷ`
    if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(0)} M`
    return new Intl.NumberFormat('vi-VN').format(n)
}

export const activeView = ref<'chart' | 'table'>('table')
export const activeScenario = ref<'ACTUAL' | 'BUDGET' | 'FORECAST'>('ACTUAL')
export const analysisMode = ref<'YTD' | 'QTD' | 'CAGR'>('YTD')
export const fromPeriod = ref('2024-Q1')
export const toPeriod = ref('2024-Q3')

export const periods = ref([
    {id: '2023-Q1', label: 'Q1/2023'},
    {id: '2023-Q2', label: 'Q2/2023'},
    {id: '2023-Q3', label: 'Q3/2023'},
    {id: '2023-Q4', label: 'Q4/2023'},
    {id: '2024-Q1', label: 'Q1/2024'},
    {id: '2024-Q2', label: 'Q2/2024'},
    {id: '2024-Q3', label: 'Q3/2024'},
])

export interface DataRow {
    period: string
    revenue: number
    profit: number
    margin: number
}

export const dataRows = ref<DataRow[]>([
    {period: 'Q1/2023', revenue: 150, profit: 22, margin: 14.7},
    {period: 'Q2/2023', revenue: 165, profit: 25, margin: 15.2},
    {period: 'Q3/2023', revenue: 180, profit: 28, margin: 15.6},
    {period: 'Q4/2023', revenue: 200, profit: 32, margin: 16.0},
    {period: 'Q1/2024', revenue: 175, profit: 27, margin: 15.4},
    {period: 'Q2/2024', revenue: 190, profit: 30, margin: 15.8},
    {period: 'Q3/2024', revenue: 210, profit: 34, margin: 16.2},
])

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSaveView() {
    showToastMsg('Đã lưu view thành công', 'success')
}

export function onExport() {
    showToastMsg('Export Excel đang được chuẩn bị...', 'success')
}

export function onSendToCFO() {
    showToastMsg('Đã gửi sang phân tích CFO', 'success')
}

export function onAddSeries() {
    showToastMsg('Mở form thêm series...', 'success')
}


