/**
 * TSX 003 — A: So sánh kỳ (YoY · TTM · CAGR)
 *
 * Child screen của TSX-001a workspace. 1 bảng so sánh 8 chỉ tiêu × 7 cột.
 * Mọi cột so sánh đều derived tại UI — backend không có endpoint so sánh / TTM / CAGR.
 * Deep-link đảo chiều: ?from=&to= → to là kỳ cơ sở, from là kỳ so sánh.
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
    profitMargin: number | null;
    assetTurnover: number | null;
    equityMultiplier: number | null;
    roe: number | null;
    certStatus: string;
}

export interface RoicPoint {
    periodId: string;
    missing: boolean;
    nopat: number | null;
    investedCapital: number | null;
    roicPct: number | null;
    spreadPct: number | null;
    eva: number | null;
    waccPct: number | null;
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

export interface MetricRow {
    code: string;
    label: string;
    unit: 'pct' | 'ratio' | 'money' | 'score';
    moneyVnd: boolean;   // true nếu hiển thị theo đơn vị VND (triệu/tỷ)
    getValue: (periodId: string) => number | null;
}

export interface ComparisonCell {
    periodId: string;
    value: number | null;
    reason: string | null;   // lý do nếu null
}

export interface ComparisonRow {
    code: string;
    label: string;
    unit: 'pct' | 'ratio' | 'money' | 'score';
    baseCell: ComparisonCell;
    compareCell: ComparisonCell;
    deltaCell: ComparisonCell;
    yoyCell: ComparisonCell;
    ttmCell: ComparisonCell;
    cagrCell: ComparisonCell;
}

export interface ComparisonReason {
    code: 'NO_DATA' | 'NO_YOY' | 'NO_TTM' | 'TTM_INCOMPLETE' | 'NO_CAGR' | 'ZERO_BASE';
    message: string;
}

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX003A_TITLE': 'So sánh kỳ (YoY · TTM · CAGR)',
    'TSX003A_SUBTITLE': 'Đối chiếu chỉ tiêu giữa 2 kỳ, cùng kỳ năm trước, lũy kế 4 quý và tăng trưởng kép',
    'TSX003A_BACK': 'Quay lại Workspace đa kỳ',
    'TSX003A_FIELD_BASE': 'Kỳ cơ sở',
    'TSX003A_FIELD_COMPARE': 'Kỳ so sánh',
    'TSX003A_COL_METRIC': 'Chỉ tiêu',
    'TSX003A_COL_BASE': 'Kỳ cơ sở',
    'TSX003A_COL_COMPARE': 'Kỳ so sánh',
    'TSX003A_COL_DELTA': 'Δ% cơ sở/so sánh',
    'TSX003A_COL_YOY': 'YoY',
    'TSX003A_COL_TTM': 'TTM (4 quý)',
    'TSX003A_COL_CAGR': 'CAGR toàn chuỗi',
    'TSX003A_SECTION_TABLE': 'Bảng so sánh',
    'TSX003A_LOADING': 'Đang tải dữ liệu so sánh…',
    'TSX003A_ERROR': 'Không tải được dữ liệu so sánh',
    'TSX003A_RETRY': 'Thử lại',
    'TSX003A_EMPTY': 'Chưa có kỳ nào để so sánh',
    'TSX003A_NO_VALUE': '—',
    'TSX003A_NOTE': 'YoY so kỳ cùng quý năm trước. TTM lũy kế 4 quý tính đến kỳ cơ sở. CAGR tính từ kỳ đầu chuỗi tới kỳ cơ sở.',
    'TSX003A_REASON_NO_DATA': 'Kỳ không có dữ liệu',
    'TSX003A_REASON_NO_YOY': 'Không có kỳ cùng kỳ năm trước',
    'TSX003A_REASON_NO_TTM': 'TTM chỉ áp dụng cho chỉ tiêu dòng tiền',
    'TSX003A_REASON_TTM_INCOMPLETE': 'Chưa đủ 4 quý liên tiếp',
    'TSX003A_REASON_NO_CAGR': 'Chưa đủ 2 kỳ để tính CAGR',
    'TSX003A_REASON_ZERO_BASE': 'Giá trị đầu kỳ bằng 0',
    'TSX003A_ACTION_HINT': 'Nguồn: /api/v1/insight/dupont · roic · zscore (các cột so sánh tính tại UI)',
    'TSX003A_DETAIL_OPEN': 'Chi tiết chỉ tiêu',
    'TSX003A_DETAIL_HINT': 'Mở workspace chi tiết của chỉ tiêu tại kỳ gốc đang so sánh.',
    'TSX003A_MOCK_NOTICE': 'Dữ liệu mô phỏng theo contract backend (fixture).',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX003A_TITLE': 'Period comparison (YoY · TTM · CAGR)',
    'TSX003A_SUBTITLE': 'Compare metrics across two periods, the same period a year earlier, a 4-quarter total and compound growth',
    'TSX003A_BACK': 'Back to multi-period workspace',
    'TSX003A_FIELD_BASE': 'Base period',
    'TSX003A_FIELD_COMPARE': 'Comparison period',
    'TSX003A_COL_METRIC': 'Metric',
    'TSX003A_COL_BASE': 'Base period',
    'TSX003A_COL_COMPARE': 'Comparison period',
    'TSX003A_COL_DELTA': 'Δ% base/compare',
    'TSX003A_COL_YOY': 'YoY',
    'TSX003A_COL_TTM': 'TTM (4 quarters)',
    'TSX003A_COL_CAGR': 'CAGR over the series',
    'TSX003A_SECTION_TABLE': 'Comparison table',
    'TSX003A_LOADING': 'Loading comparison data…',
    'TSX003A_ERROR': 'Could not load the comparison data',
    'TSX003A_RETRY': 'Retry',
    'TSX003A_EMPTY': 'No period available to compare',
    'TSX003A_NO_VALUE': '—',
    'TSX003A_NOTE': 'YoY compares against the same quarter of the previous year. TTM totals the 4 quarters ending at the base period. CAGR runs from the first period of the series to the base period.',
    'TSX003A_REASON_NO_DATA': 'Period has no data',
    'TSX003A_REASON_NO_YOY': 'No matching period a year earlier',
    'TSX003A_REASON_NO_TTM': 'TTM only applies to cash-flow metrics',
    'TSX003A_REASON_TTM_INCOMPLETE': 'Fewer than 4 consecutive quarters',
    'TSX003A_REASON_NO_CAGR': 'Fewer than 2 periods to compute CAGR',
    'TSX003A_REASON_ZERO_BASE': 'Opening value is zero',
    'TSX003A_ACTION_HINT': 'Source: /api/v1/insight/dupont · roic · zscore (comparison columns computed in the UI)',
    'TSX003A_DETAIL_OPEN': 'Metric detail',
    'TSX003A_DETAIL_HINT': 'Open the detail workspace of the metric at the base period being compared.',
    'TSX003A_MOCK_NOTICE': 'Simulated data following the backend contract (fixture).',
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

// 8 metric row definitions (SPEC §5, wireframe §4.3)
const METRIC_ROWS: MetricRow[] = [
    {
        code: 'roe',
        label: 'ROE',
        unit: 'pct',
        moneyVnd: false,
        getValue: (pid) => DUPONT_POINTS.find((d) => d.periodId === pid)?.roe ?? null,
    },
    {
        code: 'roic',
        label: 'ROIC',
        unit: 'pct',
        moneyVnd: false,
        getValue: (pid) => ROIC_POINTS.find((r) => r.periodId === pid)?.roicPct ?? null,
    },
    {
        code: 'spread',
        label: 'Spread ROIC−WACC',
        unit: 'pct',
        moneyVnd: false,
        getValue: (pid) => ROIC_POINTS.find((r) => r.periodId === pid)?.spreadPct ?? null,
    },
    {
        code: 'eva',
        label: 'EVA',
        unit: 'money',
        moneyVnd: true,
        getValue: (pid) => ROIC_POINTS.find((r) => r.periodId === pid)?.eva ?? null,
    },
    {
        code: 'zscore',
        label: 'Altman Z″',
        unit: 'score',
        moneyVnd: false,
        getValue: (pid) => ZSCORE_POINTS.find((z) => z.periodId === pid)?.z ?? null,
    },
    {
        code: 'profitMargin',
        label: 'Biên LN ròng',
        unit: 'pct',
        moneyVnd: false,
        getValue: (pid) => DUPONT_POINTS.find((d) => d.periodId === pid)?.profitMargin ?? null,
    },
    {
        code: 'assetTurnover',
        label: 'Vòng quay TS',
        unit: 'ratio',
        moneyVnd: false,
        getValue: (pid) => DUPONT_POINTS.find((d) => d.periodId === pid)?.assetTurnover ?? null,
    },
    {
        code: 'equityMultiplier',
        label: 'Đòn bẩy',
        unit: 'ratio',
        moneyVnd: false,
        getValue: (pid) => DUPONT_POINTS.find((d) => d.periodId === pid)?.equityMultiplier ?? null,
    },
];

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

// Δ% = (base − compare) / |compare| × 100; null if missing or compare = 0
function deltaPctBetween(base: number | null, compare: number | null): number | null {
    if (base === null || compare === null || compare === 0) return null;
    return ((base - compare) / Math.abs(compare)) * 100;
}

// YoY: find same quarter previous year (e.g. 2026-Q2 → 2025-Q2)
function yoyPeriodId(basePeriod: string): string | null {
    const m = /^(\d{4})-Q([1-4])$/.exec(basePeriod);
    if (!m) return null;
    const year = parseInt(m[1], 10) - 1;
    const quarter = m[2];
    const yoyId = `${year}-Q${quarter}`;
    return PERIODS.includes(yoyId) ? yoyId : null;
}

// TTM: sum of 4 consecutive quarters ending at basePeriod (only money metrics)
function ttmValue(basePeriod: string, getValue: (pid: string) => number | null): {value: number | null; reason: string | null} {
    const idx = PERIODS.indexOf(basePeriod);
    if (idx < 3) return {value: null, reason: t('TSX003A_REASON_TTM_INCOMPLETE')};
    const window = PERIODS.slice(idx - 3, idx + 1);
    let sum = 0;
    let hasData = false;
    for (const pid of window) {
        const v = getValue(pid);
        if (v === null) return {value: null, reason: t('TSX003A_REASON_TTM_INCOMPLETE')};
        sum += v;
        hasData = true;
    }
    return {value: hasData ? sum : null, reason: null};
}

// CAGR: (v_base / v_first)^(1/n) − 1, n = number of quarter steps from first to base
function cagrValue(basePeriod: string, getValue: (pid: string) => number | null): {value: number | null; reason: string | null} {
    const baseIdx = PERIODS.indexOf(basePeriod);
    if (baseIdx < 0) return {value: null, reason: t('TSX003A_REASON_NO_CAGR')};
    // first period with data for this metric
    let firstIdx = -1;
    let firstValue: number | null = null;
    for (let i = 0; i <= baseIdx; i++) {
        const v = getValue(PERIODS[i]);
        if (v !== null) { firstIdx = i; firstValue = v; break; }
    }
    if (firstIdx < 0 || firstIdx === baseIdx || firstValue === null) return {value: null, reason: t('TSX003A_REASON_NO_CAGR')};
    if (firstValue === 0) return {value: null, reason: t('TSX003A_REASON_ZERO_BASE')};
    const baseValue = getValue(basePeriod);
    if (baseValue === null) return {value: null, reason: t('TSX003A_REASON_NO_DATA')};
    const n = baseIdx - firstIdx; // number of periods between
    const cagr = Math.pow(baseValue / firstValue!, 1 / n) - 1;
    return {value: cagr * 100, reason: null}; // return as percent
}

// Build comparison rows
function buildComparisonRows(
    basePeriod: string,
    comparePeriod: string,
): ComparisonRow[] {
    const yoyPid = yoyPeriodId(basePeriod);
    return METRIC_ROWS.map((row) => {
        const baseVal = row.getValue(basePeriod);
        const compareVal = row.getValue(comparePeriod);
        const baseMissing = baseVal === null;
        const compareMissing = compareVal === null;

        const delta = deltaPctBetween(baseVal, compareVal);
        const deltaReason = baseMissing || compareMissing
            ? t('TSX003A_REASON_NO_DATA')
            : compareVal === 0
                ? t('TSX003A_REASON_ZERO_BASE')
                : null;

        // YoY: compare base against same-quarter-last-year
        let yoyVal: number | null = null;
        let yoyReason: string | null = null;
        if (yoyPid === null) {
            yoyReason = t('TSX003A_REASON_NO_YOY');
        } else {
            const yoyBase = row.getValue(yoyPid);
            if (yoyBase === null || baseVal === null) {
                yoyReason = t('TSX003A_REASON_NO_DATA');
            } else if (yoyBase === 0) {
                yoyReason = t('TSX003A_REASON_ZERO_BASE');
            } else {
                yoyVal = deltaPctBetween(baseVal, yoyBase);
            }
        }

        // TTM: only for money metrics
        let ttmVal: number | null = null;
        let ttmReason: string | null = null;
        if (!row.moneyVnd) {
            ttmReason = t('TSX003A_REASON_NO_TTM');
        } else {
            const ttm = ttmValue(basePeriod, row.getValue);
            ttmVal = ttm.value;
            ttmReason = ttm.reason;
        }

        // CAGR
        const cagr = cagrValue(basePeriod, row.getValue);
        const cagrVal = cagr.value;
        const cagrReason = cagr.reason;

        return {
            code: row.code,
            label: row.label,
            unit: row.unit,
            baseCell: {periodId: basePeriod, value: baseVal, reason: baseMissing ? t('TSX003A_REASON_NO_DATA') : null},
            compareCell: {periodId: comparePeriod, value: compareVal, reason: compareMissing ? t('TSX003A_REASON_NO_DATA') : null},
            deltaCell: {periodId: `${basePeriod}←${comparePeriod}`, value: delta, reason: deltaReason},
            yoyCell: {periodId: yoyPid ?? basePeriod, value: yoyVal, reason: yoyReason},
            ttmCell: {periodId: basePeriod, value: ttmVal, reason: ttmReason},
            cagrCell: {periodId: `${PERIODS[0]}→${basePeriod}`, value: cagrVal, reason: cagrReason},
        };
    });
}

// ============ Screen Registration ============

const TSX003_A_REG = defineScreenRegistration({
    path: 'tsx/003/a',
    layout: {screenTitle: 'TSX 003 — So sánh kỳ'},
    parentScreen: 'TSX001A',
});

// ============ ViewModel ============

@Bean(TSX003_A_REG)
export class Tsx003A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');
    readonly allPeriods = ref<string[]>([]);
    readonly basePeriod = ref<string>('');
    readonly comparePeriod = ref<string>('');
    readonly comparisonRows = ref<ComparisonRow[]>([]);

    // ---- computed ----
    readonly visiblePeriods = computed(() => this.allPeriods.value);
    readonly hasData = computed(() => this.allPeriods.value.length >= 2);
    readonly baseLabel = computed(() => this.basePeriod.value);
    readonly compareLabel = computed(() => this.comparePeriod.value);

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
            this.allPeriods.value = spine.availablePeriods;
            // Default: base = last period, compare = second-to-last
            const periods = spine.availablePeriods;
            this.basePeriod.value = periods[periods.length - 1];
            this.comparePeriod.value = periods[periods.length - 2];
            this.comparisonRows.value = buildComparisonRows(
                this.basePeriod.value,
                this.comparePeriod.value,
            );
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX003A_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadData();
    }

    setBasePeriod(pid: string): void {
        this.basePeriod.value = pid;
        this.recompute();
    }

    setComparePeriod(pid: string): void {
        this.comparePeriod.value = pid;
        this.recompute();
    }

    goBack(): void {
        void this.showToast(t('TSX003A_BACK'), false);
    }

    private recompute(): void {
        this.comparisonRows.value = buildComparisonRows(
            this.basePeriod.value,
            this.comparePeriod.value,
        );
    }

    formatValue(value: number | null, unit: 'pct' | 'ratio' | 'money' | 'score'): string {
        if (value === null) return t('TSX003A_NO_VALUE');
        if (unit === 'money') {
            const vnd = value / 1_000_000_000; // convert to tỷ VND
            return `${vnd.toLocaleString('vi-VN', {minimumFractionDigits: 2, maximumFractionDigits: 2})} tỷ`;
        }
        if (unit === 'pct') {
            return `${value.toLocaleString('vi-VN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}%`;
        }
        if (unit === 'ratio') {
            return value.toLocaleString('vi-VN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
        }
        return value.toLocaleString('vi-VN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
    }

    cellReason(cell: ComparisonCell): string | null {
        return cell.reason;
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
