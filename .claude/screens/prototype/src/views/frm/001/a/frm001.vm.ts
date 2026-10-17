import {currentLang} from '@/composables/useLanguage'

/**
 * FRM001 — Formula Library
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'FRM001_1': 'FRM-001 — Thư viện Công thức',
        'FRM001_2': 'Thư viện Công thức',
        'FRM001_3': 'Nhóm',
        'FRM001_4': 'Tìm kiếm',
        'FRM001_5': 'Mã',
        'FRM001_6': 'Tên',
        'FRM001_7': 'Nhóm',
        'FRM001_8': 'Trạng thái',
        'FRM001_9': 'Phiên bản',
        'FRM001_10': 'Biểu thức',
        'FRM001_11': 'Biến đầu vào',
        'FRM001_12': 'Ví dụ số',
        'FRM001_13': 'Đang tải...',
        'FRM001_14': 'Đã xảy ra lỗi',
        'FRM001_15': 'Không có dữ liệu',
        'FRM001_16': 'Lưu',
        'FRM001_17': 'Hủy',
        'FRM001_18': 'Xóa',
        'FRM001_19': 'Sửa',
        'FRM001_20': 'Thêm',
        'FRM001_21': 'Xuất Excel',
        'FRM001_22': 'Làm mới',
        'FRM001_23': 'Lọc',
        'FRM001_24': 'Xác nhận',
        'FRM001_25': 'Thành công',
        'FRM001_26': 'Bắt buộc',
        'FRM001_27': 'Không hợp lệ'
    },
    en: {
        'FRM001_1': 'FRM-001 — Formula Library',
        'FRM001_2': 'Formula Library',
        'FRM001_3': 'Group',
        'FRM001_4': 'Search',
        'FRM001_5': 'Code',
        'FRM001_6': 'Name',
        'FRM001_7': 'Group',
        'FRM001_8': 'Status',
        'FRM001_9': 'Version',
        'FRM001_10': 'Expression',
        'FRM001_11': 'Input Variables',
        'FRM001_12': 'Example Value',
        'FRM001_13': 'Loading...',
        'FRM001_14': 'Error occurred',
        'FRM001_15': 'No data',
        'FRM001_16': 'Save',
        'FRM001_17': 'Cancel',
        'FRM001_18': 'Delete',
        'FRM001_19': 'Edit',
        'FRM001_20': 'Add',
        'FRM001_21': 'Export Excel',
        'FRM001_22': 'Refresh',
        'FRM001_23': 'Filter',
        'FRM001_24': 'Confirm',
        'FRM001_25': 'Success',
        'FRM001_26': 'Required',
        'FRM001_27': 'Invalid'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface Formula {
    id: string
    code: string
    name: string
    group: string
    status: 'active' | 'draft' | 'deprecated'
    version: string
    expression: string
    inputs: string[]
    exampleValue: number
}

export const formulas = ref<Formula[]>([
    {
        id: '1',
        code: 'ROE',
        name: 'Return on Equity',
        group: 'Khả năng sinh lời',
        status: 'active',
        version: '1.2',
        expression: 'NI / Equity',
        inputs: ['NI', 'Equity'],
        exampleValue: 14.71
    },
    {
        id: '2',
        code: 'ROA',
        name: 'Return on Assets',
        group: 'Khả năng sinh lời',
        status: 'active',
        version: '1.1',
        expression: 'NI / TotalAssets',
        inputs: ['NI', 'TotalAssets'],
        exampleValue: 8.77
    },
    {
        id: '3',
        code: 'GROSS_MARGIN',
        name: 'Biên lợi nhuận gộp',
        group: 'Khả năng sinh lời',
        status: 'active',
        version: '1.0',
        expression: '(Revenue - COGS) / Revenue',
        inputs: ['Revenue', 'COGS'],
        exampleValue: 37.18
    },
    {
        id: '4',
        code: 'CURRENT_RATIO',
        name: 'Hệ số thanh toán ngắn hạn',
        group: 'Thanh khoản',
        status: 'active',
        version: '1.0',
        expression: 'CurrentAssets / CurrentLiabilities',
        inputs: ['CurrentAssets', 'CurrentLiabilities'],
        exampleValue: 1.85
    },
    {
        id: '5',
        code: 'QUICK_RATIO',
        name: 'Hệ số thanh toán nhanh',
        group: 'Thanh khoản',
        status: 'draft',
        version: '0.9',
        expression: '(CurrentAssets - Inventory) / CurrentLiabilities',
        inputs: ['CurrentAssets', 'Inventory', 'CurrentLiabilities'],
        exampleValue: 1.42
    },
    {
        id: '6',
        code: 'DSO',
        name: 'Days Sales Outstanding',
        group: 'Thanh khoản',
        status: 'active',
        version: '1.0',
        expression: 'AR / Revenue * 90',
        inputs: ['AR', 'Revenue'],
        exampleValue: 88.7
    },
    {
        id: '7',
        code: 'DEBT_RATIO',
        name: 'Hệ số nợ',
        group: 'Rủi ro & Vốn',
        status: 'active',
        version: '1.0',
        expression: 'TotalDebt / TotalAssets',
        inputs: ['TotalDebt', 'TotalAssets'],
        exampleValue: 0.45
    },
    {
        id: '8',
        code: 'EQUITY_MULTIPLIER',
        name: 'Đòn bẩy tài chính',
        group: 'Rủi ro & Vốn',
        status: 'active',
        version: '1.0',
        expression: 'TotalAssets / Equity',
        inputs: ['TotalAssets', 'Equity'],
        exampleValue: 1.82
    }
])

export const groups = ref(['Khả năng sinh lời', 'Thanh khoản', 'Rủi ro & Vốn', 'BCTC & Ross'])

export const loading = ref(false)
export const searchQuery = ref('')
export const selectedGroup = ref('')

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function addFormula() {
    const code = prompt('Nhập mã công thức:', '')
    if (!code) return
    const name = prompt('Tên công thức:', '')
    if (!name) return
    const expression = prompt('Biểu thức:', '')
    if (!expression) return
    const newId = String(formulas.value.length + 1)
    formulas.value.push({
        id: newId,
        code,
        name,
        group: selectedGroup.value || 'Khả năng sinh lời',
        status: 'draft',
        version: '1.0',
        expression,
        inputs: [],
        exampleValue: 0
    })
    alert('Đã thêm công thức ' + code)
}

export function editFormula(formula: Formula) {
    const name = prompt('Sửa tên công thức:', formula.name)
    if (!name) return
    const expression = prompt('Sửa biểu thức:', formula.expression)
    if (!expression) return
    formula.name = name
    formula.expression = expression
    formula.status = 'draft'
    alert('Đã sửa công thức ' + formula.code)
}

export function deleteFormula(formula: Formula) {
    if (!confirm('Xóa công thức ' + formula.code + '?')) return
    const idx = formulas.value.findIndex(f => f.id === formula.id)
    if (idx !== -1) formulas.value.splice(idx, 1)
    alert('Đã xóa công thức ' + formula.code)
}


