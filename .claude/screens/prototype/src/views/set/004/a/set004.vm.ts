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
        'SET004_LOG_ACTIVITY': 'Ghi log hoạt động',
        'SET004_CHANGES_SAVED': 'Các thay đổi đã được lưu',
        'SET004_CHANGES_DISCARDED': 'Đã hủy các thay đổi',
        'SET004_RETRY': 'Thử lại'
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
        'SET004_LOG_ACTIVITY': 'Activity Logging',
        'SET004_CHANGES_SAVED': 'Changes saved',
        'SET004_CHANGES_DISCARDED': 'Changes discarded',
        'SET004_RETRY': 'Retry'
    }
}
export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR'

export const screenState = ref<ScreenState>('INITIAL')
export const isDirty = ref(false)

export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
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

const BASE_SECURITY = {
    twoFactorEnabled: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    ipWhitelist: '',
    activityLogging: true
}

export const securitySettings = ref({...BASE_SECURITY})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    securitySettings.value = {...BASE_SECURITY}
    isDirty.value = false
    screenState.value = 'LOADED'
}

export function onFieldChange() {
    isDirty.value = true
}

export async function onSave() {
    screenState.value = 'SAVING'
    try {
        await new Promise(r => setTimeout(r, 400))
        isDirty.value = false
        screenState.value = 'SUCCESS'
        showToastMsg(t('SET004_SUCCESS'), 'success')
        setTimeout(() => {
            screenState.value = 'LOADED'
        }, 1500)
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(t('SET004_ERROR'), 'error')
    }
}

export async function onCancel() {
    await loadData()
    showToastMsg(t('SET004_CHANGES_DISCARDED'), 'success')
}
