import {currentLang} from '@/composables/useLanguage'

/**
 * FRM101 — System Variables Management
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'FRM101_1': 'FRM-101 — Quản lý Biến số Hệ thống',
        'FRM101_2': 'Quản lý Biến số Hệ thống',
        'FRM101_3': 'Mã biến',
        'FRM101_4': 'Tên hiển thị',
        'FRM101_5': 'Kiểu',
        'FRM101_6': 'Nguồn',
        'FRM101_7': 'Chỉ tiêu BCTC',
        'FRM101_8': 'Mô tả',
        'FRM101_9': 'Đang tải...',
        'FRM101_10': 'Đã xảy ra lỗi',
        'FRM101_11': 'Không có dữ liệu',
        'FRM101_12': 'Lưu',
        'FRM101_13': 'Hủy',
        'FRM101_14': 'Xóa',
        'FRM101_15': 'Sửa',
        'FRM101_16': 'Thêm',
        'FRM101_17': 'Xuất Excel',
        'FRM101_18': 'Làm mới',
        'FRM101_19': 'Tìm kiếm',
        'FRM101_20': 'Lọc',
        'FRM101_21': 'Xác nhận',
        'FRM101_22': 'Thành công',
        'FRM101_23': 'Bắt buộc',
        'FRM101_24': 'Không hợp lệ',
        'FRM101_25': 'Hành động',
    },
    en: {
        'FRM101_1': 'FRM-101 — System Variables Management',
        'FRM101_2': 'System Variables Management',
        'FRM101_3': 'Variable Code',
        'FRM101_4': 'Display Name',
        'FRM101_5': 'Type',
        'FRM101_6': 'Source',
        'FRM101_7': 'BCTC Indicator',
        'FRM101_8': 'Description',
        'FRM101_9': 'Loading...',
        'FRM101_10': 'Error occurred',
        'FRM101_11': 'No data',
        'FRM101_12': 'Save',
        'FRM101_13': 'Cancel',
        'FRM101_14': 'Delete',
        'FRM101_15': 'Edit',
        'FRM101_16': 'Add',
        'FRM101_17': 'Export Excel',
        'FRM101_18': 'Refresh',
        'FRM101_19': 'Search',
        'FRM101_20': 'Filter',
        'FRM101_21': 'Confirm',
        'FRM101_22': 'Success',
        'FRM101_23': 'Required',
        'FRM101_24': 'Invalid',
        'FRM101_25': 'Actions',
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


