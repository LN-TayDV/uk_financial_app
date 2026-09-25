/**
 * Client InsightStore stub app — DATA / GOV / CFO / HOME / CF / APAR.
 * Spec: .claude/archive/fn-screen/VERTICAL-SLICE.md (stub tầng App, chưa Dom/Infra)
 */
import {ajaxPost} from 'nts.uk.vue.web';
import {fmtPct} from '@common/screen';

const BASE = 'ctx/func/insight';

export interface InsightPeriodStatus {
    periodId: string;
    readiness: string;
    certStatus: string;
    dupontReady: boolean;
    certifiedBy?: string | null;
    certifiedAt?: string | null;
}

export interface InsightImportResult {
    imported: number;
    skippedCertified: number;
    gaps: string[];
}

export interface InsightCertifyResult {
    succeeded: string[];
    failed: { periodId: string; reason: string }[];
}

export interface InsightDupontRow {
    periodId: string;
    missing: boolean;
    profitMargin: number | null;
    assetTurnover: number | null;
    equityMultiplier: number | null;
    roe: number | null;
    certStatus: string;
}

export interface InsightHomePulse {
    currentPeriod: string | null;
    certStatus: string;
    roe: number | null;
    tone: string;
    sourceNote: string;
    dataScreenId: string;
    govScreenId: string;
    cfoScreenId: string;
    cfLockStatus?: string | null;
    cfDayThapNhatTy?: number | null;
    aparPctQuaHan?: number | null;
    zScore?: number | null;
    zVung?: string | null;
    dscr?: number | null;
    dscrHeadroomPct?: number | null;
    primaryDecision?: {
        label: string;
        reason: string;
        screenId: string;
        severity: string;
    } | null;
    cfLiquidityAlert?: {
        firstBreachWeek: string;
        maxShortfallTy: number;
        scenarioVersionId: string;
        feedFromApAr: boolean;
    } | null;
    currentRatio?: number | null;
    quickRatio?: number | null;
    cashRatio?: number | null;
    tienMatVnd?: number | null;
    cfNguongAnToanTy?: number | null;
    aparOverdueVnd?: number | null;
    ap7DaysVnd?: number | null;
    hasGapPeriod?: boolean | null;
    dataStale?: boolean | null;
    stubApp?: boolean;
}

export interface InsightLiquidity {
    periodId: string | null;
    currentRatio: number | null;
    quickRatio: number | null;
    cashRatio: number | null;
    tienMatVnd: number | null;
    stubApp?: boolean;
}

export interface InsightZScoreRow {
    periodId: string;
    missing: boolean;
    x1: number | null;
    x2: number | null;
    x3: number | null;
    x4: number | null;
    x5: number | null;
    z: number | null;
    vung: string | null;
    certStatus: string;
}

export interface InsightCovenant {
    icr: number;
    icrMin: number;
    debtEbitda: number;
    debtEbitdaMax: number;
    dscr: number;
    dscrMin: number;
    dscrHeadroomPct: number;
    lgdPct: number;
    stubApp?: boolean;
}

export interface InsightCfForecast {
    lockStatus: string;
    dayThapNhatTy: number;
    nguongAnToanTy: number;
    soDuCuoiKyTy: number;
    tuanChamNguong: string;
    weeks: { label: string; thuTy: number; chiTy: number; soDuTy: number }[];
    stubApp?: boolean;
}

export interface InsightAparAging {
    asOfPeriod: string;
    dso: number;
    dpo: number;
    pctQuaHan: number;
    bucketsAr: { code: string; amountVnd: number }[];
    bucketsAp: { code: string; amountVnd: number }[];
    openItems?: {
        invoiceId: string;
        partner: string;
        dueDate: string;
        amountVnd: number;
        daysPastDue: number;
        bucketCode: string;
    }[];
    stubApp?: boolean;
}

export interface InsightRoicRow {
    periodId: string;
    missing: boolean;
    nopat: number | null;
    investedCapital: number | null;
    roicPct: number | null;
    spreadPct: number | null;
    eva: number | null;
    waccPct: number;
    certStatus: string;
}

export interface InsightExplain {
    formulaCode: string;
    title: string;
    decisionLine: string;
    formula: string;
    inputs: { code: string; label: string; value: number | null }[];
    note: string;
    stubApp?: boolean;
}

export async function insightImportBctc(body: {
    orgTaxId?: string;
    schemaVersion?: string;
    overwriteDraft?: boolean;
    periods: { periodId: string; statements: Record<string, number> }[];
}): Promise<InsightImportResult> {
    return ajaxPost<InsightImportResult>(`${BASE}/bctc/import`, body);
}

/** Nạp mẫu Decision Pack schema 1.1 (BE hardcoded — khớp ba-prototype sample). */
export async function insightImportDemo(orgTaxId?: string): Promise<InsightImportResult> {
    return ajaxPost<InsightImportResult>(`${BASE}/bctc/import-demo`, {orgTaxId});
}

export async function insightListPeriods(orgTaxId?: string): Promise<InsightPeriodStatus[]> {
    return ajaxPost<InsightPeriodStatus[]>(`${BASE}/periods`, {orgTaxId});
}

export async function insightCertify(periodIds: string[], actor = 'user', orgTaxId?: string): Promise<InsightCertifyResult> {
    return ajaxPost<InsightCertifyResult>(`${BASE}/certify`, {periodIds, actor, orgTaxId});
}

export async function insightReopen(periodId: string, actor = 'user', note?: string): Promise<{ ok: boolean }> {
    return ajaxPost<{ ok: boolean }>(`${BASE}/reopen`, {periodId, actor, note});
}

export async function insightDupont(from?: string, to?: string, orgTaxId?: string): Promise<InsightDupontRow[]> {
    return ajaxPost<InsightDupontRow[]>(`${BASE}/dupont`, {from, to, orgTaxId});
}

export async function insightHomePulse(orgTaxId?: string): Promise<InsightHomePulse> {
    return ajaxPost<InsightHomePulse>(`${BASE}/home-pulse`, {orgTaxId});
}

export async function insightZScore(from?: string, to?: string, orgTaxId?: string): Promise<InsightZScoreRow[]> {
    return ajaxPost<InsightZScoreRow[]>(`${BASE}/zscore`, {from, to, orgTaxId});
}

export async function insightCovenant(orgTaxId?: string): Promise<InsightCovenant> {
    return ajaxPost<InsightCovenant>(`${BASE}/covenant`, {orgTaxId});
}

export async function insightCfForecast(orgTaxId?: string): Promise<InsightCfForecast> {
    return ajaxPost<InsightCfForecast>(`${BASE}/cf/forecast`, {orgTaxId});
}

export async function insightCfLock(locked: boolean, orgTaxId?: string): Promise<InsightCfForecast> {
    return ajaxPost<InsightCfForecast>(`${BASE}/cf/lock`, {orgTaxId, locked});
}

export async function insightAparAging(orgTaxId?: string): Promise<InsightAparAging> {
    return ajaxPost<InsightAparAging>(`${BASE}/apar/aging`, {orgTaxId});
}

export async function insightLiquidity(orgTaxId?: string): Promise<InsightLiquidity> {
    return ajaxPost<InsightLiquidity>(`${BASE}/liquidity`, {orgTaxId});
}

export async function insightRoic(from?: string, to?: string, orgTaxId?: string): Promise<InsightRoicRow[]> {
    return ajaxPost<InsightRoicRow[]>(`${BASE}/roic`, {from, to, orgTaxId});
}

export async function insightExplain(
    formulaCode: string,
    periodId?: string,
    orgTaxId?: string,
): Promise<InsightExplain> {
    return ajaxPost<InsightExplain>(`${BASE}/explain`, {formulaCode, periodId, orgTaxId});
}

export interface InsightStoreStatus {
    persistEnabled: boolean;
    path: string | null;
    fileExists: boolean;
    mode: string;
}

export async function insightStoreStatus(): Promise<InsightStoreStatus> {
    return ajaxPost<InsightStoreStatus>(`${BASE}/store/status`, {});
}

export async function insightStoreReset(): Promise<InsightStoreStatus> {
    return ajaxPost<InsightStoreStatus>(`${BASE}/store/reset`, {});
}

/** Format ROE ratio (0.185) → "18,5%". */
export function formatRoePct(roe: number | null | undefined): string {
    if (roe == null || Number.isNaN(roe)) {
        return '—';
    }
    return fmtPct(roe * 100, 1);
}
