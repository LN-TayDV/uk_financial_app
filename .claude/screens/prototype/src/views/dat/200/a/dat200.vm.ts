import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-200 — FKB Metrics
 * Child of DAT-001. FKB (Financial Key Benchmark) metrics detail.
 *
 * Traceability:
 * - DTOs: MetricDTO
 * - States: INITIAL, LOADING, LOADED, RECALCULATING, VIEWING_FORMULA, ERROR
 * - I18N: DAT200_1..14 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT200A_1': 'Chi tiết tập dữ liệu',
        'DAT200A_10': 'Tên tập dữ liệu',
        'DAT200A_11': 'Số dòng',
        'DAT200A_12': 'Ngày tạo',
        'DAT200A_13': 'Đang tải...',
        'DAT200A_14': 'Xuất thành công',
        'DAT200A_15': 'Xuất thất bại',
        'DAT200A_16': 'Làm mới thành công',
        'DAT200A_17': 'Tập dữ liệu không tồn tại.',
        'DAT200A_18': 'Thử lại',
        'DAT200A_19': 'Danh sách trường',
        'DAT200A_2': 'Quay lại',
        'DAT200A_20': 'Tên trường',
        'DAT200A_21': 'Kiểu dữ liệu',
        'DAT200A_22': 'Bắt buộc',
        'DAT200A_23': 'Mẫu dữ liệu',
        'DAT200A_24': 'Chỉ số chất lượng',
        'DAT200A_25': 'Tỷ lệ điền',
        'DAT200A_26': 'Ô rỗng',
        'DAT200A_27': 'Bản ghi trùng',
        'DAT200A_28': 'Dòng hợp lệ',
        'DAT200A_29': 'Đang xuất...',
        'DAT200A_3': 'Xuất',
        'DAT200A_30': 'Cập nhật lúc',
        'DAT200A_31': 'Số cột',
        'DAT200A_32': 'Bắt buộc',
        'DAT200A_33': 'Không bắt buộc',
        'DAT200A_34': 'Đã xảy ra lỗi',
        'DAT200A_4': 'Làm mới',
        'DAT200A_5': 'Tổng quan',
        'DAT200A_6': 'Schema',
        'DAT200A_7': 'Mẫu dữ liệu',
        'DAT200A_8': 'Chất lượng',
        'DAT200A_9': 'Mã tập dữ liệu',
    },
    en: {
        'DAT200A_1': 'Dataset Detail',
        'DAT200A_10': 'Dataset Name',
        'DAT200A_11': 'Row Count',
        'DAT200A_12': 'Created At',
        'DAT200A_13': 'Loading...',
        'DAT200A_14': 'Export succeeded',
        'DAT200A_15': 'Export failed',
        'DAT200A_16': 'Refresh succeeded',
        'DAT200A_17': 'Dataset does not exist.',
        'DAT200A_18': 'Retry',
        'DAT200A_19': 'Field List',
        'DAT200A_2': 'Back',
        'DAT200A_20': 'Field Name',
        'DAT200A_21': 'Data Type',
        'DAT200A_22': 'Required',
        'DAT200A_23': 'Sample Data',
        'DAT200A_24': 'Quality Metrics',
        'DAT200A_25': 'Fill Rate',
        'DAT200A_26': 'Empty Cells',
        'DAT200A_27': 'Duplicate Rows',
        'DAT200A_28': 'Valid Rows',
        'DAT200A_29': 'Exporting...',
        'DAT200A_3': 'Export',
        'DAT200A_30': 'Last Updated',
        'DAT200A_31': 'Column Count',
        'DAT200A_32': 'Required',
        'DAT200A_33': 'Optional',
        'DAT200A_34': 'Error occurred',
        'DAT200A_4': 'Refresh',
        'DAT200A_5': 'Overview',
        'DAT200A_6': 'Schema',
        'DAT200A_7': 'Sample Data',
        'DAT200A_8': 'Quality',
        'DAT200A_9': 'Dataset Code',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface MetricDTO {
    maChiSo: string
    tenChiSo: string
    nhom: string
    giaTri: number | null
    congThuc: string
    trangThai: 'READY' | 'STALE' | 'PENDING'
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'RECALCULATING' | 'VIEWING_FORMULA' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const metricGroup = ref<'dupont' | 'profitability' | 'liquidity' | 'efficiency'>('dupont')
export const periodId = ref('2026-Q2')

export const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
export const metrics = ref<MetricDTO[]>([])
export const metricStatus = ref('Đã cấu hình chỉ số')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const readyCount = computed(() => metrics.value.filter(m => m.trangThai === 'READY').length)
export const staleCount = computed(() => metrics.value.filter(m => m.trangThai === 'STALE').length)
export const certClass = computed(() => metrics.value.length > 0 && staleCount.value === 0 ? 'cert--certified' : 'cert--draft')

export async function loadMetrics() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        metrics.value = [
            {maChiSo: 'ROE', tenChiSo: 'Return on Equity', nhom: 'dupont', giaTri: 0.185, congThuc: 'LNST / Vốn chủ sở hữu', trangThai: 'READY'},
            {maChiSo: 'ROA', tenChiSo: 'Return on Assets', nhom: 'dupont', giaTri: 0.092, congThuc: 'LNST / Tổng tài sản', trangThai: 'READY'},
            {maChiSo: 'CR', tenChiSo: 'Current Ratio', nhom: 'liquidity', giaTri: null, congThuc: 'TSTT / NSTT', trangThai: 'STALE'},
            {maChiSo: 'ATO', tenChiSo: 'Asset Turnover', nhom: 'efficiency', giaTri: 0.85, congThuc: 'Doanh thu / Tổng tài sản', trangThai: 'READY'},
        ]
        metricStatus.value = 'Đã cấu hình chỉ số'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được chỉ số FKB', true)
    }
}

export function recalcMetrics() {
    state.value = 'RECALCULATING'
    setTimeout(() => {
        metrics.value = metrics.value.map(m => ({...m, trangThai: 'READY'}))
        state.value = 'LOADED'
        showToast('Đã tính lại chỉ số FKB')
    }, 500)
}

export function exportMetrics() {
    showToast('Đã xuất chỉ số FKB')
}

export function viewFormula() {
    state.value = 'VIEWING_FORMULA'
    showToast('Xem công thức tính chỉ số')
}