import {currentLang} from '@/composables/useLanguage'

/**
 * FRM002 — Formula Editor
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'FRM002_1': 'FRM-002 — Soạn thảo Công thức',
        'FRM002_2': 'Soạn thảo Công thức',
        'FRM002_3': 'Tên công thức *',
        'FRM002_4': 'Mã',
        'FRM002_5': 'Nhóm *',
        'FRM002_6': 'Trạng thái',
        'FRM002_7': 'Nháp',
        'FRM002_8': 'Hoạt động',
        'FRM002_9': 'Thư viện biến',
        'FRM002_10': 'Biểu thức',
        'FRM002_11': 'Kiểm tra cú pháp',
        'FRM002_12': 'Mô tả nghiệp vụ',
        'FRM002_13': 'Hủy',
        'FRM002_14': 'Lưu nháp',
        'FRM002_15': 'Khả năng sinh lời',
        'FRM002_16': 'Thanh khoản',
        'FRM002_17': 'Rủi ro & Vốn',
        'FRM002_18': 'BCTC & Ross',
        'FRM002_19': 'Lưu & Kích hoạt',
        'FRM002_20': 'Chạy thử',
        'FRM002_21': 'Đang tải...',
        'FRM002_22': 'Đã xảy ra lỗi',
        'FRM002_23': 'Không có dữ liệu',
        'FRM002_24': 'Lưu',
        'FRM002_25': 'Xóa',
        'FRM002_26': 'Sửa',
        'FRM002_27': 'Thêm',
        'FRM002_28': 'Xuất Excel',
        'FRM002_29': 'Làm mới',
        'FRM002_30': 'Tìm kiếm',
        'FRM002_31': 'Lọc',
        'FRM002_32': 'Xác nhận',
        'FRM002_33': 'Thành công',
        'FRM002_34': 'Bắt buộc',
        'FRM002_35': 'Không hợp lệ',
        'FRM002_36': 'Lưu & Kích hoạt thành công',
        'FRM002_37': 'Cú pháp hợp lệ',
        'FRM002_38': 'Cú pháp không hợp lệ'
    },
    en: {
        'FRM002_1': 'FRM-002 — Formula Editor',
        'FRM002_2': 'Formula Editor',
        'FRM002_3': 'Formula Name *',
        'FRM002_4': 'Code',
        'FRM002_5': 'Group *',
        'FRM002_6': 'Status',
        'FRM002_7': 'Draft',
        'FRM002_8': 'Active',
        'FRM002_9': 'Variable Library',
        'FRM002_10': 'Expression',
        'FRM002_11': 'Syntax Check',
        'FRM002_12': 'Business Description',
        'FRM002_13': 'Cancel',
        'FRM002_14': 'Save Draft',
        'FRM002_15': 'Profitability',
        'FRM002_16': 'Liquidity',
        'FRM002_17': 'Risk & Capital',
        'FRM002_18': 'Financials & Ross',
        'FRM002_19': 'Save & Activate',
        'FRM002_20': 'Test Run',
        'FRM002_21': 'Loading...',
        'FRM002_22': 'Error occurred',
        'FRM002_23': 'No data',
        'FRM002_24': 'Save',
        'FRM002_25': 'Delete',
        'FRM002_26': 'Edit',
        'FRM002_27': 'Add',
        'FRM002_28': 'Export Excel',
        'FRM002_29': 'Refresh',
        'FRM002_30': 'Search',
        'FRM002_31': 'Filter',
        'FRM002_32': 'Confirm',
        'FRM002_33': 'Success',
        'FRM002_34': 'Required',
        'FRM002_35': 'Invalid',
        'FRM002_36': 'Save & Activate successful',
        'FRM002_37': 'Valid syntax',
        'FRM002_38': 'Invalid syntax'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export const groups = ref([
    {id: 'profitability', name: 'Khả năng sinh lời'},
    {id: 'liquidity', name: 'Thanh khoản'},
    {id: 'risk', name: 'Rủi ro & Vốn'},
    {id: 'financials', name: 'BCTC & Ross'}
])

export const variables = ref([
    {code: 'NI', name: 'Net Income', type: 'number'},
    {code: 'Revenue', name: 'Doanh thu', type: 'number'},
    {code: 'COGS', name: 'Giá vốn hàng bán', type: 'number'},
    {code: 'Equity', name: 'Vốn chủ sở hữu', type: 'number'},
    {code: 'TotalAssets', name: 'Tổng tài sản', type: 'number'},
    {code: 'CurrentAssets', name: 'Tài sản ngắn hạn', type: 'number'},
    {code: 'CurrentLiabilities', name: 'Nợ ngắn hạn', type: 'number'}
])

export const loading = ref(false)
export const syntaxValid = ref<boolean | null>(null)

export const formData = ref({
    name: '',
    code: '',
    group: '',
    status: 'draft' as 'draft' | 'active',
    expression: '',
    description: ''
})

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function insertVariable(code: string) {
    formData.value.expression += `{${code}}`
}

export function checkSyntax() {
    // Simple syntax check - in real app would validate expression
    syntaxValid.value = formData.value.expression.length > 0 && !formData.value.expression.includes('{{')
    alert(syntaxValid.value ? t('FRM002_37') : t('FRM002_38'))
}

export function saveDraft() {
    if (!formData.value.name) {
        alert(t('FRM002_34'))
        return
    }
    alert('Đã lưu nháp: ' + formData.value.name)
}

export function saveAndActivate() {
    if (!formData.value.name) {
        alert(t('FRM002_34'))
        return
    }
    formData.value.status = 'active'
    alert(t('FRM002_36'))
}

export function testRun() {
    if (!formData.value.expression) {
        alert(t('FRM002_35'))
        return
    }
    alert('Chạy thử biểu thức: ' + formData.value.expression)
}


