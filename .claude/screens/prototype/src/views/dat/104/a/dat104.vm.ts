import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-104 — Validation History
 * Child of DAT-006. Lịch sử chạy validation.
 *
 * Traceability:
 * - DTOs: ValidationRunDTO
 * - States: INITIAL, LOADING, LOADED, RERUNNING, CLEARING, ERROR
 * - I18N: DAT104_1..17 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT104A_1': 'Lịch sử validation',
        'DAT104A_10': 'Tất cả',
        'DAT104A_11': 'Bulk',
        'DAT104A_12': 'Ánh xạ',
        'DAT104A_13': 'Staleness',
        'DAT104A_14': 'Tất cả',
        'DAT104A_15': 'Pass',
        'DAT104A_16': 'Fail',
        'DAT104A_17': 'Tổng lượt chạy',
        'DAT104A_18': 'Mã lỗi',
        'DAT104A_19': 'Nguồn dữ liệu',
        'DAT104A_2': 'Lượt pass',
        'DAT104A_20': 'Loại dữ liệu',
        'DAT104A_21': 'Mô tả lỗi',
        'DAT104A_22': 'Hành động',
        'DAT104A_23': 'Chi tiết lỗi',
        'DAT104A_24': 'Giá trị lỗi',
        'DAT104A_25': 'Giá trị gợi ý',
        'DAT104A_26': 'Mã bản ghi',
        'DAT104A_27': 'Dữ liệu bản ghi',
        'DAT104A_28': 'Chấp nhận',
        'DAT104A_29': 'Sửa',
        'DAT104A_3': 'Lượt fail',
        'DAT104A_30': 'Từ chối',
        'DAT104A_31': 'Áp quy tắc',
        'DAT104A_32': 'Chấp nhận tất cả',
        'DAT104A_33': 'Sửa tất cả',
        'DAT104A_34': 'Bỏ tất cả',
        'DAT104A_35': 'Tổng số lỗi',
        'DAT104A_36': 'Nghiêm trọng',
        'DAT104A_37': 'Cảnh báo',
        'DAT104A_38': 'Thông tin',
        'DAT104A_39': 'Tổng số dòng',
        'DAT104A_4': 'Lịch sử chạy validation',
        'DAT104A_40': 'Dòng hợp lệ',
        'DAT104A_41': 'Dòng lỗi',
        'DAT104A_42': 'Mức độ',
        'DAT104A_43': 'Thời gian',
        'DAT104A_44': 'Hôm nay',
        'DAT104A_45': 'Hôm qua',
        'DAT104A_46': '7 ngày qua',
        'DAT104A_47': 'Chọn tất cả',
        'DAT104A_48': 'Bỏ chọn',
        'DAT104A_49': 'Xuất Excel',
        'DAT104A_5': 'Chạy lại validation',
        'DAT104A_50': 'Đã xử lý',
        'DAT104A_51': 'Đã sửa',
        'DAT104A_52': 'Đã bỏ qua',
        'DAT104A_53': 'Áp quy tắc',
        'DAT104A_54': 'Đang xử lý...',
        'DAT104A_55': 'Chưa chọn dòng',
        'DAT104A_6': 'Xuất lịch sử',
        'DAT104A_7': 'Xóa lịch sử',
        'DAT104A_8': 'Không có lịch sử chạy.',
        'DAT104A_9': 'Đã xảy ra lỗi'
    },
    en: {
        'DAT104A_1': 'Validation History',
        'DAT104A_10': 'All',
        'DAT104A_11': 'Bulk',
        'DAT104A_12': 'Mapping',
        'DAT104A_13': 'Staleness',
        'DAT104A_14': 'All',
        'DAT104A_15': 'Pass',
        'DAT104A_16': 'Fail',
        'DAT104A_17': 'Total Runs',
        'DAT104A_18': 'Error Code',
        'DAT104A_19': 'Source System',
        'DAT104A_2': 'Pass Count',
        'DAT104A_20': 'Data Type',
        'DAT104A_21': 'Error Description',
        'DAT104A_22': 'Actions',
        'DAT104A_23': 'Error Detail',
        'DAT104A_24': 'Invalid Value',
        'DAT104A_25': 'Suggested Correction',
        'DAT104A_26': 'Record ID',
        'DAT104A_27': 'Record Data',
        'DAT104A_28': 'Accept',
        'DAT104A_29': 'Correct',
        'DAT104A_3': 'Fail Count',
        'DAT104A_30': 'Skip',
        'DAT104A_31': 'Apply Rule',
        'DAT104A_32': 'Accept All',
        'DAT104A_33': 'Correct All',
        'DAT104A_34': 'Skip All',
        'DAT104A_35': 'Total Errors',
        'DAT104A_36': 'Critical',
        'DAT104A_37': 'Warning',
        'DAT104A_38': 'Info',
        'DAT104A_39': 'Total Rows',
        'DAT104A_4': 'Validation Run History',
        'DAT104A_40': 'Valid Rows',
        'DAT104A_41': 'Error Rows',
        'DAT104A_42': 'Severity',
        'DAT104A_43': 'Time Range',
        'DAT104A_44': 'Today',
        'DAT104A_45': 'Yesterday',
        'DAT104A_46': 'Last 7 Days',
        'DAT104A_47': 'Select All',
        'DAT104A_48': 'Clear Selection',
        'DAT104A_49': 'Export Excel',
        'DAT104A_5': 'Rerun Validation',
        'DAT104A_50': 'Processed',
        'DAT104A_51': 'Corrected',
        'DAT104A_52': 'Skipped',
        'DAT104A_53': 'Rule Applied',
        'DAT104A_54': 'Processing...',
        'DAT104A_55': 'No row selected',
        'DAT104A_6': 'Export History',
        'DAT104A_7': 'Clear History',
        'DAT104A_8': 'No run history.',
        'DAT104A_9': 'Error occurred'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface ValidationRunDTO {
    maChay: string
    loai: 'bulk' | 'mapping' | 'staleness'
    ketQua: 'PASS' | 'FAIL'
    soLoi: number
    thoiGianBatDau: string
    thoiGianKetThuc: string
    nguoiThucHien: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'RERUNNING' | 'CLEARING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const valType = ref<'all' | 'bulk' | 'mapping' | 'staleness'>('all')
export const valResult = ref<'all' | 'pass' | 'fail'>('all')

export const runs = ref<ValidationRunDTO[]>([])
export const historyStatus = ref('Có lịch sử validation')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const passCount = computed(() => runs.value.filter(r => r.ketQua === 'PASS').length)
export const failCount = computed(() => runs.value.filter(r => r.ketQua === 'FAIL').length)
export const filteredRuns = computed(() => {
    let result = runs.value
    if (valType.value !== 'all') result = result.filter(r => r.loai === valType.value)
    if (valResult.value === 'pass') result = result.filter(r => r.ketQua === 'PASS')
    if (valResult.value === 'fail') result = result.filter(r => r.ketQua === 'FAIL')
    return result
})
export const certClass = computed(() => runs.value.length > 0 && failCount.value === 0 ? 'cert--certified' : 'cert--draft')

export async function loadHistory() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        runs.value = [
            {maChay: 'VAL-001', loai: 'bulk', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: '30/05/2026 08:00', thoiGianKetThuc: '30/05/2026 08:05', nguoiThucHien: 'KTT'},
            {maChay: 'VAL-002', loai: 'mapping', ketQua: 'FAIL', soLoi: 3, thoiGianBatDau: '29/05/2026 14:00', thoiGianKetThuc: '29/05/2026 14:03', nguoiThucHien: 'KTT'},
            {maChay: 'VAL-003', loai: 'staleness', ketQua: 'PASS', soLoi: 0, thoiGianBatDau: '28/05/2026 09:00', thoiGianKetThuc: '28/05/2026 09:02', nguoiThucHien: 'KTT'},
        ]
        historyStatus.value = 'Có lịch sử validation'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được lịch sử', true)
    }
}

export function rerunValidation() {
    state.value = 'RERUNNING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã chạy lại validation')
    }, 600)
}

export function exportHistory() {
    showToast('Đã xuất lịch sử validation')
}

export function clearHistory() {
    state.value = 'CLEARING'
    setTimeout(() => {
        runs.value = []
        state.value = 'LOADED'
        showToast('Đã xóa lịch sử validation')
    }, 400)
}