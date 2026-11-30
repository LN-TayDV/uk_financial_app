/**
 * HOM 001 — A: Trung tâm Ra quyết định Tài chính (Financial Decision Center)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('HOM001_A')`).
 *
 * Business pattern **PATTERN-001 Decision Dashboard + Hub** (SPEC §4.1):
 * KPI strip, quarterly metrics table, cash trend chart, decision alerts,
 * navigation shortcuts, deep-link targets. State machine INITIAL→LOADING→LOADED→ERROR.
 *
 * Backend: real API `GET /api/v1/home/decision-center?periodId=` (SPEC §7).
 * Endpoint đã triển khai tại `uk.fn/fn.ctx/ffr/ws/decision/decision_api.py`,
 * mount `/api/v1/home` trong `uk.core/config/api.py`.
 *
 * Business rule (SPEC §4–§9, BR-HOM-001..009):
 *   - BR-HOM-001 — Cash position phải ≥ ngưỡng an toàn (120 tỷ).
 *   - BR-HOM-002 — DSO ≤ 20 ngày (target); > 25 → cảnh báo receivables.
 *   - BR-HOM-003 — Current ratio ≥ 1.5.
 *   - BR-HOM-004 — CCC ≤ 60 ngày.
 *   - BR-HOM-005 — Covenant headroom ≥ 25%; <25% warn; <10% critical.
 *   - BR-HOM-008 — Kỳ phải được chứng thực trước khi ra quyết định.
 *   - BR-HOM-009 — Shortfall chỉ xử lý ở CF-02 (Forecast).
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';
import {ajax} from '../../../../../../uk.vue/src/main/webapp/vue-ui/src/request/ajax';

// ============ Types (SPEC §7) ============

export type CertStatus = 'certified' | 'stamped' | 'not_certified';
export type KpiStatus = 'ok' | 'warn' | 'danger' | 'neutral';
export type AlertSeverity = 'CRITICAL' | 'WARNING' | 'INFO';

export interface CompanyVM {
    name: string;
    displayName: string;
    industry: string;
}

export interface ReportingPeriodVM {
    label: string;
    fiscalQuarter: number;
    fiscalYear: number;
    startDate: string;
    endDate: string;
    isForecast: boolean;
}

export interface CertificationVM {
    status: CertStatus;
    certDate?: string;
    label: string;
}

export interface CashPositionVM {
    liquidityAmount: number; // Billion VND
    safetyThreshold: number; // Billion VND
    isSafe: boolean;
}

export interface CashShortfallVM {
    shortfallAmount: number; // Billion VND
    breachDate: string;
    scenario: string;
    cfLocked: boolean;
}

export interface FinancialKPIStripVM {
    id: string;
    label: string;
    value: string;
    detail: string;
    trend: number[];
    status: KpiStatus;
    tooltip: string;
    domainField: string;
}

export interface QuarterlyMetricVM {
    period: string;
    revenue: number;
    profit: number;
    operatingCf: number;
}

export interface CashTrendVM {
    periods: string[];
    balances: number[];
}

export interface DecisionAlertVM {
    alertId: string;
    alertType: string;
    severity: AlertSeverity;
    title: string;
    detail: string;
    targetScreenId: string;
}

export interface NavigationShortcutVM {
    shortcutId: string;
    label: string;
    targetScreenId: string;
    icon: string;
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

export interface HomeDecisionCenterRequest {
    periodId: string;
    companyId?: string;
    includeForecast?: boolean;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'HOM001A_1': 'Trung tâm Ra quyết định Tài chính',
    'HOM001A_2': 'Công ty',
    'HOM001A_3': 'Kỳ báo cáo',
    'HOM001A_4': 'Chứng thực',
    'HOM001A_5': 'Vị thế tiền mặt',
    'HOM001A_6': 'Thiếu hụt dòng tiền',
    'HOM001A_7': 'Chỉ số tài chính',
    'HOM001A_8': 'Chỉ số theo quý',
    'HOM001A_9': 'Xu hướng tiền mặt',
    'HOM001A_10': 'Cảnh báo quyết định',
    'HOM001A_11': 'Lối tắt điều hướng',
    'HOM001A_12': 'Tiền mặt khả dụng',
    'HOM001A_13': 'Ngưỡng an toàn',
    'HOM001A_14': 'An toàn',
    'HOM001A_15': 'Không an toàn',
    'HOM001A_16': 'Số tiền thiếu',
    'HOM001A_17': 'Ngày vi phạm',
    'HOM001A_18': 'Kịch bản',
    'HOM001A_19': 'CF bị khóa',
    'HOM001A_20': 'DSO',
    'HOM001A_21': 'Tỷ lệ streaming',
    'HOM001A_22': 'CCC',
    'HOM001A_23': 'Doanh thu',
    'HOM001A_24': 'Lợi nhuận',
    'HOM001A_25': 'Dòng tiền hoạt động',
    'HOM001A_26': 'Đang tải…',
    'HOM001A_27': 'Có lỗi xảy ra',
    'HOM001A_28': 'Thử lại',
    'HOM001A_29': 'Dữ liệu đã chứng thực',
    'HOM001A_30': 'Dữ liệu chưa chứng thực',
    'HOM001A_31': 'Xử lý ngay',
    'HOM001A_32': 'Xem chi tiết',
    'HOM001A_33': 'Bảng điều khiển Dòng tiền',
    'HOM001A_34': 'Covenant / headroom',
    'HOM001A_35': 'Dự báo dòng tiền',
};

export const I18N_EN: Record<string, string> = {
    'HOM001A_1': 'Financial Decision Center',
    'HOM001A_2': 'Company',
    'HOM001A_3': 'Reporting Period',
    'HOM001A_4': 'Certification',
    'HOM001A_5': 'Cash Position',
    'HOM001A_6': 'Cash Shortfall',
    'HOM001A_7': 'Financial KPIs',
    'HOM001A_8': 'Quarterly Metrics',
    'HOM001A_9': 'Cash Trend',
    'HOM001A_10': 'Decision Alerts',
    'HOM001A_11': 'Navigation Shortcuts',
    'HOM001A_12': 'Available Cash',
    'HOM001A_13': 'Safety Threshold',
    'HOM001A_14': 'Safe',
    'HOM001A_15': 'Unsafe',
    'HOM001A_16': 'Shortfall Amount',
    'HOM001A_17': 'Breach Date',
    'HOM001A_18': 'Scenario',
    'HOM001A_19': 'CF Locked',
    'HOM001A_20': 'DSO',
    'HOM001A_21': 'Current Ratio',
    'HOM001A_22': 'CCC',
    'HOM001A_23': 'Revenue',
    'HOM001A_24': 'Profit',
    'HOM001A_25': 'Operating Cash Flow',
    'HOM001A_26': 'Loading…',
    'HOM001A_27': 'An error occurred',
    'HOM001A_28': 'Retry',
    'HOM001A_29': 'Data certified',
    'HOM001A_30': 'Data not certified',
    'HOM001A_31': 'Act now',
    'HOM001A_32': 'View detail',
    'HOM001A_33': 'Cash Flow Dashboard',
    'HOM001A_34': 'Covenant / Headroom',
    'HOM001A_35': 'Cash Forecast',
};

// ============ API helpers (real calls, no mock in production) ============

async function apiGet<T>(path: string): Promise<T> {
    return new Promise((resolve, reject) => {
        const dfd = ajax(path, undefined, {method: 'GET'});
        dfd.done((res: any) => resolve(res));
        dfd.fail((err: any) => reject(err));
    });
}

// ============ Registration ============

const HOM001A_REG = defineScreenRegistration({
    path: 'hom/001/a',
    screenId: 'HOM001_A',
    layout: {screenTitle: 'Trung tâm Ra quyết định Tài chính'},
});

@Bean(HOM001A_REG)
export class Hom001A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly vm = ref<HomeDecisionCenterVM | null>(null);
    readonly errorMessage = ref<string>('');

    // ---- query ----
    readonly query = reactive<HomeDecisionCenterRequest>({periodId: '2026-Q3', includeForecast: true});

    // ---- computed ----
    readonly company = computed(() => this.vm.value?.company ?? null);
    readonly currentPeriod = computed(() => this.vm.value?.currentPeriod ?? null);
    readonly certification = computed(() => this.vm.value?.certification ?? null);
    readonly cashPosition = computed(() => this.vm.value?.cashPosition ?? null);
    readonly cashShortfall = computed(() => this.vm.value?.cashShortfall ?? null);
    readonly kpis = computed(() => this.vm.value?.kpis ?? []);
    readonly quarterlyMetrics = computed(() => this.vm.value?.quarterlyMetrics ?? []);
    readonly cashTrend = computed(() => this.vm.value?.cashTrend ?? null);
    readonly alerts = computed(() => this.vm.value?.alerts ?? []);
    readonly shortcuts = computed(() => this.vm.value?.shortcuts ?? []);

    readonly isCashSafe = computed(() => {
        const cp = this.cashPosition.value;
        return cp ? cp.liquidityAmount >= cp.safetyThreshold : false;
    });

    readonly criticalAlerts = computed(() =>
        this.alerts.value.filter((a) => a.severity === 'CRITICAL'),
    );
    readonly warningAlerts = computed(() =>
        this.alerts.value.filter((a) => a.severity === 'WARNING'),
    );

    readonly t = (key: string) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const vi = (window as any).__I18N_VI__ || I18N_VI;
        return vi[key] ?? key;
    };

    // ---- lifecycle ----
    async init(): Promise<void> {
        this.state.value = 'INITIAL';
    }

    async mount(): Promise<void> {
        await this.load();
    }

    destroy(): void {}

    setupView(): void {
        void this.load();
    }

    // ---- actions ----
    async load(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            const qs = new URLSearchParams({periodId: this.query.periodId});
            if (this.query.companyId) {
                qs.set('companyId', this.query.companyId);
            }
            if (this.query.includeForecast !== undefined) {
                qs.set('includeForecast', String(this.query.includeForecast));
            }
            const data = await apiGet<HomeDecisionCenterVM>(`/api/v1/home/decision-center?${qs.toString()}`);
            this.vm.value = data;
            this.state.value = 'LOADED';
        } catch (err: any) {
            this.state.value = 'ERROR';
            this.errorMessage.value = err?.message || 'Không tải được trung tâm quyết định';
        }
    }

    async retry(): Promise<void> {
        await this.load();
    }

    setPeriod(periodId: string): void {
        this.query.periodId = periodId;
        void this.load();
    }

    navigateTo(screenId: string): void {
        // Deep-link → mở màn hình mục tiêu (SPEC §3 deep-link)
        window.location.href = `/view/${screenId}`;
    }
}

// Auto-exported `vm` by screen-bean-vm-plugin via @Bean decorator.
