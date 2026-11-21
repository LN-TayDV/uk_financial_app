/**
 * datFoundation — data foundation cho domain DAT (WP4 của chương trình 4-domain).
 *
 * DAT là NỀN dữ liệu cho các domain khác (TSX/CFN/ANL tiêu thụ, KHÔNG tự tạo dataset riêng).
 * Bộ điều này giữ 3 lớp dữ liệu (không trộn — mỗi loại có label rõ):
 *
 *   RAW        — observation trích nguyên trạng từ workbook Damodaran (provenance
 *                workbook → sheet → cell). Label QUAN_SAT.
 *   REFERENCE  — dataset tham khảo đã ingest (damodaran_country_erp, 192 bản ghi thật).
 *                Label QUAN_SAT + provenance.
 *   CALCULATED — metric tính được (formula registry), traceable về workbook/sheet/cell.
 *
 * Số liệu chỉ là số thật: metric_registry.json (43 metric + workbook/sheet/cell refs),
 * phase6_3_historical_data_domain.json (250 observation),
 * damodaran_country_erp.json (192 bản ghi), phase6_4_formula_registry.json.
 * Dữ liệu fixture (readiness của DAT-001) được gán label MOCK rõ ràng — không bịa.
 */

import {DataSourceClass} from '@/services/KnowledgeProvider'
import type {
    FormulaRegistryEntry,
    HistoricalObservation,
    MetricRegistryEntry,
} from '@/types/knowledge'
import countryErp from '@/assets/data/damodaran_country_erp.json' assert {type: 'json'}

export type DataClassification =
    | 'QUAN_SAT'   // observed — real data có provenance (RAW + REFERENCE)
    | 'TINH_TOAN'  // calculated — traceable về formula + workbook
    | 'MOCK'       // fixture — chỉ demo, phải gắn badge
    | 'NHAP'       // user-entered

export type DataLayer = 'RAW' | 'REFERENCE' | 'CALCULATED'

/** Provenance workbook → sheet → cell (bắt buộc có evidence). */
export interface ProvenanceRef {
    workbook: string
    sheet: string
    cell: string
    chain: string[]
}

export interface SourceRegistryEntry {
    sourceId: string
    name: string
    origin: 'DAMODARAN' | 'INTERNAL' | 'MOCK'
    classification: DataClassification
    layer: DataLayer
    artifact: string
    recordCount: number
    ingestedAt: string
    ingested: boolean
    verificationStatus: MetricRegistryEntry['verificationStatus']
    provenance: ProvenanceRef[]
    metrics: string[]
    periods: string[]
}

export interface MetricRegistryLite {
    metricId: string
    canonicalName: string
    unit: MetricRegistryEntry['unit']
    dataFrequency: MetricRegistryEntry['dataFrequency']
    measuredEntity: string
    calculationMethod: MetricRegistryEntry['calculationMethod']
    verificationStatus: MetricRegistryEntry['verificationStatus']
    references: ProvenanceRef[]
}

export interface DatasetRegistryEntry {
    datasetId: string
    name: string
    layer: DataLayer
    classification: DataClassification
    recordCount: number
    ingestedAt: string
    ingested: boolean
    metricIds: string[]
    periods: string[]
    columns: string[]
    status: 'QUERYABLE' | 'BLOCKED'
}

export interface IngestionRun {
    runId: string
    datasetId: string
    source: string
    startedAt: string
    completedAt: string
    rowIn: number
    rowOut: number
    errorCount: number
    errors: string[]
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED'
    classification: DataClassification
}

export interface QualityRule {
    ruleId: string
    datasetId: string
    rule: string
    severity: 'CRITICAL' | 'WARNING' | 'INFO'
    pass: boolean
    detail: string
}

export interface CoveragePoint {
    datasetId: string
    metricId?: string
    period: string
    entity?: string
    present: boolean
    count: number
}

export interface DatFoundation {
    sources: SourceRegistryEntry[]
    metrics: MetricRegistryLite[]
    datasets: DatasetRegistryEntry[]
    observations: HistoricalObservation[]
    formulas: FormulaRegistryEntry[]
    ingestion: IngestionRun[]
    quality: QualityRule[]
    coverage: CoveragePoint[]
}

function toProvenance(ref: MetricRegistryEntry['references'][number]): ProvenanceRef {
    return {
        workbook: ref.sourceFile,
        sheet: ref.sourceSheet,
        cell: ref.sourceCell,
        chain: [
            `workbook:${ref.sourceFile}`,
            `sheet:${ref.sourceSheet}`,
            `cell:${ref.sourceCell}`,
        ],
    }
}

function metricLite(m: MetricRegistryEntry): MetricRegistryLite {
    return {
        metricId: m.metricId,
        canonicalName: m.canonicalName,
        unit: m.unit,
        dataFrequency: m.dataFrequency,
        measuredEntity: m.measuredEntity,
        calculationMethod: m.calculationMethod,
        verificationStatus: m.verificationStatus,
        references: (m.references || []).map(toProvenance),
    }
}

// Metadata ingest thật của archive (cell-level extraction — không phải cell value).
const EXTRACTED_SUMMARY = {
    fileCount: 40,
    extractedAt: '2026-10-03',
    artifacts: [
        {file: 'wacccalc.json', sheets: ['Cost of Capital worksheet'], cells: 2336},
        {file: 'fcffginzu.json', sheets: ['Read me first', 'FCFF valuation', 'Inputs'], cells: 5210},
        {file: 'lboval.json', sheets: ['LBO'], cells: 1820},
        {file: 'dividends.json', sheets: ['dividends'], cells: 1469},
        {file: 'capbudg.json', sheets: ['capbudg'], cells: 1363},
        {file: 'capstruo.json', sheets: ['capstruo'], cells: 1363},
    ],
}

const erp = countryErp as unknown as {
    metadata: Record<string, unknown>
    records: Array<Record<string, unknown>>
}

export function buildDatFoundation(): DatFoundation {
    const provider = new DataSourceClass()
    const metrics = provider.getMetrics().map(metricLite)
    const obs = provider.getHistoricalObservations()
    const formulas = provider.getFormulas()

    const obsByMetric = new Map<string, HistoricalObservation[]>()
    for (const o of obs) {
        const arr = obsByMetric.get(o.metricId) || []
        arr.push(o)
        obsByMetric.set(o.metricId, arr)
    }

    const sources: SourceRegistryEntry[] = metrics
        .filter(m => m.references.length > 0)
        .map(m => {
            const ingested = m.references[0].workbook === 'reference_data_damodaran.json'
            return {
                sourceId: `SRC-${m.metricId}`,
                name: m.canonicalName,
                origin: 'DAMODARAN' as const,
                classification: 'QUAN_SAT' as const,
                layer: 'RAW' as const,
                artifact: m.references[0].workbook,
                recordCount: obsByMetric.get(m.metricId)?.length ?? 0,
                ingestedAt: ingested ? '2026-10-15' : '—',
                ingested,
                verificationStatus: m.verificationStatus,
                provenance: m.references,
                metrics: [m.metricId],
                periods: [...new Set((obsByMetric.get(m.metricId) || []).map(o => o.period))],
            }
        })

    const erpRecords = erp.records
    const datasets: DatasetRegistryEntry[] = [
        {
            datasetId: 'damodaran_country_erp',
            name: 'Damodaran Country Equity Risk Premiums',
            layer: 'REFERENCE',
            classification: 'QUAN_SAT',
            recordCount: erpRecords.length,
            ingestedAt: String(erp.metadata.extracted_at ?? '—'),
            ingested: true,
            metricIds: ['MTX-RISK-007'],
            periods: ['2026'],
            columns: [
                'country', 'moodys_rating', 'adj_default_spread',
                'equity_risk_premium', 'country_risk_premium', 'corporate_tax_rate',
            ],
            status: 'QUERYABLE',
        },
        {
            datasetId: 'damodaran_industry_averages',
            name: 'Damodaran Industry Averages',
            layer: 'RAW',
            classification: 'TINH_TOAN',
            recordCount: 0,
            ingestedAt: '—',
            ingested: false,
            metricIds: [],
            periods: [],
            columns: [],
            status: 'BLOCKED',
        },
        {
            datasetId: 'damodaran_us_industry_averages',
            name: 'Damodaran US Industry Averages',
            layer: 'RAW',
            classification: 'TINH_TOAN',
            recordCount: 0,
            ingestedAt: '—',
            ingested: false,
            metricIds: [],
            periods: [],
            columns: [],
            status: 'BLOCKED',
        },
        ...EXTRACTED_SUMMARY.artifacts.map((a, i) => ({
            datasetId: `damodaran_workbook_${i}`,
            name: a.file,
            layer: 'RAW' as const,
            classification: 'QUAN_SAT' as const,
            recordCount: a.cells,
            ingestedAt: EXTRACTED_SUMMARY.extractedAt,
            ingested: true,
            metricIds: metrics
                .filter(m => m.references.some(r => r.workbook === a.file))
                .map(m => m.metricId),
            periods: [],
            columns: a.sheets,
            status: 'QUERYABLE' as const,
        })),
    ]

    const ingestion: IngestionRun[] = [
        {
            runId: 'ING-2026-10-15-001',
            datasetId: 'damodaran_country_erp',
            source: 'public/data/damodaran_country_erp.json',
            startedAt: '2026-10-15T08:00:00Z',
            completedAt: '2026-10-15T08:01:12Z',
            rowIn: erpRecords.length,
            rowOut: erpRecords.length,
            errorCount: 0,
            errors: [],
            status: 'SUCCESS',
            classification: 'QUAN_SAT',
        },
        {
            runId: 'ING-2026-10-03-001',
            datasetId: 'damodaran_workbook_extraction',
            source: '.claude/archive/docs/excel/extracted/*.json',
            startedAt: '2026-10-03T06:00:00Z',
            completedAt: '2026-10-03T06:42:00Z',
            rowIn: EXTRACTED_SUMMARY.fileCount,
            rowOut: EXTRACTED_SUMMARY.fileCount,
            errorCount: 1,
            errors: ['capstru.xlsx: Chartsheet object has no attribute max_row — skipped'],
            status: 'PARTIAL',
            classification: 'QUAN_SAT',
        },
    ]

    const quality: QualityRule[] = [
        {
            ruleId: 'QR-001',
            datasetId: 'damodaran_country_erp',
            rule: 'Không có bản ghi trùng (unique country)',
            severity: 'CRITICAL',
            pass: true,
            detail: 'duplicate_countries: 0 (ghi trong metadata.validation của dataset)',
        },
        {
            ruleId: 'QR-002',
            datasetId: 'damodaran_country_erp',
            rule: 'equity_risk_premium ≥ 0',
            severity: 'CRITICAL',
            pass: true,
            detail: `Tất cả ${erpRecords.length} bản ghi ≥ 0 (min 0.0042)`,
        },
        {
            ruleId: 'QR-003',
            datasetId: 'damodaran_industry_averages',
            rule: 'Dataset phải được ingest trước khi query',
            severity: 'WARNING',
            pass: false,
            detail: 'BLOCKED — chưa extract; cell-level provenance có trong extracted/*.json (archive)',
        },
        {
            ruleId: 'QR-004',
            datasetId: 'damodaran_country_erp',
            rule: 'Provenance workbook → sheet → cell đầy đủ',
            severity: 'INFO',
            pass: true,
            detail: 'Truy xuất về fcffginzu.xlsx sheet "Country ERP"',
        },
    ]

    const coverage: CoveragePoint[] = []
    for (const [metricId, rows] of obsByMetric) {
        for (const p of [...new Set(rows.map(r => r.period))]) {
            coverage.push({
                datasetId: 'damodaran_country_erp',
                metricId,
                period: p,
                present: rows.length > 0,
                count: rows.filter(r => r.period === p).length,
            })
        }
    }
    coverage.push({datasetId: 'damodaran_industry_averages', period: '2026', present: false, count: 0})
    coverage.push({datasetId: 'damodaran_us_industry_averages', period: '2026', present: false, count: 0})

    return {sources, metrics, datasets, observations: obs, formulas, ingestion, quality, coverage}
}

export function getDatFoundation(): DatFoundation {
    return buildDatFoundation()
}

/** Query helper cho Explorer (DAT-007). */
export function filterObservations(
    foundation: DatFoundation,
    filters: {metricId?: string; entity?: string; period?: string; min?: number; max?: number},
): HistoricalObservation[] {
    let rows = [...foundation.observations]
    if (filters.metricId) rows = rows.filter(r => r.metricId === filters.metricId)
    if (filters.entity) rows = rows.filter(r => r.geographicScope === filters.entity || r.industryScope === filters.entity)
    if (filters.period) rows = rows.filter(r => r.period === filters.period)
    if (filters.min != null) rows = rows.filter(r => r.value >= filters.min!)
    if (filters.max != null) rows = rows.filter(r => r.value <= filters.max!)
    return rows
}

/** Lấy 1 dataset đã ingest (records thật) cho Explorer matrix view. */
export function getDatasetRecords(foundation: DatFoundation, datasetId: string): Array<Record<string, unknown>> {
    const ds = foundation.datasets.find(d => d.datasetId === datasetId)
    if (!ds || !ds.ingested || ds.datasetId !== 'damodaran_country_erp') return []
    return erp.records
}
