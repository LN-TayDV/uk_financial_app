import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'GOV001_1': 'Chốt số kỳ báo cáo',
        'GOV001_2': 'Chốt một kỳ',
        'GOV001_3': 'Wizard dải kỳ',
        'GOV001_4': 'Đã chốt {period}',
        'GOV001_5': 'Chưa chốt',
        'GOV001_6': 'Mở lại',
        'GOV001_7': 'Chốt kỳ',
        'GOV001_8': 'Mở lại kỳ',
        'GOV001_9': 'Export báo cáo',
        'GOV001_10': 'Readiness Checklist (VAS compliance)',
        'GOV001_11': '# Giao dịch',
        'GOV001_12': '# Điều chỉnh',
        'GOV001_13': 'Cập nhật lần cuối',
        'GOV001_14': 'Chọn kỳ',
        'GOV001_15': 'Xác nhận',
        'GOV001_16': 'Kết quả',
        'GOV001_17': 'Mở lại kỳ báo cáo',
        'GOV001_18': 'Lý do mở lại',
        'GOV001_25': 'Đã chốt kỳ thành công',
        'GOV001_26': 'Đã mở lại kỳ thành công',
        'GOV001_27': 'Đang tải',
        'GOV001_28': 'Đang xử lý',
        'GOV001_30': 'CERT',
        'GOV001_31': 'Trạng thái',
        'GOV001_32': 'Hành động',
        'GOV001_LOADING': 'Đang tải...',
        'GOV001_ERROR': 'Đã xảy ra lỗi',
        'GOV001_NO_DATA': 'Không có dữ liệu',
        'GOV001_SAVE': 'Lưu',
        'GOV001_CANCEL': 'Hủy',
        'GOV001_DELETE': 'Xóa',
        'GOV001_EDIT': 'Sửa',
        'GOV001_ADD': 'Thêm',
        'GOV001_EXPORT': 'Xuất Excel',
        'GOV001_REFRESH': 'Làm mới',
        'GOV001_SEARCH': 'Tìm kiếm',
        'GOV001_FILTER': 'Lọc',
        'GOV001_CONFIRM': 'Xác nhận',
        'GOV001_SUCCESS': 'Thành công',
        'GOV001_REQUIRED': 'Bắt buộc',
        'GOV001_INVALID': 'Không hợp lệ'
    },
    en: {
        'GOV001_1': 'Lock Reporting Periods',
        'GOV001_2': 'Lock a Period',
        'GOV001_3': 'Period Range Wizard',
        'GOV001_4': 'Locked {period}',
        'GOV001_5': 'Unlocked',
        'GOV001_6': 'Reopen',
        'GOV001_7': 'Lock Period',
        'GOV001_8': 'Reopen Period',
        'GOV001_9': 'Export Report',
        'GOV001_10': 'Readiness Checklist (VAS compliance)',
        'GOV001_11': '# Transactions',
        'GOV001_12': '# Adjustments',
        'GOV001_13': 'Last Updated',
        'GOV001_14': 'Select Period',
        'GOV001_15': 'Confirm',
        'GOV001_16': 'Result',
        'GOV001_17': 'Reopen Reporting Period',
        'GOV001_18': 'Reopen Reason',
        'GOV001_25': 'Period locked successfully',
        'GOV001_26': 'Period reopened successfully',
        'GOV001_27': 'Loading',
        'GOV001_28': 'Processing',
        'GOV001_30': 'CERT',
        'GOV001_LOADING': 'Loading...',
        'GOV001_ERROR': 'An error occurred',
        'GOV001_NO_DATA': 'No data',
        'GOV001_SAVE': 'Save',
        'GOV001_CANCEL': 'Cancel',
        'GOV001_DELETE': 'Delete',
        'GOV001_EDIT': 'Edit',
        'GOV001_ADD': 'Add',
        'GOV001_EXPORT': 'Export Excel',
        'GOV001_REFRESH': 'Refresh',
        'GOV001_SEARCH': 'Search',
        'GOV001_FILTER': 'Filter',
        'GOV001_CONFIRM': 'Confirm',
        'GOV001_SUCCESS': 'Success',
        'GOV001_REQUIRED': 'Required',
        'GOV001_INVALID': 'Invalid',
        'GOV001_31': 'Status',
        'GOV001_32': 'Actions',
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

export interface PeriodRecord {
    id: string
    periodName: string
    year: number
    month: number
    quarter: string
    locked: boolean
    lockedBy: string
    lockedAt: string
    txCount: number
    adjCount: number
    lastUpdated: string
    certified: boolean
}

export const periods = ref<PeriodRecord[]>([
    {
        id: '2024-Q3',
        periodName: 'Q3/2024',
        year: 2024,
        month: 9,
        quarter: 'Q3',
        locked: true,
        lockedBy: 'Nguyễn Văn A',
        lockedAt: '2024-09-30',
        txCount: 1250,
        adjCount: 45,
        lastUpdated: '30/09/2024',
        certified: true
    },
    {
        id: '2024-Q2',
        periodName: 'Q2/2024',
        year: 2024,
        month: 6,
        quarter: 'Q2',
        locked: true,
        lockedBy: 'Nguyễn Văn A',
        lockedAt: '2024-06-30',
        txCount: 1180,
        adjCount: 38,
        lastUpdated: '30/06/2024',
        certified: true
    },
    {
        id: '2024-Q1',
        periodName: 'Q1/2024',
        year: 2024,
        month: 3,
        quarter: 'Q1',
        locked: true,
        lockedBy: 'Trần Thị B',
        lockedAt: '2024-03-31',
        txCount: 980,
        adjCount: 32,
        lastUpdated: '31/03/2024',
        certified: true
    },
    {
        id: '2023-Q4',
        periodName: 'Q4/2023',
        year: 2023,
        month: 12,
        quarter: 'Q4',
        locked: true,
        lockedBy: 'Trần Thị B',
        lockedAt: '2023-12-31',
        txCount: 1450,
        adjCount: 55,
        lastUpdated: '31/12/2023',
        certified: true
    },
    {
        id: '2024-Q4',
        periodName: 'Q4/2024',
        year: 2024,
        month: 12,
        quarter: 'Q4',
        locked: false,
        lockedBy: '',
        lockedAt: '',
        txCount: 890,
        adjCount: 12,
        lastUpdated: '15/12/2024',
        certified: false
    },
])

export const selectedPeriod = ref<string | null>(null)
export const showLockModal = ref(false)
export const showUnlockModal = ref(false)
export const unlockReason = ref('')

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onLockPeriod(periodId: string) {
    selectedPeriod.value = periodId
    showLockModal.value = true
}

export function onUnlockPeriod(periodId: string) {
    selectedPeriod.value = periodId
    showUnlockModal.value = true
}

export function confirmLock() {
    if (selectedPeriod.value) {
        const p = periods.value.find(x => x.id === selectedPeriod.value)
        if (p) {
            p.locked = true
            p.lockedBy = 'Nguyễn Văn A'
            p.lockedAt = new Date().toISOString().split('T')[0]
            showToastMsg(t('GOV001_25'), 'success')
        }
    }
    showLockModal.value = false
}

export function confirmUnlock() {
    if (selectedPeriod.value && unlockReason.value) {
        const p = periods.value.find(x => x.id === selectedPeriod.value)
        if (p) {
            p.locked = false
            p.lockedBy = ''
            p.lockedAt = ''
            showToastMsg(t('GOV001_26'), 'success')
        }
    }
    unlockReason.value = ''
    showUnlockModal.value = false
}

export function onExport() {
    showToastMsg('Export báo cáo đang được chuẩn bị...', 'success')
}


