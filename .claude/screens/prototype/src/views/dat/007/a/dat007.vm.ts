import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'
import {
    buildDatFoundation,
    filterObservations,
    getDatasetRecords,
    type DatFoundation,
    type DataLayer,
    type DataClassification,
} from '@/services/datFoundation'
import type {HistoricalObservation} from '@/types/knowledge'

/**
 * DAT-007 — Historical Data Explorer (data foundation VIEW cho domain DAT, WP4).
 *
 * Thay thế stub "Country ERP" cũ bằng Explorer thật, truy vấn nền DAT (datFoundation):
 *  - Source / Dataset Registry (registry nguồn + tập dữ liệu, có provenance + layer + label)
 *  - Ingestion + import history (mỗi lần ingest log source/timestamp/rows/errors)
 *  - Data quality + coverage (rules + gaps theo period/entity/metric)
 *  - Observation explorer (matrix + time-series view), filter theo
 *    country/industry/entity/metric, truy xuất observation → workbook/sheet/cell
 *
 * Dữ liệu = số THẬT từ SoT (metric_registry 43, phase6_3 obs 250, country_erp 192).
 * FIXTURE (không bịa): readiness / load history của DAT-001 có label MOCK.
 */

export const i18n = {
    vi: {
        'DAT007A_1': 'Truy vấn dữ liệu lịch sử (Historical Data Explorer)',
        'DAT007A_10': 'Cell',
        'DAT007A_11': 'Phân loại',
        'DAT007A_12': 'Nhóm quan sát',
        'DAT007A_13': 'Trạng thái',
        'DAT007A_14': 'Số observation',
        'DAT007A_15': 'Kỳ phủ',
        'DAT007A_16': 'Quy tắc chất lượng',
        'DAT007A_17': 'Nặng',
        'DAT007A_18': 'Mở quan sát',
        'DAT007A_19': 'MOCK (fixture)',
        'DAT007A_2': 'Tất cả',
        'DAT007A_20': 'Đã ingest',
        'DAT007A_21': 'Chưa ingest',
        'DAT007A_22': 'Thời gian / series',
        'DAT007A_23': 'Metric',
        'DAT007A_24': 'Ma trận',
        'DAT007A_25': 'Quốc gia / ngành',
        'DAT007A_26': 'Kỳ',
        'DAT007A_27': 'Registry nguồn & tập dữ liệu',
        'DAT007A_28': 'Lịch sử ingest',
        'DAT007A_29': 'Chất lượng & độ phủ',
        'DAT007A_3': 'Lớp',
        'DAT007A_30': 'Danh sách observation',
        'DAT007A_4': 'Nguồn / dataset',
        'DAT007A_5': 'Hành động ingest',
        'DAT007A_6': 'Đã xảy ra lỗi',
        'DAT007A_7': 'Truy xuất (provenance)',
        'DAT007A_8': 'Workbook',
        'DAT007A_9': 'Sheet'
    },
    en: {
        'DAT007A_1': 'Historical Data Explorer',
        'DAT007A_10': 'Cell',
        'DAT007A_11': 'Classification',
        'DAT007A_12': 'Observation group',
        'DAT007A_13': 'Status',
        'DAT007A_14': 'Observations',
        'DAT007A_15': 'Periods covered',
        'DAT007A_16': 'Quality rules',
        'DAT007A_17': 'Severity',
        'DAT007A_18': 'Open observations',
        'DAT007A_19': 'MOCK (fixture)',
        'DAT007A_2': 'All',
        'DAT007A_20': 'Ingested',
        'DAT007A_21': 'Not ingested',
        'DAT007A_22': 'Time / series',
        'DAT007A_23': 'Metric',
        'DAT007A_24': 'Matrix',
        'DAT007A_25': 'Country / industry',
        'DAT007A_26': 'Period',
        'DAT007A_27': 'Source & dataset registry',
        'DAT007A_28': 'Ingestion history',
        'DAT007A_29': 'Quality & coverage',
        'DAT007A_3': 'Layer',
        'DAT007A_30': 'Observation list',
        'DAT007A_4': 'Source / dataset',
        'DAT007A_5': 'Ingest action',
        'DAT007A_6': 'Error occurred',
        'DAT007A_7': 'Provenance',
        'DAT007A_8': 'Workbook',
        'DAT007A_9': 'Sheet'
    },
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

// View mode
export type ViewMode = 'matrix' | 'time-series'

export const state = ref<ScreenState>('INITIAL')
export const activeView = ref<ViewMode>('matrix')

// Filters (Z-CMD)
export const metricFilter = ref<string>('')
export const entityFilter = ref<string>('')
export const periodFilter = ref<string>('')

// Foundation (built once from SoT)
let _foundation: DatFoundation | null = null
export function foundation(): DatFoundation {
    if (!_foundation) _foundation = buildDatFoundation()
    return _foundation
}

// Derived source/data lists
export const allMetrics = computed(() => foundation().metrics)
export const ingestedDatasets = computed(() =>
    foundation().datasets.filter(d => d.ingested),
)
export const sourceRegistry = computed(() => foundation().sources)
export const ingestionLog = computed(() => foundation().ingestion)
export const qualityRules = computed(() => foundation().quality)
export const coveragePoints = computed(() => foundation().coverage)

// Distinct filter options (from data, not invented)
export const metricOptions = computed(() =>
    [...new Set(foundation().metrics.map(m => m.metricId))].sort(),
)
export const entityOptions = computed(() => {
    const seen = new Set<string>()
    for (const o of foundation().observations) {
        if (o.geographicScope) seen.add(o.geographicScope)
        if (o.industryScope && o.industryScope !== 'ALL') seen.add(o.industryScope)
    }
    return [...seen].sort()
})
export const periodOptions = computed(() =>
    [...new Set(foundation().observations.map(o => o.period))].sort(),
)

// Observation list (filtered, capped for matrix view)
export const observations = computed<HistoricalObservation[]>(() =>
    filterObservations(foundation(), {
        metricId: metricFilter.value || undefined,
        entity: entityFilter.value || undefined,
        period: periodFilter.value || undefined,
    }),
)
export const visibleObservations = computed(() => observations.value.slice(0, 50))

export const observationCount = computed(() => observations.value.length)
export const totalObservations = computed(() => foundation().observations.length)

export const failedQualityCount = computed(
    () => foundation().quality.filter(q => !q.pass).length,
)
export const registryStatus = computed(() => {
    const f = foundation()
    const ingested = f.datasets.filter(d => d.ingested).length
    return `${ingested}/${f.datasets.length} dataset đã ingest`
})
export const certClass = computed(() =>
    failedQualityCount.value === 0 ? 'cert--certified' : 'cert--draft',
)

// Time-series buckets (by period) for the selected metric
export const seriesByPeriod = computed<Array<{period: string; value: number; count: number}>>(() => {
    const m = metricFilter.value || foundation().observations[0]?.metricId
    const rows = m
        ? filterObservations(foundation(), {metricId: m})
        : foundation().observations
    const byP = new Map<string, number[]>()
    for (const o of rows) {
        const arr = byP.get(o.period) || []
        arr.push(o.value)
        byP.set(o.period, arr)
    }
    return [...byP.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([period, vals]) => ({
            period,
            value: vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : 0,
            count: vals.length,
        }))
})

export const selectedDatasetRecords = computed<Array<Record<string, unknown>>>(() => {
    // Returns the real ERP dataset when a dataset is selected (matrix view)
    const ds = ingestedDatasets.value.find(d => d.datasetId === 'damodaran_country_erp')
    if (!ds) return []
    return getDatasetRecords(foundation(), ds.datasetId)
})

// Classification → label/color helper (label bắt buộc hiển thị)
export function classificationLabel(c: DataClassification): string {
    switch (c) {
        case 'QUAN_SAT': return 'QUAN_SAT'
        case 'TINH_TOAN': return 'TINH_TOAN'
        case 'MOCK': return 'MOCK'
        case 'NHAP': return 'NHAP'
    }
}
export function classificationClass(c: DataClassification): string {
    switch (c) {
        case 'QUAN_SAT': return 'badge--ok'
        case 'TINH_TOAN': return 'badge--calc'
        case 'MOCK': return 'badge--mock'
        case 'NHAP': return 'badge--input'
    }
}
export function layerClass(l: DataLayer): string {
    switch (l) {
        case 'RAW': return 'layer--raw'
        case 'REFERENCE': return 'layer--ref'
        case 'CALCULATED': return 'layer--calc'
    }
}

// Toast
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])
let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export async function loadExplorer() {
    state.value = 'LOADING'
    try {
        foundation()
        await new Promise(r => setTimeout(r, 350))
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast(t('DAT007_14'), true)
    }
}

export function resetFilters() {
    metricFilter.value = ''
    entityFilter.value = ''
    periodFilter.value = ''
}

export function openObservations(metricId: string) {
    metricFilter.value = metricId
    activeView.value = 'time-series'
    showToast(`${t('DAT007_25')}: ${metricId}`)
}
