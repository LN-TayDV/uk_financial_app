/**
 * DAT 003 — A: Dữ liệu ngân hàng (Bank statement & reconciliation)
 *
 * Port từ `.claude/screens/prototype/src/views/dat/003/a/dat003.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT003_A')`).
 *
 * Màn nạp sao kê ngân hàng theo kỳ/tài khoản, đồng bộ, đối chiếu và tải sao kê.
 *
 * Backend: mock — prototype dựng `txns` trong `loadData()`.
 *   SPEC §7 yêu cầu `GET /data/bank/accounts`, `/statement`,
 *   `POST /sync`, `/reconcile` — chưa tồn tại (GAP-DAT003-01).
 *
 * Business rule (SPEC §5.2 / domain/design.md):
 *   - BR-DAT003-01 — lọc "chưa đối soát" chỉ hiện giao dịch UNMATCHED.
 *   - BR-DAT003-02 — số dư chỉ tính khi đã chọn tài khoản.
 *   - BR-DAT003-03 — đồng bộ chỉ thành công khi có tài khoản hợp lệ.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SYNCING' | 'RECONCILING' | 'ERROR';

export type TxnStatus = 'MATCHED' | 'UNMATCHED';

export type SyncState = 'SYNCED' | 'PENDING' | 'ERROR';

export interface BankDTO {
    id: string;
    name: string;
    code: string;
}

export interface AccountDTO {
    id: string;
    soTK: string;
    tenTK: string;
    bankId: string;
}

export interface TxnDTO {
    maGD: string;
    ngay: string;
    dienGiai: string;
    soDuTK: number | null;
    phatSinh: number | null;
    trangThai: TxnStatus;
    nguon: string;
}

export interface SyncStatusDTO {
    bankId: string;
    lastSyncAt: string | null;
    status: SyncState;
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT003_MSG = {
    title: 'DAT003A_1',
    balance: 'DAT003A_11',
    txnCount: 'DAT003A_12',
    unmatched: 'DAT003A_13',
    list: 'DAT003A_14',
    date: 'DAT003A_15',
    code: 'DAT003A_16',
    description: 'DAT003A_17',
    accountBalance: 'DAT003A_18',
    amount: 'DAT003A_2',
    status: 'DAT003A_3',
    source: 'DAT003A_4',
    matched: 'DAT003A_5',
    sync: 'DAT003A_6',
    reconcile: 'DAT003A_7',
    download: 'DAT003A_8',
    empty: 'DAT003A_9',
    error: 'DAT003A_10',
} as const;

export const DEFAULT_PERIOD = '2026-Q2';

export const DEFAULT_BANK = 'VCB';

/** Số dư mock theo tài khoản — prototype hard-code. */
export const MOCK_BALANCE = 4_500_000_000;

/** Ngưỡng lệch cho phép khi đối soát (VND). */
export const RECONCILE_TOLERANCE = 0;

const DAT003_REG = defineScreenRegistration({
    path: 'dat/003/a',
    layout: {screenTitle: 'DAT 003'},
});

// ============ ViewModel ============

@Bean(DAT003_REG)
export class Dat003A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly bankId = ref(DEFAULT_BANK);
    readonly accountId = ref('');
    readonly periodId = ref(DEFAULT_PERIOD);
    readonly showOnlyUnmatched = ref(false);
    readonly txns = ref<TxnDTO[]>([]);
    readonly syncStatus = ref<SyncState>('PENDING');
    readonly lastSyncAt = ref<string | null>(null);
    readonly errorMessage = ref<string | null>(null);

    readonly banks: readonly BankDTO[] = [
        {id: 'VCB', name: 'Vietcombank', code: 'VCB'},
        {id: 'BIDV', name: 'BIDV', code: 'BIDV'},
        {id: 'TCB', name: 'Techcombank', code: 'TCB'},
        {id: 'MB', name: 'MB Bank', code: 'MB'},
    ];

    readonly accounts: readonly AccountDTO[] = [
        {id: 'acc1', soTK: '1234567890', tenTK: 'Tài khoản doanh nghiệp', bankId: 'VCB'},
        {id: 'acc2', soTK: '0987654321', tenTK: 'Tài khoản tiền gửi', bankId: 'VCB'},
    ];

    readonly periods: readonly string[] = [
        '2024-Q1',
        '2024-Q2',
        '2024-Q3',
        '2024-Q4',
        '2025-Q1',
        '2025-Q2',
        '2025-Q3',
        '2025-Q4',
        '2026-Q1',
        '2026-Q2',
    ];

    // ---- options ----
    readonly bankOptions = computed<SelectOption[]>(() =>
        this.banks.map((b) => ({text: b.name, value: b.id})),
    );

    readonly periodOptions = computed<SelectOption[]>(() => this.periods.map((p) => ({text: p, value: p})));

    /** BR-DAT003-02 — tài khoản theo ngân hàng đang chọn. */
    readonly accountOptions = computed<SelectOption[]>(() =>
        this.accounts
            .filter((a) => a.bankId === this.bankId.value)
            .map((a) => ({text: `${a.soTK} — ${a.tenTK}`, value: a.id})),
    );

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSyncing = computed(() => this.state.value === 'SYNCING');
    readonly isReconciling = computed(() => this.state.value === 'RECONCILING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isEmpty = computed(() => !this.isLoading.value && !this.isError.value && this.filteredTxns.value.length === 0);
    readonly isSynced = computed(() => this.syncStatus.value === 'SYNCED');

    // ---- computed: dữ liệu ----
    readonly selectedAccount = computed(() => this.accounts.find((a) => a.id === this.accountId.value) ?? null);

    /** BR-DAT003-02. */
    readonly balance = computed(() => (this.selectedAccount.value ? MOCK_BALANCE : 0));

    readonly txnCount = computed(() => this.txns.value.length);

    readonly unmatchedTxns = computed(() => this.txns.value.filter((t) => t.trangThai === 'UNMATCHED'));

    readonly unmatchedCount = computed(() => this.unmatchedTxns.value.length);

    readonly matchedCount = computed(() => this.txns.value.filter((t) => t.trangThai === 'MATCHED').length);

    /** BR-DAT003-01. */
    readonly filteredTxns = computed(() =>
        this.showOnlyUnmatched.value ? this.unmatchedTxns.value : this.txns.value,
    );

    readonly certClass = computed(() => (this.isSynced.value ? 'cert--certified' : 'cert--draft'));

    readonly certLabel = computed(() => (this.isSynced.value ? DAT003_MSG.matched : DAT003_MSG.sync));

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        this.accountId.value = this.accounts.find((a) => a.bankId === this.bankId.value)?.id ?? '';
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            const status = await this.fetchSyncStatus(this.bankId.value);
            const list = await this.fetchTxns(this.accountId.value);

            this.syncStatus.value = status.status;
            this.lastSyncAt.value = status.lastSyncAt;
            this.txns.value = list;
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT003_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    /** BR-DAT003-02 — đổi ngân hàng → reset tài khoản về đầu danh sách. */
    async onBankChange(raw: unknown): Promise<void> {
        const next = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_BANK;
        this.bankId.value = next;
        this.accountId.value = this.accounts.find((a) => a.bankId === next)?.id ?? '';
        await this.loadData();
    }

    async onAccountChange(raw: unknown): Promise<void> {
        this.accountId.value = typeof raw === 'string' && raw.length > 0 ? raw : '';
        await this.loadData();
    }

    async onPeriodChange(raw: unknown): Promise<void> {
        this.periodId.value = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_PERIOD;
        await this.loadData();
    }

    /** BR-DAT003-01 — bật/tắt lọc chưa đối soát. */
    toggleUnmatched(): void {
        this.showOnlyUnmatched.value = !this.showOnlyUnmatched.value;
    }

    /** BR-DAT003-01 — đặt trực tiếp giá trị lọc (checkbox phát `unknown`). */
    onUnmatchedFilterChange(raw: unknown): void {
        this.showOnlyUnmatched.value = raw === true;
    }

    // ---- actions ----
    /** SPEC §4.5 — `POST /data/bank/sync`. */
    async onSyncBank(): Promise<void> {
        if (!this.accountId.value) {
            this.errorMessage.value = DAT003_MSG.error;
            return;
        }

        this.state.value = 'SYNCING';
        this.errorMessage.value = null;

        try {
            const status = await this.syncBank(this.bankId.value);
            this.syncStatus.value = status.status;
            this.lastSyncAt.value = status.lastSyncAt;
            this.txns.value = await this.fetchTxns(this.accountId.value);
            this.state.value = 'LOADED';
        } catch {
            this.syncStatus.value = 'ERROR';
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT003_MSG.error;
        }
    }

    /** SPEC §4.5 — `POST /data/bank/reconcile`. */
    async onReconcile(): Promise<void> {
        if (this.txns.value.length === 0) {
            return;
        }

        this.state.value = 'RECONCILING';
        this.errorMessage.value = null;

        try {
            this.txns.value = await this.reconcile(this.txns.value);
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT003_MSG.error;
        }
    }

    onDownloadStatement(): void {
        this.navigate(DAT003_MSG.download);
    }

    // ---- helpers ----
    /** Class badge theo trạng thái giao dịch. */
    txnClass(status: TxnStatus): string {
        return status === 'MATCHED' ? 'dat003-badge--ok' : 'dat003-badge--missing';
    }

    /** Class số tiền: âm → đỏ. */
    amountClass(value: number | null): string {
        return value !== null && value < 0 ? 'dat003-amount--negative' : '';
    }

    /** Format số tiền theo kiểu Việt Nam. */
    formatAmount(value: number | null): string {
        if (value === null) {
            return '—';
        }

        return value.toLocaleString('vi-VN');
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /**
     * Mock — prototype `loadData()`.
     * TODO(BE): thay bằng `GET /api/data/bank/statement`.
     */
    private async fetchTxns(accountId: string): Promise<TxnDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        if (!accountId) {
            return [];
        }

        return [
            {
                maGD: 'GD001',
                ngay: '01/06/2026',
                dienGiai: 'Chuyển khoản từ KH A',
                soDuTK: MOCK_BALANCE,
                phatSinh: 500_000_000,
                trangThai: 'MATCHED',
                nguon: 'NH',
            },
            {
                maGD: 'GD002',
                ngay: '02/06/2026',
                dienGiai: 'Thanh toán nhà cung cấp B',
                soDuTK: 4_000_000_000,
                phatSinh: -500_000_000,
                trangThai: 'UNMATCHED',
                nguon: 'NH',
            },
            {
                maGD: 'GD003',
                ngay: '03/06/2026',
                dienGiai: 'Nộp tiền mặt',
                soDuTK: 4_200_000_000,
                phatSinh: 200_000_000,
                trangThai: 'MATCHED',
                nguon: 'NH',
            },
            {
                maGD: 'GD004',
                ngay: '04/06/2026',
                dienGiai: 'Chuyển nội bộ',
                soDuTK: 4_200_000_000,
                phatSinh: 0,
                trangThai: 'UNMATCHED',
                nguon: 'NH',
            },
        ];
    }

    /**
     * Mock — `GET /api/data/bank/sync-status`.
     * TODO(BE): thay bằng contract thật.
     */
    private async fetchSyncStatus(bankId: string): Promise<SyncStatusDTO> {
        await new Promise((resolve) => setTimeout(resolve, 200));

        return {bankId, lastSyncAt: '2026-06-05T08:00:00Z', status: 'SYNCED'};
    }

    /**
     * Mock — prototype `syncBank()`.
     * TODO(BE): thay bằng `POST /api/data/bank/sync`.
     */
    private async syncBank(bankId: string): Promise<SyncStatusDTO> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        const now = new Date().toISOString();
        this.lastSyncedBank = bankId;
        return {bankId, lastSyncAt: now, status: 'SYNCED'};
    }

    /**
     * Mock — đối soát thủ công: xác nhận toàn bộ giao dịch đang xem.
     * TODO(BE): thay bằng `POST /api/data/bank/reconcile`.
     */
    private async reconcile(list: TxnDTO[]): Promise<TxnDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        return list.map((t) => ({...t, trangThai: 'MATCHED' as TxnStatus}));
    }

    /** Ngân hàng vừa đồng bộ — phục vụ test. */
    lastSyncedBank: string | null = null;
}