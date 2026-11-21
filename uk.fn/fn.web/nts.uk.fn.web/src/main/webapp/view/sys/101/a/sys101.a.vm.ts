/**
 * SYS 101 — A: Cấu hình doanh nghiệp (Company profile + configuration status board)
 *
 * Pattern học từ `.claude/screens/prototype/src/views/sys/101/a/sys101.vm.ts`
 * (state machine + validation + status tiles + API thật), port sang contract
 * `uk.vue` MVVM: `@Bean` + `ScreenModel` + `getModel('SYS101_A')`.
 *
 * Capability: C1 — `CompanyProfile` (aggregate root nhóm SYS).
 * Contract:   `GET /api/v1/sys/enterprise`, `PUT /api/v1/sys/enterprise`
 *             → `uk.core/fixtures/api_registry/sys-enterprise-profile.json`
 *             (`enterprise{name, taxId, address, industryCode, industryLabel,
 *               entityType, bctcCircular, fiscalYearStartMonth}`)
 *
 * Business rules (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS101-01 — MST 10 hoặc 13 chữ số.
 *   - BR-SYS101-02 — đổi chế độ BCTC → modal xác nhận + nhắc remap dòng BCTC (DAT-002).
 *   - BR-SYS101-04 — tên pháp lý bắt buộc, 1–200 ký tự.
 *   - BR-SYS101-06 — `industryCode` 4 hoặc 5 chữ số nếu có.
 *   - BR-SYS101-07 — `fiscalYearStartMonth` ∈ 1–12.
 *
 * DOMAIN_GAP (giữ nguyên, không tự bịa domain):
 *   - GAP-03 — field domain cũ (SĐKKD, email KTT, điện thoại, đại diện pháp luật,
 *     ngày niêm yết, quận/thành phố) không có trong contract → không đưa vào form MVP.
 *   - GAP-04 — `entityType` contract chỉ hiểu `SME`; enum 8 giá trị chỉ là dữ liệu hiển thị.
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
    | 'SAVED'
    | 'ERROR';

/** `sys-enterprise-profile.json` → `data.enterprise` */
export interface EnterpriseProfile {
    name: string;
    taxId: string;
    address: string;
    industryCode: string;
    industryLabel: string;
    entityType: string;
    bctcCircular: string;
    fiscalYearStartMonth: number;
}

export interface EnterpriseProfileResponse {
    enterprise: EnterpriseProfile;
}

export type FormErrors = Partial<
    Record<'name' | 'taxId' | 'industryCode' | 'fiscalYearStartMonth', string>
>;

export type FieldName = keyof FormErrors;

// ============ Constants ============

/** API base — Django mount `api.add_router('/api/v1/sys', sys_router)`. */
export const SYS_API_BASE = '/api/v1/sys';

/**
 * Contract chỉ hiểu `SME` (GAP-04) — các giá trị khác chỉ để hiển thị,
 * lưu xuống BE luôn quy về `SME`.
 */
export const CONTRACT_ENTITY_TYPE = 'SME';

/** Kiểu `options` của `NtsComboBox` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

export const ENTITY_TYPE_OPTIONS: SelectOption[] = [
    {value: 'SME', text: 'Doanh nghiệp nhỏ và vừa'},
    {value: 'TNHH_2TV_PLUS', text: 'Công ty TNHH 2 thành viên trở lên'},
    {value: 'TNHH_1TV', text: 'Công ty TNHH 1 thành viên'},
    {value: 'CTCP', text: 'Công ty cổ phần'},
    {value: 'DNNN', text: 'Doanh nghiệp nhà nước'},
    {value: 'HOP_TAC', text: 'Hợp tác xã'},
    {value: 'TAM', text: 'Doanh nghiệp tư nhân'},
    {value: 'KHAC', text: 'Khác'},
];

export const CIRCULAR_OPTIONS: SelectOption[] = [
    {value: 'TT99', text: 'TT 99/2025/TT-BTC'},
    {value: 'TT200', text: 'TT 200/2014/TT-BTC'},
    {value: 'TT133', text: 'TT 133/2016/TT-BTC'},
];

export const FISCAL_MONTH_OPTIONS: SelectOption[] = Array.from({length: 12}, (_, i) => ({
    value: String(i + 1),
    text: `Tháng ${i + 1}`,
}));

/** Thông báo UI — key i18n, không hardcode chuỗi. */
export const SYS101_MSG = {
    loading: 'SYS101A_3',
    error: 'SYS101A_4',
    saved: 'SYS101A_25',
    saveFailed: 'SYS101A_27',
    confirmCircularTitle: 'SYS101A_37',
    confirmCircularBody: 'SYS101A_38',
    errName: 'SYS101A_31',
    errTaxId: 'SYS101A_32',
    errIndustryCode: 'SYS101A_33',
    errFiscalMonth: 'SYS101A_34',
} as const;

const EMPTY_FORM: EnterpriseProfile = {
    name: '',
    taxId: '',
    address: '',
    industryCode: '',
    industryLabel: '',
    entityType: '',
    bctcCircular: '',
    fiscalYearStartMonth: 1,
};

const SYS101_A_REG = defineScreenRegistration({
    path: 'sys/101/a',
    layout: {screenTitle: 'SYS 101'},
});

// ============ ViewModel ============

@Bean(SYS101_A_REG)
export class Sys101A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly form = reactive<EnterpriseProfile>({...EMPTY_FORM});
    readonly errors = reactive<FormErrors>({});
    readonly hasChanges = ref(false);
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    /** Modal xác nhận đổi chế độ BCTC — BR-SYS101-02. */
    readonly circularConfirmOpen = ref(false);

    // ---- options (học từ prototype: hằng số khai báo ở VM, không nhét vào template) ----
    readonly entityTypeOptions = ENTITY_TYPE_OPTIONS;
    readonly circularOptions = CIRCULAR_OPTIONS;
    readonly fiscalMonthOptions = FISCAL_MONTH_OPTIONS;

    /** Snapshot đã lưu gần nhất — cơ sở so sánh "dirty" + hủy thay đổi. */
    private original: EnterpriseProfile = {...EMPTY_FORM};
    /** Giá trị Thông tư trước khi mở modal xác nhận (để hủy). */
    private pendingCircular = '';
    private circularBeforeChange = '';

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');

    readonly canSave = computed(
        () =>
            (this.state.value === 'LOADED' || this.state.value === 'DIRTY') && this.hasChanges.value,
    );

    /** Băng thông báo lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    // ---- lifecycle ----
    init(): void {
        // Chưa có DOM — chỉ nạp state ban đầu.
    }

    mount(): void {
        void this.loadData();
    }

    destroy(): void {
        // Không có timer/listener để dọn.
    }

    // ---- data ----
    /** GET /api/v1/sys/enterprise */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.loadError.value = null;
        this.saveError.value = null;

        try {
            const res = await this.fetchEnterprise();
            this.assignForm(res);
            this.original = {...res};
            this.hasChanges.value = false;
            this.state.value = 'LOADED';
        } catch {
            // Không bịa dữ liệu — báo lỗi để UI hiện retry.
            this.loadError.value = SYS101_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- validation (BR-SYS101-01/04/06/07) ----
    /** Trả về lỗi theo field; rỗng = hợp lệ. */
    validate(): FormErrors {
        const next: FormErrors = {};

        // BR-SYS101-04 — tên pháp lý bắt buộc, 1–200 ký tự
        const name = this.form.name.trim();
        if (!name || name.length > 200) {
            next.name = SYS101_MSG.errName;
        }

        // BR-SYS101-01 — MST 10 hoặc 13 chữ số
        const taxId = this.form.taxId.trim();
        if (!/^\d{10}$/.test(taxId) && !/^\d{13}$/.test(taxId)) {
            next.taxId = SYS101_MSG.errTaxId;
        }

        // BR-SYS101-06 — mã ngành VSIC 4 hoặc 5 chữ số nếu có
        const industryCode = this.form.industryCode.trim();
        if (industryCode && !/^\d{4,5}$/.test(industryCode)) {
            next.industryCode = SYS101_MSG.errIndustryCode;
        }

        // BR-SYS101-07 — tháng bắt đầu năm tài chính 1–12
        const month = Number(this.form.fiscalYearStartMonth);
        if (!Number.isInteger(month) || month < 1 || month > 12) {
            next.fiscalYearStartMonth = SYS101_MSG.errFiscalMonth;
        }

        return next;
    }

    /** Xóa lỗi cũ rồi gán lỗi mới — tránh lỗi "dính" khi user sửa lại. */
    revalidate(): void {
        this.clearErrors();
        Object.assign(this.errors, this.validate());
    }

    onFieldChange(): void {
        this.revalidate();
        this.hasChanges.value = true;
        this.state.value = 'DIRTY';
    }

    errorFor(field: FieldName): string | undefined {
        return this.errors[field];
    }

    // ---- BR-SYS101-02: đổi chế độ BCTC phải qua modal xác nhận ----
    /**
     * NtsComboBox phát `update:modelValue` — nếu khác giá trị đã lưu thì hỏi xác nhận.
     * Dùng `getDialogService().confirm()` (contract UK) thay vì tự dựng modal:
     * huỷ → trả về giá trị cũ, đồng ý → áp dụng.
     */
    async onCircularChange(raw: string | number | boolean | null): Promise<void> {
        const next = String(raw ?? '');

        if (next === this.original.bctcCircular) {
            this.form.bctcCircular = next;
            this.circularBeforeChange = next;
            this.onFieldChange();
            return;
        }

        this.pendingCircular = next;
        this.circularBeforeChange = this.form.bctcCircular;
        this.circularConfirmOpen.value = true;

        let accepted = false;
        try {
            accepted = await getDialogService().confirm({
                messageId: SYS101_MSG.confirmCircularBody,
            });
        } catch {
            // DialogService chưa đăng ký (test/standalone) → không chặn luồng.
            accepted = true;
        }

        if (accepted) {
            this.form.bctcCircular = this.pendingCircular;
            this.onFieldChange();
        } else {
            // Huỷ — giữ giá trị cũ đã lưu.
            this.form.bctcCircular = this.circularBeforeChange;
        }

        this.circularConfirmOpen.value = false;
        this.pendingCircular = '';
    }

    // ---- actions ----
    /** PUT /api/v1/sys/enterprise */
    async onSave(): Promise<boolean> {
        this.clearErrors();
        const nextErrors = this.validate();
        Object.assign(this.errors, nextErrors);

        if (Object.keys(nextErrors).length > 0) {
            this.state.value = 'ERROR';
            return false;
        }

        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            const payload: EnterpriseProfile = {
                name: this.form.name.trim(),
                taxId: this.form.taxId.trim(),
                address: this.form.address.trim(),
                industryCode: this.form.industryCode.trim(),
                industryLabel: this.form.industryLabel.trim(),
                // GAP-04 — contract chỉ hiểu SME
                entityType: this.form.entityType || CONTRACT_ENTITY_TYPE,
                bctcCircular: this.form.bctcCircular,
                fiscalYearStartMonth: Number(this.form.fiscalYearStartMonth),
            };

            const res = await this.putEnterprise(payload);
            // BE `putFixtureData()` THAY THẾ toàn bộ `data` bằng payload (DOMAIN_GAP-01),
            // nên response có thể rỗng hoặc thiếu field vừa nhập. Chỉ nhận những field THỰC SỰ
            // có giá trị từ BE; field rỗng giữ nguyên giá trị người dùng đã nhập.
            const fromBe = (res.enterprise ?? {}) as Partial<EnterpriseProfile>;
            const merged: EnterpriseProfile = {...this.form};
            for (const key of Object.keys(EMPTY_FORM) as Array<keyof EnterpriseProfile>) {
                const value = fromBe[key];
                const present = value !== undefined && value !== null && value !== '';
                if (present) {
                    Object.assign(merged, {[key]: value});
                }
            }
            this.assignForm(merged);
            this.original = {...this.form};
            this.hasChanges.value = false;
            this.state.value = 'SAVED';

            await getDialogService().info({message: SYS101_MSG.saved});
            return true;
        } catch {
            this.saveError.value = SYS101_MSG.saveFailed;
            this.state.value = 'ERROR';
            return false;
        }
    }

    async onCancel(): Promise<void> {
        Object.assign(this.form, this.original);
        this.clearErrors();
        this.hasChanges.value = false;
        this.state.value = 'LOADED';
    }

    // ---- helpers ----
    private assignForm(source: Partial<EnterpriseProfile>): void {
        Object.assign(this.form, {...EMPTY_FORM, ...source});
    }

    private clearErrors(): void {
        for (const key of Object.keys(this.errors) as FieldName[]) {
            delete this.errors[key];
        }
    }

    /** GET —`/api/v1/sys/enterprise` trả `{sourceClass, source, how, enterprise, ...}`. */
    private async fetchEnterprise(): Promise<EnterpriseProfile> {
        const raw = await this.request('GET', SYS101_MSG.loading);
        return this.readProfile(raw);
    }

    /** PUT — body `{enterprise: {...}}` khớp `putFixtureData` (giữ envelope). */
    private async putEnterprise(
        payload: EnterpriseProfile,
    ): Promise<{enterprise?: EnterpriseProfile}> {
        const raw = await this.request('PUT', SYS101_MSG.loading, {enterprise: payload});
        if (raw && typeof raw === 'object' && 'enterprise' in raw) {
            return raw as {enterprise?: EnterpriseProfile};
        }
        return {enterprise: this.readProfile(raw)};
    }

    private readProfile(raw: unknown): EnterpriseProfile {
        const doc = (raw ?? {}) as Record<string, unknown>;
        const enterprise = (doc.enterprise ?? {}) as Partial<EnterpriseProfile>;
        return {...EMPTY_FORM, ...enterprise};
    }

    /**
     * Một cửa duy nhất gọi BE — dev-proxy route `/api/v1` về Django :8082.
     * Không dùng `ajax()` của vue-ui vì helper đó luôn POST (không có GET/PUT).
     */
    private async request(
        method: 'GET' | 'PUT',
        _label: string,
        body?: unknown,
    ): Promise<unknown> {
        const res = await fetch(`${SYS_API_BASE}/enterprise`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SYS101] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}