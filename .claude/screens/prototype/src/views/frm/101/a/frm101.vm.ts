import {currentLang} from '@/composables/useLanguage'

/**
 * FRM101 — System Variables Management
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'FRM101A_1': 'FRM-101 — Quản lý Biến số Hệ thống',
        'FRM101A_2': 'Quản lý Biến số Hệ thống',
        'FRM101A_3': 'Mã biến',
        'FRM101A_4': 'Tên hiển thị',
        'FRM101A_5': 'Kiểu',
        'FRM101A_6': 'Nguồn',
        'FRM101A_7': 'Chỉ tiêu BCTC',
        'FRM101A_8': 'Mô tả',
        'FRM101A_9': 'Đang tải...',
        'FRM101A_10': 'Đã xảy ra lỗi',
        'FRM101A_11': 'Không có dữ liệu',
        'FRM101A_12': 'Lưu',
        'FRM101A_13': 'Hủy',
        'FRM101A_14': 'Xóa',
        'FRM101A_15': 'Sửa',
        'FRM101A_16': 'Thêm',
        'FRM101A_17': 'Xuất Excel',
        'FRM101A_18': 'Làm mới',
        'FRM101A_19': 'Tìm kiếm',
        'FRM101A_20': 'Lọc',
        'FRM101A_21': 'Xác nhận',
        'FRM101A_22': 'Thành công',
        'FRM101A_23': 'Bắt buộc',
        'FRM101A_24': 'Không hợp lệ',
        'FRM101A_25': 'Hành động',
    },
    en: {
        'FRM101A_1': 'FRM-101 — System Variables Management',
        'FRM101A_2': 'System Variables Management',
        'FRM101A_3': 'Variable Code',
        'FRM101A_4': 'Display Name',
        'FRM101A_5': 'Type',
        'FRM101A_6': 'Source',
        'FRM101A_7': 'BCTC Indicator',
        'FRM101A_8': 'Description',
        'FRM101A_9': 'Loading...',
        'FRM101A_10': 'Error occurred',
        'FRM101A_11': 'No data',
        'FRM101A_12': 'Save',
        'FRM101A_13': 'Cancel',
        'FRM101A_14': 'Delete',
        'FRM101A_15': 'Edit',
        'FRM101A_16': 'Add',
        'FRM101A_17': 'Export Excel',
        'FRM101A_18': 'Refresh',
        'FRM101A_19': 'Search',
        'FRM101A_20': 'Filter',
        'FRM101A_21': 'Confirm',
        'FRM101A_22': 'Success',
        'FRM101A_23': 'Required',
        'FRM101A_24': 'Invalid',
        'FRM101A_25': 'Actions',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface SystemVariable {
    id: string
    code: string
    displayName: string
    type: string
    source: string
    bctcIndicator: string
    description: string
}

export const variables = ref<SystemVariable[]>([
    {
        id: '1',
        code: 'NI',
        displayName: 'Lợi nhuận sau thuế',
        type: 'number',
        source: 'B02-KQKD',
        bctcIndicator: 'Mã 52',
        description: 'Net Income sau thuế TNDN'
    },
    {
        id: '2',
        code: 'Revenue',
        displayName: 'Doanh thu thuần',
        type: 'number',
        source: 'B02-KQKD',
        bctcIndicator: 'Mã 01',
        description: 'Revenue from sales'
    },
    {
        id: '3',
        code: 'COGS',
        displayName: 'Giá vốn hàng bán',
        type: 'number',
        source: 'B02-KQKD',
        bctcIndicator: 'Mã 02',
        description: 'Cost of Goods Sold'
    },
    {
        id: '4',
        code: 'Equity',
        displayName: 'Vốn chủ sở hữu',
        type: 'number',
        source: 'B01-CDKT',
        bctcIndicator: 'Mã 400',
        description: 'Total Equity'
    },
    {
        id: '5',
        code: 'TotalAssets',
        displayName: 'Tổng tài sản',
        type: 'number',
        source: 'B01-CDKT',
        bctcIndicator: 'Mã 270',
        description: 'Total Assets'
    },
    {
        id: '6',
        code: 'CurrentAssets',
        displayName: 'Tài sản ngắn hạn',
        type: 'number',
        source: 'B01-CDKT',
        bctcIndicator: 'Mã 100',
        description: 'Current Assets'
    }
])

export const loading = ref(false)

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function addVariable() {
    const code = prompt('Mã biến:', '')
    if (!code) return
    const name = prompt('Tên hiển thị:', '')
    if (!name) return
    variables.value.push({
        id: String(variables.value.length + 1),
        code,
        displayName: name,
        type: 'number',
        source: '',
        bctcIndicator: '',
        description: ''
    })
    alert('Đã thêm biến ' + code)
}

export function editVariable(v: SystemVariable) {
    const name = prompt('Sửa tên hiển thị:', v.displayName)
    if (!name) return
    v.displayName = name
    alert('Đã sửa biến ' + v.code)
}

export function deleteVariable(v: SystemVariable) {
    if (!confirm('Xóa biến ' + v.code + '?')) return
    const idx = variables.value.findIndex(x => x.id === v.id)
    if (idx !== -1) variables.value.splice(idx, 1)
    alert('Đã xóa biến ' + v.code)
}


