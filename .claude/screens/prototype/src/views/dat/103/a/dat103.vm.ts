import {currentLang} from '@/composables/useLanguage'

/**
 * DAT103 — Stale Thresholds & Missing Field Alerts
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'DAT103_1': 'DAT-103 — Ngưỡng stale & cảnh báo thiếu field',
        'DAT103_2': 'Ngưỡng Stale & Cảnh báo Thiếu Field',
        'DAT103_3': 'Stale BCTC (ngày)',
        'DAT103_4': 'Stale NH (ngày)',
        'DAT103_5': 'Stale AR/AP (ngày)',
        'DAT103_6': 'Email cảnh báo',
        'DAT103_7': 'Cấu hình ngưỡng',
        'DAT103_8': 'Đang tải...',
        'DAT103_9': 'Đã xảy ra lỗi',
        'DAT103_10': 'Không có dữ liệu',
        'DAT103_11': 'Lưu',
        'DAT103_12': 'Hủy',
        'DAT103_13': 'Xóa',
        'DAT103_14': 'Sửa',
        'DAT103_15': 'Thêm',
        'DAT103_16': 'Xuất Excel',
        'DAT103_17': 'Làm mới',
        'DAT103_18': 'Tìm kiếm',
        'DAT103_19': 'Lọc',
        'DAT103_20': 'Xác nhận',
        'DAT103_21': 'Thành công',
        'DAT103_22': 'Bắt buộc',
        'DAT103_23': 'Không hợp lệ',
        'DAT103_24': 'Loại dữ liệu',
        'DAT103_25': 'Số ngày Stale',
        'DAT103_26': 'Hành động',
        'DAT103_27_TRANSACTION': 'Giao dịch',
        'DAT103_27_POSITION': 'Vị thế',
        'DAT103_27_ORDER': 'Đơn hàng',
        'DAT103_27_ACCOUNT': 'Tài khoản',
        'DAT103_27_METRIC': 'Chỉ tiêu',
        'DAT103_27_REFERENCE': 'Tham chiếu',
        'DAT103_28': 'ngày',
    },
    en: {
        'DAT103_1': 'DAT-103 — Stale Thresholds & Missing Field Alerts',
        'DAT103_2': 'Stale Thresholds & Missing Field Alerts',
        'DAT103_3': 'Stale BCTC (days)',
        'DAT103_4': 'Stale Bank (days)',
        'DAT103_5': 'Stale AR/AP (days)',
        'DAT103_6': 'Alert Email',
        'DAT103_7': 'Threshold Config',
        'DAT103_8': 'Loading...',
        'DAT103_9': 'Error occurred',
        'DAT103_10': 'No data',
        'DAT103_11': 'Save',
        'DAT103_12': 'Cancel',
        'DAT103_13': 'Delete',
        'DAT103_14': 'Edit',
        'DAT103_15': 'Add',
        'DAT103_16': 'Export Excel',
        'DAT103_17': 'Refresh',
        'DAT103_18': 'Search',
        'DAT103_19': 'Filter',
        'DAT103_20': 'Confirm',
        'DAT103_21': 'Success',
        'DAT103_22': 'Required',
        'DAT103_23': 'Invalid',
        'DAT103_24': 'Data Type',
        'DAT103_25': 'Stale Days',
        'DAT103_26': 'Actions',
        'DAT103_27_TRANSACTION': 'Transaction',
        'DAT103_27_POSITION': 'Position',
        'DAT103_27_ORDER': 'Order',
        'DAT103_27_ACCOUNT': 'Account',
        'DAT103_27_METRIC': 'Metric',
        'DAT103_27_REFERENCE': 'Reference',
        'DAT103_28': 'days',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface StaleThreshold {
    id: string
    type: string
    days: number
    alertEmail: string
}

export const thresholds = ref<StaleThreshold[]>([
    {id: '1', type: 'BCTC', days: 7, alertEmail: 'finance@company.com'},
    {id: '2', type: 'BANK', days: 3, alertEmail: 'finance@company.com'},
    {id: '3', type: 'ARAP', days: 14, alertEmail: 'arap@company.com'}
])

export const loading = ref(false)

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function addThreshold() {
    console.log('[Mock] Add threshold')
}

export function editThreshold(threshold: StaleThreshold) {
    console.log('[Mock] Edit threshold:', threshold.id)
}

export function deleteThreshold(threshold: StaleThreshold) {
    console.log('[Mock] Delete threshold:', threshold.id)
}

export function saveThresholds() {
    console.log('[Mock] Save thresholds')
}


