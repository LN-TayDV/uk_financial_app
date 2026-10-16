/**
 * SEC-002.b — Price Chart Tab
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/SEC/002/b/SPEC.md
 * DOMAIN: .claude/screens/SEC/002/b/domain/design.md
 *   - Bounded Context: Securities Management (BC-6)
 *   - Use cases: UC-SEC002B-001 (price history) · UC-SEC002B-002 (adjusted series) · UC-SEC002B-003 (OHLC) · UC-SEC002B-004 (adjustment factors)
 *   - ALGO: ALGO-SEC002B-001 (load) · ALGO-SEC002B-002 (line) · ALGO-SEC002B-003 (OHLC) · ALGO-SEC002B-004 (adjustment)
 * ENTITY: .claude/screens/SEC/002/b/entity/design.md — PriceHistory entity
 *
 * Pattern: SDL-B / T2 — Chart Panel (PATTERN-004)
 * Zone: Z-CMD + Z-SUB + Z-WORK
 * State: INITIAL → LOADING → LOADED → TYPE_CHANGING → PERIOD_CHANGING → ERROR
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (29 keys, pattern SEC002B_{N})
// ============================================================
export const i18n = {
    vi: {
        'SEC002B_1': 'Biểu đồ giá',
        'SEC002B_2': 'Loại biểu đồ',
        'SEC002B_3': 'Đường',
        'SEC002B_4': 'Nến',
        'SEC002B_5': 'Cột',
        'SEC002B_6': 'Kỳ',
        'SEC002B_7': '1 ngày',
        'SEC002B_8': '1 tuần',
        'SEC002B_9': '1 tháng',
        'SEC002B_10': '3 tháng',
        'SEC002B_11': '6 tháng',
        'SEC002B_12': '1 năm',
        'SEC002B_13': 'Tất cả',
        'SEC002B_14': 'Khối lượng',
        'SEC002B_15': 'Khối lượng',
        'SEC002B_16': 'Ngày | Mở | Cao | Thấp | Đóng | KLGD',
        'SEC002B_17': 'Giá điều chỉnh',
        'SEC002B_18': 'Phóng to/thu nhỏ',
        'SEC002B_19': 'Đang tải...',
        'SEC002B_20': 'Không có dữ liệu giá cho kỳ này',
        'SEC002B_21': 'Đã xảy ra lỗi',
        'SEC002B_22': 'Thử lại',
        'SEC002B_23': '1 ngày, 5 phút',
        'SEC002B_24': '1 tuần, 30 phút',
        'SEC002B_25': '1 tháng, ngày',
        'SEC002B_26': '3 tháng, ngày',
        'SEC002B_27': '6 tháng, ngày',
        'SEC002B_28': '1 năm, ngày',
        'SEC002B_29': 'Toàn bộ lịch sử, tuần',        'SEC002B_SCROLL_PINCH': ': scroll/pinch',
        'SEC002B_CLOSE': 'Close:',
        'SEC002B_DATE': 'Date:',
        'SEC002B_HIGH': 'High:',
        'SEC002B_LOW': 'Low:',
        'SEC002B_OPEN': 'Open:',
        'SEC002B_VOLUME': 'Volume:',

    },
    en: {
        'SEC002B_1': 'Price Chart',
        'SEC002B_2': 'Chart Type',
        'SEC002B_3': 'Line',
        'SEC002B_4': 'Candle',
        'SEC002B_5': 'Bar',
        'SEC002B_6': 'Period',
        'SEC002B_7': '1 Day',
        'SEC002B_8': '1 Week',
        'SEC002B_9': '1 Month',
        'SEC002B_10': '3 Months',
        'SEC002B_11': '6 Months',
        'SEC002B_12': '1 Year',
        'SEC002B_13': 'All',
        'SEC002B_14': 'Volume',
        'SEC002B_15': 'Volume',
        'SEC002B_16': 'Date | Open | High | Low | Close | Volume',
        'SEC002B_17': 'Adjusted Close',
        'SEC002B_18': 'Zoom',
        'SEC002B_19': 'Loading...',
        'SEC002B_20': 'No price data for this period',
        'SEC002B_21': 'Error occurred',
        'SEC002B_22': 'Retry',
        'SEC002B_23': '1 day, 5 min',
        'SEC002B_24': '1 week, 30 min',
        'SEC002B_25': '1 month, daily',
        'SEC002B_26': '3 months, daily',
        'SEC002B_27': '6 months, daily',
        'SEC002B_28': '1 year, daily',
        'SEC002B_29': 'Full history, weekly',        'SEC002B_SCROLL_PINCH': ': scroll/pinch',
        'SEC002B_CLOSE': 'Close:',
        'SEC002B_DATE': 'Date:',
        'SEC002B_HIGH': 'High:',
        'SEC002B_LOW': 'Low:',
        'SEC002B_OPEN': 'Open:',
        'SEC002B_VOLUME': 'Volume:',

    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'TYPE_CHANGING' | 'PERIOD_CHANGING' | 'ERROR'
export type ChartType = 'LINE' | 'CANDLE' | 'BAR'
export type Period = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'ALL'

/** PriceHistoryDTO — per SPEC §5 */
export interface PriceHistoryDTO {
    id: string
    securityId: string
    date: string
    open: number
    high: number
    low: number
    close: number
    volume: number
    adjustedClose: number
}

/** AdjustedPricePoint — per SPEC §5 */
export interface AdjustedPricePoint {
    date: string
    price: number
}

/** AdjustmentFactor — per SPEC §5 */
export interface AdjustmentFactor {
    date: string
    factor: number
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-SEC002B-001/002/003/004
// ============================================================

export class PriceHistoryService {

    /**
     * UC-SEC002B-001: getPriceHistory
     */
    static getPriceHistory(_symbol: string, _period: Period): PriceHistoryDTO[] {
        // Synthesize OHLCV series
        const series: PriceHistoryDTO[] = []
        const days = _period === '1D' ? 78 : _period === '1W' ? 48 : _period === '1M' ? 22 : _period === '3M' ? 65 : _period === '6M' ? 130 : _period === '1Y' ? 252 : 260
        let prev = 80_000
        for (let i = 0; i < days; i++) {
            const open = prev
            const close = open + Math.round((Math.random() - 0.5) * 2000)
            const high = Math.max(open, close) + Math.round(Math.random() * 1500)
            const low = Math.min(open, close) - Math.round(Math.random() * 1500)
            const volume = 50_000 + Math.round(Math.random() * 200_000)
            const date = new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toISOString().substring(0, 10)
            series.push({
                id: `ph-${i}`, securityId: _symbol, date,
                open, high, low, close, volume, adjustedClose: close
            })
            prev = close
        }
        return series
    }

    /**
     * UC-SEC002B-002: getAdjustedPriceSeries
     */
    static getAdjustedPriceSeries(symbol: string, period: Period): AdjustedPricePoint[] {
        return this.getPriceHistory(symbol, period).map(p => ({date: p.date, price: p.adjustedClose}))
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const symbol = ref('VNM')
const period = ref<Period>('1M')
const chartType = ref<ChartType>('LINE')
const showVolume = ref(true)
const series = ref<PriceHistoryDTO[]>([])
const errorMessage = ref('')
const hoveredPoint = ref<PriceHistoryDTO | null>(null)

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const hasData = computed(() => series.value.length > 0)
const lineSeries = computed(() => series.value.map(p => ({date: p.date, price: p.adjustedClose})))
const priceHigh = computed(() => series.value.length ? Math.max(...series.value.map(p => p.high)) : 0)
const priceLow = computed(() => series.value.length ? Math.min(...series.value.map(p => p.low)) : 0)
const lastPrice = computed(() => series.value.length ? series.value[series.value.length - 1].close : 0)
const firstPrice = computed(() => series.value.length ? series.value[0].close : 0)
const priceChange = computed(() => lastPrice.value - firstPrice.value)
const priceChangePct = computed(() => firstPrice.value ? (priceChange.value / firstPrice.value) * 100 : 0)
const totalVolume = computed(() => series.value.reduce((s, p) => s + p.volume, 0))

const intervals = computed(() => ({
    '1D': t('SEC002B_23'),
    '1W': t('SEC002B_24'),
    '1M': t('SEC002B_25'),
    '3M': t('SEC002B_26'),
    '6M': t('SEC002B_27'),
    '1Y': t('SEC002B_28'),
    'ALL': t('SEC002B_29')
}))

const periodOptions: Period[] = ['1D', '1W', '1M', '3M', '6M', '1Y', 'ALL']
const chartTypeOptions: ChartType[] = ['LINE', 'CANDLE', 'BAR']

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData() {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const data = PriceHistoryService.getPriceHistory(symbol.value, period.value)
        series.value = data
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('SEC002B_21')
    }
}

function setChartType(type: ChartType) {
    if (chartType.value === type) return
    screenState.value = 'TYPE_CHANGING'
    chartType.value = type
    setTimeout(() => { screenState.value = 'LOADED' }, 0)
}

function setPeriod(p: Period) {
    if (period.value === p) return
    screenState.value = 'PERIOD_CHANGING'
    period.value = p
    loadData()
}

function toggleVolume() {
    showVolume.value = !showVolume.value
}

function setHoveredPoint(p: PriceHistoryDTO | null) {
    hoveredPoint.value = p
}

function retry() {
    loadData()
}

function formatPrice(v: number): string {
    return new Intl.NumberFormat('vi-VN').format(v)
}

function formatVolume(v: number): string {
    if (v >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M'
    if (v >= 1_000) return (v / 1_000).toFixed(1) + 'K'
    return v.toString()
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    symbol,
    period,
    chartType,
    showVolume,
    series,
    errorMessage,
    hoveredPoint,
    hasData,
    lineSeries,
    priceHigh,
    priceLow,
    lastPrice,
    priceChange,
    priceChangePct,
    totalVolume,
    intervals,
    periodOptions,
    chartTypeOptions,
    loadData,
    setChartType,
    setPeriod,
    toggleVolume,
    setHoveredPoint,
    retry,
    formatPrice,
    formatVolume
}
