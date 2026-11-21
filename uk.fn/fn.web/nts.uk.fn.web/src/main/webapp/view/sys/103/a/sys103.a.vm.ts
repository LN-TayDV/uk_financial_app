/**
 * SYS 103 — A: Tài khoản thanh khoản mặc định (Default liquidity account)
 *
 * Pattern học từ `.claude/screens/prototype/src/views/sys/103/a/sys103.vm.ts`
 * (state machine + EMPTY_ACCOUNTS + validation trỏ-tới), port sang contract
 * `uk.vue` MVVM: `@Bean` + `ScreenModel` + `getModel('SYS103_A')`.
 *
 * Capability: C6 — `LiquidityDefault` (con trỏ tới 1 trong N tài khoản).
 * Contract:   `GET/PUT /api/v1/sys/coa-defaults` →
 *             `uk.core/fixtures/api_registry/sys-coa-defaults.json`
 * Master list: CAS-101 (Cấu hình nguồn dữ liệu dòng tiền) — cross-link, KHÔNG phải parent.
 *
 * Business rules (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS103-01 — `defaultCf01AccountId` phải nằm trong `cashAccounts`.
 *   - BR-SYS103-02 — rỗng `cashAccounts` → trạng thái EMPTY, không cho lưu.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'EMPTY_ACCOUNTS'
    | 'ERROR';

/** Tài khoản thanh khoản — từ `cashAccounts[]` của contract. */
export interface CashAccount {
    accountId: string;
    bank: string;
    glCode: string;
    currency: string;
    isDefault?: boolean;
}

export interface CoaDefaultsResponse {
    defaultCf01AccountId?: string;
    cashAccounts?: Array<Partial<CashAccount>>;
    coaTemplate?: string;
}

export type FormErrors = Partial<Record<'defaultAccountId', string>>;

// ============ Constants ============

export const SYS_API_BASE = '/api/v1/sys';

export const SYS103_MSG = {
    loading: 'SYS103A_3',
    error: 'SYS103A_4',
    saved: 'SYS103A_18',
    saveFailed: 'SYS103A_19',
    sectionAccounts: 'SYS103A_8',
    defaultAccount: 'SYS103A_9',
    colBank: 'SYS103A_11',
    colAccount: 'SYS103A_12',
    colGl: 'SYS103A_13',
    colCurrency: 'SYS103A_14',
    emptyAccounts: 'SYS103A_15',
    emptyAccountsHint: 'SYS103A_16',
    errRequired: 'SYS103A_23',
    errUnknown: 'SYS103A_24',
    hint: 'SYS103A_22',
} as const;

const SYS103_A_REG = defineScreenRegistration({
    path: 'sys/103/a',
    layout: {screenTitle: 'SYS 103'},
});

// ============ ViewModel ============

@Bean(SYS103_A_REG)
export class Sys103A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly cashFlowAccounts = ref<CashAccount[]>([]);
    readonly defaultAccountId = ref<string>('');
    readonly coaTemplate = ref<string>('');
    readonly hasChanges = ref(false);
    readonly errors = ref<FormErrors>({});
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    private originalDefaultAccountId = '';

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isSaved = computed(() => this.state.value === 'SAVED');
    readonly isEmptyAccounts = computed(() => this.state.value === 'EMPTY_ACCOUNTS');

    readonly canSave = computed(
        () =>
            (this.state.value === 'LOADED' || this.state.value === 'DIRTY') &&
            !!this.defaultAccountId.value &&
            this.hasChanges.value,
    );

    /** Băng lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    /** Nhãn hiển thị của một tài khoản — dùng cho radio list. */
    accountLabel(account: CashAccount): string {
        return `${account.bank} · ${account.accountId}`;
    }

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    /** GET /api/v1/sys/coa-defaults */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.loadError.value = null;
        this.saveError.value = null;
        this.errors.value = {};

        try {
            const raw = await this.request('GET');
            const doc = (raw ?? {}) as CoaDefaultsResponse;
            const accounts = this.toAccounts(doc.cashAccounts ?? []);

            this.cashFlowAccounts.value = accounts;
            this.defaultAccountId.value = doc.defaultCf01AccountId ?? '';
            this.coaTemplate.value = doc.coaTemplate ?? '';
            this.originalDefaultAccountId = this.defaultAccountId.value;
            this.hasChanges.value = false;
            this.state.value = accounts.length === 0 ? 'EMPTY_ACCOUNTS' : 'LOADED';
        } catch {
            this.loadError.value = SYS103_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- validation (BR-SYS103-01/02) ----
    validateForm(): FormErrors {
        // BR-SYS103-02 — không có tài khoản thì không chọn được gì
        if (this.cashFlowAccounts.value.length === 0) {
            return {};
        }

        // BR-SYS103-01 — phải chọn một tài khoản đang tồn tại
        if (!this.defaultAccountId.value) {
            return {defaultAccountId: SYS103_MSG.errRequired};
        }
        const exists = this.cashFlowAccounts.value.some(
            (a) => a.accountId === this.defaultAccountId.value,
        );
        if (!exists) {
            return {defaultAccountId: SYS103_MSG.errUnknown};
        }
        return {};
    }

    errorFor(field: keyof FormErrors): string | undefined {
        return this.errors.value[field];
    }

    // ---- actions ----
    onAccountChange(accountId: string): void {
        this.defaultAccountId.value = accountId;
        this.errors.value = {};
        this.hasChanges.value = true;
        this.state.value = 'DIRTY';
    }

    /** PUT /api/v1/sys/coa-defaults */
    async onSave(): Promise<boolean> {
        const errors = this.validateForm();
        this.errors.value = errors;
        if (Object.keys(errors).length > 0) {
            this.state.value = 'ERROR';
            return false;
        }

        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            await this.request('PUT', {defaultCf01AccountId: this.defaultAccountId.value});
            this.originalDefaultAccountId = this.defaultAccountId.value;
            this.hasChanges.value = false;
            this.state.value = 'SAVED';
            return true;
        } catch {
            this.saveError.value = SYS103_MSG.saveFailed;
            this.state.value = 'ERROR';
            return false;
        }
    }

    async onCancel(): Promise<void> {
        this.defaultAccountId.value = this.originalDefaultAccountId;
        this.errors.value = {};
        this.hasChanges.value = false;
        this.state.value =
            this.cashFlowAccounts.value.length === 0 ? 'EMPTY_ACCOUNTS' : 'LOADED';
    }

    // ---- helpers ----
    private toAccounts(entries: Array<Partial<CashAccount>>): CashAccount[] {
        return entries.map((e) => ({
            accountId: e.accountId ?? '',
            bank: e.bank ?? '',
            glCode: e.glCode ?? '',
            currency: e.currency ?? '',
            isDefault: e.isDefault === true,
        }));
    }

    /**
     * Một cửa gọi BE — dev-proxy route `/api/v1` về Django :8082.
     * Không dùng `ajax()` của vue-ui vì helper đó luôn POST.
     */
    private async request(method: 'GET' | 'PUT', body?: unknown): Promise<unknown> {
        const res = await fetch(`${SYS_API_BASE}/coa-defaults`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SYS103] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}