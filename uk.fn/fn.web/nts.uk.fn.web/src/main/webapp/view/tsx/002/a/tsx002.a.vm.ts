/**
 * TSX 002 — A: Ma trận chỉ tiêu × kỳ (Metric × period matrix)
 *
 * Tab "Ma trận chỉ tiêu" của TSX-001a (D-03: Period Comparison Workspace).
 * Heatmap 8 chỉ tiêu × N kỳ, 4 mức tô (0–3) chuẩn hoá trong từng dòng.
 *
 * Contract: GET /api/v1/sys/period + POST /api/v1/insight/{dupont,roic,zscore} + GET /api/v1/insight/sources
 *
 * Damodaran BC-3 (Time Spine) · BC-5 (Performance KPIs) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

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
    z: number | null;
    certStatus: string;
}

export interface InsightPeriodStatus {
    periodId: string;
    readiness: string;
    certStatus: string;
}

export interface PeriodSpine {
    periodId: string;
    periodLabel: string;
    availablePeriods: string[];
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR';

// 8 chỉ tiêu × heatmap level (0-3)
export interface HeatmapRow {
    code: string;
    label: string;
    unit: 'pct' | 'ratio' | 'vnd' | 'score';
    values: Array<{periodId: string; value: number | null; level: number | null; certStatus: string}>;
}

export type TsxTab = 'overview' | 'matrix' | 'variance';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX002A_TITLE': 'Ma trận chỉ tiêu × kỳ',
    'TSX002A_SUBTITLE': '8 chỉ tiêu × N kỳ — heatmap 4 mức, chuẩn hoá theo dòng',
    'TSX002A_ACTION_BACK': '← Quay lại Workspace đa kỳ',
    'TSX002A_ACTION_VARIANCE': 'Xem biến động theo kỳ',
    'TSX002A_ACTION_OVERVIEW': 'Tổng quan',
    'TSX002A_SECTION_MATRIX': 'Ma trận heatmap',
    'TSX002A_LEVEL_0': 'Mức 0 (thấp nhất)',
    'TSX002A_LEVEL_1': 'Mức 1',
    'TSX002A_LEVEL_2': 'Mức 2',
    'TSX002A_LEVEL_3': 'Mức 3 (cao nhất)',
    'TSX002A_LEVEL_MISSING': 'Thiếu dữ liệu',
    'TSX002A_CERT_DRAFT': 'Nháp',
    'TSX002A_CERT_FINAL': 'Đã chốt',
    'TSX002A_NO_VALUE': '—',
    'TSX002A_LOADING': 'Đang tải ma trận…',
    'TSX002A_ERROR': 'Không tải được ma trận chỉ tiêu',
    'TSX002A_RETRY': 'Thử lại',
    'TSX002A_ROW_ROE': 'ROE',
    'TSX002A_ROW_ROIC': 'ROIC',
    'TSX002A_ROW_SPREAD': 'Spread ROIC−WACC',
    'TSX002A_ROW_ZSCORE': 'Altman Z″',
    'TSX002A_ROW_PROFIT_MARGIN': 'Biên LN ròng',
    'TSX002A_ROW_ASSET_TURNOVER': 'Vòng quay TS',
    'TSX002A_ROW_EQUITY_MULTIPLIER': 'Đòn bẩy',
    'TSX002A_ROW_EVA': 'EVA',
    'TSX002A_COL_PERIOD': 'Kỳ',
    'TSX002A_COL_CERT': 'Chứng thực',
    'TSX002A_LEGEND_TITLE': 'Chỉ tiêu',
    'TSX002A_LEGEND_UNIT_PCT': '%',
    'TSX002A_LEGEND_UNIT_RATIO': 'Hệ số',
    'TSX002A_LEGEND_UNIT_VND': 'VND',
    'TSX002A_LEGEND_UNIT_SCORE': 'Điểm',
    'TSX002A_HINT': 'Nguồn: /api/v1/insight/{dupont,roic,zscore} · /api/v1/sys/period · /api/v1/insight/sources',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX002A_TITLE': 'Metric × Period Matrix',
    'TSX002A_SUBTITLE': '8 metrics × N periods — heatmap 4 levels, row-normalized',
    'TSX002A_ACTION_BACK': '← Back to Multi-period Workspace',
    'TSX002A_ACTION_VARIANCE': 'View Period Variance',
    'TSX002A_ACTION_OVERVIEW': 'Overview',
    'TSX002A_SECTION_MATRIX': 'Heatmap Matrix',
    'TSX002A_LEVEL_0': 'Level 0 (lowest)',
    'TSX002A_LEVEL_1': 'Level 1',
    'TSX002A_LEVEL_2': 'Level 2',
    'TSX002A_LEVEL_3': 'Level 3 (highest)',
    'TSX002A_LEVEL_MISSING': 'Missing data',
    'TSX002A_CERT_DRAFT': 'Draft',
    'TSX002A_CERT_FINAL': 'Certified',
    'TSX002A_NO_VALUE': '—',
    'TSX002A_LOADING': 'Loading matrix…',
    'TSX002A_ERROR': 'Cannot load metric matrix',
    'TSX002A_RETRY': 'Retry',
    'TSX002A_ROW_ROE': 'ROE',
    'TSX002A_ROW_ROIC': 'ROIC',
    'TSX002A_ROW_SPREAD': 'Spread ROIC−WACC',
    'TSX002A_ROW_ZSCORE': 'Altman Z″',
    'TSX002A_ROW_PROFIT_MARGIN': 'Net Profit Margin',
    'TSX002A_ROW_ASSET_TURNOVER': 'Asset Turnover',
    'TSX002A_ROW_EQUITY_MULTIPLIER': 'Equity Multiplier',
    'TSX002A_ROW_EVA': 'EVA',
    'TSX002A_COL_PERIOD': 'Period',
    'TSX002A_COL_CERT': 'Cert',
    'TSX002A_LEGEND_TITLE': 'Metric',
    'TSX002A_LEGEND_UNIT_PCT': '%',
    'TSX002A_LEGEND_UNIT_RATIO': 'Ratio',
    'TSX002A_LEGEND_UNIT_VND': 'VND',
    'TSX002A_LEGEND_UNIT_SCORE': 'Score',
    'TSX002A_HINT': 'Source: /api/v1/insight/{dupont,roic,zscore} · /api/v1/sys/period · /api/v1/insight/sources',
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
    z: i % 2 === 0 ? 2.33 - i * 0.05 : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const PERIOD_SPINE: PeriodSpine = {
    periodId: '2026-Q2',
    periodLabel: 'Q2-2026',
    availablePeriods: PERIODS,
};

const INSIGHT_PERIODS: InsightPeriodStatus[] = PERIODS.map((p) => ({
    periodId: p,
    readiness: p === '2026-Q1' ? 'Thiếu' : 'Đủ',
    certStatus: p === '2026-Q2' ? 'Đã chốt' : 'Nháp',
}));

// ============ Domain Operations ============

function getPeriodSpine(): Promise<PeriodSpine> {
    return Promise.resolve(PERIOD_SPINE);
}

function getInsightPeriods(): Promise<InsightPeriodStatus[]> {
    return Promise.resolve(INSIGHT_PERIODS);
}

function getDupontRange(): Promise<DupontPoint[]> {
    return Promise.resolve([...DUPONT_POINTS]);
}

function getRoicRange(): Promise<RoicPoint[]> {
    return Promise.resolve([...ROIC_POINTS]);
}

function getZScoreRange(): Promise<ZScorePoint[]> {
    return Promise.resolve([...ZSCORE_POINTS]);
}

// Build heatmap rows with level normalization per row (0-3)
function buildHeatmapRows(
    periods: string[],
    dupont: DupontPoint[],
    roic: RoicPoint[],
    zscore: ZScorePoint[],
    periodsStatus: InsightPeriodStatus[],
): HeatmapRow[] {
    const certByPeriod = new Map(periodsStatus.map((ps) => [ps.periodId, ps.certStatus]));

    const rows: HeatmapRow[] = [
        {
            code: 'roe',
            label: 'ROE',
            unit: 'pct',
            values: periods.map((p) => {
                const pt = dupont.find((d) => d.periodId === p);
                const v = pt?.roe ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round(v * 10))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
        {
            code: 'roic',
            label: 'ROIC',
            unit: 'pct',
            values: periods.map((p) => {
                const pt = roic.find((d) => d.periodId === p);
                const v = pt?.roicPct ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round(v / 10))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
        {
            code: 'spread',
            label: 'Spread ROIC−WACC',
            unit: 'pct',
            values: periods.map((p) => {
                const pt = roic.find((d) => d.periodId === p);
                const v = pt?.spreadPct ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round((v + 10) / 5))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
        {
            code: 'zscore',
            label: 'Altman Z″',
            unit: 'score',
            values: periods.map((p) => {
                const pt = zscore.find((d) => d.periodId === p);
                const v = pt?.z ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round((v - 1) / 2))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
        {
            code: 'profitMargin',
            label: 'Biên LN ròng',
            unit: 'pct',
            values: periods.map((p) => {
                const pt = dupont.find((d) => d.periodId === p);
                const v = pt?.profitMargin ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round(v * 20))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
        {
            code: 'assetTurnover',
            label: 'Vòng quay TS',
            unit: 'ratio',
            values: periods.map((p) => {
                const pt = dupont.find((d) => d.periodId === p);
                const v = pt?.assetTurnover ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round(v))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
        {
            code: 'equityMultiplier',
            label: 'Đòn bẩy',
            unit: 'ratio',
            values: periods.map((p) => {
                const pt = dupont.find((d) => d.periodId === p);
                const v = pt?.equityMultiplier ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round(v - 1))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
        {
            code: 'eva',
            label: 'EVA',
            unit: 'vnd',
            values: periods.map((p) => {
                const pt = roic.find((d) => d.periodId === p);
                const v = pt?.eva ?? null;
                return {
                    periodId: p,
                    value: v,
                    level: v === null ? null : Math.min(3, Math.max(0, Math.round(v / 100_000_000))),
                    certStatus: certByPeriod.get(p) ?? '',
                };
            }),
        },
    ];
    return rows;
}

// ============ Screen Registration ============

const TSX002_A_REG = defineScreenRegistration({
    path: 'tsx/002/a',
    layout: {screenTitle: 'TSX 002 — Ma trận chỉ tiêu'},
});

// ============ ViewModel ============

@Bean(TSX002_A_REG)
export class Tsx002A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');
    readonly periods = ref<string[]>([]);
    readonly heatmapRows = ref<HeatmapRow[]>([]);
    readonly periodStatus = ref<InsightPeriodStatus[]>([]);

    // ---- computed ----
    readonly visiblePeriods = computed(() => this.periods.value);
    readonly rowCount = computed(() => this.heatmapRows.value.length);
    readonly colCount = computed(() => this.periods.value.length);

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
            const [spine, periodsStatus, dupont, roic, zscore] = await Promise.all([
                getPeriodSpine(),
                getInsightPeriods(),
                getDupontRange(),
                getRoicRange(),
                getZScoreRange(),
            ]);
            this.periods.value = spine.availablePeriods;
            this.periodStatus.value = periodsStatus;
            this.heatmapRows.value = buildHeatmapRows(
                spine.availablePeriods,
                dupont,
                roic,
                zscore,
                periodsStatus,
            );
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX002A_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    goBack(): void {
        void this.showToast(t('TSX002A_ACTION_BACK'), false);
    }

    openVariance(): void {
        void this.showToast(t('TSX002A_ACTION_VARIANCE'), false);
    }

    openOverview(): void {
        void this.showToast(t('TSX002A_ACTION_OVERVIEW'), false);
    }

    getCertLabel(status: string): string {
        return status === 'Đã chốt' ? t('TSX002A_CERT_FINAL') : t('TSX002A_CERT_DRAFT');
    }

    getLevelColor(level: number | null): string {
        if (level === null) return 'var(--uk-app-text-muted)';
        const colors = ['#e7f3ff', '#b3d9ff', '#80bfff', '#4d94ff'];
        return colors[Math.min(3, Math.max(0, level ?? 0))];
    }

    formatPct(value: number | null): string {
        if (value === null) return t('TSX002A_NO_VALUE');
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2}).format(value / 100);
    }

    formatValue(value: number | null, unit: string): string {
        if (value === null) return t('TSX002A_NO_VALUE');
        if (unit === 'pct') return this.formatPct(value);
        if (unit === 'ratio') return value.toFixed(2);
        if (unit === 'vnd') return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
        if (unit === 'score') return value.toFixed(2);
        return String(value);
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
