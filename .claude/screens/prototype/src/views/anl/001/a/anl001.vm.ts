/**
 * ANL001 - Portfolio Analytics
 * Evidence labels (prototype): FINANCIAL_REFERENCE (return/risk attribution concepts, benchmark comparison, allocation drift/rebalance decision framing);
 * DERIVED (alpha shown as excess return proxy, drift totals/breach counts from weights); MOCK (portfolio, holdings, prices, risk metrics, performance series).
 * DOMAIN_GAP/UNVERIFIED: no verified runtime portfolio/position/risk entities wired in prototype; benchmark/currency/tax/fees not reconciled.
 */
import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

export type TabName = 'performance' | 'allocation' | 'risk' | 'rebalance'
export type Period = '1W' | '1M' | '3M' | '6M' | '1Y' | '3Y' | 'ALL'

export interface PortfolioData { id:string; name:string; alpha:number; beta:number; totalReturn:number; ytd:number; benchmarkReturn:number; currency:string; asOf:string; evidence:string }
export interface RiskData {
    volatility:number; var95:number; sharpe:number; maxDrawdown:number; sortino:number;
    trackingError:number; cvar:number; infoRatio:number; treynor:number;
    /** ρ(Rp, Rm) — unit-free [−1,1]. MOCK: cần daily return series để tính thật (DOMAIN_GAP runtime). */
    correlation:number;
    period:string; calculatedAt:string; evidence:string
}
/** Benchmark (VN-Index) risk data — MOCK: DERIVED từ cùng mock returns, cùng kỳ. */
export interface BenchmarkRiskData { volatility:number; var95:number; sharpe:number; maxDrawdown:number; evidence:string }
export interface Holding { symbol:string; name:string; sector:string; value:number; percentage:number; gainLoss:number; gainLossPct:number; trend:'up'|'down'|'neutral'; evidence:string }
export interface Allocation { sector:string; current:number; target:number; drift:number }
export interface PerformancePoint { period:string; portfolio:number; benchmark:number }

/**
 * Traceability của một chỉ số: công thức → nguồn dữ liệu → kỳ → bằng chứng.
 * Mọi kết luận trên màn phải truy được về đây (SPEC §4.3 "traceability").
 */
export interface MetricTrace {
    id: string
    labelKey: I18nKey
    /** Công thức (thống nhất ký hiệu SPEC §7.2). */
    formula: string
    /** Nguồn dữ liệu — ai sở hữu, không phải ANL tự tạo. */
    source: string
    /** Kỳ tính. */
    period: string
    /** Nhãn bằng chứng: VERIFIED / DERIVED / FINANCIAL_REFERENCE / MOCK / UNVERIFIED / DOMAIN_GAP. */
    evidence: 'VERIFIED' | 'DERIVED' | 'FINANCIAL_REFERENCE' | 'MOCK' | 'UNVERIFIED' | 'DOMAIN_GAP'
    /** Book-evidence id (evidence-registry.md) nếu có. */
    bookRef?: string
    /** Đơn vị của giá trị. */
    unit: string
}

/** Một dòng của ma trận so sánh danh mục vs benchmark. */
export interface ComparisonRow {
    id: string
    labelKey: I18nKey
    portfolio: number | null
    benchmark: number | null
    /** Chênh lệch = portfolio - benchmark (đơn vị của metric). */
    diff: number | null
    /** Công thức + nguồn của metric này. */
    formula: string
    source: string
    evidence: MetricTrace['evidence']
    /** Định dạng hiển thị. */
    format: 'percent' | 'ratio' | 'number'
    /** Chiều tốt — dùng để chọn màu diff (định hướng tăng/giảm là tốt). */
    higherIsBetter: boolean
}

/** Bridge đóng góp lợi nhuận của từng holding (attribution). */
export interface AttributionRow {
    symbol: string
    name: string
    sector: string
    weight: number
    gainLossPct: number
    /** Đóng góp vào lợi nhuận danh mục = weight × gainLossPct. */
    contribution: number
    /** Đóng góp điểm (percentage points). */
    contributionPp: number
}

export const i18n = {
    vi: {
        'ANL001A_1': 'Phân tích danh mục',
        'ANL001A_10': 'Mã CK',
        'ANL001A_100': 'DERIVED',
        'ANL001A_101': 'FIN_REF',
        'ANL001A_102': 'UNVERIFIED',
        'ANL001A_103': 'Chỉ số hiệu suất danh mục',
        'ANL001A_104': 'Nhóm phân tích danh mục',
        'ANL001A_11': '% Tỷ trọng',
        'ANL001A_12': 'Giá trị',
        'ANL001A_13': 'Lãi/Lỗ',
        'ANL001A_14': 'Xu hướng',
        'ANL001A_15': 'Danh mục',
        'ANL001A_16': 'Alpha',
        'ANL001A_17': 'Beta',
        'ANL001A_18': 'YTD',
        'ANL001A_19': 'Biến động',
        'ANL001A_2': 'Tổng lợi nhuận',
        'ANL001A_20': 'Sharpe',
        'ANL001A_21': 'Sortino',
        'ANL001A_22': 'Max DD',
        'ANL001A_23': 'VaR 95%',
        'ANL001A_24': 'CVaR 95%',
        'ANL001A_25': 'TE',
        'ANL001A_26': 'Benchmark',
        'ANL001A_27': 'IR',
        'ANL001A_28': 'Drift tổng',
        'ANL001A_29': 'Vượt giới hạn',
        'ANL001A_3': 'DOMAIN_GAP',
        'ANL001A_30': 'Đang tải...',
        'ANL001A_31': 'Không có dữ liệu',
        'ANL001A_32': 'Đã xảy ra lỗi',
        'ANL001A_33': 'Thử lại',
        'ANL001A_34': 'Danh sách chứng khoán (MOCK)',
        'ANL001A_35': 'Ngành',
        'ANL001A_36': 'Chỉ số rủi ro (MOCK)',
        'ANL001A_37': 'Làm mới',
        'ANL001A_38': 'Đề xuất cân bằng lại',
        'ANL001A_39': '1W',
        'ANL001A_4': 'Kỳ',
        'ANL001A_40': '1M',
        'ANL001A_41': '3M',
        'ANL001A_42': '6M',
        'ANL001A_43': 'Tất cả',
        'ANL001A_44': 'So sánh',
        'ANL001A_45': 'Cân bằng lại →',
        'ANL001A_46': 'Lợi nhuận YTD',
        'ANL001A_47': 'Hiện tại',
        'ANL001A_48': 'Xuất Excel',
        'ANL001A_49': 'Mục tiêu',
        'ANL001A_5': 'So benchmark',
        'ANL001A_50': 'Lệch',
        'ANL001A_51': 'Phân phối lợi nhuận',
        'ANL001A_52': 'Đang phát triển',
        'ANL001A_53': 'Kỳ',
        'ANL001A_54': 'Tên',
        'ANL001A_55': 'Dữ liệu minh họa (MOCK) · so benchmark VN-Index · DOMAIN_GAP entity Portfolio/Position runtime',
        'ANL001A_56': 'Danh mục',
        'ANL001A_57': 'Benchmark',
        'ANL001A_58': 'Lợi nhuận (%)',
        'ANL001A_59': 'Hiệu suất',
        'ANL001A_6': '1 năm',
        'ANL001A_60': 'Trạng thái',
        'ANL001A_61': 'Trong ngưỡng',
        'ANL001A_62': 'Vượt ngưỡng',
        'ANL001A_63': 'Xem',
        'ANL001A_64': 'Chỉ số (100 = đầu kỳ)',
        'ANL001A_65': 'Lợi nhuận kỳ',
        'ANL001A_66': 'Biểu đồ tròn',
        'ANL001A_67': 'Biểu đồ cột',
        'ANL001A_68': 'Phân tích phân bổ',
        'ANL001A_69': 'Mua',
        'ANL001A_7': '3 năm',
        'ANL001A_70': 'Phân bổ',
        'ANL001A_71': 'Bán',
        'ANL001A_72': 'Vượt vị thế',
        'ANL001A_73': 'Thiếu vị thế',
        'ANL001A_74': 'Lệnh đề xuất',
        'ANL001A_75': 'Tóm tắt cân bằng lại',
        'ANL001A_76': 'Ngưỡng lệch',
        'ANL001A_77': 'Ma trận so sánh',
        'ANL001A_78': 'Chỉ số so sánh (danh mục vs benchmark)',
        'ANL001A_79': 'Cùng kỳ',
        'ANL001A_8': 'Hiệu suất so benchmark (MOCK)',
        'ANL001A_80': 'Chênh lệch',
        'ANL001A_81': 'Rủi ro',
        'ANL001A_82': 'Công thức',
        'ANL001A_83': 'Nguồn dữ liệu',
        'ANL001A_84': 'Bằng chứng',
        'ANL001A_85': 'Đơn vị',
        'ANL001A_86': 'Hệ số tương quan',
        'ANL001A_87': 'Truy vết chỉ số',
        'ANL001A_88': 'Truy vết',
        'ANL001A_89': 'Đóng góp lợi nhuận',
        'ANL001A_9': 'Ngành',
        'ANL001A_90': 'Đóng góp',
        'ANL001A_91': 'Tỷ trọng',
        'ANL001A_92': 'Cân bằng lại',
        'ANL001A_93': 'Lãi/lỗ kỳ',
        'ANL001A_94': 'Phân tích đóng góp (attribution)',
        'ANL001A_95': 'Biến động năm',
        'ANL001A_96': 'Treynor Ratio',
        'ANL001A_97': 'Cập nhật',
        'ANL001A_98': 'Nguồn',
        'ANL001A_99': 'MOCK'
    },
    en: {
        'ANL001A_1': 'Portfolio Analytics',
        'ANL001A_10': 'Symbol',
        'ANL001A_100': 'DERIVED',
        'ANL001A_101': 'FIN_REF',
        'ANL001A_102': 'UNVERIFIED',
        'ANL001A_103': 'Portfolio performance indicators',
        'ANL001A_104': 'Portfolio analysis tabs',
        'ANL001A_11': '% Weight',
        'ANL001A_12': 'Value',
        'ANL001A_13': 'Gain/Loss',
        'ANL001A_14': 'Trend',
        'ANL001A_15': 'Portfolio',
        'ANL001A_16': 'Alpha',
        'ANL001A_17': 'Beta',
        'ANL001A_18': 'YTD',
        'ANL001A_19': 'Volatility',
        'ANL001A_2': 'Total Return',
        'ANL001A_20': 'Sharpe Ratio',
        'ANL001A_21': 'Sortino Ratio',
        'ANL001A_22': 'Max Drawdown',
        'ANL001A_23': 'VaR 95%',
        'ANL001A_24': 'CVaR 95%',
        'ANL001A_25': 'Tracking Error',
        'ANL001A_26': 'Benchmark',
        'ANL001A_27': 'Info Ratio',
        'ANL001A_28': 'Total Drift',
        'ANL001A_29': 'Positions Exceeded',
        'ANL001A_3': 'DOMAIN_GAP',
        'ANL001A_30': 'Loading...',
        'ANL001A_31': 'No data available',
        'ANL001A_32': 'An error occurred',
        'ANL001A_33': 'Retry',
        'ANL001A_34': 'Holdings (MOCK)',
        'ANL001A_35': 'Sector',
        'ANL001A_36': 'Risk metrics (MOCK)',
        'ANL001A_37': 'Refresh',
        'ANL001A_38': 'Rebalance Recommendations',
        'ANL001A_39': '1W',
        'ANL001A_4': 'Period',
        'ANL001A_40': '1M',
        'ANL001A_41': '3M',
        'ANL001A_42': '6M',
        'ANL001A_43': 'All',
        'ANL001A_44': 'Compare',
        'ANL001A_45': 'Rebalance →',
        'ANL001A_46': 'YTD Return',
        'ANL001A_47': 'Current',
        'ANL001A_48': 'Export Excel',
        'ANL001A_49': 'Target',
        'ANL001A_5': 'vs benchmark',
        'ANL001A_50': 'Drift',
        'ANL001A_51': 'Return Distribution',
        'ANL001A_52': 'In development',
        'ANL001A_53': 'Period',
        'ANL001A_54': 'Name',
        'ANL001A_55': 'Illustrative data (MOCK) · vs VN-Index benchmark · DOMAIN_GAP runtime Portfolio/Position entities',
        'ANL001A_56': 'Portfolio',
        'ANL001A_57': 'Benchmark',
        'ANL001A_58': 'Return (%)',
        'ANL001A_59': 'Performance',
        'ANL001A_6': '1 Year',
        'ANL001A_60': 'Status',
        'ANL001A_61': 'Within threshold',
        'ANL001A_62': 'Threshold breached',
        'ANL001A_63': 'View',
        'ANL001A_64': 'Index (100 = period start)',
        'ANL001A_65': 'Period return',
        'ANL001A_66': 'Pie chart',
        'ANL001A_67': 'Bar chart',
        'ANL001A_68': 'Allocation analysis',
        'ANL001A_69': 'Buy',
        'ANL001A_7': '3 Years',
        'ANL001A_70': 'Allocation',
        'ANL001A_71': 'Sell',
        'ANL001A_72': 'Overweight',
        'ANL001A_73': 'Underweight',
        'ANL001A_74': 'Proposed trades',
        'ANL001A_75': 'Rebalance summary',
        'ANL001A_76': 'Drift threshold',
        'ANL001A_77': 'Comparison matrix',
        'ANL001A_78': 'Metric comparison (portfolio vs benchmark)',
        'ANL001A_79': 'Same period',
        'ANL001A_8': 'Performance vs benchmark (MOCK)',
        'ANL001A_80': 'Difference',
        'ANL001A_81': 'Risk',
        'ANL001A_82': 'Formula',
        'ANL001A_83': 'Data source',
        'ANL001A_84': 'Evidence',
        'ANL001A_85': 'Unit',
        'ANL001A_86': 'Correlation',
        'ANL001A_87': 'Metric traceability',
        'ANL001A_88': 'Trace',
        'ANL001A_89': 'Return contribution',
        'ANL001A_9': 'Sector',
        'ANL001A_90': 'Contribution',
        'ANL001A_91': 'Weight',
        'ANL001A_92': 'Rebalance',
        'ANL001A_93': 'Period P&L',
        'ANL001A_94': 'Contribution analysis (attribution)',
        'ANL001A_95': 'Annual volatility',
        'ANL001A_96': 'Treynor Ratio',
        'ANL001A_97': 'Updated',
        'ANL001A_98': 'Source',
        'ANL001A_99': 'MOCK'
    },
}
export type I18nKey = keyof typeof i18n.vi
export function t(key: I18nKey): string { return (i18n[currentLang.value as keyof typeof i18n] as Record<string,string>)[key] || key }

const MOCK_PORTFOLIO: PortfolioData = {
    id:'main', name:'Danh mục chính', alpha:2.35, beta:1.24, totalReturn:18.5, ytd:8.2,
    benchmarkReturn:16.15, currency:'VND',
    // Provenance (SPEC §7.2 calculatedAt): mock as-of cố định để traceable — không phải Date.now().
    asOf:'2026-10-31T08:00:00+07:00',
    evidence:'MOCK/DERIVED',
}
/**
 * MOCK_RISK: các chỉ số rủi ro MOCK.
 * - correlation: DERIVED từ cùng mock daily returns (P7 — khi có runtime, tính từ Cov/√(Var·Var),
 *   Benninga Ch.10 p256–258 [BR-02-benninga-ch10-VarCov-001]; giữ nguyên 1 số MOCK cho prototype).
 * - benchmarkRisk: các chỉ số cùng của benchmark (VN-Index) trên cùng mock returns — DERIVED.
 * - period/calculatedAt: kỳ tính + as-of (traceability).
 */
const MOCK_RISK: RiskData = {
    volatility:18.2, var95:-2.1, sharpe:1.45, maxDrawdown:-12.5, sortino:1.82,
    trackingError:4.2, cvar:-3.1, infoRatio:0.56,
    // treynor: MOCK nhất quán với các chỉ số MOCK khác ở trên (sharpe/sortino/cvar…).
    // Công thức theo ALGO-ANL-003 step 18 [CC-ANL-001-01] = (Rp − Rf) / β (Elton 9th p684).
    // Giá trị MOCK không tự khớp với MOCK_PORTFOLIO.totalReturn/beta (thiếu chuỗi return
    // thực ở runtime — DOMAIN_GAP); khi có daily-return series thì computeTreynorRatio()
    // sẽ thay giá trị này, KHÔNG hardcode.
    treynor:0.87, correlation:0.91,
    period:'1Y',
    calculatedAt:'2026-10-31T08:00:00+07:00',
    evidence:'MOCK/UNVERIFIED',
}

/**
 * Risk-free rate (annual, %) — đầu vào của Treynor/Sharpe.
 * ALGO-ANL-001 step 6: "10Y govt bond annual rate". MOCK: 4% (VND 10Y kỳ vọng).
 * DOMAIN_GAP: chưa có nguồn Rf runtime — khi có, thay hằng này bằng service call.
 */
export const RISK_FREE_RATE = 4

/**
 * Treynor Ratio (CC-ANL-001-01, evidence-gated).
 * Công thức (đúng record, KHÔNG paraphrase): Treynor = (E(Rp) − Rf) / β
 * — "excess return to nondiversifiable risk" (Elton/Gruber/Brown/Goetzmann,
 * MPT 9th, Ch.26 p684, record `BR-02-elton9-Treynor-001`; step 18 của
 * `ALGO-ANL-003_get-risk-metrics.md`, BR-ANL-015).
 *
 * @param annualReturn % lợi suất năm của danh mục (Rp)
 * @param beta         β của danh mục (Cov(Rp,Rm)/Var(Rm))
 * @param riskFreeRate % lãi suất phi rủi ro năm (Rf)
 * @returns ratio (unitless) hoặc null khi β = 0 (edge case trong ALGO step 18)
 */
export function computeTreynorRatio(
    annualReturn: number,
    beta: number,
    riskFreeRate: number = RISK_FREE_RATE,
): number | null {
    if (beta === 0) return null
    return (annualReturn - riskFreeRate) / beta
}
/** Chồng chỉ số rủi ro của benchmark (VN-Index) trên cùng mock returns — DERIVED. */
const MOCK_BENCHMARK_RISK: BenchmarkRiskData = {
    volatility:15.8, var95:-1.8, sharpe:1.12, maxDrawdown:-9.6,
    evidence:'MOCK/DERIVED',
}
const MOCK_HOLDINGS: Holding[] = [
    {symbol:'VNM',name:'Vinamilk',sector:'Tiêu dùng',value:1520000000,percentage:15.2,gainLoss:230000000,gainLossPct:3.7,trend:'up',evidence:'MOCK'},
    {symbol:'FPT',name:'FPT Corp',sector:'Công nghệ',value:1050000000,percentage:10.5,gainLoss:105000000,gainLossPct:9.1,trend:'up',evidence:'MOCK'},
    {symbol:'VHM',name:'Vinhomes',sector:'Bất động sản',value:1200000000,percentage:12.0,gainLoss:-60000000,gainLossPct:-7.9,trend:'down',evidence:'MOCK'},
    {symbol:'VPB',name:'VPBank',sector:'Tài chính',value:980000000,percentage:9.8,gainLoss:49000000,gainLossPct:5.3,trend:'up',evidence:'MOCK'},
    {symbol:'TCB',name:'Techcombank',sector:'Tài chính',value:870000000,percentage:8.7,gainLoss:-29000000,gainLossPct:-3.2,trend:'down',evidence:'MOCK'},
]
const MOCK_ALLOCATION: Allocation[] = [
    {sector:'Tài chính',current:25.3,target:20.0,drift:5.3},{sector:'Tiêu dùng',current:20.0,target:20.0,drift:0.0},{sector:'Bất động sản',current:15.0,target:20.0,drift:-5.0},
    {sector:'Công nghệ',current:12.5,target:15.0,drift:-2.5},{sector:'Năng lượng',current:8.0,target:10.0,drift:-2.0},{sector:'Y tế',current:7.2,target:8.0,drift:-0.8},{sector:'Khác',current:12.0,target:7.0,drift:5.0},
]
export interface PerformancePoint { period:string; portfolio:number; benchmark:number }
export const MOCK_PERFORMANCE: PerformancePoint[] = [{period:'1W',portfolio:1.2,benchmark:0.8},{period:'1M',portfolio:3.5,benchmark:2.1},{period:'3M',portfolio:8.2,benchmark:6.4},{period:'6M',portfolio:12.1,benchmark:9.8},{period:'1Y',portfolio:18.5,benchmark:14.2},{period:'3Y',portfolio:45.3,benchmark:38.1},{period:'ALL',portfolio:89.7,benchmark:72.4}]
export const PORTFOLIOS = [{value:'main',label:'Danh mục chính'},{value:'lt',label:'Danh mục dài hạn'},{value:'st',label:'Danh mục ngắn hạn'}]
export { PORTFOLIOS as portfolios }
export const periods: Period[] = ['1W','1M','3M','6M','1Y','3Y','ALL']
export const periodLabels: Record<Period, I18nKey> = {'1W':'ANL001_41','1M':'ANL001_42','3M':'ANL001_43','6M':'ANL001_44','1Y':'ANL001_11','3Y':'ANL001_12','ALL':'ANL001_45'}

/**
 * ANL-001 SPEC §4.3 / BR-ANL-008: drift threshold = 5% (configurable).
 * DERIVED (rule from domain/design.md BR-ANL-008), underlying weights MOCK.
 */
export const DRIFT_THRESHOLD = 5

/** Trạng thái drift: 'breach' (vượt ngưỡng) | 'ok' (trong ngưỡng). */
export function driftStatus(drift: number): 'breach' | 'ok' {
    return Math.abs(drift) >= DRIFT_THRESHOLD ? 'breach' : 'ok'
}

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const currentTab = ref<TabName>('performance')
export const currentPeriod = ref<Period>('1Y')
export const selectedPortfolio = ref('main')
export const portfolio = ref<PortfolioData | null>(null)
export const risk = ref<RiskData | null>(null)
export const benchmarkRisk = ref<BenchmarkRiskData | null>(null)
export const holdings = ref<Holding[]>([])
export const allocations = ref<Allocation[]>([])
export const performanceData = ref<PerformancePoint[]>([])
export const toastMessage = ref(''); export const toastType = ref<'success'|'error'>('success'); export const showToast = ref(false)

/**
 * ANL-001 SPEC §4.3 behavior: 3-tier alpha color —
 * 🔴 alpha < 0 · 🟡 alpha 0–1% · ✅ alpha > 1%.
 * DERIVED (classification rule from SPEC), value itself MOCK.
 */
export const alphaClass = computed(() => {
    const v = portfolio.value?.alpha ?? 0
    if (v < 0) return 'negative'
    if (v <= 1) return 'warn'
    return 'positive'
})
export const betaClass = computed(() => (portfolio.value?.beta ?? 0) >= 0 ? 'positive' : 'negative')
export const totalReturnClass = computed(() => (portfolio.value?.totalReturn ?? 0) >= 0 ? 'positive' : 'negative')
export const ytdClass = computed(() => (portfolio.value?.ytd ?? 0) >= 0 ? 'positive' : 'negative')
export const alphaValue = computed(() => { const v = portfolio.value?.alpha ?? 0; return `${v >= 0 ? '+' : ''}${v.toFixed(2)}%` })
export const betaValue = computed(() => portfolio.value?.beta?.toFixed(2) ?? '-')
export const totalReturnValue = computed(() => { const v = portfolio.value?.totalReturn ?? 0; return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%` })
export const ytdValue = computed(() => { const v = portfolio.value?.ytd ?? 0; return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%` })

export function fmtMoney(amount: number): string {
    if (Math.abs(amount) >= 1e9) return `${(amount / 1e9).toFixed(2)} ${currentLang.value === 'vi' ? 'Tỷ' : 'B'}`
    if (Math.abs(amount) >= 1e6) return `${(amount / 1e6).toFixed(0)} ${currentLang.value === 'vi' ? 'Tr' : 'M'}`
    return amount.toLocaleString(currentLang.value === 'vi' ? 'vi-VN' : 'en-US')
}
export function fmtPct(value: number): string { return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%` }

/**
 * ANL-001 SPEC §4.3: đổi kỳ → re-derive series (SPEC yêu cầu "normalized to 100").
 * Prototype: hiển thị mọi mock period-point từ 0 đến và bao gồm kỳ đã chọn
 * (lọc theo thứ tự 1W→1M→3M→6M→1Y→3Y→ALL).
 * DOMAIN_GAP: SPEC yêu cầu chỉ số normalised (base = 100, điểm theo ngày)
 * nhưng mock hiện chỉ có điểm cumulative-return theo kỳ; y-axis gán "Lợi nhuận kỳ (%)".
 * Khi có daily price series → thay bằng index rebase(100, ngày đầu kỳ).
 */
export function normalizeSeries(points: PerformancePoint[], period: Period): PerformancePoint[] {
    const idx = points.findIndex(p => p.period === period)
    if (idx < 0) return []
    return points.slice(0, idx + 1)
}

/** Series hiển thị theo kỳ đang chọn — re-derive từ MOCK_PERFORMANCE. */
export const performanceSeries = computed(() => normalizeSeries(performanceData.value, currentPeriod.value))
export function switchTab(tab: TabName) { currentTab.value = tab }
export function changePeriod(period: Period) { currentPeriod.value = period; showToastMsg(`${t('ANL001_54')}: ${t(periodLabels[period])}`, 'success') }
export function selectPortfolio(p: string) { selectedPortfolio.value = p; loadData() }
export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') { toastMessage.value = msg; toastType.value = type; showToast.value = true; setTimeout(() => { showToast.value = false }, 3000) }
export function onRefresh() { loadData(); showToastMsg(`${t('ANL001_4')} ✓`, 'success') }
/**
 * Xuất Excel — CSV holdings (fix UX-ANL001-03: trước chỉ toast placeholder).
 * Xuất bảng danh mục đang hiển thị (symbol/name/sector/value/weight/gainLoss).
 */
export function exportExcel(): void {
    const rows = holdings.value
    const headers = [t('ANL001_15'), t('ANL001_55'), t('ANL001_38'), t('ANL001_17'), t('ANL001_16'), t('ANL001_18')]
    const lines = rows.map(h => [h.symbol, h.name, h.sector, String(h.value), h.percentage.toFixed(1), String(h.gainLoss)].join(','))
    const csv = [headers.join(','), ...lines].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `anl001-holdings-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToastMsg(`${t('ANL001_5')} ✓`, 'success')
}
export function onExport(): void { exportExcel() }
export function onRebalance() { switchTab('rebalance') }
export function onRebalanceCTA() { showToastMsg(`${t('ANL001_40')} — ${t('ANL001_53')}`, 'success') }
export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        portfolio.value = { ...MOCK_PORTFOLIO, alpha: +(MOCK_PORTFOLIO.totalReturn - MOCK_PORTFOLIO.benchmarkReturn).toFixed(2) }
        risk.value = MOCK_RISK; benchmarkRisk.value = MOCK_BENCHMARK_RISK
        holdings.value = MOCK_HOLDINGS; allocations.value = MOCK_ALLOCATION; performanceData.value = MOCK_PERFORMANCE
        screenState.value = holdings.value.length ? 'LOADED' : 'ERROR'
        if (!holdings.value.length) showToastMsg(t('ANL001_34'), 'error')
    } catch { screenState.value = 'ERROR'; showToastMsg(t('ANL001_35'), 'error') }
}

// ============================================================================
// ANALYSIS LAYER (WP7) — ANL là không gian phân tích tổng hợp, so sánh,
// giải thích kết quả — không phải dashboard KPI card + chart minh hoạ.
// Mọi khối trace được: kết luận → dữ liệu → công thức → nguồn (SPEC §7.2).
// Giá trị MOCK; công thức trích từ SPEC (không phát minh).
// ============================================================================

/** Nhãn evidence (i18n) cho bằng chứng. */
export function evidenceLabel(e: MetricTrace['evidence']): string {
    switch (e) {
        case 'MOCK': return t('ANL001_96')
        case 'DERIVED': return t('ANL001_97')
        case 'FINANCIAL_REFERENCE': return t('ANL001_98')
        case 'UNVERIFIED': return t('ANL001_99')
        case 'DOMAIN_GAP': return t('ANL001_100')
        default: return 'VERIFIED'
    }
}

/** Định dạng giá trị theo format của dòng so sánh. */
export function fmtComparisonValue(row: ComparisonRow, v: number | null): string {
    if (v === null || Number.isNaN(v)) return '—'
    if (row.format === 'ratio') return v.toFixed(2)
    if (row.format === 'percent') return `${v >= 0 ? '+' : ''}${v.toFixed(1)}%`
    return v.toFixed(2)
}

/**
 * TRACABILITY của các chỉ số chính (kết luận → dữ liệu → công thức → nguồn).
 * Công thức ký hiệu theo SPEC §7.2; nguồn theo Data Lineage (domain/design.md §9):
 * PFL (holdings) + SEC (price) + Market Index (benchmark). ANL không tự tạo dataset.
 */
export const metricTraces: MetricTrace[] = [
    { id:'alpha', labelKey:'ANL001_20', formula:'Rp − [Rf + β × (Rm − Rf)]', source:'PFL holdings + SEC prices + Market Index', period:'1Y (annual)', evidence:'FINANCIAL_REFERENCE', bookRef:'benninga-ch08-Portfolio-001 (CAPM)', unit:'%' },
    { id:'beta', labelKey:'ANL001_21', formula:'Cov(Rp, Rm) / Var(Rm)', source:'PFL holdings + Market Index (returns)', period:'1Y', evidence:'FINANCIAL_REFERENCE', bookRef:'benninga-ch10-VarCov-001', unit:'—' },
    { id:'volatility', labelKey:'ANL001_23', formula:'StdDev(returns) × √252 × 100', source:'Daily portfolio returns (SEC prices)', period:'1Y', evidence:'FINANCIAL_REFERENCE', unit:'%' },
    { id:'sharpe', labelKey:'ANL001_24', formula:'(Rp − Rf) / σp', source:'Returns + Rf (10Y gov bond)', period:'annual', evidence:'FINANCIAL_REFERENCE', unit:'ratio' },
    { id:'sortino', labelKey:'ANL001_25', formula:'(Rp − Rf) / σ_downside', source:'Downside returns (r < 0) + Rf', period:'annual', evidence:'FINANCIAL_REFERENCE', bookRef:'elton9-SemiVar-001', unit:'ratio' },
    { id:'maxDrawdown', labelKey:'ANL001_26', formula:'max[(peak − trough) / peak] × 100', source:'Price history (peak-to-trough)', period:'1Y', evidence:'FINANCIAL_REFERENCE', unit:'%' },
    { id:'var95', labelKey:'ANL001_27', formula:'quantile(returns, 5%) × portfolio_value (empirical)', source:'Return distribution (order statistic)', period:'1Y · 95%', evidence:'FINANCIAL_REFERENCE', bookRef:'tsay-empVaR-001', unit:'%' },
    { id:'cvar95', labelKey:'ANL001_28', formula:'mean(returns | return ≤ VaR_95) × portfolio_value', source:'Return distribution (tail mean)', period:'1Y · 95%', evidence:'FINANCIAL_REFERENCE', unit:'%' },
    { id:'treynor', labelKey:'ANL001_93', formula:'(Rp − Rf) / β', source:'Excess return + β (nondiversifiable risk)', period:'annual', evidence:'FINANCIAL_REFERENCE', bookRef:'elton9-Treynor-001 [CC-ANL-001-01]', unit:'ratio' },
    { id:'trackingError', labelKey:'ANL001_29', formula:'StdDev(Rp − Rm) × √252', source:'Active return vs benchmark', period:'annual', evidence:'FINANCIAL_REFERENCE', unit:'%' },
    { id:'infoRatio', labelKey:'ANL001_30', formula:'Alpha / Tracking Error', source:'Alpha + tracking error', period:'annual', evidence:'DERIVED', unit:'ratio' },
    { id:'totalReturn', labelKey:'ANL001_10', formula:'(Vf − Vi) / Vi × 100', source:'PFL holdings + SEC prices', period:'since inception', evidence:'DERIVED', unit:'%' },
    { id:'ytd', labelKey:'ANL001_22', formula:'(Vnow − Vjan) / Vjan × 100', source:'PFL holdings + SEC prices', period:'YTD', evidence:'DERIVED', unit:'%' },
    { id:'drift', labelKey:'ANL001_51', formula:'currentPct − targetPct', source:'Allocation (PFL) vs target model', period:'asOf', evidence:'DERIVED', unit:'pp' },
]

/**
 * MA TRẬN SO SÁNH (comparative table) — danh mục vs benchmark cùng chỉ số.
 * Ưu tiên so sánh đối tượng, không phải KPI card rời. Giá trị MOCK;
 * so sánh DERIVED từ MOCK_RISK + MOCK_BENCHMARK_RISK.
 * Chênh lệch = portfolio − benchmark.
 */
export const comparisonRows = computed<ComparisonRow[]>(() => {
    const r = risk.value, br = benchmarkRisk.value
    if (!r) return []
    const corr = r.correlation
    return [
        { id:'volatility', labelKey:'ANL001_23', portfolio:r.volatility, benchmark:br?.volatility ?? null, diff:br ? +(r.volatility - br.volatility).toFixed(1) : null, formula:'StdDev × √252', source:'Returns (PFL+SEC)', evidence:'UNVERIFIED', format:'percent', higherIsBetter:false },
        { id:'sharpe', labelKey:'ANL001_24', portfolio:r.sharpe, benchmark:br?.sharpe ?? null, diff:br ? +(r.sharpe - br.sharpe).toFixed(2) : null, formula:'(Rp−Rf)/σp', source:'Returns + Rf', evidence:'FINANCIAL_REFERENCE', format:'ratio', higherIsBetter:true },
        { id:'maxDrawdown', labelKey:'ANL001_26', portfolio:r.maxDrawdown, benchmark:br?.maxDrawdown ?? null, diff:br ? +(r.maxDrawdown - br.maxDrawdown).toFixed(1) : null, formula:'max[(peak−trough)/peak]', source:'Price history', evidence:'FINANCIAL_REFERENCE', format:'percent', higherIsBetter:true },
        { id:'var95', labelKey:'ANL001_27', portfolio:r.var95, benchmark:br?.var95 ?? null, diff:br ? +(r.var95 - br.var95).toFixed(1) : null, formula:'quantile(returns,5%)', source:'Return dist.', evidence:'FINANCIAL_REFERENCE', format:'percent', higherIsBetter:false },
        { id:'treynor', labelKey:'ANL001_93', portfolio:r.treynor, benchmark:null, diff:null, formula:'(Rp−Rf)/β', source:'Excess + β', evidence:'FINANCIAL_REFERENCE', format:'ratio', higherIsBetter:true },
        { id:'correlation', labelKey:'ANL001_84', portfolio:corr, benchmark:null, diff:null, formula:'Cov(Rp,Rm)/(σp·σm)', source:'Returns (PFL+Index)', evidence:'MOCK', format:'ratio', higherIsBetter:true },
    ]
})

/**
 * MA TRẬN XU HƯỚNG (trend matrix) — lợi nhuận theo từng kỳ cho danh mục vs
 * benchmark + alpha theo kỳ. Re-derive từ MOCK_PERFORMANCE theo currentPeriod.
 */
export interface TrendCell { period:string; portfolio:number; benchmark:number; alpha:number }
export const trendMatrix = computed<TrendCell[]>(() =>
    performanceSeries.value.map(pt => ({
        period: pt.period,
        portfolio: pt.portfolio,
        benchmark: pt.benchmark,
        alpha: +(pt.portfolio - pt.benchmark).toFixed(2),
    }))
)

/**
 * BRIDGE ĐÓNG GÓP (attribution) — phân tích "ai tạo lợi nhuận danh mục".
 * contribution = weight × gainLossPct (đóng góp điểm lợi nhuận, DERIVED từ holdings).
 * Đơn vị: percentage points (pp) của lợi nhuận danh mục.
 */
export const attributionRows = computed<AttributionRow[]>(() =>
    holdings.value
        .map(h => ({
            symbol: h.symbol,
            name: h.name,
            sector: h.sector,
            weight: h.percentage,
            gainLossPct: h.gainLossPct,
            contribution: +(h.percentage * h.gainLossPct / 100).toFixed(3),
            contributionPp: +(h.percentage * h.gainLossPct / 100).toFixed(1),
        }))
        .sort((a, b) => Math.abs(b.contribution) - Math.abs(a.contribution))
)

/** Tổng đóng góp (gần đúng return danh mục từ lợi nhuận holdings). */
export const totalAttribution = computed(() =>
    +attributionRows.value.reduce((s, r) => s + r.contribution, 0).toFixed(1)
)

/**
 * PROVENANCE — as-of + nguồn (fix UX-ANL001-07: số liệu không truy vết được).
 */
export const asOfLabel = computed(() => {
    const raw = portfolio.value?.asOf || risk.value?.calculatedAt
    if (!raw) return ''
    const d = new Date(raw)
    const locale = currentLang.value === 'vi' ? 'vi-VN' : 'en-US'
    const ts = d.toLocaleString(locale, { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })
    return `${t('ANL001_94')}: ${ts} · ${t('ANL001_95')}: PFL + SEC + ${t('ANL001_58')}`
})

/** TREYNOOR KPI (CC-ANL-001-01) — hiển thị trong risk grid. */
export const treynorValue = computed(() => (risk.value?.treynor ?? 0).toFixed(2))

