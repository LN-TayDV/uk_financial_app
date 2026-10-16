/**
 * TSX-001.b — Workspace Multi-Currency Tab
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/TSX/001/b/SPEC.md
 * DOMAIN: .claude/screens/TSX/001/b/domain/design.md
 *   - Bounded Context: TSX (Time Series) — Subdomain Multi-Currency
 *   - BC-1: FX rate provider data (Damodaran)
 *   - Use cases: loadCurrencyView · applyCurrencyFilter · refreshFXRates · toggleConversion · calculateCrossRate
 *   - ALGO: ALGO-TSX-001b-001 (load) · ALGO-TSX-001b-002 (cross-rate) · ALGO-TSX-001b-003 (display mode) · ALGO-TSX-001b-004 (freshness)
 * ENTITY: CurrencyView AR (FXRateVO/CurrencyPairVO/ConvertedValueVO) — domain §4/§5
 *
 * Pattern: Tab sub-variant of PATTERN-004 (table/chart layout) — converted matrix + FX rate table
 * Zone: Z-CMD + Z-WORK + Z-FB
 * State: INITIAL → LOADING → LOADED → REFRESHING → STALE → ERROR
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (16 keys, pattern TSX001B_{N})
// ============================================================
export const i18n = {
    vi: {
        'TSX001B_1': 'Đa tiền tệ',
        'TSX001B_2': 'Tiền tệ gốc',
        'TSX001B_3': 'Đơn vị quy đổi',
        'TSX001B_4': 'Chế độ hiển thị',
        'TSX001B_5': 'Giá trị gốc',
        'TSX001B_6': 'Quy đổi',
        'TSX001B_7': 'Phần trăm thay đổi',
        'TSX001B_8': 'Làm mới tỷ giá',
        'TSX001B_9': 'Bảng tỷ giá',
        'TSX001B_10': 'Cặp',
        'TSX001B_11': 'Tỷ giá',
        'TSX001B_12': 'Nguồn',
        'TSX001B_13': 'Độ tuổi',
        'TSX001B_14': 'Cảnh báo: tỷ giá có thể chưa cập nhật',
        'TSX001B_15': 'Không có dữ liệu tỷ giá',
        'TSX001B_16': 'Đang tải tỷ giá...'
    },
    en: {
        'TSX001B_1': 'Multi-Currency',
        'TSX001B_2': 'Base Currency',
        'TSX001B_3': 'Target Currencies',
        'TSX001B_4': 'Display Mode',
        'TSX001B_5': 'Original Value',
        'TSX001B_6': 'Converted',
        'TSX001B_7': '% Change',
        'TSX001B_8': 'Refresh FX Rates',
        'TSX001B_9': 'FX Rate Table',
        'TSX001B_10': 'Pair',
        'TSX001B_11': 'Rate',
        'TSX001B_12': 'Source',
        'TSX001B_13': 'Age',
        'TSX001B_14': 'FX rates may be stale',
        'TSX001B_15': 'No FX rate data',
        'TSX001B_16': 'Loading FX rates...'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per domain §4/§5
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'REFRESHING' | 'STALE' | 'ERROR'
export type DisplayMode = 'raw' | 'converted' | 'percentage'
export type CurrencyCode = 'VND' | 'USD' | 'EUR' | 'JPY' | 'GBP' | 'CNY' | 'SGD' | 'AUD' | 'CHF'

/** FXRateVO — per domain §4 */
export interface FXRateVO {
    pair: string
    rate: number
    bid: number
    ask: number
    spread: number
    source: 'vietcombank' | 'manual' | 'cross'
    effectiveDate: string
    ageHours: number
}

/** ConvertedValueVO — per domain §4 */
export interface ConvertedValueVO {
    kpiId: string
    kpiLabel: string
    periodLabel: string
    originalValue: number
    baseCurrency: CurrencyCode
    targetCurrency: CurrencyCode
    convertedValue: number
    percentageChange: number
}

/** CurrencyView AR — per domain §5 */
export interface CurrencyView {
    id: string
    baseCurrency: CurrencyCode
    targetCurrencies: CurrencyCode[]
    displayMode: DisplayMode
    rateCache: FXRateVO[]
    refreshedAt: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC signatures
// ============================================================

const SUPPORTED_CURRENCIES: CurrencyCode[] = ['VND', 'USD', 'EUR', 'JPY', 'GBP', 'CNY', 'SGD', 'AUD', 'CHF']

export class CurrencyViewService {

    /**
     * loadCurrencyView (UC-TSX-001b-001) — ALGO-TSX-001b-001
     */
    static loadCurrencyView(_viewId: string): CurrencyView {
        return {
            id: _viewId || 'cv-001',
            baseCurrency: 'VND',
            targetCurrencies: ['USD', 'EUR'],
            displayMode: 'converted',
            rateCache: this.freshFxRateCache(),
            refreshedAt: new Date().toISOString()
        }
    }

    static freshFxRateCache(): FXRateVO[] {
        return [
            {
                pair: 'VND/USD',
                rate: 0.0000403,
                bid: 0.0000402,
                ask: 0.0000404,
                spread: 0.0000002,
                source: 'vietcombank',
                effectiveDate: new Date().toISOString(),
                ageHours: 1
            },
            {
                pair: 'VND/EUR',
                rate: 0.0000370,
                bid: 0.0000369,
                ask: 0.0000371,
                spread: 0.0000002,
                source: 'vietcombank',
                effectiveDate: new Date().toISOString(),
                ageHours: 1
            },
            {
                pair: 'USD/EUR',
                rate: 0.918,
                bid: 0.917,
                ask: 0.919,
                spread: 0.002,
                source: 'cross',
                effectiveDate: new Date().toISOString(),
                ageHours: 2
            },
            {
                pair: 'VND/JPY',
                rate: 0.0060,
                bid: 0.0059,
                ask: 0.0061,
                spread: 0.0002,
                source: 'cross',
                effectiveDate: new Date().toISOString(),
                ageHours: 2
            },
            {
                pair: 'VND/GBP',
                rate: 0.0000315,
                bid: 0.0000314,
                ask: 0.0000316,
                spread: 0.0000002,
                source: 'vietcombank',
                effectiveDate: new Date(Date.now() - 30 * 3600_000).toISOString(),
                ageHours: 30
            }
        ]
    }

    /**
     * refreshFXRates (UC-TSX-001b-002) — debounced
     */
    static refreshRates(_viewId: string): FXRateVO[] {
        return this.freshFxRateCache()
    }

    /**
     * calculateCrossRate (UC-TSX-001b-003) — BR-TSX-001b-02 triangulation
     */
    static calculateCrossRate(base: CurrencyCode, target: CurrencyCode, rates: FXRateVO[]): number | null {
        const direct = rates.find(r => r.pair === `${base}/${target}`)
        if (direct) return direct.rate
        // Try triangulation via USD
        const baseUsd = rates.find(r => r.pair === `${base}/USD`)?.rate
        const usdTarget = rates.find(r => r.pair === `USD/${target}`)?.rate
        if (baseUsd && usdTarget) return baseUsd * usdTarget
        return null
    }

    static convertValue(originalValue: number, rate: number, target: CurrencyCode): number {
        // BR-TSX-001b-16: VND 0 decimals, others 2 decimals
        const converted = originalValue * rate
        return target === 'VND' ? Math.round(converted) : Math.round(converted * 100) / 100
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const view = ref<CurrencyView | null>(null)
const errorMessage = ref('')
let lastRefreshTs = 0

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const supportedCurrencies = SUPPORTED_CURRENCIES

const displayModes: { value: DisplayMode, label: string }[] = [
    {value: 'raw', label: 'TSX001B_5'},
    {value: 'converted', label: 'TSX001B_6'},
    {value: 'percentage', label: 'TSX001B_7'}
]

const convertedMatrix = computed(() => {
    if (!view.value) return []
    const out: ConvertedValueVO[] = []
    const periods = ['Q1/23', 'Q2/23', 'Q3/23', 'Q4/23', 'Q1/24', 'Q2/24', 'Q3/24', 'Q4/24', 'Q1/25', 'Q2/25', 'Q3/25', 'Q4/25', 'Q1/26', 'Q2/26']
    const kpis = [
        {id: 'rev', label: 'Revenue'},
        {id: 'roe', label: 'ROE'},
        {id: 'dso', label: 'DSO'}
    ]
    for (const kpi of kpis) {
        for (const period of periods) {
            const original = 1_000_000 + Math.random() * 5_000_000
            for (const target of view.value.targetCurrencies) {
                const rate = CurrencyViewService.calculateCrossRate(view.value.baseCurrency, target, view.value.rateCache)
                if (!rate) continue
                out.push({
                    kpiId: kpi.id, kpiLabel: kpi.label, periodLabel: period,
                    originalValue: original, baseCurrency: view.value.baseCurrency, targetCurrency: target,
                    convertedValue: CurrencyViewService.convertValue(original, rate, target),
                    percentageChange: ((original - 1_000_000) / 1_000_000) * 100
                })
            }
        }
    }
    return out
})

const staleRates = computed(() =>
    view.value?.rateCache.filter(r => r.ageHours > 24) || []
)

const isStale = computed(() => staleRates.value.length > 0)

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData() {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const data = CurrencyViewService.loadCurrencyView('cv-001')
        view.value = data
        lastRefreshTs = Date.now()
        screenState.value = isStale.value ? 'STALE' : 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('TSX001B_15')
    }
}

async function refreshRates() {
    // BR-TSX-001b-13: debounce 30s
    const now = Date.now()
    if (now - lastRefreshTs < 30_000) return
    screenState.value = 'REFRESHING'
    try {
        const rates = CurrencyViewService.refreshRates('cv-001')
        if (view.value) {
            view.value = {...view.value, rateCache: rates, refreshedAt: new Date().toISOString()}
        }
        lastRefreshTs = now
        screenState.value = isStale.value ? 'STALE' : 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('TSX001B_15')
    }
}

function setBaseCurrency(code: CurrencyCode) {
    if (!view.value) return
    if (code === view.value.baseCurrency) return
    view.value = {...view.value, baseCurrency: code}
}

function toggleTargetCurrency(code: CurrencyCode) {
    if (!view.value) return
    if (view.value.targetCurrencies.includes(code)) {
        // BR-TSX-001b-04: base ≠ target
        if (code === view.value.baseCurrency) return
        view.value = {
            ...view.value,
            targetCurrencies: view.value.targetCurrencies.filter(c => c !== code)
        }
    } else {
        if (code === view.value.baseCurrency) return
        // BR-TSX-001b-17: max 8 targets
        if (view.value.targetCurrencies.length >= 8) return
        view.value = {
            ...view.value,
            targetCurrencies: [...view.value.targetCurrencies, code]
        }
    }
}

function setDisplayMode(mode: DisplayMode) {
    if (!view.value) return
    view.value = {...view.value, displayMode: mode}
}

function retry() {
    loadData()
}

function formatRate(rate: number): string {
    if (rate < 0.001) return rate.toFixed(7)
    if (rate < 1) return rate.toFixed(4)
    return rate.toFixed(3)
}

function formatValue(value: number, currency: CurrencyCode): string {
    if (currency === 'VND') return new Intl.NumberFormat('vi-VN').format(value)
    return value.toFixed(2)
}

function formatPct(value: number): string {
    const sign = value > 0 ? '+' : ''
    return sign + value.toFixed(2) + '%'
}

function ageLabel(hours: number): string {
    if (hours < 1) return Math.round(hours * 60) + 'm'
    if (hours < 24) return Math.round(hours) + 'h'
    return Math.round(hours / 24) + 'd'
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    view,
    errorMessage,
    supportedCurrencies,
    displayModes,
    convertedMatrix,
    staleRates,
    isStale,
    loadData,
    refreshRates,
    setBaseCurrency,
    toggleTargetCurrency,
    setDisplayMode,
    retry,
    formatRate,
    formatValue,
    formatPct,
    ageLabel
}
