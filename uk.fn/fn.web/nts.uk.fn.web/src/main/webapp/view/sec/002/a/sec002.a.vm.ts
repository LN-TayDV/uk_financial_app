/**
 * SEC 002 — A: Chi tiết chứng khoán (Security Detail)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SEC002_A')`).
 *
 * Business pattern **SDL-C / T3 — Master Detail** (SPEC §4.2):
 * Z-SUB security header + key metrics, Z-WORK tabs (Price Chart, Statistics).
 * Read from SEC-001 via navigation param (securityId).
 *
 * Backend: mock — SPEC §7 cần `GET /api/securities/:id`; chưa có endpoint (GAP-SEC002-01).
 *
 * Business rule (SPEC §5.2):
 *   - BR-SEC-002-01 — Mã CK phải tồn tại
 *   - BR-SEC-002-02 — Giá phải >= 0
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface SecurityDetailDTO {
    securityId: string;
    maCK: string;
    tenCK: string;
    sanGD: string;
    loaiCK: string;
    giaHienTai: number;
    thamChieu: number;
    plafond: number;
    klgd: number;
    gtgd: number;
    vonHoa: number;
    peRatio: number | null;
    pbRatio: number | null;
    eps: number | null;
    beta: number | null;
    week52High: number;
    week52Low: number;
    updatedAt: string;
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'SEC002_1': 'Chi tiết chứng khoán',
    'SEC002_2': 'Thông tin chứng khoán',
    'SEC002_3': 'Mã CK',
    'SEC002_4': 'Tên CK',
    'SEC002_5': 'Sàn GD',
    'SEC002_6': 'Loại CK',
    'SEC002_7': 'Giá hiện tại',
    'SEC002_8': 'Giá tham chiếu',
    'SEC002_9': 'Plafond',
    'SEC002_10': 'KLGD',
    'SEC002_11': 'GTGD',
    'SEC002_12': 'Vốn hóa',
    'SEC002_13': 'P/E',
    'SEC002_14': 'P/B',
    'SEC002_15': 'EPS',
    'SEC002_16': 'Beta',
    'SEC002_17': 'Cao nhất 52 tuần',
    'SEC002_18': 'Thấp nhất 52 tuần',
    'SEC002_19': 'Cập nhật',
    'SEC002_20': 'Biểu đồ giá',
    'SEC002_21': 'Thống kê',
    'SEC002_22': 'Quay lại',
    'SEC002_23': 'Đang tải...',
    'SEC002_24': 'Không tìm thấy',
    'SEC002_25': 'Đã xảy ra lỗi',
    'SEC002_26': 'Thử lại',
    'SEC002_27': 'VND',
    'SEC002_28': 'Tỷ',
    'SEC002_29': 'Tỷ VND',
    'SEC002_30': 'Cổ phiếu',
    'SEC002_31': 'Chứng quyền',
    'SEC002_32': 'ETF',
} as const;

export const I18N_EN: Record<string, string> = {
    'SEC002_1': 'Security Detail',
    'SEC002_2': 'Security Information',
    'SEC002_3': 'Symbol',
    'SEC002_4': 'Security Name',
    'SEC002_5': 'Exchange',
    'SEC002_6': 'Type',
    'SEC002_7': 'Current Price',
    'SEC002_8': 'Reference Price',
    'SEC002_9': 'Ceiling Price',
    'SEC002_10': 'Volume',
    'SEC002_11': 'Value',
    'SEC002_12': 'Market Cap',
    'SEC002_13': 'P/E',
    'SEC002_14': 'P/B',
    'SEC002_15': 'EPS',
    'SEC002_16': 'Beta',
    'SEC002_17': '52-Week High',
    'SEC002_18': '52-Week Low',
    'SEC002_19': 'Updated',
    'SEC002_20': 'Price Chart',
    'SEC002_21': 'Statistics',
    'SEC002_22': 'Back',
    'SEC002_23': 'Loading...',
    'SEC002_24': 'Not Found',
    'SEC002_25': 'Error Occurred',
    'SEC002_26': 'Retry',
    'SEC002_27': 'VND',
    'SEC002_28': 'B',
    'SEC002_29': 'B VND',
    'SEC002_30': 'Stock',
    'SEC002_31': 'Warrant',
    'SEC002_32': 'ETF',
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

// ============ Mock Data Store ============

let securityDetail: SecurityDetailDTO | null = null;

function generateId(): string {
    return 'sec-' + Date.now().toString(36);
}

// ============ Domain Operations ============

function getSecurityDetail(securityId: string): Promise<SecurityDetailDTO | null> {
    if (securityDetail && securityDetail.securityId === securityId) {
        return Promise.resolve(securityDetail);
    }
    return Promise.resolve(null);
}

function setSecurityDetail(detail: SecurityDetailDTO): void {
    securityDetail = detail;
}

// ============ Screen Registration ============

const SEC002_A_REG = defineScreenRegistration({
    path: 'sec/002/a',
    layout: {screenTitle: 'SEC 002 — Chi tiết chứng khoán'},
});

// ============ ViewModel ============

@Bean(SEC002_A_REG)
export class Sec002A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');

    // Detail
    readonly securityId = ref<string>('');
    readonly maCK = ref<string>('');
    readonly tenCK = ref<string>('');
    readonly sanGD = ref<string>('');
    readonly loaiCK = ref<string>('');
    readonly giaHienTai = ref<number>(0);
    readonly thamChieu = ref<number>(0);
    readonly plafond = ref<number>(0);
    readonly klgd = ref<number>(0);
    readonly gtgd = ref<number>(0);
    readonly vonHoa = ref<number>(0);
    readonly peRatio = ref<number | null>(null);
    readonly pbRatio = ref<number | null>(null);
    readonly eps = ref<number | null>(null);
    readonly beta = ref<number | null>(null);
    readonly week52High = ref<number>(0);
    readonly week52Low = ref<number>(0);
    readonly updatedAt = ref<string>('');

    // Tab
    readonly activeTab = ref<'chart' | 'stats'>('chart');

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
    async load(securityId?: string): Promise<void> {
        const id = securityId ?? this.securityId.value;
        if (!id) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('SEC002_24');
            return;
        }

        this.securityId.value = id;
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';

        try {
            const detail = await getSecurityDetail(id);
            if (!detail) {
                this.screenState.value = 'EMPTY';
                return;
            }
            this.populate(detail);
            this.screenState.value = 'LOADED';
        } catch {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = t('SEC002_25');
        }
    }

    private populate(d: SecurityDetailDTO): void {
        this.maCK.value = d.maCK;
        this.tenCK.value = d.tenCK;
        this.sanGD.value = d.sanGD;
        this.loaiCK.value = d.loaiCK;
        this.giaHienTai.value = d.giaHienTai;
        this.thamChieu.value = d.thamChieu;
        this.plafond.value = d.plafond;
        this.klgd.value = d.klgd;
        this.gtgd.value = d.gtgd;
        this.vonHoa.value = d.vonHoa;
        this.peRatio.value = d.peRatio;
        this.pbRatio.value = d.pbRatio;
        this.eps.value = d.eps;
        this.beta.value = d.beta;
        this.week52High.value = d.week52High;
        this.week52Low.value = d.week52Low;
        this.updatedAt.value = d.updatedAt;
    }

    async onTabChange(tab: 'chart' | 'stats'): Promise<void> {
        this.activeTab.value = tab;
    }

    async retry(): Promise<void> {
        await this.load();
    }

    async goBack(): Promise<void> {
        // Navigate back to SEC-001
        // $router not available on ScreenModel; use toast as placeholder
        this.showToast(t('SEC002_22'), false);
    }

    formatCurrency(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    formatPct(value: number): string {
        return new Intl.NumberFormat('vi-VN', {style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'always'}).format(value / 100);
    }

    formatLarge(value: number): string {
        return (value / 1e12).toFixed(1) + ' ' + t('SEC002_28');
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
