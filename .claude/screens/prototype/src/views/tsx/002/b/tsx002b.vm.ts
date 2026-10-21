import {currentLang} from '@/composables/useLanguage'

/**
 * TSX002B ViewModel — Biến động theo kỳ (Period-over-period variance)
 *
 * Capability: T2 (chuỗi chỉ tiêu) — **derived**, không có endpoint riêng.
 * Contract:   `POST /api/v1/insight/dupont|roic|zscore` (giống TSX-002a)
 * Parent:     TSX-002a (màn con — có nút quay lại).
 *
 * ⚠ BR-TSX-006 — `Δ% kỳ t = (v_t − v_{t−1}) / |v_{t−1}|`.
 *   Mẫu số = 0 hoặc thiếu dữ liệu → `null` → hiển thị "—".
 *   **Không** coi kỳ thiếu pack là 0 (sẽ sinh Δ% sai).
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §5 (BR-TSX-006)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.5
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
import {buildTsxMetricRows, applyRangeFromQuery, deltaPctBetween, type TsxMetricRow} from '@/views/tsx/tsxSeries'
import {openMetricDetail} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export interface VarianceCell {
    /** Δ% so với kỳ trước trong chuỗi — `null` khi không tính được. */
    deltaPct: number | null
    missing: boolean
}

export interface VarianceRow {
    code: string
    label: string
    unit: string
    scale: number
    cells: VarianceCell[]
}

export interface VarianceHighlight {
    code: string
    label: string
    periodId: string
    deltaPct: number
    unit: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX002B_TITLE: 'Biến động theo kỳ',
        TSX002B_SUBTITLE: 'Mức thay đổi % của từng chỉ tiêu so với kỳ liền trước',
        TSX002B_BACK: 'Quay lại Ma trận chỉ tiêu',
        TSX002B_LOADING: 'Đang tải biến động…',
        TSX002B_ERROR: 'Không tải được dữ liệu biến động',
        TSX002B_RETRY: 'Thử lại',
        TSX002B_FILTER_FROM: 'Từ kỳ',
        TSX002B_FILTER_TO: 'Đến kỳ',
        TSX002B_SECTION_VARIANCE: 'Bảng biến động',
        TSX002B_SECTION_HIGHLIGHT: 'Biến động nổi bật',
        TSX002B_HIGHLIGHT_EMPTY: 'Chưa đủ dữ liệu để tính biến động nổi bật.',
        TSX002B_HIGHLIGHT_RANK: 'Hạng',
        TSX002B_HIGHLIGHT_METRIC: 'Chỉ tiêu',
        TSX002B_HIGHLIGHT_PERIOD: 'Kỳ',
        TSX002B_HIGHLIGHT_DELTA: 'Biến động',
        TSX002B_METHOD: 'Công thức: Δ% kỳ t = (v_t − v_{t−1}) ÷ |v_{t−1}|. Mẫu số bằng 0 hoặc thiếu dữ liệu thì không tính.',
        TSX002B_MISSING: 'Kỳ thiếu pack dữ liệu',
        TSX002B_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX002B_NO_VALUE: '—',
        TSX002B_EMPTY: 'Chưa có kỳ nào trong dải đã chọn',
        TSX002B_ACTION_HINT: 'Nguồn: /api/v1/insight/dupont · roic · zscore (biến động tính tại UI)',
        TSX002B_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX002B_DETAIL_HINT: 'Mở workspace chi tiết của chỉ tiêu tại kỳ đang xem.',
    },
    en: {
        TSX002B_TITLE: 'Period-over-period variance',
        TSX002B_SUBTITLE: 'Percentage change of every metric against the immediately preceding period',
        TSX002B_BACK: 'Back to metric matrix',
        TSX002B_LOADING: 'Loading variance…',
        TSX002B_ERROR: 'Could not load the variance data',
        TSX002B_RETRY: 'Retry',
        TSX002B_FILTER_FROM: 'From period',
        TSX002B_FILTER_TO: 'To period',
        TSX002B_SECTION_VARIANCE: 'Variance table',
        TSX002B_SECTION_HIGHLIGHT: 'Notable variance',
        TSX002B_HIGHLIGHT_EMPTY: 'Not enough data yet to rank the notable variance.',
        TSX002B_HIGHLIGHT_RANK: 'Rank',
        TSX002B_HIGHLIGHT_METRIC: 'Metric',
        TSX002B_HIGHLIGHT_PERIOD: 'Period',
        TSX002B_HIGHLIGHT_DELTA: 'Variance',
        TSX002B_METHOD: 'Formula: Δ% at period t = (v_t − v_{t−1}) ÷ |v_{t−1}|. A zero or missing denominator yields no value.',
        TSX002B_MISSING: 'Period has no data pack',
        TSX002B_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX002B_NO_VALUE: '—',
        TSX002B_EMPTY: 'No period in the selected range',
        TSX002B_ACTION_HINT: 'Source: /api/v1/insight/dupont · roic · zscore (variance computed in the UI)',
        TSX002B_DETAIL_OPEN: 'Metric detail',
        TSX002B_DETAIL_HINT: 'Open the detail workspace of the metric for the period in view.',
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
    if (screenState.value === 'LOADING') return t('TSX002B_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || t('TSX002B_ERROR')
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

export const varianceRows = computed<VarianceRow[]>(() =>
    metricRows.value.map(row => {
        const cells: VarianceCell[] = row.values.map((value, index) => {
            if (value === null) return {deltaPct: null, missing: true}
            const previous = index > 0 ? row.values[index - 1] : null
            return {deltaPct: deltaPctBetween(value, previous), missing: false}
        })
        return {code: row.code, label: row.label, unit: row.unit, scale: row.scale, cells}
    }),
)

/** 3 biến động lớn nhất theo trị tuyệt đối. */
export const highlights = computed<VarianceHighlight[]>(() => {
    const items: VarianceHighlight[] = []
    for (const row of varianceRows.value) {
        row.cells.forEach((cell, index) => {
            if (cell.deltaPct === null) return
            items.push({
                code: row.code,
                label: row.label,
                periodId: orderedPeriodIds.value[index] ?? '',
                deltaPct: cell.deltaPct,
                unit: row.unit,
            })
        })
    }
    return items
        .sort((a, b) => Math.abs(b.deltaPct) - Math.abs(a.deltaPct))
        .slice(0, 3)
})

// ============ Formatting ============

export function fmtDelta(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return t('TSX002B_NO_VALUE')
    const sign = value > 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
}

export function deltaClass(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return 'is-flat'
    if (value > 0) return 'is-up'
    if (value < 0) return 'is-down'
    return 'is-flat'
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
        // Deep-link: màn cha TSX-002a truyền `?from=&to=` — ưu tiên giá trị trong URL.
        const range = applyRangeFromQuery(available)
        fromPeriod.value = range.from
        toPeriod.value = range.to

        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX002B_ERROR')
        screenState.value = 'ERROR'
    }
}

export async function onRetry(): Promise<void> {
    await loadData()
}

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

/**
 * Mở workspace chi tiết cho 1 chỉ tiêu của màn này.
 *
 * ⚠ Dùng **chung** state với 7 màn TSX còn lại (`tsxMetricDetailState`) ⇒ cùng một
 *   con số luôn hiển thị giống nhau ở mọi màn (một hợp đồng, một endpoint).
 */
export function openMetricDetailFor(metricCode: string, periodId?: string): Promise<void> {
    const period = periodId || orderedPeriodIds.value[orderedPeriodIds.value.length - 1]
    return openMetricDetail(metricCode, period || undefined)
}
