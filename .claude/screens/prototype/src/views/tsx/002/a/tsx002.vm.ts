import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'TSX002_1': 'TSX-002 — Ma trận Chỉ tiêu',
        'TSX002_2': 'Ma trận Chỉ tiêu × Kỳ',
        'TSX002_3': 'Pack Sinh lợi',
        'TSX002_4': 'Pack Thanh khoản',
        'TSX002_5': 'Pack Đòn bẩy',
        'TSX002_6': 'Heatmap Δ%',
        'TSX002_7': 'Xuất Excel',
        'TSX002_8': 'Ma trận chỉ tiêu tài chính',
        'TSX002_9': 'Lưu preset',
        'TSX002_10': 'Chỉ tiêu',
        'TSX002_11': 'Gói chỉ tiêu',
        'TSX002_14': 'Đang tải...',
        'TSX002_17': 'Lưu',
        'TSX002_18': 'Hủy',
        'TSX002_LOADING': 'Đang tải...',
        'TSX002_ERROR': 'Đã xảy ra lỗi',
        'TSX002_NO_DATA': 'Không có dữ liệu',
        'TSX002_SAVE': 'Lưu',
        'TSX002_CANCEL': 'Hủy',
        'TSX002_DELETE': 'Xóa',
        'TSX002_EDIT': 'Sửa',
        'TSX002_ADD': 'Thêm',
        'TSX002_EXPORT': 'Xuất Excel',
        'TSX002_REFRESH': 'Làm mới',
        'TSX002_SEARCH': 'Tìm kiếm',
        'TSX002_FILTER': 'Lọc',
        'TSX002_CONFIRM': 'Xác nhận',
        'TSX002_SUCCESS': 'Thành công',
        'TSX002_REQUIRED': 'Bắt buộc',
        'TSX002_INVALID': 'Không hợp lệ',
    },
    en: {
        'TSX002_1': 'TSX-002 — KPI Matrix',
        'TSX002_2': 'KPI × Period Matrix',
        'TSX002_3': 'Profitability Pack',
        'TSX002_4': 'Liquidity Pack',
        'TSX002_5': 'Leverage Pack',
        'TSX002_6': 'Heatmap Δ%',
        'TSX002_7': 'Export Excel',
        'TSX002_8': 'Financial KPI Matrix',
        'TSX002_9': 'Save preset',
        'TSX002_10': 'KPI',
        'TSX002_11': 'KPI Pack',
        'TSX002_14': 'Loading...',
        'TSX002_17': 'Save',
        'TSX002_18': 'Cancel',
        'TSX002_LOADING': 'Loading...',
        'TSX002_ERROR': 'An error occurred',
        'TSX002_NO_DATA': 'No data',
        'TSX002_SAVE': 'Save',
        'TSX002_CANCEL': 'Cancel',
        'TSX002_DELETE': 'Delete',
        'TSX002_EDIT': 'Edit',
        'TSX002_ADD': 'Add',
        'TSX002_EXPORT': 'Export Excel',
        'TSX002_REFRESH': 'Refresh',
        'TSX002_SEARCH': 'Search',
        'TSX002_FILTER': 'Filter',
        'TSX002_CONFIRM': 'Confirm',
        'TSX002_SUCCESS': 'Success',
        'TSX002_REQUIRED': 'Required',
        'TSX002_INVALID': 'Invalid',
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


