/**
 * HOM 001 — A: Trung tâm Ra quyết định Tài chính (Decision Dashboard + Hub)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('HOM001_A')`).
 *
 * Business pattern **SDL-A / T1 — Decision Dashboard + Hub** (SPEC §4.1):
 * KPI Strip + Decision Alerts (PRIMARY anchor) + Navigation Shortcuts.
 * Read-only dashboard: no CRUD, emits navigate actions to target screens.
 *
 * Backend: mock — SPEC §7 cần `GET /api/decision-center/home?periodId=`;
 * chưa có endpoint (GAP-HOM001-01). Fixture từ domain/design.md §9 (DATA lineage)
 * với giá trị đồng nhất cross-screen (ABC-INVEST, 2026-Q3, liquidity 154.23 tỷ, shortfall 2.3 tỷ).
 *
 * Business rule (SPEC domain/design.md §3, BR-HOM-001…009):
 *   - BR-HOM-001 — Cash position phải ≥ ngưỡng an toàn (120 tỷ) — CRITICAL
 *   - BR-HOM-002 — DSO phải ≤ 20 ngày (target); > 25 ngày → cảnh báo receivables — WARNING
 *   - BR-HOM-003 — Current ratio ≥ 1.5 — WARNING
 *   - BR-HOM-004 — CCC ≤ 60 ngày — WARNING
 *   - BR-HOM-005 — Covenant headroom phải ≥ 25%; < 25% → warning; < 10% → critical — CRITICAL
 *   - BR-HOM-006 — Nếu CF bị khóa trong scenario → không thể điều chỉnh CF để xử lý shortfall — CRITICAL
 *   - BR-HOM-007 — Dữ liệu phải tươi ≤ 3 ngày; cũ hơn → stale warning — WARNING
 *   - BR-HOM-008 — Kỳ phải được chứng thực trước khi ra quyết định — CRITICAL
 *   - BR-HOM-009 — Shortfall chỉ được xử lý ở CF-02 (Forecast) — BUSINESS
 *
 * State machine (SPEC §9): INITIAL → LOADING → LOADED → {ERROR | EMPTY | INVALID}
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7.2, §7.3) ============

export type CertStatus = 'certified' | 'stamped' | 'not_certified';
export type AlertSeverity = 'critical' | 'warn' | 'info';
export type KpiStatus = 'ok' | 'warn' | 'danger' | 'neutral';

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'INVALID' | 'ERROR';

export interface CompanyVM {
    name: string;
    displayName: string;
    industry: string;
}

export interface ReportingPeriodVM {
    label: string;
    fiscalQuarter: number;
    fiscalYear: number;
    startDate: Date;
    endDate: Date;
    isForecast: boolean;
}

export interface CertificationVM {
    status: CertStatus;
    certDate?: Date;
    label: string;
}

export interface CashPositionVM {
    liquidityAmount: number;   // Billion VND
    safetyThreshold: number;   // Billion VND
    isSafe: boolean;
}

export interface CashShortfallVM {
    shortfallAmount: number;   // Billion VND
    breachDate: Date;
    scenario: string;         // "Đã khóa v2"
    cfLocked: boolean;
}

export interface FinancialKPIStripVM {
    id: string;
    label: string;
    value: string;
    detail: string;
    trend: number[];          // sparkline data
    status: KpiStatus;
    tooltip: string;
    domainField: string;
}

export interface QuarterlyMetricVM {
    period: string;           // "2025-Q4"
    roePercentage: number;
    dsoDays: number;
    cccDays: number;
    cashAmount: number;
    isCurrent: boolean;
    isForecast?: boolean;
}

export interface CashTrendPoint {
    period: string;           // "Q4'25"
    value: number;            // Billion
}

export interface CashTrendVM {
    portfolio: CashTrendPoint[];
    benchmark: CashTrendPoint[];
}

export interface DecisionAlertVM {
    id: string;
    severity: AlertSeverity;
    title: string;
    detail: string;
    targetScreen: string;
    feedSource?: string;
    actionLabel: string;
}

export interface NavigationShortcutVM {
    id: string;
    label: string;
    icon: string;
    targetScreen: string;
}

export interface HomeDecisionCenterVM {
    company: CompanyVM;
    currentPeriod: ReportingPeriodVM;
    certification: CertificationVM;
    cashPosition: CashPositionVM;
    cashShortfall: CashShortfallVM | null;
    kpis: FinancialKPIStripVM[];
    quarterlyMetrics: QuarterlyMetricVM[];
    cashTrend: CashTrendVM;
    alerts: DecisionAlertVM[];
    shortcuts: NavigationShortcutVM[];
}

// ============ i18n keys (vi/en parity, SPEC §13 + i18n/*.json) ============

export const I18N_VI: Record<string, string> = {
    'HOM001A_1': 'Trung tâm Ra quyết định Tài chính',
    'HOM001A_2': 'Hành động cần thiết',
    'HOM001A_3': 'Đặt mục tiêu mới',
    'HOM001A_4': 'Công nợ phải thu đã được thu hồi',
    'HOM001A_5': 'Recovered 85% of overdue receivables from ABC customer',
    'HOM001A_6': 'Đăng xuất',
    'HOM001A_7': 'Ngày',
    'HOM001A_8': 'có thiếu',
    'HOM001A_9': 'tỷ',
    'HOM001A_10': 'vì các khoản dòng tiền đã bị khóa',
    'HOM001A_11': 'Xử lý thiếu hụt tiền',
    'HOM001A_12': '→',
    'HOM001A_13': 'Xem chi tiết',
    'HOM001A_14': 'Chỉ số tài chính',
    'HOM001A_15': 'Tiền mặt',
    'HOM001A_16': 'ABC',
    'HOM001A_17': 'Đủ tiền cho các nợ cần trả',
    'HOM001A_18': 'Chưa đủ để trả hết nợ hiện tại',
    'HOM001A_19': 'Tiền mặt khả dụng hôm nay. Cần giữ ít nhất 120 tỷ để an toàn.',
    'HOM001A_20': 'Khách chưa trả tiền',
    'HOM001A_21': 'ngày',
    'HOM001A_22': 'mục tiêu',
    'HOM001A_23': 'Khách chưa trả tiền. Trung bình',
    'HOM001A_24': 'ngày để thu được một khoản, cao hơn mục tiêu 20 ngày.',
    'HOM001A_25': 'Công nợ cần trả trong 7 ngày',
    'HOM001A_26': 'ngân sách',
    'HOM001A_27': 'Công ty TNHH Đầu tư và Thương mại ABC',
    'HOM001A_28': 'Phải trả trong 7 ngày tới. Chiếm 89% ngân sách, vẫn trong phạm vi an toàn.',
    'HOM001A_29': 'Khả năng trả nợ',
    'HOM001A_30': 'Đo lường khả năng trả các nợ ngắn hạn. Tài sản lưu động / Nợ phải trả =',
    'HOM001A_31': 'Vòng quay tiền',
    'HOM001A_32': 'Vòng quay tiền hoạt động: Thời gian thu tiền - thời gian trả tiền =',
    'HOM001A_33': 'ngày. Mục tiêu ≤ 60 ngày.',
    'HOM001A_34': 'Dòng bảo đảm vay',
    'HOM001A_35': '10–25% (Cần theo dõi)',
    'HOM001A_36': '≥ 25% (Tốt)',
    'HOM001A_37': '< 10% (Nguy cơ vi phạm)',
    'HOM001A_38': 'Kỳ',
    'HOM001A_39': 'Khoảng trống còn lại trước khi vi phạm điều khoản vay. Cảnh báo khi dưới 25%.',
    'HOM001A_40': 'trạng thái tốt',
    'HOM001A_41': 'cảnh báo',
    'HOM001A_42': 'nghiêm trọng',
    'HOM001A_43': 'trạng thái bình thường',
    'HOM001A_44': 'Bảng số liệu 12 tháng',
    'HOM001A_45': 'Mỗi hàng là một kỳ',
    'HOM001A_46': 'Kỳ',
    'HOM001A_47': 'Lợi nhuận ròng (%)',
    'HOM001A_48': 'Thời gian thu tiền trung bình (ngày)',
    'HOM001A_49': 'Chọn kỳ báo cáo',
    'HOM001A_50': 'Vòng quay (ngày)',
    'HOM001A_51': 'Tiền (tỷ)',
    'HOM001A_52': '(dự báo)',
    'HOM001A_53': 'Bảng số liệu tài chính 12 tháng theo từng kỳ',
    'HOM001A_54': 'Xu hướng tiền mặt 12 tháng',
    'HOM001A_55': '━━ Số tiền thực tế có',
    'HOM001A_56': '— — So với mục tiêu chuẩn',
    'HOM001A_57': 'Câu hỏi: Số tiền thực có đang tăng so với mục tiêu không?',
    'HOM001A_58': 'Đường đứt màu đỏ = ngày 25/08 đã vi phạm ngưỡng',
    'HOM001A_59': 'Biểu đồ số tiền mặt thực tế so với mục tiêu',
    'HOM001A_60': 'Biểu đồ xu hướng tiền mặt 4 kỳ',
    'HOM001A_61': 'Cảnh báo cần hành động',
    'HOM001A_62': '⚠ Thiếu tiền mặt',
    'HOM001A_63': 'Ngày 25/08 đã vi phạm ngưỡng — công ty cần thêm 2,3 tỷ để trả hết nợ.',
    'HOM001A_64': 'Từ hệ thống cảnh báo nợ phải thu',
    'HOM001A_65': '⚠ Dòng bảo đảm vay còn thấp',
    'HOM001A_66': 'Khoản bảo đảm vay còn 22% (cảnh báo ở 25%). Hãy hành động trước khi vi phạm cam kết vay.',
    'HOM001A_67': '✓ Không có cảnh báo',
    'HOM001A_68': 'Tất cả dữ liệu đã cập nhật mới (≤ 3 ngày). Báo cáo đã được chứng thực.',
    'HOM001A_69': 'Xem chi tiết',
    'HOM001A_70': 'Xem chi tiết',
    'HOM001A_71': 'mở menu',
    'HOM001A_72': '🔍 Lợi nhuận / Chi phí',
    'HOM001A_73': '📊 Theo dõi nhiều kỳ',
    'HOM001A_74': 'ƒ Công thức tài chính',
    'HOM001A_75': '💰 Quản lý tiền mặt',
    'HOM001A_76': '📈 Quản lý nợ phải thu',
    'HOM001A_77': '📁 Nguồn số liệu',
    'HOM001A_78': '⚙ Chứng thực số',
    'HOM001A_79': 'Đang tải dữ liệu…',
    'HOM001A_80': 'Không có cảnh báo nào cần hành động.',
    'HOM001A_81': 'Chọn kỳ khác để kiểm tra.',
    'HOM001A_82': 'Không thể tải dữ liệu. Vui lòng thử lại.',
    'HOM001A_83': '🔄 Thử lại',
    'HOM001A_84': '·',
    'HOM001A_85': 'Đã chốt',
    'HOM001A_86': '25/08 — Đã vi phạm',
    'HOM001A_87': 'Đã khóa v1',
    'HOM001A_88': 'Đã khóa v2',
    'HOM001A_89': 'Tối ưu',
    'HOM001A_90': '·',
    'HOM001A_91': 'tỷ',
    'HOM001A_92': 'Đã chọn',
    'HOM001A_93': '. Biểu đồ sẽ cập nhật theo.',
    'HOM001A_94': 'tỷ',
    'HOM001A_95': 'HOM001: Ra quyết định + Trung tâm',
    'HOM001A_96': 'Đã chọn',
    'HOM001A_97': '. Biểu đồ sẽ cập nhật theo.',
    'HOM001A_98': 'tỷ',
    'HOM001A_99': 'HOM001: Ra quyết định + Trung tâm',
} as const;

export const I18N_EN: Record<string, string> = {
    'HOM001A_1': 'Financial Decision Center',
    'HOM001A_2': 'Action Required',
    'HOM001A_3': 'Set New Target',
    'HOM001A_4': 'Accounts Receivable Collected',
    'HOM001A_5': 'Recovered 85% of overdue receivables from ABC customer',
    'HOM001A_6': 'Logout',
    'HOM001A_7': 'Date',
    'HOM001A_8': 'has shortfall',
    'HOM001A_9': 'billion',
    'HOM001A_10': 'due to locked cash flows',
    'HOM001A_11': 'Handle Cash Shortfall',
    'HOM001A_12': '→',
    'HOM001A_13': 'View details',
    'HOM001A_14': 'Financial Metrics',
    'HOM001A_15': 'Cash',
    'HOM001A_16': 'ABC',
    'HOM001A_17': 'Sufficient for current payables',
    'HOM001A_18': 'Insufficient for current payables',
    'HOM001A_19': 'Available cash today. Keep at least 120B for safety.',
    'HOM001A_20': 'Unpaid Customers',
    'HOM001A_21': 'days',
    'HOM001A_22': 'target',
    'HOM001A_23': 'Unpaid customers. Average',
    'HOM001A_24': 'days to collect, 20 days above target.',
    'HOM001A_25': 'Payables Due in 7 Days',
    'HOM001A_26': 'budget',
    'HOM001A_27': 'ABC Investment and Trading Co., Ltd.',
    'HOM001A_28': 'Due in next 7 days. 89% of budget, within safe range.',
    'HOM001A_29': 'Debt Service Ability',
    'HOM001A_30': 'Measures ability to pay short-term debt. Current Assets / Current Liabilities =',
    'HOM001A_31': 'Cash Conversion Cycle',
    'HOM001A_32': 'Cash cycle: Collection period - Payment period =',
    'HOM001A_33': 'days. Target ≤ 60 days.',
    'HOM001A_34': 'Debt Service Coverage',
    'HOM001A_35': '10–25% (Monitor)',
    'HOM001A_36': '≥ 25% (Good)',
    'HOM001A_37': '< 10% (Violation Risk)',
    'HOM001A_38': 'Period',
    'HOM001A_39': 'Remaining headroom before covenant breach. Warning below 25%.',
    'HOM001A_40': 'good status',
    'HOM001A_41': 'warning',
    'HOM001A_42': 'critical',
    'HOM001A_43': 'normal status',
    'HOM001A_44': '12-Month Data Table',
    'HOM001A_45': 'Each row is a period',
    'HOM001A_46': 'Period',
    'HOM001A_47': 'Net Profit (%)',
    'HOM001A_48': 'Average Collection Period (days)',
    'HOM001A_49': 'Select reporting period',
    'HOM001A_50': 'Cash Cycle (days)',
    'HOM001A_51': 'Cash (B)',
    'HOM001A_52': '(forecast)',
    'HOM001A_53': '12-Month Financial Data Table by Period',
    'HOM001A_54': '12-Month Cash Trend',
    'HOM001A_55': '━━ Actual Cash Balance',
    'HOM001A_56': '— — vs Standard Target',
    'HOM001A_57': 'Question: Is actual cash growing vs target?',
    'HOM001A_58': 'Red dashed line = 25/08 breach date',
    'HOM001A_59': 'Chart of actual vs target cash',
    'HOM001A_60': '4-Period Cash Trend Chart',
    'HOM001A_61': 'Alerts Requiring Action',
    'HOM001A_62': '⚠ Cash Shortfall',
    'HOM001A_63': '25/08 threshold breached — company needs additional 2.3B to cover payables.',
    'HOM001A_64': 'From AR/AP alert system',
    'HOM001A_65': '⚠ Low Debt Service Coverage',
    'HOM001A_66': 'Debt coverage at 22% (warning at 25%). Act before covenant breach.',
    'HOM001A_67': '✓ No Alerts',
    'HOM001A_68': 'All data up to date (≤ 3 days). Report has been certified.',
    'HOM001A_69': 'View details',
    'HOM001A_70': 'View details',
    'HOM001A_71': 'open menu',
    'HOM001A_72': '🔍 Profit / Expense',
    'HOM001A_73': '📊 Multi-Period Tracking',
    'HOM001A_74': 'ƒ Financial Formulas',
    'HOM001A_75': '💰 Cash Management',
    'HOM001A_76': '📈 AR Management',
    'HOM001A_77': '📁 Data Sources',
    'HOM001A_78': '⚙ Digital Certification',
    'HOM001A_79': 'Loading data…',
    'HOM001A_80': 'No alerts requiring action.',
    'HOM001A_81': 'Check another period.',
    'HOM001A_82': 'Unable to load data. Please retry.',
    'HOM001A_83': '🔄 Retry',
    'HOM001A_84': '·',
    'HOM001A_85': 'Certified',
    'HOM001A_86': '25/08 — Breached',
    'HOM001A_87': 'Locked v1',
    'HOM001A_88': 'Locked v2',
    'HOM001A_89': 'Optimized',
    'HOM001A_90': '·',
    'HOM001A_91': 'B',
    'HOM001A_92': 'Selected',
    'HOM001A_93': '. Chart will update.',
    'HOM001A_94': 'B',
    'HOM001A_95': 'HOM001: Decision + Hub',
    'HOM001A_96': 'Selected',
    'HOM001A_97': '. Chart will update.',
    'HOM001A_98': 'B',
    'HOM001A_99': 'HOM001: Decision + Hub',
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

// ============ Mock Data Store (LOCKED_V2 fixture, domain/design.md §9) ============

const COMPANY: CompanyVM = {
    name: 'ABC-INVEST',
    displayName: 'ABC',
    industry: 'Đầu tư và Thương mại',
};

const CURRENT_PERIOD: ReportingPeriodVM = {
    label: 'Q3 2026',
    fiscalQuarter: 3,
    fiscalYear: 2026,
    startDate: new Date('2026-07-01T00:00:00Z'),
    endDate: new Date('2026-09-30T23:59:59Z'),
    isForecast: false,
};

const CERTIFICATION: CertificationVM = {
    status: 'certified',
    certDate: new Date('2026-09-22T00:00:00Z'),
    label: '✓ Đã chốt (22/09)',
};

const CASH_POSITION: CashPositionVM = {
    liquidityAmount: 154.23,
    safetyThreshold: 120.0,
    isSafe: true,
};

const CASH_SHORTFALL: CashShortfallVM = {
    shortfallAmount: 2.3,
    breachDate: new Date('2026-08-25T00:00:00Z'),
    scenario: 'Đã khóa v2',
    cfLocked: true,
};

const KPIS: FinancialKPIStripVM[] = [
    {
        id: 'kpi-cash',
        label: 'Tiền mặt',
        value: '154.23',
        detail: 'Đủ tiền cho các nợ cần trả',
        trend: [145.3, 148.1, 152.1, 154.23],
        status: 'ok',
        tooltip: 'Tiền mặt khả dụng hôm nay. Cần giữ ít nhất 120 tỷ để an toàn.',
        domainField: 'cashPosition.liquidityAmount',
    },
    {
        id: 'kpi-ar-overdue',
        label: 'Khách chưa trả tiền',
        value: '25',
        detail: 'ngày để thu được một khoản, cao hơn mục tiêu 20 ngày.',
        trend: [22, 24, 25, 25],
        status: 'warn',
        tooltip: 'Khách chưa trả tiền. Trung bình 25 ngày để thu được một khoản, cao hơn mục tiêu 20 ngày.',
        domainField: 'kpis[1]',
    },
    {
        id: 'kpi-ap-7d',
        label: 'Công nợ cần trả trong 7 ngày',
        value: '89%',
        detail: 'Phải trả trong 7 ngày tới. Chiếm 89% ngân sách, vẫn trong phạm vi an toàn.',
        trend: [75, 82, 86, 89],
        status: 'ok',
        tooltip: 'Công nợ cần trả trong 7 ngày tới. Chiếm 89% ngân sách, vẫn trong phạm vi an toàn.',
        domainField: 'kpis[2]',
    },
    {
        id: 'kpi-current-ratio',
        label: 'Khả năng trả nợ',
        value: '1.82',
        detail: 'Đo lường khả năng trả các nợ ngắn hạn. Tài sản lưu động / Nợ phải trả = 1.82',
        trend: [1.75, 1.78, 1.80, 1.82],
        status: 'ok',
        tooltip: 'Đo lường khả năng trả các nợ ngắn hạn. Tài sản lưu động / Nợ phải trả =',
        domainField: 'kpis[3]',
    },
    {
        id: 'kpi-ccc',
        label: 'Vòng quay tiền',
        value: '45',
        detail: 'ngày. Mục tiêu ≤ 60 ngày.',
        trend: [48, 46, 45, 45],
        status: 'ok',
        tooltip: 'Vòng quay tiền hoạt động: Thời gian thu tiền - thời gian trả tiền =',
        domainField: 'kpis[4]',
    },
    {
        id: 'kpi-headroom',
        label: 'Dòng bảo đảm vay',
        value: '22%',
        detail: '10–25% (Cần theo dõi)',
        trend: [28, 25, 22, 22],
        status: 'warn',
        tooltip: 'Khoảng trống còn lại trước khi vi phạm điều khoản vay. Cảnh báo khi dưới 25%.',
        domainField: 'kpis[5]',
    },
];

const QUARTERLY_METRICS: QuarterlyMetricVM[] = [
    {period: '2025-Q4', roePercentage: 12.5, dsoDays: 22, cccDays: 45, cashAmount: 145.3, isCurrent: false},
    {period: '2026-Q1', roePercentage: 13.1, dsoDays: 20, cccDays: 42, cashAmount: 152.1, isCurrent: false},
    {period: '2026-Q2', roePercentage: 12.8, dsoDays: 24, cccDays: 44, cashAmount: 150.5, isCurrent: false},
    {period: '2026-Q3', roePercentage: 12.8, dsoDays: 25, cccDays: 45, cashAmount: 154.23, isCurrent: true},
];

const CASH_TREND: CashTrendVM = {
    portfolio: [
        {period: "Q4'25", value: 145.3},
        {period: "Q1'26", value: 152.1},
        {period: "Q2'26", value: 150.5},
        {period: "Q3'26", value: 154.23},
    ],
    benchmark: [
        {period: "Q4'25", value: 140.0},
        {period: "Q1'26", value: 145.0},
        {period: "Q2'26", value: 148.0},
        {period: "Q3'26", value: 152.0},
    ],
};

const ALERTS: DecisionAlertVM[] = [
    {
        id: 'alert-cash-shortfall',
        severity: 'critical',
        title: '⚠ Thiếu tiền mặt',
        detail: 'Ngày 25/08 đã vi phạm ngưỡng — công ty cần thêm 2,3 tỷ để trả hết nợ.',
        targetScreen: 'CF002_A',
        feedSource: 'Hệ thống cảnh báo nợ phải thu',
        actionLabel: 'Xử lý thiếu hụt tiền 25/08 → CF-02',
    },
    {
        id: 'alert-covenant-headroom',
        severity: 'warn',
        title: '⚠ Dòng bảo đảm vay còn thấp',
        detail: 'Khoản bảo đảm vay còn 22% (cảnh báo ở 25%). Hãy hành động trước khi vi phạm cam kết vay.',
        targetScreen: 'CFO002_A',
        feedSource: 'CFO-002 covenant monitoring',
        actionLabel: 'Xem chi tiết',
    },
    {
        id: 'alert-ap-aging',
        severity: 'info',
        title: 'Khách chưa trả tiền',
        detail: '3 đối tác quá hạn > 30 ngày.',
        targetScreen: 'APAR001_A',
        feedSource: 'Hệ thống cảnh báo nợ phải thu',
        actionLabel: 'Xem aging',
    },
];

const SHORTCUTS: NavigationShortcutVM[] = [
    {id: 'shortcut-cf-01', label: '💰 Quản lý tiền mặt', icon: '💰', targetScreen: 'CF001_A'},
    {id: 'shortcut-cf-02', label: '📈 Dự báo dòng tiền', icon: '📈', targetScreen: 'CF002_A'},
    {id: 'shortcut-cfo-01', label: '🔍 Lợi nhuận / Chi phí', icon: '🔍', targetScreen: 'CFO001_A'},
    {id: 'shortcut-cfo-02', label: '⚖ Covenant', icon: '⚖', targetScreen: 'CFO002_A'},
    {id: 'shortcut-tsx-01', label: '📊 Theo dõi nhiều kỳ', icon: '📊', targetScreen: 'TSX001_A'},
    {id: 'shortcut-frm-01', label: 'ƒ Công thức tài chính', icon: 'ƒ', targetScreen: 'FRM001_A'},
    {id: 'shortcut-dat-01', label: '📁 Nguồn số liệu', icon: '📁', targetScreen: 'DAT001_A'},
];

// ============ Domain Operations ============

export function buildVM(): HomeDecisionCenterVM {
    return {
        company: {...COMPANY},
        currentPeriod: {...CURRENT_PERIOD},
        certification: {...CERTIFICATION},
        cashPosition: {...CASH_POSITION},
        cashShortfall: CASH_SHORTFALL ? {...CASH_SHORTFALL} : null,
        kpis: [...KPIS],
        quarterlyMetrics: [...QUARTERLY_METRICS],
        cashTrend: {...CASH_TREND},
        alerts: [...ALERTS],
        shortcuts: [...SHORTCUTS],
    };
}

export function hasCashShortfall(vm: HomeDecisionCenterVM): boolean {
    return vm.cashShortfall !== null;
}

// ============ Screen Registration ============

const HOM001_A_REG = defineScreenRegistration({
    path: 'hom/001/a',
    layout: {screenTitle: 'HOM 001 — Trung tâm Ra quyết định Tài chính'},
});

// ============ ViewModel ============

@Bean(HOM001_A_REG)
export class Hom001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');

    readonly company = ref<CompanyVM | null>(null);
    readonly currentPeriod = ref<ReportingPeriodVM | null>(null);
    readonly certification = ref<CertificationVM | null>(null);
    readonly cashPosition = ref<CashPositionVM | null>(null);
    readonly cashShortfall = ref<CashShortfallVM | null>(null);
    readonly kpis = ref<FinancialKPIStripVM[]>([]);
    readonly quarterlyMetrics = ref<QuarterlyMetricVM[]>([]);
    readonly cashTrend = ref<CashTrendVM | null>(null);
    readonly alerts = ref<DecisionAlertVM[]>([]);
    readonly shortcuts = ref<NavigationShortcutVM[]>([]);

    // Period selector
    readonly selectedPeriodId = ref<string>('2026-Q3');
    readonly availablePeriods = ref<string[]>(['2025-Q4', '2026-Q1', '2026-Q2', '2026-Q3', '2026-Q4 (dự báo)']);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- computed ----
    readonly showPrimaryCta = computed(() => this.cashShortfall.value !== null);

    readonly alertsBySeverity = computed(() =>
        [...this.alerts.value].sort((a, b) => {
            const order: Record<AlertSeverity, number> = {critical: 0, warn: 1, info: 2};
            return order[a.severity] - order[b.severity];
        }),
    );

    readonly isPeriodCertified = computed(() =>
        this.certification.value?.status === 'certified' || this.certification.value?.status === 'stamped',
    );

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.load();
    }

    destroy(): void {}

    // ---- data ----
    async load(): Promise<void> {
        this.screenState.value = 'LOADING';
        await new Promise((resolve) => setTimeout(resolve, 200));

        try {
            const vm = buildVM();
            this.company.value = vm.company;
            this.currentPeriod.value = vm.currentPeriod;
            this.certification.value = vm.certification;
            this.cashPosition.value = vm.cashPosition;
            this.cashShortfall.value = vm.cashShortfall;
            this.kpis.value = vm.kpis;
            this.quarterlyMetrics.value = vm.quarterlyMetrics;
            this.cashTrend.value = vm.cashTrend;
            this.alerts.value = vm.alerts;
            this.shortcuts.value = vm.shortcuts;

            if (!this.isPeriodCertified.value) {
                this.screenState.value = 'INVALID';
            } else if (this.alerts.value.length === 0) {
                this.screenState.value = 'EMPTY';
            } else {
                this.screenState.value = 'LOADED';
            }
        } catch {
            this.screenState.value = 'ERROR';
        }
    }

    // ---- actions ----
    changePeriod(periodId: string): void {
        this.selectedPeriodId.value = periodId;
        void this.load();
    }

    navigateToTarget(screenId: string): void {
        // Deep-link navigation handled by parent router; toast as fallback
        this.showToast(formatTemplate(t('HOM001A_13'), {}), false);
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }

    retry(): void {
        void this.load();
    }
}
