import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'
import {
    comparePeriodIds,
    getDupontRange,
    getExplain,
    getInsightPeriods,
    getInsightSources,
    getMetricCatalog,
    getPeriodSpine,
    getRoicRange,
    getZScoreRange,
    isTsxApiMock,
} from '@/services/tsxApi'
import type {
    DupontPoint,
    ExplainCard,
    InsightPeriodStatus,
    MetricCatalog,
    PeriodSpine,
    RoicPoint,
    TsxDataStatus,
    TsxModelProvenance,
    TsxSourceDescriptor,
    ZScorePoint,
} from '@/services/tsxFixtures'
import {
    applyRangeFromQuery,
    buildTsxMetricRows,
    currentQuery,
    deltaPctBetween,
    type TsxMetricRow,
} from '@/views/tsx/tsxSeries'
import {openMetricDetail} from '@/views/tsx/tsxMetricDetailState'
import {t as t002, i18n as i18n002} from '@/views/tsx/002/a/tsx002.vm'
import {t as t002b} from '@/views/tsx/002/b/tsx002b.vm'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export type TabId = 'overview' | 'matrix' | 'variance'

export type MetricUnit = '%' | 'x' | 'money' | 'score'

export interface MetricRow {
    code: string
    label: string
    unit: MetricUnit
    scale: number
    values: (number | null)[]
    latest: number | null
    deltaPct: number | null
    explainCode: string
}

export interface KpiTile {
    key: string
    metricCode: string
    label: string
    unit: MetricUnit
    scale: number
    value: number | null
    deltaPct: number | null
    periodId: string | null
    certStatus: string
    explainCode: string
    zone: string | null
}

export interface ChartSeries {
    key: string
    label: string
    color: string
    values: (number | null)[]
    path: string
    points: {x: number; y: number}[]
}

export interface FieldError {
    field: string
    message: string
}

/** Matrix cell (heatmap) — reused from TSX-002a content. */
export interface MatrixCell {
    value: number | null
    level: 0 | 1 | 2 | 3
    missing: boolean
    status: string | null
    reason: string | null
}

/** Matrix row (heatmap). */
export interface MatrixRow {
    code: string
    label: string
    unit: string
    cells: MatrixCell[]
    modelLabel: string | null
}

/** Variance cell. */
export interface VarianceCell {
    deltaPct: number | null
    missing: boolean
}

/** Variance row. */
export interface VarianceRow {
    code: string
    label: string
    unit: string
    scale: number
    cells: VarianceCell[]
}

/** Variance highlight (top-3). */
export interface VarianceHighlight {
    code: string
    label: string
    periodId: string
    deltaPct: number
    unit: string
}

/** Provenance of 1 pack (DuPont · ROIC · Altman). */
export interface PackProvenance {
    pack: 'dupont' | 'roic' | 'zscore'
    packLabel: string
    modelId: string | null
    label: string | null
    formula: string | null
    source: string | null
    scope: string | null
    limitations: string | null
}

/** Nguồn dữ liệu của 1 kỳ. */
export interface PeriodSourceView {
    periodId: string
    sourceLabel: string | null
    entityName: string | null
    filedAt: string | null
    accountingStandard: string | null
    currency: string | null
    periodEnd: string | null
    dataStatus: TsxDataStatus | null
}

/** 1 nguồn ngoài trong danh mục GET /api/v1/insight/sources. */
export interface SourceCatalogView {
    sourceId: string
    label: string
    taxonomy: string
    accountingStandard: string
    currency: string
    periodGrain: string
    sourceReference: string
    licenseNote: string
    limitations: string
    requiredParams: {name: string; type: string; required: boolean; note: string}[]
    mappedCodeCount: number
}

// ============ i18n (TSX-001A namespace — overview tab) ============

export const i18n = {
    vi: {
        'TSX001A_1': 'Quay lại Tổng quan',
        'TSX001A_10': 'Bản nháp',
        'TSX001A_11': 'Đã chốt',
        'TSX001A_12': 'ROE (%)',
        'TSX001A_13': 'ROIC (%)',
        'TSX001A_14': 'WACC (%)',
        'TSX001A_15': 'Mở workspace chi tiết (giá trị · lịch sử · đầu vào · công thức · nguồn) của chỉ tiêu này.',
        'TSX001A_16': 'Chi tiết chỉ tiêu',
        'TSX001A_17': 'Chưa có kỳ dữ liệu trong dải đã chọn',
        'TSX001A_18': 'Chọn khoảng kỳ khác hoặc bỏ tắt "Chỉ hiện kỳ đã chứng thực".',
        'TSX001A_19': 'Không tải được chuỗi chỉ tiêu',
        'TSX001A_2': 'So sánh kỳ',
        'TSX001A_20': 'Đóng thẻ giải thích',
        'TSX001A_21': 'Không tải được thẻ giải thích',
        'TSX001A_22': 'Công thức',
        'TSX001A_23': 'Đầu vào',
        'TSX001A_24': 'Đang tải thẻ giải thích…',
        'TSX001A_25': 'Ghi chú',
        'TSX001A_26': 'Xem thẻ giải thích',
        'TSX001A_27': 'Số liệu mô phỏng theo contract backend',
        'TSX001A_28': 'Chỉ hiện kỳ đã chứng thực',
        'TSX001A_29': 'Từ kỳ',
        'TSX001A_3': 'Xuất dữ liệu',
        'TSX001A_30': 'Đến kỳ',
        'TSX001A_31': 'ROE',
        'TSX001A_32': 'ROIC',
        'TSX001A_33': 'Spread ROIC−WACC',
        'TSX001A_34': 'Altman Z″',
        'TSX001A_35': 'Đang tải dữ liệu…',
        'TSX001A_36': 'Kỳ thiếu pack dữ liệu',
        'TSX001A_37': 'Dữ liệu mô phỏng theo contract backend (fixture).',
        'TSX001A_38': 'Chỉ số này chưa có thẻ giải thích trong InsightStore',
        'TSX001A_39': '—',
        'TSX001A_4': 'Quy đổi đa tiền tệ',
        'TSX001A_40': 'Nguồn: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period · /api/v1/insight/explain (thẻ giải thích). Dữ liệu mô phỏng theo contract backend.',
        'TSX001A_41': 'Thử lại',
        'TSX001A_42': 'Vòng quay tài sản',
        'TSX001A_43': 'Đòn bẩy tài chính',
        'TSX001A_44': 'EVA',
        'TSX001A_45': 'Biên lợi nhuận ròng',
        'TSX001A_46': 'ROE',
        'TSX001A_47': 'ROIC',
        'TSX001A_48': 'Spread ROIC−WACC',
        'TSX001A_49': 'Altman Z″',
        'TSX001A_5': 'Nguồn: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period',
        'TSX001A_50': 'Diễn biến theo kỳ',
        'TSX001A_51': 'Thẻ giải thích chỉ tiêu',
        'TSX001A_52': 'Chỉ số chính',
        'TSX001A_53': 'Bảng chỉ tiêu theo kỳ',
        'TSX001A_54': 'Chuỗi chỉ tiêu theo kỳ: DuPont · ROIC · Spread · EVA · Altman Z',
        'TSX001A_55': 'Biểu đồ',
        'TSX001A_56': 'Ma trận chỉ tiêu',
        'TSX001A_57': 'Tổng quan',
        'TSX001A_58': 'Bảng',
        'TSX001A_59': 'Biến động theo kỳ',
        'TSX001A_6': 'Ma trận chỉ tiêu',
        'TSX001A_60': 'Workspace đa kỳ',
        'TSX001A_7': 'Xem biến động theo kỳ',
        'TSX001A_8': 'Chỉ tiêu khả dụng',
        'TSX001A_9': 'Chưa có chỉ tiêu khả dụng trong catalog'
    },
    en: {
        'TSX001A_1': 'Back to Overview',
        'TSX001A_10': 'Draft',
        'TSX001A_11': 'Certified',
        'TSX001A_12': 'ROE (%)',
        'TSX001A_13': 'ROIC (%)',
        'TSX001A_14': 'WACC (%)',
        'TSX001A_15': 'Open the detail workspace (value · history · inputs · formula · source) of this metric.',
        'TSX001A_16': 'Metric detail',
        'TSX001A_17': 'No period data in the selected range',
        'TSX001A_18': 'Pick another range or turn off "Certified periods only".',
        'TSX001A_19': 'Could not load the metric series',
        'TSX001A_2': 'Period comparison',
        'TSX001A_20': 'Close explain card',
        'TSX001A_21': 'Could not load the explain card',
        'TSX001A_22': 'Formula',
        'TSX001A_23': 'Inputs',
        'TSX001A_24': 'Loading explain card…',
        'TSX001A_25': 'Note',
        'TSX001A_26': 'Show explain card',
        'TSX001A_27': 'Simulated figures following the backend contract',
        'TSX001A_28': 'Certified periods only',
        'TSX001A_29': 'From period',
        'TSX001A_3': 'Export data',
        'TSX001A_30': 'To period',
        'TSX001A_31': 'ROE',
        'TSX001A_32': 'ROIC',
        'TSX001A_33': 'ROIC−WACC spread',
        'TSX001A_34': 'Altman Z″',
        'TSX001A_35': 'Loading metric series…',
        'TSX001A_36': 'Period has no data pack',
        'TSX001A_37': 'Simulated data following the backend contract (fixture).',
        'TSX001A_38': 'This metric has no explain card in InsightStore yet',
        'TSX001A_39': '—',
        'TSX001A_4': 'Multi-currency conversion',
        'TSX001A_40': 'Source: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period · /api/v1/insight/explain (explain cards). Data simulated per backend contract.',
        'TSX001A_41': 'Retry',
        'TSX001A_42': 'Asset turnover',
        'TSX001A_43': 'Financial leverage',
        'TSX001A_44': 'EVA',
        'TSX001A_45': 'Net profit margin',
        'TSX001A_46': 'ROE',
        'TSX001A_47': 'ROIC',
        'TSX001A_48': 'ROIC−WACC spread',
        'TSX001A_49': 'Altman Z″',
        'TSX001A_5': 'Source: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period',
        'TSX001A_50': 'Trend by period',
        'TSX001A_51': 'Metric explain card',
        'TSX001A_52': 'Key indicators',
        'TSX001A_53': 'Metric table by period',
        'TSX001A_54': 'Metric time series: DuPont · ROIC · Spread · EVA · Altman Z',
        'TSX001A_55': 'Chart',
        'TSX001A_56': 'Metric matrix',
        'TSX001A_57': 'Overview',
        'TSX001A_58': 'Table',
        'TSX001A_59': 'Period variance',
        'TSX001A_6': 'Metric matrix',
        'TSX001A_60': 'Multi-period workspace',
        'TSX001A_7': 'Show period variance',
        'TSX001A_8': 'Available metrics',
        'TSX001A_9': 'No available metric in the catalog'
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// Re-export tab i18n functions for matrix/variance tabs
export {t002, t002b}

// ============ State ============

export const screenState = ref<ScreenState>('INITIAL')
export const loadError = ref<string | null>(null)
export const periods = ref<InsightPeriodStatus[]>([])
export const dupontPoints = ref<DupontPoint[]>([])
export const roicPoints = ref<RoicPoint[]>([])
export const zscorePoints = ref<ZScorePoint[]>([])
export const catalog = ref<MetricCatalog | null>(null)
export const spine = ref<PeriodSpine | null>(null)
/** Danh mục nguồn ngoài — GET /api/v1/insight/sources (read-only, BR-TSX-018). */
export const sourceCatalog = ref<TsxSourceDescriptor[]>([])

export const fromPeriod = ref('')
export const toPeriod = ref('')
/** Mặc định hiện tất cả kỳ có dữ liệu. */
export const certifiedOnly = ref(false)

export const activeTab = ref<TabId>('overview')

export const explainCard = ref<ExplainCard | null>(null)
export const explainOpen = ref(false)
export const explainLoading = ref(false)
export const explainError = ref<string | null>(null)

export const fieldErrors = ref<FieldError[]>([])

/** Chiều cao/ngang lưới của biểu đồ SVG. */
export const CHART_WIDTH = 640
export const CHART_HEIGHT = 220
const CHART_PAD = 28

// ============ Computed ============

export const isLoading = computed((): boolean => screenState.value === 'LOADING')
export const isError = computed((): boolean => screenState.value === 'ERROR')

/** Chạy bằng fixture (mock) hay API thật — dùng để hiện notice nguồn dữ liệu. */
export const isMock = computed((): boolean => isTsxApiMock())

/** Kỳ có thể chọn — hợp nhất 2 nguồn: spine + insight. */
export const availablePeriods = computed<string[]>(() => {
    const ids = new Set<string>(spine.value?.availablePeriods ?? [])
    for (const p of periods.value) ids.add(p.periodId)
    return [...ids].sort(comparePeriodIds)
})

/** Danh sách kỳ sau khi áp dải + bộ lọc chứng thực (BR-TSX-005). */
export const visiblePeriods = computed<InsightPeriodStatus[]>(() =>
    periods.value
        .filter(p => (fromPeriod.value ? comparePeriodIds(p.periodId, fromPeriod.value) >= 0 : true))
        .filter(p => (toPeriod.value ? comparePeriodIds(p.periodId, toPeriod.value) <= 0 : true))
        .filter(p => p.readiness !== 'Trống')
        .filter(p => (certifiedOnly.value ? p.certStatus === 'Đã chốt' : true))
        .sort((a, b) => comparePeriodIds(a.periodId, b.periodId)),
)

export const orderedPeriodIds = computed<string[]>(() => visiblePeriods.value.map(p => p.periodId))

export const activeMetrics = computed(() => {
    const list = catalog.value?.metrics ?? []
    return list.filter(m => m.status === 'active')
})

export const isEmpty = computed(
    (): boolean => screenState.value === 'LOADED' && visiblePeriods.value.length === 0,
)

/** Tab hiện tại — đọc từ `?tab=` query param (mặc định 'overview'). */
export const tabFromQuery = computed<TabId>(() => {
    const q = currentQuery()
    const tab = q.tab
    if (tab === 'matrix' || tab === 'variance' || tab === 'overview') return tab
    return 'overview'
})

// Keep activeTab in sync with query param
export function syncTabFromQuery(): void {
    activeTab.value = tabFromQuery.value
}

/** Map periodId → giá trị của 1 trường, để dựng hàng chỉ tiêu. */
function pick<T extends {periodId: string}>(
    rows: T[],
    field: keyof T,
): Map<string, number | null> {
    const map = new Map<string, number | null>()
    for (const row of rows) {
        const value = row[field]
        map.set(row.periodId, typeof value === 'number' ? value : null)
    }
    return map
}

function buildRow(
    code: string,
    label: string,
    unit: MetricUnit,
    scale: number,
    map: Map<string, number | null>,
    explainCode: string,
): MetricRow {
    const values = orderedPeriodIds.value.map(id => map.get(id) ?? null)
    let latest: number | null = null
    for (let i = values.length - 1; i >= 0; i--) {
        if (values[i] !== null) {
            latest = values[i]
            break
        }
    }
    let deltaPct: number | null = null
    if (latest !== null) {
        const idx = values.lastIndexOf(latest)
        const prev = idx > 0 ? values[idx - 1] : null
        if (prev !== null && prev !== 0) {
            deltaPct = ((latest - prev) / Math.abs(prev)) * 100
        }
    }
    return {code, label, unit, scale, values, latest, deltaPct, explainCode}
}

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

export const metricRows = computed<MetricRow[]>(() => {
    const d = pick(dupontPoints.value, 'profitMargin')
    const a = pick(dupontPoints.value, 'assetTurnover')
    const e = pick(dupontPoints.value, 'equityMultiplier')
    const roe = pick(dupontPoints.value, 'roe')
    const roic = pick(roicPoints.value, 'roicPct')
    const spread = pick(roicPoints.value, 'spreadPct')
    const eva = pick(roicPoints.value, 'eva')
    const z = pick(zscorePoints.value, 'z')

    return [
        buildRow('#30.1', t('TSX001A_ROW_PROFIT_MARGIN'), '%', 100, d, ''),
        buildRow('#30.2', t('TSX001A_ROW_ASSET_TURNOVER'), 'x', 1, a, ''),
        buildRow('#30.3', t('TSX001A_ROW_EQUITY_MULTIPLIER'), 'x', 1, e, ''),
        buildRow('#30', t('TSX001A_ROW_ROE'), '%', 100, roe, '30'),
        buildRow('#234', t('TSX001A_ROW_ROIC'), '%', 1, roic, '234'),
        buildRow('#233', t('TSX001A_ROW_SPREAD'), '%', 1, spread, '233'),
        buildRow('#141', t('TSX001A_ROW_EVA'), 'money', 1, eva, '141'),
        buildRow('#257', t('TSX001A_ROW_ZSCORE'), 'score', 1, z, ''),
    ]
})

/** ── Ma trận heatmap (nội dung tab "Ma trận chỉ tiêu", từ TSX-002a) ── */

/** Dùng chung buildTsxMetricRows từ tsxSeries để có cells đầy đủ (status/reason/dataStatus). */
export const tsxMetricRows = computed<TsxMetricRow[]>(() =>
    buildTsxMetricRows({
        periodIds: orderedPeriodIds.value,
        dupont: dupontPoints.value,
        roic: roicPoints.value,
        zscore: zscorePoints.value,
        labels: ROW_LABELS,
    }),
)

/** Chuẩn hoá mức tô 0–3 trong từng dòng → MatrixRow[] cho heatmap. */
export const matrixRows = computed<MatrixRow[]>(() =>
    tsxMetricRows.value.map(row => {
        const valid = row.values.filter((v): v is number => v !== null)
        const min = valid.length ? Math.min(...valid) : 0
        const max = valid.length ? Math.max(...valid) : 0
        const span = max - min

        const cells: MatrixCell[] = row.cells.map((cell, idx) => {
            const value = row.values[idx]
            if (value === null) {
                return {
                    value: null,
                    level: 0,
                    missing: true,
                    status: cell.status,
                    reason: cell.reason,
                }
            }
            if (span === 0) {
                return {value, level: 2, missing: false, status: cell.status, reason: cell.reason}
            }
            const ratio = (value - min) / span
            const level: 0 | 1 | 2 | 3 = ratio < 0.25 ? 0 : ratio < 0.5 ? 1 : ratio < 0.75 ? 2 : 3
            return {value, level, missing: false, status: cell.status, reason: cell.reason}
        })

        return {
            code: row.code,
            label: row.label,
            unit: row.unit,
            cells,
            modelLabel: row.provenance?.label ?? null,
        }
    }),
)

export const certStatusByPeriod = computed<Map<string, string>>(
    () => new Map(visiblePeriods.value.map(p => [p.periodId, p.certStatus])),
)

/** ── Trạng thái dữ liệu ── */

export const dataStatusByPeriod = computed<Map<string, TsxDataStatus>>(
    () =>
        new Map(
            visiblePeriods.value.map(p => [
                p.periodId,
                (p.dataStatus ?? 'fixture') as TsxDataStatus,
            ]),
        ),
)

export const overallDataStatus = computed<TsxDataStatus>(() => {
    const statuses = [...dataStatusByPeriod.value.values()]
    if (statuses.length === 0) return 'empty'
    if (statuses.every(s => s === 'real')) return 'real'
    if (statuses.some(s => s === 'real')) return 'partial'
    if (statuses.some(s => s === 'partial')) return 'partial'
    if (statuses.every(s => s === 'empty')) return 'empty'
    return 'fixture'
})

export const dataStatusNotice = computed<string>(() => {
    switch (overallDataStatus.value) {
        case 'real':
            return t002('TSX002A_DATA_NOTICE_REAL')
        case 'partial':
            return t002('TSX002A_DATA_NOTICE_PARTIAL')
        case 'empty':
            return t002('TSX002A_DATA_NOTICE_EMPTY')
        default:
            return t002('TSX002A_DATA_NOTICE_FIXTURE')
    }
})

export function dataStatusLabel(status: TsxDataStatus | null): string {
    switch (status) {
        case 'real':
            return t002('TSX002A_DATA_REAL')
        case 'partial':
            return t002('TSX002A_DATA_PARTIAL')
        case 'empty':
            return t002('TSX002A_DATA_EMPTY')
        case 'fixture':
            return t002('TSX002A_DATA_FIXTURE')
        default:
            return '—'
    }
}

/** ── Lý do của ô không có giá trị ── */

const REASON_KEYS: Record<string, keyof typeof i18n002.vi> = {
    MISSING_INPUT: 'TSX002A_REASON_MISSING_INPUT',
    PACK_INCOMPLETE: 'TSX002A_REASON_PACK_INCOMPLETE',
    ZERO_DENOMINATOR: 'TSX002A_REASON_ZERO_DENOMINATOR',
    NOT_COMPARABLE: 'TSX002A_REASON_NOT_COMPARABLE',
    NEGATIVE_EQUITY: 'TSX002A_REASON_NEGATIVE_EQUITY',
    ZERO_EQUITY: 'TSX002A_REASON_ZERO_EQUITY',
    NON_POSITIVE_ASSETS: 'TSX002A_REASON_NON_POSITIVE_ASSETS',
    NON_POSITIVE_REVENUE: 'TSX002A_REASON_NON_POSITIVE_REVENUE',
    NEGATIVE_INVESTED_CAPITAL: 'TSX002A_REASON_NEGATIVE_INVESTED_CAPITAL',
    MISSING_EBIT: 'TSX002A_REASON_MISSING_EBIT',
    NO_WACC: 'TSX002A_REASON_NO_WACC',
}

export function reasonLabel(reason: string | null): string {
    if (!reason) return ''
    const key = REASON_KEYS[reason]
    return key ? t002(key) : reason
}

/** ── Vùng Altman ── */

const ZONE_KEYS: Record<string, keyof typeof i18n002.vi> = {
    SAFE: 'TSX002A_ZONE_SAFE',
    GREY: 'TSX002A_ZONE_GREY',
    DISTRESS: 'TSX002A_ZONE_DISTRESS',
    UNDEFINED: 'TSX002A_ZONE_UNDEFINED',
}

export const zoneByPeriod = computed<Map<string, string>>(
    () => new Map(zscorePoints.value.map(p => [p.periodId, p.zone ?? ''])),
)

/** Zone label cho tab Matrix (Altman Z″ tooltip) — dùng i18n TSX-002A. */
export function zoneLabelMatrix(zone: string | null): string {
    if (!zone) return t002('TSX002A_ZONE_UNDEFINED')
    const key = ZONE_KEYS[zone]
    return key ? t002(key) : zone
}

const PACK_LABELS: Record<PackProvenance['pack'], keyof typeof i18n002.vi> = {
    dupont: 'TSX002A_PACK_DUPONT',
    roic: 'TSX002A_PACK_ROIC',
    zscore: 'TSX002A_PACK_ZSCORE',
}

export const packProvenance = computed<PackProvenance[]>(() => {
    const byPack = new Map<PackProvenance['pack'], TsxModelProvenance | null>()
    for (const row of tsxMetricRows.value) {
        if (!byPack.has(row.pack)) byPack.set(row.pack, row.provenance ?? null)
    }
    return (['dupont', 'roic', 'zscore'] as PackProvenance['pack'][])
        .filter(pack => byPack.get(pack))
        .map(pack => {
            const prov = byPack.get(pack) as TsxModelProvenance
            return {
                pack,
                packLabel: t002(PACK_LABELS[pack]),
                modelId: prov.modelId ?? null,
                label: prov.label ?? null,
                formula: prov.formula ?? null,
                source: prov.source ?? null,
                scope: prov.scope ?? null,
                limitations: prov.limitations ?? null,
            }
        })
})

/** Nguồn dữ liệu của từng kỳ. */
export const periodSources = computed<PeriodSourceView[]>(() =>
    visiblePeriods.value.map(p => {
        const src = p.source ?? null
        return {
            periodId: p.periodId,
            sourceLabel: src?.sourceLabel ?? src?.sourceId ?? null,
            entityName: src?.entityName ?? null,
            filedAt: src?.filedAt ?? null,
            accountingStandard: src?.accountingStandard ?? null,
            currency: src?.currency ?? null,
            periodEnd: src?.periodEnd ?? null,
            dataStatus: (p.dataStatus ?? 'fixture') as TsxDataStatus,
        }
    }),
)

/** Danh mục nguồn ngoài. */
export const sourceCatalogView = computed<SourceCatalogView[]>(() =>
    sourceCatalog.value.map(s => ({
        sourceId: s.sourceId,
        label: s.label,
        taxonomy: s.taxonomy,
        accountingStandard: s.accountingStandard,
        currency: s.currency,
        periodGrain: s.periodGrain,
        sourceReference: s.sourceReference,
        licenseNote: s.licenseNote,
        limitations: s.limitations,
        requiredParams: s.requiredParams ?? [],
        mappedCodeCount: s.mappedCodes?.length ?? 0,
    })),
)

/** ── Biến động theo kỳ (nội dung tab "Biến động theo kỳ", từ TSX-002b) ── */

export const varianceRows = computed<VarianceRow[]>(() =>
    tsxMetricRows.value.map(row => {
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

export function fmtValue(value: number | null, unit: MetricUnit, scale = 1): string {
    if (value === null || !Number.isFinite(value)) return t('TSX001A_NO_VALUE')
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
    if (value === null || !Number.isFinite(value)) return t002b('TSX002B_NO_VALUE')
    const sign = value > 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
}

export function deltaClass(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return 'is-flat'
    if (value > 0) return 'is-up'
    if (value < 0) return 'is-down'
    return 'is-flat'
}

export function certLabel(certStatus: string): string {
    return certStatus === 'Đã chốt' ? t('TSX001A_CERT_FINAL') : t('TSX001A_CERT_DRAFT')
}

export function zoneLabel(zone: string | null): string {
    if (!zone) return ''
    switch (zone) {
        case 'An toàn': return 'An toàn'
        case 'Vùng xám': return 'Vùng xám'
        case 'Rủi ro': return 'Rủi ro'
        default: return zone
    }
}

/** Lớp badge theo trạng thái dữ liệu — dùng shared class `tsx-shared-data-badge is-*`. */
export function dataStatusBadgeClass(status: string | null): string {
    switch (status) {
        case 'real':
            return 'is-real'
        case 'fixture':
            return 'is-fixture'
        case 'partial':
            return 'is-partial'
        case 'empty':
            return 'is-empty'
        default:
            return ''
    }
}

/** Tooltip của 1 ô ma trận — lý do khi ô không có giá trị, vùng khi là dòng Z-score. */
export function cellTitle(rowCode: string, cell: MatrixCell, periodId: string): string | undefined {
    if (cell.value === null) {
        const reason = reasonLabel(cell.reason)
        return reason ? reason : t002('TSX002A_MISSING')
    }
    if (rowCode === '#257') {
        return zoneLabelMatrix(zoneByPeriod.value.get(periodId) ?? null)
    }
    return undefined
}

// ============ Validation ============

export function validateRange(): FieldError[] {
    const errors: FieldError[] = []
    if (fromPeriod.value && toPeriod.value && comparePeriodIds(fromPeriod.value, toPeriod.value) > 0) {
        errors.push({field: 'range', message: t('TSX001A_ERROR')})
    }
    return errors
}

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

// ============ getStateLabel ============

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX001A_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || t('TSX001A_ERROR')
    return ''
})

// ============ Latest period / KPI ============

/** Kỳ cuối có dữ liệu dùng cho KPI. */
export const latestPeriodId = computed<string | null>(() => {
    for (let i = orderedPeriodIds.value.length - 1; i >= 0; i--) {
        const id = orderedPeriodIds.value[i]
        if (dupontPoints.value.some(p => p.periodId === id && !p.missing)) return id
    }
    return orderedPeriodIds.value[orderedPeriodIds.value.length - 1] ?? null
})

function rowByCode(code: string): MetricRow | undefined {
    return metricRows.value.find(r => r.code === code)
}

export const kpiTiles = computed<KpiTile[]>(() => {
    const periodId = latestPeriodId.value
    const status = periods.value.find(p => p.periodId === periodId)
    const certStatus = status?.certStatus ?? '—'
    const zPoint = zscorePoints.value.find(p => p.periodId === periodId)

    const roe = rowByCode('#30')
    const roic = rowByCode('#234')
    const spread = rowByCode('#233')
    const z = rowByCode('#257')

    return [
        {
            key: 'roe',
            metricCode: '#30',
            label: t('TSX001A_KPI_ROE'),
            unit: '%',
            scale: roe?.scale ?? 1,
            value: roe?.latest ?? null,
            deltaPct: roe?.deltaPct ?? null,
            periodId,
            certStatus,
            explainCode: '30',
            zone: null,
        },
        {
            key: 'roic',
            metricCode: '#234',
            label: t('TSX001A_KPI_ROIC'),
            unit: '%',
            scale: roic?.scale ?? 1,
            value: roic?.latest ?? null,
            deltaPct: roic?.deltaPct ?? null,
            periodId,
            certStatus,
            explainCode: '234',
            zone: null,
        },
        {
            key: 'spread',
            metricCode: '#233',
            label: t('TSX001A_KPI_SPREAD'),
            unit: '%',
            scale: spread?.scale ?? 1,
            value: spread?.latest ?? null,
            deltaPct: spread?.deltaPct ?? null,
            periodId,
            certStatus,
            explainCode: '233',
            zone: null,
        },
        {
            key: 'zscore',
            metricCode: '#257',
            label: t('TSX001A_KPI_ZSCORE'),
            unit: 'score',
            scale: z?.scale ?? 1,
            value: z?.latest ?? null,
            deltaPct: z?.deltaPct ?? null,
            periodId,
            certStatus,
            explainCode: '',
            zone: zPoint?.vung ?? null,
        },
    ]
})

/** ── Chart ── */

function buildPath(values: (number | null)[]): {path: string; points: {x: number; y: number}[]} {
    const valid = values.filter((v): v is number => v !== null)
    if (valid.length === 0) return {path: '', points: []}

    const min = Math.min(...valid)
    const max = Math.max(...valid)
    const span = max - min || 1
    const stepX = values.length > 1 ? (CHART_WIDTH - CHART_PAD * 2) / (values.length - 1) : 0

    const points: {x: number; y: number}[] = []
    let path = ''
    let started = false

    values.forEach((v, i) => {
        if (v === null) {
            started = false
            return
        }
        const x = CHART_PAD + i * stepX
        const y = CHART_HEIGHT - CHART_PAD - ((v - min) / span) * (CHART_HEIGHT - CHART_PAD * 2)
        points.push({x, y})
        const seg = `${x.toFixed(2)} ${y.toFixed(2)}`
        path = started ? `${path} L ${seg}` : `M ${seg}`
        started = true
    })

    return {path, points}
}

export const chartSeries = computed<ChartSeries[]>(() => {
    const roe = pick(dupontPoints.value, 'roe')
    const roic = pick(roicPoints.value, 'roicPct')
    const wacc = pick(roicPoints.value, 'waccPct')

    const defs = [
        {key: 'roe', label: t('TSX001A_CHART_ROE'), color: '#2f6feb', map: roe, scale: 100},
        {key: 'roic', label: t('TSX001A_CHART_ROIC'), color: '#1f9d55', map: roic, scale: 1},
        {key: 'wacc', label: t('TSX001A_CHART_WACC'), color: '#d97706', map: wacc, scale: 1},
    ]

    return defs.map(d => {
        const values = orderedPeriodIds.value.map(id => {
            const raw = d.map.get(id)
            return raw === null || raw === undefined ? null : raw * d.scale
        })
        const {path, points} = buildPath(values)
        return {key: d.key, label: d.label, color: d.color, values, path, points}
    })
})

export const chartDomain = computed<{min: number; max: number}>(() => {
    const all = chartSeries.value.flatMap(s => s.values.filter((v): v is number => v !== null))
    if (all.length === 0) return {min: 0, max: 1}
    return {min: Math.min(...all), max: Math.max(...all)}
})

// ============ Actions ============

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    loadError.value = null
    explainError.value = null

    try {
        const [spineRes, periodRes, dupontRes, roicRes, zscoreRes, catalogRes, sourcesRes] =
            await Promise.all([
                getPeriodSpine(),
                getInsightPeriods(),
                getDupontRange({}),
                getRoicRange({}),
                getZScoreRange({}),
                getMetricCatalog(),
                getInsightSources().catch(() => []),
            ])

        spine.value = spineRes
        periods.value = periodRes
        dupontPoints.value = dupontRes
        roicPoints.value = roicRes
        zscorePoints.value = zscoreRes
        catalog.value = catalogRes
        sourceCatalog.value = sourcesRes

        const available = availablePeriods.value
        const range = applyRangeFromQuery(available)
        fromPeriod.value = range.from
        toPeriod.value = range.to

        syncTabFromQuery()

        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX001A_ERROR')
        screenState.value = 'ERROR'
    }
}

export function onFilterChange(): void {
    fieldErrors.value = validateRange()
}

export async function onRetry(): Promise<void> {
    await loadData()
}

export function setActiveTab(tab: TabId): void {
    activeTab.value = tab
}

export async function openExplain(explainCode: string): Promise<void> {
    if (!explainCode) {
        explainCard.value = null
        explainOpen.value = true
        explainError.value = t('TSX001A_NO_EXPLAIN')
        return
    }
    explainOpen.value = true
    explainLoading.value = true
    explainError.value = null
    explainCard.value = null
    try {
        explainCard.value = await getExplain({
            formulaCode: explainCode,
            periodId: latestPeriodId.value ?? undefined,
        })
    } catch {
        explainError.value = t('TSX001A_EXPLAIN_ERROR')
    } finally {
        explainLoading.value = false
    }
}

export function closeExplain(): void {
    explainOpen.value = false
    explainCard.value = null
    explainError.value = null
}

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

export function openMetricDetailFor(metricCode: string, periodId?: string): Promise<void> {
    return openMetricDetail(metricCode, periodId ?? latestPeriodId.value ?? undefined)
}
