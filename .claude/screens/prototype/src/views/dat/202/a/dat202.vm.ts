import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-202 — FKB Formulas
 * Child of DAT-001. FKB formula definitions.
 *
 * Traceability:
 * - DTOs: FormulaDTO
 * - States: INITIAL, LOADING, LOADED, ADDING, VALIDATING, ERROR
 * - I18N: DAT202_1..14 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT202A_1': 'Trạng thái làm mới dữ liệu',
        'DAT202A_10': 'Thời gian bắt đầu',
        'DAT202A_11': 'Thời gian kết thúc',
        'DAT202A_12': 'Đang tải...',
        'DAT202A_13': 'Làm mới thành công',
        'DAT202A_14': 'Làm mới thất bại',
        'DAT202A_15': 'Tác vụ làm mới không tồn tại.',
        'DAT202A_16': 'Thử lại',
        'DAT202A_17': 'Đã xảy ra lỗi',
        'DAT202A_18': 'Nguồn dữ liệu',
        'DAT202A_19': 'Tổng số dòng',
        'DAT202A_2': 'Quay lại',
        'DAT202A_20': 'Đã xử lý',
        'DAT202A_21': 'Dòng lỗi',
        'DAT202A_22': 'Tiến độ xử lý',
        'DAT202A_23': 'Nhật ký thực thi',
        'DAT202A_24': 'Thông tin tác vụ',
        'DAT202A_25': 'Đang chờ',
        'DAT202A_26': 'Đang chạy',
        'DAT202A_27': 'Hoàn thành',
        'DAT202A_28': 'Thất bại',
        'DAT202A_29': 'Đang làm mới...',
        'DAT202A_3': 'Làm mới lại',
        'DAT202A_30': 'Chưa có log.',
        'DAT202A_31': 'Thời lượng',
        'DAT202A_32': 'Đường dẫn log',
        'DAT202A_33': 'Không có',
        'DAT202A_34': 'Thông báo lỗi',
        'DAT202A_35': 'phút',
        'DAT202A_4': 'Xem log',
        'DAT202A_5': 'Tổng quan',
        'DAT202A_6': 'Tiến độ',
        'DAT202A_7': 'Logs',
        'DAT202A_8': 'Mã tác vụ',
        'DAT202A_9': 'Trạng thái',
    },
    en: {
        'DAT202A_1': 'Data Refresh Status',
        'DAT202A_10': 'Started At',
        'DAT202A_11': 'Finished At',
        'DAT202A_12': 'Loading...',
        'DAT202A_13': 'Refresh succeeded',
        'DAT202A_14': 'Refresh failed',
        'DAT202A_15': 'Refresh job does not exist.',
        'DAT202A_16': 'Retry',
        'DAT202A_17': 'Error occurred',
        'DAT202A_18': 'Data Source',
        'DAT202A_19': 'Total Rows',
        'DAT202A_2': 'Back',
        'DAT202A_20': 'Processed Rows',
        'DAT202A_21': 'Error Rows',
        'DAT202A_22': 'Progress',
        'DAT202A_23': 'Execution Log',
        'DAT202A_24': 'Job Information',
        'DAT202A_25': 'Pending',
        'DAT202A_26': 'Running',
        'DAT202A_27': 'Completed',
        'DAT202A_28': 'Failed',
        'DAT202A_29': 'Refreshing...',
        'DAT202A_3': 'Refresh Again',
        'DAT202A_30': 'No log yet.',
        'DAT202A_31': 'Duration',
        'DAT202A_32': 'Log Path',
        'DAT202A_33': 'N/A',
        'DAT202A_34': 'Error Message',
        'DAT202A_35': 'min',
        'DAT202A_4': 'View Log',
        'DAT202A_5': 'Overview',
        'DAT202A_6': 'Progress',
        'DAT202A_7': 'Logs',
        'DAT202A_8': 'Job Code',
        'DAT202A_9': 'Status',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface FormulaDTO {
    maCongThuc: string
    tenCongThuc: string
    loai: 'ratio' | 'growth' | 'aggregate' | 'custom'
    bieuThuc: string
    trangThai: 'VALID' | 'INVALID'
    capNhatLanCuoi: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ADDING' | 'VALIDATING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const formulaType = ref<'ratio' | 'growth' | 'aggregate' | 'custom'>('ratio')
export const formulaSearch = ref('')

export const formulas = ref<FormulaDTO[]>([])
export const formulaStatus = ref('Đã cấu hình công thức')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const validCount = computed(() => formulas.value.filter(f => f.trangThai === 'VALID').length)
export const invalidCount = computed(() => formulas.value.filter(f => f.trangThai === 'INVALID').length)
export const filteredFormulas = computed(() => {
    let result = formulas.value
    if (formulaSearch.value) result = result.filter(f => f.maCongThuc.includes(formulaSearch.value) || f.tenCongThuc.includes(formulaSearch.value) || f.bieuThuc.includes(formulaSearch.value))
    return result
})
export const certClass = computed(() => formulas.value.length > 0 && invalidCount.value === 0 ? 'cert--certified' : 'cert--draft')

export async function loadFormulas() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        formulas.value = [
            {maCongThuc: 'F001', tenCongThuc: 'ROE', loai: 'ratio', bieuThuc: 'LNST / Vốn chủ sở hữu', trangThai: 'VALID', capNhatLanCuoi: '30/05/2026'},
            {maCongThuc: 'F002', tenCongThuc: 'ROA', loai: 'ratio', bieuThuc: 'LNST / Tổng tài sản', trangThai: 'VALID', capNhatLanCuoi: '30/05/2026'},
            {maCongThuc: 'F003', tenCongThuc: 'CR', loai: 'ratio', bieuThuc: 'TSTT / NSTT', trangThai: 'INVALID', capNhatLanCuoi: '29/05/2026'},
        ]
        formulaStatus.value = 'Đã cấu hình công thức'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được công thức', true)
    }
}

export function addFormula() {
    state.value = 'ADDING'
    showToast('Mở form thêm công thức')
}

export function validateFormula() {
    state.value = 'VALIDATING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã validate công thức')
    }, 400)
}

export function exportFormula() {
    showToast('Đã xuất công thức FKB')
}