/**
 * SYS 106 — A: Chính sách hiển thị (Display policy)
 *
 * Pattern học từ `.claude/screens/prototype/src/views/sys/106/a/sys106.vm.ts`
 * (parse/compose number format + preview + validation), port sang contract `uk.vue` MVVM:
 * `@Bean` + `ScreenModel` + `getModel('SYS106_A')`.
 *
 * Capability: C5 — `DisplayPolicy` (hợp nhất SYS-107 — cùng ghi 1 resource `/sys/locale`).
 * Contract:   `GET/PUT /api/v1/sys/locale` → `uk.core/fixtures/api_registry/sys-locale.json`
 *             (`locale, language, dateFormat, numberFormat, currencySymbol, currencyCode`)
 *
 * Business rules (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS106-01 — `locale` = ISO 639-1 + ISO 3166-1 alpha-2 (`vi-VN`).
 *   - BR-SYS106-04 — dấu thập phân ≠ dấu phân nghìn.
 *   - BR-SYS106-11 — locale mặc định `vi-VN` không được tắt → khoá ở MVP.
 *   - BR-SYS106-12 — mã ngôn ngữ lowercase, mã quốc gia uppercase.
 *   - BR-SYS107-01 — ngôn ngữ khoá ở MVP.
 *   - BR-SYS107-02 — định dạng ngày khoá `dd/MM/yyyy` ở MVP.
 *
 * ⚠ DOMAIN_GAP-12 — contract chỉ lưu **một** chuỗi `numberFormat` (vd `#.###`),
 *   không có `decimalSeparator` / `thousandSeparator` riêng như domain design.
 *   Xử lý: duyệt pattern theo quy tắc vị trí, ghi lại bằng một chuỗi duy nhất.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, reactive, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR';

export interface LocaleForm {
    locale: string;
    language: string;
    dateFormat: string;
    numberFormat: string;
    currencySymbol: string;
    currencyCode: string;
}

export interface LocaleResponse {
    locale?: string;
    language?: string;
    dateFormat?: string;
    numberFormat?: string;
    currencySymbol?: string;
    currencyCode?: string;
}

export type FieldName = 'locale' | 'separators' | 'currencySymbol' | 'currencyCode' | 'numberFormat';

export type FormErrors = Partial<Record<FieldName, string>>;

/** Kết quả đọc một pattern số. */
export interface ParsedNumberFormat {
    thousands: string;
    decimal: string;
    hasDecimalPart: boolean;
}

// ============ Constants ============

export const SYS_API_BASE = '/api/v1/sys';

export const THOUSANDS_OPTIONS: readonly string[] = ['.', ',', ' ', "'"];
export const DECIMAL_OPTIONS: readonly string[] = [',', '.'];

/** DOMAIN_GAP-12 — ký tự phân cách hợp lệ trong pattern. */
const SEPARATORS: readonly string[] = ['.', ',', ' ', "'"];

/** BR-SYS106-11 / BR-SYS107-02 — khoá ở MVP. */
export const LOCKED_LOCALE = 'vi-VN';
export const LOCKED_DATE_FORMAT = 'dd/MM/yyyy';

const SAMPLE_NUMBER = 1234567.89;
const SAMPLE_DATE = new Date(2026, 9, 20);

export const SYS106_MSG = {
    loading: 'SYS106A_3',
    error: 'SYS106A_4',
    saved: 'SYS106A_24',
    saveFailed: 'SYS106A_26',
    sectionIdentity: 'SYS106A_7',
    sectionNumber: 'SYS106A_11',
    sectionCurrency: 'SYS106A_16',
    sectionPreview: 'SYS106A_19',
    locale: 'SYS106A_8',
    language: 'SYS106A_9',
    dateFormat: 'SYS106A_10',
    numberFormat: 'SYS106A_12',
    thousands: 'SYS106A_13',
    decimal: 'SYS106A_14',
    showDecimal: 'SYS106A_15',
    currencySymbol: 'SYS106A_17',
    currencyCode: 'SYS106A_18',
    previewNumber: 'SYS106A_20',
    previewDate: 'SYS106A_21',
    previewCurrency: 'SYS106A_22',
    locked: 'SYS106A_23',
    hint: 'SYS106A_29',
    broadcast: 'SYS106A_25',
    errLocale: 'SYS106A_30',
    errSeparators: 'SYS106A_31',
    errSymbol: 'SYS106A_33',
    errCurrencyCode: 'SYS106A_32',
    errNumberFormat: 'SYS106A_34',
} as const;

const SYS106_A_REG = defineScreenRegistration({
    path: 'sys/106/a',
    layout: {screenTitle: 'SYS 106'},
});

// ============ Pure helpers (export để test) ============

/**
 * Đọc pattern số theo DOMAIN_GAP-12 — thứ tự theo **vị trí trong chuỗi**:
 *   1. Ký tự phân cách xuất hiện đầu tiên là dấu phân nghìn.
 *   2. Ký tự phân cách khác xuất hiện tiếp theo là dấu thập phân.
 *   3. Không có phần thập phân → mặc định `,` (chuẩn Việt Nam).
 *
 * ⚠ Không dùng thứ tự khai báo của `SEPARATORS` — nếu không, `#,###.##`
 *   sẽ bị đọc sai (`.` bị hiểu là phân nghìn).
 */
export function parseNumberFormat(pattern: string): ParsedNumberFormat {
    const found: string[] = [];
    for (const ch of pattern) {
        if (SEPARATORS.includes(ch) && !found.includes(ch)) {
            found.push(ch);
        }
    }

    if (found.length === 0) {
        return {thousands: '.', decimal: ',', hasDecimalPart: false};
    }

    return {
        thousands: found[0],
        decimal: found[1] ?? ',',
        hasDecimalPart: found.length > 1,
    };
}

/** Dựng lại pattern duy nhất mà contract lưu được. */
export function composeNumberFormat(
    thousands: string,
    decimal: string,
    withDecimalPart: boolean,
): string {
    const intPart = `#${thousands}###`;
    return withDecimalPart ? `${intPart}${decimal}##` : intPart;
}

/** Định dạng số theo mẫu đã chọn — dùng cho preview. */
export function formatNumber(
    value: number,
    thousands: string,
    decimal: string,
    withDecimal: boolean,
): string {
    const fixed = value.toFixed(withDecimal ? 2 : 0);
    const [intPart, fracPart] = fixed.split('.');
    const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousands);
    return withDecimal && fracPart ? `${grouped}${decimal}${fracPart}` : grouped;
}

/** Định dạng ngày theo pattern `dd/MM/yyyy`. */
export function formatDate(pattern: string): string {
    const d = SAMPLE_DATE.getDate();
    const m = SAMPLE_DATE.getMonth() + 1;
    const y = SAMPLE_DATE.getFullYear();
    return pattern
        .replace('dd', String(d).padStart(2, '0'))
        .replace('MM', String(m).padStart(2, '0'))
        .replace('yyyy', String(y));
}

// ============ ViewModel ============

@Bean(SYS106_A_REG)
export class Sys106A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly form = reactive<LocaleForm>({
        locale: '',
        language: '',
        dateFormat: '',
        numberFormat: '',
        currencySymbol: '',
        currencyCode: '',
    });
    readonly hasChanges = ref(false);
    readonly fieldErrors = ref<FormErrors>({});
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    /** DOMAIN_GAP-12 — tách từ pattern để UI hiện 3 control riêng. */
    readonly showDecimal = ref(false);
    readonly thousandsSeparator = ref<string>('.');
    readonly decimalSeparator = ref<string>(',');

    private original: LocaleForm = {
        locale: '',
        language: '',
        dateFormat: '',
        numberFormat: '',
        currencySymbol: '',
        currencyCode: '',
    };

    // ---- options ----
    readonly thousandsOptions: Array<Record<string, string>> = THOUSANDS_OPTIONS.map((s) => ({
        value: s,
        text: s === ' ' ? 'SYS106_SEP_SPACE' : s,
    }));
    readonly decimalOptions: Array<Record<string, string>> = DECIMAL_OPTIONS.map((s) => ({
        value: s,
        text: s,
    }));

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isSaved = computed(() => this.state.value === 'SAVED');

    readonly canSave = computed(
        () =>
            (this.state.value === 'LOADED' || this.state.value === 'DIRTY') && this.hasChanges.value,
    );

    /** Băng lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    readonly previewNumber = computed(() =>
        formatNumber(
            SAMPLE_NUMBER,
            this.thousandsSeparator.value,
            this.decimalSeparator.value,
            this.showDecimal.value,
        ),
    );

    readonly previewDate = computed(() => formatDate(this.form.dateFormat || LOCKED_DATE_FORMAT));

    readonly previewCurrency = computed(
        () => `${this.form.currencySymbol} ${this.previewNumber.value}`,
    );

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    /** GET /api/v1/sys/locale */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.loadError.value = null;
        this.saveError.value = null;
        this.fieldErrors.value = {};

        try {
            const raw = await this.request('GET');
            const doc = (raw ?? {}) as LocaleResponse;

            this.assignForm({
                locale: doc.locale ?? '',
                language: doc.language ?? '',
                dateFormat: doc.dateFormat ?? '',
                numberFormat: doc.numberFormat ?? '',
                currencySymbol: doc.currencySymbol ?? '',
                currencyCode: doc.currencyCode ?? '',
            });
            this.original = {...this.form};

            const parsed = parseNumberFormat(this.form.numberFormat);
            this.thousandsSeparator.value = parsed.thousands;
            this.decimalSeparator.value = parsed.decimal;
            this.showDecimal.value = parsed.hasDecimalPart;

            this.hasChanges.value = false;
            this.state.value = 'LOADED';
        } catch {
            this.loadError.value = SYS106_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- validation (BR-SYS106-01/04/12 + 107) ----
    validateForm(): FormErrors {
        const errors: FormErrors = {};

        // BR-SYS106-01 / BR-SYS106-12 — `<ngôn ngữ>-<QUỐC GIA>`
        if (!/^[a-z]{2,3}-[A-Z]{2}$/.test(this.form.locale)) {
            errors.locale = SYS106_MSG.errLocale;
        }

        // BR-SYS106-04 — hai dấu phân cách phải khác nhau
        if (this.thousandsSeparator.value === this.decimalSeparator.value) {
            errors.separators = SYS106_MSG.errSeparators;
        }

        if (!this.form.currencySymbol.trim()) {
            errors.currencySymbol = SYS106_MSG.errSymbol;
        }

        if (!/^[A-Z]{3}$/.test(this.form.currencyCode)) {
            errors.currencyCode = SYS106_MSG.errCurrencyCode;
        }

        if (!this.form.numberFormat.includes('#')) {
            errors.numberFormat = SYS106_MSG.errNumberFormat;
        }

        return errors;
    }

    errorFor(field: FieldName): string | undefined {
        return this.fieldErrors.value[field];
    }

    onFieldChange(): void {
        this.fieldErrors.value = this.validateForm();
        this.hasChanges.value = true;
        this.state.value = 'DIRTY';
    }

    // ---- number format controls (DOMAIN_GAP-12) ----
    onThousandsChange(value: string): void {
        this.thousandsSeparator.value = value;
        this.form.numberFormat = composeNumberFormat(
            value,
            this.decimalSeparator.value,
            this.showDecimal.value,
        );
        this.onFieldChange();
    }

    onDecimalChange(value: string): void {
        this.decimalSeparator.value = value;
        this.form.numberFormat = composeNumberFormat(
            this.thousandsSeparator.value,
            value,
            this.showDecimal.value,
        );
        this.onFieldChange();
    }

    onShowDecimalChange(value: boolean): void {
        this.showDecimal.value = value;
        this.form.numberFormat = composeNumberFormat(
            this.thousandsSeparator.value,
            this.decimalSeparator.value,
            value,
        );
        this.onFieldChange();
    }

    // ---- actions ----
    /** PUT /api/v1/sys/locale */
    async onSave(): Promise<boolean> {
        const errors = this.validateForm();
        this.fieldErrors.value = errors;
        if (Object.keys(errors).length > 0) {
            this.state.value = 'ERROR';
            return false;
        }

        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            const payload: LocaleForm = {
                locale: this.form.locale,
                language: this.form.language,
                dateFormat: this.form.dateFormat,
                numberFormat: this.form.numberFormat,
                currencySymbol: this.form.currencySymbol,
                currencyCode: this.form.currencyCode,
            };

            const raw = await this.request('PUT', payload);
            const doc = (raw ?? {}) as LocaleResponse;

            // BE replace toàn bộ data → chỉ nhận field nào BE thực sự trả về.
            this.assignForm(this.mergeFromResponse(payload, doc));
            this.original = {...this.form};
            this.hasChanges.value = false;
            this.state.value = 'SAVED';
            return true;
        } catch {
            this.saveError.value = SYS106_MSG.saveFailed;
            this.state.value = 'ERROR';
            return false;
        }
    }

    async onCancel(): Promise<void> {
        this.assignForm({...this.original});

        const parsed = parseNumberFormat(this.original.numberFormat);
        this.thousandsSeparator.value = parsed.thousands;
        this.decimalSeparator.value = parsed.decimal;
        this.showDecimal.value = parsed.hasDecimalPart;

        this.fieldErrors.value = {};
        this.hasChanges.value = false;
        this.state.value = 'LOADED';
    }

    // ---- helpers ----
    private assignForm(source: Partial<LocaleForm>): void {
        Object.assign(this.form, source);
    }

    private mergeFromResponse(
        payload: LocaleForm,
        doc: LocaleResponse,
    ): LocaleForm {
        const merged: LocaleForm = {...payload};
        for (const key of Object.keys(payload) as Array<keyof LocaleForm>) {
            const value = doc[key];
            if (typeof value === 'string' && value !== '') {
                merged[key] = value;
            }
        }
        return merged;
    }

    private async request(method: 'GET' | 'PUT', body?: unknown): Promise<unknown> {
        const res = await fetch(`${SYS_API_BASE}/locale`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SYS106] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}