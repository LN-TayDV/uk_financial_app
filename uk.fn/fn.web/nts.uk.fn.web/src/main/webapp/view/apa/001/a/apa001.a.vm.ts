/**
 * APA 001 — A: Phân tích Phải thu & Tuổi nợ (AR Aging Analysis)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('APA001_A')`).
 *
 * Business pattern **SDL-A (Analysis Dashboard)**, D2 Density (SPEC §4.1):
 * Z-CMD (export/filter/explain/nav) + Z-SUB (asOf + Mode + DSO Range + KPI Strip + 6 bucket chips)
 * + Z-WORK L2 (Aging Grid, primary) + Z-WORK L3 (DSO 24M Table + Stacked Chart, secondary).
 *
 * Backend: mock — SPEC §7 cần GET /apar/ar/aging, GET /analytics/series, GET /analytics/matrix.
 * Fixture từ SPEC §4.3 wireframe.
 *
 * Business rule (SPEC §5.1):
 *   - BR-APA-001-11 — Stale badge: dữ liệu cũ > 30 ngày
 *   - BR-APA-006 — %HM ≥ 100% → row highlight red
 *   - 5 bucket chuẩn: CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P
 *
 * Damodaran BC-2 (Working Capital) — DSO, CCC, Overdue Rate, Aging Buckets, Credit Limit Utilization — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

export type CreditLimitStatus = 'WITHIN_LIMIT' | 'NEAR_LIMIT' | 'OVER_LIMIT' | 'UNKNOWN';

export type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';

export interface Money {
    amount: number;   // VND
    currency: string; // 'VND'
}

export interface AROpenItem {
    customerId: string;
    customerName: string;
    invoiceId: string;
    invoiceNumber: string;
    issueDate: string;
    dueDate: string;
    asOfDate: string;
    originalAmount: Money;
    openAmount: Money;
    daysPastDue: number;
    agingBucket: AgingBucket;
    creditLimit: Money | null;
    creditLimitUtilizationPct: number | null;
    creditLimitStatus: CreditLimitStatus;
    snapshotAt: string;
    dataFreshness: DataFreshness;
}

export interface ARBuckets {
    current: Money;
    pd1_30: Money;
    pd31_60: Money;
    pd61_90: Money;
    pd90p: Money;
}

export interface AccountsReceivable {
    companyId: string;
    asOfDate: string;
    generatedAt: string;
    dataFreshness: DataFreshness;
    totalReceivables: Money;
    overdueReceivables: Money;
    overdueRate: number;
    dsoDays: number;
    dsoYoY: number | null;
    cccDays: number;
    buckets: ARBuckets;
}

export interface DSO {
    dsoDays: number;
    beginningAR: Money;
    endingAR: Money;
    averageAR: Money;
    netCreditSales: Money;
    daysInPeriod: number;
}

export interface DSOSeries {
    period: string;
    periodStart: string;
    periodEnd: string;
    daysInPeriod: number;
    beginningAR: Money;
    endingAR: Money;
    averageAR: Money;
    netCreditSales: Money;
    dsoDays: number;
    deltaVsPreviousMonth: number | null;
    deltaVsSameMonthLastYear: number | null;
    certStatus: 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD';
}

export interface ARAgingResponse {
    rows: AROpenItem[];
    buckets: ARBuckets;
    summary: {
        totalReceivables: Money;
        overdueReceivables: Money;
        overdueRate: number;
        dsoDays: number;
        cccDays: number;
        dataFreshness: DataFreshness;
    };
}

export type AnalysisMode = 'RANGE' | 'SINGLE';

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR' | 'STALE';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'APA001_1': 'Phải thu & Tuổi nợ',
    'APA001_2': 'Ngày snapshot',
    'APA001_3': 'Dải',
    'APA001_4': 'Dải DSO',
    'APA001_5': 'Tổng phải thu',
    'APA001_6': 'Tỷ lệ quá hạn',
    'APA001_7': 'Kỳ thu tiền BQ',
    'APA001_8': 'Chu kỳ tiền mặt',
    'APA001_9': 'tỷ VND',
    'APA001_10': '%',
    'APA001_11': 'ngày',
    'APA001_12': 'Tất cả',
    'APA001_13': 'Trong hạn',
    'APA001_14': '1–30 ngày',
    'APA001_15': '31–60 ngày',
    'APA001_16': '61–90 ngày',
    'APA001_17': '>90 ngày',
    'APA001_18': 'Khách hàng',
    'APA001_19': 'Hóa đơn',
    'APA001_20': 'Ngày phát hành',
    'APA001_21': 'Hạn thanh toán',
    'APA001_22': 'Còn nợ',
    'APA001_23': 'Quá hạn',
    'APA001_24': 'Nhóm tuổi nợ',
    'APA001_25': '% HM',
    'APA001_26': 'Kỳ',
    'APA001_27': 'DSO',
    'APA001_28': 'Δ',
    'APA001_29': 'YoY',
    'APA001_30': 'Đã chứng thực',
    'APA001_31': 'Xuất Excel',
    'APA001_32': 'Lọc quá hạn',
    'APA001_33': 'Mở nguồn dữ liệu',
    'APA001_34': 'Đưa vào kế hoạch dòng tiền',
    'APA001_35': 'Đang tải dữ liệu phải thu...',
    'APA001_36': 'Không thể tải dữ liệu. Thử lại.',
    'APA001_37': 'Chưa nạp phải thu mở.',
    'APA001_38': 'Trong hạn',
    'APA001_39': '1–30 ngày',
    'APA001_40': '31–60 ngày',
    'APA001_41': '61–90 ngày',
    'APA001_42': '>90 ngày',
    'APA001_43': 'Cơ cấu tuổi nợ 5 bucket + DSO 24 tháng',
    'APA001_44': 'DSO thực tế',
    'APA001_45': 'Số ngày phải thu bình quân (DSO) là gì?',
    'APA001_46': 'Cập nhật ngày',
    'APA001_47': 'Lọc',
    'APA001_48': 'Đưa vào CF-02 thu',
    'APA001_49': 'Dữ liệu mới',
    'APA001_50': 'Cùng kỳ năm ngoái',
    'APA001_51': 'DSO (ngày)',
    'APA001_52': 'Số ngày phải thu bình quân',
} as const;

export const I18N_EN: Record<string, string> = {
    'APA001_1': 'AR Aging & Overdue Analysis',
    'APA001_2': 'Snapshot Date',
    'APA001_3': 'Range',
    'APA001_4': 'DSO Range',
    'APA001_5': 'Total Receivables',
    'APA001_6': 'Overdue Rate',
    'APA001_7': 'Days Sales Outstanding',
    'APA001_8': 'Cash Conversion Cycle',
    'APA001_9': 'VND',
    'APA001_10': '%',
    'APA001_11': 'days',
    'APA001_12': 'All',
    'APA001_13': 'Current',
    'APA001_14': '1–30 days',
    'APA001_15': '31–60 days',
    'APA001_16': '61–90 days',
    'APA001_17': '>90 days',
    'APA001_18': 'Customer',
    'APA001_19': 'Invoice',
    'APA001_20': 'Issue Date',
    'APA001_21': 'Due Date',
    'APA001_22': 'Open Amount',
    'APA001_23': 'Days Past Due',
    'APA001_24': 'Aging Bucket',
    'APA001_25': 'Credit Limit %',
    'APA001_26': 'Period',
    'APA001_27': 'DSO',
    'APA001_28': 'Δ',
    'APA001_29': 'YoY',
    'APA001_30': 'Certified',
    'APA001_31': 'Export Excel',
    'APA001_32': 'Filter Overdue',
    'APA001_33': 'Open Data Source',
    'APA001_34': 'Add to Cash Flow Plan',
    'APA001_35': 'Loading AR data...',
    'APA001_36': 'Cannot load data. Retry.',
    'APA001_37': 'No open AR loaded.',
    'APA001_38': 'Current',
    'APA001_39': '1–30 days',
    'APA001_40': '31–60 days',
    'APA001_41': '61–90 days',
    'APA001_42': '>90 days',
    'APA001_43': 'Aging 5-bucket + DSO 24M',
    'APA001_44': 'Actual DSO',
    'APA001_45': 'What is Days Sales Outstanding (DSO)?',
    'APA001_46': 'Update Date',
    'APA001_47': 'Filter',
    'APA001_48': 'Add to CF-02 Cash Inflow',
    'APA001_49': 'Fresh Data',
    'APA001_50': 'Same Period Last Year',
    'APA001_51': 'DSO (days)',
    'APA001_52': 'Average Days Sales Outstanding',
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

const BUCKET_LABELS: Record<AgingBucket, string> = {
    CURRENT: 'Trong hạn',
    PD1_30: '1–30 ngày',
    PD31_60: '31–60 ngày',
    PD61_90: '61–90 ngày',
    PD90P: '>90 ngày',
};

const AGING_ROWS: AROpenItem[] = [
    {
        customerId: 'c-001',
        customerName: 'Cty A',
        invoiceId: 'inv-001',
        invoiceNumber: 'INV-001',
        issueDate: '2026-05-01',
        dueDate: '2026-05-31',
        asOfDate: '2026-06-30',
        originalAmount: {amount: 500000000, currency: 'VND'},
        openAmount: {amount: 500000000, currency: 'VND'},
        daysPastDue: 30,
        agingBucket: 'PD1_30',
        creditLimit: {amount: 1000000000, currency: 'VND'},
        creditLimitUtilizationPct: 50,
        creditLimitStatus: 'WITHIN_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
    {
        customerId: 'c-002',
        customerName: 'Cty B',
        invoiceId: 'inv-002',
        invoiceNumber: 'INV-002',
        issueDate: '2026-04-15',
        dueDate: '2026-05-15',
        asOfDate: '2026-06-30',
        originalAmount: {amount: 300000000, currency: 'VND'},
        openAmount: {amount: 300000000, currency: 'VND'},
        daysPastDue: 46,
        agingBucket: 'PD31_60',
        creditLimit: {amount: 500000000, currency: 'VND'},
        creditLimitUtilizationPct: 60,
        creditLimitStatus: 'WITHIN_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
    {
        customerId: 'c-003',
        customerName: 'Cty C',
        invoiceId: 'inv-003',
        invoiceNumber: 'INV-003',
        issueDate: '2026-02-28',
        dueDate: '2026-03-30',
        asOfDate: '2026-06-30',
        originalAmount: {amount: 800000000, currency: 'VND'},
        openAmount: {amount: 800000000, currency: 'VND'},
        daysPastDue: 91,
        agingBucket: 'PD90P',
        creditLimit: {amount: 600000000, currency: 'VND'},
        creditLimitUtilizationPct: 133,
        creditLimitStatus: 'OVER_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
    {
        customerId: 'c-004',
        customerName: 'Cty D',
        invoiceId: 'inv-004',
        invoiceNumber: 'INV-004',
        issueDate: '2026-05-10',
        dueDate: '2026-06-10',
        asOfDate: '2026-06-30',
        originalAmount: {amount: 200000000, currency: 'VND'},
        openAmount: {amount: 200000000, currency: 'VND'},
        daysPastDue: 0,
        agingBucket: 'CURRENT',
        creditLimit: {amount: 1000000000, currency: 'VND'},
        creditLimitUtilizationPct: 20,
        creditLimitStatus: 'WITHIN_LIMIT',
        snapshotAt: '2026-06-30T08:00:00Z',
        dataFreshness: 'FRESH',
    },
];

const AR_SUMMARY: AccountsReceivable = {
    companyId: 'comp-001',
    asOfDate: '2026-06-30',
    generatedAt: '2026-06-30T08:00:00Z',
    dataFreshness: 'FRESH',
    totalReceivables: {amount: 1_800_000_000, currency: 'VND'},
    overdueReceivables: {amount: 1_600_000_000, currency: 'VND'},
    overdueRate: 23.0,
    dsoDays: 45,
    dsoYoY: -1.0,
    cccDays: 67,
    buckets: {
        current: {amount: 200000000, currency: 'VND'},
        pd1_30: {amount: 500000000, currency: 'VND'},
        pd31_60: {amount: 300000000, currency: 'VND'},
        pd61_90: {amount: 0, currency: 'VND'},
        pd90p: {amount: 800000000, currency: 'VND'},
    },
};

const DSO_SERIES: DSOSeries[] = [
    {period: '2025-Q2', periodStart: '2025-04-01', periodEnd: '2025-06-30', daysInPeriod: 91, beginningAR: {amount: 1_500_000_000, currency: 'VND'}, endingAR: {amount: 1_400_000_000, currency: 'VND'}, averageAR: {amount: 1_450_000_000, currency: 'VND'}, netCreditSales: {amount: 9_000_000_000, currency: 'VND'}, dsoDays: 45, deltaVsPreviousMonth: 2, deltaVsSameMonthLastYear: -1, certStatus: 'VERIFIED'},
    {period: '2025-Q3', periodStart: '2025-07-01', periodEnd: '2025-09-30', daysInPeriod: 92, beginningAR: {amount: 1_400_000_000, currency: 'VND'}, endingAR: {amount: 1_350_000_000, currency: 'VND'}, averageAR: {amount: 1_375_000_000, currency: 'VND'}, netCreditSales: {amount: 8_500_000_000, currency: 'VND'}, dsoDays: 47, deltaVsPreviousMonth: 2, deltaVsSameMonthLastYear: 0, certStatus: 'VERIFIED'},
    {period: '2025-Q4', periodStart: '2025-10-01', periodEnd: '2025-12-31', daysInPeriod: 92, beginningAR: {amount: 1_350_000_000, currency: 'VND'}, endingAR: {amount: 1_500_000_000, currency: 'VND'}, averageAR: {amount: 1_425_000_000, currency: 'VND'}, netCreditSales: {amount: 10_000_000_000, currency: 'VND'}, dsoDays: 52, deltaVsPreviousMonth: 5, deltaVsSameMonthLastYear: 2, certStatus: 'PARTIALLY_VERIFIED'},
];

// ============ Domain Operations ============

function getARAging(asOf: string, bucket?: AgingBucket | null, companyId?: string): Promise<ARAgingResponse> {
    return Promise.resolve({
        rows: bucket ? AGING_ROWS.filter((r) => r.agingBucket === bucket) : [...AGING_ROWS],
        buckets: AR_SUMMARY.buckets,
        summary: {
            totalReceivables: AR_SUMMARY.totalReceivables,
            overdueReceivables: AR_SUMMARY.overdueReceivables,
            overdueRate: AR_SUMMARY.overdueRate,
            dsoDays: AR_SUMMARY.dsoDays,
            cccDays: AR_SUMMARY.cccDays,
            dataFreshness: AR_SUMMARY.dataFreshness,
        },
    });
}

function getDSOSeries(from: string, to: string): Promise<DSOSeries[]> {
    return Promise.resolve([...DSO_SERIES]);
}

// ============ Screen Registration ============

const APA001_A_REG = defineScreenRegistration({
    path: 'apa/001/a',
    layout: {screenTitle: 'APA 001 — Phân tích Phải thu & Tuổi nợ'},
});

// ============ ViewModel ============

@Bean(APA001_A_REG)
export class Apa001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly asOf = ref<string>('2026-06-30');
    readonly mode = ref<AnalysisMode>('RANGE');
    readonly dsoRange = ref<string>('24 tháng');
    readonly bucketFilter = ref<AgingBucket | null>(null);
    readonly arSummary = ref<AccountsReceivable | null>(null);
    readonly agingRows = ref<AROpenItem[]>([]);
    readonly dsoSeries = ref<DSOSeries[]>([]);
    readonly errorMessage = ref<string>('');
    readonly dataFreshness = ref<DataFreshness>('FRESH');
    readonly isStale = ref<boolean>(false);

    // ---- computed ----
    readonly totalReceivables = computed(() => this.arSummary.value?.totalReceivables.amount ?? 0);
    readonly overdueRate = computed(() => this.arSummary.value?.overdueRate ?? 0);
    readonly dsoDays = computed(() => this.arSummary.value?.dsoDays ?? 0);
    readonly cccDays = computed(() => this.arSummary.value?.cccDays ?? 0);
    readonly filteredRows = computed(() => {
        if (this.bucketFilter.value) {
            return this.agingRows.value.filter((r) => r.agingBucket === this.bucketFilter.value);
        }
        return this.agingRows.value;
    });
    readonly hasOverLimit = computed(() => this.filteredRows.value.some((r) => r.creditLimitStatus === 'OVER_LIMIT'));

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.load();
    }

    destroy(): void {}

    // ---- data ----
    async load(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';

        try {
            const [aging, dso] = await Promise.all([
                getARAging(this.asOf.value, this.bucketFilter.value),
                getDSOSeries('2025-01-01', '2026-06-30'),
            ]);
            this.arSummary.value = {
                companyId: 'comp-001',
                asOfDate: this.asOf.value,
                generatedAt: new Date().toISOString(),
                dataFreshness: aging.summary.dataFreshness,
                totalReceivables: aging.summary.totalReceivables,
                overdueReceivables: aging.summary.overdueReceivables,
                overdueRate: aging.summary.overdueRate,
                dsoDays: aging.summary.dsoDays,
                dsoYoY: null,
                cccDays: aging.summary.cccDays,
                buckets: aging.buckets,
            };
            this.agingRows.value = aging.rows;
            this.dsoSeries.value = dso;
            this.dataFreshness.value = aging.summary.dataFreshness;
            this.isStale.value = aging.summary.dataFreshness === 'STALE';
            this.screenState.value = aging.rows.length === 0 ? 'EMPTY' : 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('APA001_36');
        }
    }

    async retry(): Promise<void> {
        await this.load();
    }

    setAsOf(date: string): void {
        this.asOf.value = date;
        void this.load();
    }

    setMode(mode: AnalysisMode): void {
        this.mode.value = mode;
        void this.load();
    }

    setDsoRange(range: string): void {
        this.dsoRange.value = range;
        void this.load();
    }

    setBucketFilter(bucket: AgingBucket | null): void {
        this.bucketFilter.value = bucket;
        void this.load();
    }

    filterOverdue(): void {
        this.bucketFilter.value = null; // Will filter PD* buckets in domain
        void this.load();
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    formatPct(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 0, maximumFractionDigits: 0, signDisplay: 'always'}).format(value / 100);
    }

    getBucketLabel(bucket: AgingBucket): string {
        return BUCKET_LABELS[bucket];
    }

    getRowClass(item: AROpenItem): string {
        if (item.creditLimitStatus === 'OVER_LIMIT') {
            return 'text-danger';
        }
        return '';
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
