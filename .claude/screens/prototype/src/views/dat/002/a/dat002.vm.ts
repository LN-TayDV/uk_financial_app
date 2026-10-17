import {currentLang} from '@/composables/useLanguage'

/**
 * DAT002 — Financial Statements Set
 * ViewModel — Logic & State
 * Data Source: .claude/screens/DAT/002/a/
 */
import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'DAT002_1': 'DAT-002 — Bộ BCTC',
        'DAT002_2': 'Bộ BCTC',
        'DAT002_3': 'Kỳ:',
        'DAT002_4': '2026-Q2',
        'DAT002_5': '2026-Q1',
        'DAT002_6': '2025-Q4',
        'DAT002_7': 'TT99',
        'DAT002_8': 'Import',
        'DAT002_9': 'Publish nháp',
        'DAT002_10': 'Bộ chỉ tiêu',
        'DAT002_11': 'B01 CDKT',
        'DAT002_12': 'B02 KQHĐ',
        'DAT002_13': 'B03 LCTT',
        'DAT002_14': 'Lịch sử',
        'DAT002_15': 'Bộ chỉ tiêu phẳng',
        'DAT002_16': 'So với kỳ trước',
        'DAT002_17': 'Mã',
        'DAT002_18': 'Nhãn VN',
        'DAT002_19': 'Giá trị',
        'DAT002_20': 'Đơn vị',
        'DAT002_21': 'Pack',
        'DAT002_22': 'Doanh thu thuần',
        'DAT002_23': 'đ',
        'DAT002_24': 'Dupont',
        'DAT002_25': 'DSO',
        'DAT002_26': 'Lợi nhuận sau thuế',
        'DAT002_27': 'Tổng tài sản',
        'DAT002_28': 'Z-Score',
        'DAT002_29': 'Vốn chủ sở hữu',
        'DAT002_30': 'Đang tải...',
        'DAT002_31': 'Đã xảy ra lỗi',
        'DAT002_32': 'Không có dữ liệu',
        'DAT002_33': 'Lưu',
        'DAT002_34': 'Hủy',
        'DAT002_35': 'Xóa',
        'DAT002_36': 'Sửa',
        'DAT002_37': 'Thêm',
        'DAT002_38': 'Xuất Excel',
        'DAT002_39': 'Làm mới',
        'DAT002_40': 'Tìm kiếm',
        'DAT002_41': 'Lọc',
        'DAT002_42': 'Xác nhận',
        'DAT002_43': 'Thành công',
        'DAT002_44': 'Bắt buộc',
        'DAT002_45': 'Không hợp lệ',
        'DAT002_46': 'Import đang xử lý...',
        'DAT002_47': 'Publish nháp thành công',
        'DAT002_IMPORT_MSG': 'Import đang xử lý...',
        'DAT002_PUBLISH_MSG': 'Publish nháp thành công'
    },
    en: {
        'DAT002_1': 'DAT-002 — Financial Statements',
        'DAT002_2': 'Financial Statements',
        'DAT002_3': 'Period:',
        'DAT002_4': '2026-Q2',
        'DAT002_5': '2026-Q1',
        'DAT002_6': '2025-Q4',
        'DAT002_7': 'TT99',
        'DAT002_8': 'Import',
        'DAT002_9': 'Publish Draft',
        'DAT002_10': 'Indicators',
        'DAT002_11': 'B01 Balance Sheet',
        'DAT002_12': 'B02 Income Statement',
        'DAT002_13': 'B03 Cash Flow',
        'DAT002_14': 'History',
        'DAT002_15': 'Flat Indicators',
        'DAT002_16': 'vs Previous Period',
        'DAT002_17': 'Code',
        'DAT002_18': 'Label VN',
        'DAT002_19': 'Value',
        'DAT002_20': 'Unit',
        'DAT002_21': 'Pack',
        'DAT002_22': 'Net Revenue',
        'DAT002_23': 'đ',
        'DAT002_24': 'Dupont',
        'DAT002_25': 'DSO',
        'DAT002_26': 'Net Profit',
        'DAT002_27': 'Total Assets',
        'DAT002_28': 'Z-Score',
        'DAT002_29': 'Equity',
        'DAT002_30': 'Loading...',
        'DAT002_31': 'Error occurred',
        'DAT002_32': 'No data',
        'DAT002_33': 'Save',
        'DAT002_34': 'Cancel',
        'DAT002_35': 'Delete',
        'DAT002_36': 'Edit',
        'DAT002_37': 'Add',
        'DAT002_38': 'Export Excel',
        'DAT002_39': 'Refresh',
        'DAT002_40': 'Search',
        'DAT002_41': 'Filter',
        'DAT002_42': 'Confirm',
        'DAT002_43': 'Success',
        'DAT002_44': 'Required',
        'DAT002_45': 'Invalid',
        'DAT002_46': 'Import in progress...',
        'DAT002_47': 'Draft published successfully',
        'DAT002_IMPORT_MSG': 'Import in progress...',
        'DAT002_PUBLISH_MSG': 'Draft published successfully'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export type StatementTab = 'b01' | 'b02' | 'b03' | 'flat' | 'history'

export interface StatementRow {
    code: string
    label: string
    value: number | null
    unit: string
    pack: string
    periodComparison: number | null
}

export interface PeriodOption {
    id: string
    label: string
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
export const periods = ref<PeriodOption[]>([
    {id: '2026-Q2', label: '2026-Q2'},
    {id: '2026-Q1', label: '2026-Q1'},
    {id: '2025-Q4', label: '2025-Q4'},
    {id: 'TT99', label: 'TT99'}
])

export const selectedPeriod = ref(periods.value[0])

// B01 - Balance Sheet data
export const b01Data = ref<StatementRow[]>([
    {code: 'A', label: 'TÀI SẢN NGẮN HẠN', value: 185000000000, unit: 'đ', pack: 'CDKT', periodComparison: null},
    {
        code: 'A.1',
        label: 'Tiền và tương đương tiền',
        value: 45200000000,
        unit: 'đ',
        pack: 'CDKT',
        periodComparison: 12.5
    },
    {
        code: 'A.2',
        label: 'Các khoản đầu tư ngắn hạn',
        value: 12000000000,
        unit: 'đ',
        pack: 'CDKT',
        periodComparison: -5.2
    },
    {
        code: 'A.3',
        label: 'Các khoản phải thu ngắn hạn',
        value: 38000000000,
        unit: 'đ',
        pack: 'CDKT',
        periodComparison: 8.3
    },
    {code: 'A.4', label: 'Hàng tồn kho', value: 75200000000, unit: 'đ', pack: 'CDKT', periodComparison: 15.7},
    {code: 'A.5', label: 'Tài sản ngắn hạn khác', value: 14600000000, unit: 'đ', pack: 'CDKT', periodComparison: 3.1},
    {code: 'B', label: 'TÀI SẢN DÀI HẠN', value: 127000000000, unit: 'đ', pack: 'CDKT', periodComparison: null},
    {code: 'B.1', label: 'Tài sản cố định', value: 89000000000, unit: 'đ', pack: 'CDKT', periodComparison: 2.4},
    {code: 'B.2', label: 'Bất động sản đầu tư', value: 22000000000, unit: 'đ', pack: 'CDKT', periodComparison: 0},
    {
        code: 'B.3',
        label: 'Các khoản phải thu dài hạn',
        value: 5000000000,
        unit: 'đ',
        pack: 'CDKT',
        periodComparison: -10
    },
    {code: 'B.4', label: 'Tài sản dài hạn khác', value: 11000000000, unit: 'đ', pack: 'CDKT', periodComparison: 5.5},
    {code: '', label: 'TỔNG CỘNG TÀI SẢN', value: 312000000000, unit: 'đ', pack: 'CDKT', periodComparison: 9.8}
])

// B02 - Income Statement data
export const b02Data = ref<StatementRow[]>([
    {code: '1', label: 'Doanh thu thuần', value: 156000000000, unit: 'đ', pack: 'KQHD', periodComparison: 18.5},
    {code: '2', label: 'Giá vốn hàng bán', value: 98000000000, unit: 'đ', pack: 'KQHD', periodComparison: 15.2},
    {code: '3', label: 'Lợi nhuận gộp', value: 58000000000, unit: 'đ', pack: 'KQHD', periodComparison: 24.1},
    {code: '4', label: 'Chi phí bán hàng', value: 12500000000, unit: 'đ', pack: 'KQHD', periodComparison: 12.8},
    {code: '5', label: 'Chi phí quản lý DN', value: 8700000000, unit: 'đ', pack: 'KQHD', periodComparison: 8.4},
    {code: '6', label: 'Lợi nhuận thuần', value: 36800000000, unit: 'đ', pack: 'KQHD', periodComparison: 32.5},
    {code: '7', label: 'Thu nhập tài chính', value: 4200000000, unit: 'đ', pack: 'KQHD', periodComparison: -15.2},
    {code: '8', label: 'Chi phí tài chính', value: 6800000000, unit: 'đ', pack: 'KQHD', periodComparison: 5.3},
    {code: '9', label: 'Lợi nhuận trước thuế', value: 34200000000, unit: 'đ', pack: 'KQHD', periodComparison: 28.7},
    {code: '10', label: 'Thuế TNDN', value: 6840000000, unit: 'đ', pack: 'KQHD', periodComparison: 28.7},
    {code: '11', label: 'Lợi nhuận sau thuế', value: 27360000000, unit: 'đ', pack: 'KQHD', periodComparison: 28.7}
])

// B03 - Cash Flow Statement
export const b03Data = ref<StatementRow[]>([
    {code: 'I', label: 'LƯU CHUYỂN TIỀN TỪ HĐKD', value: 28500000000, unit: 'đ', pack: 'LCTT', periodComparison: 45.2},
    {
        code: 'II',
        label: 'LƯU CHUYỂN TIỀN TỪ ĐTƯ',
        value: -15000000000,
        unit: 'đ',
        pack: 'LCTT',
        periodComparison: -12.5
    },
    {code: 'III', label: 'LƯU CHUYỂN TIỀN TỪ TC', value: -8500000000, unit: 'đ', pack: 'LCTT', periodComparison: 8.3},
    {code: '', label: 'Lưu chuyển tiền thuần', value: 5000000000, unit: 'đ', pack: 'LCTT', periodComparison: 72.1},
    {code: '', label: 'Tiền đầu kỳ', value: 40200000000, unit: 'đ', pack: 'LCTT', periodComparison: 5.2},
    {code: '', label: 'Tiền cuối kỳ', value: 45200000000, unit: 'đ', pack: 'LCTT', periodComparison: 12.5}
])

// Flat indicators
export const flatData = ref<StatementRow[]>([
    {code: 'REV', label: 'Doanh thu thuần', value: 156000000000, unit: 'đ', pack: 'Dupont', periodComparison: 18.5},
    {code: 'NI', label: 'Lợi nhuận sau thuế', value: 27360000000, unit: 'đ', pack: 'Dupont', periodComparison: 28.7},
    {code: 'TA', label: 'Tổng tài sản', value: 312000000000, unit: 'đ', pack: 'Dupont', periodComparison: 9.8},
    {code: 'EQ', label: 'Vốn chủ sở hữu', value: 186000000000, unit: 'đ', pack: 'Dupont', periodComparison: 12.3},
    {code: 'ROE', label: 'ROE', value: 14.71, unit: '%', pack: 'Dupont', periodComparison: 2.1},
    {code: 'ROA', label: 'ROA', value: 8.77, unit: '%', pack: 'Dupont', periodComparison: 1.2},
    {code: 'GROSS_MARGIN', label: 'Biên lợi nhuận gộp', value: 37.18, unit: '%', pack: 'Dupont', periodComparison: 1.6},
    {code: 'NET_MARGIN', label: 'Biên lợi nhuận ròng', value: 17.54, unit: '%', pack: 'Dupont', periodComparison: 1.4},
    {code: 'DUPONT', label: 'Dupont ROE', value: 14.71, unit: '%', pack: 'Dupont', periodComparison: null},
    {code: 'DSO', label: 'DSO', value: 88.7, unit: 'ngày', pack: 'DSO', periodComparison: -3.2},
    {code: 'DIO', label: 'DIO', value: 135.2, unit: 'ngày', pack: 'DSO', periodComparison: 5.8},
    {code: 'DPO', label: 'DPO', value: 72.4, unit: 'ngày', pack: 'DSO', periodComparison: -2.1},
    {code: 'CCC', label: 'Chu kỳ tiền', value: 151.5, unit: 'ngày', pack: 'DSO', periodComparison: 0.5}
])

// History
export const historyData = ref([
    {date: '2026-09-19 10:30', action: 'Import B01 CDKT', user: 'admin', status: 'complete'},
    {date: '2026-09-19 10:15', action: 'Import B02 KQHĐ', user: 'admin', status: 'complete'},
    {date: '2026-09-18 16:45', action: 'Publish nháp Q1 2026', user: 'admin', status: 'complete'},
    {date: '2026-09-17 09:00', action: 'Chốt số Q4 2025', user: 'manager', status: 'complete'}
])

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const loading = ref(false)
export const error = ref(false)
export const activeTab = ref<StatementTab>('b01')
export const importing = ref(false)
export const publishing = ref(false)
export const searchQuery = ref('')
export const showFlatIndicators = ref(false)

export const tabDefs: { id: StatementTab; key: string }[] = [
    {id: 'b01', key: 'DAT002_11'},
    {id: 'b02', key: 'DAT002_12'},
    {id: 'b03', key: 'DAT002_13'},
    {id: 'flat', key: 'DAT002_15'},
    {id: 'history', key: 'DAT002_14'}
]

export function getCurrentData(): StatementRow[] {
    switch (activeTab.value) {
        case 'b01':
            return b01Data.value
        case 'b02':
            return b02Data.value
        case 'b03':
            return b03Data.value
        case 'flat':
            return flatData.value
        default:
            return []
    }
}

export async function loadData() {
    loading.value = true
    error.value = false
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function setTab(tab: StatementTab) {
    activeTab.value = tab
}

export function selectPeriod(period: PeriodOption) {
    selectedPeriod.value = period
    loadData()
}

export async function handleImport() {
    importing.value = true
    await new Promise(r => setTimeout(r, 1000))
    importing.value = false
    alert('Import đã hoàn tất')
}

export async function handlePublish() {
    publishing.value = true
    await new Promise(r => setTimeout(r, 800))
    publishing.value = false
    alert('Publish nháp thành công')
}

export function exportExcel() {
    const data = getCurrentData()
    const headers = ['Mã', 'Nhãn', 'Giá trị', 'Đơn vị', 'Pack']
    const rows = data.map(r => [r.code, r.label, String(r.value), r.unit, r.pack])
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bctc-${selectedPeriod.value.id}.csv`
    a.click()
    URL.revokeObjectURL(url)
    alert('Xuất Excel thành công')
}

export function refresh() {
    loadData()
}

export function search() {
    // Search is handled via searchQuery reactive ref; filtering done in template
    loadData()
}

// Formatters
export function fmtMoney(v: number | null): string {
    if (v === null) return '-'
    const abs = Math.abs(v)
    const sign = v < 0 ? '-' : ''
    if (abs >= 1e9) return sign + (abs / 1e9).toFixed(2).replace('.', ',') + ' tỷ'
    if (abs >= 1e6) return sign + (abs / 1e6).toFixed(1).replace('.', ',') + ' tr'
    return sign + abs.toLocaleString('vi-VN')
}

export function fmtPct(v: number | null): string {
    if (v === null) return '-'
    return (v >= 0 ? '+' : '') + v.toFixed(1) + '%'
}

export function getComparisonClass(v: number | null): string {
    if (v === null) return ''
    return v >= 0 ? 'positive' : 'negative'
}


