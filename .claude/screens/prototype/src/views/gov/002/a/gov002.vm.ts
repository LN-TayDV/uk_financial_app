import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'GOV002_SCREEN_NAME': 'GOV-002 — Trạng thái Hợp nhất',
        'GOV002_LOADING': 'Đang tải...',
        'GOV002_ERROR': 'Đã xảy ra lỗi',
        'GOV002_NO_DATA': 'Không có dữ liệu',
        'GOV002_SAVE': 'Lưu',
        'GOV002_CANCEL': 'Hủy',
        'GOV002_DELETE': 'Xóa',
        'GOV002_EDIT': 'Sửa',
        'GOV002_ADD': 'Thêm',
        'GOV002_EXPORT': 'Xuất Excel',
        'GOV002_REFRESH': 'Làm mới',
        'GOV002_SEARCH': 'Tìm kiếm',
        'GOV002_FILTER': 'Lọc',
        'GOV002_CONFIRM': 'Xác nhận',
        'GOV002_SUCCESS': 'Thành công',
        'GOV002_REQUIRED': 'Bắt buộc',
        'GOV002_INVALID': 'Không hợp lệ',
        'GOV002_UNIT': 'Đơn vị',
        'GOV002_CODE': 'Mã',
        'GOV002_PERIOD': 'Kỳ',
        'GOV002_STATUS': 'Trạng thái',
        'GOV002_PROGRESS': 'Tiến độ',
        'GOV002_LAST_UPDATED': 'Cập nhật cuối',
        'GOV002_DONE': 'Hoàn thành',
        'GOV002_PENDING': 'Đang chờ',
        'GOV002_PROCESSING': 'Đang xử lý'
    },
    en: {
        'GOV002_SCREEN_NAME': 'GOV-002 — Consolidation Status',
        'GOV002_LOADING': 'Loading...',
        'GOV002_ERROR': 'An error occurred',
        'GOV002_NO_DATA': 'No data',
        'GOV002_SAVE': 'Save',
        'GOV002_CANCEL': 'Cancel',
        'GOV002_DELETE': 'Delete',
        'GOV002_EDIT': 'Edit',
        'GOV002_ADD': 'Add',
        'GOV002_EXPORT': 'Export Excel',
        'GOV002_REFRESH': 'Refresh',
        'GOV002_SEARCH': 'Search',
        'GOV002_FILTER': 'Filter',
        'GOV002_CONFIRM': 'Confirm',
        'GOV002_SUCCESS': 'Success',
        'GOV002_REQUIRED': 'Required',
        'GOV002_INVALID': 'Invalid',
        'GOV002_UNIT': 'Unit',
        'GOV002_CODE': 'Code',
        'GOV002_PERIOD': 'Period',
        'GOV002_STATUS': 'Status',
        'GOV002_PROGRESS': 'Progress',
        'GOV002_LAST_UPDATED': 'Last Updated',
        'GOV002_DONE': 'Completed',
        'GOV002_PENDING': 'Pending',
        'GOV002_PROCESSING': 'Processing'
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

export interface ConsolidationRecord {
    id: string
    unitName: string
    unitCode: string
    period: string
    status: 'done' | 'pending' | 'processing'
    progress: number
    lastUpdated: string
    completedAt: string
}

export const consolidationUnits = ref<ConsolidationRecord[]>([
    {
        id: '1',
        unitName: 'Công ty TNHH ABC',
        unitCode: 'ABC',
        period: 'Q3/2024',
        status: 'done',
        progress: 100,
        lastUpdated: '30/09/2024',
        completedAt: '30/09/2024'
    },
    {
        id: '2',
        unitName: 'Công ty CP XYZ',
        unitCode: 'XYZ',
        period: 'Q3/2024',
        status: 'done',
        progress: 100,
        lastUpdated: '29/09/2024',
        completedAt: '29/09/2024'
    },
    {
        id: '3',
        unitName: 'Chi nhánh HCM',
        unitCode: 'HCM',
        period: 'Q3/2024',
        status: 'processing',
        progress: 65,
        lastUpdated: '15/10/2024',
        completedAt: ''
    },
    {
        id: '4',
        unitName: 'Chi nhánh ĐN',
        unitCode: 'DN',
        period: 'Q3/2024',
        status: 'pending',
        progress: 0,
        lastUpdated: '10/10/2024',
        completedAt: ''
    },
])

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onRefresh() {
    loadData()
    showToastMsg('Đã làm mới dữ liệu', 'success')
}

export function onExport() {
    showToastMsg('Export đang được chuẩn bị...', 'success')
}


