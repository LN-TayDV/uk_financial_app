import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'TSX101_TITLE': 'TSX-101 — Default Metrics & Period Settings',
        'TSX101_LOADING': 'Đang tải...',
        'TSX101_ERROR': 'Đã xảy ra lỗi',
        'TSX101_NO_DATA': 'Không có dữ liệu',
        'TSX101_SAVE': 'Lưu',
        'TSX101_CANCEL': 'Hủy',
        'TSX101_DELETE': 'Xóa',
        'TSX101_EDIT': 'Sửa',
        'TSX101_ADD': 'Thêm',
        'TSX101_EXPORT': 'Xuất Excel',
        'TSX101_REFRESH': 'Làm mới',
        'TSX101_SEARCH': 'Tìm kiếm',
        'TSX101_FILTER': 'Lọc',
        'TSX101_CONFIRM': 'Xác nhận',
        'TSX101_SUCCESS': 'Thành công',
        'TSX101_REQUIRED': 'Bắt buộc',
        'TSX101_INVALID': 'Không hợp lệ',
        'TSX101_DEFAULT_GRAIN': 'Đơn vị thời gian mặc định',
        'TSX101_DEFAULT_HORIZON': 'Tầm nhìn mặc định',
        'TSX101_OPEN_MODE': 'Chế độ mở',        'TSX101A_C_U_H_NH_M_C_NH': 'Cấu hình mặc định',
        'TSX101A_K_CH_A_CH_NG_TH_C_U_': 'Kỳ chưa chứng thực đầu tiên',
        'TSX101A_K_CH_NG_TH_C_CU_I': 'Kỳ chứng thực cuối',
        'TSX101A_K_HI_N_T_I': 'Kỳ hiện tại',
        'TSX101A_N_M': 'Năm',
        'TSX101A_QU': 'Quý',
        'TSX101A_TH_NG': 'Tháng',

    },
    en: {
        'TSX101_TITLE': 'TSX-101 — Default Metrics & Period Settings',
        'TSX101_LOADING': 'Loading...',
        'TSX101_ERROR': 'An error occurred',
        'TSX101_NO_DATA': 'No data',
        'TSX101_SAVE': 'Save',
        'TSX101_CANCEL': 'Cancel',
        'TSX101_DELETE': 'Delete',
        'TSX101_EDIT': 'Edit',
        'TSX101_ADD': 'Add',
        'TSX101_EXPORT': 'Export Excel',
        'TSX101_REFRESH': 'Refresh',
        'TSX101_SEARCH': 'Search',
        'TSX101_FILTER': 'Filter',
        'TSX101_CONFIRM': 'Confirm',
        'TSX101_SUCCESS': 'Success',
        'TSX101_REQUIRED': 'Required',
        'TSX101_INVALID': 'Invalid',
        'TSX101_DEFAULT_GRAIN': 'Default Grain',
        'TSX101_DEFAULT_HORIZON': 'Default Horizon',
        'TSX101_OPEN_MODE': 'Open Mode',        'TSX101A_C_U_H_NH_M_C_NH': 'Cấu hình mặc định',
        'TSX101A_K_CH_A_CH_NG_TH_C_U_': 'Kỳ chưa chứng thực đầu tiên',
        'TSX101A_K_CH_NG_TH_C_CU_I': 'Kỳ chứng thực cuối',
        'TSX101A_K_HI_N_T_I': 'Kỳ hiện tại',
        'TSX101A_N_M': 'Năm',
        'TSX101A_QU': 'Quý',
        'TSX101A_TH_NG': 'Month',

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
    defaultGrain: 'QUARTER',
    defaultHorizonBack: 4,
    openMode: 'LAST_CERTIFIED'
})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSave() {
    showToastMsg(t('TSX101_SUCCESS'), 'success')
}


