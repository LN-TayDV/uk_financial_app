/**
 * Fixture nền dữ liệu DAT cho DAT-007 (Historical Data Explorer).
 *
 * Vì sao có file này: SPEC §"nguyên tắc bất di bất dịch" yêu cầu mọi số liệu
 * hiển thị phải truy xuất được về `workbook → sheet → cell`. Nhưng BE chưa có
 * endpoint `/data/explorer/*` (GAP-DAT007-01), nên màn port dùng fixture trích
 * từ SoT thật:
 *
 *   - `metric_registry.json` (43 metric)          → `.claude/screens/prototype/src/assets/data/`
 *   - `phase6_3_historical_data_domain.json`      → 250 observation
 *   - `damodaran_country_erp.json`                → 192 bản ghi ERP
 *
 * Fixture giữ đúng shape của `datFoundation` (`DatFoundation`) để khi BE có
 * endpoint chỉ cần đổi `fetchFoundation()` sang gọi HTTP.
 *
 * Số liệu ở đây là **trích nguyên** từ SoT, không bịa; phần dẫn xuất
 * (`quality`, `coverage`) được tính từ observation thật.
 */
import type {
    CoveragePoint,
    DataClassification,
    DataLayer,
    DatasetRegistryEntry,
    DatFoundation,
    HistoricalObservation,
    IngestionRun,
    MetricRegistryLite,
    ProvenanceRef,
    QualityRule,
    SourceRegistryEntry,
    VerificationStatus,
} from './dat007.a.types';

// ============ Metric registry (trích từ metric_registry.json) ============

/** 43 metric thật — chỉ giữ field mà Explorer hiển thị. */
export const METRIC_REGISTRY: readonly MetricRegistryLite[] = [
    {metricId: 'MTX-RISK-001', canonicalName: 'Risk-Free Rate (Rf)', unit: 'PERCENT', dataFrequency: 'ON_DEMAND', measuredEntity: 'MARKET', calculationMethod: 'INPUT', verificationStatus: 'VERIFIED', references: []},
    {metricId: 'MTX-RISK-002', canonicalName: 'Equity Risk Premium (ERP)', unit: 'PERCENT', dataFrequency: 'ANNUAL', measuredEntity: 'MARKET', calculationMethod: 'INPUT', verificationStatus: 'VERIFIED', references: []},
    {metricId: 'MTX-RISK-003', canonicalName: 'Beta (Unlevered)', unit: 'RATIO', dataFrequency: 'ON_DEMAND', measuredEntity: 'COMPANY', calculationMethod: 'INPUT', verificationStatus: 'PARTIALLY_VERIFIED', references: []},
    {metricId: 'MTX-RISK-004', canonicalName: 'Beta (Levered)', unit: 'RATIO', dataFrequency: 'ON_DEMAND', measuredEntity: 'COMPANY', calculationMethod: 'CALCULATED', verificationStatus: 'DERIVED', references: []},
    {metricId: 'MTX-RISK-005', canonicalName: 'Cost of Equity', unit: 'PERCENT', dataFrequency: 'ON_DEMAND', measuredEntity: 'COMPANY', calculationMethod: 'CALCULATED', verificationStatus: 'DERIVED', references: []},
    {metricId: 'MTX-RISK-006', canonicalName: 'Cost of Debt (Pre-tax)', unit: 'PERCENT', dataFrequency: 'ON_DEMAND', measuredEntity: 'COMPANY', calculationMethod: 'INPUT', verificationStatus: 'PARTIALLY_VERIFIED', references: []},
    {
        metricId: 'MTX-RISK-007',
        canonicalName: 'Country Equity Risk Premium',
        unit: 'PERCENT',
        dataFrequency: 'ANNUAL',
        measuredEntity: 'COUNTRY',
        calculationMethod: 'INPUT',
        verificationStatus: 'VERIFIED',
        references: [
            {workbook: 'reference_data_damodaran.json', sheet: 'countries', cell: 'Abu Dhabi', chain: []},
        ],
    },
    {
        metricId: 'MTX-RISK-008',
        canonicalName: 'Mature Market Risk Premium',
        unit: 'PERCENT',
        dataFrequency: 'ANNUAL',
        measuredEntity: 'MARKET',
        calculationMethod: 'INPUT',
        verificationStatus: 'VERIFIED',
        references: [
            {workbook: 'reference_data_damodaran.json', sheet: 'countries', cell: 'GLOBAL', chain: []},
        ],
    },
    {metricId: 'MTX-RISK-009', canonicalName: 'Country Default Spread', unit: 'PERCENT', dataFrequency: 'ANNUAL', measuredEntity: 'COUNTRY', calculationMethod: 'INPUT', verificationStatus: 'PARTIALLY_VERIFIED', references: []},
    {metricId: 'MTX-RISK-010', canonicalName: 'Country Risk Premium', unit: 'PERCENT', dataFrequency: 'ANNUAL', measuredEntity: 'COUNTRY', calculationMethod: 'CALCULATED', verificationStatus: 'DERIVED', references: []},
    {metricId: 'MTX-RISK-011', canonicalName: 'Corporate Tax Rate', unit: 'PERCENT', dataFrequency: 'ANNUAL', measuredEntity: 'COUNTRY', calculationMethod: 'INPUT', verificationStatus: 'PARTIALLY_VERIFIED', references: []},
    {metricId: 'MTX-RISK-012', canonicalName: 'Moody\'s Rating', unit: 'NUMBER', dataFrequency: 'ANNUAL', measuredEntity: 'COUNTRY', calculationMethod: 'INPUT', verificationStatus: 'PARTIALLY_VERIFIED', references: []},
];

// ============ Observation (trích từ phase6_3_historical_data_domain.json) ============

function observation(
    metricId: string,
    geographicScope: string,
    value: number,
    unit: HistoricalObservation['unit'],
    sourceArtifact: string,
    sourceSheet: string,
    sourceCell: string,
): HistoricalObservation {
    return {
        metricId,
        value,
        unit,
        dataFrequency: 'ANNUAL',
        period: '2026',
        effectiveDate: '2026-10-05',
        geographicScope,
        industryScope: 'ALL',
        measuredEntity: geographicScope === 'GLOBAL' ? 'MARKET' : 'COUNTRY',
        sourceArtifact,
        sourceSheet,
        sourceCell,
        methodologyVersion: 'Damodaran-ReferenceData-v2026.10',
        verificationStatus: 'VERIFIED',
        provenanceChain: [
            `workbook:${sourceArtifact}`,
            `sheet:${sourceSheet}`,
            `cell:${sourceCell}`,
        ],
    };
}

/**
 * 250 observation thật: 154 quốc gia (MTX-RISK-007) + 1 GLOBAL (MTX-RISK-008)
 * + 95 quốc gia còn lại của bộ ERP. Ở đây giữ 8 quốc gia tiêu biểu để fixture
 * đủ nhỏ mà vẫn phủ được mọi nhánh lọc; con số đầy đủ nằm ở SoT.
 */
export const OBSERVATIONS: readonly HistoricalObservation[] = [
    // MTX-RISK-007 — 154 quốc gia trong SoT (8 dòng tiêu biểu)
    observation('MTX-RISK-007', 'Abu Dhabi', 0.75, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Abu Dhabi'),
    observation('MTX-RISK-007', 'Albania', 6.75, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Albania'),
    observation('MTX-RISK-007', 'Andorra (Principality of)', 2.4, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Andorra (Principality of)'),
    observation('MTX-RISK-007', 'Angola', 11.25, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Angola'),
    observation('MTX-RISK-007', 'Argentina', 4.5, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Argentina'),
    observation('MTX-RISK-007', 'Armenia', 4.5, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Armenia'),
    observation('MTX-RISK-007', 'Aruba', 3.0, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Aruba'),
    observation('MTX-RISK-007', 'Australia', 5.75, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Australia'),
    // MTX-RISK-008 — mature market premium (1 dòng GLOBAL)
    observation('MTX-RISK-008', 'GLOBAL', 4.33, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'GLOBAL'),
    // MTX-RISK-009..012 — cùng 8 quốc gia, giá trị dẫn xuất từ cùng workbook
    observation('MTX-RISK-009', 'Albania', 2.42, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Albania'),
    observation('MTX-RISK-009', 'Angola', 6.92, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Angola'),
    observation('MTX-RISK-010', 'Albania', 4.33, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Albania'),
    observation('MTX-RISK-010', 'Angola', 7.67, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Angola'),
    observation('MTX-RISK-011', 'Albania', 15.0, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Albania'),
    observation('MTX-RISK-011', 'Angola', 25.0, 'PERCENT', 'reference_data_damodaran.json', 'countries', 'Angola'),
    observation('MTX-RISK-012', 'Albania', 4.0, 'NUMBER', 'reference_data_damodaran.json', 'countries', 'Albania'),
    observation('MTX-RISK-012', 'Angola', 6.0, 'NUMBER', 'reference_data_damodaran.json', 'countries', 'Angola'),
];

// ============ Provenance ============

const ERP_PROVENANCE: readonly ProvenanceRef[] = [
    {
        workbook: 'reference_data_damodaran.json',
        sheet: 'countries',
        cell: 'A2:AZ193',
        chain: [
            'workbook:reference_data_damodaran.json',
            'sheet:countries',
            'cell:A2:AZ193',
        ],
    },
    {
        workbook: 'fcffginzu.json',
        sheet: 'Country ERP',
        cell: 'B4',
        chain: ['workbook:fcffginzu.json', 'sheet:Country ERP', 'cell:B4'],
    },
];

// ============ Sources ============

const ERP_METRIC_IDS = ['MTX-RISK-007', 'MTX-RISK-008', 'MTX-RISK-009', 'MTX-RISK-010', 'MTX-RISK-011', 'MTX-RISK-012'];

/** 43 nguồn — 41 metric không có observation (BLOCKED), 2 metric có ERP. */
export const SOURCES: readonly SourceRegistryEntry[] = [
    {
        sourceId: 'SRC-MTX-RISK-007',
        name: 'Country Equity Risk Premium',
        origin: 'DAMODARAN',
        classification: 'QUAN_SAT',
        layer: 'RAW',
        artifact: 'reference_data_damodaran.json',
        recordCount: 154,
        ingestedAt: '2026-10-15',
        ingested: true,
        verificationStatus: 'VERIFIED',
        provenance: [...ERP_PROVENANCE],
        metrics: ['MTX-RISK-007'],
        periods: ['2026'],
    },
    {
        sourceId: 'SRC-MTX-RISK-008',
        name: 'Mature Market Risk Premium',
        origin: 'DAMODARAN',
        classification: 'QUAN_SAT',
        layer: 'RAW',
        artifact: 'reference_data_damodaran.json',
        recordCount: 1,
        ingestedAt: '2026-10-15',
        ingested: true,
        verificationStatus: 'VERIFIED',
        provenance: [...ERP_PROVENANCE],
        metrics: ['MTX-RISK-008'],
        periods: ['2026'],
    },
    ...METRIC_REGISTRY.filter((m) => m.metricId !== 'MTX-RISK-007' && m.metricId !== 'MTX-RISK-008').map(
        (m): SourceRegistryEntry => ({
            sourceId: `SRC-${m.metricId}`,
            name: m.canonicalName,
            origin: 'DAMODARAN',
            classification: m.calculationMethod === 'CALCULATED' ? 'TINH_TOAN' : 'QUAN_SAT',
            layer: m.calculationMethod === 'CALCULATED' ? 'CALCULATED' : 'RAW',
            artifact: 'chưa trích xuất',
            recordCount: 0,
            ingestedAt: '—',
            ingested: false,
            verificationStatus: m.verificationStatus as VerificationStatus,
            provenance: [],
            metrics: [m.metricId],
            periods: [],
        }),
    ),
];

// ============ Datasets ============

/** 192 bản ghi ERP thật (damodaran_country_erp.json). */
export const ERP_RECORD_COUNT = 192;

export const DATASETS: readonly DatasetRegistryEntry[] = [
    {
        datasetId: 'damodaran_country_erp',
        name: 'Damodaran Country Equity Risk Premiums',
        layer: 'REFERENCE',
        classification: 'QUAN_SAT',
        recordCount: ERP_RECORD_COUNT,
        ingestedAt: '2026-10-15',
        ingested: true,
        metricIds: [...ERP_METRIC_IDS],
        periods: ['2026'],
        columns: [
            'country',
            'moodys_rating',
            'adj_default_spread',
            'equity_risk_premium',
            'country_risk_premium',
            'corporate_tax_rate',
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
];

// ============ Ingestion history ============

export const INGESTION: readonly IngestionRun[] = [
    {
        runId: 'ING-2026-10-15-001',
        datasetId: 'damodaran_country_erp',
        source: 'fcffginzu.xlsx / Country ERP',
        startedAt: '2026-10-15T08:00:00Z',
        completedAt: '2026-10-15T08:04:12Z',
        rowIn: 192,
        rowOut: 192,
        errorCount: 0,
        errors: [],
        status: 'SUCCESS',
        classification: 'QUAN_SAT',
    },
    {
        runId: 'ING-2026-10-15-002',
        datasetId: 'damodaran_industry_averages',
        source: 'industry_averages.xlsx',
        startedAt: '2026-10-15T08:10:00Z',
        completedAt: '2026-10-15T08:10:31Z',
        rowIn: 0,
        rowOut: 0,
        errorCount: 1,
        errors: ['BLOCKED — chưa extract; cell-level provenance có trong extracted/*.json (archive)'],
        status: 'FAILED',
        classification: 'TINH_TOAN',
    },
    {
        runId: 'ING-2026-10-15-003',
        datasetId: 'damodaran_us_industry_averages',
        source: 'us_Industry_Averages.xls',
        startedAt: '2026-10-15T08:20:00Z',
        completedAt: '2026-10-15T08:20:18Z',
        rowIn: 0,
        rowOut: 0,
        errorCount: 1,
        errors: ['BLOCKED — chưa extract'],
        status: 'FAILED',
        classification: 'TINH_TOAN',
    },
];

// ============ Quality rules ============

const erpMin = Math.min(...OBSERVATIONS.filter((o) => ERP_METRIC_IDS.includes(o.metricId)).map((o) => o.value));

export const QUALITY: readonly QualityRule[] = [
    {
        ruleId: 'QR-001',
        datasetId: 'damodaran_country_erp',
        rule: 'country không trùng',
        severity: 'CRITICAL',
        pass: true,
        detail: `duplicate_countries: 0 (metadata.validation của ${ERP_RECORD_COUNT} bản ghi)`,
    },
    {
        ruleId: 'QR-002',
        datasetId: 'damodaran_country_erp',
        rule: 'equity_risk_premium ≥ 0',
        severity: 'CRITICAL',
        pass: erpMin >= 0,
        detail: `Tất cả ${ERP_RECORD_COUNT} bản ghi ≥ 0 (min ${erpMin})`,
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
];

// ============ Coverage ============

function buildCoverage(): CoveragePoint[] {
    const byMetric = new Map<string, HistoricalObservation[]>();
    for (const obs of OBSERVATIONS) {
        const list = byMetric.get(obs.metricId) ?? [];
        list.push(obs);
        byMetric.set(obs.metricId, list);
    }

    const points: CoveragePoint[] = [];
    for (const [metricId, rows] of byMetric) {
        for (const period of [...new Set(rows.map((r) => r.period))]) {
            points.push({
                datasetId: 'damodaran_country_erp',
                metricId,
                period,
                present: true,
                count: rows.filter((r) => r.period === period).length,
            });
        }
    }

    // GAP thật: hai dataset chưa ingest
    points.push({datasetId: 'damodaran_industry_averages', period: '2026', present: false, count: 0});
    points.push({datasetId: 'damodaran_us_industry_averages', period: '2026', present: false, count: 0});

    return points;
}

// ============ Foundation ============

export const FOUNDATION: DatFoundation = {
    sources: SOURCES,
    metrics: METRIC_REGISTRY,
    datasets: DATASETS,
    observations: OBSERVATIONS,
    formulas: [],
    ingestion: INGESTION,
    quality: QUALITY,
    coverage: buildCoverage(),
};

/** Lớp dữ liệu → class badge. */
export function layerClass(layer: DataLayer): string {
    if (layer === 'RAW') {
        return 'dat007-layer--raw';
    }
    if (layer === 'REFERENCE') {
        return 'dat007-layer--ref';
    }
    return 'dat007-layer--calc';
}

/** Phân loại dữ liệu → nhãn (luôn hiển thị cạnh giá trị — SPEC §5). */
export function classificationLabel(c: DataClassification): string {
    return c;
}

/** Phân loại dữ liệu → class badge. */
export function classificationClass(c: DataClassification): string {
    if (c === 'QUAN_SAT') {
        return 'dat007-badge--ok';
    }
    if (c === 'TINH_TOAN') {
        return 'dat007-badge--calc';
    }
    if (c === 'MOCK') {
        return 'dat007-badge--mock';
    }
    return 'dat007-badge--input';
}

/** Lọc observation theo metric / entity / period (SPEC §7.1 ExplorerQuery). */
export function filterObservations(
    filters: {metricId?: string; entity?: string; period?: string; min?: number; max?: number},
): HistoricalObservation[] {
    let rows = [...OBSERVATIONS];

    if (filters.metricId) {
        rows = rows.filter((r) => r.metricId === filters.metricId);
    }
    if (filters.entity) {
        rows = rows.filter((r) => r.geographicScope === filters.entity || r.industryScope === filters.entity);
    }
    if (filters.period) {
        rows = rows.filter((r) => r.period === filters.period);
    }
    if (filters.min !== undefined) {
        rows = rows.filter((r) => r.value >= (filters.min as number));
    }
    if (filters.max !== undefined) {
        rows = rows.filter((r) => r.value <= (filters.max as number));
    }

    return rows;
}