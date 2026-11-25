/**
 * SEC 001 — A: Tìm kiếm chứng khoán
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SEC001_A')`).
 *
 * Business pattern **SDL-A / T1 — Master List + Filter Bar** (SPEC §4.1):
 * Z-SUB search + filter bar, Z-WORK master list table + toolbar + pagination.
 * Read-only list with click-to-detail (SEC-002).
 *
 * Backend: mock — SPEC §7 cần `GET /api/securities`, `GET /api/securities/:id`;
 * chưa có endpoint (GAP-SEC001-01). Fixture từ SPEC §4.3 wireframe.
 *
 * Business rule (SPEC §5.2):
 *   - BR-SEC-001-01 — Mã CK unique per exchange
 *   - BR-SEC-001-02 — Giá phải > 0
 *   - BR-SEC-001-03 — Thay đổi % trong khoảng [-100, +100]
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7) ============

export interface SecurityDTO {
    securityId: string;
    maCK: string;
    tenCK: string;
    sanGD: string;          // HoSE, HNX, UPCOM
    loaiCK: string;         // Cổ phiếu, Chứng quyền, ETF,...
    giaHienTai: number;     // VND
    thayDoi: number;        // VND
    thayDoiPct: number;     // %
    klgd: number;           // Khối lượng giao dịch
    vonHoa: number;         // VND — Vốn hóa
    peRatio: number | null; // P/E
    updatedAt: string;
}

export interface SecurityFilterDTO {
    searchQuery: string;
    exchange: 'ALL' | 'HOSE' | 'HNX' | 'UPCOM';
    sector: string;
    securityType: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'SEC001_1': 'Tìm kiếm chứng khoán',
    'SEC001_2': 'Chứng khoán',
    'SEC001_3': 'Tìm kiếm',
    'SEC001_4': 'Sàn',
    'SEC001_5': 'Ngành',
    'SEC001_6': 'Loại',
    'SEC001_7': 'Làm mới',
    'SEC001_8': 'Xem chi tiết',
    'SEC001_9': 'Danh sách chứng khoán',
    'SEC001_10': 'Mã CK',
    'SEC001_11': 'Tên CK',
    'SEC001_12': 'Sàn GD',
    'SEC001_13': 'Loại CK',
    'SEC001_14': 'Giá',
    'SEC001_15': 'Thay đổi',
    'SEC001_16': 'Thay đổi (%)',
    'SEC001_17': 'KLGD',
    'SEC001_18': 'Vốn hóa',
    'SEC001_19': 'P/E',
    'SEC001_20': 'Cập nhật',
    'SEC001_21': 'Không có chứng khoán',
    'SEC001_22': 'Tất cả',
    'SEC001_23': 'Đang tải...',
    'SEC001_24': 'Không có dữ liệu',
    'SEC001_25': 'Đã xảy ra lỗi',
    'SEC001_26': 'Thử lại',
    'SEC001_27': 'VND',
    'SEC001_28': 'Tỷ',
    'SEC001_29': 'Cổ phiếu',
    'SEC001_30': 'Chứng quyền',
    'SEC001_31': 'ETF',
} as const;

export const I18N_EN: Record<string, string> = {
    'SEC001_1': 'Security Search',
    'SEC001_2': 'Securities',
    'SEC001_3': 'Search',
    'SEC001_4': 'Exchange',
    'SEC001_5': 'Sector',
    'SEC001_6': 'Type',
    'SEC001_7': 'Refresh',
    'SEC001_8': 'View Details',
    'SEC001_9': 'Security List',
    'SEC001_10': 'Symbol',
    'SEC001_11': 'Security Name',
    'SEC001_12': 'Exchange',
    'SEC001_13': 'Type',
    'SEC001_14': 'Price',
    'SEC001_15': 'Change',
    'SEC001_16': 'Change (%)',
    'SEC001_17': 'Volume',
    'SEC001_18': 'Market Cap',
    'SEC001_19': 'P/E',
    'SEC001_20': 'Updated',
    'SEC001_21': 'No Securities',
    'SEC001_22': 'All',
    'SEC001_23': 'Loading...',
    'SEC001_24': 'No Data',
    'SEC001_25': 'Error Occurred',
    'SEC001_26': 'Retry',
    'SEC001_27': 'VND',
    'SEC001_28': 'B',
    'SEC001_29': 'Stock',
    'SEC001_30': 'Warrant',
    'SEC001_31': 'ETF',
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

let securities: SecurityDTO[] = [
    {
        securityId: 'sec-001',
        maCK: 'VNM',
        tenCK: 'Cty TNHH TNHH Vinamilk',
        sanGD: 'HOSE',
        loaiCK: 'Cổ phiếu',
        giaHienTai: 78_500,
        thayDoi: 1_200,
        thayDoiPct: 1.55,
        klgd: 5_500_000,
        vonHoa: 155_000_000_000_000,
        peRatio: 18.5,
        updatedAt: '2026-09-24T14:30:00Z',
    },
    {
        securityId: 'sec-002',
        maCK: 'FPT',
        tenCK: 'Cty Cổ phần FPT',
        sanGD: 'HOSE',
        loaiCK: 'Cổ phiếu',
        giaHienTai: 95_000,
        thayDoi: -800,
        thayDoiPct: -0.84,
        klgd: 3_200_000,
        vonHoa: 98_000_000_000_000,
        peRatio: 15.2,
        updatedAt: '2026-09-24T14:30:00Z',
    },
    {
        securityId: 'sec-003',
        maCK: 'HPG',
        tenCK: 'Cty Cổ phần Hòa Phát',
        sanGD: 'HOSE',
        loaiCK: 'Cổ phiếu',
        giaHienTai: 32_500,
        thayDoi: 450,
        thayDoiPct: 1.40,
        klgd: 12_800_000,
        vonHoa: 85_000_000_000_000,
        peRatio: 12.8,
        updatedAt: '2026-09-24T14:30:00Z',
    },
];

function generateId(): string {
    return 'sec-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// ============ Domain Operations ============

function listSecurities(filter?: SecurityFilterDTO): Promise<SecurityDTO[]> {
    let result = [...securities];
    if (filter) {
        if (filter.searchQuery) {
            const q = filter.searchQuery.toLowerCase();
            result = result.filter(s => s.maCK.toLowerCase().includes(q) || s.tenCK.toLowerCase().includes(q));
        }
        if (filter.exchange !== 'ALL') {
            result = result.filter(s => s.sanGD === filter.exchange);
        }
    }
    return Promise.resolve(result.sort((a, b) => b.vonHoa - a.vonHoa));
}

// ============ Screen Registration ============

const SEC001_A_REG = defineScreenRegistration({
    path: 'sec/001/a',
    layout: {screenTitle: 'SEC 001 — Tìm kiếm chứng khoán'},
});

// ============ ViewModel ============

@Bean(SEC001_A_REG)
export class Sec001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly securities = ref<SecurityDTO[]>([]);
    readonly filter = reactive<SecurityFilterDTO>({
        searchQuery: '',
        exchange: 'ALL',
        sector: '',
        securityType: '',
    });
    readonly errorMessage = ref<string>('');

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- computed ----
    readonly hasData = computed(() => this.screenState.value === 'LOADED' && this.securities.value.length > 0);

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
            const list = await listSecurities(this.filter);
            this.securities.value = list;
            this.screenState.value = list.length === 0 ? 'EMPTY' : 'LOADED';
        } catch {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('SEC001_25');
        }
    }

    async onSearch(query: string): Promise<void> {
        this.filter.searchQuery = query;
        await this.load();
    }

    async onExchangeChange(exchange: string): Promise<void> {
        this.filter.exchange = exchange as SecurityFilterDTO['exchange'];
        await this.load();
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

    getChangeClass(value: number): string {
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
