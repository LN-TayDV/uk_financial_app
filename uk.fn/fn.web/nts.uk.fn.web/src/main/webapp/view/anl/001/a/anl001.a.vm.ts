/**
 * ANL 001 — A: Phân tích danh mục (Portfolio Analytics)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ANL001_A')`).
 *
 * Screen type: S2 — Analytics Dashboard (SPEC §4.3).
 * Tabs: performance, allocation, risk, rebalance.
 *
 * Evidence labels (prototype): FINANCIAL_REFERENCE, DERIVED, MOCK.
 * DOMAIN_GAP/UNVERIFIED: no verified runtime portfolio/position/risk entities wired;
 * benchmark/currency/tax/fees not reconciled.
 *
 * Backend: mock — SPEC §7 cần endpoints portfolio/holdings/risk; chưa có (GAP-ANL001-01).
 *
 * Fixture lấy từ prototype `anl/001/a/anl001.vm.ts` (mock data, 6 holdings,
 * 7 allocation sectors, 7 performance periods) — giữ nguyên giá trị, đổi sang class ScreenModel.
 *
 * Business rule (SPEC §4–§9, khớp BR-ANL):
 *   - BR-ANL-008 — drift threshold = 5% (configurable), breach khi |drift| >= 5%.
 *   - BR-ANL-015 — Treynor = (Rp − Rf) / β, edge case β = 0 → null.
 *   - AC-4 — CTA rebalance hiện khi Σ|drift| > 10% (không phải theo breachCount).
 *   - UX-ANL001-03 — export Excel CSV holdings (fix: trước chỉ toast placeholder).
 *   - UX-ANL001-07 — provenance bar: as-of + nguồn truy vết.
 *   - UX-ANL001-06 — alpha 3-tier: 🔴 < 0 · 🟡 0–1% · ✅ > 1%.
 *
 * i18n keys (vi/en parity, SPEC §13): ANL001A_1..ANL001A_104.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export type TabName = 'performance' | 'allocation' | 'risk' | 'rebalance';
export type Period = '1W' | '1M' | '3M' | '6M' | '1Y' | '3Y' | 'ALL';

export interface PortfolioData {
    id: string;
    name: string;
    alpha: number;
    beta: number;
    totalReturn: number;
    ytd: number;
    benchmarkReturn: number;
    currency: string;
    asOf: string;
    evidence: string;
}

export interface RiskData {
    volatility: number;
    var95: number;
    sharpe: number;
    maxDrawdown: number;
    sortino: number;
    trackingError: number;
    cvar: number;
    infoRatio: number;
    treynor: number;
    correlation: number;
    period: string;
    calculatedAt: string;
    evidence: string;
}

export interface BenchmarkRiskData {
    volatility: number;
    var95: number;
    sharpe: number;
    maxDrawdown: number;
    evidence: string;
}

export interface Holding {
    symbol: string;
    name: string;
    sector: string;
    value: number;
    percentage: number;
    gainLoss: number;
    gainLossPct: number;
    trend: 'up' | 'down' | 'neutral';
    evidence: string;
}

export interface Allocation {
    sector: string;
    current: number;
    target: number;
    drift: number;
}

export interface PerformancePoint {
    period: string;
    portfolio: number;
    benchmark: number;
}

export type EvidenceTier = 'VERIFIED' | 'DERIVED' | 'FINANCIAL_REFERENCE' | 'MOCK' | 'UNVERIFIED' | 'DOMAIN_GAP';

export interface MetricTrace {
    id: string;
    labelKey: I18nKey;
    formula: string;
    source: string;
    period: string;
    evidence: EvidenceTier;
    bookRef?: string;
    unit: string;
}

export interface ComparisonRow {
    id: string;
    labelKey: I18nKey;
    portfolio: number | null;
    benchmark: number | null;
    diff: number | null;
    formula: string;
    source: string;
    evidence: EvidenceTier;
    format: 'percent' | 'ratio' | 'number';
    higherIsBetter: boolean;
}

export interface AttributionRow {
    symbol: string;
    name: string;
    sector: string;
    weight: number;
    gainLossPct: number;
    contribution: number;
    contributionPp: number;
}

export interface TrendCell {
    period: string;
    portfolio: number;
    benchmark: number;
    alpha: number;
}

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'ANL001A_1': 'Phân tích danh mục',
    'ANL001A_2': 'Tổng lợi nhuận',
    'ANL001A_3': 'DOMAIN_GAP',
    'ANL001A_4': 'Làm mới',
    'ANL001A_5': 'So benchmark',
    'ANL001A_6': '1 năm',
    'ANL001A_7': '3 năm',
    'ANL001A_8': 'Hiệu suất so benchmark (MOCK)',
    'ANL001A_9': 'Ngành',
    'ANL001A_10': 'Mã CK',
    'ANL001A_11': '1Y',
    'ANL001A_12': '3Y',
    'ANL001A_13': '% Tỷ trọng',
    'ANL001A_14': 'Giá trị',
    'ANL001A_15': 'Lãi/Lỗ',
    'ANL001A_16': 'Xu hướng',
    'ANL001A_17': 'Danh mục',
    'ANL001A_18': 'Alpha',
    'ANL001A_19': 'Beta',
    'ANL001A_20': 'YTD',
    'ANL001A_21': 'Biến động',
    'ANL001A_22': 'Sharpe',
    'ANL001A_23': 'Sortino',
    'ANL001A_24': 'Max DD',
    'ANL001A_25': 'VaR 95%',
    'ANL001A_26': 'CVaR 95%',
    'ANL001A_27': 'TE',
    'ANL001A_28': 'Benchmark',
    'ANL001A_29': 'IR',
    'ANL001A_30': 'Drift tổng',
    'ANL001A_31': 'Vượt giới hạn',
    'ANL001A_32': 'Đang tải...',
    'ANL001A_33': 'Không có dữ liệu',
    'ANL001A_34': 'Đã xảy ra lỗi',
    'ANL001A_35': 'Thử lại',
    'ANL001A_36': 'Danh sách chứng khoán (MOCK)',
    'ANL001A_37': 'Ngành',
    'ANL001A_38': 'Chỉ số rủi ro (MOCK)',
    'ANL001A_39': 'Làm mới',
    'ANL001A_40': 'Đề xuất cân bằng lại',
    'ANL001A_41': '1W',
    'ANL001A_42': '1M',
    'ANL001A_43': '3M',
    'ANL001A_44': '6M',
    'ANL001A_45': 'Tất cả',
    'ANL001A_46': 'So sánh',
    'ANL001A_47': 'Cân bằng lại →',
    'ANL001A_48': 'Lợi nhuận YTD',
    'ANL001A_49': 'Hiện tại',
    'ANL001A_50': 'Xuất Excel',
    'ANL001A_51': 'Mục tiêu',
    'ANL001A_52': 'So benchmark',
    'ANL001A_53': 'Kỳ',
    'ANL001A_54': 'Tên',
    'ANL001A_55': 'Dữ liệu minh họa (MOCK) · so benchmark VN-Index · DOMAIN_GAP entity Portfolio/Position runtime',
    'ANL001A_56': 'Danh mục',
    'ANL001A_57': 'Benchmark',
    'ANL001A_58': 'Lợi nhuận (%)',
    'ANL001A_59': 'Hiệu suất',
    'ANL001A_60': '1 năm',
    'ANL001A_61': 'Trạng thái',
    'ANL001A_62': 'Trong ngưỡng',
    'ANL001A_63': 'Vượt ngưỡng',
    'ANL001A_64': 'Xem',
    'ANL001A_65': 'Chỉ số (100 = đầu kỳ)',
    'ANL001A_66': 'Lợi nhuận kỳ',
    'ANL001A_67': 'Biểu đồ tròn',
    'ANL001A_68': 'Biểu đồ cột',
    'ANL001A_69': 'Phân tích phân bổ',
    'ANL001A_70': 'Mua',
    'ANL001A_71': 'Phân bổ',
    'ANL001A_72': 'Bán',
    'ANL001A_73': 'Vượt vị thế',
    'ANL001A_74': 'Thiếu vị thế',
    'ANL001A_75': 'Lệnh đề xuất',
    'ANL001A_76': 'Tóm tắt cân bằng lại',
    'ANL001A_77': 'Ngưỡng lệch',
    'ANL001A_78': 'Ma trận so sánh',
    'ANL001A_79': 'Chỉ số so sánh (danh mục vs benchmark)',
    'ANL001A_80': 'Cùng kỳ',
    'ANL001A_81': 'Hiệu suất so benchmark (MOCK)',
    'ANL001A_82': 'Chênh lệch',
    'ANL001A_83': 'Rủi ro',
    'ANL001A_84': 'Công thức',
    'ANL001A_85': 'Nguồn dữ liệu',
    'ANL001A_86': 'Bằng chứng',
    'ANL001A_87': 'Đơn vị',
    'ANL001A_88': 'Hệ số tương quan',
    'ANL001A_89': 'Truy vết chỉ số',
    'ANL001A_90': 'Truy vết',
    'ANL001A_91': 'Đóng góp lợi nhuận',
    'ANL001A_92': 'Đóng góp',
    'ANL001A_93': 'Tỷ trọng',
    'ANL001A_94': 'Cân bằng lại',
    'ANL001A_95': 'Lãi/lỗ kỳ',
    'ANL001A_96': 'Phân tích đóng góp (attribution)',
    'ANL001A_97': 'Biến động năm',
    'ANL001A_98': 'Treynor Ratio',
    'ANL001A_99': 'Cập nhật',
    'ANL001A_100': 'Nguồn',
    'ANL001A_101': 'MOCK',
    'ANL001A_102': 'DERIVED',
    'ANL001A_103': 'FIN_REF',
    'ANL001A_104': 'UNVERIFIED',
} as const;

export const I18N_EN: Record<string, string> = {
    'ANL001A_1': 'Portfolio Analytics',
    'ANL001A_2': 'Total Return',
    'ANL001A_3': 'DOMAIN_GAP',
    'ANL001A_4': 'Refresh',
    'ANL001A_5': 'vs benchmark',
    'ANL001A_6': '1 Year',
    'ANL001A_7': '3 Years',
    'ANL001A_8': 'Performance vs benchmark (MOCK)',
    'ANL001A_9': 'Sector',
    'ANL001A_10': 'Symbol',
    'ANL001A_11': '1Y',
    'ANL001A_12': '3Y',
    'ANL001A_13': '% Weight',
    'ANL001A_14': 'Value',
    'ANL001A_15': 'Gain/Loss',
    'ANL001A_16': 'Trend',
    'ANL001A_17': 'Portfolio',
    'ANL001A_18': 'Alpha',
    'ANL001A_19': 'Beta',
    'ANL001A_20': 'YTD',
    'ANL001A_21': 'Volatility',
    'ANL001A_22': 'Sharpe Ratio',
    'ANL001A_23': 'Sortino Ratio',
    'ANL001A_24': 'Max Drawdown',
    'ANL001A_25': 'VaR 95%',
    'ANL001A_26': 'CVaR 95%',
    'ANL001A_27': 'Tracking Error',
    'ANL001A_28': 'Benchmark',
    'ANL001A_29': 'Info Ratio',
    'ANL001A_30': 'Total Drift',
    'ANL001A_31': 'Positions Exceeded',
    'ANL001A_32': 'Loading...',
    'ANL001A_33': 'No data available',
    'ANL001A_34': 'An error occurred',
    'ANL001A_35': 'Retry',
    'ANL001A_36': 'Holdings (MOCK)',
    'ANL001A_37': 'Sector',
    'ANL001A_38': 'Risk metrics (MOCK)',
    'ANL001A_39': 'Refresh',
    'ANL001A_40': 'Rebalance Recommendations',
    'ANL001A_41': '1W',
    'ANL001A_42': '1M',
    'ANL001A_43': '3M',
    'ANL001A_44': '6M',
    'ANL001A_45': 'All',
    'ANL001A_46': 'Compare',
    'ANL001A_47': 'Rebalance →',
    'ANL001A_48': 'YTD Return',
    'ANL001A_49': 'Current',
    'ANL001A_50': 'Export Excel',
    'ANL001A_51': 'Target',
    'ANL001A_52': 'vs benchmark',
    'ANL001A_53': 'Period',
    'ANL001A_54': 'Name',
    'ANL001A_55': 'Illustrative data (MOCK) · vs VN-Index benchmark · DOMAIN_GAP runtime Portfolio/Position entities',
    'ANL001A_56': 'Portfolio',
    'ANL001A_57': 'Benchmark',
    'ANL001A_58': 'Return (%)',
    'ANL001A_59': 'Performance',
    'ANL001A_60': '1 Year',
    'ANL001A_61': 'Status',
    'ANL001A_62': 'Within threshold',
    'ANL001A_63': 'Threshold breached',
    'ANL001A_64': 'View',
    'ANL001A_65': 'Index (100 = period start)',
    'ANL001A_66': 'Period return',
    'ANL001A_67': 'Pie chart',
    'ANL001A_68': 'Bar chart',
    'ANL001A_69': 'Allocation analysis',
    'ANL001A_70': 'Buy',
    'ANL001A_71': 'Allocation',
    'ANL001A_72': 'Sell',
    'ANL001A_73': 'Overweight',
    'ANL001A_74': 'Underweight',
    'ANL001A_75': 'Proposed trades',
    'ANL001A_76': 'Rebalance summary',
    'ANL001A_77': 'Drift threshold',
    'ANL001A_78': 'Comparison matrix',
    'ANL001A_79': 'Metric comparison (portfolio vs benchmark)',
    'ANL001A_80': 'Same period',
    'ANL001A_81': 'Performance vs benchmark (MOCK)',
    'ANL001A_82': 'Difference',
    'ANL001A_83': 'Risk',
    'ANL001A_84': 'Formula',
    'ANL001A_85': 'Data source',
    'ANL001A_86': 'Evidence',
    'ANL001A_87': 'Unit',
    'ANL001A_88': 'Correlation',
    'ANL001A_89': 'Metric traceability',
    'ANL001A_90': 'Trace',
    'ANL001A_91': 'Return contribution',
    'ANL001A_92': 'Contribution',
    'ANL001A_93': 'Weight',
    'ANL001A_94': 'Rebalance',
    'ANL001A_95': 'Period P&L',
    'ANL001A_96': 'Contribution analysis (attribution)',
    'ANL001A_97': 'Annual volatility',
    'ANL001A_98': 'Treynor Ratio',
    'ANL001A_99': 'Updated',
    'ANL001A_100': 'Source',
    'ANL001A_101': 'MOCK',
    'ANL001A_102': 'DERIVED',
    'ANL001A_103': 'FIN_REF',
    'ANL001A_104': 'UNVERIFIED',
} as const;

export type I18nKey = keyof typeof I18N_VI;

let currentLang = 'vi';

export function setLang(lang: 'vi' | 'en'): void {
    currentLang = lang;
}

export function t(key: I18nKey): string {
    return (currentLang === 'en' ? I18N_EN : I18N_VI)[key] ?? key;
}

// ============ Constants ============

export const RISK_FREE_RATE = 4;

export const DRIFT_THRESHOLD = 5;

export const periods: Period[] = ['1W', '1M', '3M', '6M', '1Y', '3Y', 'ALL'];

export const periodLabels: Record<Period, I18nKey> = {
    '1W': 'ANL001A_41',
    '1M': 'ANL001A_42',
    '3M': 'ANL001A_43',
    '6M': 'ANL001A_44',
    '1Y': 'ANL001A_11',
    '3Y': 'ANL001A_12',
    'ALL': 'ANL001A_45',
};

export const PORTFOLIOS = [
    {value: 'main', label: t('ANL001A_17')},
    {value: 'lt', label: 'Danh mục dài hạn'},
    {value: 'st', label: 'Danh mục ngắn hạn'},
];

export {PORTFOLIOS as portfolios};

export const SECTOR_COLORS: Record<string, string> = {
    'Tài chính': '#2563eb',
    'Bất động sản': '#10b981',
    'Tiêu dùng': '#8b5cf6',
    'Công nghệ': '#ec4899',
    'Năng lượng': '#f59e0b',
    'Y tế': '#14b8a6',
    'Khác': '#94a3b8',
};

// ============ Mock Data Store ============

const MOCK_PORTFOLIO: PortfolioData = {
    id: 'main',
    name: 'Danh mục chính',
    alpha: 2.35,
    beta: 1.24,
    totalReturn: 18.5,
    ytd: 8.2,
    benchmarkReturn: 16.15,
    currency: 'VND',
    asOf: '2026-10-31T08:00:00+07:00',
    evidence: 'MOCK/DERIVED',
};

const MOCK_RISK: RiskData = {
    volatility: 18.2,
    var95: -2.1,
    sharpe: 1.45,
    maxDrawdown: -12.5,
    sortino: 1.82,
    trackingError: 4.2,
    cvar: -3.1,
    infoRatio: 0.56,
    treynor: 0.87,
    correlation: 0.91,
    period: '1Y',
    calculatedAt: '2026-10-31T08:00:00+07:00',
    evidence: 'MOCK/UNVERIFIED',
};

const MOCK_BENCHMARK_RISK: BenchmarkRiskData = {
    volatility: 15.8,
    var95: -1.8,
    sharpe: 1.12,
    maxDrawdown: -9.6,
    evidence: 'MOCK/DERIVED',
};

const MOCK_HOLDINGS: Holding[] = [
    {symbol: 'VNM', name: 'Vinamilk', sector: 'Tiêu dùng', value: 1520000000, percentage: 15.2, gainLoss: 230000000, gainLossPct: 3.7, trend: 'up', evidence: 'MOCK'},
    {symbol: 'FPT', name: 'FPT Corp', sector: 'Công nghệ', value: 1050000000, percentage: 10.5, gainLoss: 105000000, gainLossPct: 9.1, trend: 'up', evidence: 'MOCK'},
    {symbol: 'VHM', name: 'Vinhomes', sector: 'Bất động sản', value: 1200000000, percentage: 12.0, gainLoss: -60000000, gainLossPct: -7.9, trend: 'down', evidence: 'MOCK'},
    {symbol: 'VPB', name: 'VPBank', sector: 'Tài chính', value: 980000000, percentage: 9.8, gainLoss: 49000000, gainLossPct: 5.3, trend: 'up', evidence: 'MOCK'},
    {symbol: 'TCB', name: 'Techcombank', sector: 'Tài chính', value: 870000000, percentage: 8.7, gainLoss: -29000000, gainLossPct: -3.2, trend: 'down', evidence: 'MOCK'},
];

const MOCK_ALLOCATION: Allocation[] = [
    {sector: 'Tài chính', current: 25.3, target: 20.0, drift: 5.3},
    {sector: 'Tiêu dùng', current: 20.0, target: 20.0, drift: 0.0},
    {sector: 'Bất động sản', current: 15.0, target: 20.0, drift: -5.0},
    {sector: 'Công nghệ', current: 12.5, target: 15.0, drift: -2.5},
    {sector: 'Năng lượng', current: 8.0, target: 10.0, drift: -2.0},
    {sector: 'Y tế', current: 7.2, target: 8.0, drift: -0.8},
    {sector: 'Khác', current: 12.0, target: 7.0, drift: 5.0},
];

const MOCK_PERFORMANCE: PerformancePoint[] = [
    {period: '1W', portfolio: 1.2, benchmark: 0.8},
    {period: '1M', portfolio: 3.5, benchmark: 2.1},
    {period: '3M', portfolio: 8.2, benchmark: 6.4},
    {period: '6M', portfolio: 12.1, benchmark: 9.8},
    {period: '1Y', portfolio: 18.5, benchmark: 14.2},
    {period: '3Y', portfolio: 45.3, benchmark: 38.1},
    {period: 'ALL', portfolio: 89.7, benchmark: 72.4},
];

// ============ Domain Operations ============

export function computeTreynorRatio(
    annualReturn: number,
    beta: number,
    riskFreeRate: number = RISK_FREE_RATE,
): number | null {
    if (beta === 0) return null;
    return (annualReturn - riskFreeRate) / beta;
}

export function driftStatus(drift: number): 'breach' | 'ok' {
    return Math.abs(drift) >= DRIFT_THRESHOLD ? 'breach' : 'ok';
}

export function fmtMoney(amount: number): string {
    if (Math.abs(amount) >= 1e9) {
        return `${(amount / 1e9).toFixed(2)} ${currentLang === 'vi' ? 'Tỷ' : 'B'}`;
    }
    if (Math.abs(amount) >= 1e6) {
        return `${(amount / 1e6).toFixed(0)} ${currentLang === 'vi' ? 'Tr' : 'M'}`;
    }
    return amount.toLocaleString(currentLang === 'vi' ? 'vi-VN' : 'en-US');
}

export function fmtPct(value: number): string {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
}

export function evidenceLabel(e: EvidenceTier): string {
    switch (e) {
        case 'MOCK': return t('ANL001A_101');
        case 'DERIVED': return t('ANL001A_102');
        case 'FINANCIAL_REFERENCE': return t('ANL001A_103');
        case 'UNVERIFIED': return t('ANL001A_104');
        case 'DOMAIN_GAP': return t('ANL001A_3');
        default: return 'VERIFIED';
    }
}

export function fmtComparisonValue(row: ComparisonRow, v: number | null): string {
    if (v === null || Number.isNaN(v)) return '—';
    if (row.format === 'ratio') return v.toFixed(2);
    if (row.format === 'percent') return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
    return v.toFixed(2);
}

// ============ Screen Registration ============

const ANL001_A_REG = defineScreenRegistration({
    path: 'anl/001/a',
    layout: {screenTitle: 'ANL 001 — Phân tích danh mục'},
});

// ============ ViewModel ============

@Bean(ANL001_A_REG)
export class Anl001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL');
    readonly currentTab = ref<TabName>('performance');
    readonly currentPeriod = ref<Period>('1Y');
    readonly selectedPortfolio = ref('main');

    readonly portfolio = ref<PortfolioData | null>(null);
    readonly risk = ref<RiskData | null>(null);
    readonly benchmarkRisk = ref<BenchmarkRiskData | null>(null);
    readonly holdings = ref<Holding[]>([]);
    readonly allocations = ref<Allocation[]>([]);
    readonly performanceData = ref<PerformancePoint[]>([]);

    readonly toastMessage = ref('');
    readonly toastType = ref<'success' | 'error'>('success');
    readonly showToast = ref(false);

    // Allocation chart toggle
    readonly allocChartType = ref<'pie' | 'bar'>('pie');

    // ---- computed ----
    readonly alphaClass = computed(() => {
        const v = this.portfolio.value?.alpha ?? 0;
        if (v < 0) return 'negative';
        if (v <= 1) return 'warn';
        return 'positive';
    });

    readonly betaClass = computed(() => (this.portfolio.value?.beta ?? 0) >= 0 ? 'positive' : 'negative');
    readonly totalReturnClass = computed(() => (this.portfolio.value?.totalReturn ?? 0) >= 0 ? 'positive' : 'negative');
    readonly ytdClass = computed(() => (this.portfolio.value?.ytd ?? 0) >= 0 ? 'positive' : 'negative');

    readonly alphaValue = computed(() => {
        const v = this.portfolio.value?.alpha ?? 0;
        return `${v >= 0 ? '+' : ''}${v.toFixed(2)}%`;
    });

    readonly betaValue = computed(() => this.portfolio.value?.beta?.toFixed(2) ?? '-');
    readonly totalReturnValue = computed(() => {
        const v = this.portfolio.value?.totalReturn ?? 0;
        return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
    });

    readonly ytdValue = computed(() => {
        const v = this.portfolio.value?.ytd ?? 0;
        return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`;
    });

    readonly performanceSeries = computed(() => normalizeSeries(this.performanceData.value, this.currentPeriod.value));

    readonly comparisonRows = computed<ComparisonRow[]>(() => {
        const r = this.risk.value;
        const br = this.benchmarkRisk.value;
        if (!r) return [];
        const corr = r.correlation;
        return [
            {
                id: 'volatility', labelKey: 'ANL001A_21',
                portfolio: r.volatility, benchmark: br?.volatility ?? null,
                diff: br ? +(r.volatility - br.volatility).toFixed(1) : null,
                formula: 'StdDev × √252', source: 'Returns (PFL+SEC)',
                evidence: 'UNVERIFIED', format: 'percent', higherIsBetter: false,
            },
            {
                id: 'sharpe', labelKey: 'ANL001A_22',
                portfolio: r.sharpe, benchmark: br?.sharpe ?? null,
                diff: br ? +(r.sharpe - br.sharpe).toFixed(2) : null,
                formula: '(Rp−Rf)/σp', source: 'Returns + Rf',
                evidence: 'FINANCIAL_REFERENCE', format: 'ratio', higherIsBetter: true,
            },
            {
                id: 'maxDrawdown', labelKey: 'ANL001A_24',
                portfolio: r.maxDrawdown, benchmark: br?.maxDrawdown ?? null,
                diff: br ? +(r.maxDrawdown - br.maxDrawdown).toFixed(1) : null,
                formula: 'max[(peak−trough)/peak]', source: 'Price history',
                evidence: 'FINANCIAL_REFERENCE', format: 'percent', higherIsBetter: true,
            },
            {
                id: 'var95', labelKey: 'ANL001A_25',
                portfolio: r.var95, benchmark: br?.var95 ?? null,
                diff: br ? +(r.var95 - br.var95).toFixed(1) : null,
                formula: 'quantile(returns,5%)', source: 'Return dist.',
                evidence: 'FINANCIAL_REFERENCE', format: 'percent', higherIsBetter: false,
            },
            {
                id: 'treynor', labelKey: 'ANL001A_98',
                portfolio: r.treynor, benchmark: null, diff: null,
                formula: '(Rp−Rf)/β', source: 'Excess + β',
                evidence: 'FINANCIAL_REFERENCE', format: 'ratio', higherIsBetter: true,
            },
            {
                id: 'correlation', labelKey: 'ANL001A_88',
                portfolio: corr, benchmark: null, diff: null,
                formula: 'Cov(Rp,Rm)/(σp·σm)', source: 'Returns (PFL+Index)',
                evidence: 'MOCK', format: 'ratio', higherIsBetter: true,
            },
        ];
    });

    readonly trendMatrix = computed<TrendCell[]>(() =>
        this.performanceSeries.value.map((pt) => ({
            period: pt.period,
            portfolio: pt.portfolio,
            benchmark: pt.benchmark,
            alpha: +(pt.portfolio - pt.benchmark).toFixed(2),
        }))
    );

    /** Truy vết chỉ số — phủ mọi KPI/rủi ro/drift hiển thị trên màn (SPEC § traceability). */
    readonly metricTraces = computed<MetricTrace[]>(() => {
        const period = this.risk.value?.period ?? '1Y';
        return [
            {id: 'alpha', labelKey: 'ANL001A_18', formula: 'Rp − Rb', source: 'Returns (PFL+Index)', period, evidence: 'DERIVED', unit: '%'},
            {id: 'beta', labelKey: 'ANL001A_19', formula: 'Cov(Rp,Rm)/σm²', source: 'Returns (PFL+Index)', period, evidence: 'DERIVED', unit: 'x'},
            {id: 'volatility', labelKey: 'ANL001A_21', formula: 'StdDev × √252', source: 'Returns (PFL+SEC)', period, evidence: 'UNVERIFIED', unit: '%'},
            {id: 'sharpe', labelKey: 'ANL001A_22', formula: '(Rp−Rf)/σp', source: 'Returns + Rf', period, evidence: 'FINANCIAL_REFERENCE', unit: 'x'},
            {id: 'sortino', labelKey: 'ANL001A_23', formula: '(Rp−Rf)/σd', source: 'Returns + Rf', period, evidence: 'FINANCIAL_REFERENCE', unit: 'x'},
            {id: 'maxDrawdown', labelKey: 'ANL001A_24', formula: 'max[(peak−trough)/peak]', source: 'Price history', period, evidence: 'FINANCIAL_REFERENCE', unit: '%'},
            {id: 'var95', labelKey: 'ANL001A_25', formula: 'quantile(returns,5%)', source: 'Return dist.', period, evidence: 'FINANCIAL_REFERENCE', unit: '%'},
            {id: 'cvar95', labelKey: 'ANL001A_26', formula: 'E[R | R ≤ VaR95]', source: 'Return dist.', period, evidence: 'FINANCIAL_REFERENCE', unit: '%'},
            {id: 'trackingError', labelKey: 'ANL001A_27', formula: 'σ(Rp − Rb)', source: 'Returns (PFL+Index)', period, evidence: 'MOCK', unit: '%'},
            {id: 'infoRatio', labelKey: 'ANL001A_29', formula: '(Rp − Rb)/TE', source: 'Returns (PFL+Index)', period, evidence: 'MOCK', unit: 'x'},
            {id: 'treynor', labelKey: 'ANL001A_98', formula: '(Rp−Rf)/β', source: 'Excess + β', period, evidence: 'FINANCIAL_REFERENCE', unit: 'x', bookRef: 'elton9-Treynor'},
            {id: 'drift', labelKey: 'ANL001A_30', formula: 'Σ|w_cur − w_tgt|', source: 'Allocations', period, evidence: 'DERIVED', unit: '%'},
        ];
    });

    readonly attributionRows = computed<AttributionRow[]>(() =>
        this.holdings.value
            .map((h) => ({
                symbol: h.symbol,
                name: h.name,
                sector: h.sector,
                weight: h.percentage,
                gainLossPct: h.gainLossPct,
                contribution: +(h.percentage * h.gainLossPct / 100).toFixed(3),
                contributionPp: +(h.percentage * h.gainLossPct / 100).toFixed(1),
            }))
            .sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution))
    );

    readonly totalAttribution = computed(() =>
        +this.attributionRows.value.reduce((s, r) => s + r.contribution, 0).toFixed(1)
    );

    readonly asOfLabel = computed(() => {
        const raw = this.portfolio.value?.asOf || this.risk.value?.calculatedAt;
        if (!raw) return '';
        const d = new Date(raw);
        const locale = currentLang === 'vi' ? 'vi-VN' : 'en-US';
        const ts = d.toLocaleString(locale, {hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric'});
        return `${t('ANL001A_99')}: ${ts} · ${t('ANL001A_100')}: PFL + SEC + ${t('ANL001A_57')}`;
    });

    readonly treynorValue = computed(() => (this.risk.value?.treynor ?? 0).toFixed(2));

    readonly totalDrift = computed(() =>
        this.allocations.value.reduce((s, a) => s + Math.abs(a.drift), 0)
    );

    readonly breachCount = computed(() =>
        this.allocations.value.filter((a) => Math.abs(a.drift) >= 5).length
    );

    readonly driftThreshold = DRIFT_THRESHOLD;

    readonly totalDriftClass = computed(() =>
        this.totalDrift.value >= 10 ? 'drift--breach' : this.totalDrift.value >= 5 ? 'drift--warn' : 'drift--ok'
    );

    readonly previewTrades = computed(() =>
        this.allocations.value
            .filter((a) => Math.abs(a.drift) >= 5)
            .map((a) => ({
                action: a.drift > 0 ? 'SELL' : 'BUY',
                symbol: a.sector.slice(0, 3).toUpperCase(),
                value: Math.abs(a.drift) * 10000000,
                reason: a.drift > 0 ? t('ANL001A_73') : t('ANL001A_74'),
            }))
    );

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    async loadData(): Promise<void> {
        this.screenState.value = 'LOADING';
        try {
            await new Promise((r) => setTimeout(r, 400));
            this.portfolio.value = {
                ...MOCK_PORTFOLIO,
                alpha: +(MOCK_PORTFOLIO.totalReturn - MOCK_PORTFOLIO.benchmarkReturn).toFixed(2),
            };
            this.risk.value = MOCK_RISK;
            this.benchmarkRisk.value = MOCK_BENCHMARK_RISK;
            this.holdings.value = MOCK_HOLDINGS;
            this.allocations.value = MOCK_ALLOCATION;
            this.performanceData.value = MOCK_PERFORMANCE;
            this.screenState.value = this.holdings.value.length ? 'LOADED' : 'ERROR';
            if (!this.holdings.value.length) {
                this.showToastMsg(t('ANL001A_36'), 'error');
            }
        } catch {
            this.screenState.value = 'ERROR';
            this.showToastMsg(t('ANL001A_37'), 'error');
        }
    }

    // ---- actions ----
    switchTab(tab: TabName): void {
        this.currentTab.value = tab;
    }

    changePeriod(period: Period): void {
        this.currentPeriod.value = period;
        this.showToastMsg(`${t('ANL001A_53')}: ${t(periodLabels[period])}`, 'success');
    }

    selectPortfolio(p: string): void {
        this.selectedPortfolio.value = p;
        void this.loadData();
    }

    showToastMsg(msg: string, type: 'success' | 'error' = 'success'): void {
        this.toastMessage.value = msg;
        this.toastType.value = type;
        this.showToast.value = true;
        setTimeout(() => {
            this.showToast.value = false;
        }, 3000);
    }

    onRefresh(): void {
        void this.loadData();
        this.showToastMsg(`${t('ANL001A_4')} ✓`, 'success');
    }

    onExport(): void {
        this.exportExcel();
    }

    onRebalance(): void {
        this.switchTab('rebalance');
    }

    onRebalanceCTA(): void {
        this.showToastMsg(`${t('ANL001A_42')} — ${t('ANL001A_53')}`, 'success');
    }

    exportExcel(): void {
        const rows = this.holdings.value;
        const headers = [
            t('ANL001A_17'),
            t('ANL001A_55'),
            t('ANL001A_38'),
            t('ANL001A_19'),
            t('ANL001A_18'),
            t('ANL001A_20'),
        ];
        const lines = rows.map((h) => [h.symbol, h.name, h.sector, String(h.value), h.percentage.toFixed(1), String(h.gainLoss)].join(','));
        const csv = [headers.join(','), ...lines].join('\n');
        const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `anl001-holdings-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        this.showToastMsg(`${t('ANL001A_5')} ✓`, 'success');
    }

    sectorColor(sector: string): string {
        return SECTOR_COLORS[sector] ?? '#64748b';
    }
}

// ============ Helper functions (exported for tests) ============

export function normalizeSeries(points: PerformancePoint[], period: Period): PerformancePoint[] {
    const idx = points.findIndex((p) => p.period === period);
    if (idx < 0) return [];
    return points.slice(0, idx + 1);
}
