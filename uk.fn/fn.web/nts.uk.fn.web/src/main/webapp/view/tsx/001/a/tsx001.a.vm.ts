/**
 * TSX 001 — A: Workspace đa kỳ (Multi-period Workspace)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('TSX001A_A')`).
 *
 * Business pattern **R-fin-L-12 Dashboard / Matrix** with D-03 workspace tabs
 * (Tổng quan / Ma trận chỉ tiêu / Biến động theo kỳ). D1 Density.
 *
 * Backend: mock — TSX tiêu thụ contract có sẵn (không có /api/v1/tsx):
 *   POST /api/v1/insight/{dupont,roic,zscore}, POST /api/v1/insight/explain,
 *   POST /api/v1/formulas/catalog, GET /api/v1/sys/period
 *
 * ⚠ Thang đo không thống nhất: dupont.roe/profitMargin là phân số (×100),
 * roic.roicPct/spreadPct/waccPct đã là %.
 *
 * Damodaran BC-3 (Time Spine) · BC-5 (Performance KPIs) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface InsightRangeRequest {
    orgTaxId: string | null;
    from: string | null;
    to: string | null;
}

export interface ExplainRequest {
    orgTaxId: string | null;
    formulaCode: string;
    periodId: string | null;
}

export interface InsightPeriodStatus {
    periodId: string;
    readiness: 'Trống' | 'Đủ' | 'Thiếu';
    certStatus: 'Đã chốt' | 'Nháp' | 'Mở lại';
    dupontReady: boolean;
    certifiedBy: string | null;
    certifiedAt: string | null;
}

export interface DupontPoint {
    periodId: string;
    missing: boolean;
    profitMargin: number | null;   // phân số
    assetTurnover: number | null;  // hệ số
    equityMultiplier: number | null; // hệ số
    roe: number | null;            // phân số
    certStatus: string;
}

export interface RoicPoint {
    periodId: string;
    missing: boolean;
    nopat: number | null;
    investedCapital: number | null;
    roicPct: number | null;     // đã là %
    spreadPct: number | null;   // đã là %
    eva: number | null;         // VND
    waccPct: number | null;     // đã là %
    certStatus: string;
}

export interface ZScorePoint {
    periodId: string;
    missing: boolean;
    x1: number | null;
    x2: number | null;
    x3: number | null;
    x4: number | null;
    x5: number | null;
    z: number | null;
    vung: 'An toàn' | 'Cảnh báo' | 'Nguy hiểm' | null;
    certStatus: string;
}

export interface ExplainCard {
    formulaCode: string;
    title: string;
    decisionLine: string;
    formula: string;
    inputs: Array<{code: string; label: string; value: number | string | null}>;
    note: string;
    stubApp: boolean;
}

export interface MetricCatalogMetric {
    id: number;
    code: string;
    name: string;
    group: string;
    phase: string;
    status: string;
    version: string;
    feeds?: string[];
}

export interface MetricCatalog {
    totalSlots: number;
    activeCount: number;
    metrics: MetricCatalogMetric[];
    links?: {feedsDecision: string[]; setting: string[]};
}

export interface PeriodSpine {
    periodId: string;
    periodLabel: string;
    asOf: string;
    grain: string;
    compareSpan: string;
    dataStatus: string;
    availablePeriods: string[];
}

export type TsxTab = 'overview' | 'matrix' | 'variance';

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'EMPTY';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX001A_TITLE': 'Workspace đa kỳ',
    'TSX001A_SUBTITLE': 'Chuỗi chỉ tiêu theo kỳ: DuPont · ROIC · Spread · EVA · Altman Z',
    'TSX001A_ACTION_MATRIX': 'Ma trận chỉ tiêu',
    'TSX001A_ACTION_COMPARE': 'So sánh kỳ',
    'TSX001A_ACTION_EXPORT': 'Xuất dữ liệu',
    'TSX001A_ACTION_FX': 'Quy đổi đa tiền tệ',
    'TSX001A_ACTION_HINT': 'Nguồn: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period',
    'TSX001A_FILTER_FROM': 'Từ kỳ',
    'TSX001A_FILTER_TO': 'Đến kỳ',
    'TSX001A_FILTER_CERTIFIED_ONLY': 'Chỉ hiện kỳ đã chứng thực',
    'TSX001A_SECTION_KPI': 'Chỉ số chính',
    'TSX001A_SECTION_CHART': 'Diễn biến theo kỳ',
    'TSX001A_SECTION_TABLE': 'Bảng chỉ tiêu theo kỳ',
    'TSX001A_SECTION_EXPLAIN': 'Thẻ giải thích chỉ tiêu',
    'TSX001A_KPI_ROE': 'ROE',
    'TSX001A_KPI_ROIC': 'ROIC',
    'TSX001A_KPI_SPREAD': 'Spread ROIC−WACC',
    'TSX001A_KPI_ZSCORE': 'Altman Z″',
    'TSX001A_CHART_ROE': 'ROE (%)',
    'TSX001A_CHART_ROIC': 'ROIC (%)',
    'TSX001A_CHART_WACC': 'WACC (%)',
    'TSX001A_LOADING': 'Đang tải dữ liệu…',
    'TSX001A_ERROR': 'Không tải được chuỗi chỉ tiêu',
    'TSX001A_EMPTY': 'Chưa có kỳ dữ liệu trong dải đã chọn',
    'TSX001A_EMPTY_HINT': 'Chọn khoảng kỳ khác hoặc bỏ tắt "Chỉ hiện kỳ đã chứng thực".',
    'TSX001A_RETRY': 'Thử lại',
    'TSX001A_MISSING_VALUE': 'Kỳ thiếu pack dữ liệu',
    'TSX001A_NO_VALUE': '—',
    'TSX001A_CERT_DRAFT': 'Bản nháp',
    'TSX001A_CERT_FINAL': 'Đã chốt',
    'TSX001A_EXPLAIN_OPEN': 'Xem thẻ giải thích',
    'TSX001A_EXPLAIN_CLOSE': 'Đóng thẻ giải thích',
    'TSX001A_EXPLAIN_LOADING': 'Đang tải thẻ giải thích…',
    'TSX001A_EXPLAIN_ERROR': 'Không tải được thẻ giải thích',
    'TSX001A_EXPLAIN_NOTE': 'Ghi chú',
    'TSX001A_EXPLAIN_STUB': 'Số liệu mô phỏng theo contract backend',
    'TSX001A_EXPLAIN_FORMULA': 'Công thức',
    'TSX001A_EXPLAIN_INPUTS': 'Đầu vào',
    'TSX001A_DETAIL_OPEN': 'Chi tiết chỉ tiêu',
    'TSX001A_DETAIL_HINT': 'Mở workspace chi tiết (giá trị · lịch sử · đầu vào · công thức · nguồn) của chỉ tiêu này.',
    'TSX001A_ROW_ROE': 'ROE',
    'TSX001A_ROW_ROIC': 'ROIC',
    'TSX001A_ROW_SPREAD': 'Spread ROIC−WACC',
    'TSX001A_ROW_ZSCORE': 'Altman Z″',
    'TSX001A_ROW_PROFIT_MARGIN': 'Biên lợi nhuận ròng',
    'TSX001A_ROW_ASSET_TURNOVER': 'Vòng quay tài sản',
    'TSX001A_ROW_EQUITY_MULTIPLIER': 'Đòn bẩy tài chính',
    'TSX001A_ROW_EVA': 'EVA',
    'TSX001A_CATALOG_ACTIVE': 'Chỉ tiêu khả dụng',
    'TSX001A_CATALOG_NONE': 'Chưa có chỉ tiêu khả dụng trong catalog',
    'TSX001A_TAB_CHART': 'Biểu đồ',
    'TSX001A_TAB_TABLE': 'Bảng',
    'TSX001A_MOCK_NOTICE': 'Dữ liệu mô phỏng theo contract backend (fixture).',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX001A_TITLE': 'Multi-period Workspace',
    'TSX001A_SUBTITLE': 'Metric series by period: DuPont · ROIC · Spread · EVA · Altman Z',
    'TSX001A_ACTION_MATRIX': 'Metric Matrix',
    'TSX001A_ACTION_COMPARE': 'Compare Periods',
    'TSX001A_ACTION_EXPORT': 'Export Data',
    'TSX001A_ACTION_FX': 'Multi-currency Conversion',
    'TSX001A_ACTION_HINT': 'Source: /api/v1/insight · /api/v1/formulas/catalog · /api/v1/sys/period',
    'TSX001A_FILTER_FROM': 'From Period',
    'TSX001A_FILTER_TO': 'To Period',
    'TSX001A_FILTER_CERTIFIED_ONLY': 'Certified periods only',
    'TSX001A_SECTION_KPI': 'Key Metrics',
    'TSX001A_SECTION_CHART': 'Trend by Period',
    'TSX001A_SECTION_TABLE': 'Metric Table by Period',
    'TSX001A_SECTION_EXPLAIN': 'Explain Card',
    'TSX001A_KPI_ROE': 'ROE',
    'TSX001A_KPI_ROIC': 'ROIC',
    'TSX001A_KPI_SPREAD': 'Spread ROIC−WACC',
    'TSX001A_KPI_ZSCORE': 'Altman Z″',
    'TSX001A_CHART_ROE': 'ROE (%)',
    'TSX001A_CHART_ROIC': 'ROIC (%)',
    'TSX001A_CHART_WACC': 'WACC (%)',
    'TSX001A_LOADING': 'Loading data…',
    'TSX001A_ERROR': 'Cannot load metric series',
    'TSX001A_EMPTY': 'No period data in selected range',
    'TSX001A_EMPTY_HINT': 'Select different range or uncheck "Certified periods only".',
    'TSX001A_RETRY': 'Retry',
    'TSX001A_MISSING_VALUE': 'Period missing data pack',
    'TSX001A_NO_VALUE': '—',
    'TSX001A_CERT_DRAFT': 'Draft',
    'TSX001A_CERT_FINAL': 'Certified',
    'TSX001A_EXPLAIN_OPEN': 'View Explain Card',
    'TSX001A_EXPLAIN_CLOSE': 'Close Explain Card',
    'TSX001A_EXPLAIN_LOADING': 'Loading explain card…',
    'TSX001A_EXPLAIN_ERROR': 'Cannot load explain card',
    'TSX001A_EXPLAIN_NOTE': 'Note',
    'TSX001A_EXPLAIN_STUB': 'Simulated data per backend contract',
    'TSX001A_EXPLAIN_FORMULA': 'Formula',
    'TSX001A_EXPLAIN_INPUTS': 'Inputs',
    'TSX001A_DETAIL_OPEN': 'Metric Detail',
    'TSX001A_DETAIL_HINT': 'Open metric detail workspace (value · history · inputs · formula · source) for this metric.',
    'TSX001A_ROW_ROE': 'ROE',
    'TSX001A_ROW_ROIC': 'ROIC',
    'TSX001A_ROW_SPREAD': 'Spread ROIC−WACC',
    'TSX001A_ROW_ZSCORE': 'Altman Z″',
    'TSX001A_ROW_PROFIT_MARGIN': 'Net Profit Margin',
    'TSX001A_ROW_ASSET_TURNOVER': 'Asset Turnover',
    'TSX001A_ROW_EQUITY_MULTIPLIER': 'Equity Multiplier',
    'TSX001A_ROW_EVA': 'EVA',
    'TSX001A_CATALOG_ACTIVE': 'Available Metrics',
    'TSX001A_CATALOG_NONE': 'No available metrics in catalog',
    'TSX001A_TAB_CHART': 'Chart',
    'TSX001A_TAB_TABLE': 'Table',
    'TSX001A_MOCK_NOTICE': 'Simulated data per backend contract (fixture).',
} as const;

export type I18nKey = keyof typeof I18N_VI;

let currentLang = 'vi';

export function setLang(lang: 'vi' | 'en'): void {
    currentLang = lang;
}

export function t(key: I18nKey): string {
    return (currentLang === 'en' ? I18N_EN : I18N_VI)[key] ?? key;
}

export function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str;
    Object.keys(vars).forEach((k) => {
        out = out.split(`{${k}}`).join(String(vars[k]));
    });
    return out;
}

// ============ Mock Data Store (fixture from SPEC §4.3) ============

const PERIODS: string[] = ['2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'];

const DUPONT_POINTS: DupontPoint[] = PERIODS.map((p, i) => ({
    periodId: p,
    missing: p === '2026-Q1',
    profitMargin: i % 2 === 0 ? 0.1067 + i * 0.001 : null,
    assetTurnover: i % 2 === 0 ? 0.85 + i * 0.01 : null,
    equityMultiplier: i % 2 === 0 ? 1.8 + i * 0.02 : null,
    roe: i % 2 === 0 ? 0.185 - i * 0.01 : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const ROIC_POINTS: RoicPoint[] = PERIODS.map((p, i) => ({
    periodId: p,
    missing: p === '2026-Q1',
    nopat: i % 2 === 0 ? 1_200_000_000 + i * 100_000_000 : null,
    investedCapital: i % 2 === 0 ? 8_000_000_000 + i * 200_000_000 : null,
    roicPct: i % 2 === 0 ? 14.27 - i * 0.5 : null,
    spreadPct: i % 2 === 0 ? 3.12 - i * 0.3 : null,
    eva: i % 2 === 0 ? 250_000_000 - i * 20_000_000 : null,
    waccPct: i % 2 === 0 ? 11.15 + i * 0.2 : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const ZSCORE_POINTS: ZScorePoint[] = PERIODS.map((p, i) => ({
    periodId: p,
    missing: p === '2026-Q1',
    x1: i % 2 === 0 ? 1.5 : null,
    x2: i % 2 === 0 ? 0.8 : null,
    x3: i % 2 === 0 ? 2.1 : null,
    x4: i % 2 === 0 ? 0.9 : null,
    x5: i % 2 === 0 ? 1.2 : null,
    z: i % 2 === 0 ? 2.33 - i * 0.05 : null,
    vung: i % 2 === 0 ? 'An toàn' : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const PERIOD_SPINE: PeriodSpine = {
    periodId: '2026-Q2',
    periodLabel: 'Q2-2026',
    asOf: '2026-06-30',
    grain: 'Q',
    compareSpan: 'qoq',
    dataStatus: 'OK',
    availablePeriods: PERIODS,
};

const METRIC_CATALOG: MetricCatalog = {
    totalSlots: 16,
    activeCount: 8,
    metrics: [
        {id: 30, code: '30', name: 'ROE', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 234, code: '234', name: 'ROIC', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 257, code: '257', name: 'Altman Z″', group: 'Rủi ro & vốn', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 1, code: '1', name: 'Revenue', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 22, code: '22', name: 'EBITDA', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 31, code: '31', name: 'Net Income', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 50, code: '50', name: 'Equity', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 51, code: '51', name: 'Debt', group: 'Rủi ro & vốn', phase: 'P1', status: 'active', version: 'v1.0'},
    ],
    links: {feedsDecision: ['CFN-001', 'CFN-002'], setting: ['FRM-001']},
};

// ============ Domain Operations ============

function getDupontRange(request: InsightRangeRequest): Promise<DupontPoint[]> {
    return Promise.resolve([...DUPONT_POINTS]);
}

function getRoicRange(request: InsightRangeRequest): Promise<RoicPoint[]> {
    return Promise.resolve([...ROIC_POINTS]);
}

function getZScoreRange(request: InsightRangeRequest): Promise<ZScorePoint[]> {
    return Promise.resolve([...ZSCORE_POINTS]);
}

function getPeriodSpine(): Promise<PeriodSpine> {
    return Promise.resolve(PERIOD_SPINE);
}

function getMetricCatalog(): Promise<MetricCatalog> {
    return Promise.resolve(METRIC_CATALOG);
}

function getInsightPeriods(request: InsightRangeRequest): Promise<InsightPeriodStatus[]> {
    return Promise.resolve(
        PERIODS.map((p) => ({
            periodId: p,
            readiness: p === '2026-Q1' ? 'Thiếu' : 'Đủ',
            certStatus: p === '2026-Q2' ? 'Đã chốt' : 'Nháp',
            dupontReady: p !== '2026-Q1',
            certifiedBy: p === '2026-Q2' ? 'Nguyen Van A' : null,
            certifiedAt: p === '2026-Q2' ? '2026-06-30T14:23:00Z' : null,
        })),
    );
}

function explainFormula(request: ExplainRequest): Promise<ExplainCard> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                formulaCode: request.formulaCode,
                title: 'ROE — Return on Equity',
                decisionLine: 'Biên LN ròng × Vòng quay TS × Đòn bẩy',
                formula: 'ROE = {NetIncome \\over ShareholdersEquity}',
                inputs: [
                    {code: '#31', label: 'NetIncome', value: 1_234_000_000_000},
                    {code: '#50', label: 'ShareholdersEquity', value: 6_678_000_000_000},
                ],
                note: 'DuPont decomposition theo Damodaran Ch.4',
                stubApp: true,
            });
        }, 600);
    });
}

// ============ Screen Registration ============

const TSX001A_A_REG = defineScreenRegistration({
    path: 'tsx/001/a',
    layout: {screenTitle: 'TSX 001 — Workspace đa kỳ'},
});

// ============ ViewModel ============

@Bean(TSX001A_A_REG)
export class Tsx001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly fromPeriod = ref<string>('2025-Q1');
    readonly toPeriod = ref<string>('2026-Q2');
    readonly certifiedOnly = ref<boolean>(false);
    readonly activeTab = ref<TsxTab>('overview');
    readonly dupontPoints = ref<DupontPoint[]>([]);
    readonly roicPoints = ref<RoicPoint[]>([]);
    readonly zScorePoints = ref<ZScorePoint[]>([]);
    readonly periodSpine = ref<PeriodSpine | null>(null);
    readonly metricCatalog = ref<MetricCatalog | null>(null);
    readonly insightPeriods = ref<InsightPeriodStatus[]>([]);
    readonly explainCard = ref<ExplainCard | null>(null);
    readonly explainLoading = ref<boolean>(false);
    readonly explainError = ref<string>('');
    readonly errorMessage = ref<string>('');

    // ---- computed ----
    readonly visiblePeriods = computed(() => {
        let periods = [...PERIODS];
        if (this.certifiedOnly.value) {
            periods = periods.filter((p) => {
                const status = this.insightPeriods.value.find((s) => s.periodId === p);
                return status?.certStatus === 'Đã chốt';
            });
        }
        return periods;
    });

    readonly latestDupont = computed(() => {
        const points = this.visiblePeriods.value.map((p) =>
            this.dupontPoints.value.find((d) => d.periodId === p),
        ).filter(Boolean) as DupontPoint[];
        return points[points.length - 1] ?? null;
    });

    readonly latestRoic = computed(() => {
        const points = this.visiblePeriods.value.map((p) =>
            this.roicPoints.value.find((d) => d.periodId === p),
        ).filter(Boolean) as RoicPoint[];
        return points[points.length - 1] ?? null;
    });

    readonly latestZScore = computed(() => {
        const points = this.visiblePeriods.value.map((p) =>
            this.zScorePoints.value.find((d) => d.periodId === p),
        ).filter(Boolean) as ZScorePoint[];
        return points[points.length - 1] ?? null;
    });

    readonly activeMetrics = computed(() => this.metricCatalog.value?.metrics.filter((m) => m.status === 'active') ?? []);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    async loadData(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';

        try {
            const request: InsightRangeRequest = {
                orgTaxId: null,
                from: this.fromPeriod.value,
                to: this.toPeriod.value,
            };
            const [dupont, roic, zscore, spine, catalog, periods] = await Promise.all([
                getDupontRange(request),
                getRoicRange(request),
                getZScoreRange(request),
                getPeriodSpine(),
                getMetricCatalog(),
                getInsightPeriods(request),
            ]);
            this.dupontPoints.value = dupont;
            this.roicPoints.value = roic;
            this.zScorePoints.value = zscore;
            this.periodSpine.value = spine;
            this.metricCatalog.value = catalog;
            this.insightPeriods.value = periods;
            this.screenState.value = this.visiblePeriods.value.length === 0 ? 'EMPTY' : 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX001A_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    setRange(from: string, to: string): void {
        if (from > to) {
            this.showToast(t('TSX001A_ERROR'), true);
            return;
        }
        this.fromPeriod.value = from;
        this.toPeriod.value = to;
        void this.loadData();
    }

    toggleCertifiedOnly(): void {
        this.certifiedOnly.value = !this.certifiedOnly.value;
        void this.loadData();
    }

    setTab(tab: TsxTab): void {
        this.activeTab.value = tab;
    }

    async openExplain(formulaCode: string, periodId: string | null): Promise<void> {
        this.explainLoading.value = true;
        this.explainError.value = '';
        try {
            const card = await explainFormula({orgTaxId: null, formulaCode, periodId});
            this.explainCard.value = card;
        } catch (err: any) {
            this.explainError.value = err?.message ?? t('TSX001A_EXPLAIN_ERROR');
        } finally {
            this.explainLoading.value = false;
        }
    }

    closeExplain(): void {
        this.explainCard.value = null;
        this.explainError.value = '';
    }

    formatPct(value: number | null): string {
        if (value === null) return t('TSX001A_NO_VALUE');
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2}).format(value / 100);
    }

    formatRatio(value: number | null): string {
        if (value === null) return t('TSX001A_NO_VALUE');
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2, signDisplay: 'always'}).format(value);
    }

    formatVnd(value: number | null): string {
        if (value === null) return t('TSX001A_NO_VALUE');
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    getCertLabel(status: string): string {
        return status === 'Đã chốt' ? t('TSX001A_CERT_FINAL') : t('TSX001A_CERT_DRAFT');
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }

    // ---- table cell helpers (avoid const in template) ----
    getDupontRoe(periodId: string): string {
        const point = this.dupontPoints.value.find((d) => d.periodId === periodId);
        return point && point.roe !== null ? this.formatPct(point.roe) : t('TSX001A_NO_VALUE');
    }

    getDupontRoic(periodId: string): string {
        const point = this.roicPoints.value.find((d) => d.periodId === periodId);
        return point && point.roicPct !== null ? this.formatPct(point.roicPct) : t('TSX001A_NO_VALUE');
    }

    getDupontSpread(periodId: string): string {
        const point = this.roicPoints.value.find((d) => d.periodId === periodId);
        return point && point.spreadPct !== null ? this.formatPct(point.spreadPct) : t('TSX001A_NO_VALUE');
    }

    getDupontZScore(periodId: string): string {
        const point = this.zScorePoints.value.find((d) => d.periodId === periodId);
        return point && point.z !== null ? point.z.toFixed(2) : t('TSX001A_NO_VALUE');
    }
}
