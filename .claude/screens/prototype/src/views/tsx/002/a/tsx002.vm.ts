import {currentLang} from '@/composables/useLanguage'

/**
 * TSX002A ViewModel — Ma trận chỉ tiêu × kỳ (Metric × period matrix)
 *
 * Capability: T1 (catalog) · T2 (chuỗi chỉ tiêu) · T3 (period spine) · T8 (cert status)
 * Contract:   `POST /api/v1/insight/dupont|roic|zscore` + `POST /api/v1/formulas/catalog`
 * Parent:     TSX-001a (màn con) → link tới TSX-002b.
 *
 * Heatmap: tô đậm **theo từng dòng** (mỗi chỉ tiêu có thang đo riêng) —
 *   không so sánh chéo giữa các dòng khác đơn vị.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1/T2/T8), §5 (BR-TSX-001..005)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.4
 */

import {computed, ref} from 'vue'
import {
    comparePeriodIds,
    getDupontRange,
    getInsightPeriods,
    getPeriodSpine,
    getRoicRange,
    getZScoreRange,
    isTsxApiMock,
} from '@/services/tsxApi'
import type {DupontPoint, InsightPeriodStatus, PeriodSpine, RoicPoint, ZScorePoint} from '@/services/tsxFixtures'
import {buildTsxMetricRows, applyRangeFromQuery, type TsxMetricRow} from '@/views/tsx/tsxSeries'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export type HeatLevel = 0 | 1 | 2 | 3

export interface MatrixCell {
    value: number | null
    /** Mức tô đậm 0–3 (theo dòng). */
    level: HeatLevel
    missing: boolean
}

export interface MatrixRow {
    code: string
    label: string
    unit: string
    cells: MatrixCell[]
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX002A_TITLE: 'Ma trận chỉ tiêu × kỳ',
        TSX002A_SUBTITLE: 'Đọc nhanh xu hướng từng chỉ tiêu theo chuỗi kỳ',
        TSX002A_BACK: 'Quay lại Workspace đa kỳ',
        TSX002A_LOADING: 'Đang tải ma trận…',
        TSX002A_ERROR: 'Không tải được ma trận chỉ tiêu',
        TSX002A_RETRY: 'Thử lại',
        TSX002A_FILTER_FROM: 'Từ kỳ',
        TSX002A_FILTER_TO: 'Đến kỳ',
        TSX002A_SECTION_MATRIX: 'Ma trận',
        TSX002A_SECTION_LEGEND: 'Chú giải mức tô',
        TSX002A_LEGEND_LOW: 'Thấp',
        TSX002A_LEGEND_MEDIUM_LOW: 'Trung bình thấp',
        TSX002A_LEGEND_MEDIUM_HIGH: 'Trung bình cao',
        TSX002A_LEGEND_HIGH: 'Cao',
        TSX002A_LEGEND_NOTE: 'Mức tô được chuẩn hoá **trong từng dòng** — không so sánh chéo giữa các chỉ tiêu khác đơn vị.',
        TSX002A_MISSING: 'Kỳ thiếu pack dữ liệu',
        TSX002A_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX002A_NO_VALUE: '—',
        TSX002A_EMPTY: 'Chưa có kỳ nào trong dải đã chọn',
        TSX002A_ACTION_VARIANCE: 'Xem biến động theo kỳ',
        TSX002A_ACTION_HINT: 'Nguồn: /api/v1/insight/dupont · roic · zscore',
        TSX002A_CERT_DRAFT: 'Nháp',
        TSX002A_CERT_FINAL: 'Đã chốt',
    },
    en: {
        TSX002A_TITLE: 'Metric × period matrix',
        TSX002A_SUBTITLE: 'Read the trend of every metric across the period series at a glance',
        TSX002A_BACK: 'Back to multi-period workspace',
        TSX002A_LOADING: 'Loading the matrix…',
        TSX002A_ERROR: 'Could not load the metric matrix',
        TSX002A_RETRY: 'Retry',
        TSX002A_FILTER_FROM: 'From period',
        TSX002A_FILTER_TO: 'To period',
        TSX002A_SECTION_MATRIX: 'Matrix',
        TSX002A_SECTION_LEGEND: 'Heat legend',
        TSX002A_LEGEND_LOW: 'Low',
        TSX002A_LEGEND_MEDIUM_LOW: 'Medium low',
        TSX002A_LEGEND_MEDIUM_HIGH: 'Medium high',
        TSX002A_LEGEND_HIGH: 'High',
        TSX002A_LEGEND_NOTE: 'Heat is normalised **within each row** — metrics with different units are never compared across rows.',
        TSX002A_MISSING: 'Period has no data pack',
        TSX002A_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX002A_NO_VALUE: '—',
        TSX002A_EMPTY: 'No period in the selected range',
        TSX002A_ACTION_VARIANCE: 'Show period variance',
        TSX002A_ACTION_HINT: 'Source: /api/v1/insight/dupont · roic · zscore',
        TSX002A_CERT_DRAFT: 'Draft',
        TSX002A_CERT_FINAL: 'Certified',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const screenState = ref<ScreenState>('INITIAL')

/** GAP-TSX-06 — nhãn "dữ liệu mô phỏng" chỉ hiện khi API đang chạy ở chế độ mock. */
export const isMock = computed((): boolean => isTsxApiMock())
export const loadError = ref<string | null>(null)

export const periods = ref<InsightPeriodStatus[]>([])
export const dupontPoints = ref<DupontPoint[]>([])
export const roicPoints = ref<RoicPoint[]>([])
export const zscorePoints = ref<ZScorePoint[]>([])
export const spine = ref<PeriodSpine | null>(null)

export const fromPeriod = ref('')
export const toPeriod = ref('')

// ============ Computed ============

export const isLoading = computed((): boolean => screenState.value === 'LOADING')
export const isError = computed((): boolean => screenState.value === 'ERROR')

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX002A_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || t('TSX002A_ERROR')
    return ''
})

export const availablePeriods = computed<string[]>(() => {
    const ids = new Set<string>(spine.value?.availablePeriods ?? [])
    for (const p of periods.value) ids.add(p.periodId)
    return [...ids].sort(comparePeriodIds)
})

export const visiblePeriods = computed<InsightPeriodStatus[]>(() =>
    periods.value
        .filter(p => (fromPeriod.value ? comparePeriodIds(p.periodId, fromPeriod.value) >= 0 : true))
        .filter(p => (toPeriod.value ? comparePeriodIds(p.periodId, toPeriod.value) <= 0 : true))
        .filter(p => p.readiness !== 'Trống')
        .sort((a, b) => comparePeriodIds(a.periodId, b.periodId)),
)

export const orderedPeriodIds = computed<string[]>(() => visiblePeriods.value.map(p => p.periodId))

export const isEmpty = computed(
    (): boolean => screenState.value === 'LOADED' && visiblePeriods.value.length === 0,
)

const ROW_LABELS: Record<string, string> = {
    '#30.1': 'Biên lợi nhuận ròng',
    '#30.2': 'Vòng quay tài sản',
    '#30.3': 'Đòn bẩy tài chính',
    '#30': 'ROE',
    '#234': 'ROIC',
    '#233': 'Spread ROIC−WACC',
    '#141': 'EVA',
    '#257': 'Altman Z″',
}

export const metricRows = computed<TsxMetricRow[]>(() =>
    buildTsxMetricRows({
        periodIds: orderedPeriodIds.value,
        dupont: dupontPoints.value,
        roic: roicPoints.value,
        zscore: zscorePoints.value,
        labels: ROW_LABELS,
    }),
)

/** Chuẩn hoá mức tô 0–3 **trong từng dòng**. */
export const matrixRows = computed<MatrixRow[]>(() =>
    metricRows.value.map(row => {
        const valid = row.values.filter((v): v is number => v !== null)
        const min = valid.length ? Math.min(...valid) : 0
        const max = valid.length ? Math.max(...valid) : 0
        const span = max - min

        const cells: MatrixCell[] = row.values.map(value => {
            if (value === null) return {value: null, level: 0 as HeatLevel, missing: true}
            if (span === 0) return {value, level: 2 as HeatLevel, missing: false}
            const ratio = (value - min) / span
            const level: HeatLevel = ratio < 0.25 ? 0 : ratio < 0.5 ? 1 : ratio < 0.75 ? 2 : 3
            return {value, level, missing: false}
        })

        return {code: row.code, label: row.label, unit: row.unit, cells}
    }),
)

export const certStatusByPeriod = computed<Map<string, string>>(
    () => new Map(visiblePeriods.value.map(p => [p.periodId, p.certStatus])),
)

// ============ Formatting ============

export function fmtValue(value: number | null, unit: string, scale: number): string {
    if (value === null || !Number.isFinite(value)) return t('TSX002A_NO_VALUE')
    const scaled = value * scale
    switch (unit) {
        case '%':
            return `${scaled.toFixed(2)}%`
        case 'x':
            return `${scaled.toFixed(2)}×`
        case 'money':
            return fmtMoney(scaled)
        case 'score':
            return scaled.toFixed(2)
        default:
            return String(scaled)
    }
}

export function fmtMoney(n: number): string {
    const abs = Math.abs(n)
    if (abs >= 1e9) return `${(n / 1e9).toFixed(2)} tỷ`
    if (abs >= 1e6) return `${(n / 1e6).toFixed(1)} tr`
    return new Intl.NumberFormat('vi-VN').format(n)
}

export function certLabel(certStatus: string): string {
    return certStatus === 'Đã chốt' ? t('TSX002A_CERT_FINAL') : t('TSX002A_CERT_DRAFT')
}

// ============ Actions ============

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    loadError.value = null

    try {
        const [spineRes, periodRes, dupontRes, roicRes, zscoreRes] = await Promise.all([
            getPeriodSpine(),
            getInsightPeriods(),
            getDupontRange({}),
            getRoicRange({}),
            getZScoreRange({}),
        ])

        spine.value = spineRes
        periods.value = periodRes
        dupontPoints.value = dupontRes
        roicPoints.value = roicRes
        zscorePoints.value = zscoreRes

        const available = availablePeriods.value
        // Deep-link: màn cha TSX-001a truyền `?from=&to=` — ưu tiên giá trị trong URL.
        const range = applyRangeFromQuery(available)
        fromPeriod.value = range.from
        toPeriod.value = range.to

        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX002A_ERROR')
        screenState.value = 'ERROR'
    }
}

export async function onRetry(): Promise<void> {
    await loadData()
}
