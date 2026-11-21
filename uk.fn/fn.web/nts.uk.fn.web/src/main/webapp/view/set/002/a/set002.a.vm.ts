/**
 * SET 002 — A: Cài đặt Hệ thống
 *
 * Port từ `.claude/screens/prototype/src/views/set/002/a/set002.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('SET002_A')`).
 *
 * Backend: CÓ THẬT (khác prototype dùng mock).
 *   - `GET /api/v1/sys/enterprise` → `sys-enterprise-profile.json`
 *     (`name`, `taxId`, `fiscalYearStartMonth`)
 *   - `GET /api/v1/sys/locale`      → `sys-locale.json`
 *     (`dateFormat`, `currencyCode`, `currencySymbol`)
 *   - `PUT /api/v1/sys/enterprise`  để lưu phần thông tin chung
 *
 * Business rule (prototype `validateRequired` + SPEC §5):
 *   - BR-SET002-01 — `companyName` bắt buộc, không rỗng.
 *   - BR-SET002-02 — `taxId` bắt buộc, 10 hoặc 13 chữ số (BR-SYS101-01).
 *   - BR-SET002-03 — `decimalPlaces` ∈ 0–4.
 *   - BR-SET002-04 — `fiscalYear` là năm 4 chữ số.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {getDialogService} from 'nts.uk.vue.web';
import {computed, reactive, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SUCCESS'
    | 'ERROR';

/** Form hiển thị — gộp `enterprise` + `locale`. */
export interface SystemSettings {
    companyName: string;
    taxId: string;
    fiscalYear: string;
    baseCurrency: string;
    decimalPlaces: number;
    dateFormat: string;
}

export type FormErrors = Partial<
    Record<'companyName' | 'taxId' | 'fiscalYear' | 'decimalPlaces', string>
>;

export type FieldName = keyof FormErrors;

/** `GET /api/v1/sys/enterprise` → `data.enterprise`. */
interface EnterprisePayload {
    name?: string;
    taxId?: string;
    fiscalYearStartMonth?: number;
}

/** `GET /api/v1/sys/locale` → `data`. */
interface LocalePayload {
    dateFormat?: string;
    currencyCode?: string;
    numberFormat?: string;
}

// ============ Constants ============

/** API base — Django mount `api.add_router('/api/v1/sys', sys_router)`. */
export const SYS_API_BASE = '/api/v1/sys';

/** Nhãn thông báo — key i18n, không hardcode chuỗi. */
export const SET002_MSG = {
    loading: 'SET002A_17',
    error: 'SET002A_12',
    success: 'SET002A_26',
    discarded: 'SET002A_4',
    retry: 'SET002A_21',
    required: 'SET002A_20',
    invalid: 'SET002A_16',
    errCompanyName: 'SET002A_20',
    errTaxId: 'SET002A_16',
    errFiscalYear: 'SET002A_16',
    errDecimalPlaces: 'SET002A_16',
} as const;

export const EMPTY_SETTINGS: SystemSettings = {
    companyName: '',
    taxId: '',
    fiscalYear: '',
    baseCurrency: 'VND',
    decimalPlaces: 0,
    dateFormat: 'dd/MM/yyyy',
};

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

export const DECIMAL_PLACES_OPTIONS: SelectOption[] = Array.from({length: 5}, (_, i) => ({
    value: String(i),
    text: String(i),
}));

export const DATE_FORMAT_OPTIONS: SelectOption[] = [
    {value: 'dd/MM/yyyy', text: 'DD/MM/YYYY'},
    {value: 'MM/dd/yyyy', text: 'MM/DD/YYYY'},
    {value: 'yyyy-MM-dd', text: 'YYYY-MM-DD'},
];

const SET002_A_REG = defineScreenRegistration({
    path: 'set/002/a',
    layout: {screenTitle: 'SET 002'},
});

// ============ ViewModel ============

@Bean(SET002_A_REG)
export class Set002A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly form = reactive<SystemSettings>({...EMPTY_SETTINGS});
    readonly errors = reactive<FormErrors>({});
    readonly isDirty = ref(false);
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    // ---- options ----
    readonly decimalPlacesOptions = DECIMAL_PLACES_OPTIONS;
    readonly dateFormatOptions = DATE_FORMAT_OPTIONS;

    /** Ảnh chụp lần lưu gần nhất — cơ sở so sánh "dirty" + hủy thay đổi. */
    private original: SystemSettings = {...EMPTY_SETTINGS};

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');

    readonly hasErrors = computed(() => Object.keys(this.errors).length > 0);

    readonly canSave = computed(
        () =>
            (this.state.value === 'LOADED' || this.state.value === 'DIRTY') &&
            this.isDirty.value &&
            !this.hasErrors.value &&
            !this.isSaving.value,
    );

    /** Băng thông báo lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {
        // Không có timer/listener để dọn.
    }

    // ---- data ----
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.loadError.value = null;
        this.saveError.value = null;

        try {
            const [enterprise, locale] = await Promise.all([
                this.fetchEnterprise(),
                this.fetchLocale(),
            ]);

            Object.assign(this.form, this.composeForm(enterprise, locale));
            this.original = {...this.form};
            this.clearErrors();
            this.isDirty.value = false;
            this.state.value = 'LOADED';
        } catch {
            this.loadError.value = SET002_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- validation (BR-SET002-01..04) ----
    validate(): FormErrors {
        const next: FormErrors = {};

        if (!this.form.companyName.trim()) {
            next.companyName = SET002_MSG.errCompanyName;
        }

        const taxId = this.form.taxId.trim();
        if (!taxId) {
            next.taxId = SET002_MSG.errTaxId;
        } else if (!/^\d{10}$/.test(taxId) && !/^\d{13}$/.test(taxId)) {
            next.taxId = SET002_MSG.errTaxId;
        }

        const fiscalYear = this.form.fiscalYear.trim();
        if (!/^\d{4}$/.test(fiscalYear)) {
            next.fiscalYear = SET002_MSG.errFiscalYear;
        }

        const places = Number(this.form.decimalPlaces);
        if (!Number.isInteger(places) || places < 0 || places > 4) {
            next.decimalPlaces = SET002_MSG.errDecimalPlaces;
        }

        return next;
    }

    revalidate(): void {
        this.clearErrors();
        Object.assign(this.errors, this.validate());
    }

    onFieldChange(): void {
        this.revalidate();
        this.isDirty.value = true;
        this.state.value = 'DIRTY';
    }

    onDecimalPlacesChange(raw: string | number | boolean | null): void {
        this.form.decimalPlaces = Number(raw ?? 0);
        this.onFieldChange();
    }

    onDateFormatChange(raw: string | number | boolean | null): void {
        this.form.dateFormat = String(raw ?? '');
        this.onFieldChange();
    }

    errorFor(field: FieldName): string | undefined {
        return this.errors[field];
    }

    // ---- actions ----
    /** `PUT /api/v1/sys/enterprise` — chỉ lưu phần thông tin chung. */
    async onSave(): Promise<void> {
        this.clearErrors();
        const nextErrors = this.validate();
        Object.assign(this.errors, nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            this.state.value = 'ERROR';
            return;
        }

        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            await this.putEnterprise({
                name: this.form.companyName.trim(),
                taxId: this.form.taxId.trim(),
            });

            // `fiscalYear` / `decimalPlaces` / `dateFormat` chưa có field BE tương ứng
            // (GAP-SET002-01) — giữ giá trị local, không gửi xuống BE.
            this.original = {...this.form};
            this.isDirty.value = false;
            this.state.value = 'SUCCESS';

            await getDialogService().info({message: SET002_MSG.success});

            setTimeout(() => {
                if (this.state.value === 'SUCCESS') {
                    this.state.value = 'LOADED';
                }
            }, 1500);
        } catch {
            this.saveError.value = SET002_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onCancel(): Promise<void> {
        Object.assign(this.form, this.original);
        this.clearErrors();
        this.isDirty.value = false;
        this.state.value = 'LOADED';

        await getDialogService().info({message: SET002_MSG.discarded});
    }

    // ---- helpers ----
    private clearErrors(): void {
        for (const key of Object.keys(this.errors) as FieldName[]) {
            delete this.errors[key];
        }
    }

    /** Gộp `enterprise` + `locale` thành form hiển thị. */
    private composeForm(enterprise: EnterprisePayload, locale: LocalePayload): SystemSettings {
        return {
            ...EMPTY_SETTINGS,
            companyName: enterprise.name ?? '',
            taxId: enterprise.taxId ?? '',
            fiscalYear: this.deriveFiscalYear(enterprise),
            baseCurrency: locale.currencyCode ?? EMPTY_SETTINGS.baseCurrency,
            decimalPlaces: this.deriveDecimalPlaces(locale),
            dateFormat: locale.dateFormat ?? EMPTY_SETTINGS.dateFormat,
        };
    }

    /**
     * BE trả `fiscalYearStartMonth` (tháng), KHÔNG có field năm.
     * GAP-SET002-02 — năm hiện tại là giá trị hiển thị, không phải dữ liệu BE.
     */
    private deriveFiscalYear(_enterprise: EnterprisePayload): string {
        return String(new Date().getFullYear());
    }

    /** `numberFormat` dạng `#.###` → số chữ số thập phân. */
    private deriveDecimalPlaces(locale: LocalePayload): number {
        const format = locale.numberFormat ?? '';
        const dot = format.lastIndexOf('.');
        if (dot < 0) {
            return 0;
        }
        return format.length - dot - 1;
    }

    /** GET — `/api/v1/sys/enterprise` trả `{data:{enterprise, ...}}` hoặc phẳng. */
    private async fetchEnterprise(): Promise<EnterprisePayload> {
        const raw = await this.request('GET', '/enterprise');
        const doc = (raw ?? {}) as Record<string, unknown>;
        const data = (doc.data ?? doc) as Record<string, unknown>;
        const enterprise = (data.enterprise ?? {}) as EnterprisePayload;
        return enterprise;
    }

    /** GET — `/api/v1/sys/locale` trả `{data:{dateFormat, currencyCode, ...}}` hoặc phẳng. */
    private async fetchLocale(): Promise<LocalePayload> {
        const raw = await this.request('GET', '/locale');
        const doc = (raw ?? {}) as Record<string, unknown>;
        const data = (doc.data ?? doc) as Record<string, unknown>;
        return data as LocalePayload;
    }

    /** PUT — body `{enterprise: {...}}` khớp `putFixtureData` (giữ envelope). */
    private async putEnterprise(payload: EnterprisePayload): Promise<void> {
        await this.request('PUT', '/enterprise', {enterprise: payload});
    }

    /**
     * Một cửa duy nhất gọi BE — dev-proxy route `/api/v1` về Django :8082.
     * Không dùng `ajax()` của vue-ui vì helper đó luôn POST (không có GET/PUT).
     */
    private async request(
        method: 'GET' | 'PUT',
        pathSuffix: string,
        body?: unknown,
    ): Promise<unknown> {
        const res = await fetch(`${SYS_API_BASE}${pathSuffix}`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SET002] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}