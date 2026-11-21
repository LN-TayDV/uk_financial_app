import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET004A_1': 'Xác thực 2 lớp',
        'SET004A_10': 'Xuất Excel',
        'SET004A_11': 'Lọc',
        'SET004A_12': 'Không hợp lệ',
        'SET004A_13': 'Danh sách IP cho phép',
        'SET004A_14': 'Đang tải...',
        'SET004A_15': 'Ghi log hoạt động',
        'SET004A_16': 'Không có dữ liệu',
        'SET004A_17': 'Hết hạn mật khẩu (ngày)',
        'SET004A_18': 'Làm mới',
        'SET004A_19': 'Bắt buộc',
        'SET004A_2': 'Thêm',
        'SET004A_20': 'Thử lại',
        'SET004A_21': 'Lưu',
        'SET004A_22': 'Tìm kiếm',
        'SET004A_23': 'Hết phiên sau (phút)',
        'SET004A_24': 'Thành công',
        'SET004A_25': 'SET-004 — Cài đặt Bảo mật',
        'SET004A_3': 'Hủy',
        'SET004A_4': 'Đã hủy các thay đổi',
        'SET004A_5': 'Các thay đổi đã được lưu',
        'SET004A_6': 'Xác nhận',
        'SET004A_7': 'Xóa',
        'SET004A_8': 'Sửa',
        'SET004A_9': 'Đã xảy ra lỗi'
    },
    en: {
        'SET004A_1': 'Two-Factor Authentication',
        'SET004A_10': 'Export Excel',
        'SET004A_11': 'Filter',
        'SET004A_12': 'Invalid',
        'SET004A_13': 'IP Whitelist',
        'SET004A_14': 'Loading...',
        'SET004A_15': 'Activity Logging',
        'SET004A_16': 'No data',
        'SET004A_17': 'Password Expiry (days)',
        'SET004A_18': 'Refresh',
        'SET004A_19': 'Required',
        'SET004A_2': 'Add',
        'SET004A_20': 'Retry',
        'SET004A_21': 'Save',
        'SET004A_22': 'Search',
        'SET004A_23': 'Session Timeout (minutes)',
        'SET004A_24': 'Success',
        'SET004A_25': 'SET-004 — Security Settings',
        'SET004A_3': 'Cancel',
        'SET004A_4': 'Changes discarded',
        'SET004A_5': 'Changes saved',
        'SET004A_6': 'Confirm',
        'SET004A_7': 'Delete',
        'SET004A_8': 'Edit',
        'SET004A_9': 'An error occurred'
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
