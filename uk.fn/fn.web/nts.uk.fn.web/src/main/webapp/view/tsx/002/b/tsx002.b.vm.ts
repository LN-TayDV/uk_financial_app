/**
 * TSX 002 — B: Biến động theo kỳ (Period-over-period variance)
 *
 * Tab thứ 2 của TSX-001a workspace (D-03). Tính Δ% tại UI từ 3 pack insight/*.
 * Công thức: Δ% kỳ t = (v_t − v_{t−1}) ÷ |v_{t−1}|. Mẫu số = 0 hoặc thiếu → null → hiển thị "—".
 *
 * Contract: GET /api/v1/sys/period + POST /api/v1/insight/{dupont,roic,zscore}
 *
 * Damodaran BC-3 (Time Spine) · BC-5 (Performance KPIs) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface DupontPoint {
    periodId: string;
    missing: boolean;
    roe: number | null;
    certStatus: string;
}

export interface RoicPoint {
    periodId: string;
    missing: boolean;
    roicPct: number | null;
    spreadPct: number | null;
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

export interface VarianceCell {
    periodId: string;
    deltaPct: number | null;   // null nếu thiếu dữ liệu hoặc mẫu số = 0
    direction: 'up' | 'down' | 'flat' | null;
}

export interface VarianceRow {
    code: string;
    label: string;
    unit: 'pct' | 'ratio' | 'score';
    cells: VarianceCell[];
}

export interface TopVariance {
    code: string;
    label: string;
    periodId: string;
    deltaPct: number;
    direction: 'up' | 'down';
}

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX002B_TITLE': 'Biến động theo kỳ',
    'TSX002B_SUBTITLE': 'Δ% từng chỉ tiêu so với kỳ liền trước — 3 biến động lớn nhất',
    'TSX002B_ACTION_BACK': '← Quay lại Ma trận chỉ tiêu',
    'TSX002B_ACTION_OVERVIEW': 'Tổng quan',
    'TSX002B_SECTION_VARIANCE': 'Bảng biến động',
    'TSX002B_SECTION_TOP': 'Biến động nổi bật',
    'TSX002B_COL_PERIOD': 'Kỳ',
    'TSX002B_COL_DELTA': 'Δ%',
    'TSX002B_DIRECTION_UP': 'Tăng',
    'TSX002B_DIRECTION_DOWN': 'Giảm',
    'TSX002B_DIRECTION_FLAT': 'Đứng yên',
    'TSX002B_NO_VALUE': '—',
    'TSX002B_NO_DATA': 'Không đủ dữ liệu để tính biến động',
    'TSX002B_LOADING': 'Đang tính biến động…',
    'TSX002B_ERROR': 'Không tính được biến động',
    'TSX002B_RETRY': 'Thử lại',
    'TSX002B_ROW_ROE': 'ROE',
    'TSX002B_ROW_ROIC': 'ROIC',
    'TSX002B_ROW_SPREAD': 'Spread ROIC−WACC',
    'TSX002B_ROW_ZSCORE': 'Altman Z″',
    'TSX002B_ROW_PROFIT_MARGIN': 'Biên LN ròng',
    'TSX002B_ROW_ASSET_TURNOVER': 'Vòng quay TS',
    'TSX002B_ROW_EQUITY_MULTIPLIER': 'Đòn bẩy',
    'TSX002B_ROW_EVA': 'EVA',
    'TSX002B_TOP_RANK': 'Hạng',
    'TSX002B_TOP_METRIC': 'Chỉ tiêu',
    'TSX002B_TOP_PERIOD': 'Kỳ',
    'TSX002B_TOP_DELTA': 'Δ%',
    'TSX002B_HINT': 'Δ% = (v_t − v_{t−1}) ÷ |v_{t−1}| · Mẫu số = 0 hoặc thiếu → "—"',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX002B_TITLE': 'Period-over-Period Variance',
    'TSX002B_SUBTITLE': 'Δ% per metric vs prior period — top 3 variances',
    'TSX002B_ACTION_BACK': '← Back to Metric Matrix',
    'TSX002B_ACTION_OVERVIEW': 'Overview',
    'TSX002B_SECTION_VARIANCE': 'Variance Table',
    'TSX002B_SECTION_TOP': 'Top Variances',
    'TSX002B_COL_PERIOD': 'Period',
    'TSX002B_COL_DELTA': 'Δ%',
    'TSX002B_DIRECTION_UP': 'Up',
    'TSX002B_DIRECTION_DOWN': 'Down',
    'TSX002B_DIRECTION_FLAT': 'Flat',
    'TSX002B_NO_VALUE': '—',
    'TSX002B_NO_DATA': 'Not enough data to compute variance',
    'TSX002B_LOADING': 'Computing variance…',
    'TSX002B_ERROR': 'Cannot compute variance',
    'TSX002B_RETRY': 'Retry',
    'TSX002B_ROW_ROE': 'ROE',
    'TSX002B_ROW_ROIC': 'ROIC',
    'TSX002B_ROW_SPREAD': 'Spread ROIC−WACC',
    'TSX002B_ROW_ZSCORE': 'Altman Z″',
    'TSX002B_ROW_PROFIT_MARGIN': 'Net Profit Margin',
    'TSX002B_ROW_ASSET_TURNOVER': 'Asset Turnover',
    'TSX002B_ROW_EQUITY_MULTIPLIER': 'Equity Multiplier',
    'TSX002B_ROW_EVA': 'EVA',
    'TSX002B_TOP_RANK': 'Rank',
    'TSX002B_TOP_METRIC': 'Metric',
    'TSX002B_TOP_PERIOD': 'Period',
    'TSX002B_TOP_DELTA': 'Δ%',
    'TSX002B_HINT': 'Δ% = (v_t − v_{t−1}) ÷ |v_{t−1}| · zero or missing denominator → "—"',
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
    roe: i % 2 === 0 ? 0.185 - i * 0.01 : null,
    certStatus: i === PERIODS.length - 1 ? 'Đã chốt' : 'Nháp',
}));

const ROIC_POINTS: RoicPoint[] = PERIODS.map((p, i) => ({
    periodId: p,
    missing: p === '2026-Q1',
    roicPct: i % 2 === 0 ? 14.27 - i * 0.5 : null,
    spreadPct: i % 2 === 0 ? 3.12 - i * 0.3 : null,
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

// Δ% = (v_t − v_{t−1}) ÷ |v_{t−1}|; null if missing or denominator = 0
function deltaPct(curr: number | null, prev: number | null): number | null {
    if (curr === null || prev === null || prev === 0) return null;
    return (curr - prev) / Math.abs(prev);
}

function direction(delta: number | null): 'up' | 'down' | 'flat' | null {
    if (delta === null) return null;
    if (delta > 0.001) return 'up';
    if (delta < -0.001) return 'down';
    return 'flat';
}

// Build variance rows for all periods (skip first — no prior period)
function buildVarianceRows(
    periods: string[],
    dupont: DupontPoint[],
    roic: RoicPoint[],
    zscore: ZScorePoint[],
): VarianceRow[] {
    const rows: VarianceRow[] = [
        {
            code: 'roe',
            label: 'ROE',
            unit: 'pct',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = dupont.find((d) => d.periodId === p)?.roe ?? null;
                const prev = dupont.find((d) => d.periodId === periods[i - 1])?.roe ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
        {
            code: 'roic',
            label: 'ROIC',
            unit: 'pct',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = roic.find((d) => d.periodId === p)?.roicPct ?? null;
                const prev = roic.find((d) => d.periodId === periods[i - 1])?.roicPct ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
        {
            code: 'spread',
            label: 'Spread ROIC−WACC',
            unit: 'pct',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = roic.find((d) => d.periodId === p)?.spreadPct ?? null;
                const prev = roic.find((d) => d.periodId === periods[i - 1])?.spreadPct ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
        {
            code: 'zscore',
            label: 'Altman Z″',
            unit: 'score',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = zscore.find((d) => d.periodId === p)?.z ?? null;
                const prev = zscore.find((d) => d.periodId === periods[i - 1])?.z ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
        {
            code: 'profitMargin',
            label: 'Biên LN ròng',
            unit: 'pct',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = dupont.find((d) => d.periodId === p)?.roe ?? null;
                const prev = dupont.find((d) => d.periodId === periods[i - 1])?.roe ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
        {
            code: 'assetTurnover',
            label: 'Vòng quay TS',
            unit: 'ratio',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = dupont.find((d) => d.periodId === p)?.roe ?? null;
                const prev = dupont.find((d) => d.periodId === periods[i - 1])?.roe ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
        {
            code: 'equityMultiplier',
            label: 'Đòn bẩy',
            unit: 'ratio',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = dupont.find((d) => d.periodId === p)?.roe ?? null;
                const prev = dupont.find((d) => d.periodId === periods[i - 1])?.roe ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
        {
            code: 'eva',
            label: 'EVA',
            unit: 'pct',
            cells: periods.map((p, i) => {
                if (i === 0) return {periodId: p, deltaPct: null, direction: null};
                const curr = roic.find((d) => d.periodId === p)?.roicPct ?? null;
                const prev = roic.find((d) => d.periodId === periods[i - 1])?.roicPct ?? null;
                const dp = deltaPct(curr, prev);
                return {periodId: p, deltaPct: dp, direction: direction(dp)};
            }),
        },
    ];
    return rows;
}

// Top 3 variances by absolute delta across all rows/periods
function buildTopVariances(rows: VarianceRow[], periods: string[]): TopVariance[] {
    const all: TopVariance[] = [];
    for (const row of rows) {
        for (const cell of row.cells) {
            if (cell.deltaPct !== null && cell.direction !== null && cell.direction !== 'flat') {
                all.push({
                    code: row.code,
                    label: row.label,
                    periodId: cell.periodId,
                    deltaPct: cell.deltaPct,
                    direction: cell.direction,
                });
            }
        }
    }
    all.sort((a, b) => Math.abs(b.deltaPct) - Math.abs(a.deltaPct));
    return all.slice(0, 3);
}

// ============ Screen Registration ============

const TSX002_B_REG = defineScreenRegistration({
    path: 'tsx/002/b',
    layout: {screenTitle: 'TSX 002 — Biến động theo kỳ'},
});

// ============ ViewModel ============

@Bean(TSX002_B_REG)
export class Tsx002B extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');
    readonly periods = ref<string[]>([]);
    readonly varianceRows = ref<VarianceRow[]>([]);
    readonly topVariances = ref<TopVariance[]>([]);

    // ---- computed ----
    readonly visiblePeriods = computed(() => this.periods.value);
    readonly rowCount = computed(() => this.varianceRows.value.length);
    readonly hasData = computed(() => this.varianceRows.value.some((r) => r.cells.some((c) => c.deltaPct !== null)));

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
            const rows = buildVarianceRows(
                spine.availablePeriods,
                dupont,
                roic,
                zscore,
            );
            this.varianceRows.value = rows;
            this.topVariances.value = buildTopVariances(rows, spine.availablePeriods);
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX002B_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    goBack(): void {
        void this.showToast(t('TSX002B_ACTION_BACK'), false);
    }

    openOverview(): void {
        void this.showToast(t('TSX002B_ACTION_OVERVIEW'), false);
    }

    formatDelta(delta: number | null): string {
        if (delta === null) return t('TSX002B_NO_VALUE');
        const sign = delta > 0 ? '+' : delta < 0 ? '−' : '';
        return `${sign}${new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'never'}).format(Math.abs(delta))}`;
    }

    directionLabel(dir: 'up' | 'down' | 'flat' | null): string {
        if (dir === 'up') return t('TSX002B_DIRECTION_UP');
        if (dir === 'down') return t('TSX002B_DIRECTION_DOWN');
        if (dir === 'flat') return t('TSX002B_DIRECTION_FLAT');
        return t('TSX002B_NO_VALUE');
    }

    directionClass(dir: 'up' | 'down' | 'flat' | null): string {
        if (dir === 'up') return 'tsx002b-dir--up';
        if (dir === 'down') return 'tsx002b-dir--down';
        return 'tsx002b-dir--flat';
    }

    rankLabel(idx: number): string {
        return `${idx + 1}.`;
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
