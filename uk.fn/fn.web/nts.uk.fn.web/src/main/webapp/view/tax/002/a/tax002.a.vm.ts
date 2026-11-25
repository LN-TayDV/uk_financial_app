/**
 * TAX 002 — A: Báo cáo thuế
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('TAX002_A')`).
 *
 * Business pattern **FB-11 Tax Analytics / Report Layout** (SPEC §4.1): year selector + KPI summary +
 * report preview (TNDN + TNCN) + tax lots table + export commands. Phù hợp vì task = chỉ đọc báo cáo
 * thuế năm + xuất PDF/Excel (không có form chỉnh sửa).
 *
 * Backend: mock — SPEC §7 cần `GET /api/tax/report/:taxYear`, `GET /api/tax/report/:taxYear/pdf`,
 * `GET /api/tax/report/:taxYear/excel`; chưa có endpoint (GAP-TAX002-01).
 *
 * Fixture lấy từ SPEC §4.3 wireframe (mẫu báo cáo 2026) — giữ nguyên giá trị, chỉ đổi sang class ScreenModel.
 *
 * Business rule (SPEC §5.2, domain/design.md §6):
 *   - BR-TAX-002-01 — taxYear must be valid (2020–2030).
 *   - BR-TAX-002-02 — companyId must exist in session.
 *   - BR-TAX-002-03 — Tax rate 0.1% of gross proceeds (TT 111/2013/TT-BTC Điều 11.b.2).
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7) ============

export interface TaxReportSummaryDTO {
    totalGrossProceeds: number;   // Tổng thu nhập (gross proceeds)
    totalCapitalGain: number;     // Lãi vốn
    taxLiability: number;         // Thuế phải nộp
    paidTax: number;              // Thuế đã nộp
    outstandingTax: number;       // Công nợ còn lại
}

export interface TndnLiabilityDTO {
    totalRevenue: number;
    totalExpense: number;
    profitBeforeTax: number;
    taxRatePct: number;
    taxPayable: number;
    taxPaid: number;
    taxOutstanding: number;
}

export interface TncnWithholdingDTO {
    tncnWithheld: number;
    tncnPaid: number;
    tncnOutstanding: number;
}

export interface TaxLotSummaryDTO {
    symbol: string;
    acquisitionDate: string;
    disposalDate: string;
    quantity: number;
    costBasis: number;
    proceeds: number;
    capitalGain: number;
    holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
    washSaleDetected: boolean;
}

export interface TaxReportDTO {
    taxYear: number;
    companyId: string;
    companyName: string;
    companyTaxId: string;
    totalGrossProceeds: number;
    totalCostBasis: number;
    totalProceeds: number;
    totalCapitalGain: number;
    totalLosses: number;
    totalDividends: number;
    taxLiability: number;
    paidTax: number;
    outstandingTax: number;
    washSaleDisallowances: number;
    taxLiabilityFormula: string;
    tndnLiability: TndnLiabilityDTO;
    tncnWithholding: TncnWithholdingDTO;
    taxLots: TaxLotSummaryDTO[];
    status: 'DRAFT' | 'GENERATED' | 'EXPORTED';
    generatedAt: string;
}

export interface TaxReportRequest {
    taxYear: number;
    companyId?: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'EMPTY';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TAX002_1': 'Báo cáo thuế',
    'TAX002_2': 'Quản lý thuế',
    'TAX002_3': 'Năm',
    'TAX002_4': 'Công ty',
    'TAX002_5': 'Tạo báo cáo',
    'TAX002_6': 'Xuất PDF',
    'TAX002_7': 'Xuất Excel',
    'TAX002_8': 'Tổng thu nhập',
    'TAX002_9': 'Lãi vốn',
    'TAX002_10': 'Thuế phải nộp',
    'TAX002_11': 'Thuế đã nộp',
    'TAX002_12': 'Công nợ còn lại',
    'TAX002_13': 'Phần A: Thuế TNDN',
    'TAX002_14': 'Phần B: Thuế TNCN khấu trừ',
    'TAX002_15': 'Tổng doanh thu',
    'TAX002_16': 'Tổng chi phí',
    'TAX002_17': 'Lợi nhuận trước thuế',
    'TAX002_18': 'Thuế suất',
    'TAX002_19': 'Thuế TNDN phải nộp',
    'TAX002_20': 'Đã nộp',
    'TAX002_21': 'Còn phải nộp',
    'TAX002_22': 'TNCN đã khấu trừ',
    'TAX002_23': 'TNCN đã nộp',
    'TAX002_24': 'TNCN còn phải nộp',
    'TAX002_25': 'Mã CK',
    'TAX002_26': 'Ngày mua',
    'TAX002_27': 'Ngày bán',
    'TAX002_28': 'Giá mua',
    'TAX002_29': 'Giá bán',
    'TAX002_30': 'Lãi/Lỗ',
    'TAX002_31': 'Kỳ hạn',
    'TAX002_32': 'Wash sale phát hiện',
    'TAX002_33': 'Chưa có dữ liệu thuế cho năm đã chọn',
    'TAX002_34': 'Đang tải...',
    'TAX002_35': 'Không có dữ liệu',
    'TAX002_36': 'Đã xảy ra lỗi',
    'TAX002_37': 'Thử lại',
    'TAX002_38': 'TNCN 0.1% trên tổng giá trị bán',
    'TAX002_39': 'Khoản lỗ không được khấu trừ',
    'TAX002_40': 'Xuất báo cáo thành công',
    'TAX002_41': 'Ngắn hạn',
    'TAX002_42': 'Dài hạn',
    'TAX002_43': 'Mã số thuế',
    'TAX002_44': 'Trạng thái báo cáo',
    'TAX002_45': 'Đã tạo',
    'TAX002_46': 'Đã xuất',
} as const;

export const I18N_EN: Record<string, string> = {
    'TAX002_1': 'Tax Report',
    'TAX002_2': 'Tax Management',
    'TAX002_3': 'Year',
    'TAX002_4': 'Company',
    'TAX002_5': 'Generate Report',
    'TAX002_6': 'Export PDF',
    'TAX002_7': 'Export Excel',
    'TAX002_8': 'Total Income',
    'TAX002_9': 'Capital Gains',
    'TAX002_10': 'Tax Liability',
    'TAX002_11': 'Tax Paid',
    'TAX002_12': 'Outstanding Tax',
    'TAX002_13': 'Part A: Corporate Tax (TNDN)',
    'TAX002_14': 'Part B: Personal Tax (TNCN) Withholding',
    'TAX002_15': 'Total Revenue',
    'TAX002_16': 'Total Expense',
    'TAX002_17': 'Profit Before Tax',
    'TAX002_18': 'Tax Rate',
    'TAX002_19': 'Corporate Tax Payable',
    'TAX002_20': 'Paid',
    'TAX002_21': 'Outstanding',
    'TAX002_22': 'TNCN Withheld',
    'TAX002_23': 'TNCN Paid',
    'TAX002_24': 'TNCN Outstanding',
    'TAX002_25': 'Symbol',
    'TAX002_26': 'Buy Date',
    'TAX002_27': 'Sell Date',
    'TAX002_28': 'Cost Basis',
    'TAX002_29': 'Proceeds',
    'TAX002_30': 'Gain/Loss',
    'TAX002_31': 'Holding Term',
    'TAX002_32': 'Wash Sale Detected',
    'TAX002_33': 'No tax data for selected year',
    'TAX002_34': 'Loading...',
    'TAX002_35': 'No data',
    'TAX002_36': 'Error occurred',
    'TAX002_37': 'Retry',
    'TAX002_38': 'TNCN 0.1% on gross proceeds',
    'TAX002_39': 'Loss disallowed due to wash sale',
    'TAX002_40': 'Report exported successfully',
    'TAX002_41': 'Short Term',
    'TAX002_42': 'Long Term',
    'TAX002_43': 'Tax ID',
    'TAX002_44': 'Report Status',
    'TAX002_45': 'Generated',
    'TAX002_46': 'Exported',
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

// ============ Validation Helpers ============

interface DomainError {
    isDomainError: true;
    field: string | null;
    key: I18nKey;
    vars: Record<string, string | number>;
}

function fail(field: string | null, key: I18nKey, vars: Record<string, string | number> = {}): DomainError {
    return {isDomainError: true, field, key, vars};
}

function isDomainErr(r: TaxReportDTO | DomainError): r is DomainError {
    return (r as DomainError).isDomainError === true;
}

function validateRequest(request: TaxReportRequest): DomainError | null {
    // BR-TAX-002-01: taxYear must be valid (2020–2030)
    if (request.taxYear < 2020 || request.taxYear > 2030) {
        return fail('taxYear', 'TAX002_33');
    }
    // BR-TAX-002-02: companyId must exist in session (mock check)
    if (request.companyId && !['company-abc', 'company-xyz'].includes(request.companyId)) {
        return fail('companyId', 'TAX002_33');
    }
    return null;
}

// ============ Mock Data Store (LOCKED_V2 fixture from SPEC §4.3) ============

const MOCK_REPORTS: Record<number, TaxReportDTO> = {
    2026: {
        taxYear: 2026,
        companyId: 'company-abc',
        companyName: 'Cty TNHH ABC',
        companyTaxId: '0123456789',
        totalGrossProceeds: 500_000_000_000,
        totalCostBasis: 350_000_000_000,
        totalProceeds: 500_000_000_000,
        totalCapitalGain: 150_000_000_000,
        totalLosses: 15_000_000_000,
        totalDividends: 0,
        taxLiability: 5_000_000_000,  // 0.1% of gross proceeds
        paidTax: 25_000_000_000,
        outstandingTax: 5_000_000_000,
        washSaleDisallowances: 10_000_000_000,
        taxLiabilityFormula: 'Σ(proceeds) × 0.001 = 500,000,000,000 × 0.001 = 500,000,000',
        tndnLiability: {
            totalRevenue: 500_000_000_000,
            totalExpense: 350_000_000_000,
            profitBeforeTax: 150_000_000_000,
            taxRatePct: 20,
            taxPayable: 30_000_000_000,
            taxPaid: 25_000_000_000,
            taxOutstanding: 5_000_000_000,
        },
        tncnWithholding: {
            tncnWithheld: 2_000_000_000,
            tncnPaid: 1_500_000_000,
            tncnOutstanding: 500_000_000,
        },
        taxLots: [
            {
                symbol: 'VNM',
                acquisitionDate: '2026-01-01',
                disposalDate: '2026-03-15',
                quantity: 1000,
                costBasis: 82_000_000,
                proceeds: 85_000_000,
                capitalGain: 3_000_000,
                holdingTerm: 'SHORT_TERM',
                washSaleDetected: false,
            },
            {
                symbol: 'FPT',
                acquisitionDate: '2026-02-10',
                disposalDate: '2026-04-20',
                quantity: 500,
                costBasis: 55_000_000,
                proceeds: 52_500_000,
                capitalGain: -2_500_000,
                holdingTerm: 'SHORT_TERM',
                washSaleDetected: false,
            },
            {
                symbol: 'HPG',
                acquisitionDate: '2026-01-05',
                disposalDate: '2026-05-10',
                quantity: 2000,
                costBasis: 77_000_000,
                proceeds: 67_000_000,
                capitalGain: -10_000_000,
                holdingTerm: 'SHORT_TERM',
                washSaleDetected: true,
            },
        ],
        status: 'GENERATED',
        generatedAt: '2026-06-15T10:30:00Z',
    },
    2025: {
        taxYear: 2025,
        companyId: 'company-abc',
        companyName: 'Cty TNHH ABC',
        companyTaxId: '0123456789',
        totalGrossProceeds: 300_000_000_000,
        totalCostBasis: 220_000_000_000,
        totalProceeds: 300_000_000_000,
        totalCapitalGain: 80_000_000_000,
        totalLosses: 5_000_000_000,
        totalDividends: 0,
        taxLiability: 3_000_000_000,
        paidTax: 3_000_000_000,
        outstandingTax: 0,
        washSaleDisallowances: 0,
        taxLiabilityFormula: 'Σ(proceeds) × 0.001 = 300,000,000,000 × 0.001 = 300,000,000',
        tndnLiability: {
            totalRevenue: 300_000_000_000,
            totalExpense: 220_000_000_000,
            profitBeforeTax: 80_000_000_000,
            taxRatePct: 20,
            taxPayable: 16_000_000_000,
            taxPaid: 16_000_000_000,
            taxOutstanding: 0,
        },
        tncnWithholding: {
            tncnWithheld: 1_000_000_000,
            tncnPaid: 1_000_000_000,
            tncnOutstanding: 0,
        },
        taxLots: [
            {
                symbol: 'VNM',
                acquisitionDate: '2025-01-15',
                disposalDate: '2025-06-20',
                quantity: 800,
                costBasis: 64_000_000,
                proceeds: 72_000_000,
                capitalGain: 8_000_000,
                holdingTerm: 'SHORT_TERM',
                washSaleDetected: false,
            },
            {
                symbol: 'HPG',
                acquisitionDate: '2025-03-01',
                disposalDate: '2025-09-15',
                quantity: 1500,
                costBasis: 55_500_000,
                proceeds: 48_000_000,
                capitalGain: -7_500_000,
                holdingTerm: 'SHORT_TERM',
                washSaleDetected: false,
            },
        ],
        status: 'GENERATED',
        generatedAt: '2025-07-01T09:00:00Z',
    },
};

function getMockReport(request: TaxReportRequest): Promise<TaxReportDTO> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const validationError = validateRequest(request);
            if (validationError) {
                return reject(validationError);
            }
            const report = MOCK_REPORTS[request.taxYear];
            if (!report) {
                return reject(fail('taxYear', 'TAX002_33'));
            }
            // Override company if specified
            if (request.companyId && request.companyId !== report.companyId) {
                return reject(fail('companyId', 'TAX002_33'));
            }
            resolve({...report});
        }, 180);
    });
}

function exportMockPdf(request: TaxReportRequest): Promise<Blob> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const content = `Tax Report ${request.taxYear} - PDF Export`;
            resolve(new Blob([content], {type: 'application/pdf'}));
        }, 100);
    });
}

function exportMockExcel(request: TaxReportRequest): Promise<Blob> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const content = `Tax Report ${request.taxYear} - Excel Export`;
            resolve(new Blob([content], {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
        }, 100);
    });
}

// ============ Screen Registration ============

const TAX002_A_REG = defineScreenRegistration({
    path: 'tax/002/a',
    layout: {screenTitle: 'TAX 002 — Báo cáo thuế'},
});

// ============ ViewModel ============

@Bean(TAX002_A_REG)
export class Tax002A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly taxYear = ref<number>(new Date().getFullYear());
    readonly companyId = ref<string>('company-abc');
    readonly companyName = ref<string>('Cty TNHH ABC');
    readonly companyTaxId = ref<string>('0123456789');

    readonly reportSummary = ref<TaxReportSummaryDTO | null>(null);
    readonly tndnSection = ref<TndnLiabilityDTO | null>(null);
    readonly tncnSection = ref<TncnWithholdingDTO | null>(null);
    readonly taxLots = ref<TaxLotSummaryDTO[]>([]);
    readonly washSaleNotice = ref<string | null>(null);

    readonly errorMessage = ref<string>('');

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- computed ----
    readonly hasReport = computed(() => this.screenState.value === 'LOADED' && this.reportSummary.value !== null);
    readonly hasWashSale = computed(() => this.taxLots.value.some(l => l.washSaleDetected));
    readonly outstandingTaxClass = computed(() => {
        const val = this.reportSummary.value?.outstandingTax ?? 0;
        return val > 0 ? 'text-danger' : val < 0 ? 'text-success' : '';
    });

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        // Load default year on mount
        void this.loadReport();
    }

    destroy(): void {}

    // ---- data ----
    async loadReport(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';
        this.washSaleNotice.value = null;

        try {
            const request: TaxReportRequest = {
                taxYear: this.taxYear.value,
                companyId: this.companyId.value,
            };
            const report = await getMockReport(request);

            this.reportSummary.value = {
                totalGrossProceeds: report.totalGrossProceeds,
                totalCapitalGain: report.totalCapitalGain,
                taxLiability: report.taxLiability,
                paidTax: report.paidTax,
                outstandingTax: report.outstandingTax,
            };
            this.tndnSection.value = report.tndnLiability;
            this.tncnSection.value = report.tncnWithholding;
            this.taxLots.value = report.taxLots;

            if (this.hasWashSale.value) {
                this.washSaleNotice.value = t('TAX002_39');
            }

            this.companyName.value = report.companyName;
            this.companyTaxId.value = report.companyTaxId;

            this.screenState.value = this.taxLots.value.length === 0 ? 'EMPTY' : 'LOADED';
        } catch (err: unknown) {
            const e = err as DomainError;
            if (e.isDomainError) {
                this.errorMessage.value = formatTemplate(t(e.key), e.vars);
            } else {
                this.errorMessage.value = t('TAX002_36');
            }
            this.screenState.value = 'ERROR';
        }
    }

    async onYearChange(year: number): Promise<void> {
        this.taxYear.value = year;
        await this.loadReport();
    }

    async onCompanyChange(companyId: string): Promise<void> {
        this.companyId.value = companyId;
        await this.loadReport();
    }

    async generateReport(): Promise<void> {
        await this.loadReport();
        if (this.screenState.value === 'LOADED') {
            this.showToast(t('TAX002_5'), false);
        }
    }

    async exportPdf(): Promise<void> {
        if (!this.hasReport.value) {
            return;
        }
        try {
            const request: TaxReportRequest = {
                taxYear: this.taxYear.value,
                companyId: this.companyId.value,
            };
            const blob = await exportMockPdf(request);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `tax-report-${this.taxYear.value}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
            this.showToast(t('TAX002_40'), false);
        } catch {
            this.showToast(t('TAX002_36'), true);
        }
    }

    async exportExcel(): Promise<void> {
        if (!this.hasReport.value) {
            return;
        }
        try {
            const request: TaxReportRequest = {
                taxYear: this.taxYear.value,
                companyId: this.companyId.value,
            };
            const blob = await exportMockExcel(request);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `tax-report-${this.taxYear.value}.xlsx`;
            a.click();
            URL.revokeObjectURL(url);
            this.showToast(t('TAX002_40'), false);
        } catch {
            this.showToast(t('TAX002_36'), true);
        }
    }

    async retry(): Promise<void> {
        await this.loadReport();
    }

    goBack(): void {
        // Navigation handled by parent shell; toast as fallback
        this.showToast(t('TAX002_37'), false);
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    formatDate(dateStr: string): string {
        const date = new Date(dateStr);
        return date.toLocaleDateString('vi-VN');
    }

    getHoldingTermLabel(term: 'SHORT_TERM' | 'LONG_TERM'): string {
        return term === 'SHORT_TERM' ? t('TAX002_41') : t('TAX002_42');
    }

    getHoldingTermClass(term: 'SHORT_TERM' | 'LONG_TERM'): string {
        return term === 'SHORT_TERM' ? 'badge--short' : 'badge--long';
    }

    getGainLossClass(gain: number): string {
        return gain >= 0 ? 'text-success' : 'text-danger';
    }

    showToast(message: string, isError = false, _vars?: Record<string, string | number>): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}