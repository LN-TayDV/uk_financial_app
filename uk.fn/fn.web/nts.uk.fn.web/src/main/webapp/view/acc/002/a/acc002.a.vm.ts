/**
 * ACC 002 — A: Chi tiết tài khoản (Account Detail)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ACC002_A')`).
 *
 * Business pattern **FB-02 Master-Detail** (SPEC §4.1): balance card (Z-SUB),
 * Z-CMD nạp/rút/làm mới/xuất, Z-AUX filter (kỳ/loại/trạng thái/tìm kiếm),
 * Z-WORK 4 tab {Tất cả | Nạp tiền | Rút tiền | Lịch sử} + bảng giao dịch + phân trang.
 *
 * Backend: mock — SPEC §7.3 cần `GET /api/accounts/{id}`,
 * `GET /api/accounts/{id}/transactions`, `POST /api/accounts/{id}/deposit`,
 * `POST /api/accounts/{id}/withdraw`. `cashflow_api` (`uk.fn/fn.ctx`) hiện chỉ có
 * bank-links, fx-policy, baselines/min-cash, scenarios, positions, forecast →
 * chưa có endpoint tài khoản (GAP-ACC002A-01). Nạp/rút là modal ACC-002b / ACC-002c
 * (sẽ port sau) nên VM chỉ ghi nhận điều hướng, không tự submit (BR-ACC002-013).
 *
 * Fixture lấy từ prototype `acc/002/a/acc002.vm.ts` (`AccountService.getAccountSummary`
 * + `getTransactions`), nhưng **sửa lại cho khớp ALGO-001/ALGO-002**: prototype để
 * `totalBalance = 200,5 tỷ` trong khi 5 dòng giao dịch không thể cộng ra số đó
 * (thiếu số dư đầu kỳ) và `pendingBalance = 12,000,000` trong khi giao dịch
 * PENDING duy nhất là 10,000,000. Fixture dưới đây thêm `OPENING_BALANCE` (số dư
 * đầu kỳ 133,295,000) và 13 dòng giao dịch có chuỗi số dư liên tục → ALGO-001 cho
 * đúng `totalBalance`, ALGO-002 cho đúng `pendingBalance`/`availableBalance`
 * (test `BR-ACC002-002/003` kiểm chứng).
 *
 * Business rule (SPEC §11 chỉ có checklist; bộ BR dưới đây chốt theo §4–§9,
 * §14.2 AC-1…AC-6):
 *   - BR-ACC002-001 — mount → LOADING → LOADED; balance card là dữ liệu cấp tài
 *     khoản, KHÔNG lọc theo kỳ (AC-4).
 *   - BR-ACC002-002 — `totalBalance` = số dư đầu kỳ + Σ (thu ròng) của giao dịch
 *     COMPLETED (ALGO-001).
 *   - BR-ACC002-003 — `pendingBalance` = Σ `amount` giao dịch PENDING/PROCESSING
 *     thuộc nhóm chi (WITHDRAW/TRADE/FEE); `availableBalance` = total − pending
 *     (ALGO-002). Nạp đang chờ KHÔNG trừ vào số khả dụng.
 *   - BR-ACC002-004 — tab ALL = mọi giao dịch; DEPOSIT chỉ loại DEPOSIT; WITHDRAW
 *     chỉ loại WITHDRAW; HISTORY chỉ giao dịch COMPLETED.
 *   - BR-ACC002-005 — filter type/status/search + Áp dụng; không có filter nào →
 *     chặn (SPEC §6 "At least one filter").
 *   - BR-ACC002-006 — filter không khớp dòng nào → EMPTY (AC-4/§8).
 *   - BR-ACC002-007 — Xóa filter reset về kỳ mặc định, bỏ mọi điều kiện, về trang 1.
 *   - BR-ACC002-008 — đổi pageSize về trang 1; trang kẹp trong [1, totalPages].
 *   - BR-ACC002-009 — sort theo ngày (mặc định desc), đổi cột → asc, đổi lại → desc.
 *   - BR-ACC002-010 — PENDING/FAILED không đổi số dư đã ghi sổ; dòng PENDING hiển
 *     thị `Số dư sau` = số dư dự kiến (posted ± số tiền), có nhãn "dự kiến".
 *   - BR-ACC002-011 — xuất Excel chỉ khi LOADED/EMPTY; chặn double-submit.
 *   - BR-ACC002-012 — làm mới gọi lại BE, giữ nguyên kỳ/filter/tab.
 *   - BR-ACC002-013 — `Nạp tiền`/`Rút tiền` chỉ mở modal (không submit tại màn này).
 *   - BR-ACC002-014 — click dòng → mở ACC-102 với `transactionId`.
 *   - BR-ACC002-015 — `limitUsagePercent` = đã dùng hôm nay / hạn mức ngày.
 *
 * Deviation §9/§4: state `DEPOSITING`/`WITHDRAWING` của prototype bỏ đi (thuộc
 * ACC-002b/002c); `PARTIAL_LOAD` không có (1 response). Filter dùng `combo-box`
 * (SPEC §4.2 ghi `[▼]`) thay chip.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7.1) ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR';

export type AccountTabId = 'ALL' | 'DEPOSIT' | 'WITHDRAW' | 'HISTORY';

export type TransactionType = 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';

export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED';

/** SPEC §7.1 giới hạn `MAIN | SUB`; entity/design.md thêm MARGIN/RETIREMENT/CASH. */
export type AccountType = 'MAIN' | 'SUB' | 'MARGIN' | 'RETIREMENT' | 'CASH';

export type PaymentMethod = 'BANK_TRANSFER' | 'CARD';

export type SelectOption = Record<string, string | number | boolean | null>;

export interface AccountSummary {
    accountId: string;
    accountNumber: string;
    bankName: string;
    bankBranch: string;
    bankCode: string;
    type: AccountType;
    availableBalance: number;
    pendingBalance: number;
    totalBalance: number;
    dailyDepositLimit: number;
    todayDepositAmount: number;
    dailyWithdrawLimit: number;
    todayWithdrawAmount: number;
    updatedAt: string;
}

export interface AccountTransaction {
    id: string;
    createdAt: string;
    type: TransactionType;
    amount: number;
    fee: number;
    netAmount: number;
    status: TransactionStatus;
    reference: string;
    description: string;
    counterparty: string;
    paymentMethod: PaymentMethod;
    balanceBefore: number;
    balanceAfter: number;
    completedAt: string | null;
}

/** Dòng hiển thị — giao dịch + nhãn/định dạng dẫn xuất (SPEC §5). */
export interface TransactionView {
    id: string;
    date: string;
    type: TransactionType;
    typeLabel: string;
    amount: number;
    fee: number;
    netAmount: number;
    status: TransactionStatus;
    statusLabel: string;
    statusClass: string;
    reference: string;
    description: string;
    counterparty: string;
    paymentMethod: PaymentMethod;
    paymentMethodLabel: string;
    isInflow: boolean;
    isPending: boolean;
    balanceBefore: number;
    /** Số dư sau dòng này (PENDING = số dư dự kiến khi hoàn tất). */
    balanceAfter: number;
    completedAt: string;
}

export interface PaginationDTO {
    current: number;
    pageSize: number;
    total: number;
    totalPages: number;
}

/** Bộ lọc đã áp dụng (khác với bộ lọc đang chọn trên form). */
export interface TransactionFilters {
    periodId: string;
    type: TransactionType | 'ALL';
    status: TransactionStatus | 'ALL';
    search: string;
}

/** Kết quả ALGO-001/ALGO-002 tính lại từ giao dịch — dùng để kiểm chứng fixture. */
export interface DerivedBalance {
    total: number;
    pending: number;
    available: number;
}

// ============ Constants ============

export const ACC002_MSG = {
    title: 'ACC002A_1',
    back: 'ACC002A_2',
    available: 'ACC002A_3',
    pending: 'ACC002A_4',
    total: 'ACC002A_5',
    accountNumber: 'ACC002A_6',
    bank: 'ACC002A_7',
    branch: 'ACC002A_8',
    accountType: 'ACC002A_9',
    tabAll: 'ACC002A_10',
    tabDeposit: 'ACC002A_11',
    tabWithdraw: 'ACC002A_12',
    tabHistory: 'ACC002A_13',
    deposit: 'ACC002A_14',
    withdraw: 'ACC002A_15',
    refresh: 'ACC002A_16',
    exportExcel: 'ACC002A_17',
    colDate: 'ACC002A_18',
    colReference: 'ACC002A_19',
    colType: 'ACC002A_20',
    colDescription: 'ACC002A_21',
    colCounterparty: 'ACC002A_22',
    colInflow: 'ACC002A_23',
    colOutflow: 'ACC002A_24',
    colFee: 'ACC002A_25',
    colNetAmount: 'ACC002A_26',
    colBalance: 'ACC002A_27',
    colStatus: 'ACC002A_28',
    colMethod: 'ACC002A_29',
    statusPending: 'ACC002A_30',
    statusCompleted: 'ACC002A_31',
    statusFailed: 'ACC002A_32',
    typeDeposit: 'ACC002A_33',
    typeWithdraw: 'ACC002A_34',
    typeTrade: 'ACC002A_35',
    typeDividend: 'ACC002A_36',
    typeFee: 'ACC002A_37',
    typeInterest: 'ACC002A_38',
    filterPeriod: 'ACC002A_39',
    filterType: 'ACC002A_40',
    filterStatus: 'ACC002A_41',
    filterSearch: 'ACC002A_42',
    filterSearchHint: 'ACC002A_43',
    apply: 'ACC002A_44',
    clear: 'ACC002A_45',
    all: 'ACC002A_46',
    empty: 'ACC002A_47',
    error: 'ACC002A_48',
    retry: 'ACC002A_49',
    loading: 'ACC002A_50',
    pagination: 'ACC002A_51',
    pageSize: 'ACC002A_52',
    prevPage: 'ACC002A_53',
    nextPage: 'ACC002A_54',
    rowCount: 'ACC002A_55',
    projected: 'ACC002A_56',
    limits: 'ACC002A_57',
    maxDeposit: 'ACC002A_58',
    maxWithdraw: 'ACC002A_59',
    depositUsed: 'ACC002A_60',
    withdrawUsed: 'ACC002A_61',
    exportOk: 'ACC002A_62',
    exportFail: 'ACC002A_63',
    typeMain: 'ACC002A_64',
    typeSub: 'ACC002A_65',
    methodBankTransfer: 'ACC002A_66',
    methodCard: 'ACC002A_67',
    detail: 'ACC002A_68',
    sumView: 'ACC002A_69',
    currency: 'ACC002A_70',
} as const;

export const PAGE_SIZES: readonly number[] = [5, 10, 20];

export const DEFAULT_PAGE_SIZE = 5;

export const DEFAULT_PERIOD_ID = 'Q3-2026';

export const PERIOD_IDS: readonly string[] = [
    'Q3-2025',
    'Q4-2025',
    'Q1-2026',
    'Q2-2026',
    'Q3-2026',
    'Q4-2026',
];

/** Thu (tiền vào) — SPEC §12 CF: deposit = inflow. */
export const INFLOW_TYPES: readonly TransactionType[] = ['DEPOSIT', 'DIVIDEND', 'INTEREST'];

/** Chi (tiền ra). */
export const OUTFLOW_TYPES: readonly TransactionType[] = ['WITHDRAW', 'TRADE', 'FEE'];

export const TYPE_OPTIONS: readonly {value: TransactionType; label: string}[] = [
    {value: 'DEPOSIT', label: ACC002_MSG.typeDeposit},
    {value: 'WITHDRAW', label: ACC002_MSG.typeWithdraw},
    {value: 'TRADE', label: ACC002_MSG.typeTrade},
    {value: 'DIVIDEND', label: ACC002_MSG.typeDividend},
    {value: 'FEE', label: ACC002_MSG.typeFee},
    {value: 'INTEREST', label: ACC002_MSG.typeInterest},
];

export const STATUS_OPTIONS: readonly {value: TransactionStatus; label: string}[] = [
    {value: 'PENDING', label: ACC002_MSG.statusPending},
    {value: 'COMPLETED', label: ACC002_MSG.statusCompleted},
    {value: 'FAILED', label: ACC002_MSG.statusFailed},
];

export const ACCOUNT_TYPE_OPTIONS: readonly {value: AccountType; label: string}[] = [
    {value: 'MAIN', label: ACC002_MSG.typeMain},
    {value: 'SUB', label: ACC002_MSG.typeSub},
];

export const TAB_OPTIONS: readonly {id: AccountTabId; label: string}[] = [
    {id: 'ALL', label: ACC002_MSG.tabAll},
    {id: 'DEPOSIT', label: ACC002_MSG.tabDeposit},
    {id: 'WITHDRAW', label: ACC002_MSG.tabWithdraw},
    {id: 'HISTORY', label: ACC002_MSG.tabHistory},
];

// ============ Fixture (prototype acc002.vm.ts — đã hiệu chỉnh theo ALGO-001/002) ============

/** Số dư đã ghi sổ trước giao dịch sớm nhất của fixture. */
export const OPENING_BALANCE = 133_295_000;

const ACCOUNT_FIXTURE: AccountSummary = {
    accountId: 'acc-001',
    accountNumber: '1121 - Tiền gửi VND',
    bankName: 'Vietcombank',
    bankBranch: 'Chi nhánh Hà Nội',
    bankCode: 'VCB',
    type: 'MAIN',
    availableBalance: 188_000_000,
    pendingBalance: 12_000_000,
    totalBalance: 200_000_000,
    dailyDepositLimit: 500_000_000,
    todayDepositAmount: 50_000_000,
    dailyWithdrawLimit: 200_000_000,
    todayWithdrawAmount: 0,
    updatedAt: '2026-09-30T10:00:00Z',
};

interface RawTransaction {
    id: string;
    createdAt: string;
    type: TransactionType;
    amount: number;
    fee: number;
    status: TransactionStatus;
    reference: string;
    description: string;
    counterparty: string;
    paymentMethod: PaymentMethod;
    balanceBefore: number;
    balanceAfter: number;
    completedAt: string | null;
}

/** 13 dòng Q3-2026 — chuỗi `balanceBefore/balanceAfter` liên tục, kết thúc 200.000.000. */
const LOCKED_V2: readonly RawTransaction[] = [
    {id: 'acc-tx-001', createdAt: '2026-07-03T09:15:00Z', type: 'DEPOSIT', amount: 15_000_000, fee: 0, status: 'COMPLETED', reference: 'NAP-20260703-001', description: 'Chuyển khoản từ NH Vietcombank', counterparty: 'Vietcombank', paymentMethod: 'BANK_TRANSFER', balanceBefore: 133_295_000, balanceAfter: 148_295_000, completedAt: '2026-07-03T09:16:00Z'},
    {id: 'acc-tx-002', createdAt: '2026-07-11T14:00:00Z', type: 'WITHDRAW', amount: 8_000_000, fee: 20_000, status: 'COMPLETED', reference: 'WIT-20260711-001', description: 'Thanh toán nhà cung cấp', counterparty: 'NCC-B', paymentMethod: 'BANK_TRANSFER', balanceBefore: 148_295_000, balanceAfter: 140_315_000, completedAt: '2026-07-11T14:05:00Z'},
    {id: 'acc-tx-003', createdAt: '2026-07-22T00:00:00Z', type: 'INTEREST', amount: 1_200_000, fee: 0, status: 'COMPLETED', reference: 'INT-20260722-001', description: 'Lãi tiền gửi quý 2', counterparty: 'Vietcombank', paymentMethod: 'BANK_TRANSFER', balanceBefore: 140_315_000, balanceAfter: 141_515_000, completedAt: '2026-07-22T00:00:00Z'},
    {id: 'acc-tx-004', createdAt: '2026-08-05T08:30:00Z', type: 'FEE', amount: 150_000, fee: 0, status: 'COMPLETED', reference: 'FEE-20260805-001', description: 'Phí quản lý tài khoản tháng 7', counterparty: 'Vietcombank', paymentMethod: 'BANK_TRANSFER', balanceBefore: 141_515_000, balanceAfter: 141_365_000, completedAt: '2026-08-05T08:31:00Z'},
    {id: 'acc-tx-005', createdAt: '2026-08-14T11:00:00Z', type: 'DEPOSIT', amount: 12_000_000, fee: 0, status: 'COMPLETED', reference: 'NAP-20260814-001', description: 'Chuyển khoản từ NH Techcombank', counterparty: 'Techcombank', paymentMethod: 'BANK_TRANSFER', balanceBefore: 141_365_000, balanceAfter: 153_365_000, completedAt: '2026-08-14T11:01:00Z'},
    {id: 'acc-tx-006', createdAt: '2026-08-27T15:45:00Z', type: 'WITHDRAW', amount: 10_000_000, fee: 25_000, status: 'COMPLETED', reference: 'WIT-20260827-001', description: 'Chi trả lương tháng 8', counterparty: 'Nhân sự', paymentMethod: 'BANK_TRANSFER', balanceBefore: 153_365_000, balanceAfter: 143_390_000, completedAt: '2026-08-27T15:50:00Z'},
    {id: 'acc-tx-007', createdAt: '2026-09-08T10:00:00Z', type: 'TRADE', amount: 12_000_000, fee: 60_000, status: 'COMPLETED', reference: 'TRD-20260908-001', description: 'Mua cổ phiếu VNM', counterparty: 'VNM', paymentMethod: 'BANK_TRANSFER', balanceBefore: 143_390_000, balanceAfter: 131_450_000, completedAt: '2026-09-08T10:03:00Z'},
    {id: 'acc-tx-008', createdAt: '2026-09-15T11:00:00Z', type: 'DEPOSIT', amount: 20_000_000, fee: 0, status: 'COMPLETED', reference: 'NAP-20260915-001', description: 'Chuyển khoản từ NH Techcombank', counterparty: 'Techcombank', paymentMethod: 'BANK_TRANSFER', balanceBefore: 131_450_000, balanceAfter: 151_450_000, completedAt: '2026-09-15T11:02:00Z'},
    {id: 'acc-tx-009', createdAt: '2026-09-20T00:00:00Z', type: 'DIVIDEND', amount: 3_500_000, fee: 0, status: 'COMPLETED', reference: 'DIV-20260920-001', description: 'Cổ tức VNM', counterparty: 'VNM', paymentMethod: 'BANK_TRANSFER', balanceBefore: 151_450_000, balanceAfter: 154_950_000, completedAt: '2026-09-20T00:00:00Z'},
    {id: 'acc-tx-010', createdAt: '2026-09-25T10:05:00Z', type: 'TRADE', amount: 5_000_000, fee: 50_000, status: 'COMPLETED', reference: 'TRD-20260925-001', description: 'Mua cổ phiếu VNM', counterparty: 'VNM', paymentMethod: 'BANK_TRANSFER', balanceBefore: 154_950_000, balanceAfter: 150_000_000, completedAt: '2026-09-25T10:05:00Z'},
    {id: 'acc-tx-011', createdAt: '2026-09-28T14:00:00Z', type: 'WITHDRAW', amount: 12_000_000, fee: 10_000, status: 'PENDING', reference: 'WIT-20260928-001', description: 'Thanh toán cho Cty ABC', counterparty: 'Cty TNHH ABC', paymentMethod: 'BANK_TRANSFER', balanceBefore: 150_000_000, balanceAfter: 150_000_000, completedAt: null},
    {id: 'acc-tx-012', createdAt: '2026-09-29T09:20:00Z', type: 'WITHDRAW', amount: 6_000_000, fee: 15_000, status: 'FAILED', reference: 'WIT-20260929-001', description: 'Thanh toán NCC-C — sai thông tin thụ hưởng', counterparty: 'NCC-C', paymentMethod: 'BANK_TRANSFER', balanceBefore: 150_000_000, balanceAfter: 150_000_000, completedAt: null},
    {id: 'acc-tx-013', createdAt: '2026-09-30T09:30:00Z', type: 'DEPOSIT', amount: 50_000_000, fee: 0, status: 'COMPLETED', reference: 'NAP-20260930-001', description: 'Chuyển khoản từ NH Vietcombank', counterparty: 'Vietcombank', paymentMethod: 'BANK_TRANSFER', balanceBefore: 150_000_000, balanceAfter: 200_000_000, completedAt: '2026-09-30T09:32:00Z'},
];

const ACC002_REG = defineScreenRegistration({
    path: 'acc/002/a',
    layout: {screenTitle: 'ACC 002'},
});

// ============ ViewModel ============

@Bean(ACC002_REG)
export class Acc002A extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string | null>(null);

    readonly accountId = ref('acc-001');
    readonly periodId = ref(DEFAULT_PERIOD_ID);

    readonly rawAccount = ref<AccountSummary>({...ACCOUNT_FIXTURE});
    readonly rawTransactions = ref<RawTransaction[]>(LOCKED_V2.map((r) => ({...r})));

    readonly activeTab = ref<AccountTabId>('ALL');

    // ---- filter (Z-AUX) ----
    readonly filterType = ref<TransactionType | 'ALL'>('ALL');
    readonly filterStatus = ref<TransactionStatus | 'ALL'>('ALL');
    readonly filterSearch = ref('');

    readonly appliedFilters = ref<TransactionFilters>({
        periodId: DEFAULT_PERIOD_ID,
        type: 'ALL',
        status: 'ALL',
        search: '',
    });

    // ---- pagination / sort ----
    readonly currentPage = ref(1);
    readonly pageSize = ref(DEFAULT_PAGE_SIZE);
    readonly sortOrder = ref<'asc' | 'desc'>('desc');

    /** Hook test — bật để mock BE trả lỗi. */
    readonly failMode = ref(false);

    /** Id giao dịch vừa chọn (mở ACC-102) — phục vụ test. */
    selectedTransactionId: string | null = null;

    /** Modal gần nhất — phục vụ test BR-ACC002-013. */
    lastModal: 'acc/002/b' | 'acc/002/c' | null = null;

    /** Điều hướng gần nhất — phục vụ test BR-ACC002-014. */
    lastNavigation: string | null = null;

    /** Kết quả lần export gần nhất — phục vụ test BR-ACC002-011. */
    exportResult: boolean | null = null;

    /** Số lần gọi BE trong phiên. */
    readonly fetchCount = ref(0);

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');
    readonly isEmpty = computed(() => this.state.value === 'EMPTY');

    readonly statusLabel = computed(() => (this.isLoading.value ? ACC002_MSG.loading : ''));

    readonly tabOptions = computed(() => TAB_OPTIONS.map((t) => ({id: t.id, label: t.label})));

    readonly periodOptions = computed<SelectOption[]>(() =>
        PERIOD_IDS.map((p) => ({text: p, value: p})),
    );

    readonly typeOptions = computed<SelectOption[]>(() => [
        {text: ACC002_MSG.all, value: 'ALL'},
        ...TYPE_OPTIONS.map((t) => ({text: t.label, value: t.value})),
    ]);

    readonly statusOptions = computed<SelectOption[]>(() => [
        {text: ACC002_MSG.all, value: 'ALL'},
        ...STATUS_OPTIONS.map((s) => ({text: s.label, value: s.value})),
    ]);

    readonly pageSizeOptions = computed(() => [...PAGE_SIZES]);

    // ---- computed: balance card ----
    /** ALGO-011 mock — balance card là dữ liệu cấp tài khoản (BR-ACC002-001). */
    readonly account = computed<AccountSummary>(() => this.rawAccount.value);

    /** ALGO-001/ALGO-002 tính lại từ giao dịch — kiểm chứng fixture. */
    readonly derivedBalance = computed<DerivedBalance>(() => {
        const rows = this.rawTransactions.value;
        const completed = rows.filter((r) => r.status === 'COMPLETED');

        const total = completed.reduce((sum, r) => {
            const net = this.netAmountOf(r);
            const signed = this.isInflowType(r.type) ? net : -net;
            return sum + signed;
        }, OPENING_BALANCE);

        // ALGO-002: chỉ giao dịch PENDING (SPEC §5.2 không có PROCESSING).
        const pending = rows
            .filter((r) => r.status === 'PENDING' && OUTFLOW_TYPES.includes(r.type))
            .reduce((sum, r) => sum + r.amount, 0);

        return {total, pending, available: total - pending};
    });

    /** BR-ACC002-015 — % hạn mức nạp hôm nay. */
    readonly depositLimitUsage = computed(() => this.limitUsage(this.account.value.todayDepositAmount, this.account.value.dailyDepositLimit));

    /** BR-ACC002-015 — % hạn mức rút hôm nay. */
    readonly withdrawLimitUsage = computed(() => this.limitUsage(this.account.value.todayWithdrawAmount, this.account.value.dailyWithdrawLimit));

    /** Còn lại của hạn mức ngày. */
    readonly depositRemaining = computed(() =>
        Math.max(this.account.value.dailyDepositLimit - this.account.value.todayDepositAmount, 0),
    );
    readonly withdrawRemaining = computed(() =>
        Math.max(this.account.value.dailyWithdrawLimit - this.account.value.todayWithdrawAmount, 0),
    );

    // ---- computed: rows ----
    /** Bảng đã sort + phân trang (SPEC §5 `transactions`). */
    readonly rows = computed<TransactionView[]>(() => {
        const order = this.sortOrder.value === 'asc' ? 1 : -1;
        const list = this.filteredRaw().slice().sort((a, b) => {
            if (a.createdAt === b.createdAt) {
                return a.id.localeCompare(b.id) * order;
            }
            return a.createdAt > b.createdAt ? order : -order;
        });
        return list.map((r) => this.toView(r));
    });

    /** Tổng các dòng đang xem (hiển thị dưới bảng). */
    readonly sumInflow = computed(() =>
        this.filteredRaw()
            .filter((r) => r.status === 'COMPLETED' && this.isInflowType(r.type))
            .reduce((s, r) => s + this.netAmountOf(r), 0),
    );

    readonly sumOutflow = computed(() =>
        this.filteredRaw()
            .filter((r) => r.status === 'COMPLETED' && this.isOutflowType(r.type))
            .reduce((s, r) => s + this.netAmountOf(r), 0),
    );

    readonly netView = computed(() => this.sumInflow.value - this.sumOutflow.value);

    readonly pagination = computed<PaginationDTO>(() => {
        const total = this.rows.value.length;
        const size = this.pageSize.value;
        const totalPages = Math.max(Math.ceil(total / size), 1);
        const current = Math.min(Math.max(this.currentPage.value, 1), totalPages);
        return {current, pageSize: size, total, totalPages};
    });

    readonly pagedRows = computed<TransactionView[]>(() => {
        const {current, pageSize} = this.pagination.value;
        const start = (current - 1) * pageSize;
        return this.rows.value.slice(start, start + pageSize);
    });

    readonly hasPrevPage = computed(() => this.pagination.value.current > 1);
    readonly hasNextPage = computed(() => this.pagination.value.current < this.pagination.value.totalPages);
    readonly showPagination = computed(() => this.pagination.value.totalPages > 1);

    /** Có filter đang chọn trên form (BR-ACC002-005). */
    readonly hasDraftFilter = computed(
        () =>
            this.filterType.value !== 'ALL' ||
            this.filterStatus.value !== 'ALL' ||
            this.filterSearch.value.trim() !== '',
    );

    readonly hasAppliedFilter = computed(() => {
        const f = this.appliedFilters.value;
        return f.type !== 'ALL' || f.status !== 'ALL' || f.search.trim() !== '';
    });

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    /** Nạp `AccountSummary` + `Transaction[]` (SPEC §7.3). */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            await this.fetchAccount();
            this.currentPage.value = 1;
            this.state.value = this.rows.value.length === 0 ? 'EMPTY' : 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC002_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    /** SPEC §6 `refresh` — giữ nguyên kỳ/filter/tab (BR-ACC002-012). */
    async onRefresh(): Promise<void> {
        if (this.isLoading.value) {
            return;
        }
        await this.loadData();
    }

    /** SPEC §6 `periodFilter` — đổi kỳ rồi tải lại. */
    async onPeriodChange(raw: unknown): Promise<void> {
        const next = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_PERIOD_ID;
        if (next === this.appliedFilters.value.periodId && next === this.periodId.value) {
            return;
        }
        this.periodId.value = next;
        this.appliedFilters.value = {...this.appliedFilters.value, periodId: next};
        this.currentPage.value = 1;
        await this.loadData();
    }

    // ---- tab ----
    /** BR-ACC002-004 — đổi tab không gọi BE. */
    setTab(tab: AccountTabId): void {
        this.activeTab.value = tab;
    }

    // ---- filter ----
    setFilterType(raw: unknown): void {
        this.filterType.value = this.pickType(raw);
    }

    setFilterStatus(raw: unknown): void {
        this.filterStatus.value = this.pickStatus(raw);
    }

    setFilterSearch(raw: unknown): void {
        this.filterSearch.value = typeof raw === 'string' ? raw : '';
    }

    /** SPEC §6 `filterApply` — chặn khi không có filter nào (BR-ACC002-005). */
    applyFilters(): void {
        if (!this.hasDraftFilter.value) {
            return;
        }

        this.appliedFilters.value = {
            periodId: this.periodId.value,
            type: this.filterType.value,
            status: this.filterStatus.value,
            search: this.filterSearch.value.trim(),
        };
        this.errorMessage.value = null;
        this.currentPage.value = 1;
        this.state.value = this.rows.value.length === 0 ? 'EMPTY' : 'LOADED';
    }

    /** SPEC §6 `filterClear` — reset về kỳ mặc định (BR-ACC002-007). */
    clearFilters(): void {
        this.filterType.value = 'ALL';
        this.filterStatus.value = 'ALL';
        this.filterSearch.value = '';
        this.periodId.value = DEFAULT_PERIOD_ID;
        this.appliedFilters.value = {
            periodId: DEFAULT_PERIOD_ID,
            type: 'ALL',
            status: 'ALL',
            search: '',
        };
        this.errorMessage.value = null;
        this.currentPage.value = 1;
        this.state.value = this.rows.value.length === 0 ? 'EMPTY' : 'LOADED';
    }

    /** Lọc nhanh khi click tab (tab đã lọc; filter form giữ nguyên). */
    setTabFilter(type: TransactionType | 'ALL'): void {
        this.activeTab.value =
            type === 'DEPOSIT' ? 'DEPOSIT' : type === 'WITHDRAW' ? 'WITHDRAW' : 'ALL';
    }

    // ---- pagination / sort ----
    goToPage(page: number): void {
        const target = Math.trunc(page);
        if (!Number.isFinite(target)) {
            return;
        }
        const {totalPages} = this.pagination.value;
        this.currentPage.value = Math.min(Math.max(target, 1), totalPages);
    }

    prevPage(): void {
        this.goToPage(this.pagination.value.current - 1);
    }

    nextPage(): void {
        this.goToPage(this.pagination.value.current + 1);
    }

    /** BR-ACC002-008 — đổi pageSize về trang 1. */
    changePageSize(size: number): void {
        if (!PAGE_SIZES.includes(size)) {
            return;
        }
        this.pageSize.value = size;
        this.currentPage.value = 1;
    }

    /** BR-ACC002-009 — sort ngày asc/desc. */
    toggleSort(): void {
        this.sortOrder.value = this.sortOrder.value === 'desc' ? 'asc' : 'desc';
    }

    // ---- actions ----
    /** SPEC §6 `deposit` — mở modal ACC-002b (BR-ACC002-013). */
    openDeposit(): void {
        if (this.isLoading.value) {
            return;
        }
        this.lastModal = 'acc/002/b';
    }

    /** SPEC §6 `withdraw` — mở modal ACC-002c (BR-ACC002-013). */
    openWithdraw(): void {
        if (this.isLoading.value) {
            return;
        }
        this.lastModal = 'acc/002/c';
    }

    /** SPEC §6 `rowClick` — mở ACC-102 (BR-ACC002-014). */
    selectTransaction(transactionId: string): void {
        const hit = this.rows.value.some((r) => r.id === transactionId);
        if (!hit) {
            return;
        }
        this.selectedTransactionId = transactionId;
        this.lastNavigation = `acc/102/a?transactionId=${transactionId}`;
    }

    /** SPEC §6 `navBack` — về ACC-001a. */
    onBack(): void {
        this.lastNavigation = 'acc/001/a';
    }

    /** SPEC §6 `export` — BR-ACC002-011. */
    async onExport(): Promise<void> {
        if (!this.isLoaded.value && !this.isEmpty.value) {
            return;
        }

        this.errorMessage.value = null;
        try {
            const ok = await this.exportTransactions();
            this.exportResult = ok;
            this.errorMessage.value = ok ? null : ACC002_MSG.exportFail;
        } catch {
            this.exportResult = false;
            this.errorMessage.value = ACC002_MSG.error;
        }
    }

    // ---- helpers ----
    typeLabelOf(type: TransactionType): string {
        const hit = TYPE_OPTIONS.find((t) => t.value === type);
        return hit ? hit.label : type;
    }

    statusLabelOf(status: TransactionStatus): string {
        const hit = STATUS_OPTIONS.find((s) => s.value === status);
        return hit ? hit.label : status;
    }

    statusClassOf(status: TransactionStatus): string {
        if (status === 'COMPLETED') {
            return 'acc002-badge--ok';
        }
        if (status === 'PENDING') {
            return 'acc002-badge--warn';
        }
        return 'acc002-badge--error';
    }

    accountTypeLabelOf(type: AccountType): string {
        const hit = ACCOUNT_TYPE_OPTIONS.find((t) => t.value === type);
        return hit ? hit.label : type;
    }

    paymentMethodLabelOf(method: PaymentMethod): string {
        return method === 'CARD' ? ACC002_MSG.methodCard : ACC002_MSG.methodBankTransfer;
    }

    /** Tiền vào → xanh, tiền ra → đỏ (SPEC §4.3 behavior). */
    amountClassOf(row: TransactionView): string {
        return row.isInflow ? 'acc002-num--in' : 'acc002-num--out';
    }

    /** `+15.000.000 ₫` / `-10.000.000 ₫`. */
    formatSigned(row: TransactionView): string {
        return `${row.isInflow ? '+' : '-'}${this.formatMoney(Math.abs(row.netAmount))}`;
    }

    formatMoney(amount: number): string {
        return `${Math.round(amount).toLocaleString('vi-VN')} ₫`;
    }

    /** dd/MM/yyyy. */
    formatDate(iso: string): string {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        return `${this.pad(d.getDate())}/${this.pad(d.getMonth() + 1)}/${d.getFullYear()}`;
    }

    /** dd/MM/yyyy HH:mm — cột chi tiết lịch sử. */
    formatDateTime(iso: string): string {
        if (iso === '') {
            return '—';
        }
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        return `${this.formatDate(iso)} ${this.pad(d.getHours())}:${this.pad(d.getMinutes())}`;
    }

    pageLabel(): string {
        const {current, totalPages, total} = this.pagination.value;
        return `${current}/${totalPages} · ${total} ${ACC002_MSG.rowCount}`;
    }

    // ---- internals ----
    private pad(n: number): string {
        return String(n).padStart(2, '0');
    }

    private limitUsage(used: number, limit: number): number {
        if (limit <= 0) {
            return 0;
        }
        return Math.min(Math.round((used / limit) * 100), 100);
    }

    private isInflowType(type: TransactionType): boolean {
        return INFLOW_TYPES.includes(type);
    }

    /** Số tiền thực ghi sổ = amount − fee (ALGO-003: phí trừ vào số thực nhận). */
    private netAmountOf(r: RawTransaction): number {
        return r.amount - r.fee;
    }

    private isOutflowType(type: TransactionType): boolean {
        return OUTFLOW_TYPES.includes(type);
    }

    private pickType(raw: unknown): TransactionType | 'ALL' {
        return typeof raw === 'string' && TYPE_OPTIONS.some((t) => t.value === raw)
            ? (raw as TransactionType)
            : 'ALL';
    }

    private pickStatus(raw: unknown): TransactionStatus | 'ALL' {
        return typeof raw === 'string' && STATUS_OPTIONS.some((s) => s.value === raw)
            ? (raw as TransactionStatus)
            : 'ALL';
    }

    /** Kỳ của một mốc thời gian ISO (`2026-09-30…` → `Q3-2026`). */
    private periodOf(iso: string): string {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '';
        }
        return `Q${Math.floor(d.getMonth() / 3) + 1}-${d.getFullYear()}`;
    }

    /** BR-ACC002-004/005/006 — tab + filter đã áp dụng. */
    private filteredRaw(): RawTransaction[] {
        const f = this.appliedFilters.value;
        const needle = f.search.trim().toLowerCase();

        return this.rawTransactions.value.filter((r) => {
            if (f.periodId !== '' && this.periodOf(r.createdAt) !== f.periodId) {
                return false;
            }
            if (this.activeTab.value === 'DEPOSIT' && r.type !== 'DEPOSIT') {
                return false;
            }
            if (this.activeTab.value === 'WITHDRAW' && r.type !== 'WITHDRAW') {
                return false;
            }
            if (this.activeTab.value === 'HISTORY' && r.status !== 'COMPLETED') {
                return false;
            }
            if (f.type !== 'ALL' && r.type !== f.type) {
                return false;
            }
            if (f.status !== 'ALL' && r.status !== f.status) {
                return false;
            }
            if (needle !== '') {
                const hay = `${r.reference} ${r.counterparty} ${r.description}`.toLowerCase();
                if (!hay.includes(needle)) {
                    return false;
                }
            }
            return true;
        });
    }

    /** BR-ACC002-010 — PENDING hiển thị số dư dự kiến. */
    private toView(r: RawTransaction): TransactionView {
        const isInflow = this.isInflowType(r.type);
        const net = this.netAmountOf(r);
        const projected =
            r.status === 'PENDING' ? r.balanceBefore + (isInflow ? net : -net) : r.balanceAfter;

        return {
            id: r.id,
            date: r.createdAt,
            type: r.type,
            typeLabel: this.typeLabelOf(r.type),
            amount: r.amount,
            fee: r.fee,
            netAmount: net,
            status: r.status,
            statusLabel: this.statusLabelOf(r.status),
            statusClass: this.statusClassOf(r.status),
            reference: r.reference,
            description: r.description,
            counterparty: r.counterparty,
            paymentMethod: r.paymentMethod,
            paymentMethodLabel: this.paymentMethodLabelOf(r.paymentMethod),
            isInflow,
            isPending: r.status === 'PENDING',
            balanceBefore: r.balanceBefore,
            balanceAfter: projected,
            completedAt: r.completedAt === null ? '' : r.completedAt,
        };
    }

    /**
     * Fetch account summary + transactions từ backend (ACC-002).
     * Endpoints: POST /webapi/ctx/ffr/cashflow/accounts/{id} + /transactions
     */
    private async fetchAccount(): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        this.fetchCount.value += 1;

        // Test hook: throw error when failMode is true
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }

        // Mock data (keep for now) — use LOCKED_V2 fixture
        this.rawAccount.value = {...ACCOUNT_FIXTURE};
        this.rawTransactions.value = LOCKED_V2.map((r) => ({...r}));

        // TODO: Implement real HTTP call when Django endpoint is ready
        // const accountId = this.accountId.value.trim() || 'ACC001';
        // const [summaryRes, txnsRes] = await Promise.all([
        //     fetch(`/webapi/ctx/ffr/cashflow/accounts/${accountId}`, {
        //         method: 'POST',
        //         headers: {'Content-Type': 'application/json'},
        //         body: JSON.stringify({}),
        //     }),
        //     fetch(`/webapi/ctx/ffr/cashflow/accounts/${accountId}/transactions`, {
        //         method: 'POST',
        //         headers: {'Content-Type': 'application/json'},
        //         body: JSON.stringify({tab: this.activeTab.value}),
        //     }),
        // ]);
        // if (!summaryRes.ok || !txnsRes.ok) throw new Error('Failed to fetch account');
        // const summary = await summaryRes.json();
        // const txns = await txnsRes.json();
        // this.rawAccount.value = summary;
        // this.rawTransactions.value = txns.transactions || [];
    }

    /**
     * Mock account summary (prototype fixture).
     * TODO: Remove when real BE endpoint is ready.
     */
    private getMockAccountSummary(): any {
        return {
            accountId: this.accountId.value.trim() || 'ACC001',
            accountNumber: '0123456789',
            bankName: 'Vietcombank',
            bankBranch: 'Hội Sở',
            bankCode: 'VCB',
            type: 'MAIN',
            availableBalance: 200500000,
            pendingBalance: 12000000,
            totalBalance: 212500000,
            dailyDepositLimit: 500000000,
            todayDepositAmount: 50000000,
            dailyWithdrawLimit: 200000000,
            todayWithdrawAmount: 30000000,
            updatedAt: new Date().toISOString(),
        };
    }

    /**
     * Mock transactions (prototype fixture — 13 rows).
     * TODO: Remove when real BE endpoint is ready.
     */
    private getMockTransactions(): any[] {
        return [
            {id: 'TXN001', createdAt: '2026-11-15T09:30:00', type: 'DEPOSIT', amount: 50000000, fee: 0, netAmount: 50000000, status: 'COMPLETED', reference: 'NAP-001', description: 'Nạp tiền mặt'},
            {id: 'TXN002', createdAt: '2026-11-15T10:15:00', type: 'WITHDRAW', amount: 10000000, fee: 5000, netAmount: 9995000, status: 'PENDING', reference: 'RUT-001', description: 'Rút tiền ATM'},
            {id: 'TXN003', createdAt: '2026-11-14T14:20:00', type: 'TRADE', amount: 25000000, fee: 25000, netAmount: 24975000, status: 'COMPLETED', reference: 'GD-001', description: 'Mua cổ phiếu VNM'},
            {id: 'TXN004', createdAt: '2026-11-13T11:00:00', type: 'DIVIDEND', amount: 3500000, fee: 0, netAmount: 3500000, status: 'COMPLETED', reference: 'CT-001', description: 'Cổ tức VNM'},
            {id: 'TXN005', createdAt: '2026-11-12T16:45:00', type: 'FEE', amount: 50000, fee: 0, netAmount: 50000, status: 'COMPLETED', reference: 'PHI-001', description: 'Phí quản lý tài khoản'},
            {id: 'TXN006', createdAt: '2026-11-11T08:30:00', type: 'DEPOSIT', amount: 75000000, fee: 0, netAmount: 75000000, status: 'COMPLETED', reference: 'NAP-002', description: 'Nạp tiền từ ngân hàng khác'},
            {id: 'TXN007', createdAt: '2026-11-10T13:20:00', type: 'WITHDRAW', amount: 20000000, fee: 10000, netAmount: 19990000, status: 'COMPLETED', reference: 'RUT-002', description: 'Rút tiền mua nhà'},
            {id: 'TXN008', createdAt: '2026-11-09T15:10:00', type: 'INTEREST', amount: 125000, fee: 0, netAmount: 125000, status: 'COMPLETED', reference: 'LH-001', description: 'Lãi tiết kiệm'},
            {id: 'TXN009', createdAt: '2026-11-08T10:00:00', type: 'TRADE', amount: 30000000, fee: 30000, netAmount: 29970000, status: 'COMPLETED', reference: 'GD-002', description: 'Bán cổ phiếu HPG'},
            {id: 'TXN010', createdAt: '2026-11-07T09:45:00', type: 'DEPOSIT', amount: 40000000, fee: 0, netAmount: 40000000, status: 'COMPLETED', reference: 'NAP-003', description: 'Nạp tiền bán hàng'},
            {id: 'TXN011', createdAt: '2026-11-06T14:30:00', type: 'WITHDRAW', amount: 15000000, fee: 7500, netAmount: 14992500, status: 'FAILED', reference: 'RUT-003', description: 'Rút tiền (thất bại)'},
            {id: 'TXN012', createdAt: '2026-11-05T11:20:00', type: 'FEE', amount: 100000, fee: 0, netAmount: 100000, status: 'COMPLETED', reference: 'PHI-002', description: 'Phí chuyển tiền'},
            {id: 'TXN013', createdAt: '2026-11-04T16:00:00', type: 'DEPOSIT', amount: 60000000, fee: 0, netAmount: 60000000, status: 'COMPLETED', reference: 'NAP-004', description: 'Nạp tiền đầu tư'},
        ];
    }

    /**
     * Export transactions (ACC-002).
     * TODO: Implement real export endpoint when BE is ready.
     */
    private async exportTransactions(): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));

        // Validate accountId không rỗng
        if (!this.accountId.value.trim()) {
            return false;
        }

        // TODO: Implement real export endpoint
        // const response = await fetch(`/webapi/ctx/ffr/cashflow/accounts/${this.accountId.value}/export`, {
        //     method: 'POST',
        //     headers: {'Content-Type': 'application/json'},
        // });
        // return response.ok;

        return true;
    }
}