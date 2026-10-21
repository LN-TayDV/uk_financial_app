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
 * ⚠ **Thiếu dữ liệu ≠ 0**: mỗi ô mang `status` + `reason` từ `metrics[...]` của backend.
 *   Ô không tính được hiển thị `—` kèm lý do — **không** hiển thị `0`.
 * ⚠ **Provenance bắt buộc**: mỗi pack (DuPont · ROIC · Altman) công bố mô hình, công thức,
 *   tài liệu gốc, phạm vi áp dụng và giới hạn diễn giải.
 * ⚠ **Trạng thái dữ liệu**: `real` (nguồn ngoài) · `fixture` (demo) · `partial` · `empty`.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1/T2/T8), §5 (BR-TSX-001..005)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.4
 */

import {computed, ref} from 'vue'
import {
    comparePeriodIds,
    getDupontRange,
    getInsightPeriods,
    getInsightSources,
    getPeriodSpine,
    getRoicRange,
    getZScoreRange,
    isTsxApiMock,
} from '@/services/tsxApi'
import type {
    DupontPoint,
    InsightPeriodStatus,
    PeriodSpine,
    RoicPoint,
    TsxDataStatus,
    TsxModelProvenance,
    TsxSourceDescriptor,
    ZScorePoint,
} from '@/services/tsxFixtures'
import {buildTsxMetricRows, applyRangeFromQuery, type TsxMetricRow} from '@/views/tsx/tsxSeries'
import {openMetricDetail} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export type HeatLevel = 0 | 1 | 2 | 3

export interface MatrixCell {
    value: number | null
    /** Mức tô đậm 0–3 (theo dòng). */
    level: HeatLevel
    missing: boolean
    /** 'OK' | 'NOT_APPLICABLE' | 'MISSING_INPUT' | 'ZERO_DENOMINATOR' — null nếu backend không gửi. */
    status: string | null
    /** Mã lý do ổn định — UI dịch theo mã, không theo chuỗi tự do. */
    reason: string | null
}

export interface MatrixRow {
    code: string
    label: string
    unit: string
    cells: MatrixCell[]
    /** Mô hình tính — hiển thị badge cạnh nhãn dòng. */
    modelLabel: string | null
}

/** Provenance của 1 pack (DuPont · ROIC · Altman) — hiển thị trong panel "Nguồn & công thức". */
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

/** Nguồn dữ liệu của 1 kỳ — hiển thị dưới header cột. */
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

/** 1 nguồn ngoài trong danh mục `GET /api/v1/insight/sources`. */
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
        TSX002A_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX002A_DETAIL_HINT: 'Mở workspace chi tiết của chỉ tiêu tại kỳ của ô đang bấm.',
        TSX002A_NO_VALUE: '—',
        TSX002A_EMPTY: 'Chưa có kỳ nào trong dải đã chọn',
        TSX002A_ACTION_VARIANCE: 'Xem biến động theo kỳ',
        TSX002A_ACTION_HINT: 'Nguồn: /api/v1/insight/dupont · roic · zscore',
        TSX002A_CERT_DRAFT: 'Nháp',
        TSX002A_CERT_FINAL: 'Đã chốt',
        // ── Provenance & trạng thái dữ liệu (mới) ──────────────────────────
        TSX002A_SECTION_PROVENANCE: 'Nguồn & công thức',
        TSX002A_SECTION_DATA_STATUS: 'Trạng thái dữ liệu',
        TSX002A_PROV_MODEL: 'Mô hình',
        TSX002A_PROV_FORMULA: 'Công thức',
        TSX002A_PROV_SOURCE: 'Tài liệu gốc',
        TSX002A_PROV_SCOPE: 'Phạm vi áp dụng',
        TSX002A_PROV_LIMITATIONS: 'Giới hạn diễn giải',
        TSX002A_PACK_DUPONT: 'DuPont',
        TSX002A_PACK_ROIC: 'ROIC · EVA',
        TSX002A_PACK_ZSCORE: 'Altman Z-score',
        TSX002A_DATA_REAL: 'Dữ liệu thật',
        TSX002A_DATA_FIXTURE: 'Dữ liệu mô phỏng',
        TSX002A_DATA_PARTIAL: 'Thiếu pack dữ liệu',
        TSX002A_DATA_EMPTY: 'Chưa có dữ liệu',
        TSX002A_DATA_NOTICE_REAL: 'Số liệu lấy từ nguồn ngoài đã xác minh (SEC EDGAR — XBRL company facts).',
        TSX002A_DATA_NOTICE_FIXTURE: 'Số liệu là **dữ liệu mô phỏng nội bộ** — không phải số liệu thật của doanh nghiệp.',
        TSX002A_DATA_NOTICE_PARTIAL: 'Một số kỳ thiếu pack dữ liệu bắt buộc — các ô liên quan hiển thị “—” kèm lý do.',
        TSX002A_DATA_NOTICE_EMPTY: 'Chưa có số liệu cho dải kỳ đang chọn.',
        TSX002A_SOURCE_OF_PERIOD: 'Nguồn của kỳ',
        TSX002A_SOURCE_ENTITY: 'Doanh nghiệp',
        TSX002A_SOURCE_FILED_AT: 'Ngày công bố',
        TSX002A_SOURCE_STANDARD: 'Chuẩn kế toán',
        TSX002A_SOURCE_CURRENCY: 'Đơn vị tiền tệ',
        TSX002A_SOURCE_PERIOD_END: 'Kỳ báo cáo',
        TSX002A_SECTION_SOURCE_CATALOG: 'Danh mục nguồn',
        TSX002A_SOURCE_CATALOG_PARAMS: 'Tham số bắt buộc',
        TSX002A_SOURCE_CATALOG_LIMITATIONS: 'Giới hạn của nguồn',
        TSX002A_SOURCE_CATALOG_LICENSE: 'Điều kiện sử dụng',
        TSX002A_SOURCE_CATALOG_MAPPED: 'Số mã chỉ tiêu đã ánh xạ',
        TSX002A_REASON_MISSING_INPUT: 'Thiếu dữ liệu đầu vào',
        TSX002A_REASON_PACK_INCOMPLETE: 'Kỳ thiếu pack dữ liệu bắt buộc',
        TSX002A_REASON_ZERO_DENOMINATOR: 'Mẫu số bằng 0 — không chia được',
        TSX002A_REASON_NOT_COMPARABLE: 'Không so sánh được',
        TSX002A_REASON_NEGATIVE_EQUITY: 'Vốn chủ âm — chỉ tiêu không áp dụng',
        TSX002A_REASON_ZERO_EQUITY: 'Vốn chủ bằng 0 — không chia được',
        TSX002A_REASON_NON_POSITIVE_ASSETS: 'Tổng tài sản không dương',
        TSX002A_REASON_NON_POSITIVE_REVENUE: 'Doanh thu không dương',
        TSX002A_REASON_NEGATIVE_INVESTED_CAPITAL: 'Vốn đầu tư không dương',
        TSX002A_REASON_MISSING_EBIT: 'Thiếu EBIT',
        TSX002A_REASON_NO_WACC: 'Chưa có tham số WACC',
        TSX002A_ZONE_SAFE: 'An toàn',
        TSX002A_ZONE_GREY: 'Cảnh báo',
        TSX002A_ZONE_DISTRESS: 'Nguy hiểm',
        TSX002A_ZONE_UNDEFINED: 'Chưa xác định',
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
        TSX002A_DETAIL_OPEN: 'Metric detail',
        TSX002A_DETAIL_HINT: 'Open the detail workspace of the metric for the clicked cell period.',
        TSX002A_NO_VALUE: '—',
        TSX002A_EMPTY: 'No period in the selected range',
        TSX002A_ACTION_VARIANCE: 'Show period variance',
        TSX002A_ACTION_HINT: 'Source: /api/v1/insight/dupont · roic · zscore',
        TSX002A_CERT_DRAFT: 'Draft',
        TSX002A_CERT_FINAL: 'Certified',
        // ── Provenance & data status (new) ─────────────────────────────────
        TSX002A_SECTION_PROVENANCE: 'Sources & formulas',
        TSX002A_SECTION_DATA_STATUS: 'Data status',
        TSX002A_PROV_MODEL: 'Model',
        TSX002A_PROV_FORMULA: 'Formula',
        TSX002A_PROV_SOURCE: 'Reference',
        TSX002A_PROV_SCOPE: 'Scope of application',
        TSX002A_PROV_LIMITATIONS: 'Interpretation limits',
        TSX002A_PACK_DUPONT: 'DuPont',
        TSX002A_PACK_ROIC: 'ROIC · EVA',
        TSX002A_PACK_ZSCORE: 'Altman Z-score',
        TSX002A_DATA_REAL: 'Real data',
        TSX002A_DATA_FIXTURE: 'Simulated data',
        TSX002A_DATA_PARTIAL: 'Missing data pack',
        TSX002A_DATA_EMPTY: 'No data',
        TSX002A_DATA_NOTICE_REAL: 'Figures come from a verified external source (SEC EDGAR — XBRL company facts).',
        TSX002A_DATA_NOTICE_FIXTURE: 'Figures are **internally simulated data** — not the company’s actual reported numbers.',
        TSX002A_DATA_NOTICE_PARTIAL: 'Some periods lack the mandatory data pack — the related cells show “—” with a reason.',
        TSX002A_DATA_NOTICE_EMPTY: 'No figures for the selected period range.',
        TSX002A_SOURCE_OF_PERIOD: 'Source of the period',
        TSX002A_SOURCE_ENTITY: 'Entity',
        TSX002A_SOURCE_FILED_AT: 'Filed on',
        TSX002A_SOURCE_STANDARD: 'Accounting standard',
        TSX002A_SOURCE_CURRENCY: 'Currency',
        TSX002A_SOURCE_PERIOD_END: 'Reporting period',
        TSX002A_SECTION_SOURCE_CATALOG: 'Source catalog',
        TSX002A_SOURCE_CATALOG_PARAMS: 'Required parameters',
        TSX002A_SOURCE_CATALOG_LIMITATIONS: 'Source limitations',
        TSX002A_SOURCE_CATALOG_LICENSE: 'Usage terms',
        TSX002A_SOURCE_CATALOG_MAPPED: 'Mapped metric codes',
        TSX002A_REASON_MISSING_INPUT: 'Missing input data',
        TSX002A_REASON_PACK_INCOMPLETE: 'Period lacks the mandatory data pack',
        TSX002A_REASON_ZERO_DENOMINATOR: 'Zero denominator — cannot divide',
        TSX002A_REASON_NOT_COMPARABLE: 'Not comparable',
        TSX002A_REASON_NEGATIVE_EQUITY: 'Negative equity — metric not applicable',
        TSX002A_REASON_ZERO_EQUITY: 'Zero equity — cannot divide',
        TSX002A_REASON_NON_POSITIVE_ASSETS: 'Total assets are not positive',
        TSX002A_REASON_NON_POSITIVE_REVENUE: 'Revenue is not positive',
        TSX002A_REASON_NEGATIVE_INVESTED_CAPITAL: 'Invested capital is not positive',
        TSX002A_REASON_MISSING_EBIT: 'Missing EBIT',
        TSX002A_REASON_NO_WACC: 'No WACC parameter available',
        TSX002A_ZONE_SAFE: 'Safe',
        TSX002A_ZONE_GREY: 'Grey',
        TSX002A_ZONE_DISTRESS: 'Distress',
        TSX002A_ZONE_UNDEFINED: 'Undefined',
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
/** Danh mục nguồn ngoài — `GET /api/v1/insight/sources` (read-only, BR-TSX-018). */
export const sourceCatalog = ref<TsxSourceDescriptor[]>([])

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

        const cells: MatrixCell[] = row.cells.map((cell, idx) => {
            const value = row.values[idx]
            if (value === null) {
                return {
                    value: null,
                    level: 0 as HeatLevel,
                    missing: true,
                    status: cell.status,
                    reason: cell.reason,
                }
            }
            if (span === 0) {
                return {value, level: 2 as HeatLevel, missing: false, status: cell.status, reason: cell.reason}
            }
            const ratio = (value - min) / span
            const level: HeatLevel = ratio < 0.25 ? 0 : ratio < 0.5 ? 1 : ratio < 0.75 ? 2 : 3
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

// ── Trạng thái dữ liệu ───────────────────────────────────────────────

/** `dataStatus` của từng kỳ trong dải đang xem. */
export const dataStatusByPeriod = computed<Map<string, TsxDataStatus>>(
    () =>
        new Map(
            visiblePeriods.value.map(p => [
                p.periodId,
                (p.dataStatus ?? 'fixture') as TsxDataStatus,
            ]),
        ),
)

/**
 * Trạng thái dữ liệu tổng thể của dải đang xem:
 * `real` (mọi kỳ từ nguồn ngoài) · `partial` (có kỳ thật) · `fixture` · `empty`.
 */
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
            return t('TSX002A_DATA_NOTICE_REAL')
        case 'partial':
            return t('TSX002A_DATA_NOTICE_PARTIAL')
        case 'empty':
            return t('TSX002A_DATA_NOTICE_EMPTY')
        default:
            return t('TSX002A_DATA_NOTICE_FIXTURE')
    }
})

export function dataStatusLabel(status: TsxDataStatus | null): string {
    switch (status) {
        case 'real':
            return t('TSX002A_DATA_REAL')
        case 'partial':
            return t('TSX002A_DATA_PARTIAL')
        case 'empty':
            return t('TSX002A_DATA_EMPTY')
        case 'fixture':
            return t('TSX002A_DATA_FIXTURE')
        default:
            return '—'
    }
}

// ── Lý do của ô không có giá trị ─────────────────────────────────────

const REASON_KEYS: Record<string, I18nKey> = {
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

/** Dịch mã lý do ổn định sang text — lý do lạ → trả nguyên mã (không đoán). */
export function reasonLabel(reason: string | null): string {
    if (!reason) return ''
    const key = REASON_KEYS[reason]
    return key ? t(key) : reason
}

// ── Vùng Altman ──────────────────────────────────────────────────────

const ZONE_KEYS: Record<string, I18nKey> = {
    SAFE: 'TSX002A_ZONE_SAFE',
    GREY: 'TSX002A_ZONE_GREY',
    DISTRESS: 'TSX002A_ZONE_DISTRESS',
    UNDEFINED: 'TSX002A_ZONE_UNDEFINED',
}

export const zoneByPeriod = computed<Map<string, string>>(
    () => new Map(zscorePoints.value.map(p => [p.periodId, p.zone])),
)

export function zoneLabel(zone: string | null): string {
    if (!zone) return t('TSX002A_ZONE_UNDEFINED')
    const key = ZONE_KEYS[zone]
    return key ? t(key) : zone
}

// ── Provenance ───────────────────────────────────────────────────────

const PACK_LABELS: Record<PackProvenance['pack'], I18nKey> = {
    dupont: 'TSX002A_PACK_DUPONT',
    roic: 'TSX002A_PACK_ROIC',
    zscore: 'TSX002A_PACK_ZSCORE',
}

/** Provenance của 3 pack — mỗi pack một thẻ công thức + nguồn + giới hạn. */
export const packProvenance = computed<PackProvenance[]>(() => {
    const byPack = new Map<PackProvenance['pack'], TsxModelProvenance | null>()
    for (const row of metricRows.value) {
        if (!byPack.has(row.pack)) byPack.set(row.pack, row.provenance ?? null)
    }
    return (['dupont', 'roic', 'zscore'] as PackProvenance['pack'][])
        .filter(pack => byPack.get(pack))
        .map(pack => {
            const prov = byPack.get(pack) as TsxModelProvenance
            return {
                pack,
                packLabel: t(PACK_LABELS[pack]),
                modelId: prov.modelId ?? null,
                label: prov.label ?? null,
                formula: prov.formula ?? null,
                source: prov.source ?? null,
                scope: prov.scope ?? null,
                limitations: prov.limitations ?? null,
            }
        })
})

/** Nguồn dữ liệu của từng kỳ (nguồn, ngày công bố, chuẩn kế toán, đơn vị). */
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

/**
 * Danh mục nguồn ngoài mà backend hỗ trợ — nêu nguồn, tham số bắt buộc và giới hạn.
 * Nguồn: `GET /api/v1/insight/sources`.
 */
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

/** Tooltip của 1 ô — nêu lý do khi ô không có giá trị, nêu vùng khi là dòng Z-score. */
export function cellTitle(rowCode: string, cell: MatrixCell, periodId: string): string | undefined {
    if (cell.value === null) {
        const reason = reasonLabel(cell.reason)
        return reason ? reason : t('TSX002A_MISSING')
    }
    if (rowCode === '#257') {
        return zoneLabel(zoneByPeriod.value.get(periodId) ?? null)
    }
    return undefined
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

        // Danh mục nguồn (read-only) — lỗi ở đây **không** làm hỏng màn.
        sourceCatalog.value = await getInsightSources().catch(() => [])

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

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

/**
 * Mở workspace chi tiết cho ô ma trận đang bấm (chỉ tiêu · kỳ).
 *
 * ⚠ Dùng **chung** state với 7 màn TSX còn lại (`tsxMetricDetailState`) ⇒ cùng một
 *   con số luôn hiển thị giống nhau ở mọi màn (một hợp đồng, một endpoint).
 */
export function openMetricDetailFor(metricCode: string, periodId?: string): Promise<void> {
    return openMetricDetail(metricCode, periodId || undefined)
}
