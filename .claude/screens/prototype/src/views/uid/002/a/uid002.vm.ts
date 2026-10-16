import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'UID002_TITLE': 'UID-002 — Bộ chọn Kỳ',
        'UID002_LOADING': 'Đang tải...',
        'UID002_ERROR': 'Đã xảy ra lỗi',
        'UID002_NO_DATA': 'Không có dữ liệu',
        'UID002_SAVE': 'Lưu',
        'UID002_CANCEL': 'Hủy',
        'UID002_DELETE': 'Xóa',
        'UID002_EDIT': 'Sửa',
        'UID002_ADD': 'Thêm',
        'UID002_EXPORT': 'Xuất Excel',
        'UID002_REFRESH': 'Làm mới',
        'UID002_SEARCH': 'Tìm kiếm',
        'UID002_FILTER': 'Lọc',
        'UID002_CONFIRM': 'Xác nhận',
        'UID002_SUCCESS': 'Thành công',
        'UID002_REQUIRED': 'Bắt buộc',
        'UID002_INVALID': 'Không hợp lệ',
        'UID002_FROM_PERIOD': 'Từ kỳ',
        'UID002_TO_PERIOD': 'Đến kỳ',
        'UID002_ANALYSIS_MODE': 'Chế độ phân tích',
        'UID002_ANCHOR_PERIOD': 'Kỳ neo',
        'UID002_COMPARE_PERIOD': 'Kỳ so sánh',
        'UID002_HORIZON': 'Tầm nhìn',
        'UID002_SCENARIO': 'Kịch bản',
        'UID002_CERT_ONLY': 'Chỉ kỳ đã chứng thực',        'UID002A_12_QU': '12 Quý',
        'UID002A_4_QU': '4 Quý',
        'UID002A_8_QU': '8 Quý',
        'UID002A_CAGR': 'CAGR',
        'UID002A_C_U_H_NH_K_PH_N_T_CH': 'Cấu hình Kỳ Phân tích',
        'UID002A_QTD': 'QTD',
        'UID002A_YTD': 'YTD',

    },
    en: {
        'UID002_TITLE': 'UID-002 — Period Selector',
        'UID002_LOADING': 'Loading...',
        'UID002_ERROR': 'An error occurred',
        'UID002_NO_DATA': 'No data',
        'UID002_SAVE': 'Save',
        'UID002_CANCEL': 'Cancel',
        'UID002_DELETE': 'Delete',
        'UID002_EDIT': 'Edit',
        'UID002_ADD': 'Add',
        'UID002_EXPORT': 'Export Excel',
        'UID002_REFRESH': 'Refresh',
        'UID002_SEARCH': 'Search',
        'UID002_FILTER': 'Filter',
        'UID002_CONFIRM': 'Confirm',
        'UID002_SUCCESS': 'Success',
        'UID002_REQUIRED': 'Required',
        'UID002_INVALID': 'Invalid',
        'UID002_FROM_PERIOD': 'From Period',
        'UID002_TO_PERIOD': 'To Period',
        'UID002_ANALYSIS_MODE': 'Analysis Mode',
        'UID002_ANCHOR_PERIOD': 'Anchor Period',
        'UID002_COMPARE_PERIOD': 'Compare Period',
        'UID002_HORIZON': 'Horizon',
        'UID002_SCENARIO': 'Scenario',
        'UID002_CERT_ONLY': 'Certified periods only',        'UID002A_12_QU': '12 Quý',
        'UID002A_4_QU': '4 Quý',
        'UID002A_8_QU': '8 Quý',
        'UID002A_CAGR': 'CAGR',
        'UID002A_C_U_H_NH_K_PH_N_T_CH': 'Cấu hình Kỳ Phân tích',
        'UID002A_QTD': 'QTD',
        'UID002A_YTD': 'YTD',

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

export const periodSettings = ref({
    fromPeriodId: '2024-Q1',
    toPeriodId: '2024-Q3',
    analysisMode: 'YTD',
    anchorPeriodId: '2024-Q3',
    comparePeriodId: '2023-Q3',
    horizonPreset: '4Q',
    scenario: 'ACTUAL',
    certOnly: true
})

export const periods = ref([
    {id: '2024-Q1', label: 'Q1/2024'},
    {id: '2024-Q2', label: 'Q2/2024'},
    {id: '2024-Q3', label: 'Q3/2024'},
    {id: '2023-Q1', label: 'Q1/2023'},
    {id: '2023-Q2', label: 'Q2/2023'},
    {id: '2023-Q3', label: 'Q3/2023'},
])

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSave() {
    showToastMsg(t('UID002_SUCCESS'), 'success')
}


