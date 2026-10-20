import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET002_TITLE': 'SET-002 — Cài đặt Hệ thống',
        'SET002_LOADING': 'Đang tải...',
        'SET002_ERROR': 'Đã xảy ra lỗi',
        'SET002_NO_DATA': 'Không có dữ liệu',
        'SET002_SAVE': 'Lưu',
        'SET002_CANCEL': 'Hủy',
        'SET002_DELETE': 'Xóa',
        'SET002_EDIT': 'Sửa',
        'SET002_ADD': 'Thêm',
        'SET002_EXPORT': 'Xuất Excel',
        'SET002_REFRESH': 'Làm mới',
        'SET002_SEARCH': 'Tìm kiếm',
        'SET002_FILTER': 'Lọc',
        'SET002_CONFIRM': 'Xác nhận',
        'SET002_SUCCESS': 'Thành công',
        'SET002_REQUIRED': 'Bắt buộc',
        'SET002_INVALID': 'Không hợp lệ',
        'SET002_COMPANY_NAME': 'Tên công ty',
        'SET002_TAX_ID': 'Mã số thuế',
        'SET002_FISCAL_YEAR': 'Năm tài chính',
        'SET002_BASE_CURRENCY': 'Đồng tiền cơ sở',
        'SET002_DECIMAL_PLACES': 'Số thập phân',
        'SET002_DATE_FORMAT': 'Định dạng ngày',
        'SET002_SECTION_GENERAL': 'Thông tin chung',
        'SET002_SECTION_FORMAT': 'Quy tắc định dạng',
        'SET002_CHANGES_SAVED': 'Các thay đổi đã được lưu',
        'SET002_CHANGES_DISCARDED': 'Đã hủy các thay đổi',
        'SET002_RETRY': 'Thử lại',
    },
    en: {
        'SET002_TITLE': 'SET-002 — System Settings',
        'SET002_LOADING': 'Loading...',
        'SET002_ERROR': 'An error occurred',
        'SET002_NO_DATA': 'No data',
        'SET002_SAVE': 'Save',
        'SET002_CANCEL': 'Cancel',
        'SET002_DELETE': 'Delete',
        'SET002_EDIT': 'Edit',
        'SET002_ADD': 'Add',
        'SET002_EXPORT': 'Export Excel',
        'SET002_REFRESH': 'Refresh',
        'SET002_SEARCH': 'Search',
        'SET002_FILTER': 'Filter',
        'SET002_CONFIRM': 'Confirm',
        'SET002_SUCCESS': 'Success',
        'SET002_REQUIRED': 'Required',
        'SET002_INVALID': 'Invalid',
        'SET002_COMPANY_NAME': 'Company Name',
        'SET002_TAX_ID': 'Tax ID',
        'SET002_FISCAL_YEAR': 'Fiscal Year',
        'SET002_BASE_CURRENCY': 'Base Currency',
        'SET002_DECIMAL_PLACES': 'Decimal Places',
        'SET002_DATE_FORMAT': 'Date Format',
        'SET002_SECTION_GENERAL': 'General Information',
        'SET002_SECTION_FORMAT': 'Format Rules',
        'SET002_CHANGES_SAVED': 'Changes saved',
        'SET002_CHANGES_DISCARDED': 'Changes discarded',
        'SET002_RETRY': 'Retry',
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

const BASE_SETTINGS = {
    companyName: 'Công ty TNHH Đầu tư và Thương mại ABC',
    taxId: '0123456789',
    fiscalYear: '2024',
    baseCurrency: 'VND',
    decimalPlaces: 0,
    dateFormat: 'DD/MM/YYYY',
}

export const systemSettings = ref({...BASE_SETTINGS})

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    systemSettings.value = {...BASE_SETTINGS}
    isDirty.value = false
    screenState.value = 'LOADED'
}

export function onFieldChange() {
    isDirty.value = true
}

export function validateRequired(): { valid: boolean; field?: string } {
    if (!systemSettings.value.companyName?.trim()) {
        return {valid: false, field: 'companyName'}
    }
    if (!systemSettings.value.taxId?.trim()) {
        return {valid: false, field: 'taxId'}
    }
    return {valid: true}
}

export async function onSave() {
    const validation = validateRequired()
    if (!validation.valid) {
        showToastMsg(t('SET002_REQUIRED'), 'error')
        return
    }
    screenState.value = 'SAVING'
    try {
        await new Promise(r => setTimeout(r, 400))
        isDirty.value = false
        screenState.value = 'SUCCESS'
        showToastMsg(t('SET002_SUCCESS'), 'success')
        setTimeout(() => {
            screenState.value = 'LOADED'
        }, 1500)
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(t('SET002_ERROR'), 'error')
    }
}

export async function onCancel() {
    await loadData()
    showToastMsg(t('SET002_CHANGES_DISCARDED'), 'success')
}
