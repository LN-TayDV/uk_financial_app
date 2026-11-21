import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'UID002A_1': 'Thêm',
        'UID002A_10': 'Đã xảy ra lỗi',
        'UID002A_11': 'Xuất Excel',
        'UID002A_12': 'Lọc',
        'UID002A_13': 'Từ kỳ',
        'UID002A_14': 'Tầm nhìn',
        'UID002A_15': 'Không hợp lệ',
        'UID002A_16': 'Đang tải...',
        'UID002A_17': 'Không có dữ liệu',
        'UID002A_18': 'Làm mới',
        'UID002A_19': 'Bắt buộc',
        'UID002A_2': 'Chế độ phân tích',
        'UID002A_20': 'Lưu',
        'UID002A_21': 'Kịch bản',
        'UID002A_22': 'Tìm kiếm',
        'UID002A_23': 'Thành công',
        'UID002A_24': 'UID-002 — Bộ chọn Kỳ',
        'UID002A_25': 'Đến kỳ',
        'UID002A_3': 'Kỳ neo',
        'UID002A_4': 'Hủy',
        'UID002A_5': 'Chỉ kỳ đã chứng thực',
        'UID002A_6': 'Kỳ so sánh',
        'UID002A_7': 'Xác nhận',
        'UID002A_8': 'Xóa',
        'UID002A_9': 'Sửa'
    },
    en: {
        'UID002A_1': 'Add',
        'UID002A_10': 'An error occurred',
        'UID002A_11': 'Export Excel',
        'UID002A_12': 'Filter',
        'UID002A_13': 'From Period',
        'UID002A_14': 'Horizon',
        'UID002A_15': 'Invalid',
        'UID002A_16': 'Loading...',
        'UID002A_17': 'No data',
        'UID002A_18': 'Refresh',
        'UID002A_19': 'Required',
        'UID002A_2': 'Analysis Mode',
        'UID002A_20': 'Save',
        'UID002A_21': 'Scenario',
        'UID002A_22': 'Search',
        'UID002A_23': 'Success',
        'UID002A_24': 'UID-002 — Period Selector',
        'UID002A_25': 'To Period',
        'UID002A_3': 'Anchor Period',
        'UID002A_4': 'Cancel',
        'UID002A_5': 'Certified periods only',
        'UID002A_6': 'Compare Period',
        'UID002A_7': 'Confirm',
        'UID002A_8': 'Delete',
        'UID002A_9': 'Edit'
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


