import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'UID001_TITLE': 'UID-001 — Giải thích KPI',
        'UID001_LOADING': 'Đang tải...',
        'UID001_ERROR': 'Đã xảy ra lỗi',
        'UID001_NO_DATA': 'Không có dữ liệu',
        'UID001_SAVE': 'Lưu',
        'UID001_CANCEL': 'Hủy',
        'UID001_DELETE': 'Xóa',
        'UID001_EDIT': 'Sửa',
        'UID001_ADD': 'Thêm',
        'UID001_EXPORT': 'Xuất Excel',
        'UID001_REFRESH': 'Làm mới',
        'UID001_SEARCH': 'Tìm kiếm',
        'UID001_FILTER': 'Lọc',
        'UID001_CONFIRM': 'Xác nhận',
        'UID001_SUCCESS': 'Thành công',
        'UID001_REQUIRED': 'Bắt buộc',
        'UID001_INVALID': 'Không hợp lệ',
        'UID001_KPI_CODE': 'Mã chỉ tiêu',
        'UID001_KPI_NAME': 'Tên chỉ tiêu',
        'UID001_FORMULA_REF': 'Công thức',
        'UID001_VALUE': 'Giá trị',
        'UID001_UNIT': 'Đơn vị',
        'UID001_PERIOD': 'Kỳ',
        'UID001_CERTIFICATION': 'Chứng thực',
        'UID001_AS_OF': 'Ngày',
        'UID001_PARAM_HASH': 'Hash tham số',        'UID001A_DANH_S_CH_CH_TI_U_KP': 'Danh sách Chỉ tiêu KPI',

    },
    en: {
        'UID001_TITLE': 'UID-001 — KPI Explanation',
        'UID001_LOADING': 'Loading...',
        'UID001_ERROR': 'An error occurred',
        'UID001_NO_DATA': 'No data',
        'UID001_SAVE': 'Save',
        'UID001_CANCEL': 'Cancel',
        'UID001_DELETE': 'Delete',
        'UID001_EDIT': 'Edit',
        'UID001_ADD': 'Add',
        'UID001_EXPORT': 'Export Excel',
        'UID001_REFRESH': 'Refresh',
        'UID001_SEARCH': 'Search',
        'UID001_FILTER': 'Filter',
        'UID001_CONFIRM': 'Confirm',
        'UID001_SUCCESS': 'Success',
        'UID001_REQUIRED': 'Required',
        'UID001_INVALID': 'Invalid',
        'UID001_KPI_CODE': 'KPI Code',
        'UID001_KPI_NAME': 'KPI Name',
        'UID001_FORMULA_REF': 'Formula',
        'UID001_VALUE': 'Value',
        'UID001_UNIT': 'Unit',
        'UID001_PERIOD': 'Period',
        'UID001_CERTIFICATION': 'Certification',
        'UID001_AS_OF': 'As of',
        'UID001_PARAM_HASH': 'Param Hash',        'UID001A_DANH_S_CH_CH_TI_U_KP': 'KPI List',

    }
}
export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg;
    toastType.value = type;
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function fmtMoney(n: number) {
    if (Math.abs(n) >= 1e9) return `${(n / 1e9).toFixed(1)} Tỷ`
    if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(0)} M`
    return new Intl.NumberFormat('vi-VN').format(n)
}

export interface KpiRecord {
    id: string
    kpiCode: string
    kpiName: string
    formulaRef: string
    value: number
    unit: string
    periodId: string
    certificationId: string
    asOf: string
    paramHash: string
}

export const kpiList = ref<KpiRecord[]>([
    {
        id: '1',
        kpiCode: 'ROE',
        kpiName: 'Return on Equity',
        formulaRef: 'NI/Avg(SE)',
        value: 15.5,
        unit: '%',
        periodId: 'Q3/2024',
        certificationId: 'CERT-001',
        asOf: '30/09/2024',
        paramHash: 'abc123'
    },
    {
        id: '2',
        kpiCode: 'ROA',
        kpiName: 'Return on Assets',
        formulaRef: 'NI/Avg(TA)',
        value: 8.2,
        unit: '%',
        periodId: 'Q3/2024',
        certificationId: 'CERT-001',
        asOf: '30/09/2024',
        paramHash: 'def456'
    },
    {
        id: '3',
        kpiCode: 'EBITDA',
        kpiName: 'EBITDA Margin',
        formulaRef: '(EBIT+D&A)/Revenue',
        value: 22.1,
        unit: '%',
        periodId: 'Q3/2024',
        certificationId: 'CERT-002',
        asOf: '30/09/2024',
        paramHash: 'ghi789'
    },
])

export const selectedKpi = ref<KpiRecord | null>(null)

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function onSelectKpi(kpi: KpiRecord) {
    selectedKpi.value = kpi
}

export function onExport() {
    showToastMsg('Export đang được chuẩn bị...', 'success')
}


