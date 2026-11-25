/**
 * TSX 001 — B: Quy đổi đa tiền tệ (Multi-currency conversion)
 *
 * Child của TSX-001a. Màn máy tính 1 bước: nhập VND → quy đổi USD theo tỷ giá NHNN.
 *
 * ⚠ DOMAIN_GAP-TSX-03: chỉ 1 cặp USD/VND, 1 tỷ giá tại 1 ngày. Không có endpoint ghi.
 * Nút [Đặt tỷ giá vào workspace] luôn disabled.
 *
 * Contract: GET /api/v1/cf/fx-policy (không có body).
 *
 * Damodaran BC-7 (Cost of Capital) · BC-12 (Risk Management) — §12.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export interface FxMidRate {
    value: number;          // tỷ giá trung tâm (VND cho 1 USD)
    pair: string;           // 'USD/VND'
    sourceClass: string;    // 'A' | 'B' | 'C' | 'D'
    source: string;         // mô tả nguồn
    how: string;            // cách lấy
    asOf: string;           // ngày hiệu lực 'YYYY-MM-DD'
    quality: string;        // 'official-ref'
}

export interface FxPolicy {
    fxMidRate: FxMidRate;
    policyBaseline: {
        sourceClass: string;
        source: string;
        tradeBandPct: number;
        unhedgedLimitUsd: number;
        minHedgeRatioPct: number;
    };
    effective: {
        tradeBandPct: number;
        unhedgedLimitUsd: number;
        minHedgeRatioPct: number;
        override: unknown;
    };
    live: {
        openExposureUsd: number;
        sourceClass: string;
        source: string;
        asOf: string;
    };
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR';

export const SUPPORTED_PAIRS: string[] = ['VND/USD'];

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'TSX001B_TITLE': 'Quy đổi đa tiền tệ',
    'TSX001B_SUBTITLE': 'Quy đổi VND sang USD theo tỷ giá trung tâm do NHNN công bố',
    'TSX001B_ACTION_BACK': '← Quay lại Workspace đa kỳ',
    'TSX001B_SECTION_FORM': 'Thông tin quy đổi',
    'TSX001B_SECTION_RESULT': 'Kết quả quy đổi',
    'TSX001B_SECTION_REFERENCE': 'Tỷ giá tham chiếu',
    'TSX001B_LABEL_AMOUNT': 'Số tiền VND',
    'TSX001B_LABEL_PAIR': 'Cặp tiền tệ',
    'TSX001B_LABEL_APPLY_DATE': 'Ngày áp dụng',
    'TSX001B_RESULT_VND': 'Số tiền VND',
    'TSX001B_RESULT_USD': 'Quy đổi được (USD)',
    'TSX001B_RESULT_RATE': 'Tỷ giá áp dụng',
    'TSX001B_RESULT_ASOF': 'Ngày của tỷ giá',
    'TSX001B_LOADING': 'Đang tải tỷ giá…',
    'TSX001B_ERROR': 'Không tải được chính sách tỷ giá',
    'TSX001B_ERROR_AMOUNT_REQUIRED': 'Nhập số tiền cần quy đổi.',
    'TSX001B_ERROR_AMOUNT_POSITIVE': 'Số tiền phải lớn hơn 0.',
    'TSX001B_ERROR_DATE_REQUIRED': 'Chọn ngày áp dụng.',
    'TSX001B_ERROR_DATE_FORMAT': 'Ngày áp dụng phải có dạng YYYY-MM-DD.',
    'TSX001B_WARN_STALE': 'Tỷ giá có thể chưa cập nhật cho ngày đã chọn.',
    'TSX001B_WARN_ONLY_PAIR': 'Hiện backend chỉ công bố 1 cặp USD/VND — các cặp khác chưa được hỗ trợ.',
    'TSX001B_WARN_NO_SERIES': 'Chưa có bảng tỷ giá theo ngày trên backend, nên màn này chỉ dùng 1 tỷ giá tại thời điểm gần nhất.',
    'TSX001B_NO_VALUE': '—',
    'TSX001B_RETRY': 'Thử lại',
    'TSX001B_ACTION_APPLY': 'Đặt tỷ giá vào workspace',
    'TSX001B_ACTION_APPLY_DISABLED': 'Chưa hỗ trợ đặt tỷ giá — backend chưa có endpoint ghi tỷ giá theo ngày.',
    'TSX001B_ACTION_DETAIL': 'Mở chi tiết chỉ tiêu',
    'TSX001B_TABLE_PAIR': 'Cặp tiền tệ',
    'TSX001B_TABLE_RATE': 'Tỷ giá trung tâm',
    'TSX001B_TABLE_ASOF': 'Hiệu lực từ',
    'TSX001B_TABLE_QUALITY': 'Chất lượng nguồn',
    'TSX001B_TABLE_SOURCE': 'Nguồn',
} as const;

export const I18N_EN: Record<string, string> = {
    'TSX001B_TITLE': 'Multi-currency Conversion',
    'TSX001B_SUBTITLE': 'Convert VND to USD at NHNN official mid rate',
    'TSX001B_ACTION_BACK': '← Back to Multi-period Workspace',
    'TSX001B_SECTION_FORM': 'Conversion Information',
    'TSX001B_SECTION_RESULT': 'Conversion Result',
    'TSX001B_SECTION_REFERENCE': 'Reference Rate',
    'TSX001B_LABEL_AMOUNT': 'VND Amount',
    'TSX001B_LABEL_PAIR': 'Currency Pair',
    'TSX001B_LABEL_APPLY_DATE': 'Apply Date',
    'TSX001B_RESULT_VND': 'VND Amount',
    'TSX001B_RESULT_USD': 'Converted (USD)',
    'TSX001B_RESULT_RATE': 'Applied Rate',
    'TSX001B_RESULT_ASOF': 'Rate Date',
    'TSX001B_LOADING': 'Loading rate…',
    'TSX001B_ERROR': 'Cannot load FX policy',
    'TSX001B_ERROR_AMOUNT_REQUIRED': 'Enter the amount to convert.',
    'TSX001B_ERROR_AMOUNT_POSITIVE': 'Amount must be greater than 0.',
    'TSX001B_ERROR_DATE_REQUIRED': 'Select apply date.',
    'TSX001B_ERROR_DATE_FORMAT': 'Apply date must be YYYY-MM-DD.',
    'TSX001B_WARN_STALE': 'Rate may not be updated for the selected date.',
    'TSX001B_WARN_ONLY_PAIR': 'Backend only publishes 1 pair USD/VND — other pairs not supported.',
    'TSX001B_WARN_NO_SERIES': 'No daily rate table on backend; this screen uses 1 rate at the latest date.',
    'TSX001B_NO_VALUE': '—',
    'TSX001B_RETRY': 'Retry',
    'TSX001B_ACTION_APPLY': 'Apply rate to workspace',
    'TSX001B_ACTION_APPLY_DISABLED': 'Cannot apply rate — backend has no endpoint to write rate by date.',
    'TSX001B_ACTION_DETAIL': 'Open Metric Detail',
    'TSX001B_TABLE_PAIR': 'Currency Pair',
    'TSX001B_TABLE_RATE': 'Mid Rate',
    'TSX001B_TABLE_ASOF': 'Effective From',
    'TSX001B_TABLE_QUALITY': 'Source Quality',
    'TSX001B_TABLE_SOURCE': 'Source',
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

const FX_MID_RATE: FxMidRate = {
    value: 25420,
    pair: 'USD/VND',
    sourceClass: 'A',
    source: 'NHNN — tỷ giá trung tâm',
    how: 'Công bố hàng ngày',
    asOf: '2026-07-15',
    quality: 'official-ref',
};

const FX_POLICY: FxPolicy = {
    fxMidRate: FX_MID_RATE,
    policyBaseline: {
        sourceClass: 'A',
        source: 'NHNN',
        tradeBandPct: 1.0,
        unhedgedLimitUsd: 5_000_000,
        minHedgeRatioPct: 30,
    },
    effective: {
        tradeBandPct: 1.0,
        unhedgedLimitUsd: 5_000_000,
        minHedgeRatioPct: 30,
        override: null,
    },
    live: {
        openExposureUsd: 1_200_000,
        sourceClass: 'A',
        source: 'NHNN',
        asOf: '2026-07-15',
    },
};

// ============ Domain Operations ============

function getFxPolicy(): Promise<FxPolicy> {
    return Promise.resolve(FX_POLICY);
}

function isValidDate(value: string): boolean {
    return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

// ============ Screen Registration ============

const TSX001_B_REG = defineScreenRegistration({
    path: 'tsx/001/b',
    layout: {screenTitle: 'TSX 001 — Quy đổi đa tiền tệ'},
});

// ============ ViewModel ============

@Bean(TSX001_B_REG)
export class Tsx001B extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string>('');
    readonly fxMidRate = ref<FxMidRate | null>(null);
    readonly amountVnd = ref<number | null>(null);
    readonly pair = ref<string>('VND/USD');
    readonly applyDate = ref<string>('');

    // ---- computed ----
    readonly convertedUsd = computed(() => {
        const amt = this.amountVnd.value;
        const rate = this.fxMidRate.value?.value;
        if (amt === null || amt <= 0 || rate == null || rate <= 0) return null;
        return amt / rate;
    });

    readonly isStale = computed(() => {
        if (!this.fxMidRate.value) return false;
        return this.applyDate.value > this.fxMidRate.value.asOf;
    });

    readonly isPairSupported = computed(() => SUPPORTED_PAIRS.includes(this.pair.value));

    readonly errors = computed(() => {
        const e: Record<string, string> = {};
        if (this.amountVnd.value === null) {
            e.amount = t('TSX001B_ERROR_AMOUNT_REQUIRED');
        } else if (this.amountVnd.value <= 0) {
            e.amount = t('TSX001B_ERROR_AMOUNT_POSITIVE');
        }
        if (!this.applyDate.value) {
            e.date = t('TSX001B_ERROR_DATE_REQUIRED');
        } else if (!isValidDate(this.applyDate.value)) {
            e.date = t('TSX001B_ERROR_DATE_FORMAT');
        }
        return e;
    });

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadFxPolicy();
    }

    destroy(): void {}

    // ---- data ----
    async loadFxPolicy(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            const policy = await getFxPolicy();
            this.fxMidRate.value = policy.fxMidRate;
            this.applyDate.value = policy.fxMidRate.asOf;
            this.screenState.value = 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('TSX001B_ERROR');
        }
    }

    async retry(): Promise<void> {
        await this.loadFxPolicy();
    }

    setAmount(value: string): void {
        this.amountVnd.value = value === '' ? null : Number(value);
    }

    setPair(value: string): void {
        this.pair.value = value;
    }

    setApplyDate(value: string): void {
        this.applyDate.value = value;
    }

    goBack(): void {
        // Navigation handled by parent via event emission
        void this.showToast(t('TSX001B_ACTION_BACK'), false);
    }

    formatVnd(value: number | null): string {
        if (value === null) return t('TSX001B_NO_VALUE');
        return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', maximumFractionDigits: 0}).format(value);
    }

    formatUsd(value: number | null): string {
        if (value === null) return t('TSX001B_NO_VALUE');
        return new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', maximumFractionDigits: 2}).format(value);
    }

    formatRate(value: number | null): string {
        if (value === null) return t('TSX001B_NO_VALUE');
        return new Intl.NumberFormat('vi-VN', {minimumFractionDigits: 0, maximumFractionDigits: 3}).format(value);
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
