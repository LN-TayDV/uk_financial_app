/**
 * ACC 002 — B: Nạp tiền (Deposit Modal)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ACC002_B')`).
 *
 * Business pattern **SDL-G / T6 Setting Dialog** + **FB-04 Transaction Entry**
 * (SPEC §4.1): Z-DLG-BODY = tài khoản nhận + số tiền + phương thức + nội dung CK +
 * panel thông tin ngân hàng + lưu ý; Z-DLG-CMD = [Hủy] [PRI Xác nhận nạp].
 *
 * Đây là **modal đầu tiên** được port. `uk.vue` không có modal host dùng chung
 * (mỗi screen là 1 route/`index.vue`), nên dialog được render inline trong page
 * kèm thanh trigger (mở lại modal) — vẫn deep-link được và test được bằng VM.
 * Deviation ghi ở §9 header.
 *
 * Backend: mock — SPEC §7.4 cần `POST /api/accounts/{id}/deposit` (ALGO-005).
 * `cashflow_api` (`uk.fn/fn.ctx`) chưa có endpoint tài khoản (GAP-ACC002A-01) →
 * mock + TODO(BE). Fixture `AccountSummary` lấy từ `acc/002/a` (cùng tài khoản
 * `acc-001`, cùng hạn mức) để hai màn không lệch số.
 *
 * Business rule:
 *   - BR-ACC002B-001 — mở modal → LOADING → IDLE; pre-fill account + reference
 *     tự sinh `NAP_{YYYYMMDD}_{rand4}` (AC-1).
 *   - BR-ACC002B-002 — INV-DEP-001: amount phải > 0 (ACC002B_13).
 *   - BR-ACC002B-003 — INV-DEP-002: amount ≤ `dailyLimit − todayDeposit`
 *     (ACC002B_14); hết hạn mức → chặn.
 *   - BR-ACC002B-004 — INV-DEP-003: phải chọn phương thức (ACC002B_15).
 *   - BR-ACC002B-005 — `[PRI Xác nhận]` chỉ enable khi form hợp lệ (SDL R36) và
 *     không PROCESSING.
 *   - BR-ACC002B-006 — confirm hợp lệ → PROCESSING → SUCCESS với
 *     `DepositResponseVO` (fee 0 theo INV-DEP-005, balance = available + amount).
 *   - BR-ACC002B-007 — API lỗi → ERROR + toast + [Thử lại] (không đóng modal, AC-4).
 *   - BR-ACC002B-008 — SUCCESS không auto-dismiss; [Đóng] mới đóng (SPEC §8 note).
 *   - BR-ACC002B-009 — đóng modal → CLOSED, xoá errors/response (AC-3).
 *   - BR-ACC002B-010 — copy reference / bank / STK → ghi nhận bản copy gần nhất
 *     (clipboard không có trong môi trường test → fallback `false`).
 *   - BR-ACC002B-011 — PROCESSING khoá form (amount/method disabled).
 *   - BR-ACC002B-012 — `remainingDailyLimit` = hạn mức − đã nạp hôm nay.
 *   - BR-ACC002B-013 — đổi amount/method → validate lại ngay (inline error).
 *   - BR-ACC002B-014 — confirm khi đang PROCESSING/SUCCESS bị chặn (no double submit).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7.1–§7.3) ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'IDLE'
    | 'PROCESSING'
    | 'SUCCESS'
    | 'ERROR'
    | 'CLOSED';

export type PaymentMethod = 'BANK_TRANSFER' | 'CARD';

export type DepositStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export type ValidationCode = 'INV-DEP-001' | 'INV-DEP-002' | 'INV-DEP-003';

export type SelectOption = Record<string, string | number | boolean | null>;

/** Pre-fill từ ACC-002a (SPEC §7.3). */
export interface AccountSummary {
    accountId: string;
    accountNumber: string;
    bankName: string;
    bankAccountName: string;
    availableBalance: number;
    pendingBalance: number;
    totalBalance: number;
    dailyDepositLimit: number;
    todayDepositAmount: number;
}

export interface DepositRequestVO {
    accountId: string;
    amount: number;
    paymentMethod: PaymentMethod | null;
    reference: string;
}

export interface DepositResponseVO {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;
    netAmount: number;
    reference: string;
    status: DepositStatus;
    availableBalance: number;
    transactionDate: string;
}

export interface ValidationError {
    field: 'amount' | 'paymentMethod';
    code: ValidationCode;
    message: string;
}

// ============ Constants ============

export const ACC002B_MSG = {
    title: 'ACC002B_1',
    account: 'ACC002B_2',
    accountNumber: 'ACC002B_3',
    amount: 'ACC002B_4',
    paymentMethod: 'ACC002B_5',
    reference: 'ACC002B_6',
    bankInfo: 'ACC002B_7',
    bankName: 'ACC002B_8',
    bankAccountNumber: 'ACC002B_9',
    transferContent: 'ACC002B_10',
    confirm: 'ACC002B_11',
    cancel: 'ACC002B_12',
    amountPositive: 'ACC002B_13',
    amountExceedsLimit: 'ACC002B_14',
    methodRequired: 'ACC002B_15',
    successTitle: 'ACC002B_16',
    error: 'ACC002B_17',
    processing: 'ACC002B_18',
    close: 'ACC002B_19',
    availableBalance: 'ACC002B_20',
    minDeposit: 'ACC002B_21',
    maxDeposit: 'ACC002B_22',
    validating: 'ACC002B_23',
    destinationAccount: 'ACC002B_24',
    note: 'ACC002B_25',
    noteText: 'ACC002B_26',
    copy: 'ACC002B_27',
    balanceAfter: 'ACC002B_28',
    transactionId: 'ACC002B_29',
    dateTime: 'ACC002B_30',
    methodBankTransfer: 'ACC002B_31',
    methodCard: 'ACC002B_32',
    retry: 'ACC002B_33',
    copied: 'ACC002B_34',
    copyFailed: 'ACC002B_35',
    fee: 'ACC002B_36',
    reopen: 'ACC002B_37',
    closed: 'ACC002B_38',
} as const;

/** Số tiền nạp tối thiểu (SPEC §4.3 hint). */
export const MIN_DEPOSIT = 10_000;

export const MAX_DAILY_DEPOSIT = 500_000_000;

export const PAYMENT_METHODS: readonly {value: PaymentMethod; label: string}[] = [
    {value: 'BANK_TRANSFER', label: ACC002B_MSG.methodBankTransfer},
    {value: 'CARD', label: ACC002B_MSG.methodCard},
];

// ============ Fixture (khớp acc/002/a — cùng tài khoản acc-001) ============

const ACCOUNT_FIXTURE: AccountSummary = {
    accountId: 'acc-001',
    accountNumber: '1121 - Tiền gửi VND',
    bankName: 'VietinBank',
    bankAccountName: 'Cty TNHH ABC',
    availableBalance: 188_000_000,
    pendingBalance: 12_000_000,
    totalBalance: 200_000_000,
    dailyDepositLimit: MAX_DAILY_DEPOSIT,
    todayDepositAmount: 50_000_000,
};

const ACC002B_REG = defineScreenRegistration({
    path: 'acc/002/b',
    layout: {screenTitle: 'ACC 002B'},
});

// ============ ViewModel ============

@Bean(ACC002B_REG)
export class Acc002B extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly isOpen = ref(false);
    readonly errorMessage = ref<string | null>(null);

    readonly account = ref<AccountSummary>({...ACCOUNT_FIXTURE});
    readonly amount = ref(0);
    readonly paymentMethod = ref<PaymentMethod | null>('BANK_TRANSFER');
    readonly reference = ref('');
    readonly response = ref<DepositResponseVO | null>(null);

    /** Hook test — bật để mock BE trả lỗi. */
    readonly failMode = ref(false);

    /** Hook test — nguồn random cho reference (mặc định `Math.random`). */
    readonly randomSource = ref<() => number>(() => Math.random());

    /** Hook test — mốc thời gian cố định cho reference/response. */
    readonly nowSource = ref<() => Date>(() => new Date());

    /** Bản copy gần nhất — phục vụ test BR-ACC002B-010. */
    lastCopied: string | null = null;

    /** Số lần gọi BE trong phiên. */
    readonly fetchCount = ref(0);

    /** Số lần confirm được submit. */
    readonly submitCount = ref(0);

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isIdle = computed(() => this.state.value === 'IDLE');
    readonly isProcessing = computed(() => this.state.value === 'PROCESSING');
    readonly isSuccess = computed(() => this.state.value === 'SUCCESS');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isClosed = computed(() => this.state.value === 'CLOSED');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');
    readonly isFormVisible = computed(
        () => this.isOpen.value && !this.isSuccess.value && !this.isLoading.value,
    );
    readonly isLocked = computed(() => this.isProcessing.value);

    readonly paymentMethodOptions = computed<SelectOption[]>(() =>
        PAYMENT_METHODS.map((m) => ({text: m.label, value: m.value})),
    );

    // ---- computed: validation (ALGO-004) ----
    /** BR-ACC002B-012 — hạn mức còn lại của ngày. */
    readonly remainingDailyLimit = computed(() =>
        Math.max(this.account.value.dailyDepositLimit - this.account.value.todayDepositAmount, 0),
    );

    readonly minDeposit = computed(() => MIN_DEPOSIT);

    /** BR-ACC002B-013 — validate lại mỗi khi amount/method đổi. */
    readonly errors = computed<ValidationError[]>(() =>
        this.validate(this.amount.value, this.paymentMethod.value),
    );

    readonly amountError = computed<string | null>(() => this.fieldError('amount'));
    readonly paymentMethodError = computed<string | null>(() => this.fieldError('paymentMethod'));

    /** BR-ACC002B-005 — SDL R36 enable rule. */
    readonly isFormValid = computed(() => this.errors.value.length === 0);

    readonly canConfirm = computed(
        () => this.isFormValid.value && !this.isProcessing.value && !this.isSuccess.value,
    );

    /** Số dư sau nạp (preview) — `available + amount`. */
    readonly balanceAfterPreview = computed(() => this.account.value.availableBalance + this.amount.value);

    /** BR-ACC002B-008 — tiêu đề nút chính. */
    readonly confirmLabel = computed(() =>
        this.isProcessing.value ? ACC002B_MSG.processing : ACC002B_MSG.confirm,
    );

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.openModal();
    }

    destroy(): void {}

    // ---- open / close ----
    /** SPEC §6 `openModal` — BR-ACC002B-001. */
    async openModal(): Promise<void> {
        this.isOpen.value = true;
        this.errorMessage.value = null;

        await this.loadAccount();
        if (this.state.value !== 'LOADED') {
            return;
        }

        this.amount.value = 0;
        this.paymentMethod.value = 'BANK_TRANSFER';
        this.reference.value = this.generateReference();
        this.response.value = null;
        this.state.value = 'IDLE';
    }

    /** Pre-fill account summary — LOADING → LOADED/ERROR (không mở dialog). */
    async loadAccount(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            await this.fetchAccount();
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC002B_MSG.error;
        }
    }

    /** SPEC §6 `cancel` / `closeModal` — BR-ACC002B-009. */
    closeModal(): void {
        this.isOpen.value = false;
        this.state.value = 'CLOSED';
        this.response.value = null;
    }

    /** Mở lại sau khi đóng (thanh trigger). */
    async reopen(): Promise<void> {
        await this.openModal();
    }

    // ---- form ----
    /** BR-ACC002B-013 — amount đổi → validate ngay. */
    setAmount(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        const parsed = typeof raw === 'number' ? raw : Number(raw);
        this.amount.value = Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
    }

    /** BR-ACC002B-013 — method đổi → validate ngay. */
    setPaymentMethod(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        this.paymentMethod.value = this.pickMethod(raw);
    }

    /** Sinh lại reference (SEC). */
    regenerateReference(): void {
        this.reference.value = this.generateReference();
    }

    // ---- submit ----
    /** SPEC §6 `confirmDeposit` — BR-ACC002B-005/006/014. */
    async confirmDeposit(): Promise<void> {
        if (!this.canConfirm.value) {
            return;
        }

        this.state.value = 'PROCESSING';
        this.errorMessage.value = null;

        try {
            const res = await this.executeDeposit();
            this.response.value = res;
            this.state.value = 'SUCCESS';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC002B_MSG.error;
        }
    }

    /** SPEC §6 `errorRetryBtn` — BR-ACC002B-007. */
    async retry(): Promise<void> {
        if (this.isProcessing.value) {
            return;
        }
        await this.confirmDeposit();
    }

    /** SPEC §6 `copyReference` / `copyBankInfo` — BR-ACC002B-010. */
    async copy(text: string): Promise<boolean> {
        const value = text.trim();
        if (value === '') {
            return false;
        }

        const ok = await this.writeClipboard(value);
        this.lastCopied = ok ? value : null;
        return ok;
    }

    copyReference(): Promise<boolean> {
        return this.copy(this.reference.value);
    }

    copyBankName(): Promise<boolean> {
        return this.copy(this.account.value.bankName);
    }

    copyAccountNumber(): Promise<boolean> {
        return this.copy(this.account.value.accountNumber);
    }

    // ---- helpers ----
    fieldError(field: ValidationError['field']): string | null {
        const hit = this.errors.value.find((e) => e.field === field);
        return hit ? hit.message : null;
    }

    methodLabelOf(method: PaymentMethod | null): string {
        const hit = PAYMENT_METHODS.find((m) => m.value === method);
        return hit ? hit.label : ACC002B_MSG.methodBankTransfer;
    }

    formatMoney(amount: number): string {
        return `${Math.round(amount).toLocaleString('vi-VN')} ₫`;
    }

    /** dd/MM/yyyy HH:mm:ss. */
    formatDateTime(iso: string): string {
        if (iso === '') {
            return '—';
        }
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        return `${this.pad(d.getDate())}/${this.pad(d.getMonth() + 1)}/${d.getFullYear()} ${this.pad(d.getHours())}:${this.pad(d.getMinutes())}:${this.pad(d.getSeconds())}`;
    }

    /** ALGO-005 — `NAP_{YYYYMMDD}_{rand4}`. */
    generateReference(): string {
        const now = this.nowSource.value();
        const rand = Math.floor(1000 + this.randomSource.value() * 9000);
        return `NAP_${now.getFullYear()}${this.pad(now.getMonth() + 1)}${this.pad(now.getDate())}_${rand}`;
    }

    // ---- internals ----
    private pad(n: number): string {
        return String(n).padStart(2, '0');
    }

    private pickMethod(raw: unknown): PaymentMethod | null {
        if (raw === null || raw === undefined || raw === '') {
            return null;
        }
        return PAYMENT_METHODS.some((m) => m.value === raw) ? (raw as PaymentMethod) : null;
    }

    /** ALGO-004 — INV-DEP-001/002/003. */
    private validate(amount: number, method: PaymentMethod | null): ValidationError[] {
        const errors: ValidationError[] = [];

        if (!Number.isFinite(amount) || amount <= 0) {
            errors.push({field: 'amount', code: 'INV-DEP-001', message: ACC002B_MSG.amountPositive});
        } else if (amount > this.remainingDailyLimit.value) {
            errors.push({field: 'amount', code: 'INV-DEP-002', message: ACC002B_MSG.amountExceedsLimit});
        }

        if (method === null) {
            errors.push({field: 'paymentMethod', code: 'INV-DEP-003', message: ACC002B_MSG.methodRequired});
        }

        return errors;
    }

    /**
     * Mock — `GET /api/accounts/{id}` (pre-fill).
     * TODO(BE): thay bằng HTTP (GAP-ACC002A-01).
     */
    private async fetchAccount(): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        this.fetchCount.value += 1;
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }
    }

    /**
     * Mock — `POST /api/accounts/{id}/deposit` (ALGO-005).
     * TODO(BE): trả `DepositResponseVO` thật từ BE (GAP-ACC002A-01).
     */
    private async executeDeposit(): Promise<DepositResponseVO> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        this.submitCount.value += 1;
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }

        const request: DepositRequestVO = {
            accountId: this.account.value.accountId,
            amount: this.amount.value,
            paymentMethod: this.paymentMethod.value,
            reference: this.reference.value,
        };

        // INV-DEP-005: phí nạp = 0.
        return {
            transactionId: `TXN_${Date.now()}`,
            accountId: request.accountId,
            amount: request.amount,
            fee: 0,
            netAmount: request.amount,
            reference: request.reference,
            status: 'PENDING',
            availableBalance: this.account.value.availableBalance + request.amount,
            transactionDate: this.nowSource.value().toISOString(),
        };
    }

    private async writeClipboard(text: string): Promise<boolean> {
        if (typeof navigator === 'undefined' || !navigator.clipboard) {
            return false;
        }
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            return false;
        }
    }
}