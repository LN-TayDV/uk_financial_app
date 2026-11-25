/**
 * TAX 001 — A: Quản lý thuế (Tax Management)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('TAX001_A')`).
 *
 * Business pattern **FB-11 Tax Analytics** (extends PATTERN-004 / SDL-A/T2) (SPEC §4.1):
 * Z-CMD (actions) + Z-SUB (KPI Strip 4 cards) + Z-WORK (4 tabs: Tax Lots / Wash Sales / Harvesting / Reports).
 * Dashboard + Tabs / D1 Density.
 *
 * Backend: mock — SPEC §7 cần GET /api/tax/summary/:portfolioId, GET /api/tax/lots/:portfolioId, etc.
 * Fixture từ SPEC §4.3 wireframe.
 *
 * Business rule (SPEC §7.2):
 *   - BR-TAX-001-01 — portfolioId must be valid
 *   - BR-TAX-001-02 — Wash sale: sold at loss + repurchased ≤ 30 days → loss deduction disallowed
 *   - BR-TAX-001-03 — Tax rate 0.1% of proceeds (TT 111/2013/TT-BTC Dieu 10/11)
 *
 * Damodaran BC-12 (Tax / Cost of Capital) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface TaxSummaryVM {
    taxLiabilities: number;
    realizedGains: number;
    unrealizedGains: number;
    paidTax: number;
    outstandingTax: number;
    calculatedAt: string;
}

export interface TaxLotRowVM {
    id: string;
    symbol: string;
    name: string;
    quantity: number;
    costBasis: number;
    marketValue: number;
    gainLoss: number;
    gainLossPct: number;
    holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
    washStatus: 'WASHED' | 'NOT_WASHED';
    washSaleDetected: boolean;
    acquisitionDate: string;
}

export interface WashSaleRowVM {
    id: string;
    symbol: string;
    sellDate: string;
    lossAmount: number;
    repurchaseDate?: string;
    status: 'DETECTED' | 'RESOLVED';
}

export interface HarvestingOpportunityVM {
    symbol: string;
    unrealizedLoss: number;
    recommendedAction: 'SELL' | 'HOLD' | 'WATCH';
    washSaleRisk: boolean;
}

export interface TaxReportVM {
    portfolioId: string;
    period: string;
    totalTaxLiabilities: number;
    totalPaidTax: number;
    outstandingTax: number;
    filingStatus: 'PENDING' | 'FILED' | 'OVERDUE';
}

export type TaxTab = 'taxLots' | 'washSales' | 'harvesting' | 'reports';

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'EMPTY';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TAX001_1': 'Quản lý thuế',
    'TAX001_2': 'Danh mục',
    'TAX001_3': 'Tạo báo cáo',
    'TAX001_4': 'Thu hoạch',
    'TAX001_5': 'Xuất CSV',
    'TAX001_6': 'Tạo báo cáo →',
    'TAX001_7': 'Thu hoạch',
    'TAX001_8': 'Xuất CSV',
    'TAX001_9': 'Tax Lots',
    'TAX001_10': 'Wash Sales',
    'TAX001_11': 'Thu hoạch',
    'TAX001_12': 'Báo cáo',
    'TAX001_13': 'Thuế phải nộp',
    'TAX001_14': 'Lãi đã thực hiện',
    'TAX001_15': 'Lãi chưa thực hiện',
    'TAX001_16': 'Thuế đã nộp',
    'TAX001_17': 'Thuế còn phải nộp',
    'TAX001_18': 'Mã CK',
    'TAX001_19': 'Số lượng',
    'TAX001_20': 'Giá mua',
    'TAX001_21': 'Giá trị thị trường',
    'TAX001_22': 'Lãi/Lỗ',
    'TAX001_23': 'Kỳ hạn',
    'TAX001_24': 'Wash Status',
    'TAX001_25': 'Không có tax lot nào',
    'TAX001_26': 'Không có wash sale nào',
    'TAX001_27': 'Không có cơ hội harvesting nào',
    'TAX001_28': 'Đang tải...',
    'TAX001_29': 'Không có dữ liệu',
    'TAX001_30': 'Đã xảy ra lỗi',
    'TAX001_31': 'Thử lại',
    'TAX001_32': 'Đã wash',
    'TAX001_33': 'Chưa wash',
    'TAX001_34': 'Ngắn hạn',
    'TAX001_35': 'Dài hạn',
    'TAX001_36': 'Thử lại',
    'TAX001_37': 'Cán bộ',
    'TAX001_38': 'Lãi/lỗ chưa thực hiện',
    'TAX001_39': 'Báo cáo thuế',
    'TAX001_40': 'Hoàn tất',
} as const;

export const I18N_EN: Record<string, string> = {
    'TAX001_1': 'Tax Management',
    'TAX001_2': 'Portfolio',
    'TAX001_3': 'Create Report',
    'TAX001_4': 'Harvesting',
    'TAX001_5': 'Export CSV',
    'TAX001_6': 'Create Report →',
    'TAX001_7': 'Harvesting',
    'TAX001_8': 'Export CSV',
    'TAX001_9': 'Tax Lots',
    'TAX001_10': 'Wash Sales',
    'TAX001_11': 'Harvesting',
    'TAX001_12': 'Reports',
    'TAX001_13': 'Tax Liabilities',
    'TAX001_14': 'Realized Gains',
    'TAX001_15': 'Unrealized Gains',
    'TAX001_16': 'Paid Tax',
    'TAX001_17': 'Outstanding Tax',
    'TAX001_18': 'Symbol',
    'TAX001_19': 'Quantity',
    'TAX001_20': 'Cost Basis',
    'TAX001_21': 'Market Value',
    'TAX001_22': 'Gain/Loss',
    'TAX001_23': 'Holding Term',
    'TAX001_24': 'Wash Status',
    'TAX001_25': 'No Tax Lots',
    'TAX001_26': 'No Wash Sales',
    'TAX001_27': 'No Harvesting Opportunities',
    'TAX001_28': 'Loading...',
    'TAX001_29': 'No Data',
    'TAX001_30': 'Error Occurred',
    'TAX001_31': 'Retry',
    'TAX001_32': 'Washed',
    'TAX001_33': 'Not Washed',
    'TAX001_34': 'Short Term',
    'TAX001_35': 'Long Term',
    'TAX001_36': 'Retry',
    'TAX001_37': 'Officer',
    'TAX001_38': 'Unrealized Gain/Loss',
    'TAX001_39': 'Tax Report',
    'TAX001_40': 'Done',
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

const TAX_SUMMARY: TaxSummaryVM = {
    taxLiabilities: 50_000_000,
    realizedGains: 35_000_000,
    unrealizedGains: 15_000_000,
    paidTax: 35_000_000,
    outstandingTax: 15_000_000,
    calculatedAt: '2026-06-30T14:30:00Z',
};

const TAX_LOTS: TaxLotRowVM[] = [
    {
        id: 'lot-001',
        symbol: 'VNM',
        name: 'Cty CP Vinamilk',
        quantity: 1000,
        costBasis: 82000,
        marketValue: 85000,
        gainLoss: 3_000_000,
        gainLossPct: 3.66,
        holdingTerm: 'LONG_TERM',
        washStatus: 'NOT_WASHED',
        washSaleDetected: false,
        acquisitionDate: '2025-06-15',
    },
    {
        id: 'lot-002',
        symbol: 'FPT',
        name: 'Cty CP FPT',
        quantity: 500,
        costBasis: 110000,
        marketValue: 115000,
        gainLoss: 2_500_000,
        gainLossPct: 4.55,
        holdingTerm: 'LONG_TERM',
        washStatus: 'NOT_WASHED',
        washSaleDetected: false,
        acquisitionDate: '2025-05-20',
    },
    {
        id: 'lot-003',
        symbol: 'HPG',
        name: 'Cty CP Hòa Phát',
        quantity: 2000,
        costBasis: 38500,
        marketValue: 36000,
        gainLoss: -5_000_000,
        gainLossPct: -12.99,
        holdingTerm: 'SHORT_TERM',
        washStatus: 'WASHED',
        washSaleDetected: true,
        acquisitionDate: '2026-01-10',
    },
];

const WASH_SALES: WashSaleRowVM[] = [
    {
        id: 'ws-001',
        symbol: 'HPG',
        sellDate: '2026-02-15',
        lossAmount: 5_000_000,
        repurchaseDate: '2026-03-01',
        status: 'DETECTED',
    },
];

const HARVESTING_OPPORTUNITIES: HarvestingOpportunityVM[] = [
    {
        symbol: 'HPG',
        unrealizedLoss: 5_000_000,
        recommendedAction: 'SELL',
        washSaleRisk: true,
    },
];

const TAX_REPORT: TaxReportVM = {
    portfolioId: 'port-001',
    period: 'Q2-2026',
    totalTaxLiabilities: 50_000_000,
    totalPaidTax: 35_000_000,
    outstandingTax: 15_000_000,
    filingStatus: 'PENDING',
};

// ============ Domain Operations ============

function getTaxSummary(portfolioId: string): Promise<TaxSummaryVM> {
    return Promise.resolve(TAX_SUMMARY);
}

function getTaxLots(portfolioId: string): Promise<TaxLotRowVM[]> {
    return Promise.resolve([...TAX_LOTS]);
}

function getWashSales(portfolioId: string): Promise<WashSaleRowVM[]> {
    return Promise.resolve([...WASH_SALES]);
}

function getHarvesting(portfolioId: string): Promise<HarvestingOpportunityVM[]> {
    return Promise.resolve([...HARVESTING_OPPORTUNITIES]);
}

function getTaxReport(portfolioId: string, period: string): Promise<TaxReportVM> {
    return Promise.resolve(TAX_REPORT);
}

// ============ Screen Registration ============

const TAX001_A_REG = defineScreenRegistration({
    path: 'tax/001/a',
    layout: {screenTitle: 'TAX 001 — Quản lý thuế'},
});

// ============ ViewModel ============

@Bean(TAX001_A_REG)
export class Tax001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly portfolioId = ref<string>('port-001');
    readonly portfolioName = ref<string>('Danh mục mẫu');
    readonly activeTab = ref<TaxTab>('taxLots');
    readonly taxSummary = ref<TaxSummaryVM | null>(null);
    readonly taxLots = ref<TaxLotRowVM[]>([]);
    readonly washSales = ref<WashSaleRowVM[]>([]);
    readonly harvestingOpportunities = ref<HarvestingOpportunityVM[]>([]);
    readonly taxReport = ref<TaxReportVM | null>(null);
    readonly errorMessage = ref<string>('');

    // ---- computed ----
    readonly hasTaxLots = computed(() => this.taxLots.value.length > 0);
    readonly hasWashSales = computed(() => this.washSales.value.length > 0);
    readonly hasHarvesting = computed(() => this.harvestingOpportunities.value.length > 0);
    readonly outstandingTax = computed(
        () => (this.taxSummary.value?.taxLiabilities ?? 0) - (this.taxSummary.value?.paidTax ?? 0),
    );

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
            await Promise.all([
                this.loadTaxSummary(),
                this.loadTaxLots(),
                this.loadWashSales(),
                this.loadHarvesting(),
            ]);
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TAX001_30');
        }
    }

    async loadTaxSummary(): Promise<void> {
        this.taxSummary.value = await getTaxSummary(this.portfolioId.value);
    }

    async loadTaxLots(): Promise<void> {
        this.taxLots.value = await getTaxLots(this.portfolioId.value);
    }

    async loadWashSales(): Promise<void> {
        this.washSales.value = await getWashSales(this.portfolioId.value);
    }

    async loadHarvesting(): Promise<void> {
        this.harvestingOpportunities.value = await getHarvesting(this.portfolioId.value);
    }

    async loadTaxReport(): Promise<void> {
        this.taxReport.value = await getTaxReport(this.portfolioId.value, 'Q2-2026');
    }

    async retry(): Promise<void> {
        await this.load();
    }

    switchTab(tab: TaxTab): void {
        this.activeTab.value = tab;
    }

    async executeHarvest(): Promise<void> {
        this.screenState.value = 'LOADING';
        try {
            // Harvesting logic via domain service
            await new Promise((resolve) => setTimeout(resolve, 800));
            this.showToast('Thu hoạch thuế đã được thực hiện', false);
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TAX001_30');
        }
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    formatPct(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'always'}).format(value / 100);
    }

    getWashStatusClass(washSaleDetected: boolean): string {
        return washSaleDetected ? 'text-danger' : 'text-success';
    }
}
