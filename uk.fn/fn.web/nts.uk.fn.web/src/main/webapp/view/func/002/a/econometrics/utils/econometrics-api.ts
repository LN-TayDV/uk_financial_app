/**
 * fn-func econometrics API — same ajax() cross-webapp pattern as finance-formula-api.ts.
 * COM demo → FN: ajax('fn', 'ctx/func/econometrics/…', body?)
 */
import {ajax, type WebAppId} from 'nts.uk.vue.web';

export const ECONOMETRICS_WEB_APP: WebAppId = 'fn';

const ECON_API = 'ctx/func/econometrics';

function econPath(suffix: string): string {
    return `${ECON_API}/${suffix}`;
}

async function econAjax<T>(path: string, body?: unknown): Promise<T> {
    return (await ajax(ECONOMETRICS_WEB_APP, path, body)) as T;
}

/** Chuyển lỗi ajax/fetch (thường là plain object) thành chuỗi hiển thị — cùng quy ước finance-formula-api. */
export function formatEconRequestError(e: unknown): string {
    if (e instanceof Error) return e.message;
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
        const o = e as Record<string, unknown>;
        const body = (o.responseJSON ?? o.body ?? o) as Record<string, unknown>;
        if (typeof body?.message === 'string' && body.message) return body.message;
        if (typeof o.message === 'string' && o.message) return o.message;
        const status = o.status != null ? String(o.status) : '';
        if (status) return `HTTP ${status}`;
    }
    return 'Lỗi không xác định khi gọi API econometrics.';
}

export type RegistryStatus = 'ENABLED' | 'CONDITIONALLY_ENABLED' | 'REGISTRY_ONLY';
export type ModelFamily = 'REGRESSION' | 'TIME_SERIES' | 'VOLATILITY' | 'MULTIVARIATE';

export type ModelSpecDto = {
    model_id: string;
    model_name_vi: string;
    model_name_en: string;
    model_family: ModelFamily;
    purpose_vi: string;
    required_data: {
        frequency: string;
        variable_shape: string;
        needs_multiple_series: boolean;
        min_series_count: number
    };
    dependent_variable: string;
    independent_variables: string;
    minimum_observations: { hard_floor: number; recommended: number };
    assumptions_vi: string;
    pre_tests: string[];
    estimation_method: string;
    estimation_engine_id: string;
    diagnostics: string[];
    outputs: string[];
    failure_conditions_vi: string;
    confidence_metrics: string[];
    reference_chapter: string;
    registry_status: RegistryStatus;
    ineligibility_reason_vi: string;
    formula_dependencies: string[];
};

export type SeriesInput = {
    name: string;
    values: number[];
    frequency?: string;
    isReturnSeries?: boolean;
    hasGaps?: boolean;
    qualityFlag?: 'certified' | 'uncertified' | 'stale';
};

export type DimensionResultDto = {
    dimension: string;
    severity: 'PASS' | 'SOFT_WARN' | 'HARD_BLOCK';
    reason_vi: string
};
export type EligibilityResultDto = {
    eligible: boolean;
    registry_status: RegistryStatus;
    dimensions: DimensionResultDto[]
};

export type CoefficientRowDto = {
    name: string;
    estimate: number;
    standardError: number | null;
    tStat: number | null;
    pValue: number | null
};

export type ModelRunRecordDto = {
    run_id: string;
    model_id: string;
    model_registry_version: string;
    engine_id: string;
    engine_version: string;
    timestamp: string;
    data_source_refs: { name: string; n: number; frequency: string; qualityFlag: string }[];
    config: Record<string, unknown>;
    estimation_method: string;
    referenced_formula_ids: { formulaNumber: string; formulaVersion: string }[];
    estimated_by: string;
    coefficients: CoefficientRowDto[];
    diagnostic_results: Record<string, unknown>;
    warnings: string[];
    forecast: Record<string, unknown> | null;
    reliability_label: 'Reliable' | 'Low-confidence' | 'Unreliable';
    status: string;
};

export type QuantificationRecordDto = {
    quantification_id: string;
    question_vi: string;
    steps: Record<string, unknown>[];
    result: number;
    reliability_label: string;
    timestamp: string;
    certified_by: string;
};

export async function fetchRegistry(): Promise<ModelSpecDto[]> {
    return econAjax(econPath('registry'));
}

export async function postEligibility(body: {
    modelId: string;
    series: SeriesInput[];
    logRequested?: boolean
}): Promise<EligibilityResultDto> {
    return econAjax(econPath('eligibility'), body);
}

export async function postEstimate(body: {
    modelId: string;
    dependent: SeriesInput;
    independents?: SeriesInput[];
    form?: string;
    lags?: number;
    estimatedBy?: string;
}): Promise<ModelRunRecordDto> {
    return econAjax(econPath('estimate'), body);
}

export async function fetchRuns(modelId?: string): Promise<ModelRunRecordDto[]> {
    return econAjax(econPath('runs') + (modelId ? `?modelId=${encodeURIComponent(modelId)}` : ''));
}

export async function postQuantify(body: {
    questionVi: string;
    runId: string;
    outputField: string;
    formulaNumber: number;
    formulaParams?: Record<string, number>;
    targetParamKey: string;
    certifiedBy?: string;
}): Promise<QuantificationRecordDto> {
    return econAjax(econPath('quantify'), body);
}

export async function fetchQuantifications(): Promise<QuantificationRecordDto[]> {
    return econAjax(econPath('quantifications'));
}

/** Parse a comma/whitespace/newline-separated numeric series from free-text input. */
export function parseSeriesText(text: string): number[] {
    return text
        .split(/[,\s]+/)
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
        .map(Number)
        .filter((n) => Number.isFinite(n));
}
