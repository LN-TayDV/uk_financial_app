import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'TSX002A_1': 'TSX-002 — Ma trận Chỉ tiêu',
        'TSX002A_2': 'Ma trận Chỉ tiêu × Kỳ',
        'TSX002A_3': 'Pack Sinh lợi',
        'TSX002A_4': 'Pack Thanh khoản',
        'TSX002A_5': 'Pack Đòn bẩy',
        'TSX002A_6': 'Heatmap Δ%',
        'TSX002A_7': 'Xuất Excel',
        'TSX002A_8': 'Ma trận chỉ tiêu tài chính',
        'TSX002A_9': 'Lưu preset',
        'TSX002A_10': 'Chỉ tiêu',
        'TSX002A_11': 'Gói chỉ tiêu',
        'TSX002A_14': 'Đang tải...',
        'TSX002A_17': 'Lưu',
        'TSX002A_18': 'Hủy',
        'TSX002A_LOADING': 'Đang tải...',
        'TSX002A_ERROR': 'Đã xảy ra lỗi',
        'TSX002A_NO_DATA': 'Không có dữ liệu',
        'TSX002A_SAVE': 'Lưu',
        'TSX002A_CANCEL': 'Hủy',
        'TSX002A_DELETE': 'Xóa',
        'TSX002A_EDIT': 'Sửa',
        'TSX002A_ADD': 'Thêm',
        'TSX002A_EXPORT': 'Xuất Excel',
        'TSX002A_REFRESH': 'Làm mới',
        'TSX002A_SEARCH': 'Tìm kiếm',
        'TSX002A_FILTER': 'Lọc',
        'TSX002A_CONFIRM': 'Xác nhận',
        'TSX002A_SUCCESS': 'Thành công',
        'TSX002A_REQUIRED': 'Bắt buộc',
        'TSX002A_INVALID': 'Không hợp lệ'
    },
    en: {
        'TSX002A_1': 'TSX-002 — KPI Matrix',
        'TSX002A_2': 'KPI × Period Matrix',
        'TSX002A_3': 'Profitability Pack',
        'TSX002A_4': 'Liquidity Pack',
        'TSX002A_5': 'Leverage Pack',
        'TSX002A_6': 'Heatmap Δ%',
        'TSX002A_7': 'Export Excel',
        'TSX002A_8': 'Financial KPI Matrix',
        'TSX002A_9': 'Save preset',
        'TSX002A_10': 'KPI',
        'TSX002A_11': 'KPI Pack',
        'TSX002A_14': 'Loading...',
        'TSX002A_17': 'Save',
        'TSX002A_18': 'Cancel',
        'TSX002A_LOADING': 'Loading...',
        'TSX002A_ERROR': 'An error occurred',
        'TSX002A_NO_DATA': 'No data',
        'TSX002A_SAVE': 'Save',
        'TSX002A_CANCEL': 'Cancel',
        'TSX002A_DELETE': 'Delete',
        'TSX002A_EDIT': 'Edit',
        'TSX002A_ADD': 'Add',
        'TSX002A_EXPORT': 'Export Excel',
        'TSX002A_REFRESH': 'Refresh',
        'TSX002A_SEARCH': 'Search',
        'TSX002A_FILTER': 'Filter',
        'TSX002A_CONFIRM': 'Confirm',
        'TSX002A_SUCCESS': 'Success',
        'TSX002A_REQUIRED': 'Required',
        'TSX002A_INVALID': 'Invalid'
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

export interface MatrixCell {
    value: number
    change: number
}

export interface KpiMatrixRow {
    kpiCode: string
    kpiName: string
    pack: string
    periods: { [key: string]: MatrixCell }
}

export const kpiMatrix = ref<KpiMatrixRow[]>([
    {
        kpiCode: 'ROE',
        kpiName: 'Return on Equity',
        pack: 'Profitability',
        periods: {
            'Q1/2024': {value: 14.5, change: 0},
            'Q2/2024': {value: 15.2, change: 4.8},
            'Q3/2024': {value: 15.5, change: 2.0}
        }
    },
    {
        kpiCode: 'ROA',
        kpiName: 'Return on Assets',
        pack: 'Profitability',
        periods: {
            'Q1/2024': {value: 7.8, change: 0},
            'Q2/2024': {value: 8.0, change: 2.6},
            'Q3/2024': {value: 8.2, change: 2.5}
        }
    },
    {
        kpiCode: 'EBITDA',
        kpiName: 'EBITDA Margin',
        pack: 'Profitability',
        periods: {
            'Q1/2024': {value: 21.5, change: 0},
            'Q2/2024': {value: 21.8, change: 1.4},
            'Q3/2024': {value: 22.1, change: 1.4}
        }
    },
    {
        kpiCode: 'CR',
        kpiName: 'Current Ratio',
        pack: 'Liquidity',
        periods: {
            'Q1/2024': {value: 1.8, change: 0},
            'Q2/2024': {value: 1.9, change: 5.6},
            'Q3/2024': {value: 2.0, change: 5.3}
        }
    },
    {
        kpiCode: 'QR',
        kpiName: 'Quick Ratio',
        pack: 'Liquidity',
        periods: {
            'Q1/2024': {value: 1.2, change: 0},
            'Q2/2024': {value: 1.3, change: 8.3},
            'Q3/2024': {value: 1.4, change: 7.7}
        }
    },
    {
        kpiCode: 'D/E',
        kpiName: 'Debt to Equity',
        pack: 'Leverage',
        periods: {
            'Q1/2024': {value: 0.8, change: 0},
            'Q2/2024': {value: 0.75, change: -6.3},
            'Q3/2024': {value: 0.7, change: -6.7}
        }
    },
])

export const periodColumns = ['Q1/2024', 'Q2/2024', 'Q3/2024']

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onExport() {
    showToastMsg('Export Excel đang được chuẩn bị...', 'success')
}

export function onSavePreset() {
    showToastMsg('Đã lưu preset thành công', 'success')
}


