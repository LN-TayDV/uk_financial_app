import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET003A_1': 'Thêm',
        'SET003A_10': 'Xuất Excel',
        'SET003A_11': 'Lọc',
        'SET003A_12': 'Không hợp lệ',
        'SET003A_13': 'Đang tải...',
        'SET003A_14': 'Không có dữ liệu',
        'SET003A_15': 'Nhắc Chốt kỳ',
        'SET003A_16': 'Thông báo Push',
        'SET003A_17': 'Nhắc Đối soát',
        'SET003A_18': 'Làm mới',
        'SET003A_19': 'Cảnh báo Báo cáo',
        'SET003A_2': 'Hủy',
        'SET003A_20': 'Bắt buộc',
        'SET003A_21': 'Thử lại',
        'SET003A_22': 'Lưu',
        'SET003A_23': 'Tìm kiếm',
        'SET003A_24': 'Thông báo SMS',
        'SET003A_25': 'Thành công',
        'SET003A_26': 'SET-003 — Cài đặt Thông báo',
        'SET003A_3': 'Đã hủy các thay đổi',
        'SET003A_4': 'Các thay đổi đã được lưu',
        'SET003A_5': 'Xác nhận',
        'SET003A_6': 'Xóa',
        'SET003A_7': 'Sửa',
        'SET003A_8': 'Thông báo Email',
        'SET003A_9': 'Đã xảy ra lỗi'
    },
    en: {
        'SET003A_1': 'Add',
        'SET003A_10': 'Export Excel',
        'SET003A_11': 'Filter',
        'SET003A_12': 'Invalid',
        'SET003A_13': 'Loading...',
        'SET003A_14': 'No data',
        'SET003A_15': 'Period Lock Reminders',
        'SET003A_16': 'Push Notifications',
        'SET003A_17': 'Reconciliation Reminders',
        'SET003A_18': 'Refresh',
        'SET003A_19': 'Report Alerts',
        'SET003A_2': 'Cancel',
        'SET003A_20': 'Required',
        'SET003A_21': 'Retry',
        'SET003A_22': 'Save',
        'SET003A_23': 'Search',
        'SET003A_24': 'SMS Notifications',
        'SET003A_25': 'Success',
        'SET003A_26': 'SET-003 — Notification Settings',
        'SET003A_3': 'Changes discarded',
        'SET003A_4': 'Changes saved',
        'SET003A_5': 'Confirm',
        'SET003A_6': 'Delete',
        'SET003A_7': 'Edit',
        'SET003A_8': 'Email Notifications',
        'SET003A_9': 'An error occurred'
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

const BASE_PREFERENCES = {
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
    reportAlert: true,
    periodLockReminder: true,
    reconciliationReminder: true
}

export const notificationSettings = ref({...BASE_PREFERENCES})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    notificationSettings.value = {...BASE_PREFERENCES}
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
        showToastMsg(t('SET003_SUCCESS'), 'success')
        setTimeout(() => {
            screenState.value = 'LOADED'
        }, 1500)
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(t('SET003_ERROR'), 'error')
    }
}

export async function onCancel() {
    await loadData()
    showToastMsg(t('SET003_CHANGES_DISCARDED'), 'success')
}
