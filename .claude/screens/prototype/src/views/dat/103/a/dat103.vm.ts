import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-103 — Stale Thresholds
 * Main entry. Ngưỡng staleness cho dữ liệu.
 *
 * Traceability:
 * - DTOs: ThresholdDTO
 * - States: INITIAL, LOADING, LOADED, SAVING, RESETTING, ERROR
 * - I18N: DAT103_1..14 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT103A_1': 'Ngưỡng dữ liệu lỗi thời',
        'DAT103A_10': 'Driver',
        'DAT103A_11': 'Ngưỡng staleness',
        'DAT103A_12': 'Nguồn bị ảnh hưởng',
        'DAT103A_13': 'Vi phạm ngưỡng',
        'DAT103A_14': 'Danh sách ngưỡng',
        'DAT103A_15': 'Ngưỡng stale theo nguồn',
        'DAT103A_16': 'Ngưỡng lệch & cảnh báo',
        'DAT103A_17': 'Stale BCTC (ngày)',
        'DAT103A_18': 'Stale NH (ngày)',
        'DAT103A_19': 'Stale AR/AP (ngày)',
        'DAT103A_20': 'Lệch BCTC–NH (%)',
        'DAT103A_21': 'Email cảnh báo',
        'DAT103A_22': 'Kênh cảnh báo',
        'DAT103A_23': 'Chưa thiết lập ngưỡng — dùng mặc định',
        'DAT103A_24': 'Định dạng email không đúng',
        'DAT103A_25': 'Số ngày stale phải ≥ 1',
        'DAT103A_26': 'Hủy',
        'DAT103A_27': 'Gửi email thử',
        'DAT103A_28': 'Đang tải...',
        'DAT103A_29': 'Đang lưu...',
        'DAT103A_30': 'Đang gửi...',
        'DAT103A_31': 'Thêm email',
        'DAT103A_32': 'Xóa',
        'DAT103A_33': 'Cập nhật lần cuối',
        'DAT103A_34': 'Vi phạm',
        'DAT103A_35': 'Nguồn',
        'DAT103A_36': 'Chưa lưu',
        'DAT103A_37': 'Thử lại',
        'DAT103A_38': 'Email',
        'DAT103A_39': 'In-app',
        'DAT103A_40': 'SMS',
        'DAT103A_2': 'Lưu ngưỡng',
        'DAT103A_3': 'Đặt lại ngưỡng',
        'DAT103A_4': 'Xuất ngưỡng',
        'DAT103A_5': 'Không có ngưỡng nào.',
        'DAT103A_6': 'Đã xảy ra lỗi',
        'DAT103A_7': 'BCTC',
        'DAT103A_8': 'Ngân hàng',
        'DAT103A_9': 'Công nợ (AR/AP)'
    },
    en: {
        'DAT103A_1': 'Stale Thresholds',
        'DAT103A_10': 'Drivers',
        'DAT103A_11': 'Staleness Threshold',
        'DAT103A_12': 'Affected Sources',
        'DAT103A_13': 'Threshold Violations',
        'DAT103A_14': 'Threshold List',
        'DAT103A_15': 'Stale Thresholds by Source',
        'DAT103A_16': 'Deviation & Alerts',
        'DAT103A_17': 'Stale BCTC (days)',
        'DAT103A_18': 'Stale Bank (days)',
        'DAT103A_19': 'Stale AR/AP (days)',
        'DAT103A_20': 'BCTC–Bank Deviation (%)',
        'DAT103A_21': 'Alert Emails',
        'DAT103A_22': 'Alert Channels',
        'DAT103A_23': 'No threshold configured — using defaults',
        'DAT103A_24': 'Invalid email format',
        'DAT103A_25': 'Stale days must be ≥ 1',
        'DAT103A_26': 'Cancel',
        'DAT103A_27': 'Send Test Email',
        'DAT103A_28': 'Loading...',
        'DAT103A_29': 'Saving...',
        'DAT103A_30': 'Sending...',
        'DAT103A_31': 'Add Email',
        'DAT103A_32': 'Remove',
        'DAT103A_33': 'Last Updated',
        'DAT103A_34': 'Violation',
        'DAT103A_35': 'Source',
        'DAT103A_36': 'Unsaved',
        'DAT103A_37': 'Retry',
        'DAT103A_38': 'Email',
        'DAT103A_39': 'In-app',
        'DAT103A_40': 'SMS',
        'DAT103A_2': 'Save Threshold',
        'DAT103A_3': 'Reset Threshold',
        'DAT103A_4': 'Export Threshold',
        'DAT103A_5': 'No thresholds.',
        'DAT103A_6': 'Error occurred',
        'DAT103A_7': 'BCTC',
        'DAT103A_8': 'Bank',
        'DAT103A_9': 'AR/AP'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface ThresholdDTO {
    nguon: string
    loai: string
    ngưỡngHienTai: number
    ngưỡngĐềXuất: number
    trangThai: 'OK' | 'VIOLATION'
    capNhatLanCuoi: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SAVING' | 'RESETTING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const dataType = ref<'bctc' | 'nh' | 'arap' | 'driver'>('bctc')
export const staleHours = ref(24)

export const thresholds = ref<ThresholdDTO[]>([])
export const thresholdStatus = ref('Đã cấu hình ngưỡng')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const affectedSources = computed(() => thresholds.value.length)
export const violationCount = computed(() => thresholds.value.filter(t => t.trangThai === 'VIOLATION').length)
export const certClass = computed(() => thresholds.value.length > 0 && violationCount.value === 0 ? 'cert--certified' : 'cert--draft')

export async function loadThresholds() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        thresholds.value = [
            {nguon: 'BCTC_DT', loai: 'bctc', ngưỡngHienTai: 24, ngưỡngĐềXuất: 24, trangThai: 'OK', capNhatLanCuoi: '30/05/2026'},
            {nguon: 'NH_GD', loai: 'nh', ngưỡngHienTai: 4, ngưỡngĐềXuất: 4, trangThai: 'OK', capNhatLanCuoi: '30/05/2026'},
            {nguon: 'AR_AP_HD', loai: 'arap', ngưỡngHienTai: 48, ngưỡngĐềXuất: 24, trangThai: 'VIOLATION', capNhatLanCuoi: '28/05/2026'},
        ]
        staleHours.value = 24
        thresholdStatus.value = 'Đã cấu hình ngưỡng'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được ngưỡng', true)
    }
}

export function saveThreshold() {
    state.value = 'SAVING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã lưu ngưỡng staleness')
    }, 500)
}

export function resetThreshold() {
    state.value = 'RESETTING'
    staleHours.value = 24
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã đặt lại ngưỡng')
    }, 400)
}

export function exportThreshold() {
    showToast('Đã xuất cấu hình ngưỡng')
}