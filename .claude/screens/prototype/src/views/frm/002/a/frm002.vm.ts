import {currentLang} from '@/composables/useLanguage'

/**
 * FRM002 — Formula Editor
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'FRM002A_1': 'FRM-002 — Soạn thảo Công thức',
        'FRM002A_2': 'Soạn thảo Công thức',
        'FRM002A_3': 'Tên công thức *',
        'FRM002A_4': 'Mã',
        'FRM002A_5': 'Nhóm *',
        'FRM002A_6': 'Trạng thái',
        'FRM002A_7': 'Nháp',
        'FRM002A_8': 'Hoạt động',
        'FRM002A_9': 'Thư viện biến',
        'FRM002A_10': 'Biểu thức',
        'FRM002A_11': 'Kiểm tra cú pháp',
        'FRM002A_12': 'Mô tả nghiệp vụ',
        'FRM002A_13': 'Hủy',
        'FRM002A_14': 'Lưu nháp',
        'FRM002A_15': 'Khả năng sinh lời',
        'FRM002A_16': 'Thanh khoản',
        'FRM002A_17': 'Rủi ro & Vốn',
        'FRM002A_18': 'BCTC & Ross',
        'FRM002A_19': 'Lưu & Kích hoạt',
        'FRM002A_20': 'Chạy thử',
        'FRM002A_21': 'Đang tải...',
        'FRM002A_22': 'Đã xảy ra lỗi',
        'FRM002A_23': 'Không có dữ liệu',
        'FRM002A_24': 'Lưu',
        'FRM002A_25': 'Xóa',
        'FRM002A_26': 'Sửa',
        'FRM002A_27': 'Thêm',
        'FRM002A_28': 'Xuất Excel',
        'FRM002A_29': 'Làm mới',
        'FRM002A_30': 'Tìm kiếm',
        'FRM002A_31': 'Lọc',
        'FRM002A_32': 'Xác nhận',
        'FRM002A_33': 'Thành công',
        'FRM002A_34': 'Bắt buộc',
        'FRM002A_35': 'Không hợp lệ',
        'FRM002A_36': 'Lưu & Kích hoạt thành công',
        'FRM002A_37': 'Cú pháp hợp lệ',
        'FRM002A_38': 'Cú pháp không hợp lệ'
    },
    en: {
        'FRM002A_1': 'FRM-002 — Formula Editor',
        'FRM002A_2': 'Formula Editor',
        'FRM002A_3': 'Formula Name *',
        'FRM002A_4': 'Code',
        'FRM002A_5': 'Group *',
        'FRM002A_6': 'Status',
        'FRM002A_7': 'Draft',
        'FRM002A_8': 'Active',
        'FRM002A_9': 'Variable Library',
        'FRM002A_10': 'Expression',
        'FRM002A_11': 'Syntax Check',
        'FRM002A_12': 'Business Description',
        'FRM002A_13': 'Cancel',
        'FRM002A_14': 'Save Draft',
        'FRM002A_15': 'Profitability',
        'FRM002A_16': 'Liquidity',
        'FRM002A_17': 'Risk & Capital',
        'FRM002A_18': 'Financials & Ross',
        'FRM002A_19': 'Save & Activate',
        'FRM002A_20': 'Test Run',
        'FRM002A_21': 'Loading...',
        'FRM002A_22': 'Error occurred',
        'FRM002A_23': 'No data',
        'FRM002A_24': 'Save',
        'FRM002A_25': 'Delete',
        'FRM002A_26': 'Edit',
        'FRM002A_27': 'Add',
        'FRM002A_28': 'Export Excel',
        'FRM002A_29': 'Refresh',
        'FRM002A_30': 'Search',
        'FRM002A_31': 'Filter',
        'FRM002A_32': 'Confirm',
        'FRM002A_33': 'Success',
        'FRM002A_34': 'Required',
        'FRM002A_35': 'Invalid',
        'FRM002A_36': 'Save & Activate successful',
        'FRM002A_37': 'Valid syntax',
        'FRM002A_38': 'Invalid syntax'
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


