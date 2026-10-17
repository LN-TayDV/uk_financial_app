import {currentLang} from '@/composables/useLanguage'

/**
 * DAT102 — Indicator Mapping & Validation Rules
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'DAT102_1': 'DAT-102 — Mapping chỉ tiêu & quy tắc validate',
        'DAT102_2': 'Mapping chỉ tiêu & Quy tắc Validate',
        'DAT102_3': 'Bảng map BCTC',
        'DAT102_4': 'Mã nội bộ',
        'DAT102_5': 'Cột file',
        'DAT102_6': 'Mã dòng thông tư',
        'DAT102_7': 'Field theo pack',
        'DAT102_8': 'Tính WC từ CA−CL',
        'DAT102_9': 'Đang tải...',
        'DAT102_10': 'Đã xảy ra lỗi',
        'DAT102_11': 'Không có dữ liệu',
        'DAT102_12': 'Lưu',
        'DAT102_13': 'Hủy',
        'DAT102_14': 'Xóa',
        'DAT102_15': 'Sửa',
        'DAT102_16': 'Thêm',
        'DAT102_17': 'Xuất Excel',
        'DAT102_18': 'Làm mới',
        'DAT102_19': 'Tìm kiếm',
        'DAT102_20': 'Lọc',
        'DAT102_21': 'Xác nhận',
        'DAT102_22': 'Thành công',
        'DAT102_23': 'Bắt buộc',
        'DAT102_24': 'Không hợp lệ',
        'DAT102_25': 'Hành động',
    },
    en: {
        'DAT102_1': 'DAT-102 — Indicator Mapping & Validation Rules',
        'DAT102_2': 'Indicator Mapping & Validation Rules',
        'DAT102_3': 'BCTC Mapping Table',
        'DAT102_4': 'Internal Code',
        'DAT102_5': 'File Column',
        'DAT102_6': 'Circular Row Code',
        'DAT102_7': 'Field by Pack',
        'DAT102_8': 'Calc WC from CA−CL',
        'DAT102_9': 'Loading...',
        'DAT102_10': 'Error occurred',
        'DAT102_11': 'No data',
        'DAT102_12': 'Save',
        'DAT102_13': 'Cancel',
        'DAT102_14': 'Delete',
        'DAT102_15': 'Edit',
        'DAT102_16': 'Add',
        'DAT102_17': 'Export Excel',
        'DAT102_18': 'Refresh',
        'DAT102_19': 'Search',
        'DAT102_20': 'Filter',
        'DAT102_21': 'Confirm',
        'DAT102_22': 'Success',
        'DAT102_23': 'Required',
        'DAT102_24': 'Invalid',
        'DAT102_25': 'Actions',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface MappingRow {
    id: string
    internalCode: string
    fileColumn: string
    circularCode: string
    pack: string
    calcWC: boolean
}

export const mappings = ref<MappingRow[]>([
    {id: '1', internalCode: 'A.1', fileColumn: 'Tien_mat', circularCode: '110', pack: 'B01-CDKT', calcWC: false},
    {id: '2', internalCode: 'A.2', fileColumn: 'Dau_tu_ngan_han', circularCode: '120', pack: 'B01-CDKT', calcWC: false},
    {
        id: '3',
        internalCode: 'A.3',
        fileColumn: 'Phai_thu_ngan_han',
        circularCode: '130',
        pack: 'B01-CDKT',
        calcWC: false
    },
    {id: '4', internalCode: 'A.4', fileColumn: 'Ton_kho', circularCode: '140', pack: 'B01-CDKT', calcWC: false},
    {
        id: '5',
        internalCode: 'A',
        fileColumn: 'Tong_tai_san_ngan_han',
        circularCode: '100',
        pack: 'B01-CDKT',
        calcWC: false
    },
    {id: '6', internalCode: '1', fileColumn: 'Doanh_thu_thuan', circularCode: '01', pack: 'B02-KQKD', calcWC: false},
    {id: '7', internalCode: '2', fileColumn: 'Gia_von_hang_ban', circularCode: '02', pack: 'B02-KQKD', calcWC: false},
    {id: '8', internalCode: '3', fileColumn: 'Loi_nhuan_gop', circularCode: '10', pack: 'B02-KQKD', calcWC: false}
])

export const loading = ref(false)

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function addMapping() {
    console.log('[Mock] Add mapping')
}

export function editMapping(row: MappingRow) {
    console.log('[Mock] Edit mapping:', row.id)
}

export function deleteMapping(row: MappingRow) {
    console.log('[Mock] Delete mapping:', row.id)
}


