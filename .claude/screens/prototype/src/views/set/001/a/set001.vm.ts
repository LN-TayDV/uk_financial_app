import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET001_TITLE': 'Cài đặt Người dùng',
        'SET001_PROFILE': 'Hồ sơ',
        'SET001_PREFERENCES': 'Tùy chọn',
        'SET001_NOTIFICATIONS': 'Thông báo',
        'SET001_SECURITY': 'Bảo mật',
        'SET001_NAME': 'Họ và tên',
        'SET001_EMAIL': 'Email',
        'SET001_PHONE': 'Điện thoại',
        'SET001_SAVE': 'Lưu',
        'SET001_CANCEL': 'Hủy',
        'SET001_EDIT_PROFILE': 'Sửa hồ sơ',
        'SET001_CHANGE_PASSWORD': 'Đổi mật khẩu',
        'SET001_ENABLE_2FA': 'Bật 2FA',
        'SET001_SUCCESS': 'Lưu thành công',
        'SET001_ERROR': 'Có lỗi xảy ra',
        'SET001_LOADING': 'Đang tải...',
        'SET001_NO_DATA': 'Không có dữ liệu',
        'SET001_DELETE': 'Xóa',
        'SET001_EDIT': 'Sửa',
        'SET001_ADD': 'Thêm',
        'SET001_EXPORT': 'Xuất Excel',
        'SET001_REFRESH': 'Làm mới',
        'SET001_SEARCH': 'Tìm kiếm',
        'SET001_FILTER': 'Lọc',
        'SET001_CONFIRM': 'Xác nhận',
        'SET001_REQUIRED': 'Bắt buộc',
        'SET001_INVALID': 'Không hợp lệ',
        'SET001_DEPARTMENT': 'Phòng ban',
        'SET001_ROLE': 'Vai trò',
        'SET001_LANGUAGE': 'Ngôn ngữ',
        'SET001_LANG_VI': 'Tiếng Việt',
        'SET001_LANG_EN': 'English',
        'SET001_THEME': 'Giao diện',
        'SET001_TIMEZONE': 'Múi giờ',
    },
    en: {
        'SET001_TITLE': 'User Settings',
        'SET001_PROFILE': 'Profile',
        'SET001_PREFERENCES': 'Preferences',
        'SET001_NOTIFICATIONS': 'Notifications',
        'SET001_SECURITY': 'Security',
        'SET001_NAME': 'Full Name',
        'SET001_EMAIL': 'Email',
        'SET001_PHONE': 'Phone',
        'SET001_SAVE': 'Save',
        'SET001_CANCEL': 'Cancel',
        'SET001_EDIT_PROFILE': 'Edit Profile',
        'SET001_CHANGE_PASSWORD': 'Change Password',
        'SET001_ENABLE_2FA': 'Enable 2FA',
        'SET001_SUCCESS': 'Saved successfully',
        'SET001_ERROR': 'An error occurred',
        'SET001_LOADING': 'Loading...',
        'SET001_NO_DATA': 'No data',
        'SET001_DELETE': 'Delete',
        'SET001_EDIT': 'Edit',
        'SET001_ADD': 'Add',
        'SET001_EXPORT': 'Export Excel',
        'SET001_REFRESH': 'Refresh',
        'SET001_SEARCH': 'Search',
        'SET001_FILTER': 'Filter',
        'SET001_CONFIRM': 'Confirm',
        'SET001_REQUIRED': 'Required',
        'SET001_INVALID': 'Invalid',
        'SET001_DEPARTMENT': 'Department',
        'SET001_ROLE': 'Role',
        'SET001_LANGUAGE': 'Language',
        'SET001_LANG_VI': 'Tiếng Việt',
        'SET001_LANG_EN': 'English',
        'SET001_THEME': 'Theme',
        'SET001_TIMEZONE': 'Timezone',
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

export const activeTab = ref<'profile' | 'preferences' | 'notifications' | 'security'>('profile')
export const userProfile = ref({
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@company.com',
    phone: '0912 345 678',
    department: 'Tài chính - Kế toán',
    role: 'Kế toán trưởng',
    language: 'vi',
    theme: 'light',
    timezone: 'Asia/Ho_Chi_Minh'
})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSave() {
    showToastMsg(t('SET001_SUCCESS'), 'success')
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


