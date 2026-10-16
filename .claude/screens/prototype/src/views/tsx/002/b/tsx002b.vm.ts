/**
 * TSX-002.b — Heatmap Variance Tab
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/TSX/002/b/SPEC.md
 * DOMAIN: .claude/screens/TSX/002/b/domain/design.md
 *   - Bounded Context: TSX (Time Series) — Subdomain Variance Analysis
 *   - BC-5 (Performance KPIs Δ%) + BC-3 (Time Spine)
 *   - Use cases: loadVarianceMatrix · applyThreshold · refreshColors · drilldownCell · calculateVarianceColor · computeVariance
 *   - ALGO: ALGO-TSX-002b-001 (load) · ALGO-TSX-002b-002 (variance) · ALGO-TSX-002b-003 (color) · ALGO-TSX-002b-004 (threshold)
 * ENTITY: VarianceMatrix AR (VarianceVO/VarianceColorVO/ThresholdVO) — domain §4/§5
 *
 * Pattern: Variance matrix tab (client-side heatmap overlay)
 * Zone: Z-CMD + Z-WORK + Z-FB
 * State: INITIAL → LOADING → LOADED → VARIANCE_FILTERED → DRILLDOWN → ERROR
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (15 keys, pattern TSX002B_{N})
// ============================================================
export const i18n = {
    vi: {
        'TSX002B_1': 'Phân tích Biến động',
        'TSX002B_2': 'Ngưỡng biến động',
        'TSX002B_3': 'Bảng màu',
        'TSX002B_4': 'Bảng biến động',
        'TSX002B_5': 'Drill-down ô',
        'TSX002B_6': 'Làm mới',
        'TSX002B_7': 'Áp dụng',
        'TSX002B_8': 'Xem chi tiết',
        'TSX002B_9': 'Tùy chỉnh ngưỡng',
        'TSX002B_10': 'Không có dữ liệu biến động',
        'TSX002B_11': 'Đang tải...',
        'TSX002B_12': 'Đã xảy ra lỗi',
        'TSX002B_13': 'So với kỳ trước',
        'TSX002B_14': 'Tăng',
        'TSX002B_15': 'Giảm'
    },
    en: {
        'TSX002B_1': 'Variance Analysis',
        'TSX002B_2': 'Variance Threshold',
        'TSX002B_3': 'Color Scheme',
        'TSX002B_4': 'Variance Table',
        'TSX002B_5': 'Cell Drill-down',
        'TSX002B_6': 'Refresh',
        'TSX002B_7': 'Apply',
        'TSX002B_8': 'View Detail',
        'TSX002B_9': 'Customize Threshold',
        'TSX002B_10': 'No variance data',
        'TSX002B_11': 'Loading...',
        'TSX002B_12': 'An error occurred',
        'TSX002B_13': 'vs. Previous Period',
        'TSX002B_14': 'Increase',
        'TSX002B_15': 'Decrease'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(_lang: 'vi' | 'en') {
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'VARIANCE_FILTERED' | 'DRILLDOWN' | 'ERROR'
export type ColorScheme = 'default' | 'red-green' | 'blue-orange' | 'monochrome'

/** VarianceVO — per domain §4 */
export interface VarianceVO {
    currentValue: number
    priorValue: number
    absoluteChange: number
    percentageChange: number
    isPositive: boolean
    isNegative: boolean
    isZero: boolean
    isNull: boolean
}

/** VarianceColorVO — per domain §4 */
export interface VarianceColorVO {
    hexColor: string
    colorCategory: 'positive' | 'negative' | 'neutral' | 'stale' | 'na'
    intensity: number
    thresholdHit: boolean
}

/** ThresholdVO — per domain §4 */
export interface ThresholdVO {
    lowerBound: number
    upperBound: number
    middleRange: number
    defaultLower: number
    defaultUpper: number
}

/** VarianceMatrix — per domain §5 */
export interface VarianceMatrix {
    id: string
    periods: string[]
    metrics: { id: string, label: string }[]
    varianceCells: VarianceVO[][]
    colorScheme: ColorScheme
    thresholdPct: ThresholdVO
    colorCache: VarianceColorVO[][]
    status: ScreenState
    loadedAt: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-TSX-002b
// ============================================================

const DEFAULT_THRESHOLD: ThresholdVO = {
    lowerBound: -5,
    upperBound: 5,
    middleRange: 2,
    defaultLower: -5,
    defaultUpper: 5
}

const PALETTES = {
    'default': {
        pos: ['#d1fae5', '#6ee7b7', '#34d399', '#10b981', '#059669'],
        neg: ['#fee2e2', '#fca5a5', '#f87171', '#ef4444', '#dc2626'],
        neutral: '#f3f4f6',
        na: '#e5e7eb'
    },
    'red-green': {
        pos: ['#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#d97706'],
        neg: ['#fee2e2', '#fca5a5', '#f87171', '#ef4444', '#dc2626'],
        neutral: '#f3f4f6',
        na: '#e5e7eb'
    },
    'blue-orange': {
        pos: ['#dbeafe', '#93c5fd', '#3b82f6', '#1d4ed8', '#1e3a8a'],
        neg: ['#ffedd5', '#fed7aa', '#fb923c', '#ea580c', '#9a3412'],
        neutral: '#f3f4f6',
        na: '#e5e7eb'
    },
    'monochrome': {
        pos: ['#f3f4f6', '#d1d5db', '#9ca3af', '#6b7280', '#374151'],
        neg: ['#f3f4f6', '#d1d5db', '#9ca3af', '#6b7280', '#374151'],
        neutral: '#f3f4f6',
        na: '#e5e7eb'
    }
} as const

export class VarianceMatrixService {

    /**
     * loadVarianceMatrix — client-side from parent TSX-002/a values
     */
    static loadMatrix(_matrixId: string, periods: string[], metrics: {
        id: string,
        label: string
    }[], values: number[][]): VarianceMatrix {
        const varianceCells: VarianceVO[][] = []
        for (let m = 0; m < metrics.length; m++) {
            const row: VarianceVO[] = []
            for (let p = 0; p < periods.length; p++) {
                if (p === 0) {
                    row.push({
                        currentValue: values[m][p] || 0,
                        priorValue: 0,
                        absoluteChange: 0,
                        percentageChange: 0,
                        isPositive: false,
                        isNegative: false,
                        isZero: true,
                        isNull: true
                    })
                    continue
                }
                const current = values[m][p] || 0
                const prior = values[m][p - 1] || 0
                row.push(this.computeVariance(current, prior))
            }
            varianceCells.push(row)
        }
        const colorCache = this.calculateColors(varianceCells, DEFAULT_THRESHOLD, 'default')
        return {
            id: _matrixId,
            periods,
            metrics,
            varianceCells,
            colorScheme: 'default',
            thresholdPct: DEFAULT_THRESHOLD,
            colorCache,
            status: 'LOADED',
            loadedAt: new Date().toISOString()
        }
    }

    /**
     * computeVariance — BR-TSX-002b-01
     */
    static computeVariance(currentValue: number, priorValue: number): VarianceVO {
        if (priorValue === 0) {
            return {
                currentValue,
                priorValue,
                absoluteChange: currentValue,
                percentageChange: 0,
                isPositive: currentValue > 0,
                isNegative: currentValue < 0,
                isZero: currentValue === 0,
                isNull: true
            }
        }
        const percentageChange = ((currentValue / priorValue) - 1) * 100
        const absoluteChange = currentValue - priorValue
        return {
            currentValue,
            priorValue,
            absoluteChange,
            percentageChange: Math.round(percentageChange * 100) / 100,
            isPositive: percentageChange > 0,
            isNegative: percentageChange < 0,
            isZero: percentageChange === 0,
            isNull: false
        }
    }

    /**
     * calculateVarianceColor — ALGO-TSX-002b-003
     */
    static calculateColor(variance: VarianceVO, threshold: ThresholdVO, colorScheme: ColorScheme): VarianceColorVO {
        if (variance.isNull) return {
            hexColor: PALETTES[colorScheme].na,
            colorCategory: 'na',
            intensity: 0,
            thresholdHit: false
        }
        if (variance.isZero) return {
            hexColor: PALETTES[colorScheme].neutral,
            colorCategory: 'neutral',
            intensity: 0,
            thresholdHit: false
        }
        const isPos = variance.isPositive
        const isOverThreshold = isPos ? variance.percentageChange > threshold.upperBound : -variance.percentageChange > -threshold.lowerBound
        const ratio = Math.min(Math.abs(variance.percentageChange) / Math.abs(isPos ? threshold.upperBound : threshold.lowerBound), 1)
        const intensity = Math.max(1, Math.min(5, Math.round(ratio * 5)))
        const palette = isPos ? PALETTES[colorScheme].pos : PALETTES[colorScheme].neg
        const hexColor = isOverThreshold ? palette[Math.min(intensity - 1, 4)] : palette[0]
        return {hexColor, colorCategory: isPos ? 'positive' : 'negative', intensity, thresholdHit: isOverThreshold}
    }

    static calculateColors(cells: VarianceVO[][], threshold: ThresholdVO, scheme: ColorScheme): VarianceColorVO[][] {
        return cells.map(row => row.map(c => this.calculateColor(c, threshold, scheme)))
    }

    /**
     * applyThreshold — ALGO-TSX-002b-004 (recolor only, BR-TSX-002b-13)
     */
    static applyThreshold(matrix: VarianceMatrix, newThresholdPct: number): VarianceMatrix {
        const newThreshold: ThresholdVO = {
            lowerBound: -Math.abs(newThresholdPct),
            upperBound: Math.abs(newThresholdPct),
            middleRange: Math.abs(newThresholdPct) * 0.4,
            defaultLower: -5, defaultUpper: 5
        }
        const colorCache = this.calculateColors(matrix.varianceCells, newThreshold, matrix.colorScheme)
        return {...matrix, thresholdPct: newThreshold, colorCache, status: 'VARIANCE_FILTERED'}
    }

    /**
     * refreshColors
     */
    static refreshColors(matrix: VarianceMatrix): VarianceMatrix {
        const colorCache = this.calculateColors(matrix.varianceCells, matrix.thresholdPct, matrix.colorScheme)
        return {...matrix, colorCache, status: 'LOADED'}
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const matrix = ref<VarianceMatrix | null>(null)
const errorMessage = ref('')
const drilldownCell = ref<{
    metricId: string,
    periodLabel: string,
    variance: VarianceVO,
    color: VarianceColorVO
} | null>(null)
const thresholdInput = ref(5)
const colorSchemeInput = ref<ColorScheme>('default')

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const colorSchemeOptions: ColorScheme[] = ['default', 'red-green', 'blue-orange', 'monochrome']

const legendBands = computed(() => {
    if (!matrix.value) return []
    const t = Math.abs(matrix.value.thresholdPct.upperBound)
    return [
        {label: `>+${t}%`, color: PALETTES[matrix.value.colorScheme].pos[4]},
        {label: `+${(t * 0.6).toFixed(1)}~${t}%`, color: PALETTES[matrix.value.colorScheme].pos[2]},
        {label: `+${(t * 0.2).toFixed(1)}~${(t * 0.6).toFixed(1)}%`, color: PALETTES[matrix.value.colorScheme].pos[0]},
        {label: '0%', color: PALETTES[matrix.value.colorScheme].neutral},
        {label: `-${(t * 0.2).toFixed(1)}~${(t * 0.6).toFixed(1)}%`, color: PALETTES[matrix.value.colorScheme].neg[0]},
        {label: `-${(t * 0.6).toFixed(1)}~${t}%`, color: PALETTES[matrix.value.colorScheme].neg[2]},
        {label: `<-${t}%`, color: PALETTES[matrix.value.colorScheme].neg[4]}
    ]
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData() {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const periods = ['21Q1', '21Q2', '21Q3', '21Q4', '22Q1', '22Q2', '22Q3', '22Q4', '23Q1', '23Q2', '23Q3', '23Q4', '24Q1', '24Q2', '24Q3', '24Q4', '25Q1', '25Q2', '25Q3', '25Q4', '26Q1', '26Q2']
        const metrics = [
            {id: 'roe', label: 'ROE'},
            {id: 'dso', label: 'DSO'},
            {id: 'npm', label: 'NPM'},
            {id: 'bv', label: 'Biên LN ròng'},
            {id: 'at', label: 'Vòng quay TS'}
        ]
        const values = metrics.map(() => periods.map(() => 0.1 + Math.random() * 0.3))
        const result = VarianceMatrixService.loadMatrix('vm-001', periods, metrics, values)
        matrix.value = result
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = t('TSX002B_12')
    }
}

function applyThreshold() {
    if (!matrix.value) return
    const result = VarianceMatrixService.applyThreshold(matrix.value, thresholdInput.value)
    matrix.value = result
}

function setColorScheme(scheme: ColorScheme) {
    if (!matrix.value) return
    colorSchemeInput.value = scheme
    const updated = {...matrix.value, colorScheme: scheme}
    matrix.value = VarianceMatrixService.refreshColors(updated)
}

function refreshColors() {
    if (!matrix.value) return
    matrix.value = VarianceMatrixService.refreshColors(matrix.value)
}

function drilldown(metricId: string, periodIdx: number) {
    if (!matrix.value) return
    const mIdx = matrix.value.metrics.findIndex(m => m.id === metricId)
    if (mIdx === -1) return
    const variance = matrix.value.varianceCells[mIdx]?.[periodIdx]
    const color = matrix.value.colorCache[mIdx]?.[periodIdx]
    if (!variance || !color) return
    drilldownCell.value = {
        metricId, periodLabel: matrix.value.periods[periodIdx], variance, color
    }
    screenState.value = 'DRILLDOWN'
}

function closeDrilldown() {
    drilldownCell.value = null
    screenState.value = 'LOADED'
}

function retry() {
    loadData()
}

function formatPct(value: number): string {
    const sign = value > 0 ? '+' : ''
    return sign + value.toFixed(2) + '%'
}

function formatValue(value: number): string {
    return new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 2}).format(value)
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    matrix,
    errorMessage,
    drilldownCell,
    thresholdInput,
    colorSchemeInput,
    colorSchemeOptions,
    legendBands,
    loadData,
    applyThreshold,
    setColorScheme,
    refreshColors,
    drilldown,
    closeDrilldown,
    retry,
    formatPct,
    formatValue
}
