import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'TSX102_TITLE': 'TSX-102 — Period Spine & Horizon Settings',
        'TSX102_LOADING': 'Đang tải...',
        'TSX102_ERROR': 'Đã xảy ra lỗi',
        'TSX102_NO_DATA': 'Không có dữ liệu',
        'TSX102_SAVE': 'Lưu',
        'TSX102_CANCEL': 'Hủy',
        'TSX102_DELETE': 'Xóa',
        'TSX102_EDIT': 'Sửa',
        'TSX102_ADD': 'Thêm',
        'TSX102_EXPORT': 'Xuất Excel',
        'TSX102_REFRESH': 'Làm mới',
        'TSX102_SEARCH': 'Tìm kiếm',
        'TSX102_FILTER': 'Lọc',
        'TSX102_CONFIRM': 'Xác nhận',
        'TSX102_SUCCESS': 'Thành công',
        'TSX102_REQUIRED': 'Bắt buộc',
        'TSX102_INVALID': 'Không hợp lệ',
        'TSX102_MAX_HISTORY_MONTHS': 'Số tháng lịch sử tối đa',
        'TSX102_MAX_HISTORY_YEARS': 'Số năm lịch sử tối đa',
        'TSX102_FISCAL_YEAR_START': 'Tháng bắt đầu năm tài chính',
        'TSX102_ALLOW_FUTURE': 'Cho phép actual tương lai',
        'TSX102_SHOW_UNCERTIFIED': 'Hiển thị chưa chứng thực',        'TSX102A_C_U_H_NH_PERIOD_SPIN': 'Cấu hình Period Spine',
        'TSX102A_TH_NG': 'Tháng',

    },
    en: {
        'TSX102_TITLE': 'TSX-102 — Period Spine & Horizon Settings',
        'TSX102_LOADING': 'Loading...',
        'TSX102_ERROR': 'An error occurred',
        'TSX102_NO_DATA': 'No data',
        'TSX102_SAVE': 'Save',
        'TSX102_CANCEL': 'Cancel',
        'TSX102_DELETE': 'Delete',
        'TSX102_EDIT': 'Edit',
        'TSX102_ADD': 'Add',
        'TSX102_EXPORT': 'Export Excel',
        'TSX102_REFRESH': 'Refresh',
        'TSX102_SEARCH': 'Search',
        'TSX102_FILTER': 'Filter',
        'TSX102_CONFIRM': 'Confirm',
        'TSX102_SUCCESS': 'Success',
        'TSX102_REQUIRED': 'Required',
        'TSX102_INVALID': 'Invalid',
        'TSX102_MAX_HISTORY_MONTHS': 'Max History Months',
        'TSX102_MAX_HISTORY_YEARS': 'Max History Years',
        'TSX102_FISCAL_YEAR_START': 'Fiscal Year Start Month',
        'TSX102_ALLOW_FUTURE': 'Allow Future Actual',
        'TSX102_SHOW_UNCERTIFIED': 'Show Uncertified',        'TSX102A_C_U_H_NH_PERIOD_SPIN': 'Period Spine Config',
        'TSX102A_TH_NG': 'Month',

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

export const settings = ref({
    maxHistoryMonths: 36,
    maxHistoryYears: 10,
    fiscalYearStartMonth: 1,
    allowFutureActual: false,
    showUncertified: false
})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSave() {
    showToastMsg(t('TSX102_SUCCESS'), 'success')
}


