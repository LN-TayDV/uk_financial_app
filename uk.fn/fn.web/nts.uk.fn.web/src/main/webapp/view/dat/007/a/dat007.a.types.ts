/**
 * DAT 007 — Kiểu dữ liệu nền DAT (Historical Data Explorer).
 *
 * Tách riêng khỏi VM để fixture (`dat007.a.fixture.ts`) và VM
 * (`dat007.a.vm.ts`) dùng chung, tránh vòng import.
 *
 * Shape khớp SPEC §7.2 Result DTO và `prototype/src/services/datFoundation.ts`.
 */

/** Phân loại dữ liệu — nhãn luôn hiển thị cạnh giá trị (SPEC §5). */
export type DataClassification = 'QUAN_SAT' | 'TINH_TOAN' | 'MOCK' | 'NHAP';

/** Ba lớp dữ liệu không trộn: RAW / REFERENCE / CALCULATED. */
export type DataLayer = 'RAW' | 'REFERENCE' | 'CALCULATED';

export type VerificationStatus =
    | 'VERIFIED'
    | 'PARTIALLY_VERIFIED'
    | 'DERIVED'
    | 'PENDING'
    | 'FAILED';

/** Provenance workbook → sheet → cell (bắt buộc có evidence). */
export interface ProvenanceRef {
    workbook: string;
    sheet: string;
    cell: string;
    chain: string[];
}

export interface SourceRegistryEntry {
    sourceId: string;
    name: string;
    origin: 'DAMODARAN' | 'INTERNAL' | 'MOCK';
    classification: DataClassification;
    layer: DataLayer;
    artifact: string;
    recordCount: number;
    ingestedAt: string;
    ingested: boolean;
    verificationStatus: VerificationStatus;
    provenance: ProvenanceRef[];
    metrics: string[];
    periods: string[];
}

export interface MetricRegistryLite {
    metricId: string;
    canonicalName: string;
    unit: 'PERCENT' | 'RATIO' | 'CURRENCY' | 'NUMBER';
    dataFrequency: 'ON_DEMAND' | 'DAILY' | 'MONTHLY' | 'ANNUAL';
    measuredEntity: string;
    calculationMethod: 'INPUT' | 'CALCULATED';
    verificationStatus: VerificationStatus;
    references: ProvenanceRef[];
}

export interface DatasetRegistryEntry {
    datasetId: string;
    name: string;
    layer: DataLayer;
    classification: DataClassification;
    recordCount: number;
    ingestedAt: string;
    ingested: boolean;
    metricIds: string[];
    periods: string[];
    columns: string[];
    status: 'QUERYABLE' | 'BLOCKED';
}

export interface IngestionRun {
    runId: string;
    datasetId: string;
    source: string;
    startedAt: string;
    completedAt: string;
    rowIn: number;
    rowOut: number;
    errorCount: number;
    errors: string[];
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
    classification: DataClassification;
}

export interface QualityRule {
    ruleId: string;
    datasetId: string;
    rule: string;
    severity: 'CRITICAL' | 'WARNING' | 'INFO';
    pass: boolean;
    detail: string;
}

export interface CoveragePoint {
    datasetId: string;
    metricId?: string;
    period: string;
    entity?: string;
    present: boolean;
    count: number;
}

/** Một observation lịch sử — đơn vị dữ liệu nhỏ nhất của nền DAT. */
export interface HistoricalObservation {
    metricId: string;
    value: number;
    unit: 'PERCENT' | 'RATIO' | 'CURRENCY' | 'NUMBER';
    dataFrequency: 'ON_DEMAND' | 'DAILY' | 'MONTHLY' | 'ANNUAL';
    period: string;
    effectiveDate: string;
    geographicScope: string;
    industryScope: string;
    measuredEntity: string;
    sourceArtifact: string;
    sourceSheet: string;
    sourceCell: string;
    methodologyVersion: string;
    verificationStatus: VerificationStatus;
    provenanceChain: string[];
}

/** Nền dữ liệu DAT — đầu vào của Explorer. */
export interface DatFoundation {
    sources: ReadonlyArray<SourceRegistryEntry>;
    metrics: ReadonlyArray<MetricRegistryLite>;
    datasets: ReadonlyArray<DatasetRegistryEntry>;
    observations: ReadonlyArray<HistoricalObservation>;
    formulas: ReadonlyArray<unknown>;
    ingestion: ReadonlyArray<IngestionRun>;
    quality: ReadonlyArray<QualityRule>;
    coverage: ReadonlyArray<CoveragePoint>;
}