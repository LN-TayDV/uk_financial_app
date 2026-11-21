import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'SET002A_1': 'Thêm',
        'SET002A_10': 'Xóa',
        'SET002A_11': 'Sửa',
        'SET002A_12': 'Đã xảy ra lỗi',
        'SET002A_13': 'Xuất Excel',
        'SET002A_14': 'Lọc',
        'SET002A_15': 'Năm tài chính',
        'SET002A_16': 'Không hợp lệ',
        'SET002A_17': 'Đang tải...',
        'SET002A_18': 'Không có dữ liệu',
        'SET002A_19': 'Làm mới',
        'SET002A_2': 'Đồng tiền cơ sở',
        'SET002A_20': 'Bắt buộc',
        'SET002A_21': 'Thử lại',
        'SET002A_22': 'Lưu',
        'SET002A_23': 'Tìm kiếm',
        'SET002A_24': 'Quy tắc định dạng',
        'SET002A_25': 'Thông tin chung',
        'SET002A_26': 'Thành công',
        'SET002A_27': 'Mã số thuế',
        'SET002A_28': 'SET-002 — Cài đặt Hệ thống',
        'SET002A_3': 'Hủy',
        'SET002A_4': 'Đã hủy các thay đổi',
        'SET002A_5': 'Các thay đổi đã được lưu',
        'SET002A_6': 'Tên công ty',
        'SET002A_7': 'Xác nhận',
        'SET002A_8': 'Định dạng ngày',
        'SET002A_9': 'Số thập phân'
    },
    en: {
        'SET002A_1': 'Add',
        'SET002A_10': 'Delete',
        'SET002A_11': 'Edit',
        'SET002A_12': 'An error occurred',
        'SET002A_13': 'Export Excel',
        'SET002A_14': 'Filter',
        'SET002A_15': 'Fiscal Year',
        'SET002A_16': 'Invalid',
        'SET002A_17': 'Loading...',
        'SET002A_18': 'No data',
        'SET002A_19': 'Refresh',
        'SET002A_2': 'Base Currency',
        'SET002A_20': 'Required',
        'SET002A_21': 'Retry',
        'SET002A_22': 'Save',
        'SET002A_23': 'Search',
        'SET002A_24': 'Format Rules',
        'SET002A_25': 'General Information',
        'SET002A_26': 'Success',
        'SET002A_27': 'Tax ID',
        'SET002A_28': 'SET-002 — System Settings',
        'SET002A_3': 'Cancel',
        'SET002A_4': 'Changes discarded',
        'SET002A_5': 'Changes saved',
        'SET002A_6': 'Company Name',
        'SET002A_7': 'Confirm',
        'SET002A_8': 'Date Format',
        'SET002A_9': 'Decimal Places'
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
