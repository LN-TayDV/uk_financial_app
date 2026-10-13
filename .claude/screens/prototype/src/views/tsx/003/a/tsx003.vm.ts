import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'TSX003_TITLE': 'TSX-003 — TSX003',
        'TSX003_LOADING': 'Đang tải...',
        'TSX003_ERROR': 'Đã xảy ra lỗi',
        'TSX003_NO_DATA': 'Không có dữ liệu',
        'TSX003_SAVE': 'Lưu',
        'TSX003_CANCEL': 'Hủy',
        'TSX003_DELETE': 'Xóa',
        'TSX003_EDIT': 'Sửa',
        'TSX003_ADD': 'Thêm',
        'TSX003_EXPORT': 'Xuất Excel',
        'TSX003_REFRESH': 'Làm mới',
        'TSX003_SEARCH': 'Tìm kiếm',
        'TSX003_FILTER': 'Lọc',
        'TSX003_CONFIRM': 'Xác nhận',
        'TSX003_SUCCESS': 'Thành công',
        'TSX003_REQUIRED': 'Bắt buộc',
        'TSX003_INVALID': 'Không hợp lệ'
    },
    en: {
        'TSX003_TITLE': 'TSX-003 — TSX003',
        'TSX003_LOADING': 'Loading...',
        'TSX003_ERROR': 'An error occurred',
        'TSX003_NO_DATA': 'No data',
        'TSX003_SAVE': 'Save',
        'TSX003_CANCEL': 'Cancel',
        'TSX003_DELETE': 'Delete',
        'TSX003_EDIT': 'Edit',
        'TSX003_ADD': 'Add',
        'TSX003_EXPORT': 'Export Excel',
        'TSX003_REFRESH': 'Refresh',
        'TSX003_SEARCH': 'Search',
        'TSX003_FILTER': 'Filter',
        'TSX003_CONFIRM': 'Confirm',
        'TSX003_SUCCESS': 'Success',
        'TSX003_REQUIRED': 'Required',
        'TSX003_INVALID': 'Invalid'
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

export const items = ref<{ id: string; name: string; value: number }[]>([
    {id: '1', name: 'Item 1', value: 100},
    {id: '2', name: 'Item 2', value: 200},
])

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}


