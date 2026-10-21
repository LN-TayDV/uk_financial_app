import {currentLang} from '@/composables/useLanguage'

/**
 * TSX003A ViewModel — So sánh kỳ (YoY · TTM · CAGR)
 *
 * Capability: T2 (chuỗi chỉ tiêu) — **derived**, không có endpoint riêng.
 * Contract:   `POST /api/v1/insight/dupont|roic|zscore` (giống TSX-001a · 002a · 002b)
 * Parent:     TSX-001a (màn con — có nút quay lại).
 *
 * Cột so sánh:
 *   - **Δ%**  — kỳ cơ sở so kỳ so sánh (2 kỳ người dùng chọn)
 *   - **YoY** — kỳ cơ sở so **cùng kỳ năm trước** (BR-TSX-007)
 *   - **TTM** — lũy kế **4 quý** tính đến kỳ cơ sở; chỉ áp dụng cho chỉ tiêu dòng tiền (BR-TSX-009)
 *   - **CAGR**— tăng trưởng kép từ kỳ đầu chuỗi tới kỳ cơ sở (BR-TSX-008)
 *
 * ⚠ Mọi cột đều là **derived** — backend không có endpoint so sánh/TTM/CAGR.
 *   Ô không tính được phải hiện "—" **kèm lý do**, không được điền 0.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §5 (BR-TSX-006..009)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.6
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
import {
    buildTsxMetricRows,
    cagrPct,
    currentQuery,
    deltaPctBetween,
    quarterDistance,
    yoyPeriodId,
    type TsxMetricRow,
} from '@/views/tsx/tsxSeries'
import {openMetricDetail} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export interface ComparisonCell {
    value: number | null
    /** Lý do không tính được (VD: "thiếu kỳ cùng kỳ năm trước"). */
    reason: string
}

export interface ComparisonRow {
    code: string
    label: string
    unit: string
    scale: number
    base: ComparisonCell
    compare: ComparisonCell
    delta: ComparisonCell
    yoy: ComparisonCell
    ttm: ComparisonCell
    cagr: ComparisonCell
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX003_TITLE: 'So sánh kỳ (YoY · TTM · CAGR)',
        TSX003_SUBTITLE: 'Đối chiếu chỉ tiêu giữa 2 kỳ, cùng kỳ năm trước, lũy kế 4 quý và tăng trưởng kép',
        TSX003_BACK: 'Quay lại Workspace đa kỳ',
        TSX003_LOADING: 'Đang tải dữ liệu so sánh…',
        TSX003_ERROR: 'Không tải được dữ liệu so sánh',
        TSX003_RETRY: 'Thử lại',
        TSX003_FIELD_BASE: 'Kỳ cơ sở',
        TSX003_FIELD_COMPARE: 'Kỳ so sánh',
        TSX003_SECTION_TABLE: 'Bảng so sánh',
        TSX003_COL_METRIC: 'Chỉ tiêu',
        TSX003_COL_BASE: 'Kỳ cơ sở',
        TSX003_COL_COMPARE: 'Kỳ so sánh',
        TSX003_COL_DELTA: 'Δ% cơ sở/so sánh',
        TSX003_COL_YOY: 'YoY',
        TSX003_COL_TTM: 'TTM (4 quý)',
        TSX003_COL_CAGR: 'CAGR toàn chuỗi',
        TSX003_REASON_NO_DATA: 'Kỳ không có dữ liệu',
        TSX003_REASON_NO_YOY: 'Không có kỳ cùng kỳ năm trước',
        TSX003_REASON_NO_TTM: 'TTM chỉ áp dụng cho chỉ tiêu dòng tiền',
        TSX003_REASON_TTM_INCOMPLETE: 'Chưa đủ 4 quý liên tiếp',
        TSX003_REASON_NO_CAGR: 'Chưa đủ 2 kỳ để tính CAGR',
        TSX003_REASON_ZERO_BASE: 'Giá trị đầu kỳ bằng 0',
        TSX003_NOTE: 'YoY so kỳ cùng quý năm trước. TTM lũy kế 4 quý tính đến kỳ cơ sở. CAGR tính từ kỳ đầu chuỗi tới kỳ cơ sở.',
        TSX003_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX003_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX003_DETAIL_HINT: 'Mở workspace chi tiết của chỉ tiêu tại kỳ gốc đang so sánh.',
        TSX003_NO_VALUE: '—',
        TSX003_EMPTY: 'Chưa có kỳ nào để so sánh',
        TSX003_ACTION_HINT: 'Nguồn: /api/v1/insight/dupont · roic · zscore (các cột so sánh tính tại UI)',
    },
    en: {
        TSX003_TITLE: 'Period comparison (YoY · TTM · CAGR)',
        TSX003_SUBTITLE: 'Compare metrics across two periods, the same period a year earlier, a 4-quarter total and compound growth',
        TSX003_BACK: 'Back to multi-period workspace',
        TSX003_LOADING: 'Loading comparison data…',
        TSX003_ERROR: 'Could not load the comparison data',
        TSX003_RETRY: 'Retry',
        TSX003_FIELD_BASE: 'Base period',
        TSX003_FIELD_COMPARE: 'Comparison period',
        TSX003_SECTION_TABLE: 'Comparison table',
        TSX003_COL_METRIC: 'Metric',
        TSX003_COL_BASE: 'Base period',
        TSX003_COL_COMPARE: 'Comparison period',
        TSX003_COL_DELTA: 'Δ% base/compare',
        TSX003_COL_YOY: 'YoY',
        TSX003_COL_TTM: 'TTM (4 quarters)',
        TSX003_COL_CAGR: 'CAGR over the series',
        TSX003_REASON_NO_DATA: 'Period has no data',
        TSX003_REASON_NO_YOY: 'No matching period a year earlier',
        TSX003_REASON_NO_TTM: 'TTM only applies to cash-flow metrics',
        TSX003_REASON_TTM_INCOMPLETE: 'Fewer than 4 consecutive quarters',
        TSX003_REASON_NO_CAGR: 'Fewer than 2 periods to compute CAGR',
        TSX003_REASON_ZERO_BASE: 'Opening value is zero',
        TSX003_NOTE: 'YoY compares against the same quarter of the previous year. TTM totals the 4 quarters ending at the base period. CAGR runs from the first period of the series to the base period.',
        TSX003_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX003_DETAIL_OPEN: 'Metric detail',
        TSX003_DETAIL_HINT: 'Open the detail workspace of the metric at the base period being compared.',
        TSX003_NO_VALUE: '—',
        TSX003_EMPTY: 'No period available to compare',
        TSX003_ACTION_HINT: 'Source: /api/v1/insight/dupont · roic · zscore (comparison columns computed in the UI)',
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

export const basePeriod = ref('')
export const comparePeriod = ref('')

// ============ Computed ============

export const isLoading = computed((): boolean => screenState.value === 'LOADING')
export const isError = computed((): boolean => screenState.value === 'ERROR')

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX003_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || t('TSX003_ERROR')
    return ''
})

/** Toàn bộ kỳ có dữ liệu (không lọc dải) — cần cho YoY · TTM · CAGR. */
export const allPeriodIds = computed<string[]>(() =>
    periods.value
        .filter(p => p.readiness !== 'Trống')
        .map(p => p.periodId)
        .sort(comparePeriodIds),
)

export const isEmpty = computed(
    (): boolean => screenState.value === 'LOADED' && allPeriodIds.value.length < 2,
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
        periodIds: allPeriodIds.value,
        dupont: dupontPoints.value,
        roic: roicPoints.value,
        zscore: zscorePoints.value,
        labels: ROW_LABELS,
    }),
)

/** Map periodId → giá trị của 1 dòng (dùng cho YoY / TTM / CAGR). */
function valueAt(row: TsxMetricRow, periodId: string): number | null {
    const idx = allPeriodIds.value.indexOf(periodId)
    if (idx < 0) return null
    return row.values[idx] ?? null
}

function cell(value: number | null, reason = ''): ComparisonCell {
    return {value, reason: value === null ? reason : ''}
}

export const comparisonRows = computed<ComparisonRow[]>(() =>
    metricRows.value.map(row => {
        const baseValue = basePeriod.value ? valueAt(row, basePeriod.value) : null
        const compareValue = comparePeriod.value ? valueAt(row, comparePeriod.value) : null

        const deltaValue = deltaPctBetween(baseValue, compareValue)
        const delta = cell(
            deltaValue,
            baseValue === null || compareValue === null ? t('TSX003_REASON_NO_DATA') : '',
        )

        // BR-TSX-007 — YoY so cùng kỳ năm trước.
        const yoyTarget = basePeriod.value ? yoyPeriodId(basePeriod.value) : null
        const yoyValue = yoyTarget ? deltaPctBetween(baseValue, valueAt(row, yoyTarget)) : null
        const yoy = cell(
            yoyValue,
            yoyValue === null && baseValue !== null ? t('TSX003_REASON_NO_YOY') : t('TSX003_REASON_NO_DATA'),
        )

        // BR-TSX-009 — TTM chỉ cho chỉ tiêu dòng tiền và cần đủ 4 quý liên tiếp.
        let ttmValue: number | null = null
        let ttmReason = t('TSX003_REASON_NO_TTM')
        if (row.unit === 'money') {
            const baseIdx = allPeriodIds.value.indexOf(basePeriod.value)
            if (baseIdx >= 3) {
                const window = row.values.slice(baseIdx - 3, baseIdx + 1)
                if (window.every((v): v is number => v !== null)) {
                    ttmValue = window.reduce((sum, v) => sum + v, 0)
                    ttmReason = ''
                } else {
                    ttmReason = t('TSX003_REASON_TTM_INCOMPLETE')
                }
            } else {
                ttmReason = t('TSX003_REASON_TTM_INCOMPLETE')
            }
        }
        const ttm = cell(ttmValue, ttmReason)

        // BR-TSX-008 — CAGR từ kỳ đầu chuỗi tới kỳ cơ sở.
        const firstValue = row.values.find(v => v !== null) ?? null
        const baseIdx = allPeriodIds.value.indexOf(basePeriod.value)
        const firstIdx = row.values.findIndex(v => v !== null)
        const nQuarters = firstIdx >= 0 && baseIdx > firstIdx
            ? quarterDistance(allPeriodIds.value[firstIdx], allPeriodIds.value[baseIdx])
            : null
        const cagrValue = nQuarters && nQuarters > 0 ? cagrPct(firstValue, baseValue, nQuarters) : null
        const cagr = cell(
            cagrValue,
            cagrValue === null
                ? (baseValue === null ? t('TSX003_REASON_NO_DATA') : t('TSX003_REASON_NO_CAGR'))
                : '',
        )

        return {
            code: row.code,
            label: row.label,
            unit: row.unit,
            scale: row.scale,
            base: cell(baseValue, t('TSX003_REASON_NO_DATA')),
            compare: cell(compareValue, t('TSX003_REASON_NO_DATA')),
            delta,
            yoy,
            ttm,
            cagr,
        }
    }),
)

// ============ Formatting ============

export function fmtValue(value: number | null, unit: string, scale: number): string {
    if (value === null || !Number.isFinite(value)) return t('TSX003_NO_VALUE')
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

export function fmtDelta(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return t('TSX003_NO_VALUE')
    const sign = value > 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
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

        const ids = allPeriodIds.value
        // Deep-link: màn cha TSX-001a truyền `?from=&to=` (from = kỳ đầu, to = kỳ cuối).
        // Ở màn so sánh: kỳ cơ sở = cuối dải, kỳ so sánh = đầu dải.
        const query = currentQuery()
        const base = query.to && ids.includes(query.to) ? query.to : ids[ids.length - 1] ?? ''
        const compare = query.from && ids.includes(query.from) ? query.from : ids[ids.length - 2] ?? ''
        basePeriod.value = base
        comparePeriod.value = compare

        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX003_ERROR')
        screenState.value = 'ERROR'
    }
}

export async function onRetry(): Promise<void> {
    await loadData()
}

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

/**
 * Mở workspace chi tiết cho 1 chỉ tiêu của màn này (tại kỳ gốc đang so sánh).
 *
 * ⚠ Dùng **chung** state với 7 màn TSX còn lại (`tsxMetricDetailState`) ⇒ cùng một
 *   con số luôn hiển thị giống nhau ở mọi màn (một hợp đồng, một endpoint).
 */
export function openMetricDetailFor(metricCode: string, periodId?: string): Promise<void> {
    return openMetricDetail(metricCode, periodId || basePeriod.value || undefined)
}
