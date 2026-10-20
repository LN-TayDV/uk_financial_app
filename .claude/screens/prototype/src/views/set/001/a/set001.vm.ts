import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET001A_TITLE': 'Cài đặt Người dùng',
        'SET001A_PROFILE': 'Hồ sơ',
        'SET001A_PREFERENCES': 'Tùy chọn',
        'SET001A_NOTIFICATIONS': 'Thông báo',
        'SET001A_SECURITY': 'Bảo mật',
        'SET001A_NAME': 'Họ và tên',
        'SET001A_EMAIL': 'Email',
        'SET001A_PHONE': 'Điện thoại',
        'SET001A_DEPARTMENT': 'Phòng ban',
        'SET001A_ROLE': 'Vai trò',
        'SET001A_LANGUAGE': 'Ngôn ngữ',
        'SET001A_LANG_VI': 'Tiếng Việt',
        'SET001A_LANG_EN': 'English',
        'SET001A_SAVE': 'Lưu',
        'SET001A_CANCEL': 'Hủy',
        'SET001A_EDIT_PROFILE': 'Sửa hồ sơ',
        'SET001A_CHANGE_PASSWORD': 'Đổi mật khẩu',
        'SET001A_ENABLE_2FA': 'Bật 2FA',
        'SET001A_SUCCESS': 'Lưu thành công',
        'SET001A_ERROR': 'Có lỗi xảy ra',
        'SET001A_LOADING': 'Đang tải...',
        'SET001A_NO_DATA': 'Không có dữ liệu',
        'SET001A_DELETE': 'Xóa',
        'SET001A_EDIT': 'Sửa',
        'SET001A_ADD': 'Thêm',
        'SET001A_EXPORT': 'Xuất Excel',
        'SET001A_REFRESH': 'Làm mới',
        'SET001A_SEARCH': 'Tìm kiếm',
        'SET001A_FILTER': 'Lọc',
        'SET001A_CONFIRM': 'Xác nhận',
        'SET001A_REQUIRED': 'Bắt buộc',
        'SET001A_INVALID': 'Không hợp lệ',
        'SET001A_THEME': 'Giao diện',
        'SET001A_TIMEZONE': 'Múi giờ',
        'SET001A_DATE_FORMAT': 'Định dạng ngày',
        'SET001A_EMAIL_ALERTS': 'Email thông báo',
        'SET001A_PUSH_ALERTS': 'Thông báo đẩy',
        'SET001A_SMS': 'SMS',
        'SET001A_TWO_FACTOR': 'Xác thực 2 yếu tố',
        'SET001A_SESSION_TIMEOUT': 'Thời gian chờ phiên',
        'SET001A_PASSWORD_EXPIRY': 'Hạn sử dụng mật khẩu',
        'SET001A_CHANGES_SAVED': 'Các thay đổi đã được lưu',
        'SET001A_CHANGES_DISCARDED': 'Đã hủy các thay đổi',
    },
    en: {
        'SET001A_TITLE': 'User Settings',
        'SET001A_PROFILE': 'Profile',
        'SET001A_PREFERENCES': 'Preferences',
        'SET001A_NOTIFICATIONS': 'Notifications',
        'SET001A_SECURITY': 'Security',
        'SET001A_NAME': 'Full Name',
        'SET001A_EMAIL': 'Email',
        'SET001A_PHONE': 'Phone',
        'SET001A_DEPARTMENT': 'Department',
        'SET001A_ROLE': 'Role',
        'SET001A_LANGUAGE': 'Language',
        'SET001A_LANG_VI': 'Tiếng Việt',
        'SET001A_LANG_EN': 'English',
        'SET001A_SAVE': 'Save',
        'SET001A_CANCEL': 'Cancel',
        'SET001A_EDIT_PROFILE': 'Edit Profile',
        'SET001A_CHANGE_PASSWORD': 'Change Password',
        'SET001A_ENABLE_2FA': 'Enable 2FA',
        'SET001A_SUCCESS': 'Saved successfully',
        'SET001A_ERROR': 'An error occurred',
        'SET001A_LOADING': 'Loading...',
        'SET001A_NO_DATA': 'No data',
        'SET001A_DELETE': 'Delete',
        'SET001A_EDIT': 'Edit',
        'SET001A_ADD': 'Add',
        'SET001A_EXPORT': 'Export Excel',
        'SET001A_REFRESH': 'Refresh',
        'SET001A_SEARCH': 'Search',
        'SET001A_FILTER': 'Filter',
        'SET001A_CONFIRM': 'Confirm',
        'SET001A_REQUIRED': 'Required',
        'SET001A_INVALID': 'Invalid',
        'SET001A_THEME': 'Theme',
        'SET001A_TIMEZONE': 'Timezone',
        'SET001A_DATE_FORMAT': 'Date format',
        'SET001A_EMAIL_ALERTS': 'Email alerts',
        'SET001A_PUSH_ALERTS': 'Push alerts',
        'SET001A_SMS': 'SMS',
        'SET001A_TWO_FACTOR': 'Two-factor authentication',
        'SET001A_SESSION_TIMEOUT': 'Session timeout',
        'SET001A_PASSWORD_EXPIRY': 'Password expiry',
        'SET001A_CHANGES_SAVED': 'Changes saved',
        'SET001A_CHANGES_DISCARDED': 'Changes discarded',
    }
}
export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export type TabId = 'profile' | 'preferences' | 'notifications' | 'security'
export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'SUCCESS' | 'ERROR'

export const screenState = ref<ScreenState>('INITIAL')
export const activeTab = ref<TabId>('profile')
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

const BASE_PROFILE = {
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@company.com',
    phone: '0912 345 678',
    department: 'Tài chính - Kế toán',
    role: 'Kế toán trưởng',
    language: 'vi' as const,
}

export const userProfile = ref({...BASE_PROFILE})

export const preferences = ref({
    theme: 'light' as const,
    timezone: 'Asia/Ho_Chi_Minh',
    dateFormat: 'DD/MM/YYYY',
})

export const notifications = ref({
    emailAlerts: true,
    pushAlerts: true,
    smsEnabled: false,
})

export const security = ref({
    twoFactorEnabled: false,
    sessionTimeout: 3600,
    passwordExpiry: 90,
})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    userProfile.value = {...BASE_PROFILE}
    preferences.value = {theme: 'light' as const, timezone: 'Asia/Ho_Chi_Minh', dateFormat: 'DD/MM/YYYY'}
    notifications.value = {emailAlerts: true, pushAlerts: true, smsEnabled: false}
    security.value = {twoFactorEnabled: false, sessionTimeout: 3600, passwordExpiry: 90}
    isDirty.value = false
    screenState.value = 'LOADED'
}

export function setTab(tab: TabId) {
    activeTab.value = tab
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
        showToastMsg(t('SET001A_SUCCESS'), 'success')
        setTimeout(() => {
            screenState.value = 'LOADED'
        }, 1500)
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(t('SET001A_ERROR'), 'error')
    }
}

export async function onCancel() {
    await loadData()
    showToastMsg(t('SET001A_CHANGES_DISCARDED'), 'success')
}

export function onEditProfile() {
    showToastMsg('Mở form sửa hồ sơ...', 'success')
}

export function onChangePassword() {
    showToastMsg('Mở form đổi mật khẩu...', 'success')
}

export function onEnable2FA() {
    showToastMsg('Đã bật 2FA thành công', 'success')
}
