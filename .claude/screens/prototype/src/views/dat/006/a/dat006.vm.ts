import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-006 — Bulk
 * Child of DAT-001. Bulk data load / import management.
 *
 * Traceability:
 * - DTOs: BulkRowDTO, BulkResultDTO
 * - States: INITIAL, LOADING, LOADED, BULK_LOADING, BULK_RESULT, VALIDATING, ERROR
 * - I18N: DAT006_1..18 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT006A_1': 'Nạp bulk dữ liệu',
        'DAT006A_10': 'Đã xảy ra lỗi',
        'DAT006A_11': 'BCTC',
        'DAT006A_12': 'Ngân hàng',
        'DAT006A_13': 'Công nợ (AR/AP)',
        'DAT006A_14': 'Driver',
        'DAT006A_15': 'Tổng dòng',
        'DAT006A_16': 'Đã nạp',
        'DAT006A_17': 'Dòng lỗi',
        'DAT006A_18': 'Chi tiết nạp bulk',
        'DAT006A_2': 'Dòng',
        'DAT006A_3': 'Mã',
        'DAT006A_4': 'Bắt đầu nạp bulk',
        'DAT006A_5': 'Xem trước file',
        'DAT006A_6': 'Chỉ validate',
        'DAT006A_7': 'Trường',
        'DAT006A_8': 'Không có dòng nào.',
        'DAT006A_9': 'Kết quả nạp',
        'DAT006A_19': 'Chưa có file',
        'DAT006A_20': 'Có file sẵn sàng',
        'DAT006A_21': 'Đã nạp bulk',
        'DAT006A_22': 'Tất cả',
        'DAT006A_23': 'Chỉ lỗi',
        'DAT006A_24': 'Giá trị gốc',
        'DAT006A_25': 'Giá trị sau làm sạch',
        'DAT006A_26': 'Trạng thái',
        'DAT006A_27': 'Thông báo',
        'DAT006A_28': 'Hash nạp',
        'DAT006A_29': 'OK',
        'DAT006A_30': 'Lỗi'
    },
    en: {
        'DAT006A_1': 'Bulk Data Load',
        'DAT006A_10': 'Error occurred',
        'DAT006A_11': 'BCTC',
        'DAT006A_12': 'Bank',
        'DAT006A_13': 'AR/AP',
        'DAT006A_14': 'Drivers',
        'DAT006A_15': 'Total Rows',
        'DAT006A_16': 'Loaded',
        'DAT006A_17': 'Error Rows',
        'DAT006A_18': 'Bulk Load Detail',
        'DAT006A_2': 'Row',
        'DAT006A_3': 'Code',
        'DAT006A_4': 'Start Bulk Load',
        'DAT006A_5': 'Preview File',
        'DAT006A_6': 'Validate Only',
        'DAT006A_7': 'Field',
        'DAT006A_8': 'No rows.',
        'DAT006A_9': 'Load Result',
        'DAT006A_19': 'No file',
        'DAT006A_20': 'File ready',
        'DAT006A_21': 'Bulk loaded',
        'DAT006A_22': 'All rows',
        'DAT006A_23': 'Errors only',
        'DAT006A_24': 'Raw value',
        'DAT006A_25': 'Cleaned value',
        'DAT006A_26': 'Status',
        'DAT006A_27': 'Message',
        'DAT006A_28': 'Load hash',
        'DAT006A_29': 'OK',
        'DAT006A_30': 'Error'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface BulkRowDTO {
    dong: number
    ma: string
    truong: string
    giaTriGoc: string
    giaTriSau: string
    trangThai: 'OK' | 'ERROR'
    thongBao: string
}
export interface BulkResultDTO {
    totalRows: number
    successRows: number
    errorRows: number
    loadHash: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'BULK_LOADING' | 'BULK_RESULT' | 'VALIDATING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const bulkType = ref('bctc')
export const periodId = ref('2026-Q2')
export const showErrorsOnly = ref(false)

export const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
export const rows = ref<BulkRowDTO[]>([])
export const loadStatus = ref('Chưa có file')
export const bulkResult = ref<BulkResultDTO | null>(null)
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const totalRows = computed(() => rows.value.length)
export const loadedRows = computed(() => rows.value.filter(r => r.trangThai === 'OK').length)
export const errorRows = computed(() => rows.value.filter(r => r.trangThai === 'ERROR').length)
export const filteredRows = computed(() => {
    if (showErrorsOnly.value) return rows.value.filter(r => r.trangThai === 'ERROR')
    return rows.value
})
export const certClass = computed(() => loadStatus.value === 'Đã nạp bulk' ? 'cert--certified' : 'cert--draft')

export async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        rows.value = [
            {dong: 1, ma: 'DT001', truong: 'gia_tri', giaTriGoc: '180.000.000.000', giaTriSau: '180000000000', trangThai: 'OK', thongBao: '—'},
            {dong: 2, ma: 'LNST001', truong: 'gia_tri', giaTriGoc: '25.000.000.000', giaTriSau: '25000000000', trangThai: 'OK', thongBao: '—'},
            {dong: 3, ma: 'TS001', truong: 'gia_tri', giaTriGoc: 'abc', giaTriSau: '', trangThai: 'ERROR', thongBao: 'Không phải số'},
            {dong: 4, ma: 'NQ001', truong: 'gia_tri', giaTriGoc: '150.000.000.000', giaTriSau: '150000000000', trangThai: 'OK', thongBao: '—'},
        ]
        loadStatus.value = 'Có file sẵn sàng'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được dữ liệu bulk', true)
    }
}

export function onFileSelect() {
    showToast('Đã chọn file')
}

export async function startBulkLoad() {
    state.value = 'BULK_LOADING'
    try {
        await new Promise(r => setTimeout(r, 800))
        bulkResult.value = {
            totalRows: rows.value.length,
            successRows: loadedRows.value,
            errorRows: errorRows.value,
            loadHash: 'BULK-' + Date.now(),
        }
        loadStatus.value = 'Đã nạp bulk'
        state.value = 'BULK_RESULT'
        showToast(`Nạp bulk: ${loadedRows.value}/${rows.value.length} thành công`)
    } catch {
        state.value = 'ERROR'
        showToast('Nạp bulk thất bại', true)
    }
}

export function previewFile() {
    showToast('Xem trước file import')
}

export function validateOnly() {
    state.value = 'VALIDATING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã validate file')
    }, 400)
}