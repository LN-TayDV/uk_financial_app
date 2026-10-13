import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        CAS002_1: 'Kỳ dự báo',
        CAS002_2: 'Kịch bản',
        CAS002_3: 'Chạy dự báo',
        CAS002_4: 'Lưu phiên bản',
        CAS002_5: 'Khóa phiên bản',
        CAS002_6: 'Xuất báo cáo',
        CAS002_7: 'Cảnh báo thanh khoản',
        CAS002_8: 'Dữ liệu APAR',
        CAS002_9: 'Trang chủ',
        CAS002_10: 'Biểu đồ số dư và ngưỡng',
        CAS002_11: 'Tóm tắt kịch bản',
        CAS002_12: 'Bảng dự báo 13 tuần',
        CAS002_13: 'Bảng thực tế 12 tháng',
        CAS002_14: 'Số dư đầu kỳ',
        CAS002_15: 'Tổng thu dự kiến',
        CAS002_16: 'Tổng chi dự kiến',
        CAS002_17: 'Số dư cuối dự kiến',
        CAS002_18: 'Ngày chạm ngưỡng',
        CAS002_19: 'Thiếu hụt tối đa',
        CAS002_20: 'Ngưỡng an toàn',
        CAS002_21: 'Phiên bản',
        CAS002_22: 'Đẩy cảnh báo lên Trang chủ',
        CAS002_23: 'Đang phát trực tiếp',
        CAS002_24: 'Nháp',
        CAS002_25: 'Mở khóa',
        CAS002_26: 'So sánh 2 phiên bản',
        CAS002_27: 'Cài đặt kịch bản',
        CAS002_28: 'Giải thích chi tiết',
        CAS002_29: 'Xem trên Trang chủ',
        CAS002_30: 'Chưa có kịch bản nào',
        CAS002_31: 'Thiếu dữ liệu AR/AP',
        CAS002_32: 'Dưới ngưỡng an toàn',
        CAS002_33: 'Đang tải dữ liệu...',
        CAS002_34: 'Thử lại',
        CAS002_35: 'Đóng',
        CAS002_36: 'Dự báo Dòng tiền',
        CAS002_37: 'Tuần',
        CAS002_38: 'Thu',
        CAS002_39: 'Chi',
        CAS002_40: 'Net',
        CAS002_41: 'Số dư',
        CAS002_42: 'Tháng',
        CAS002_43: 'Tổng',
        CAS002_44: 'tuần',
        CAS002_45: 'Chạm ngưỡng',
        CAS002_46: 'thiếu',
        CAS002_47: 'so với ngưỡng an toàn',
    },
    en: {
        CAS002_1: 'Forecast Period',
        CAS002_2: 'Scenario',
        CAS002_3: 'Run Forecast',
        CAS002_4: 'Save Version',
        CAS002_5: 'Lock Version',
        CAS002_6: 'Export Report',
        CAS002_7: 'Liquidity Alert',
        CAS002_8: 'APAR Data',
        CAS002_9: 'Home',
        CAS002_10: 'Balance & Threshold Chart',
        CAS002_11: 'Scenario Summary',
        CAS002_12: '13-Week Forecast Table',
        CAS002_13: '12-Month Actual Table',
        CAS002_14: 'Opening Balance',
        CAS002_15: 'Total Expected Inflow',
        CAS002_16: 'Total Expected Outflow',
        CAS002_17: 'Expected Ending Balance',
        CAS002_18: 'Threshold Hit Date',
        CAS002_19: 'Max Deficit',
        CAS002_20: 'Safety Threshold',
        CAS002_21: 'Version',
        CAS002_22: 'Push Alert to Home',
        CAS002_23: 'Live',
        CAS002_24: 'Draft',
        CAS002_25: 'Unlock',
        CAS002_26: 'Compare 2 Versions',
        CAS002_27: 'Scenario Settings',
        CAS002_28: 'Detailed Explanation',
        CAS002_29: 'View on Home',
        CAS002_30: 'No scenarios yet',
        CAS002_31: 'Missing AR/AP data',
        CAS002_32: 'Below safety threshold',
        CAS002_33: 'Loading data...',
        CAS002_34: 'Retry',
        CAS002_35: 'Close',
        CAS002_36: 'Cash Flow Forecast',
        CAS002_37: 'Week',
        CAS002_38: 'Inflow',
        CAS002_39: 'Outflow',
        CAS002_40: 'Net',
        CAS002_41: 'Balance',
        CAS002_42: 'Month',
        CAS002_43: 'Total',
        CAS002_44: 'week',
        CAS002_45: 'threshold hit',
        CAS002_46: 'deficit',
        CAS002_47: 'vs safety threshold',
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

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}


