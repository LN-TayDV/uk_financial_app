/**
 * fn-func formula API — cross-webapp qua ajax() (cùng pattern fetchNavigationTree).
 * COM demo → FN: ajax(FORMULA_WEB_APP, 'ctx/func/formula/…', body?)
 */
import {ajax, buildWebApiUrl, type WebAppId} from 'nts.uk.vue.web';

/** WebApp chứa ctx/func/formula/* */
export const FORMULA_WEB_APP: WebAppId = 'fn';

const FORMULA_API = 'ctx/func/formula';

function formulaPath(suffix: string): string {
    return `${FORMULA_API}/${suffix}`;
}

/** URL hiển thị docs — buildWebApiUrl giống UtilRequestCatalogPage */
export function buildFormulaApiUrl(suffix: string): string {
    return buildWebApiUrl(formulaPath(suffix), FORMULA_WEB_APP);
}

async function formulaAjax<T>(path: string, body?: unknown): Promise<T> {
    return (await ajax(FORMULA_WEB_APP, path, body)) as T;
}

export type FormulaCatalogInfo = {
    minFormula: number;
    maxFormula: number;
    conventions: string;
};

export function fmtNum(v: unknown, digits = 4): string {
    if (v == null) return '—';
    const n = typeof v === 'number' ? v : Number(v);
    if (Number.isNaN(n)) return String(v);
    return n.toLocaleString(undefined, {maximumFractionDigits: digits});
}

/** Chuyển lỗi ajax/fetch (thường là plain object) thành chuỗi hiển thị. */
export function formatRequestError(e: unknown): string {
    if (e instanceof Error) return e.message;
    if (typeof e === 'string') return e;
    if (e && typeof e === 'object') {
        const o = e as Record<string, unknown>;
        if (typeof o.message === 'string' && o.message) return o.message;
        if (typeof o.errorMessage === 'string' && o.errorMessage) return o.errorMessage;
        const status = o.status != null ? String(o.status) : '';
        const statusText = typeof o.statusText === 'string' ? o.statusText : '';
        if (status || statusText) {
            return status ? `HTTP ${status}${statusText ? `: ${statusText}` : ''}` : statusText;
        }
    }
    return 'Lỗi không xác định khi gọi API công thức.';
}

export type FormulaEvalParamSpecDto = {
    key: string;
    label: string;
    defaultValue: string;
};

export type FormulaEvalSpecDto = {
    formulaNumber: number;
    params: FormulaEvalParamSpecDto[];
    requiresCashFlows: boolean;
    requiresCashFlows2: boolean;
    requiresCashFlows3: boolean;
    requiresPeriods: boolean;
    defaultCashFlows?: string;
    defaultCashFlows2?: string;
    defaultCashFlows3?: string;
};

export type FormulaEvaluateResponse = {
    formulaNumber: number;
    phase: number;
    supported: boolean;
    result: number | null;
    message: string | null;
};

export type FormulaPhaseInfoDto = {
    id: number;
    start: number;
    end: number;
    label: string;
    evaluateReady: boolean;
};

export async function fetchFormulaCatalog(): Promise<FormulaCatalogInfo> {
    return formulaAjax(formulaPath('catalog'));
}

export async function fetchEvaluatePhases(): Promise<FormulaPhaseInfoDto[]> {
    return formulaAjax(formulaPath('evaluate/phases'));
}

export async function fetchEvaluateSpecs(phaseId: number): Promise<FormulaEvalSpecDto[]> {
    return formulaAjax(`${formulaPath('evaluate/specs')}?phase=${phaseId}`);
}

export async function postFormulaEvaluate(body: {
    formulaNumber: number;
    params?: Record<string, number>;
    cashFlows?: number[];
    cashFlows2?: number[];
    cashFlows3?: number[];
}): Promise<FormulaEvaluateResponse> {
    return formulaAjax(formulaPath('evaluate'), body);
}

export async function postGordonGrowth(body: {
    dividend1: number;
    requiredReturn: number;
    growth: number;
}): Promise<number> {
    return formulaAjax(formulaPath('gordon-growth'), body);
}

export async function postNpv(body: { rate: number; cashFlows: number[] }): Promise<number> {
    return formulaAjax(formulaPath('npv'), body);
}

export async function postBlackScholesCall(body: Record<string, number>): Promise<number> {
    return formulaAjax(formulaPath('black-scholes-call'), body);
}

export async function postDollarVar(body: Record<string, number>): Promise<number> {
    return formulaAjax(formulaPath('dollar-var'), body);
}

export async function postDebtScenarios(body: unknown): Promise<Record<string, unknown>[]> {
    return formulaAjax(formulaPath('capital-structure/debt-scenarios'), body);
}

export async function postMinWacc(body: unknown): Promise<Record<string, unknown>> {
    return formulaAjax(formulaPath('capital-structure/min-wacc'), body);
}

export async function postMaxApv(body: unknown): Promise<Record<string, unknown>> {
    return formulaAjax(formulaPath('scenario/max-apv'), body);
}

export async function postApvDebtScenarios(body: unknown): Promise<Record<string, unknown>[]> {
    return formulaAjax(formulaPath('scenario/apv-debt-scenarios'), body);
}

export async function postRebalanceTangency(body: unknown): Promise<Record<string, unknown>> {
    return formulaAjax(formulaPath('scenario/rebalance-tangency'), body);
}

export async function postIntegratedAnalysis(body: unknown): Promise<unknown> {
    return formulaAjax(formulaPath('scenario/integrated'), body);
}

export type FormulaPathSummaryDto = {
    id: string;
    name: string;
    phase: number;
    domain: string;
    target: string;
    targetFormulaNumber: number;
    formulaNumbers: number[];
};

export type FormulaPathNodeDto = {
    id: string;
    label: string;
    kind: string;
    kindShort: string;
    formulaNumber: number | null;
    paramKey: string | null;
    dataOrigin: string;
    devAction: string;
    leaf: boolean;
    depth: number;
    children: FormulaPathNodeDto[];
};

export type FormulaPathTreeResponse = {
    pathSummary: FormulaPathSummaryDto | null;
    root: FormulaPathNodeDto;
    leafSummary: { kind: string; kindShort: string; count: number }[];
};

export async function fetchPathList(): Promise<FormulaPathSummaryDto[]> {
    return formulaAjax(formulaPath('path/list'));
}

export async function fetchPathTaxonomy(): Promise<{ id: string; shortLabel: string; label: string }[]> {
    return formulaAjax(formulaPath('path/taxonomy'));
}

export async function fetchPathTree(body: {
    pathId?: string;
    formulaNumber?: number;
}): Promise<FormulaPathTreeResponse> {
    return formulaAjax(formulaPath('path/tree'), body);
}
