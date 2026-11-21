/**
 * DAT 006 — A: Nạp bulk dữ liệu (Bulk data load / import)
 *
 * Port từ `.claude/screens/prototype/src/views/dat/006/a/dat006.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT006_A')`).
 *
 * Màn nạp hàng loạt dữ liệu (BCTC / ngân hàng / công nợ / driver), xem trước
 * và chỉ validate trước khi nạp thật.
 *
 * Backend: mock — prototype dựng `rows` trong `loadData()`.
 *   SPEC §7 yêu cầu `/data/bulk/*` — chưa tồn tại (GAP-DAT006-01).
 *
 * Business rule (SPEC §5.2 / domain/design.md):
 *   - BR-DAT006-001 — dòng ERROR không được nạp (chỉ dòng OK vào kết quả).
 *   - BR-DAT006-002 — `loadHash` là định danh duy nhất của một lần nạp.
 *   - BR-DAT006-003 — chỉ validate: không đổi dữ liệu, chỉ trả kết quả.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'BULK_LOADING'
    | 'BULK_RESULT'
    | 'VALIDATING'
    | 'ERROR';

/** Loại dữ liệu nạp bulk — prototype `bulkType`. */
export type BulkType = 'bctc' | 'nh' | 'arap' | 'drivers';

/** Trạng thái một dòng sau khi làm sạch. */
export type BulkRowStatus = 'OK' | 'ERROR';

/** Trạng thái file đã chọn. */
export type LoadState = 'NO_FILE' | 'READY' | 'LOADED';

/** `BulkRowDTO` — một dòng dữ liệu trước/sau làm sạch. */
export interface BulkRowDTO {
    /** Số thứ tự dòng trong file. */
    dong: number;
    ma: string;
    truong: string;
    giaTriGoc: string;
    /** Giá trị sau khi làm sạch — rỗng nếu lỗi. */
    giaTriSau: string;
    trangThai: BulkRowStatus;
    thongBao: string;
}

/** `BulkResultDTO` — kết quả một lần nạp. */
export interface BulkResultDTO {
    totalRows: number;
    successRows: number;
    errorRows: number;
    /** BR-DAT006-002 — định danh lần nạp. */
    loadHash: string;
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT006_MSG = {
    title: 'DAT006A_1',
    row: 'DAT006A_2',
    code: 'DAT006A_3',
    startBulk: 'DAT006A_4',
    preview: 'DAT006A_5',
    validateOnly: 'DAT006A_6',
    field: 'DAT006A_7',
    empty: 'DAT006A_8',
    result: 'DAT006A_9',
    error: 'DAT006A_10',
    bctc: 'DAT006A_11',
    bank: 'DAT006A_12',
    arap: 'DAT006A_13',
    drivers: 'DAT006A_14',
    totalRows: 'DAT006A_15',
    loaded: 'DAT006A_16',
    errorRows: 'DAT006A_17',
    detail: 'DAT006A_18',
    noFile: 'DAT006A_19',
    ready: 'DAT006A_20',
    loadedStatus: 'DAT006A_21',
    allRows: 'DAT006A_22',
    errorsOnly: 'DAT006A_23',
    rawValue: 'DAT006A_24',
    cleanValue: 'DAT006A_25',
    status: 'DAT006A_26',
    message: 'DAT006A_27',
    hash: 'DAT006A_28',
    ok: 'DAT006A_29',
    failed: 'DAT006A_30',
} as const;

export const DEFAULT_PERIOD = '2026-Q2';

export const DEFAULT_BULK_TYPE: BulkType = 'bctc';

/** Danh sách kỳ — prototype `periods`. */
export const PERIODS: readonly string[] = [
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

const DAT006_REG = defineScreenRegistration({
    path: 'dat/006/a',
    layout: {screenTitle: 'DAT 006'},
});

// ============ ViewModel ============

@Bean(DAT006_REG)
export class Dat006A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly bulkType = ref<BulkType>(DEFAULT_BULK_TYPE);
    readonly periodId = ref(DEFAULT_PERIOD);
    readonly showErrorsOnly = ref(false);
    readonly rows = ref<BulkRowDTO[]>([]);
    readonly loadStatus = ref<LoadState>('NO_FILE');
    readonly bulkResult = ref<BulkResultDTO | null>(null);
    readonly errorMessage = ref<string | null>(null);

    // ---- options ----
    readonly typeOptions = computed<SelectOption[]>(() => [
        {text: DAT006_MSG.bctc, value: 'bctc'},
        {text: DAT006_MSG.bank, value: 'nh'},
        {text: DAT006_MSG.arap, value: 'arap'},
        {text: DAT006_MSG.drivers, value: 'drivers'},
    ]);

    readonly periodOptions = computed<SelectOption[]>(() => PERIODS.map((p) => ({text: p, value: p})));

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isBulkLoading = computed(() => this.state.value === 'BULK_LOADING');
    readonly isValidating = computed(() => this.state.value === 'VALIDATING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isBulkResult = computed(() => this.state.value === 'BULK_RESULT');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');

    readonly hasFile = computed(() => this.loadStatus.value !== 'NO_FILE');

    readonly isEmpty = computed(
        () => !this.isLoading.value && !this.isError.value && this.filteredRows.value.length === 0,
    );

    /** Nhãn trạng thái file — prototype `loadStatus`. */
    readonly loadStatusLabel = computed(() => {
        if (this.loadStatus.value === 'LOADED') {
            return DAT006_MSG.loadedStatus;
        }
        if (this.loadStatus.value === 'READY') {
            return DAT006_MSG.ready;
        }
        return DAT006_MSG.noFile;
    });

    readonly certClass = computed(() =>
        this.loadStatus.value === 'LOADED' ? 'cert--certified' : 'cert--draft',
    );

    // ---- computed: dữ liệu ----
    readonly totalRows = computed(() => this.rows.value.length);

    /** BR-DAT006-001 — chỉ dòng OK mới được nạp. */
    readonly loadedRows = computed(() => this.rows.value.filter((r) => r.trangThai === 'OK').length);

    readonly errorRows = computed(() => this.rows.value.filter((r) => r.trangThai === 'ERROR').length);

    /** BR-DAT006-001 — lọc theo cờ "chỉ lỗi". */
    readonly filteredRows = computed(() =>
        this.showErrorsOnly.value ? this.rows.value.filter((r) => r.trangThai === 'ERROR') : this.rows.value,
    );

    /** Điều kiện nạp: có file và không còn dòng lỗi. */
    readonly canBulkLoad = computed(
        () => this.hasFile.value && this.totalRows.value > 0 && !this.isBulkLoading.value,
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
            this.rows.value = await this.fetchRows(this.bulkType.value);
            this.loadStatus.value = 'READY';
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT006_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    async onBulkTypeChange(raw: unknown): Promise<void> {
        this.bulkType.value = this.normalizeBulkType(raw);
        await this.loadData();
    }

    async onPeriodChange(raw: unknown): Promise<void> {
        this.periodId.value = typeof raw === 'string' && raw.length > 0 ? raw : DEFAULT_PERIOD;
        await this.loadData();
    }

    /** Chọn file — prototype `onFileSelect()`. */
    onFileSelect(): void {
        if (this.loadStatus.value === 'NO_FILE') {
            this.loadStatus.value = 'READY';
        }
        this.lastAction = 'file-selected';
    }

    /** Bật/tắt lọc chỉ lỗi. */
    toggleErrorsOnly(): void {
        this.showErrorsOnly.value = !this.showErrorsOnly.value;
    }

    /** Đặt trực tiếp giá trị lọc (checkbox phát `unknown`). */
    onErrorsFilterChange(raw: unknown): void {
        this.showErrorsOnly.value = raw === true;
    }

    // ---- actions ----
    /** PROTOTYPE `startBulkLoad()` — nạp bulk. */
    async onStartBulkLoad(): Promise<void> {
        if (!this.canBulkLoad.value) {
            return;
        }

        this.state.value = 'BULK_LOADING';
        this.errorMessage.value = null;

        try {
            this.bulkResult.value = await this.bulkLoad(this.rows.value);
            this.loadStatus.value = 'LOADED';
            this.state.value = 'BULK_RESULT';
            this.lastAction = 'bulk-loaded';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT006_MSG.error;
        }
    }

    /** PROTOTYPE `previewFile()` — xem trước file. */
    onPreviewFile(): void {
        this.lastAction = 'previewed';
    }

    /** PROTOTYPE `validateOnly()` — chỉ validate, không nạp. */
    async onValidateOnly(): Promise<void> {
        if (this.isLoading.value || this.isError.value) {
            return;
        }

        this.state.value = 'VALIDATING';

        try {
            this.rows.value = await this.validateRows(this.rows.value);
            this.state.value = 'LOADED';
            this.lastAction = 'validated';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT006_MSG.error;
        }
    }

    /** Quay lại danh sách sau khi xem kết quả nạp. */
    onBackToRows(): void {
        this.state.value = 'LOADED';
    }

    // ---- helpers ----
    /** Class badge theo trạng thái dòng. */
    rowClass(row: BulkRowDTO): string {
        return row.trangThai === 'ERROR' ? 'dat006-row--error' : '';
    }

    /** Nhãn trạng thái dòng. */
    rowStatusLabel(row: BulkRowDTO): string {
        return row.trangThai === 'OK' ? DAT006_MSG.ok : DAT006_MSG.failed;
    }

    /** Class badge trạng thái dòng. */
    rowBadgeClass(row: BulkRowDTO): string {
        return row.trangThai === 'OK' ? 'dat006-badge--ok' : 'dat006-badge--error';
    }

    /** Hành động gần nhất — phục vụ test. */
    lastAction: string | null = null;

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /** Chuẩn hoá giá trị chọn từ `nts-combo-box`. */
    private normalizeBulkType(raw: unknown): BulkType {
        return raw === 'nh' || raw === 'arap' || raw === 'drivers' ? raw : 'bctc';
    }

    /**
     * Mock — prototype `loadData()`.
     * Prototype dựng cùng 4 dòng cho mọi loại; giữ nguyên hành vi đó.
     * TODO(BE): thay bằng `GET /data/bulk/preview?type=`.
     */
    private async fetchRows(type: BulkType): Promise<BulkRowDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));

        this.lastFetchedType = type;
        return MOCK_BULK_ROWS.map((r) => ({...r}));
    }

    /** Loại dữ liệu vừa nạp — phục vụ test. */
    lastFetchedType: BulkType | null = null;

    /**
     * Mock — prototype `startBulkLoad()`.
     * BR-DAT006-001 — chỉ dòng OK vào `successRows`.
     * TODO(BE): thay bằng `POST /data/bulk/load`.
     */
    private async bulkLoad(list: BulkRowDTO[]): Promise<BulkResultDTO> {
        await new Promise((resolve) => setTimeout(resolve, 600));

        const successRows = list.filter((r) => r.trangThai === 'OK').length;

        return {
            totalRows: list.length,
            successRows,
            errorRows: list.length - successRows,
            loadHash: `BULK-${Date.now()}`,
        };
    }

    /**
     * Mock — prototype `validateOnly()`.
     * BR-DAT006-003 — không đổi dữ liệu.
     * TODO(BE): thay bằng `POST /data/bulk/validate`.
     */
    private async validateRows(list: BulkRowDTO[]): Promise<BulkRowDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 400));
        return list.map((r) => ({...r}));
    }
}

// ============ Mock data ============

/** Mock dòng nạp bulk — prototype `loadData()`. */
export const MOCK_BULK_ROWS: readonly BulkRowDTO[] = [
    {
        dong: 1,
        ma: 'DT001',
        truong: 'gia_tri',
        giaTriGoc: '180.000.000.000',
        giaTriSau: '180000000000',
        trangThai: 'OK',
        thongBao: '—',
    },
    {
        dong: 2,
        ma: 'LNST001',
        truong: 'gia_tri',
        giaTriGoc: '25.000.000.000',
        giaTriSau: '25000000000',
        trangThai: 'OK',
        thongBao: '—',
    },
    {
        dong: 3,
        ma: 'TS001',
        truong: 'gia_tri',
        giaTriGoc: 'abc',
        giaTriSau: '',
        trangThai: 'ERROR',
        thongBao: 'Không phải số',
    },
    {
        dong: 4,
        ma: 'NQ001',
        truong: 'gia_tri',
        giaTriGoc: '150.000.000.000',
        giaTriSau: '150000000000',
        trangThai: 'OK',
        thongBao: '—',
    },
];