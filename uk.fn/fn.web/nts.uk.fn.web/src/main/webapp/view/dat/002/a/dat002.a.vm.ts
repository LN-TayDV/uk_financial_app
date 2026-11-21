/**
 * DAT 002 — A: Bộ BCTC (Financial statements import / review)
 *
 * Port từ `.claude/screens/prototype/src/views/dat/002/a/dat002.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT002_A')`).
 *
 * Màn nhập/xem chỉ tiêu BCTC theo kỳ + chuẩn kế toán, đối chiếu kỳ trước,
 * lịch sử version và publish nháp.
 *
 * Backend: mock — prototype dựng `bctc` trong `loadData()`.
 *   SPEC §7 yêu cầu `GET /data/bctc/{periodId}`, `/versions`,
 *   `POST /import`, `/publish` — chưa tồn tại (GAP-DAT002-01).
 *
 * Business rule (SPEC §5.2 / domain/design.md §6):
 *   - BR-DAT002-01 — ô có `loiValidate` đếm là lỗi, hiện badge Lỗi dữ liệu.
 *   - BR-DAT002-09 — Publish nháp disabled khi có lỗi hoặc kỳ đã CERTIFIED.
 *   - BR-DAT002-04 — kỳ đã chốt (CERTIFIED) → khoá ghi, cần mở lại GOV.
 *   - BR-DAT002-03 — đổi chuẩn kế toán → cảnh báo remap.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'VERSION_HISTORY'
    | 'IMPORTING'
    | 'IMPORT_RESULT'
    | 'PUBLISHING'
    | 'COMPARING'
    | 'CERTIFIED_LOCK'
    | 'REMAP_WARNING'
    | 'ERROR';

export type AccountingStandard = 'TT99' | 'TT200' | 'TT133';

export type CertificationStatus = 'DRAFT' | 'CERTIFIED';

export type StatementTab = 'flat' | 'B01' | 'B02' | 'B03';

export type ActiveTab = 'grid' | 'history';

export interface BCTCItemDTO {
    maChiTieu: string;
    nhanVN: string;
    giaTri: number | null;
    donVi: string;
    packBatBuoc: string[];
    nguonCotFile: string;
    loiValidate?: string;
    deltaKyTruoc?: number;
}

export interface BCTCDTO {
    periodId: string;
    accountingStandard: AccountingStandard;
    items: BCTCItemDTO[];
    version: string;
    status: CertificationStatus;
    hash: string;
}

export interface BCTCVersionDTO {
    version: string;
    hash: string;
    createdAt: string;
    createdBy: string;
}

export interface BCTCImportResult {
    success: boolean;
    rowCount: number;
    errors: Array<{row: number; field: string; message: string}>;
}

export interface CompareDTO {
    periodId: string;
    prevPeriodId: string;
    items: BCTCItemDTO[];
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT002_MSG = {
    title: 'DAT002A_1',
    period: 'DAT002A_12',
    standard: 'DAT002A_16',
    itemCode: 'DAT002A_17',
    itemName: 'DAT002A_18',
    value: 'DAT002A_19',
    unit: 'DAT002A_20',
    requiredPacks: 'DAT002A_21',
    sourceColumn: 'DAT002A_22',
    error: 'DAT002A_2',
    delta: 'DAT002A_3',
    catalog: 'DAT002A_4',
    b01: 'DAT002A_5',
    b02: 'DAT002A_6',
    b03: 'DAT002A_7',
    importFile: 'DAT002A_8',
    preview: 'DAT002A_9',
    compare: 'DAT002A_10',
    exportDraft: 'DAT002A_11',
    notImported: 'DAT002A_13',
    dataError: 'DAT002A_14',
    periodCertified: 'DAT002A_15',
} as const;

export const DEFAULT_PERIOD = '2026-Q2';

export const DEFAULT_STANDARD: AccountingStandard = 'TT133';

/** Kỳ trước của một kỳ `YYYY-Qn`. */
export function previousPeriod(periodId: string): string | null {
    const match = /^(\d{4})-Q([1-4])$/.exec(periodId);

    if (!match) {
        return null;
    }

    const year = Number(match[1]);
    const quarter = Number(match[2]);

    return quarter === 1 ? `${year - 1}-Q4` : `${year}-Q${quarter - 1}`;
}

const DAT002_REG = defineScreenRegistration({
    path: 'dat/002/a',
    layout: {screenTitle: 'DAT 002'},
});

// ============ ViewModel ============

@Bean(DAT002_REG)
export class Dat002A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly periodId = ref(DEFAULT_PERIOD);
    readonly accountingStandard = ref<AccountingStandard>(DEFAULT_STANDARD);
    readonly statementTab = ref<StatementTab>('flat');
    readonly activeTab = ref<ActiveTab>('grid');
    readonly showDelta = ref(false);
    readonly bctc = ref<BCTCDTO | null>(null);
    readonly versions = ref<BCTCVersionDTO[]>([]);
    readonly importResult = ref<BCTCImportResult>({success: false, rowCount: 0, errors: []});
    readonly errorMessage = ref<string | null>(null);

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
    readonly periodOptions = computed<SelectOption[]>(() => this.periods.map((p) => ({text: p, value: p})));

    readonly standardOptions = computed<SelectOption[]>(() => [
        {text: 'TT99', value: 'TT99'},
        {text: 'TT200', value: 'TT200'},
        {text: 'TT133', value: 'TT133'},
    ]);

    readonly statementTabs = computed<ReadonlyArray<{id: StatementTab; labelKey: string}>>(() => [
        {id: 'flat', labelKey: DAT002_MSG.catalog},
        {id: 'B01', labelKey: DAT002_MSG.b01},
        {id: 'B02', labelKey: DAT002_MSG.b02},
        {id: 'B03', labelKey: DAT002_MSG.b03},
    ]);

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isImporting = computed(() => this.state.value === 'IMPORTING');
    readonly isPublishing = computed(() => this.state.value === 'PUBLISHING');
    readonly isComparing = computed(() => this.state.value === 'COMPARING');
    readonly isVersionHistory = computed(() => this.state.value === 'VERSION_HISTORY');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isCertified = computed(() => this.bctc.value?.status === 'CERTIFIED');
    readonly isEmpty = computed(() => !this.isLoading.value && !this.isError.value && (this.bctc.value?.items.length ?? 0) === 0);

    // ---- computed: items ----
    readonly items = computed<BCTCItemDTO[]>(() => this.bctc.value?.items ?? []);

    /** BR-DAT002-01 — chỉ tiêu có lỗi validate. */
    readonly errorItems = computed(() => this.items.value.filter((i) => !!i.loiValidate));

    readonly errorCount = computed(() => this.errorItems.value.length);

    /** BR-DAT002-04 — kỳ đã chốt → khoá ghi. */
    readonly certifiedLock = computed(() => this.isCertified.value);

    /** BR-DAT002-09. */
    readonly publishDisabled = computed(
        () => this.errorCount.value > 0 || this.certifiedLock.value || this.items.value.length === 0,
    );

    readonly certLabel = computed(() => (this.isCertified.value ? DAT002_MSG.periodCertified : DAT002_MSG.notImported));

    readonly certClass = computed(() => (this.isCertified.value ? 'cert--certified' : 'cert--draft'));

    /** Δ% kỳ trước của một chỉ tiêu. */
    deltaPercent(item: BCTCItemDTO): number | null {
        if (!this.showDelta.value || item.deltaKyTruoc === undefined) {
            return null;
        }

        if (item.giaTri === null || item.deltaKyTruoc === 0) {
            return null;
        }

        return ((item.giaTri - item.deltaKyTruoc) / item.deltaKyTruoc) * 100;
    }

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
            const data = await this.fetchBctc(this.periodId.value, this.accountingStandard.value);
            this.bctc.value = data;
            this.applyCertifiedLock();
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT002_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    async onPeriodChange(raw: unknown): Promise<void> {
        this.periodId.value = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_PERIOD;
        await this.loadData();
    }

    /** BR-DAT002-03 — đổi chuẩn kế toán → REMAP_WARNING rồi nạp lại. */
    async onStandardChange(raw: unknown): Promise<void> {
        const next = typeof raw === 'string' ? (raw as AccountingStandard) : DEFAULT_STANDARD;

        if (next === this.accountingStandard.value) {
            return;
        }

        this.accountingStandard.value = next;
        this.state.value = 'REMAP_WARNING';
        await this.loadData();
    }

    // ---- tabs ----
    setStatementTab(tab: StatementTab): void {
        this.statementTab.value = tab;
    }

    isStatementTabActive(tab: StatementTab): boolean {
        return this.statementTab.value === tab;
    }

    setTab(tab: ActiveTab): void {
        if (tab === this.activeTab.value) {
            return;
        }

        this.activeTab.value = tab;

        if (tab === 'history') {
            void this.loadVersions();
        }
    }

    isTabActive(tab: ActiveTab): boolean {
        return this.activeTab.value === tab;
    }

    /** SPEC §9 — tab lịch sử version. */
    async loadVersions(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            this.versions.value = await this.fetchVersions();
            this.activeTab.value = 'history';
            this.state.value = 'VERSION_HISTORY';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT002_MSG.error;
        }
    }

    // ---- actions ----
    /** SPEC §4.5 — `POST /data/bctc/import`. */
    async onImportFile(): Promise<void> {
        if (this.certifiedLock.value) {
            return;
        }

        this.state.value = 'IMPORTING';
        this.errorMessage.value = null;

        try {
            this.importResult.value = await this.importFile(this.periodId.value);
            this.state.value = 'IMPORT_RESULT';

            if (this.importResult.value.errors.length > 0) {
                this.state.value = 'LOADED';
            }
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT002_MSG.error;
        }
    }

    onPreview(): void {
        this.navigate(DAT002_MSG.preview);
    }

    /** SPEC §4.5 — so với kỳ trước, bật cột Δ%. */
    async onCompare(): Promise<void> {
        if (this.items.value.length === 0) {
            return;
        }

        this.state.value = 'COMPARING';
        this.errorMessage.value = null;

        try {
            this.lastComparison = await this.compareWithPrevious(this.periodId.value);
            this.showDelta.value = true;
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT002_MSG.error;
        }
    }

    /** SPEC §4.5 — publish nháp, chặn theo BR-DAT002-09. */
    async onPublishDraft(): Promise<void> {
        if (this.publishDisabled.value) {
            return;
        }

        this.state.value = 'PUBLISHING';
        this.errorMessage.value = null;

        try {
            const status = await this.publishDraft(this.periodId.value);

            if (this.bctc.value) {
                this.bctc.value = {...this.bctc.value, status};
            }

            this.applyCertifiedLock();
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT002_MSG.error;
        }
    }

    onExportDraft(): void {
        this.navigate(DAT002_MSG.exportDraft);
    }

    // ---- helpers ----
    /** Kết quả so sánh kỳ trước gần nhất — phục vụ debug/test. */
    lastComparison: CompareDTO | null = null;

    /** Áp trạng thái khoá theo `bctc.status` (BR-DAT002-04). */
    private applyCertifiedLock(): void {
        if (this.isCertified.value) {
            this.state.value = 'CERTIFIED_LOCK';
            return;
        }

        if (this.state.value !== 'ERROR') {
            this.state.value = 'LOADED';
        }
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /**
     * Mock — prototype `loadData()`.
     * TODO(BE): thay bằng `GET /api/data/bctc/{periodId}`.
     */
    private async fetchBctc(periodId: string, standard: AccountingStandard): Promise<BCTCDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        return {
            periodId,
            accountingStandard: standard,
            items: [
                {
                    maChiTieu: 'DT',
                    nhanVN: 'Doanh thu thuần',
                    giaTri: 180_000_000_000,
                    donVi: 'VND',
                    packBatBuoc: ['Dupont', 'DSO'],
                    nguonCotFile: 'col_DT',
                    deltaKyTruoc: 160_000_000_000,
                },
                {
                    maChiTieu: 'LNST',
                    nhanVN: 'Lợi nhuận sau thuế',
                    giaTri: 25_000_000_000,
                    donVi: 'VND',
                    packBatBuoc: ['Dupont'],
                    nguonCotFile: 'col_LNST',
                    deltaKyTruoc: 20_000_000_000,
                },
                {
                    maChiTieu: 'TS',
                    nhanVN: 'Tổng tài sản',
                    giaTri: 500_000_000_000,
                    donVi: 'VND',
                    packBatBuoc: ['B01'],
                    nguonCotFile: 'col_TS',
                    deltaKyTruoc: 480_000_000_000,
                },
                {
                    maChiTieu: 'NQ',
                    nhanVN: 'Nợ phải trả',
                    giaTri: 150_000_000_000,
                    donVi: 'VND',
                    packBatBuoc: ['B01'],
                    nguonCotFile: 'col_NQ',
                    loiValidate: 'V-BCTC-02: values out of range',
                    deltaKyTruoc: 140_000_000_000,
                },
            ],
            version: 'v1.0',
            status: 'DRAFT',
            hash: 'abc123',
        };
    }

    /**
     * Mock — prototype `loadVersions()`.
     * TODO(BE): thay bằng `GET /api/data/bctc/{id}/versions`.
     */
    private async fetchVersions(): Promise<BCTCVersionDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        return [
            {version: 'v1.0', hash: 'abc123', createdAt: '30/06/2026 10:00', createdBy: 'KTT'},
            {version: 'v0.9', hash: 'def456', createdAt: '29/06/2026 08:30', createdBy: 'KTT'},
        ];
    }

    /**
     * Mock — prototype `importFile()`.
     * TODO(BE): thay bằng `POST /api/data/bctc/import`.
     */
    private async importFile(periodId: string): Promise<BCTCImportResult> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        if (!periodId) {
            return {success: false, rowCount: 0, errors: [{row: 0, field: 'periodId', message: 'thiếu kỳ'}]};
        }

        return {success: true, rowCount: this.items.value.length, errors: []};
    }

    /**
     * Mock — so sánh kỳ trước.
     * TODO(BE): thay bằng `GET /api/data/bctc/{periodId}/compare`.
     */
    private async compareWithPrevious(periodId: string): Promise<CompareDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        const prev = previousPeriod(periodId);

        return {
            periodId,
            prevPeriodId: prev ?? '',
            items: this.items.value,
        };
    }

    /**
     * Mock — prototype `publishDraft()`.
     * TODO(BE): thay bằng `POST /api/data/bctc/publish`.
     */
    private async publishDraft(periodId: string): Promise<CertificationStatus> {
        await new Promise((resolve) => setTimeout(resolve, 400));

        if (this.errorCount.value > 0) {
            throw new Error('BR-DAT002-09');
        }

        this.lastPublishedPeriod = periodId;
        return 'CERTIFIED';
    }

    /** Kỳ vừa publish — phục vụ test. */
    lastPublishedPeriod: string | null = null;
}