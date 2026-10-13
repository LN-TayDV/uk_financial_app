import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET004_TITLE': 'SET-004 — Cài đặt Bảo mật',
        'SET004_LOADING': 'Đang tải...',
        'SET004_ERROR': 'Đã xảy ra lỗi',
        'SET004_NO_DATA': 'Không có dữ liệu',
        'SET004_SAVE': 'Lưu',
        'SET004_CANCEL': 'Hủy',
        'SET004_DELETE': 'Xóa',
        'SET004_EDIT': 'Sửa',
        'SET004_ADD': 'Thêm',
        'SET004_EXPORT': 'Xuất Excel',
        'SET004_REFRESH': 'Làm mới',
        'SET004_SEARCH': 'Tìm kiếm',
        'SET004_FILTER': 'Lọc',
        'SET004_CONFIRM': 'Xác nhận',
        'SET004_SUCCESS': 'Thành công',
        'SET004_REQUIRED': 'Bắt buộc',
        'SET004_INVALID': 'Không hợp lệ',
        'SET004_2FA': 'Xác thực 2 lớp',
        'SET004_SESSION_TIMEOUT': 'Hết phiên sau (phút)',
        'SET004_PASSWORD_EXPIRY': 'Hết hạn mật khẩu (ngày)',
        'SET004_IP_WHITELIST': 'Danh sách IP cho phép',
        'SET004_LOG_ACTIVITY': 'Ghi log hoạt động'
    },
    en: {
        'SET004_TITLE': 'SET-004 — Security Settings',
        'SET004_LOADING': 'Loading...',
        'SET004_ERROR': 'An error occurred',
        'SET004_NO_DATA': 'No data',
        'SET004_SAVE': 'Save',
        'SET004_CANCEL': 'Cancel',
        'SET004_DELETE': 'Delete',
        'SET004_EDIT': 'Edit',
        'SET004_ADD': 'Add',
        'SET004_EXPORT': 'Export Excel',
        'SET004_REFRESH': 'Refresh',
        'SET004_SEARCH': 'Search',
        'SET004_FILTER': 'Filter',
        'SET004_CONFIRM': 'Confirm',
        'SET004_SUCCESS': 'Success',
        'SET004_REQUIRED': 'Required',
        'SET004_INVALID': 'Invalid',
        'SET004_2FA': 'Two-Factor Authentication',
        'SET004_SESSION_TIMEOUT': 'Session Timeout (minutes)',
        'SET004_PASSWORD_EXPIRY': 'Password Expiry (days)',
        'SET004_IP_WHITELIST': 'IP Whitelist',
        'SET004_LOG_ACTIVITY': 'Activity Logging'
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

export const securitySettings = ref({
    twoFactorEnabled: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    ipWhitelist: '',
    activityLogging: true
})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSave() {
    showToastMsg(t('SET004_SUCCESS'), 'success')
}


