import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        CAS003_1: 'Kỳ neo / kỳ nộp',
        CAS003_2: 'Phương pháp',
        CAS003_3: 'Chế độ KT',
        CAS003_4: 'Dải 5 năm',
        CAS003_5: '2 cột kỳ neo',
        CAS003_6: 'Năm nay',
        CAS003_7: 'Năm trước',
        CAS003_8: 'Xuất PDF',
        CAS003_9: 'Tạo báo cáo',
        CAS003_10: 'Đối chiếu Dòng tiền-01',
        CAS003_11: 'Báo cáo LCTT',
        CAS003_12: 'Bảng dòng B03',
        CAS003_13: 'Nhóm I',
        CAS003_14: 'Nhóm II',
        CAS003_15: 'Nhóm III',
        CAS003_16: 'Tiền đầu kỳ',
        CAS003_17: 'Tiền cuối kỳ',
        CAS003_18: 'Phương pháp trực tiếp',
        CAS003_19: 'Phương pháp gián tiếp',
        CAS003_20: 'Line tiền cuối kỳ 5 năm',
        CAS003_21: 'Waterfall kỳ neo',
        CAS003_22: 'Chưa có B03',
        CAS003_23: 'Thiếu năm',
        CAS003_24: 'Lệch Dòng tiền-01',
        CAS003_25: 'Chỉ tiêu',
        CAS003_26: 'Đơn vị',
        CAS003_27: 'Đang tải',
        CAS003_28: 'Thử lại',
        CAS003_29: 'Đóng',
        CAS003_40: 'Lưu chuyển tiền từ hoạt động kinh doanh',
        CAS003_41: 'Lưu chuyển tiền thuần từ hoạt động kinh doanh',
        CAS003_42: 'Lưu chuyển tiền từ hoạt động đầu tư',
        CAS003_43: 'Lưu chuyển tiền thuần từ hoạt động đầu tư',
        CAS003_44: 'Lưu chuyển tiền từ hoạt động tài chính',
        CAS003_45: 'Lưu chuyển tiền thuần từ hoạt động tài chính',
    },
    en: {
        CAS003_1: 'Anchor Period / Submit Period',
        CAS003_2: 'Method',
        CAS003_3: 'Accounting Mode',
        CAS003_4: '5-Year Range',
        CAS003_5: '2 Anchor Columns',
        CAS003_6: 'This Year',
        CAS003_7: 'Last Year',
        CAS003_8: 'Export PDF',
        CAS003_9: 'Generate Report',
        CAS003_10: 'Cash Flow Reconciliation-01',
        CAS003_11: 'Cash Flow Statement',
        CAS003_12: 'B03 Flow Table',
        CAS003_13: 'Group I',
        CAS003_14: 'Group II',
        CAS003_15: 'Group III',
        CAS003_16: 'Opening Cash',
        CAS003_17: 'Closing Cash',
        CAS003_18: 'Direct Method',
        CAS003_19: 'Indirect Method',
        CAS003_20: '5-Year Closing Cash Line',
        CAS003_21: 'Anchor Period Waterfall',
        CAS003_22: 'No B03 yet',
        CAS003_23: 'Missing Year',
        CAS003_24: 'Cash Flow-01 Deviation',
        CAS003_25: 'Indicator',
        CAS003_26: 'Unit',
        CAS003_27: 'Loading',
        CAS003_28: 'Retry',
        CAS003_29: 'Close',
        CAS003_40: 'Cash flow from operating activities',
        CAS003_41: 'Net cash flow from operating activities',
        CAS003_42: 'Cash flow from investing activities',
        CAS003_43: 'Net cash flow from investing activities',
        CAS003_44: 'Cash flow from financing activities',
        CAS003_45: 'Net cash flow from financing activities',
    }
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref('INITIAL')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const activeTab = ref('direct')
export const activeReportTab = ref('reconciliation')

export const selectedPeriod = ref('2024-Q4')
export const selectedMethod = ref('direct')
export const show5Year = ref(false)
export const dualAnchor = ref(true)

export const periodOptions = ['2024-Q4', '2024-Q3', '2024-Q2', '2024-Q1', '2023-Q4']

export const cashFlowData = ref({
    groupI: {
        items: [
            {code: '01', name: 'Tiền thu từ bán hàng, cung cấp dịch vụ', current: 8500000000, previous: 7800000000},
            {code: '02', name: 'Tiền thu khác', current: 450000000, previous: 380000000},
            {code: '03', name: 'Tiền chi trả cho người cung cấp', current: -5200000000, previous: -4800000000},
            {code: '04', name: 'Tiền chi trả cho người lao động', current: -1800000000, previous: -1650000000},
            {code: '05', name: 'Tiền chi trả lãi vay', current: -320000000, previous: -280000000},
            {code: '06', name: 'Tiền chi thuế TNDN', current: -450000000, previous: -400000000},
            {code: '07', name: 'Tiền chi khác', current: -380000000, previous: -350000000},
        ],
        totalCurrent: 800000000,
        totalPrevious: 680000000
    },
    groupII: {
        items: [
            {code: '21', name: 'Tiền thu từ phát hành cổ phiếu', current: 0, previous: 0},
            {code: '22', name: 'Tiền thu từ vay', current: 1500000000, previous: 1200000000},
            {code: '23', name: 'Tiền chi trả nợ gốc', current: -800000000, previous: -700000000},
        ],
        totalCurrent: 700000000,
        totalPrevious: 500000000
    },
    groupIII: {
        items: [
            {code: '31', name: 'Tiền chi mua TSCĐ', current: -450000000, previous: -400000000},
            {code: '32', name: 'Tiền thu từ bán TSCĐ', current: 50000000, previous: 30000000},
        ],
        totalCurrent: -400000000,
        totalPrevious: -370000000
    }
})

export const fiveYearData = ref([
    {year: '2020', opening: 850000000, closing: 950000000, net: 100000000},
    {year: '2021', opening: 950000000, closing: 1150000000, net: 200000000},
    {year: '2022', opening: 1150000000, closing: 1280000000, net: 130000000},
    {year: '2023', opening: 1280000000, closing: 1420000000, net: 140000000},
    {year: '2024', opening: 1420000000, closing: 1720000000, net: 300000000},
])

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function fmtMoney(n: number) {
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
}

export function setActiveTab(tab: string) {
    activeTab.value = tab
}

export function setReportTab(tab: string) {
    activeReportTab.value = tab
}

export async function generateReport() {
    screenState.value = 'LOADING'
    showToastMsg(i18n.vi.CAS003_27, 'success')
    await new Promise(r => setTimeout(r, 1500))
    screenState.value = 'LOADED'
    showToastMsg('Báo cáo đã được tạo!', 'success')
}

export async function exportPDF() {
    showToastMsg('Đang xuất PDF...', 'success')
    await new Promise(r => setTimeout(r, 1000))
    showToastMsg('Đã xuất PDF thành công!', 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}


