import {currentLang} from '@/composables/useLanguage'

/**
 * ANL001 - Phân tích danh mục (Portfolio Analytics)
 * ViewModel - Logic & State
 * Screen Type: S2 — Analytics Dashboard
 * Pattern: Dashboard + Tabs (Performance | Allocation | Risk | Rebalance)
 */
import {computed, ref} from 'vue'

// ============ Types ============
export type TabName = 'performance' | 'allocation' | 'risk' | 'rebalance'
export type Period = '1W' | '1M' | '3M' | '6M' | '1Y' | '3Y' | 'ALL'

export interface PortfolioData {
    id: string
    name: string
    alpha: number
    beta: number
    totalReturn: number
    ytd: number
}

export interface RiskData {
    volatility: number
    var95: number
    sharpe: number
    maxDrawdown: number
    sortino: number
    trackingError: number
    cvar: number
    infoRatio: number
}

export interface Holding {
    symbol: string
    name: string
    sector: string
    value: number
    percentage: number
    gainLoss: number
    gainLossPct: number
    trend: 'up' | 'down' | 'neutral'
}

export interface Allocation {
    sector: string
    current: number
    target: number
    drift: number
}

// ============ i18n ============
export const i18n = {
    vi: {
        ANL001_1: 'Phân tích danh mục',
        ANL001_2: 'Danh mục',
        ANL001_3: 'Benchmark',
        ANL001_4: 'Làm mới',
        ANL001_5: 'Xuất Excel',
        ANL001_6: 'Hiệu suất',
        ANL001_7: 'Phân bổ',
        ANL001_8: 'Rủi ro',
        ANL001_9: 'Cân bằng lại',
        ANL001_10: 'Tổng lợi nhuận',
        ANL001_11: '1 năm',
        ANL001_12: '3 năm',
        ANL001_13: 'Biểu đồ so sánh',
        ANL001_14: 'Ngành',
        ANL001_15: 'Mã CK',
        ANL001_16: '% Tỷ trọng',
        ANL001_17: 'Giá trị',
        ANL001_18: 'Lãi/Lỗ',
        ANL001_19: 'Xu hướng',
        ANL001_20: 'Alpha',
        ANL001_21: 'Beta',
        ANL001_22: 'YTD',
        ANL001_23: 'Biến động',
        ANL001_24: 'Sharpe',
        ANL001_25: 'Sortino',
        ANL001_26: 'Max DD',
        ANL001_27: 'VaR 95%',
        ANL001_28: 'CVaR 95%',
        ANL001_29: 'TE',
        ANL001_30: 'IR',
        ANL001_31: 'Drift tổng',
        ANL001_32: 'Vượt giới hạn',
        ANL001_33: 'Đang tải...',
        ANL001_34: 'Không có dữ liệu',
        ANL001_35: 'Đã xảy ra lỗi',
        ANL001_36: 'Thử lại',
        ANL001_37: 'Danh sách chứng khoán',
        ANL001_38: 'Ngành',
        ANL001_39: 'Chỉ số rủi ro',
        ANL001_40: 'Đề xuất cân bằng lại',
        ANL001_41: '1W',
        ANL001_42: '1M',
        ANL001_43: '3M',
        ANL001_44: '6M',
        ANL001_45: 'Tất cả',
        ANL001_46: 'So sánh',
        ANL001_47: 'Cân bằng lại →',
        ANL001_48: 'Lợi nhuận YTD',
        ANL001_49: 'Hiện tại',
        ANL001_50: 'Mục tiêu',
        ANL001_51: 'Lệch',
        ANL001_52: 'Phân phối lợi nhuận',
        ANL001_53: 'Đang phát triển',
        ANL001_54: 'Kỳ',
        ANL001_55: 'Tên',
    },
    en: {
        ANL001_1: 'Portfolio Analytics',
        ANL001_2: 'Portfolio',
        ANL001_3: 'Benchmark',
        ANL001_4: 'Refresh',
        ANL001_5: 'Export Excel',
        ANL001_6: 'Performance',
        ANL001_7: 'Allocation',
        ANL001_8: 'Risk',
        ANL001_9: 'Rebalance',
        ANL001_10: 'Total Return',
        ANL001_11: '1 Year',
        ANL001_12: '3 Years',
        ANL001_13: 'Comparison Chart',
        ANL001_14: 'Sector',
        ANL001_15: 'Symbol',
        ANL001_16: '% Weight',
        ANL001_17: 'Value',
        ANL001_18: 'Gain/Loss',
        ANL001_19: 'Trend',
        ANL001_20: 'Alpha',
        ANL001_21: 'Beta',
        ANL001_22: 'YTD',
        ANL001_23: 'Volatility',
        ANL001_24: 'Sharpe Ratio',
        ANL001_25: 'Sortino Ratio',
        ANL001_26: 'Max Drawdown',
        ANL001_27: 'VaR 95%',
        ANL001_28: 'CVaR 95%',
        ANL001_29: 'Tracking Error',
        ANL001_30: 'Info Ratio',
        ANL001_31: 'Total Drift',
        ANL001_32: 'Positions Exceeded',
        ANL001_33: 'Loading...',
        ANL001_34: 'No data available',
        ANL001_35: 'An error occurred',
        ANL001_36: 'Retry',
        ANL001_37: 'Holdings List',
        ANL001_38: 'Sector',
        ANL001_39: 'Risk Metrics',
        ANL001_40: 'Rebalance Recommendations',
        ANL001_41: '1W',
        ANL001_42: '1M',
        ANL001_43: '3M',
        ANL001_44: '6M',
        ANL001_45: 'All',
        ANL001_46: 'Compare',
        ANL001_47: 'Rebalance →',
        ANL001_48: 'YTD Return',
        ANL001_49: 'Current',
        ANL001_50: 'Target',
        ANL001_51: 'Drift',
        ANL001_52: 'Return Distribution',
        ANL001_53: 'In development',
        ANL001_54: 'Period',
        ANL001_55: 'Name',
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ Mock Data ============
const MOCK_PORTFOLIO: PortfolioData = {
    id: 'main',
    name: 'Danh mục chính',
    alpha: 2.35,
    beta: 1.24,
    totalReturn: 18.5,
    ytd: 8.2,
}

const MOCK_RISK: RiskData = {
    volatility: 18.2,
    var95: -2.1,
    sharpe: 1.45,
    maxDrawdown: -12.5,
    sortino: 1.82,
    trackingError: 4.2,
    cvar: -3.1,
    infoRatio: 0.56,
}

const MOCK_HOLDINGS: Holding[] = [
    {
        symbol: 'VNM',
        name: 'Vinamilk',
        sector: 'Tiêu dùng',
        value: 1520000000,
        percentage: 15.2,
        gainLoss: 230000000,
        gainLossPct: 3.7,
        trend: 'up'
    },
    {
        symbol: 'FPT',
        name: 'FPT Corp',
        sector: 'Công nghệ',
        value: 1050000000,
        percentage: 10.5,
        gainLoss: 105000000,
        gainLossPct: 9.1,
        trend: 'up'
    },
    {
        symbol: 'VHM',
        name: 'Vinhomes',
        sector: 'Bất động sản',
        value: 1200000000,
        percentage: 12.0,
        gainLoss: -60000000,
        gainLossPct: -7.9,
        trend: 'down'
    },
    {
        symbol: 'VPB',
        name: 'VPBank',
        sector: 'Tài chính',
        value: 980000000,
        percentage: 9.8,
        gainLoss: 49000000,
        gainLossPct: 5.3,
        trend: 'up'
    },
    {
        symbol: 'TCB',
        name: 'Techcombank',
        sector: 'Tài chính',
        value: 870000000,
        percentage: 8.7,
        gainLoss: -29000000,
        gainLossPct: -3.2,
        trend: 'down'
    },
]

const MOCK_ALLOCATION: Allocation[] = [
    {sector: 'Tài chính', current: 25.3, target: 20.0, drift: 5.3},
    {sector: 'Tiêu dùng', current: 20.0, target: 20.0, drift: 0.0},
    {sector: 'Bất động sản', current: 15.0, target: 20.0, drift: -5.0},
    {sector: 'Công nghệ', current: 12.5, target: 15.0, drift: -2.5},
    {sector: 'Năng lượng', current: 8.0, target: 10.0, drift: -2.0},
    {sector: 'Y tế', current: 7.2, target: 8.0, drift: -0.8},
    {sector: 'Khác', current: 12.0, target: 7.0, drift: 5.0},
]

export const PORTFOLIOS = [
    {value: 'main', label: 'Danh mục chính'},
    {value: 'lt', label: 'Danh mục dài hạn'},
    {value: 'st', label: 'Danh mục ngắn hạn'},
]

export {PORTFOLIOS as portfolios}

export const periods: Period[] = ['1W', '1M', '3M', '6M', '1Y', '3Y', 'ALL']

export const periodLabels: Record<Period, I18nKey> = {
    '1W': 'ANL001_41',
    '1M': 'ANL001_42',
    '3M': 'ANL001_43',
    '6M': 'ANL001_44',
    '1Y': 'ANL001_11',
    '3Y': 'ANL001_12',
    'ALL': 'ANL001_45',
}

// ============ State ============
export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const currentTab = ref<TabName>('performance')
export const currentPeriod = ref<Period>('1Y')
export const selectedPortfolio = ref('main')

export const portfolio = ref<PortfolioData | null>(null)
export const risk = ref<RiskData | null>(null)
export const holdings = ref<Holding[]>([])
export const allocations = ref<Allocation[]>([])

export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

// ============ Computed ============
export const alphaClass = computed(() => (portfolio.value?.alpha ?? 0) >= 0 ? 'positive' : 'negative')
export const betaClass = computed(() => 'neutral')
export const totalReturnClass = computed(() => (portfolio.value?.totalReturn ?? 0) >= 0 ? 'positive' : 'negative')
export const ytdClass = computed(() => (portfolio.value?.ytd ?? 0) >= 0 ? 'positive' : 'negative')

export const alphaValue = computed(() => {
    const v = portfolio.value?.alpha ?? 0
    return `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`
})

export const betaValue = computed(() => portfolio.value?.beta?.toFixed(2) ?? '-')

export const totalReturnValue = computed(() => {
    const v = portfolio.value?.totalReturn ?? 0
    return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`
})

export const ytdValue = computed(() => {
    const v = portfolio.value?.ytd ?? 0
    return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`
})

// ============ Helpers ============
export function fmtMoney(amount: number): string {
    if (Math.abs(amount) >= 1e9) {
        return `${(amount / 1e9).toFixed(2)} Tỷ`
    } else if (Math.abs(amount) >= 1e6) {
        return `${(amount / 1e6).toFixed(0)} M`
    }
    return amount.toLocaleString('vi-VN') + ' đ'
}

export function fmtPct(value: number): string {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`
}

// ============ Actions ============
export function switchTab(tab: TabName) {
    currentTab.value = tab
}

export function changePeriod(period: Period) {
    currentPeriod.value = period
    showToastMsg(`${t('ANL001_54')}: ${t(periodLabels[period])}`, 'success')
}

export function selectPortfolio(p: string) {
    selectedPortfolio.value = p
    loadData()
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function onRefresh() {
    loadData()
    showToastMsg(`${t('ANL001_4')} ✓`, 'success')
}

export function onExport() {
    showToastMsg(`${t('ANL001_5')} — ${t('ANL001_53')}`, 'success')
}

export function onRebalance() {
    switchTab('rebalance')
}

export function onRebalanceCTA() {
    showToastMsg(`${t('ANL001_40')} — ${t('ANL001_53')}`, 'success')
}

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        portfolio.value = MOCK_PORTFOLIO
        risk.value = MOCK_RISK
        holdings.value = MOCK_HOLDINGS
        allocations.value = MOCK_ALLOCATION
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(t('ANL001_35'), 'error')
    }
}


