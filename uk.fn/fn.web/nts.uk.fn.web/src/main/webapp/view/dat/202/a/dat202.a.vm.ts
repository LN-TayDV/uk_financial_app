/**
 * DAT 202 — A: Trạng thái làm mới dữ liệu (Refresh Status)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT202_A')`).
 * Prototype `.claude/screens/prototype/src/views/dat/202/a/dat202.vm.ts` là màn
 * "Công thức FKB" — không liên quan SPEC §4, nên port bám SPEC.
 *
 * Xem trạng thái tác vụ làm mới dữ liệu: tiến độ, thành công/thất bại, thời gian
 * thực hiện và log (SPEC §1/§4 SDL-A T2 — Detail + Tabs).
 *
 * Backend: mock — SPEC §7 yêu cầu `GET /data/refresh/{id}` và
 * `POST /data/refresh/{id}/run`; chưa tồn tại (GAP-DAT202-01).
 *
 * Business rule (SPEC §10 là placeholder nên bộ BR dưới đây là local, chốt theo §4–§9):
 *   - BR-DAT202-001 — `refreshJobId` không có trong store → EMPTY (§8).
 *   - BR-DAT202-002 — `progressPct ∈ [0,100]`; PENDING → 0, COMPLETED → 100.
 *   - BR-DAT202-003 — `status` thuộc enum; FAILED phải có ít nhất 1 dòng log lỗi.
 *   - BR-DAT202-004 — làm mới lại chỉ khi LOADED; tạo lượt mới, chặn double-submit.
 *   - BR-DAT202-005 — xem log chỉ khi `logs` không rỗng.
 *   - BR-DAT202-006 — đổi tab không gọi BE, không đổi state.
 *   - BR-DAT202-007 — `thoiGianKetThuc ≥ thoiGianBatDau`; RUNNING/PENDING chưa có.
 *
 * Khác SPEC §5: `TrangThai` ghi "Dropdown" nhưng slot sheet (§4.4) không có control
 * trạng thái và màn là detail chỉ đọc → render badge, không render dropdown.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'REFRESHING' | 'ERROR';

/** Tab Z-WORK — SPEC §4.2. */
export type RefreshTabId = 'OVERVIEW' | 'PROGRESS' | 'LOGS';

/** `RefreshJobDTO.status` (SPEC §7.2). */
export type RefreshJobStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';

/** `RefreshJobDTO` (SPEC §7.2). */
export interface RefreshJobDTO {
    code: string;
    status: RefreshJobStatus;
    startedAt: string;
    finishedAt?: string;
    logUrl?: string;
    /** Nguồn dữ liệu được làm mới. */
    maNguon: string;
    /** Tổng số dòng đã xử lý — đầu vào `progressPct`. */
    soDong: number;
    soDongDaXuLy: number;
    soDongLoi: number;
    /** Dòng log — phục vụ tab Logs. */
    logs: string[];
    /** Thông điệp lỗi khi FAILED. */
    thongBaoLoi?: string;
}

/** `RefreshJobRequest` (SPEC §7.1) — `requiredParams: refreshJobId`. */
export interface RefreshJobRequest {
    refreshJobId: string;
}

// ============ Constants ============

export const DAT202_MSG = {
    title: 'DAT202A_1',
    back: 'DAT202A_2',
    refreshAgain: 'DAT202A_3',
    viewLog: 'DAT202A_4',
    tabOverview: 'DAT202A_5',
    tabProgress: 'DAT202A_6',
    tabLogs: 'DAT202A_7',
    maNv: 'DAT202A_8',
    trangThai: 'DAT202A_9',
    thoiGianBatDau: 'DAT202A_10',
    thoiGianKetThuc: 'DAT202A_11',
    loading: 'DAT202A_12',
    refreshOk: 'DAT202A_13',
    refreshFail: 'DAT202A_14',
    empty: 'DAT202A_15',
    retry: 'DAT202A_16',
    error: 'DAT202A_17',
    source: 'DAT202A_18',
    soDong: 'DAT202A_19',
    soDongDaXuLy: 'DAT202A_20',
    soDongLoi: 'DAT202A_21',
    progressTitle: 'DAT202A_22',
    logsTitle: 'DAT202A_23',
    overviewTitle: 'DAT202A_24',
    statusPending: 'DAT202A_25',
    statusRunning: 'DAT202A_26',
    statusCompleted: 'DAT202A_27',
    statusFailed: 'DAT202A_28',
    running: 'DAT202A_29',
    noLog: 'DAT202A_30',
    thoiLuong: 'DAT202A_31',
    logUrl: 'DAT202A_32',
    notAvailable: 'DAT202A_33',
    loiThongBao: 'DAT202A_34',
    minutes: 'DAT202A_35',
} as const;

export const TABS: readonly {id: RefreshTabId; label: string}[] = [
    {id: 'OVERVIEW', label: DAT202_MSG.tabOverview},
    {id: 'PROGRESS', label: DAT202_MSG.tabProgress},
    {id: 'LOGS', label: DAT202_MSG.tabLogs},
];

export const REFRESH_STATUSES: readonly RefreshJobStatus[] = [
    'PENDING',
    'RUNNING',
    'COMPLETED',
    'FAILED',
];

/** Mock store — thay bằng `GET /data/refresh/{id}` (GAP-DAT202-01). */
const REFRESH_STORE: Readonly<Record<string, RefreshJobDTO>> = {
    'REF-202': {
        code: 'REF-202',
        status: 'COMPLETED',
        startedAt: '2026-11-10T08:00:00Z',
        finishedAt: '2026-11-10T08:15:00Z',
        logUrl: '/logs/refresh/REF-202.log',
        maNguon: 'ALL',
        soDong: 24_000,
        soDongDaXuLy: 24_000,
        soDongLoi: 0,
        logs: [
            '08:00:01 Bắt đầu làm mới dữ liệu (nguồn: ALL).',
            '08:03:12 Đã nạp 8.000 dòng BCTC.',
            '08:07:45 Đã nạp 9.500 dòng BANK.',
            '08:11:30 Đã nạp 6.500 dòng AR/AP.',
            '08:15:00 Hoàn tất: 24.000 dòng, 0 lỗi.',
        ],
    },
    'REF-203': {
        code: 'REF-203',
        status: 'FAILED',
        startedAt: '2026-11-11T08:00:00Z',
        finishedAt: '2026-11-11T08:04:00Z',
        logUrl: '/logs/refresh/REF-203.log',
        maNguon: 'BANK',
        soDong: 12_000,
        soDongDaXuLy: 4_200,
        soDongLoi: 312,
        thongBaoLoi: 'Không kết nối được API ngân hàng (timeout 30s).',
        logs: [
            '08:00:01 Bắt đầu làm mới dữ liệu (nguồn: BANK).',
            '08:02:10 Đã nạp 4.200 dòng, gặp 312 dòng lỗi định dạng.',
            '08:04:00 Thất bại: timeout khi gọi API ngân hàng.',
        ],
    },
    'REF-204': {
        code: 'REF-204',
        status: 'RUNNING',
        startedAt: '2026-11-14T01:00:00Z',
        maNguon: 'BCTC',
        soDong: 10_000,
        soDongDaXuLy: 4_500,
        soDongLoi: 0,
        logs: [],
    },
    'REF-205': {
        code: 'REF-205',
        status: 'PENDING',
        startedAt: '2026-11-14T02:00:00Z',
        maNguon: 'ARAP',
        soDong: 6_000,
        soDongDaXuLy: 0,
        soDongLoi: 0,
        logs: [],
    },
};

const DAT202_REG = defineScreenRegistration({
    path: 'dat/202/a',
    layout: {screenTitle: 'DAT 202'},
});

// ============ ViewModel ============

@Bean(DAT202_REG)
export class Dat202A extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string | null>(null);

    /** `requiredParams: refreshJobId` (SPEC §3.2). */
    readonly refreshJobId = ref('REF-202');

    readonly job = ref<RefreshJobDTO | null>(null);
    readonly activeTab = ref<RefreshTabId>('OVERVIEW');

    /** Hook test — bật để mock BE trả lỗi (screen chưa có HTTP thật). */
    readonly failMode = ref(false);

    /** Kết quả lần làm mới lại gần nhất — phục vụ test. */
    runResult: boolean | null = null;

    /** Số lượt làm mới đã chạy trong phiên — phục vụ test/BR-DAT202-004. */
    readonly runCount = ref(0);

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isRefreshing = computed(() => this.state.value === 'REFRESHING');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');
    readonly isBusy = computed(() => this.isLoading.value || this.isRefreshing.value);

    /** BR-DAT202-001 — LOADED nhưng không có tác vụ. */
    readonly isEmpty = computed(() => this.isLoaded.value && this.job.value === null);

    readonly tabOptions = computed(() => TABS.map((t) => ({id: t.id, label: t.label})));

    // ---- computed: tiến độ (BR-DAT202-002) ----
    readonly progressPct = computed(() => {
        const j = this.job.value;
        if (j === null) {
            return 0;
        }
        if (j.status === 'COMPLETED') {
            return 100;
        }
        if (j.status === 'PENDING') {
            return 0;
        }
        if (j.soDong === 0) {
            return 0;
        }
        const pct = (j.soDongDaXuLy / j.soDong) * 100;
        return Math.min(Math.max(pct, 0), 100);
    });

    readonly progressLabel = computed(() => `${this.progressPct.value.toFixed(1)}%`);

    /** BR-DAT202-007 — thời lượng xử lý; RUNNING/PENDING chưa có. */
    readonly durationLabel = computed(() => {
        const j = this.job.value;
        if (j === null || j.finishedAt === undefined) {
            return DAT202_MSG.notAvailable;
        }
        const from = new Date(j.startedAt).getTime();
        const to = new Date(j.finishedAt).getTime();
        if (Number.isNaN(from) || Number.isNaN(to) || to < from) {
            return DAT202_MSG.notAvailable;
        }
        const minutes = Math.round((to - from) / 60_000);
        return `${minutes} ${DAT202_MSG.minutes}`;
    });

    readonly logs = computed(() => this.job.value?.logs ?? []);

    /** BR-DAT202-005 — chỉ xem log khi có log. */
    readonly canViewLog = computed(
        () => this.isLoaded.value && this.job.value !== null && this.logs.value.length > 0,
    );

    /** BR-DAT202-004 — chỉ chạy lại khi LOADED và có tác vụ (EMPTY thì không có gì để chạy). */
    readonly canRefreshAgain = computed(() => this.isLoaded.value && this.job.value !== null);

    readonly statusLabel = computed(() =>
        this.isRefreshing.value ? DAT202_MSG.running : this.isLoading.value ? DAT202_MSG.loading : '',
    );

    readonly certClass = computed(() => {
        const j = this.job.value;
        if (j === null) {
            return 'cert--draft';
        }
        return j.status === 'COMPLETED' && j.soDongLoi === 0 ? 'cert--certified' : 'cert--draft';
    });

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            const dto = await this.fetchJob(this.refreshJobId.value);
            this.job.value = dto;
            this.activeTab.value = 'OVERVIEW';
            this.state.value = 'LOADED';
        } catch {
            this.job.value = null;
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT202_MSG.error;
        }
    }

    /** BR-DAT202-001 — retry sau ERROR. */
    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- tabs ----
    /** BR-DAT202-006 — đổi tab không gọi BE, không đổi state. */
    setTab(tab: RefreshTabId): void {
        this.activeTab.value = tab;
    }

    openJob(refreshJobId: string): void {
        this.refreshJobId.value = refreshJobId;
        void this.loadData();
    }

    // ---- actions ----
    /**
     * SPEC §6 — Làm mới lại (Z-CMD PRI).
     * BR-DAT202-004: tạo lượt mới (code `-R<n>`), reset tiến độ, chặn double-submit.
     */
    async onRefreshAgain(): Promise<void> {
        if (!this.canRefreshAgain.value) {
            return;
        }

        const base = this.refreshJobId.value;
        this.state.value = 'REFRESHING';
        this.errorMessage.value = null;

        try {
            const next = await this.runRefresh(base);
            this.runResult = next;
            this.runCount.value += 1;
            if (next) {
                this.job.value = {
                    ...this.nextJobSnapshot(),
                    code: `${base}-R${this.runCount.value}`,
                    status: 'COMPLETED',
                    startedAt: new Date().toISOString(),
                    finishedAt: new Date().toISOString(),
                    soDongDaXuLy: this.job.value?.soDong ?? 0,
                    soDongLoi: 0,
                    logs: [...this.logs.value, `${this.formatTime(new Date())} Làm mới lại thành công.`],
                };
            }
            this.state.value = 'LOADED';
        } catch {
            this.runResult = false;
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT202_MSG.refreshFail;
        }
    }

    /** SPEC §6 — Xem log (Z-CMD SEC). */
    onViewLog(): void {
        if (!this.canViewLog.value || this.job.value === null) {
            return;
        }
        this.lastNavigation = `log:${this.job.value.logUrl ?? this.job.value.code}`;
    }

    /** SPEC §6 — Quay lại DAT-001. */
    onBack(): void {
        this.lastNavigation = 'dat/001/a';
    }

    // ---- helpers ----
    statusLabelOf(status: RefreshJobStatus): string {
        if (status === 'RUNNING') {
            return DAT202_MSG.statusRunning;
        }
        if (status === 'COMPLETED') {
            return DAT202_MSG.statusCompleted;
        }
        if (status === 'FAILED') {
            return DAT202_MSG.statusFailed;
        }
        return DAT202_MSG.statusPending;
    }

    statusClassOf(status: RefreshJobStatus): string {
        if (status === 'COMPLETED') {
            return 'dat202-badge--ok';
        }
        if (status === 'FAILED') {
            return 'dat202-badge--error';
        }
        if (status === 'RUNNING') {
            return 'dat202-badge--run';
        }
        return 'dat202-badge--outline';
    }

    /** dd/MM/yyyy HH:mm. */
    formatDateTime(iso: string): string {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        return `${this.pad(d.getDate())}/${this.pad(d.getMonth() + 1)}/${d.getFullYear()} ${this.pad(d.getHours())}:${this.pad(d.getMinutes())}`;
    }

    formatNumber(value: number): string {
        return value.toLocaleString('vi-VN');
    }

    /** BR-DAT202-003 — FAILED phải có log. */
    hasFailureLog(): boolean {
        const j = this.job.value;
        return j !== null && j.status === 'FAILED' && this.logs.value.length > 0;
    }

    // ---- internals ----
    private pad(n: number): string {
        return String(n).padStart(2, '0');
    }

    private formatTime(date: Date): string {
        return `${this.pad(date.getHours())}:${this.pad(date.getMinutes())}:${this.pad(date.getSeconds())}`;
    }

    private nextJobSnapshot(): RefreshJobDTO {
        const j = this.job.value;
        if (j === null) {
            return {
                code: '',
                status: 'PENDING',
                startedAt: '',
                maNguon: 'ALL',
                soDong: 0,
                soDongDaXuLy: 0,
                soDongLoi: 0,
                logs: [],
            };
        }
        return {...j, logs: [...j.logs]};
    }

    /**
     * Mock — prototype không có API thật.
     * TODO(BE): `GET /data/refresh/{id}` (GAP-DAT202-01).
     */
    private async fetchJob(refreshJobId: string): Promise<RefreshJobDTO | null> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }
        const hit = REFRESH_STORE[refreshJobId];
        if (hit === undefined) {
            return null;
        }
        return {...hit, logs: [...hit.logs]};
    }

    /**
     * Mock — `POST /data/refresh/{id}/run`.
     * TODO(BE): trả job id lượt mới + vị trí theo dõi (GAP-DAT202-01).
     */
    private async runRefresh(refreshJobId: string): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return refreshJobId.trim() !== '';
    }
}