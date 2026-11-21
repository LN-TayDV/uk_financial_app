import {currentLang} from '@/composables/useLanguage'
import {useNavigation} from '@/composables/useNavigation'

/**
 * SEC002 — Chi tiết chứng khoán (Security Detail)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/SEC/002/a/sec-002.html
 *
 * Screen Type: S2 — Detail
 * Pattern: R-sec-D-01 (Security Detail), Density: D2, Anchor: priceHeader (primary)
 *
 * Domain trace:
 *   ALGO-SEC002: SecurityDetail -> priceHeader + tabs
 *   ALGO-SEC003: WatchlistToggle -> watchlistBtn
 * State machine: INITIAL / LOADING / LOADED / TOGGLING_WATCHLIST / NAVIGATING
 */
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'SEC002A_1': 'SEC-002 — Chi tiết chứng khoán',
        'SEC002A_10': 'Overview',
        'SEC002A_11': 'Chart',
        'SEC002A_12': 'Statistics',
        'SEC002A_13': 'Corporate Actions',
        'SEC002A_14': 'Key Statistics',
        'SEC002A_15': 'Close',
        'SEC002A_16': 'About Company',
        'SEC002A_17': 'Vinamilk (Vietnam Dairy Products JSC) là công ty sữa lớn nhất Việt Nam, được thành lập năm 1976. Công ty sản xuất và phân phối các sản phẩm sữa, nước giải khát và các sản phẩm từ sữa trên toàn quốc và xuất khẩu.',
        'SEC002A_18': 'Price Chart',
        'SEC002A_19': 'Price Chart - VNM',
        'SEC002A_2': 'Quay lại',
        'SEC002A_20': 'Valuation',
        'SEC002A_21': 'Profitability',
        'SEC002A_22': 'Dividends',
        'SEC002A_23': 'Financial Health',
        'SEC002A_24': 'Trading',
        'SEC002A_25': 'Corporate Actions',
        'SEC002A_26': 'Date',
        'SEC002A_27': 'Type',
        'SEC002A_28': 'Amount',
        'SEC002A_29': 'Cash Dividend',
        'SEC002A_3': 'Mua',
        'SEC002A_30': 'Đã thêm vào danh sách theo dõi',
        'SEC002A_31': 'Đã xóa khỏi danh sách theo dõi',
        'SEC002A_32': 'Thử lại',
        'SEC002A_33': 'Màn hình SEC-002 — Chi tiết chứng khoán',
        'SEC002A_34': 'Biểu đồ giá',
        'SEC002A_35': 'Hành động công ty',
        'SEC002A_36': 'Tổng quan',
        'SEC002A_37': 'Giá chứng khoán',
        'SEC002A_38': 'Thống kê',
        'SEC002A_39': 'Các tab xem',
        'SEC002A_4': 'Bán',
        'SEC002A_40': 'Theo dõi chứng khoán',
        'SEC002A_5': 'Open',
        'SEC002A_6': 'High',
        'SEC002A_7': 'Low',
        'SEC002A_8': 'Volume',
        'SEC002A_9': 'Market Cap'
    },
    en: {
        'SEC002A_1': 'SEC-002 — Security Detail',
        'SEC002A_10': 'Overview',
        'SEC002A_11': 'Chart',
        'SEC002A_12': 'Statistics',
        'SEC002A_13': 'Corporate Actions',
        'SEC002A_14': 'Key Statistics',
        'SEC002A_15': 'Close',
        'SEC002A_16': 'About Company',
        'SEC002A_17': 'Vinamilk (Vietnam Dairy Products JSC) is the largest dairy company in Vietnam, established in 1976.',
        'SEC002A_18': 'Price Chart',
        'SEC002A_19': 'Price Chart - VNM',
        'SEC002A_2': 'Back',
        'SEC002A_20': 'Valuation',
        'SEC002A_21': 'Profitability',
        'SEC002A_22': 'Dividends',
        'SEC002A_23': 'Financial Health',
        'SEC002A_24': 'Trading',
        'SEC002A_25': 'Corporate Actions',
        'SEC002A_26': 'Date',
        'SEC002A_27': 'Type',
        'SEC002A_28': 'Amount',
        'SEC002A_29': 'Cash Dividend',
        'SEC002A_3': 'Buy',
        'SEC002A_30': 'Added to watchlist',
        'SEC002A_31': 'Removed from watchlist',
        'SEC002A_32': 'Retry',
        'SEC002A_33': 'SEC-002 screen — Security Detail',
        'SEC002A_34': 'Price chart',
        'SEC002A_35': 'Corporate actions',
        'SEC002A_36': 'Overview',
        'SEC002A_37': 'Security price',
        'SEC002A_38': 'Statistics',
        'SEC002A_39': 'View tabs',
        'SEC002A_4': 'Sell',
        'SEC002A_40': 'Watch security',
        'SEC002A_5': 'Open',
        'SEC002A_6': 'High',
        'SEC002A_7': 'Low',
        'SEC002A_8': 'Volume',
        'SEC002A_9': 'Market Cap'
    }
}


export function t(key: string): string {
    // @ts-ignore
    const langData: any = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export interface SecurityDetail {
    symbol: string
    name: string
    price: number
    change: number
    changePercent: number
    open: number
    high: number
    low: number
    volume: number
    marketCap: string
    pe: number
    pb: number
    inWatchlist: boolean
}

export interface MetricRow {
    label: string
    value: string
}

export interface MetricCardData {
    titleKey: string
    rows: MetricRow[]
}

export interface CorporateAction {
    date: string
    typeKey: string
    amount: number
}

const DomainDataSource = {
    security: {
        symbol: 'VNM',
        name: 'Vinamilk',
        price: 85000,
        change: 500,
        changePercent: 0.59,
        open: 84500,
        high: 85500,
        low: 84200,
        volume: 2500000,
        marketCap: '150B',
        pe: 18.5,
        pb: 4.2,
        inWatchlist: false
    } as SecurityDetail,
    // Statistics tab — 5 metric cards (from HTML mock)
    statisticsCards: [
        {
            titleKey: 'SEC002A_20',
            rows: [
                {label: 'P/E', value: '18.5'},
                {label: 'P/B', value: '4.2'},
                {label: 'P/S', value: '2.1'},
                {label: 'EPS', value: '4.595'}
            ]
        },
        {
            titleKey: 'SEC002A_21',
            rows: [
                {label: 'Profit Margin', value: '15.2%'},
                {label: 'ROE', value: '22.5%'},
                {label: 'ROA', value: '8.5%'},
                {label: 'ROIC', value: '12.3%'}
            ]
        },
        {
            titleKey: 'SEC002A_22',
            rows: [
                {label: 'Div Yield', value: '3.5%'},
                {label: 'Annual Div', value: '2.975'},
                {label: 'Payout', value: '45%'}
            ]
        },
        {
            titleKey: 'SEC002A_23',
            rows: [
                {label: 'D/E', value: '0.5'},
                {label: 'Current', value: '1.8'},
                {label: 'Quick', value: '1.5'}
            ]
        },
        {
            titleKey: 'SEC002A_24',
            rows: [
                {label: '52W High', value: '95.000'},
                {label: '52W Low', value: '65.000'},
                {label: 'Beta', value: '0.85'},
                {label: 'Avg Vol', value: '2.5M'}
            ]
        }
    ] as MetricCardData[],
    // Corporate Actions tab — cash dividends (from HTML mock)
    corporateActions: [
        {date: '15/08/2026', typeKey: 'SEC002A_29', amount: 750},
        {date: '15/05/2026', typeKey: 'SEC002A_29', amount: 700},
        {date: '15/02/2026', typeKey: 'SEC002A_29', amount: 750}
    ] as CorporateAction[]
}

export const security = computed<SecurityDetail>(() => DomainDataSource.security)
export const statisticsCards = computed<MetricCardData[]>(() => DomainDataSource.statisticsCards)
export const corporateActions = computed<CorporateAction[]>(() => DomainDataSource.corporateActions)

export interface PricePoint {
    date: string
    open: number
    high: number
    low: number
    close: number
    volume: number
}

export const MOCK_PRICE_HISTORY: PricePoint[] = [
    {date: '01/08', open: 84500, high: 85200, low: 84200, close: 85000, volume: 2400000},
    {date: '04/08', open: 85000, high: 85800, low: 84800, close: 85500, volume: 2100000},
    {date: '05/08', open: 85500, high: 86100, low: 85200, close: 85800, volume: 1900000},
    {date: '06/08', open: 85800, high: 86300, low: 85500, close: 86000, volume: 2300000},
    {date: '07/08', open: 86000, high: 86500, low: 85700, close: 85500, volume: 2600000},
    {date: '08/08', open: 85500, high: 85900, low: 85000, close: 85200, volume: 2000000},
    {date: '11/08', open: 85200, high: 85700, low: 84900, close: 85400, volume: 1800000},
    {date: '12/08', open: 85400, high: 86000, low: 85100, close: 85900, volume: 2200000},
    {date: '13/08', open: 85900, high: 86400, low: 85600, close: 86200, volume: 2500000},
    {date: '14/08', open: 86200, high: 86800, low: 86000, close: 86500, volume: 2100000},
    {date: '15/08', open: 86500, high: 87000, low: 86200, close: 86800, volume: 2400000},
    {date: '18/08', open: 86800, high: 87200, low: 86500, close: 87000, volume: 2300000},
    {date: '19/08', open: 87000, high: 87500, low: 86800, close: 87300, volume: 2600000},
    {date: '20/08', open: 87300, high: 87800, low: 87000, close: 87500, volume: 2200000},
    {date: '21/08', open: 87500, high: 88000, low: 87200, close: 87800, volume: 2500000},
]

export const priceHistory = computed<PricePoint[]>(() => MOCK_PRICE_HISTORY)

// ============================================================
// LAYER 3: SCREEN STATE & ACTIONS
// ============================================================
export type TabId = 'overview' | 'chart' | 'statistics' | 'corporate'

export const activeTab = ref<TabId>('overview')
export const activePeriod = ref('1M')
export const inWatchlist = ref(DomainDataSource.security.inWatchlist)

export const tabDefs: { id: TabId; key: string }[] = [
    {id: 'overview', key: 'SEC002A_10'},
    {id: 'chart', key: 'SEC002A_11'},
    {id: 'statistics', key: 'SEC002A_12'},
    {id: 'corporate', key: 'SEC002A_13'}
]

export const periodDefs: string[] = ['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL']

// Toast state — replaces browser alert() calls (FIN-003)
export const toastList = ref<Array<{ id: number; message: string; isError: boolean }>>([])
let toastCounter = 0

export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => {
        toastList.value = toastList.value.filter(t => t.id !== id)
    }, 4000)
}

export function setTab(tabId: TabId) {
    activeTab.value = tabId
}

export function setPeriod(periodId: string) {
    activePeriod.value = periodId
}

export function toggleWatchlist() {
    inWatchlist.value = !inWatchlist.value
    showToast(inWatchlist.value ? t('SEC002A_30') : t('SEC002A_31'))
}

export function buy() {
    const {navigateTo} = useNavigation()
    navigateTo('/view/ord/002/b')
}

export function sell() {
    const {navigateTo} = useNavigation()
    navigateTo('/view/ord/002/b')
}

export function retry() {
    // Refetch security data — placeholder for real API call (UC-SEC002A-001)
    // Currently re-reads from DomainDataSource (mock); in production this triggers GET /api/securities/:symbol
}

// ============================================================
// DERIVED VIEW DATA
// ============================================================
export const changeText = computed<string>(() => {
    const s = DomainDataSource.security
    const sign = s.change >= 0 ? '+' : ''
    return `${sign}${s.change} (${sign}${s.changePercent.toFixed(2)}%)`
})

export const changeClass = computed<string>(() =>
    DomainDataSource.security.change >= 0
        ? 'price-header__change--positive'
        : 'price-header__change--negative'
)

export const priceMetaItems = computed<{ label: string; value: string }[]>(() => {
    const s = DomainDataSource.security
    return [
        {label: t('SEC002A_5'), value: fmtNum(s.open)},
        {label: t('SEC002A_6'), value: fmtNum(s.high)},
        {label: t('SEC002A_7'), value: fmtNum(s.low)},
        {label: t('SEC002A_8'), value: fmtNum(s.volume)},
        {label: t('SEC002A_9'), value: s.marketCap}
    ]
})

export const statsItems = computed<{ label: string; value: string }[]>(() => {
    const s = DomainDataSource.security
    return [
        {label: t('SEC002A_5'), value: fmtNum(s.open)},
        {label: t('SEC002A_6'), value: fmtNum(s.high)},
        {label: t('SEC002A_7'), value: fmtNum(s.low)},
        {label: t('SEC002A_15'), value: fmtNum(s.price)},
        {label: t('SEC002A_8'), value: fmtNum(s.volume)},
        {label: t('SEC002A_9'), value: s.marketCap},
        {label: 'P/E', value: String(s.pe)},
        {label: 'P/B', value: String(s.pb)}
    ]
})

// ============================================================
// FORMATTERS
// ============================================================
export function fmtNum(v: number): string {
    return v.toLocaleString('vi-VN')
}


