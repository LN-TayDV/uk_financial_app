/**
 * ACC 002 — C: Rút tiền (Withdraw Modal)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ACC002_C')`).
 *
 * Business pattern **SDL-G / T6 Setting Dialog** + **FB-04 Transaction Entry**
 * (SPEC §4.1): Z-DLG-BODY = tài khoản nguồn + số dư khả dụng + số tiền + ngân hàng +
 * STK + tên chủ TK + phí/thực nhận (tính sống) + thời gian xử lý; Z-DLG-CMD =
 * `[Hủy] [PRI Xác nhận rút]`.
 *
 * Dùng lại pattern modal của `acc/002/b` (§7.2 PORT_PLAN): runtime không có modal
 * host dùng chung → dialog render inline + thanh trigger; test bằng VM.
 *
 * Backend: mock — SPEC §7.4 cần `POST /api/accounts/{id}/withdraw` (ALGO-007).
 * `cashflow_api` chưa có endpoint tài khoản (GAP-ACC002A-01). Fixture `AccountSummary`
 * khớp `acc/002/a` (`acc-001`: available 188tr, limit rút 200tr, đã rút hôm nay 0) —
 * nên ràng buộc chặt nhất là INV-WIT-002 (≤ available 188tr).
 *
 * Business rule:
 *   - BR-ACC002C-001 — mở modal → LOADING → LOADED → IDLE; pre-fill account +
 *     reference `WIT_{YYYYMMDD}_{rand4}` (AC-1).
 *   - BR-ACC002C-002 — INV-WIT-001: amount > 0 (ACC002C_14).
 *   - BR-ACC002C-003 — INV-WIT-002: amount ≤ `availableBalance` (ACC002C_15).
 *   - BR-ACC002C-004 — INV-WIT-003: amount ≤ `dailyWithdrawLimit − todayWithdraw`
 *     (ACC002C_16).
 *   - BR-ACC002C-005 — INV-WIT-004: STK nhận bắt buộc (ACC002C_17).
 *   - BR-ACC002C-006 — INV-WIT-005: tên chủ TK bắt buộc (ACC002C_18).
 *   - BR-ACC002C-007 — ALGO-003: fee = clamp(amount × 0.001, 10.000, 50.000),
 *     `netAmount = amount − fee`, tính lại ngay khi amount đổi (INV-FEE-001).
 *   - BR-ACC002C-008 — `[PRI Xác nhận rút]` chỉ enable khi mọi field hợp lệ
 *     (gồm `bankCode`) và không PROCESSING (SDL R36).
 *   - BR-ACC002C-009 — confirm → PROCESSING → SUCCESS với `WithdrawResponseVO`
 *     (`status: PENDING`, `availableBalance = available − amount`).
 *   - BR-ACC002C-010 — API lỗi → ERROR + toast + [Thử lại], giữ modal mở (AC-4).
 *   - BR-ACC002C-011 — SUCCESS không auto-dismiss (khác SPEC §8 ghi auto-dismiss —
 *     đồng bộ với ACC-002b để 2 modal cùng hành vi; ghi deviation).
 *   - BR-ACC002C-012 — đóng modal → CLOSED, xoá response.
 *   - BR-ACC002C-013 — PROCESSING khoá toàn bộ field + chặn double submit.
 *   - BR-ACC002C-014 — `maxWithdrawable` = min(available, hạn mức còn lại).
 *
 * Deviation §5/§6: `bankCode` bắt buộc nhưng SPEC §5 không có mã INV cho trường này
 * (prototype cũng chỉ chặn ở `isFormValid`) → VM chặn submit qua `canConfirm`, không
 * sinh inline error. Cần SPEC/BE bổ sung `INV-WIT-000` nếu muốn inline error.
 * §13 key 26 `rút tối thiểu` không dùng (ALGO-006 chỉ yêu cầu `> 0`).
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

export type WithdrawStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';

export type ValidationCode = 'INV-WIT-001' | 'INV-WIT-002' | 'INV-WIT-003' | 'INV-WIT-004' | 'INV-WIT-005';

export type SelectOption = Record<string, string | number | boolean | null>;

export interface AccountSummary {
    accountId: string;
    accountNumber: string;
    bankName: string;
    availableBalance: number;
    pendingBalance: number;
    totalBalance: number;
    dailyWithdrawLimit: number;
    todayWithdrawAmount: number;
}

export interface FeeBreakdown {
    amount: number;
    fee: number;
    netAmount: number;
}

export interface WithdrawRequestVO {
    accountId: string;
    amount: number;
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
    reference: string;
}

export interface WithdrawResponseVO {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;
    netAmount: number;
    reference: string;
    status: WithdrawStatus;
    availableBalance: number;
    processingTime: string;
    transactionDate: string;
}

export interface ValidationError {
    field: 'amount' | 'bankCode' | 'bankAccountNumber' | 'bankAccountName';
    code: ValidationCode;
    message: string;
}

// ============ Constants ============

export const ACC002C_MSG = {
    title: 'ACC002C_1',
    account: 'ACC002C_2',
    accountNumber: 'ACC002C_3',
    amount: 'ACC002C_4',
    available: 'ACC002C_5',
    bankCode: 'ACC002C_6',
    bankAccountNumber: 'ACC002C_7',
    bankAccountName: 'ACC002C_8',
    fee: 'ACC002C_9',
    netAmount: 'ACC002C_10',
    processingTime: 'ACC002C_11',
    confirm: 'ACC002C_12',
    cancel: 'ACC002C_13',
    amountPositive: 'ACC002C_14',
    amountExceedsAvailable: 'ACC002C_15',
    amountExceedsLimit: 'ACC002C_16',
    bankAccountNumberRequired: 'ACC002C_17',
    bankAccountNameRequired: 'ACC002C_18',
    successTitle: 'ACC002C_19',
    error: 'ACC002C_20',
    processing: 'ACC002C_21',
    close: 'ACC002C_22',
    availableBalance: 'ACC002C_23',
    workingDays: 'ACC002C_24',
    validating: 'ACC002C_25',
    maxWithdraw: 'ACC002C_27',
    dailyLimit: 'ACC002C_28',
    withdrawnToday: 'ACC002C_29',
    sourceAccount: 'ACC002C_30',
    selectBank: 'ACC002C_31',
    successNote: 'ACC002C_32',
    retry: 'ACC002C_33',
    reopen: 'ACC002C_34',
    closed: 'ACC002C_35',
    note: 'ACC002C_36',
} as const;

/** ALGO-003 — cấu hình phí rút. */
export const FEE_RATE = 0.001;
export const MIN_FEE = 10_000;
export const MAX_FEE = 50_000;

/** ALGO-007 — thời gian xử lý chuẩn. */
export const PROCESSING_TIME = '1-3 ngày làm việc';

export const BANK_LIST: readonly {code: string; name: string}[] = [
    {code: 'VCB', name: 'Vietcombank'},
    {code: 'CTG', name: 'VietinBank'},
    {code: 'BIDV', name: 'BIDV'},
    {code: 'TCB', name: 'Techcombank'},
    {code: 'MB', name: 'MBBank'},
    {code: 'ACB', name: 'ACB'},
    {code: 'VPB', name: 'VPBank'},
];

// ============ Fixture (khớp acc/002/a — cùng tài khoản acc-001) ============

const ACCOUNT_FIXTURE: AccountSummary = {
    accountId: 'acc-001',
    accountNumber: '1121 - Tiền gửi VND',
    bankName: 'VietinBank',
    availableBalance: 188_000_000,
    pendingBalance: 12_000_000,
    totalBalance: 200_000_000,
    dailyWithdrawLimit: 200_000_000,
    todayWithdrawAmount: 0,
};

const ACC002C_REG = defineScreenRegistration({
    path: 'acc/002/c',
    layout: {screenTitle: 'ACC 002C'},
});

// ============ ViewModel ============

@Bean(ACC002C_REG)
export class Acc002C extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly isOpen = ref(false);
    readonly errorMessage = ref<string | null>(null);

    readonly account = ref<AccountSummary>({...ACCOUNT_FIXTURE});
    readonly amount = ref(0);
    readonly bankCode = ref('');
    readonly bankAccountNumber = ref('');
    readonly bankAccountName = ref('');
    readonly reference = ref('');
    readonly response = ref<WithdrawResponseVO | null>(null);

    /** Hook test — bật để mock BE trả lỗi. */
    readonly failMode = ref(false);

    /** Hook test — nguồn random cho reference. */
    readonly randomSource = ref<() => number>(() => Math.random());

    /** Hook test — mốc thời gian cố định cho reference/response. */
    readonly nowSource = ref<() => Date>(() => new Date());

    /** Số lần gọi BE trong phiên. */
    readonly fetchCount = ref(0);

    /** Số lần submit được thực hiện. */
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

    readonly bankOptions = computed<SelectOption[]>(() =>
        BANK_LIST.map((b) => ({text: b.name, value: b.code})),
    );

    readonly confirmLabel = computed(() =>
        this.isProcessing.value ? ACC002C_MSG.processing : ACC002C_MSG.confirm,
    );

    // ---- computed: ALGO-003 phí ----
    /** BR-ACC002C-007 — tính lại mỗi khi amount đổi. */
    readonly feeBreakdown = computed<FeeBreakdown>(() => this.calculateFee(this.amount.value));

    readonly fee = computed(() => this.feeBreakdown.value.fee);
    readonly netAmount = computed(() => this.feeBreakdown.value.netAmount);

    // ---- computed: hạn mức ----
    /** BR-ACC002C-004/014 — hạn mức rút còn lại của ngày. */
    readonly remainingDailyLimit = computed(() =>
        Math.max(this.account.value.dailyWithdrawLimit - this.account.value.todayWithdrawAmount, 0),
    );

    /** BR-ACC002C-014 — rút tối đa = min(khả dụng, hạn mức còn lại). */
    readonly maxWithdrawable = computed(() =>
        Math.min(this.account.value.availableBalance, this.remainingDailyLimit.value),
    );

    // ---- computed: validation (ALGO-006) ----
    readonly errors = computed<ValidationError[]>(() =>
        this.validate(
            this.amount.value,
            this.bankCode.value,
            this.bankAccountNumber.value,
            this.bankAccountName.value,
        ),
    );

    readonly amountError = computed<string | null>(() => this.fieldError('amount'));
    readonly bankAccountNumberError = computed<string | null>(() =>
        this.fieldError('bankAccountNumber'),
    );
    readonly bankAccountNameError = computed<string | null>(() => this.fieldError('bankAccountName'));

    /** BR-ACC002C-008 — SDL R36. */
    readonly isFormValid = computed(() => {
        const hasBank = this.bankCode.value !== '';
        return this.errors.value.length === 0 && hasBank;
    });

    readonly canConfirm = computed(
        () => this.isFormValid.value && !this.isProcessing.value && !this.isSuccess.value,
    );

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.openModal();
    }

    destroy(): void {}

    // ---- open / close ----
    /** SPEC §6 `openModal` — BR-ACC002C-001. */
    async openModal(): Promise<void> {
        this.isOpen.value = true;
        this.errorMessage.value = null;

        await this.loadAccount();
        if (this.state.value !== 'LOADED') {
            return;
        }

        this.amount.value = 0;
        this.bankCode.value = '';
        this.bankAccountNumber.value = '';
        this.bankAccountName.value = '';
        this.reference.value = this.generateReference();
        this.response.value = null;
        this.state.value = 'IDLE';
    }

    /** Pre-fill account summary — LOADING → LOADED/ERROR. */
    async loadAccount(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            await this.fetchAccount();
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC002C_MSG.error;
        }
    }

    /** SPEC §6 `cancel` / `closeModal` — BR-ACC002C-012. */
    closeModal(): void {
        this.isOpen.value = false;
        this.state.value = 'CLOSED';
        this.response.value = null;
    }

    async reopen(): Promise<void> {
        await this.openModal();
    }

    // ---- form ----
    setAmount(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        const parsed = typeof raw === 'number' ? raw : Number(raw);
        this.amount.value = Number.isFinite(parsed) ? Math.trunc(parsed) : 0;
    }

    setBankCode(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        this.bankCode.value = typeof raw === 'string' ? raw : '';
    }

    setBankAccountNumber(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        this.bankAccountNumber.value = typeof raw === 'string' ? raw : '';
    }

    setBankAccountName(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        this.bankAccountName.value = typeof raw === 'string' ? raw : '';
    }

    regenerateReference(): void {
        this.reference.value = this.generateReference();
    }

    // ---- submit ----
    /** SPEC §6 `confirmWithdraw` — BR-ACC002C-008/009/013. */
    async confirmWithdrawal(): Promise<void> {
        if (!this.canConfirm.value) {
            return;
        }

        this.state.value = 'PROCESSING';
        this.errorMessage.value = null;

        try {
            const res = await this.executeWithdrawal();
            this.response.value = res;
            this.state.value = 'SUCCESS';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC002C_MSG.error;
        }
    }

    /** SPEC §6 `retry` — BR-ACC002C-010. */
    async retry(): Promise<void> {
        if (this.isProcessing.value) {
            return;
        }
        await this.confirmWithdrawal();
    }

    // ---- helpers ----
    fieldError(field: ValidationError['field']): string | null {
        const hit = this.errors.value.find((e) => e.field === field);
        return hit ? hit.message : null;
    }

    bankLabelOf(code: string): string {
        const hit = BANK_LIST.find((b) => b.code === code);
        return hit ? hit.name : code;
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

    /** ALGO-007 — `WIT_{YYYYMMDD}_{rand4}`. */
    generateReference(): string {
        const now = this.nowSource.value();
        const rand = Math.floor(1000 + this.randomSource.value() * 9000);
        return `WIT_${now.getFullYear()}${this.pad(now.getMonth() + 1)}${this.pad(now.getDate())}_${rand}`;
    }

    /** ALGO-003 — `fee = clamp(amount × 0.001, 10.000, 50.000)`; amount ≤ 0 → 0. */
    calculateFee(amount: number): FeeBreakdown {
        const safe = Number.isFinite(amount) && amount > 0 ? amount : 0;
        if (safe === 0) {
            return {amount: 0, fee: 0, netAmount: 0};
        }
        const fee = Math.round(Math.min(MAX_FEE, Math.max(MIN_FEE, safe * FEE_RATE)));
        return {amount: safe, fee, netAmount: safe - fee};
    }

    // ---- internals ----
    private pad(n: number): string {
        return String(n).padStart(2, '0');
    }

    /** ALGO-006 — INV-WIT-001..005. */
    private validate(
        amount: number,
        bankCode: string,
        accountNumber: string,
        accountName: string,
    ): ValidationError[] {
        const errors: ValidationError[] = [];

        if (!Number.isFinite(amount) || amount <= 0) {
            errors.push({field: 'amount', code: 'INV-WIT-001', message: ACC002C_MSG.amountPositive});
        } else {
            if (amount > this.account.value.availableBalance) {
                errors.push({
                    field: 'amount',
                    code: 'INV-WIT-002',
                    message: ACC002C_MSG.amountExceedsAvailable,
                });
            }
            if (amount > this.remainingDailyLimit.value) {
                errors.push({
                    field: 'amount',
                    code: 'INV-WIT-003',
                    message: ACC002C_MSG.amountExceedsLimit,
                });
            }
        }

        if (accountNumber.trim() === '') {
            errors.push({
                field: 'bankAccountNumber',
                code: 'INV-WIT-004',
                message: ACC002C_MSG.bankAccountNumberRequired,
            });
        }

        if (accountName.trim() === '') {
            errors.push({
                field: 'bankAccountName',
                code: 'INV-WIT-005',
                message: ACC002C_MSG.bankAccountNameRequired,
            });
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
     * Mock — `POST /api/accounts/{id}/withdraw` (ALGO-007).
     * TODO(BE): trả `WithdrawResponseVO` thật từ BE (GAP-ACC002A-01).
     */
    private async executeWithdrawal(): Promise<WithdrawResponseVO> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        this.submitCount.value += 1;
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }

        const request: WithdrawRequestVO = {
            accountId: this.account.value.accountId,
            amount: this.amount.value,
            bankCode: this.bankCode.value,
            bankAccountNumber: this.bankAccountNumber.value,
            bankAccountName: this.bankAccountName.value,
            reference: this.reference.value,
        };
        const fee = this.calculateFee(request.amount);

        return {
            transactionId: `TXN_${Date.now()}`,
            accountId: request.accountId,
            amount: request.amount,
            fee: fee.fee,
            netAmount: fee.netAmount,
            reference: request.reference,
            status: 'PENDING',
            availableBalance: this.account.value.availableBalance - request.amount,
            processingTime: PROCESSING_TIME,
            transactionDate: this.nowSource.value().toISOString(),
        };
    }
}