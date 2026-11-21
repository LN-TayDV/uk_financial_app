/**
 * DAT 001 — A: Trung tâm & Ma trận sẵn sàng dữ liệu
 *
 * Port từ `.claude/screens/prototype/src/views/dat/001/a/dat001.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT001_A')`).
 *
 * Màn trả lời: "Kỳ này đã đủ dữ liệu để quyết định pack X chưa?" —
 * ma trận pack × nguồn + việc cần làm + tab lịch sử đa kỳ.
 *
 * Backend: mock — prototype dựng ma trận trong `loadData()`.
 *   SPEC §7 yêu cầu `GET /data/readiness/matrix`, `/history`,
 *   `POST /refresh`, `/publish-draft` — chưa tồn tại (GAP-DAT001-01).
 *
 * Business rule (SPEC §5.2 / domain/design.md §6):
 *   - BR-DAT001-006 — Publish nháp disabled khi có ô LOI.
 *   - BR-DAT001-007 — Chốt số disabled khi có ô THIEU hoặc LOI.
 *   - BR-DAT001-008 — Chốt số được (có confirm) khi chỉ có ô STALE.
 *   - BR-DAT001-009 — Thiếu kỳ trong dải → banner link DATA-06.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'HISTORY'
    | 'REFRESHING'
    | 'PUBLISHING'
    | 'ERROR';

export type PackStatus = 'READY' | 'WARNING' | 'MISSING' | 'ERROR';

export type SourceStatus = 'OK' | 'STALE' | 'MISSING' | 'ERROR';

export type CertificationStatus = 'DRAFT' | 'CERTIFIED';

export type TodoPriority = 'HIGH' | 'MEDIUM' | 'LOW';

export type ActiveTab = 'current' | 'history';

export interface SourceReadinessDTO {
    sourceId: string;
    status: SourceStatus;
    asOf?: string;
    errorCount?: number;
    deepLink?: string;
}

export interface PackReadinessDTO {
    packId: string;
    label: string;
    sources: SourceReadinessDTO[];
    overallStatus: PackStatus;
}

export interface TodoItemDTO {
    action: string;
    priority: TodoPriority;
    deepLink?: string;
}

export interface ReadinessMatrixDTO {
    periodId: string;
    packs: PackReadinessDTO[];
    overallReadyPct: number;
    certificationStatus: CertificationStatus;
    todoList: TodoItemDTO[];
}

export interface ReadinessHistoryDTO {
    periodId: string;
    bctc: boolean;
    arAp: boolean;
    nh: boolean;
    pctReady: number;
}

export interface PublishResult {
    success: boolean;
    certificationId?: string;
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT001_MSG = {
    period: 'DAT001A_1',
    matrix: 'DAT001A_11',
    readyPct: 'DAT001A_13',
    pctReady: 'DAT001A_14',
    todo: 'DAT001A_15',
    certStatus: 'DAT001A_16',
    statusLegend: 'DAT001A_17',
    history: 'DAT001A_18',
    refresh: 'DAT001A_19',
    openSource: 'DAT001A_2',
    loadHistory: 'DAT001A_3',
    publishDraft: 'DAT001A_4',
    certify: 'DAT001A_5',
    downloadTemplate: 'DAT001A_6',
    notConfigured: 'DAT001A_7',
    noData: 'DAT001A_8',
    stale: 'DAT001A_9',
    currentTab: 'DAT001A_10',
    error: 'DAT001A_12',
} as const;

export const DEFAULT_PERIOD = '2026-Q2';

export const ACCOUNTING_STANDARD = 'TT133';

/** Nguồn dữ liệu chuẩn — thứ tự cột ma trận. */
export const SOURCES: readonly string[] = ['BCTC', 'NH', 'AR', 'AP', 'Drivers'];

/** Ngưỡng stale (ngày) theo loại nguồn — domain `DataFreshnessVO`. */
export const STALE_THRESHOLD_DAYS: Readonly<Record<string, number>> = {
    BCTC: 45,
    NH: 30,
    AR: 30,
    AP: 30,
    Drivers: 60,
};

const DAT001_REG = defineScreenRegistration({
    path: 'dat/001/a',
    layout: {screenTitle: 'DAT 001'},
});

// ============ ViewModel ============

@Bean(DAT001_REG)
export class Dat001A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly periodId = ref(DEFAULT_PERIOD);
    readonly accountingStandard = ref(ACCOUNTING_STANDARD);
    readonly activeTab = ref<ActiveTab>('current');
    readonly matrix = ref<ReadinessMatrixDTO | null>(null);
    readonly history = ref<ReadinessHistoryDTO[]>([]);
    readonly errorMessage = ref<string | null>(null);

    /** Kỳ có trong dải mặc định — dùng cho select + kiểm tra lỗ kỳ. */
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

    readonly sources = SOURCES;

    // ---- computed: section flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isHistory = computed(() => this.state.value === 'HISTORY');
    readonly isRefreshing = computed(() => this.state.value === 'REFRESHING');
    readonly isPublishing = computed(() => this.state.value === 'PUBLISHING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isBusy = computed(() => this.isRefreshing.value || this.isPublishing.value);

    // ---- computed: KPI (SPEC §4.2 Z-SUB) ----
    readonly packs = computed<PackReadinessDTO[]>(() => this.matrix.value?.packs ?? []);
    readonly readyCount = computed(() => this.packs.value.filter((p) => p.overallStatus === 'READY').length);
    readonly totalPacks = computed(() => this.packs.value.length);
    readonly overallReadyPct = computed(() => this.matrix.value?.overallReadyPct ?? 0);
    readonly todoList = computed<TodoItemDTO[]>(() => this.matrix.value?.todoList ?? []);
    readonly certificationStatus = computed<CertificationStatus>(
        () => this.matrix.value?.certificationStatus ?? 'DRAFT',
    );
    readonly historyCoverage = computed(() => this.history.value.filter((h) => h.bctc).length);
    readonly historyTotal = computed(() => this.history.value.length);
    readonly missingPeriodCount = computed(
        () => this.history.value.filter((h) => !h.bctc || !h.arAp || !h.nh).length,
    );

    // ---- computed: BR-DAT001-006/007/008 ----
    /** Có ô LOI ở bất kỳ pack nào. */
    readonly hasErrorCell = computed(() => this.packs.value.some((p) => p.overallStatus === 'ERROR'));

    /** BR-DAT001-007 — có ô THIEU hoặc LOI. */
    readonly hasBlockingCell = computed(() =>
        this.packs.value.some((p) => p.overallStatus === 'MISSING' || p.overallStatus === 'ERROR'),
    );

    /** Chỉ có ô STALE (không THIEU/LOI) → BR-DAT001-008 cho chốt kèm confirm. */
    readonly hasStaleOnly = computed(() => {
        const list = this.packs.value;
        return list.length > 0 && !this.hasBlockingCell.value && list.some((p) => p.overallStatus === 'WARNING');
    });

    readonly canPublishDraft = computed(() => !this.hasErrorCell.value && this.packs.value.length > 0);
    readonly canCertify = computed(() => !this.hasBlockingCell.value && this.packs.value.length > 0);

    /** BR-DAT001-009 — banner lỗ kỳ. */
    readonly showMissingPeriodBanner = computed(() => this.isHistory.value && this.missingPeriodCount.value > 0);

    readonly isEmpty = computed(() => !this.isLoading.value && !this.isError.value && this.packs.value.length === 0);

    // ---- options ----
    readonly periodOptions = computed<SelectOption[]>(() =>
        this.periods.map((p) => ({text: p, value: p})),
    );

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
            this.matrix.value = await this.fetchMatrix(this.periodId.value);
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT001_MSG.error;
        }
    }

    async onPeriodChange(raw: unknown): Promise<void> {
        this.periodId.value = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_PERIOD;
        await this.loadData();
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- tabs ----
    setTab(tab: ActiveTab): void {
        if (tab === this.activeTab.value) {
            return;
        }

        this.activeTab.value = tab;

        if (tab === 'history') {
            void this.loadHistory();
        }
    }

    isTabActive(tab: ActiveTab): boolean {
        return this.activeTab.value === tab;
    }

    /** SPEC §9 — tab Lịch sử nạp `ReadinessHistoryDTO[]`. */
    async loadHistory(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            this.history.value = await this.fetchHistory();
            this.activeTab.value = 'history';
            this.state.value = 'HISTORY';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT001_MSG.error;
        }
    }

    // ---- matrix cell ----
    /** Trạng thái một ô pack × nguồn. */
    cellStatus(pack: PackReadinessDTO, sourceId: string): SourceStatus | null {
        return pack.sources.find((s) => s.sourceId === sourceId)?.status ?? null;
    }

    /** Class badge cho một trạng thái ô. */
    cellClass(status: SourceStatus | null): string {
        switch (status) {
            case 'OK':
                return 'dat001-badge--ok';
            case 'STALE':
                return 'dat001-badge--stale';
            case 'ERROR':
                return 'dat001-badge--error';
            case 'MISSING':
                return 'dat001-badge--missing';
            default:
                return 'dat001-badge--empty';
        }
    }

    /** Key i18n của nhãn trạng thái ô. */
    cellLabelKey(status: SourceStatus | null): string {
        switch (status) {
            case 'OK':
                return 'DAT001A_13';
            case 'STALE':
                return 'DAT001A_9';
            case 'ERROR':
                return 'DAT001A_17';
            case 'MISSING':
                return 'DAT001A_17';
            default:
                return 'DAT001A_17';
        }
    }

    /** BR-DAT001-009 — mở nguồn thiếu, deep-link theo cell. */
    openSource(pack: PackReadinessDTO, sourceId: string): void {
        const cell = pack.sources.find((s) => s.sourceId === sourceId);

        if (cell?.deepLink) {
            this.navigate(cell.deepLink);
            return;
        }

        this.navigate(`${DAT001_MSG.openSource}:${pack.packId}/${sourceId}`);
    }

    /** Nút "Nạp / mở nguồn" — mở nguồn thiếu đầu tiên của pack đầu tiên. */
    onOpenSource(): void {
        const pack = this.packs.value[0];

        if (!pack) {
            this.navigate(DAT001_MSG.openSource);
            return;
        }

        this.openSource(pack, pack.sources[0]?.sourceId ?? SOURCES[0]);
    }

    // ---- actions ----
    /** SPEC §4.5 — `POST /data/readiness/refresh`. */
    async onRefresh(): Promise<void> {
        if (this.isBusy.value) {
            return;
        }

        this.state.value = 'REFRESHING';
        this.errorMessage.value = null;

        try {
            this.matrix.value = await this.refreshMatrix(this.periodId.value);
            this.state.value = this.activeTab.value === 'history' ? 'HISTORY' : 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT001_MSG.error;
        }
    }

    /** SPEC §4.5 — `POST /data/publish-draft`. */
    async onPublishDraft(): Promise<void> {
        if (!this.canPublishDraft.value || this.isBusy.value) {
            return;
        }

        this.state.value = 'PUBLISHING';
        this.errorMessage.value = null;

        try {
            const result = await this.publishDraft(this.periodId.value);

            if (result.success && this.matrix.value) {
                this.matrix.value = {...this.matrix.value, certificationStatus: 'CERTIFIED'};
            }

            this.state.value = this.activeTab.value === 'history' ? 'HISTORY' : 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT001_MSG.error;
        }
    }

    /** BR-DAT001-007/008 — chỉ điều hướng khi đủ điều kiện. */
    onCertifyPeriod(): void {
        if (!this.canCertify.value) {
            return;
        }

        this.navigate('MAIN-GOV-01');
    }

    onDownloadTemplate(): void {
        this.navigate('DAT001_TEMPLATE');
    }

    onLoadHistoryBulk(): void {
        this.navigate('DAT-006');
    }

    // ---- helpers ----
    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /**
     * Mock — prototype `loadData()` dựng ma trận cứng.
     * TODO(BE): thay bằng `GET /api/data/readiness/matrix?periodId=`.
     */
    private async fetchMatrix(periodId: string): Promise<ReadinessMatrixDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        return {
            periodId,
            packs: [
                {
                    packId: 'Dupont',
                    label: 'Dupont',
                    overallStatus: 'READY',
                    sources: [
                        {sourceId: 'BCTC', status: 'OK'},
                        {sourceId: 'NH', status: 'STALE'},
                        {sourceId: 'AR', status: 'OK'},
                        {sourceId: 'AP', status: 'OK'},
                        {sourceId: 'Drivers', status: 'OK'},
                    ],
                },
                {
                    packId: 'TS_RANGE',
                    label: 'TS RANGE',
                    overallStatus: 'MISSING',
                    sources: [
                        {sourceId: 'BCTC', status: 'MISSING'},
                        {sourceId: 'NH', status: 'MISSING'},
                        {sourceId: 'AR', status: 'MISSING'},
                        {sourceId: 'AP', status: 'MISSING'},
                        {sourceId: 'Drivers', status: 'MISSING'},
                    ],
                },
                {
                    packId: 'CF-02',
                    label: 'CF-02',
                    overallStatus: 'WARNING',
                    sources: [
                        {sourceId: 'BCTC', status: 'OK'},
                        {sourceId: 'NH', status: 'OK'},
                        {sourceId: 'AR', status: 'OK'},
                        {sourceId: 'AP', status: 'OK'},
                        {sourceId: 'Drivers', status: 'STALE'},
                    ],
                },
            ],
            overallReadyPct: 33,
            certificationStatus: 'DRAFT',
            todoList: [
                {action: 'Nạp BCTC kỳ trước', priority: 'HIGH', deepLink: 'dat/006/a'},
                {action: '[DATA-06] nạp bulk LS', priority: 'MEDIUM', deepLink: 'dat/006/a'},
                {action: '[DATA-05] lịch vay', priority: 'LOW', deepLink: 'dat/005/a'},
            ],
        };
    }

    /**
     * Mock — prototype `loadHistory()`.
     * TODO(BE): thay bằng `GET /api/data/readiness/history?from=&to=&grain=Q`.
     */
    private async fetchHistory(): Promise<ReadinessHistoryDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        return [
            {periodId: '2026-Q1', bctc: true, arAp: true, nh: true, pctReady: 100},
            {periodId: '2025-Q4', bctc: true, arAp: false, nh: true, pctReady: 67},
            {periodId: '2025-Q3', bctc: false, arAp: false, nh: false, pctReady: 0},
        ];
    }

    /**
     * Mock — prototype `refreshMatrix()`.
     * TODO(BE): thay bằng `POST /api/data/readiness/refresh`.
     */
    private async refreshMatrix(periodId: string): Promise<ReadinessMatrixDTO> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        const base = await this.fetchMatrix(periodId);
        return {...base, certificationStatus: this.certificationStatus.value};
    }

    /**
     * Mock — prototype `publishDraft()`.
     * TODO(BE): thay bằng `POST /api/data/publish-draft?periodId=`.
     */
    private async publishDraft(periodId: string): Promise<PublishResult> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        if (this.hasErrorCell.value) {
            throw new Error('BR-DAT001-006');
        }

        return {success: true, certificationId: `CERT-${periodId}-${Date.now()}`};
    }
}