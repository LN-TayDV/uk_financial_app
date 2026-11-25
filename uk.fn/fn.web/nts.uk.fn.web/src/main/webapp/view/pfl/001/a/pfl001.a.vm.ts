/**
 * PFL 001 — A: Danh sách danh mục đầu tư (Portfolio Overview)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('PFL001_A')`).
 *
 * Business pattern **PATTERN-004 / FB-01 Portfolio Overview** (SPEC §4.1):
 * KPI strip (Z-SUB) + drill-down portfolio list (Z-WORK). Read-only dashboard:
 * no inline CRUD, click row → navigate to PFL-002, click "Tạo mới" → modal PFL-002b.
 *
 * Backend: mock — SPEC §7 cần `GET /api/portfolios`, `GET /api/portfolios/:id`;
 * chưa có endpoint (GAP-PFL001-01). Fixture từ SPEC §4.3 wireframe.
 *
 * Business rule (SPEC §5.2):
 *   - BR-PFL-001-01 — Tổng NAV = Σ portfolio.currentValue
 *   - BR-PFL-001-02 — Tổng P&L = Σ portfolio.unrealizedPnL
 *   - BR-PFL-001-03 — Số danh mục = count of active portfolios
 *   - BR-PFL-001-04 — Lệnh chờ = count of pending orders across portfolios
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7) ============

export interface PortfolioDTO {
    portfolioId: string;
    tenDanhMuc: string;
    currentValue: number;    // VND — NAV hiện tại
    unrealizedPnL: number;   // VND — Lãi/lỗ chưa thực hiện
    realizedPnL: number;     // VND — Lãi/lỗ đã thực hiện
    totalReturnPct: number;  // %
    positionCount: number;
    pendingOrderCount: number;
    createdAt: string;
    updatedAt: string;
}

export interface PortfolioKpiDTO {
    totalNav: number;        // VND
    totalUnrealizedPnL: number; // VND
    totalRealizedPnL: number;   // VND
    portfolioCount: number;
    pendingOrderCount: number;
    dayChangePct: number;    // %
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'PFL001_1': 'Danh mục đầu tư',
    'PFL001_2': 'Tổng quát danh mục',
    'PFL001_3': 'Tổng NAV',
    'PFL001_4': 'Lãi/lỗ chưa thực hiện',
    'PFL001_5': 'Lãi/lỗ đã thực hiện',
    'PFL001_6': 'Số danh mục',
    'PFL001_7': 'Lệnh chờ',
    'PFL001_8': 'Tạo danh mục mới',
    'PFL001_9': 'Xem chi tiết',
    'PFL001_10': 'Danh sách danh mục',
    'PFL001_11': 'Mã danh mục',
    'PFL001_12': 'Tên danh mục',
    'PFL001_13': 'GIá trị hiện tại',
    'PFL001_14': 'Lãi/lỗ chưa thực hiện',
    'PFL001_15': 'Tổng lợi nhuận (%)',
    'PFL001_16': 'Vị thế',
    'PFL001_17': 'Lệnh chờ',
    'PFL001_18': 'Cập nhật lúc',
    'PFL001_19': 'Không có danh mục',
    'PFL001_20': 'Tạo danh mục đầu tiên',
    'PFL001_21': 'Đang tải...',
    'PFL001_22': 'Không có dữ liệu',
    'PFL001_23': 'Đã xảy ra lỗi',
    'PFL001_24': 'Thử lại',
    'PFL001_25': 'VND',
    'PFL001_26': '%',
} as const;

export const I18N_EN: Record<string, string> = {
    'PFL001_1': 'Portfolio',
    'PFL001_2': 'Portfolio Overview',
    'PFL001_3': 'Total NAV',
    'PFL001_4': 'Unrealized P&L',
    'PFL001_5': 'Realized P&L',
    'PFL001_6': 'Portfolio Count',
    'PFL001_7': 'Pending Orders',
    'PFL001_8': 'Create New Portfolio',
    'PFL001_9': 'View Details',
    'PFL001_10': 'Portfolio List',
    'PFL001_11': 'Portfolio ID',
    'PFL001_12': 'Portfolio Name',
    'PFL001_13': 'Current Value',
    'PFL001_14': 'Unrealized P&L',
    'PFL001_15': 'Total Return (%)',
    'PFL001_16': 'Positions',
    'PFL001_17': 'Pending Orders',
    'PFL001_18': 'Last Updated',
    'PFL001_19': 'No Portfolios',
    'PFL001_20': 'Create First Portfolio',
    'PFL001_21': 'Loading...',
    'PFL001_22': 'No Data',
    'PFL001_23': 'Error Occurred',
    'PFL001_24': 'Retry',
    'PFL001_25': 'VND',
    'PFL001_26': '%',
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

// ============ Mock Data Store (LOCKED_V2 fixture from SPEC §4.3) ============

let portfolios: PortfolioDTO[] = [
    {
        portfolioId: 'port-001',
        tenDanhMuc: 'Danh mục Chỉnh성을',
        currentValue: 1_250_000_000,
        unrealizedPnL: 45_000_000,
        realizedPnL: 12_000_000,
        totalReturnPct: 4.8,
        positionCount: 8,
        pendingOrderCount: 2,
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        portfolioId: 'port-002',
        tenDanhMuc: 'Danh mục Bảo thủ',
        currentValue: 850_000_000,
        unrealizedPnL: -15_000_000,
        realizedPnL: 8_000_000,
        totalReturnPct: -0.8,
        positionCount: 5,
        pendingOrderCount: 0,
        createdAt: '2026-02-10T09:00:00Z',
        updatedAt: '2026-09-18T11:15:00Z',
    },
    {
        portfolioId: 'port-003',
        tenDanhMuc: 'Danh mục Tăng trưởng',
        currentValue: 620_000_000,
        unrealizedPnL: 68_000_000,
        realizedPnL: 25_000_000,
        totalReturnPct: 17.5,
        positionCount: 12,
        pendingOrderCount: 1,
        createdAt: '2026-03-05T09:00:00Z',
        updatedAt: '2026-09-22T16:45:00Z',
    },
];

function generateId(): string {
    return 'port-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// ============ Domain Operations ============

function listPortfolios(): Promise<PortfolioDTO[]> {
    return Promise.resolve([...portfolios].sort((a, b) => b.currentValue - a.currentValue));
}

function getPortfolioKpi(): Promise<PortfolioKpiDTO> {
    return Promise.resolve({
        totalNav: portfolios.reduce((sum, p) => sum + p.currentValue, 0),
        totalUnrealizedPnL: portfolios.reduce((sum, p) => sum + p.unrealizedPnL, 0),
        totalRealizedPnL: portfolios.reduce((sum, p) => sum + p.realizedPnL, 0),
        portfolioCount: portfolios.length,
        pendingOrderCount: portfolios.reduce((sum, p) => sum + p.pendingOrderCount, 0),
        dayChangePct: 1.2,
    });
}

// ============ Screen Registration ============

const PFL001_A_REG = defineScreenRegistration({
    path: 'pfl/001/a',
    layout: {screenTitle: 'PFL 001 — Danh sách danh mục đầu tư'},
});

// ============ ViewModel ============

@Bean(PFL001_A_REG)
export class Pfl001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly kpis = ref<PortfolioKpiDTO | null>(null);
    readonly portfolios = ref<PortfolioDTO[]>([]);
    readonly errorMessage = ref<string>('');

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- computed ----
    readonly hasData = computed(() => this.screenState.value === 'LOADED' && this.portfolios.value.length > 0);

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
            const [kpis, list] = await Promise.all([getPortfolioKpi(), listPortfolios()]);
            this.kpis.value = kpis;
            this.portfolios.value = list;
            this.screenState.value = list.length === 0 ? 'EMPTY' : 'LOADED';
        } catch {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('PFL001_23');
        }
    }

    async retry(): Promise<void> {
        await this.load();
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    formatPct(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'always'}).format(value / 100);
    }

    getPnLClass(value: number): string {
        return value >= 0 ? 'text-success' : 'text-danger';
    }

    showToast(message: string, isError = false, _vars?: Record<string, string | number>): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
