import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        'CAS002A_1': 'Kỳ dự báo',
        'CAS002A_10': 'Ngày chạm ngưỡng',
        'CAS002A_11': 'Thiếu hụt tối đa',
        'CAS002A_12': 'Kịch bản',
        'CAS002A_13': 'Ngưỡng an toàn',
        'CAS002A_14': 'Phiên bản',
        'CAS002A_15': 'Đẩy cảnh báo lên Trang chủ',
        'CAS002A_16': 'Đang phát trực tiếp',
        'CAS002A_17': 'Nháp',
        'CAS002A_18': 'Mở khóa',
        'CAS002A_19': 'So sánh 2 phiên bản',
        'CAS002A_2': 'Biểu đồ số dư và ngưỡng',
        'CAS002A_20': 'Cài đặt kịch bản',
        'CAS002A_21': 'Giải thích chi tiết',
        'CAS002A_22': 'Xem trên Trang chủ',
        'CAS002A_23': 'Chạy dự báo',
        'CAS002A_24': 'Chưa có kịch bản nào',
        'CAS002A_25': 'Thiếu dữ liệu AR/AP',
        'CAS002A_26': 'Dưới ngưỡng an toàn',
        'CAS002A_27': 'Đang tải dữ liệu...',
        'CAS002A_28': 'Thử lại',
        'CAS002A_29': 'Đóng',
        'CAS002A_3': 'Tóm tắt kịch bản',
        'CAS002A_30': 'Dự báo Dòng tiền',
        'CAS002A_31': 'Tuần',
        'CAS002A_32': 'Thu',
        'CAS002A_33': 'Chi',
        'CAS002A_34': 'Lưu phiên bản',
        'CAS002A_35': 'Net',
        'CAS002A_36': 'Số dư',
        'CAS002A_37': 'Tháng',
        'CAS002A_38': 'Tổng',
        'CAS002A_39': 'tuần',
        'CAS002A_4': 'Bảng dự báo 13 tuần',
        'CAS002A_40': 'Chạm ngưỡng',
        'CAS002A_41': 'thiếu',
        'CAS002A_42': 'so với ngưỡng an toàn',
        'CAS002A_43': 'Khóa phiên bản',
        'CAS002A_44': 'Xuất báo cáo',
        'CAS002A_45': 'Cảnh báo thanh khoản',
        'CAS002A_46': 'Dữ liệu APAR',
        'CAS002A_47': 'Trang chủ',
        'CAS002A_5': 'Bảng thực tế 12 tháng',
        'CAS002A_6': 'Số dư đầu kỳ',
        'CAS002A_7': 'Tổng thu dự kiến',
        'CAS002A_8': 'Tổng chi dự kiến',
        'CAS002A_9': 'Số dư cuối dự kiến'
    },
    en: {
        'CAS002A_1': 'Forecast Period',
        'CAS002A_10': 'Threshold Hit Date',
        'CAS002A_11': 'Max Deficit',
        'CAS002A_12': 'Scenario',
        'CAS002A_13': 'Safety Threshold',
        'CAS002A_14': 'Version',
        'CAS002A_15': 'Push Alert to Home',
        'CAS002A_16': 'Live',
        'CAS002A_17': 'Draft',
        'CAS002A_18': 'Unlock',
        'CAS002A_19': 'Compare 2 Versions',
        'CAS002A_2': 'Balance & Threshold Chart',
        'CAS002A_20': 'Scenario Settings',
        'CAS002A_21': 'Detailed Explanation',
        'CAS002A_22': 'View on Home',
        'CAS002A_23': 'Run Forecast',
        'CAS002A_24': 'No scenarios yet',
        'CAS002A_25': 'Missing AR/AP data',
        'CAS002A_26': 'Below safety threshold',
        'CAS002A_27': 'Loading data...',
        'CAS002A_28': 'Retry',
        'CAS002A_29': 'Close',
        'CAS002A_3': 'Scenario Summary',
        'CAS002A_30': 'Cash Flow Forecast',
        'CAS002A_31': 'Week',
        'CAS002A_32': 'Inflow',
        'CAS002A_33': 'Outflow',
        'CAS002A_34': 'Save Version',
        'CAS002A_35': 'Net',
        'CAS002A_36': 'Balance',
        'CAS002A_37': 'Month',
        'CAS002A_38': 'Total',
        'CAS002A_39': 'week',
        'CAS002A_4': '13-Week Forecast Table',
        'CAS002A_40': 'threshold hit',
        'CAS002A_41': 'deficit',
        'CAS002A_42': 'vs safety threshold',
        'CAS002A_43': 'Lock Version',
        'CAS002A_44': 'Export Report',
        'CAS002A_45': 'Liquidity Alert',
        'CAS002A_46': 'APAR Data',
        'CAS002A_47': 'Home',
        'CAS002A_5': '12-Month Actual Table',
        'CAS002A_6': 'Opening Balance',
        'CAS002A_7': 'Total Expected Inflow',
        'CAS002A_8': 'Total Expected Outflow',
        'CAS002A_9': 'Expected Ending Balance'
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
export const activeTab = ref('chart')

export const scenarios = ref([
    {id: 1, name: 'Kịch bản Cơ sở', version: 'v1.2', status: 'live', isDefault: true},
    {id: 2, name: 'Kịch bản Lạc quan', version: 'v1.0', status: 'draft', isDefault: false},
])

export const currentScenario = ref(scenarios.value[0])
export const selectedPeriod = ref('2024-Q1')

export const kpiData = ref({
    totalInflow: 4500000000,
    totalOutflow: 3800000000,
    netCashFlow: 700000000,
    endingBalance: 1200000000,
    thresholdDate: '2024-03-15',
    maxDeficit: -150000000,
    safetyThreshold: 500000000,
})

export const forecastData = ref([
    {week: 'Tuần 1', inflow: 350000000, outflow: 280000000, net: 70000000, balance: 1270000000},
    {week: 'Tuần 2', inflow: 380000000, outflow: 320000000, net: 60000000, balance: 1330000000},
    {week: 'Tuần 3', inflow: 420000000, outflow: 350000000, net: 70000000, balance: 1400000000},
    {week: 'Tuần 4', inflow: 350000000, outflow: 400000000, net: -50000000, balance: 1350000000},
    {week: 'Tuần 5', inflow: 380000000, outflow: 320000000, net: 60000000, balance: 1410000000},
    {week: 'Tuần 6', inflow: 400000000, outflow: 360000000, net: 40000000, balance: 1450000000},
    {week: 'Tuần 7', inflow: 420000000, outflow: 380000000, net: 40000000, balance: 1490000000},
    {week: 'Tuần 8', inflow: 380000000, outflow: 340000000, net: 40000000, balance: 1530000000},
    {week: 'Tuần 9', inflow: 400000000, outflow: 420000000, net: -20000000, balance: 1510000000},
    {week: 'Tuần 10', inflow: 450000000, outflow: 380000000, net: 70000000, balance: 1580000000},
    {week: 'Tuần 11', inflow: 420000000, outflow: 360000000, net: 60000000, balance: 1640000000},
    {week: 'Tuần 12', inflow: 380000000, outflow: 340000000, net: 40000000, balance: 1680000000},
    {week: 'Tuần 13', inflow: 400000000, outflow: 350000000, net: 50000000, balance: 1730000000},
])

export const actualData = ref([
    {month: 'T1/2024', inflow: 1400000000, outflow: 1200000000, net: 200000000},
    {month: 'T2/2024', inflow: 1500000000, outflow: 1350000000, net: 150000000},
    {month: 'T3/2024', inflow: 1600000000, outflow: 1400000000, net: 200000000},
    {month: 'T4/2024', inflow: 1450000000, outflow: 1550000000, net: -100000000},
    {month: 'T5/2024', inflow: 1550000000, outflow: 1400000000, net: 150000000},
    {month: 'T6/2024', inflow: 1700000000, outflow: 1500000000, net: 200000000},
    {month: 'T7/2024', inflow: 1600000000, outflow: 1450000000, net: 150000000},
    {month: 'T8/2024', inflow: 1650000000, outflow: 1500000000, net: 150000000},
    {month: 'T9/2024', inflow: 1700000000, outflow: 1600000000, net: 100000000},
    {month: 'T10/2024', inflow: 1800000000, outflow: 1550000000, net: 250000000},
    {month: 'T11/2024', inflow: 1750000000, outflow: 1600000000, net: 150000000},
    {month: 'T12/2024', inflow: 1900000000, outflow: 1650000000, net: 250000000},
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

export function fmtNum(n: number) {
    return new Intl.NumberFormat('vi-VN').format(n)
}

export function setActiveTab(tab: string) {
    activeTab.value = tab
}

export function selectScenario(scenario: typeof scenarios.value[0]) {
    currentScenario.value = scenario
}

export async function runForecast() {
    screenState.value = 'LOADING'
    showToastMsg(i18n.vi.CAS002_33, 'success')
    await new Promise(r => setTimeout(r, 1500))
    screenState.value = 'LOADED'
    showToastMsg('Dự báo đã chạy xong!', 'success')
}

export async function saveVersion() {
    showToastMsg('Đã lưu phiên bản mới!', 'success')
}

export async function lockVersion() {
    showToastMsg('Đã khóa phiên bản!', 'success')
}

export async function exportReport() {
    showToastMsg('Đang xuất báo cáo...', 'success')
    await new Promise(r => setTimeout(r, 800))
    showToastMsg('Đã xuất báo cáo thành công.', 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}


