import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET003_TITLE': 'SET-003 — Cài đặt Thông báo',
        'SET003_LOADING': 'Đang tải...',
        'SET003_ERROR': 'Đã xảy ra lỗi',
        'SET003_NO_DATA': 'Không có dữ liệu',
        'SET003_SAVE': 'Lưu',
        'SET003_CANCEL': 'Hủy',
        'SET003_DELETE': 'Xóa',
        'SET003_EDIT': 'Sửa',
        'SET003_ADD': 'Thêm',
        'SET003_EXPORT': 'Xuất Excel',
        'SET003_REFRESH': 'Làm mới',
        'SET003_SEARCH': 'Tìm kiếm',
        'SET003_FILTER': 'Lọc',
        'SET003_CONFIRM': 'Xác nhận',
        'SET003_SUCCESS': 'Thành công',
        'SET003_REQUIRED': 'Bắt buộc',
        'SET003_INVALID': 'Không hợp lệ',
        'SET003_EMAIL_NOTIF': 'Thông báo Email',
        'SET003_SMS_NOTIF': 'Thông báo SMS',
        'SET003_PUSH_NOTIF': 'Thông báo Push',
        'SET003_REPORT_ALERT': 'Cảnh báo Báo cáo',
        'SET003_PERIOD_LOCK': 'Nhắc Chốt kỳ',
        'SET003_RECONCILIATION': 'Nhắc Đối soát'
    },
    en: {
        'SET003_TITLE': 'SET-003 — Notification Settings',
        'SET003_LOADING': 'Loading...',
        'SET003_ERROR': 'An error occurred',
        'SET003_NO_DATA': 'No data',
        'SET003_SAVE': 'Save',
        'SET003_CANCEL': 'Cancel',
        'SET003_DELETE': 'Delete',
        'SET003_EDIT': 'Edit',
        'SET003_ADD': 'Add',
        'SET003_EXPORT': 'Export Excel',
        'SET003_REFRESH': 'Refresh',
        'SET003_SEARCH': 'Search',
        'SET003_FILTER': 'Filter',
        'SET003_CONFIRM': 'Confirm',
        'SET003_SUCCESS': 'Success',
        'SET003_REQUIRED': 'Required',
        'SET003_INVALID': 'Invalid',
        'SET003_EMAIL_NOTIF': 'Email Notifications',
        'SET003_SMS_NOTIF': 'SMS Notifications',
        'SET003_PUSH_NOTIF': 'Push Notifications',
        'SET003_REPORT_ALERT': 'Report Alerts',
        'SET003_PERIOD_LOCK': 'Period Lock Reminders',
        'SET003_RECONCILIATION': 'Reconciliation Reminders'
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

export const notificationSettings = ref({
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
    reportAlert: true,
    periodLockReminder: true,
    reconciliationReminder: true
})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSave() {
    showToastMsg(t('SET003_SUCCESS'), 'success')
}


