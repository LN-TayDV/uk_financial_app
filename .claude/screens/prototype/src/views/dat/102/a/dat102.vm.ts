import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-102 — Mapping
 * Main entry. Ánh xạ trường dữ liệu nguồn → đích.
 *
 * Traceability:
 * - DTOs: SourceDTO, MappingDTO
 * - States: INITIAL, LOADING, LOADED, VALIDATING, EDITING, ERROR
 * - I18N: DAT102_1..15 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT102A_1': 'Ánh xạ trường dữ liệu',
        'DAT102A_10': 'Công nợ (AR/AP)',
        'DAT102A_11': 'Driver',
        'DAT102A_12': 'Tổng ánh xạ',
        'DAT102A_13': 'Đã ánh xạ',
        'DAT102A_14': 'Chưa ánh xạ',
        'DAT102A_15': 'Danh sách ánh xạ',
        'DAT102A_16': 'Chế độ kế toán',
        'DAT102A_17': 'Mã nội bộ',
        'DAT102A_18': 'Cột file',
        'DAT102A_19': 'Mã dòng TT',
        'DAT102A_20': 'Nhãn',
        'DAT102A_21': 'Bắt buộc pack',
        'DAT102A_22': 'Tính WC từ CA−CL',
        'DAT102A_23': 'Trạng thái',
        'DAT102A_24': 'Nháp',
        'DAT102A_25': 'Hoạt động',
        'DAT102A_26': 'Ngừng dùng',
        'DAT102A_27': 'Quy tắc trường pack',
        'DAT102A_28': 'Lưu',
        'DAT102A_29': 'Hủy',
        'DAT102A_30': 'Nhập map',
        'DAT102A_31': 'Chưa lưu',
        'DAT102A_32': 'Trùng mã nội bộ hoặc cột file',
        'DAT102A_33': 'Dữ liệu không khớp quy tắc pack',
        'DAT102A_34': 'Mã nội bộ phải duy nhất trong cùng chế độ',
        'DAT102A_35': 'Trường bắt buộc',
        'DAT102A_36': 'Trường tùy chọn',
        'DAT102A_37': 'Chưa có mapping — import có thể lỗi cột',
        'DAT102A_38': 'trường chưa ánh xạ → cần ánh xạ trước khi nạp dữ liệu',
        'DAT102A_39': 'Đang tải...',
        'DAT102A_40': 'Đang lưu...',
        'DAT102A_41': 'Đang kiểm tra...',
        'DAT102A_42': 'Thử lại',
        'DAT102A_43': 'Loại dữ liệu',
        'DAT102A_2': 'Trường nguồn',
        'DAT102A_3': 'Thêm ánh xạ',
        'DAT102A_4': 'Validate ánh xạ',
        'DAT102A_5': 'Xuất ánh xạ',
        'DAT102A_6': 'Không có ánh xạ nào.',
        'DAT102A_7': 'Đã xảy ra lỗi',
        'DAT102A_8': 'BCTC',
        'DAT102A_9': 'Ngân hàng'
    },
    en: {
        'DAT102A_1': 'Field Mapping',
        'DAT102A_10': 'AR/AP',
        'DAT102A_11': 'Drivers',
        'DAT102A_12': 'Total Mappings',
        'DAT102A_13': 'Mapped',
        'DAT102A_14': 'Unmapped',
        'DAT102A_15': 'Mapping List',
        'DAT102A_16': 'Accounting Regime',
        'DAT102A_17': 'Internal Code',
        'DAT102A_18': 'File Column',
        'DAT102A_19': 'ThongTu Line Code',
        'DAT102A_20': 'Label',
        'DAT102A_21': 'Required by Pack',
        'DAT102A_22': 'Compute WC from CA−CL',
        'DAT102A_23': 'Status',
        'DAT102A_24': 'Draft',
        'DAT102A_25': 'Active',
        'DAT102A_26': 'Deprecated',
        'DAT102A_27': 'Pack Field Rules',
        'DAT102A_28': 'Save',
        'DAT102A_29': 'Cancel',
        'DAT102A_30': 'Import Map',
        'DAT102A_31': 'Unsaved',
        'DAT102A_32': 'Duplicate internal code or file column',
        'DAT102A_33': 'Data does not match pack rules',
        'DAT102A_34': 'Internal code must be unique within the same regime',
        'DAT102A_35': 'Required Fields',
        'DAT102A_36': 'Optional Fields',
        'DAT102A_37': 'No mapping — import may fail on columns',
        'DAT102A_38': 'unmapped fields → map them before loading data',
        'DAT102A_39': 'Loading...',
        'DAT102A_40': 'Saving...',
        'DAT102A_41': 'Checking...',
        'DAT102A_42': 'Retry',
        'DAT102A_43': 'Data Type',
        'DAT102A_2': 'Source Field',
        'DAT102A_3': 'Add Mapping',
        'DAT102A_4': 'Validate Mapping',
        'DAT102A_5': 'Export Mapping',
        'DAT102A_6': 'No mappings.',
        'DAT102A_7': 'Error occurred',
        'DAT102A_8': 'BCTC',
        'DAT102A_9': 'Bank'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface SourceDTO {
    id: string
    ten: string
}
export interface MappingDTO {
    id: string
    truongNguon: string
    truongDich: string
    loaiDuLieu: string
    batBuoc: boolean
    trangThai: 'MAPPED' | 'UNMAPPED'
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'VALIDATING' | 'EDITING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const sourceId = ref('src1')
export const entityType = ref<'bctc' | 'nh' | 'arap' | 'driver'>('bctc')

export const sources = ref<SourceDTO[]>([
    {id: 'src1', ten: 'ERP Việt Nam'},
    {id: 'src2', ten: 'Ngân hàng VCB'},
    {id: 'src3', ten: 'AR/AP Hub'},
])
export const mappings = ref<MappingDTO[]>([])
export const mappingStatus = ref('Chưa có ánh xạ')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const mappedCount = computed(() => mappings.value.filter(m => m.trangThai === 'MAPPED').length)
export const unmappedCount = computed(() => mappings.value.filter(m => m.trangThai === 'UNMAPPED').length)
export const filteredMappings = computed(() => mappings.value)
export const certClass = computed(() => mappings.value.length > 0 && unmappedCount.value === 0 ? 'cert--certified' : 'cert--draft')

export async function loadMappings() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        mappings.value = [
            {id: 'm1', truongNguon: 'doanh_thu', truongDich: 'DT', loaiDuLieu: 'number', batBuoc: true, trangThai: 'MAPPED'},
            {id: 'm2', truongNguon: 'loi_nhuan', truongDich: 'LNST', loaiDuLieu: 'number', batBuoc: true, trangThai: 'MAPPED'},
            {id: 'm3', truongNguon: 'tai_san', truongDich: 'TS', loaiDuLieu: 'number', batBuoc: true, trangThai: 'UNMAPPED'},
            {id: 'm4', truongNguon: 'no_phai_tra', truongDich: 'NQ', loaiDuLieu: 'number', batBuoc: false, trangThai: 'MAPPED'},
        ]
        mappingStatus.value = 'Có ánh xạ'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được ánh xạ', true)
    }
}

export function addMapping() {
    state.value = 'EDITING'
    showToast('Mở form thêm ánh xạ')
}

export function validateMapping() {
    state.value = 'VALIDATING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã validate ánh xạ')
    }, 400)
}

export function exportMapping() {
    showToast('Đã xuất ánh xạ')
}

export function editMapping(id: string) {
    state.value = 'EDITING'
    showToast(`Sửa ánh xạ ${id}...`)
}