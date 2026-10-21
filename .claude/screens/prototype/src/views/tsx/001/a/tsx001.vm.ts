import {currentLang} from '@/composables/useLanguage'

/**
 * TSX001A ViewModel — Workspace đa kỳ (Multi-period workspace)
 *
 * Capability: T1 (catalog chỉ tiêu) · T2 (chuỗi chỉ tiêu theo kỳ) · T3 (period spine) · T4 (thẻ Explain) · T8 (cert status)
 * Contract:
 *   - `POST /api/v1/insight/periods`  → trạng thái kỳ (readiness · certStatus)
 *   - `POST /api/v1/insight/dupont`   → pack DuPont 3 yếu tố + ROE (#30)
 *   - `POST /api/v1/insight/roic`     → ROIC (#234) · Spread (#233) · EVA (#141)
 *   - `POST /api/v1/insight/zscore`   → Altman Z″ (#257) + vùng rủi ro
 *   - `POST /api/v1/insight/explain`  → thẻ giải thích chỉ tiêu
 *   - `POST /api/v1/formulas/catalog` → catalog chỉ tiêu (chỉ `active` được chọn)
 *   - `GET  /api/v1/sys/period`       → period spine (dùng chung SYS-105)
 *
 * ⚠ Không có endpoint `/api/v1/tsx` — màn này chỉ **tiêu thụ** contract có sẵn.
 * ⚠ DOMAIN_GAP-TSX-05/06: `insight/explain` chỉ có thẻ cho #30 · #234 · #233 · #141 · #11 · #12;
 *   các chỉ tiêu khác trả "Chưa có thẻ Explain". `stubApp` luôn = true.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1–T4, T8), §5 (BR-TSX-001..007, 017)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.1
 */

import {computed, ref} from 'vue'
import {
    comparePeriodIds,
    getDupontRange,
    getExplain,
    getInsightPeriods,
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
    ZScorePoint,
} from '@/services/tsxFixtures'
import {applyRangeFromQuery} from '@/views/tsx/tsxSeries'
import {openMetricDetail} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export type MetricUnit = '%' | 'x' | 'money' | 'score'

export interface MetricRow {
    /** Mã chỉ tiêu trong catalog (#30 · #234 · …). */
    code: string
    /** Nhãn hiển thị đã dịch. */
    label: string
    unit: MetricUnit
    /**
     * Hệ số quy đổi sang đơn vị hiển thị.
     * ⚠ Backend **không thống nhất thang đo**: `dupont.roe` và `dupont.profitMargin` là phân số,
     *    còn `roic.roicPct` / `roic.spreadPct` đã là phần trăm.
     *    → `scale = 100` cho nhóm phân số, `scale = 1` cho nhóm đã tính sẵn.
     */
    scale: number
    /** Giá trị theo `orderedPeriodIds` — `null` = kỳ thiếu pack (BR-TSX-004). */
    values: (number | null)[]
    /** Cột cuối có dữ liệu. */
    latest: number | null
    /** Δ% so kỳ trước — `null` khi mẫu số = 0 hoặc thiếu (BR-TSX-006). */
    deltaPct: number | null
    /** Mã công thức để gọi thẻ Explain (T4) — rỗng nếu chưa có thẻ. */
    explainCode: string
}

export interface KpiTile {
    key: string
    /** Mã chỉ tiêu trong registry (`#30` · `#234` · …) — dùng mở Metric Detail Workspace. */
    metricCode: string
    label: string
    unit: MetricUnit
    scale: number
    value: number | null
    deltaPct: number | null
    periodId: string | null
    certStatus: string
    explainCode: string
    /** Vùng rủi ro Z-score (nếu có). */
    zone: string | null
}

export interface ChartSeries {
    key: string
    label: string
    color: string
    values: (number | null)[]
    /** Đường SVG `d` — điểm `null` làm đứt đường, không nội suy. */
    path: string
    points: {x: number; y: number}[]
}

export interface FieldError {
    field: string
    message: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX001A_TITLE: 'Workspace đa kỳ',
        TSX001A_SUBTITLE: 'Chuỗi chỉ tiêu theo kỳ: DuPont · ROIC · Spread · EVA · Altman Z',
        TSX001A_LOADING: 'Đang tải dữ liệu…',
        TSX001A_ERROR: 'Không tải được chuỗi chỉ tiêu',
        TSX001A_RETRY: 'Thử lại',
        TSX001A_FILTER_FROM: 'Từ kỳ',
        TSX001A_FILTER_TO: 'Đến kỳ',
        TSX001A_FILTER_CERTIFIED_ONLY: 'Chỉ hiện kỳ đã chứng thực',
        TSX001A_ACTION_MATRIX: 'Ma trận chỉ tiêu',
        TSX001A_ACTION_COMPARE: 'So sánh kỳ',
        TSX001A_ACTION_EXPORT: 'Xuất dữ liệu',
        TSX001A_ACTION_FX: 'Quy đổi đa tiền tệ',
        TSX001A_SECTION_KPI: 'Chỉ số chính',
        TSX001A_SECTION_CHART: 'Diễn biến theo kỳ',
        TSX001A_SECTION_TABLE: 'Bảng chỉ tiêu theo kỳ',
        TSX001A_SECTION_EXPLAIN: 'Thẻ giải thích chỉ tiêu',
        TSX001A_KPI_ROE: 'ROE',
        TSX001A_KPI_ROIC: 'ROIC',
        TSX001A_KPI_SPREAD: 'Spread ROIC−WACC',
        TSX001A_KPI_ZSCORE: 'Altman Z″',
        TSX001A_ROW_PROFIT_MARGIN: 'Biên lợi nhuận ròng',
        TSX001A_ROW_ASSET_TURNOVER: 'Vòng quay tài sản',
        TSX001A_ROW_EQUITY_MULTIPLIER: 'Đòn bẩy tài chính',
        TSX001A_ROW_ROE: 'ROE',
        TSX001A_ROW_ROIC: 'ROIC',
        TSX001A_ROW_SPREAD: 'Spread ROIC−WACC',
        TSX001A_ROW_EVA: 'EVA',
        TSX001A_ROW_ZSCORE: 'Altman Z″',
        TSX001A_CHART_ROE: 'ROE (%)',
        TSX001A_CHART_ROIC: 'ROIC (%)',
        TSX001A_CHART_WACC: 'WACC (%)',
        TSX001A_CERT_DRAFT: 'Bản nháp',
        TSX001A_CERT_FINAL: 'Đã chốt',
        TSX001A_EMPTY: 'Chưa có kỳ dữ liệu trong dải đã chọn',
        TSX001A_EMPTY_HINT: 'Chọn khoảng kỳ khác hoặc bỏ tắt "Chỉ hiện kỳ đã chứng thực".',
        TSX001A_MISSING_VALUE: 'Kỳ thiếu pack dữ liệu',
        TSX001A_NO_VALUE: '—',
        TSX001A_EXPLAIN_OPEN: 'Xem thẻ giải thích',
        TSX001A_EXPLAIN_CLOSE: 'Đóng thẻ giải thích',
        TSX001A_EXPLAIN_LOADING: 'Đang tải thẻ giải thích…',
        TSX001A_EXPLAIN_ERROR: 'Không tải được thẻ giải thích',
        TSX001A_EXPLAIN_FORMULA: 'Công thức',
        TSX001A_EXPLAIN_INPUTS: 'Đầu vào',
        TSX001A_EXPLAIN_NOTE: 'Ghi chú',
        TSX001A_EXPLAIN_STUB: 'Số liệu mô phỏng theo contract backend',
        TSX001A_NO_EXPLAIN: 'Chỉ số này chưa có thẻ giải thích trong InsightStore',
        TSX001A_ACTION_HINT: 'Nguồn: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period',
        TSX001A_CATALOG_ACTIVE: 'Chỉ tiêu khả dụng',
        TSX001A_CATALOG_NONE: 'Chưa có chỉ tiêu khả dụng trong catalog',
        TSX001A_TAB_TABLE: 'Bảng',
        TSX001A_TAB_CHART: 'Biểu đồ',
        TSX001A_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX001A_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX001A_DETAIL_HINT: 'Mở workspace chi tiết (giá trị · lịch sử · đầu vào · công thức · nguồn) của chỉ tiêu này.',
    },
    en: {
        TSX001A_TITLE: 'Multi-period workspace',
        TSX001A_SUBTITLE: 'Metric time series: DuPont · ROIC · Spread · EVA · Altman Z',
        TSX001A_LOADING: 'Loading metric series…',
        TSX001A_ERROR: 'Could not load the metric series',
        TSX001A_RETRY: 'Retry',
        TSX001A_FILTER_FROM: 'From period',
        TSX001A_FILTER_TO: 'To period',
        TSX001A_FILTER_CERTIFIED_ONLY: 'Certified periods only',
        TSX001A_ACTION_MATRIX: 'Metric matrix',
        TSX001A_ACTION_COMPARE: 'Period comparison',
        TSX001A_ACTION_EXPORT: 'Export data',
        TSX001A_ACTION_FX: 'Multi-currency conversion',
        TSX001A_SECTION_KPI: 'Key indicators',
        TSX001A_SECTION_CHART: 'Trend by period',
        TSX001A_SECTION_TABLE: 'Metric table by period',
        TSX001A_SECTION_EXPLAIN: 'Metric explain card',
        TSX001A_KPI_ROE: 'ROE',
        TSX001A_KPI_ROIC: 'ROIC',
        TSX001A_KPI_SPREAD: 'ROIC−WACC spread',
        TSX001A_KPI_ZSCORE: 'Altman Z″',
        TSX001A_ROW_PROFIT_MARGIN: 'Net profit margin',
        TSX001A_ROW_ASSET_TURNOVER: 'Asset turnover',
        TSX001A_ROW_EQUITY_MULTIPLIER: 'Financial leverage',
        TSX001A_ROW_ROE: 'ROE',
        TSX001A_ROW_ROIC: 'ROIC',
        TSX001A_ROW_SPREAD: 'ROIC−WACC spread',
        TSX001A_ROW_EVA: 'EVA',
        TSX001A_ROW_ZSCORE: 'Altman Z″',
        TSX001A_CHART_ROE: 'ROE (%)',
        TSX001A_CHART_ROIC: 'ROIC (%)',
        TSX001A_CHART_WACC: 'WACC (%)',
        TSX001A_CERT_DRAFT: 'Draft',
        TSX001A_CERT_FINAL: 'Certified',
        TSX001A_EMPTY: 'No period data in the selected range',
        TSX001A_EMPTY_HINT: 'Pick another range or turn off "Certified periods only".',
        TSX001A_MISSING_VALUE: 'Period has no data pack',
        TSX001A_NO_VALUE: '—',
        TSX001A_EXPLAIN_OPEN: 'Show explain card',
        TSX001A_EXPLAIN_CLOSE: 'Close explain card',
        TSX001A_EXPLAIN_LOADING: 'Loading explain card…',
        TSX001A_EXPLAIN_ERROR: 'Could not load the explain card',
        TSX001A_EXPLAIN_FORMULA: 'Formula',
        TSX001A_EXPLAIN_INPUTS: 'Inputs',
        TSX001A_EXPLAIN_NOTE: 'Note',
        TSX001A_EXPLAIN_STUB: 'Simulated figures following the backend contract',
        TSX001A_NO_EXPLAIN: 'This metric has no explain card in InsightStore yet',
        TSX001A_ACTION_HINT: 'Source: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period',
        TSX001A_CATALOG_ACTIVE: 'Available metrics',
        TSX001A_CATALOG_NONE: 'No available metric in the catalog',
        TSX001A_TAB_TABLE: 'Table',
        TSX001A_TAB_CHART: 'Chart',
        TSX001A_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX001A_DETAIL_OPEN: 'Metric detail',
        TSX001A_DETAIL_HINT: 'Open the detail workspace (value · history · inputs · formula · source) of this metric.',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const screenState = ref<ScreenState>('INITIAL')
export const loadError = ref<string | null>(null)
export const periods = ref<InsightPeriodStatus[]>([])
export const dupontPoints = ref<DupontPoint[]>([])
export const roicPoints = ref<RoicPoint[]>([])
export const zscorePoints = ref<ZScorePoint[]>([])
export const catalog = ref<MetricCatalog | null>(null)
export const spine = ref<PeriodSpine | null>(null)

export const fromPeriod = ref('')
export const toPeriod = ref('')
/**
 * Mặc định **hiện tất cả** kỳ có dữ liệu.
 * ⚠ BR-TSX-005 (SHOULD) — kỳ `certStatus ≠ 'Đã chốt'` LUÔN mang badge "Nháp" và
 *   không được dùng làm số liệu chốt; bộ lọc "chỉ kỳ đã chứng thực" là tùy chọn.
 */
export const certifiedOnly = ref(false)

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

/**
 * Kỳ có thể chọn — **hợp nhất** 2 nguồn:
 *   - `sys/period.availablePeriods` (period spine)
 *   - `insight/periods` (kỳ có dữ liệu chỉ tiêu)
 * ⚠ DOMAIN_GAP-TSX-09 — 2 nguồn lệch nhau (spine 4 kỳ · insight 8 kỳ) nên phải hợp nhất.
 */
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
        // Kỳ "Trống" = chưa có dữ liệu nào → không hiển thị trong chuỗi.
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
    // BR-TSX-006 — Δ% kỳ trước, mẫu số 0 hoặc thiếu → null.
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
        // Biên LN ròng & ROE: backend trả **phân số** → scale 100
        buildRow('#30.1', t('TSX001A_ROW_PROFIT_MARGIN'), '%', 100, d, ''),
        buildRow('#30.2', t('TSX001A_ROW_ASSET_TURNOVER'), 'x', 1, a, ''),
        buildRow('#30.3', t('TSX001A_ROW_EQUITY_MULTIPLIER'), 'x', 1, e, ''),
        buildRow('#30', t('TSX001A_ROW_ROE'), '%', 100, roe, '30'),
        // ROIC / Spread: backend đã nhân 100 → scale 1
        buildRow('#234', t('TSX001A_ROW_ROIC'), '%', 1, roic, '234'),
        buildRow('#233', t('TSX001A_ROW_SPREAD'), '%', 1, spread, '233'),
        buildRow('#141', t('TSX001A_ROW_EVA'), 'money', 1, eva, '141'),
        buildRow('#257', t('TSX001A_ROW_ZSCORE'), 'score', 1, z, ''),
    ]
})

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

/** Dựng đường SVG — điểm `null` làm đứt đường (không nội suy). */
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
        // ROE #30 là phân số → nhân 100 để cùng thang với ROIC/WACC (đã là %)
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

/** Khoảng giá trị để dựng trục Y. */
export const chartDomain = computed<{min: number; max: number}>(() => {
    const all = chartSeries.value.flatMap(s => s.values.filter((v): v is number => v !== null))
    if (all.length === 0) return {min: 0, max: 1}
    return {min: Math.min(...all), max: Math.max(...all)}
})

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX001A_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || t('TSX001A_ERROR')
    return ''
})

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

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
    if (value === null || !Number.isFinite(value)) return t('TSX001A_NO_VALUE')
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

// ============ Validation ============

export function validateRange(): FieldError[] {
    const errors: FieldError[] = []
    if (fromPeriod.value && toPeriod.value && comparePeriodIds(fromPeriod.value, toPeriod.value) > 0) {
        errors.push({field: 'range', message: t('TSX001A_ERROR')})
    }
    return errors
}

// ============ Actions ============

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    loadError.value = null
    explainError.value = null

    try {
        const [spineRes, periodRes, dupontRes, roicRes, zscoreRes, catalogRes] = await Promise.all([
            getPeriodSpine(),
            getInsightPeriods(),
            getDupontRange({}),
            getRoicRange({}),
            getZScoreRange({}),
            getMetricCatalog(),
        ])

        spine.value = spineRes
        periods.value = periodRes
        dupontPoints.value = dupontRes
        roicPoints.value = roicRes
        zscorePoints.value = zscoreRes
        catalog.value = catalogRes

        const available = availablePeriods.value
        // Deep-link: `?from=&to=` — ưu tiên giá trị trong URL, không có thì lấy toàn dải.
        const range = applyRangeFromQuery(available)
        fromPeriod.value = range.from
        toPeriod.value = range.to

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

/**
 * Mở workspace chi tiết cho 1 chỉ tiêu của màn này.
 *
 * ⚠ Dùng **chung** state với 7 màn TSX còn lại (`tsxMetricDetailState`) ⇒ cùng một
 *   con số luôn hiển thị giống nhau ở mọi màn (một hợp đồng, một endpoint).
 */
export function openMetricDetailFor(metricCode: string, periodId?: string): Promise<void> {
    return openMetricDetail(metricCode, periodId ?? latestPeriodId.value ?? undefined)
}
