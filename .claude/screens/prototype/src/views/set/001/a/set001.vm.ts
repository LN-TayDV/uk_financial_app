import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET001A_1': 'Thêm',
        'SET001A_10': 'Sửa',
        'SET001A_11': 'Sửa hồ sơ',
        'SET001A_12': 'Email',
        'SET001A_13': 'Email thông báo',
        'SET001A_14': 'Bật 2FA',
        'SET001A_15': 'Có lỗi xảy ra',
        'SET001A_16': 'Xuất Excel',
        'SET001A_17': 'Lọc',
        'SET001A_18': 'Không hợp lệ',
        'SET001A_19': 'Ngôn ngữ',
        'SET001A_2': 'Hủy',
        'SET001A_20': 'English',
        'SET001A_21': 'Tiếng Việt',
        'SET001A_22': 'Đang tải...',
        'SET001A_23': 'Họ và tên',
        'SET001A_24': 'Thông báo',
        'SET001A_25': 'Không có dữ liệu',
        'SET001A_26': 'Hạn sử dụng mật khẩu',
        'SET001A_27': 'Điện thoại',
        'SET001A_28': 'Tùy chọn',
        'SET001A_29': 'Hồ sơ',
        'SET001A_3': 'Đã hủy các thay đổi',
        'SET001A_30': 'Thông báo đẩy',
        'SET001A_31': 'Làm mới',
        'SET001A_32': 'Bắt buộc',
        'SET001A_33': 'Vai trò',
        'SET001A_34': 'Lưu',
        'SET001A_35': 'Tìm kiếm',
        'SET001A_36': 'Bảo mật',
        'SET001A_37': 'Thời gian chờ phiên',
        'SET001A_38': 'SMS',
        'SET001A_39': 'Lưu thành công',
        'SET001A_4': 'Các thay đổi đã được lưu',
        'SET001A_40': 'Giao diện',
        'SET001A_41': 'Múi giờ',
        'SET001A_42': 'Cài đặt Người dùng',
        'SET001A_43': 'Xác thực 2 yếu tố',
        'SET001A_5': 'Đổi mật khẩu',
        'SET001A_6': 'Xác nhận',
        'SET001A_7': 'Định dạng ngày',
        'SET001A_8': 'Xóa',
        'SET001A_9': 'Phòng ban'
    },
    en: {
        'SET001A_1': 'Add',
        'SET001A_10': 'Edit',
        'SET001A_11': 'Edit Profile',
        'SET001A_12': 'Email',
        'SET001A_13': 'Email alerts',
        'SET001A_14': 'Enable 2FA',
        'SET001A_15': 'An error occurred',
        'SET001A_16': 'Export Excel',
        'SET001A_17': 'Filter',
        'SET001A_18': 'Invalid',
        'SET001A_19': 'Language',
        'SET001A_2': 'Cancel',
        'SET001A_20': 'English',
        'SET001A_21': 'Tiếng Việt',
        'SET001A_22': 'Loading...',
        'SET001A_23': 'Full Name',
        'SET001A_24': 'Notifications',
        'SET001A_25': 'No data',
        'SET001A_26': 'Password expiry',
        'SET001A_27': 'Phone',
        'SET001A_28': 'Preferences',
        'SET001A_29': 'Profile',
        'SET001A_3': 'Changes discarded',
        'SET001A_30': 'Push alerts',
        'SET001A_31': 'Refresh',
        'SET001A_32': 'Required',
        'SET001A_33': 'Role',
        'SET001A_34': 'Save',
        'SET001A_35': 'Search',
        'SET001A_36': 'Security',
        'SET001A_37': 'Session timeout',
        'SET001A_38': 'SMS',
        'SET001A_39': 'Saved successfully',
        'SET001A_4': 'Changes saved',
        'SET001A_40': 'Theme',
        'SET001A_41': 'Timezone',
        'SET001A_42': 'User Settings',
        'SET001A_43': 'Two-factor authentication',
        'SET001A_5': 'Change Password',
        'SET001A_6': 'Confirm',
        'SET001A_7': 'Date format',
        'SET001A_8': 'Delete',
        'SET001A_9': 'Department'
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
