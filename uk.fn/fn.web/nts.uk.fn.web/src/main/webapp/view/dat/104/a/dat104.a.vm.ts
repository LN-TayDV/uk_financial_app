/**
 * DAT 104 — A: Lịch sử validation & xử lý lỗi xác thực
 *
 * Port từ `.claude/screens/prototype/src/views/dat/104/a/dat104.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT104_A')`).
 *
 * Hai phần trong một màn (SPEC §4 SDL-G):
 *   1. Lịch sử các lượt chạy validation (prototype) — chọn lượt để xem lỗi.
 *   2. Bàn xử lý lỗi của lượt đang chọn (SPEC §4.3 Section 1–3) — lọc, bảng lỗi,
 *      panel chi tiết, hành động đơn lẻ và hàng loạt.
 *
 * Backend: mock — prototype dựng `runs`; SPEC §7.5 yêu cầu
 *   `/settings/data/validation/{loadRunId}` (+ /accept, /correct, /skip,
 *   /apply-rule, /bulk-action) — chưa tồn tại (GAP-DAT104-01).
 *
 * Business rule (SPEC §6 + domain/design.md):
 *   - BR-DAT104-001 — chỉ xử lý được lỗi của lượt đang chọn.
 *   - BR-DAT104-002 — accept giữ nguyên giá trị, đánh dấu ACCEPTED.
 *   - BR-DAT104-003 — correct ghi `correctedValue` + processedBy/processedAt.
 *   - BR-DAT104-004 — skip loại dòng khỏi lần nạp.
 *   - BR-DAT104-005 — apply-rule cần `ruleId` của lỗi đó.
 *   - BR-DAT104-006 — bulk action cần ≥ 1 dòng được chọn.
 *   - BR-DAT104-007 — lỗi đã xử lý không xử lý lại (idempotent).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'PROCESSING' | 'RERUNNING' | 'CLEARING' | 'ERROR';

/** Nguồn dữ liệu — enum `SourceSystem` (SPEC §7.4). */
export type SourceSystem = 'BCTCInternal' | 'BankFeed' | 'ARAPInternal' | 'ExcelImport' | 'ApiPartner';

/** Loại dữ liệu — enum `DataType` (SPEC §7.4). */
export type DataType = 'TRANSACTION' | 'POSITION' | 'ORDER' | 'ACCOUNT' | 'METRIC' | 'REFERENCE';

/** Mức độ lỗi — enum `ValidationSeverity` (SPEC §7.4). */
export type ValidationSeverity = 'ERROR' | 'WARNING' | 'INFO';

/** Hành động đã xử lý — enum `ValidationAction` (SPEC §7.4). */
export type ValidationAction = 'ACCEPTED' | 'CORRECTED' | 'SKIPPED' | 'RULE_APPLIED';

/** `HistoricalValue` — giá trị tiền tệ (SPEC §7.2). */
export interface HistoricalValue {
    amount: number;
    currency: string;
    unit: string;
}

/** `ValidationErrorDTO` (SPEC §7.2). */
export interface ValidationErrorDTO {
    id: string;
    /** Lượt chạy chứa lỗi này — BR-DAT104-001. */
    runId: string;
    validationRuleId: string;
    sourceSystem: SourceSystem;
    dataType: DataType;
    errorDescription: string;
    invalidValue: HistoricalValue;
    suggestedCorrection?: HistoricalValue;
    recordId: string;
    recordData: Record<string, string | number>;
    severity: ValidationSeverity;
    /** BR-DAT104-007 — đã xử lý thì không xử lý lại. */
    actionTaken?: ValidationAction;
    correctedValue?: HistoricalValue;
    processedBy?: string;
    processedAt?: string;
}

/** Một lượt chạy validation — prototype `ValidationRunDTO`. */
export interface ValidationRunDTO {
    maChay: string;
    loai: 'bulk' | 'mapping' | 'staleness';
    ketQua: 'PASS' | 'FAIL';
    soLoi: number;
    thoiGianBatDau: string;
    thoiGianKetThuc: string;
    nguoiThucHien: string;
}

/** `ValidationSummaryDTO` — KPI Z-SUB (SPEC §4.2). */
export interface ValidationSummaryDTO {
    totalRows: number;
    validRows: number;
    errorRows: number;
    errorCount: number;
    warningCount: number;
    infoCount: number;
}

/** Loại hành động hàng loạt — SPEC §7.1 `ValidationBulkActionDTO`. */
export type BulkAction = 'accept' | 'correct' | 'skip' | 'apply-rule';

/** Khoảng thời gian lọc — SPEC §4.3 Section 1. */
export type TimeRange = 'all' | 'today' | 'yesterday' | '7d';

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT104_MSG = {
    title: 'DAT104A_1',
    passCount: 'DAT104A_2',
    failCount: 'DAT104A_3',
    listTitle: 'DAT104A_4',
    rerun: 'DAT104A_5',
    exportHistory: 'DAT104A_6',
    clearHistory: 'DAT104A_7',
    empty: 'DAT104A_8',
    error: 'DAT104A_9',
    all: 'DAT104A_10',
    bulk: 'DAT104A_11',
    mapping: 'DAT104A_12',
    staleness: 'DAT104A_13',
    allSeverity: 'DAT104A_14',
    pass: 'DAT104A_15',
    fail: 'DAT104A_16',
    totalRuns: 'DAT104A_17',
    errorCode: 'DAT104A_18',
    sourceSystem: 'DAT104A_19',
    dataType: 'DAT104A_20',
    description: 'DAT104A_21',
    actions: 'DAT104A_22',
    detail: 'DAT104A_23',
    invalidValue: 'DAT104A_24',
    suggested: 'DAT104A_25',
    recordId: 'DAT104A_26',
    recordData: 'DAT104A_27',
    accept: 'DAT104A_28',
    correct: 'DAT104A_29',
    skip: 'DAT104A_30',
    applyRule: 'DAT104A_31',
    bulkAccept: 'DAT104A_32',
    bulkCorrect: 'DAT104A_33',
    bulkSkip: 'DAT104A_34',
    totalErrors: 'DAT104A_35',
    severityError: 'DAT104A_36',
    severityWarning: 'DAT104A_37',
    severityInfo: 'DAT104A_38',
    totalRows: 'DAT104A_39',
    validRows: 'DAT104A_40',
    errorRows: 'DAT104A_41',
    severity: 'DAT104A_42',
    timeRange: 'DAT104A_43',
    today: 'DAT104A_44',
    yesterday: 'DAT104A_45',
    last7d: 'DAT104A_46',
    selectAll: 'DAT104A_47',
    clearSelection: 'DAT104A_48',
    exportExcel: 'DAT104A_49',
    processed: 'DAT104A_50',
    corrected: 'DAT104A_51',
    skipped: 'DAT104A_52',
    ruleApplied: 'DAT104A_53',
    processing: 'DAT104A_54',
    noSelection: 'DAT104A_55',
} as const;

export const SOURCE_SYSTEMS: readonly SourceSystem[] = [
    'BCTCInternal',
    'BankFeed',
    'ARAPInternal',
    'ExcelImport',
    'ApiPartner',
];

export const DATA_TYPES: readonly DataType[] = [
    'TRANSACTION',
    'POSITION',
    'ORDER',
    'ACCOUNT',
    'METRIC',
    'REFERENCE',
];

export const SEVERITIES: readonly ValidationSeverity[] = ['ERROR', 'WARNING', 'INFO'];

/** Quy tắc thay thế theo heuristics — SPEC §4.3 "absolute value, average". */
export const CORRECTION_RULES: readonly {id: string; label: string}[] = [
    {id: 'ABS', label: 'ABS'},
    {id: 'AVG', label: 'AVG'},
    {id: 'PREV', label: 'PREV'},
];

const DAT104_REG = defineScreenRegistration({
    path: 'dat/104/a',
    layout: {screenTitle: 'DAT 104'},
});

// ============ Mock data ============

const RUNS: readonly ValidationRunDTO[] = [
    {
        maChay: 'VAL-001',
        loai: 'bulk',
        ketQua: 'PASS',
        soLoi: 0,
        thoiGianBatDau: '30/05/2026 08:00',
        thoiGianKetThuc: '30/05/2026 08:05',
        nguoiThucHien: 'KTT',
    },
    {
        maChay: 'VAL-002',
        loai: 'mapping',
        ketQua: 'FAIL',
        soLoi: 6,
        thoiGianBatDau: '29/05/2026 14:00',
        thoiGianKetThuc: '29/05/2026 14:03',
        nguoiThucHien: 'KTT',
    },
    {
        maChay: 'VAL-003',
        loai: 'staleness',
        ketQua: 'FAIL',
        soLoi: 3,
        thoiGianBatDau: '28/05/2026 09:00',
        thoiGianKetThuc: '28/05/2026 09:02',
        nguoiThucHien: 'QTV',
    },
];

function error(
    id: string,
    runId: string,
    validationRuleId: string,
    sourceSystem: SourceSystem,
    dataType: DataType,
    severity: ValidationSeverity,
    errorDescription: string,
    amount: number,
    suggested: number | undefined,
    recordId: string,
): ValidationErrorDTO {
    return {
        id,
        runId,
        validationRuleId,
        sourceSystem,
        dataType,
        errorDescription,
        invalidValue: {amount, currency: 'VND', unit: 'VND'},
        suggestedCorrection:
            suggested === undefined ? undefined : {amount: suggested, currency: 'VND', unit: 'VND'},
        recordId,
        recordData: {ngay: '01/07/2026', moTa: 'GD VCB 001234', soTien: amount},
        severity,
    };
}

/** Lỗi của 3 lượt chạy — VAL-002 có 6 lỗi, VAL-003 có 3 lỗi. */
const ERRORS: readonly ValidationErrorDTO[] = [
    error('ERR-001', 'VAL-002', 'AMOUNT_NEGATIVE', 'BCTCInternal', 'TRANSACTION', 'ERROR', 'Số tiền trong giao dịch không thể là số âm', -500000, 500000, 'TX-0001'),
    error('ERR-002', 'VAL-002', 'SYMBOL_INVALID', 'BankFeed', 'POSITION', 'ERROR', 'Mã cổ phiếu không hợp lệ', 0, undefined, 'POS-0042'),
    error('ERR-003', 'VAL-002', 'REQUIRED_NULL', 'ExcelImport', 'METRIC', 'ERROR', 'Giá trị null bắt buộc', 0, 0, 'MET-0007'),
    error('ERR-004', 'VAL-002', 'ACCOUNT_MISSING', 'ARAPInternal', 'ACCOUNT', 'WARNING', 'Thiếu tài khoản đối ứng', 1200000, undefined, 'AR-0031'),
    error('ERR-005', 'VAL-002', 'DATE_ISO', 'ApiPartner', 'ORDER', 'WARNING', 'Ngày không đúng ISO-8601', 0, undefined, 'ORD-0009'),
    error('ERR-006', 'VAL-002', 'DUPLICATE_REF', 'BCTCInternal', 'REFERENCE', 'INFO', 'Tham chiếu trùng với bản ghi khác', 0, undefined, 'REF-0100'),
    error('ERR-007', 'VAL-003', 'STALE_SOURCE', 'BankFeed', 'POSITION', 'ERROR', 'Nguồn quá hạn staleness', 0, undefined, 'POS-0101'),
    error('ERR-008', 'VAL-003', 'STALE_SOURCE', 'ARAPInternal', 'TRANSACTION', 'WARNING', 'Nguồn quá hạn staleness', 0, undefined, 'AR-0102'),
    error('ERR-009', 'VAL-003', 'MISSING_DRIVER', 'ExcelImport', 'METRIC', 'INFO', 'Thiếu driver cho chỉ tiêu', 0, undefined, 'MET-0103'),
];

const DEFAULT_TOTAL_ROWS = 15000;

// ============ ViewModel ============

@Bean(DAT104_REG)
export class Dat104A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string | null>(null);

    readonly runs = ref<ValidationRunDTO[]>([]);
    readonly errors = ref<ValidationErrorDTO[]>([]);

    /** Lượt đang chọn — BR-DAT104-001. */
    readonly selectedRunId = ref<string>('');

    /** Lỗi đang mở ở panel chi tiết. */
    readonly selectedErrorId = ref<string>('');

    /** Lượt PASS không có lỗi để xử lý. */
    readonly totalRows = ref(DEFAULT_TOTAL_ROWS);

    // ---- filters (SPEC §4.3 Section 1) ----
    readonly filterDataType = ref<'all' | DataType>('all');
    readonly filterSeverity = ref<'all' | ValidationSeverity>('all');
    readonly filterSourceSystem = ref<'all' | SourceSystem>('all');
    readonly filterTimeRange = ref<TimeRange>('all');

    /** Nhóm dòng được chọn cho bulk action — BR-DAT104-006. */
    readonly selectedIds = ref<string[]>([]);

    /** `correctedValue` đang nhập cho panel chi tiết. */
    readonly correctionDraft = ref('');

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isProcessing = computed(() => this.state.value === 'PROCESSING');
    readonly isRerunning = computed(() => this.state.value === 'RERUNNING');
    readonly isClearing = computed(() => this.state.value === 'CLEARING');
    readonly isBusy = computed(
        () => this.isLoading.value || this.isProcessing.value || this.isRerunning.value || this.isClearing.value,
    );

    // ---- computed: history (prototype) ----
    readonly totalRuns = computed(() => this.runs.value.length);
    readonly passCount = computed(() => this.runs.value.filter((r) => r.ketQua === 'PASS').length);
    readonly failCount = computed(() => this.runs.value.filter((r) => r.ketQua === 'FAIL').length);
    readonly hasHistory = computed(() => this.runs.value.length > 0);
    readonly historyStatus = computed(() => (this.hasHistory.value ? DAT104_MSG.listTitle : DAT104_MSG.empty));
    readonly historyClass = computed(() => (this.hasHistory.value && this.failCount.value === 0 ? 'cert--certified' : 'cert--draft'));

    readonly runOptions = computed<SelectOption[]>(() =>
        this.runs.value.map((r) => ({
            text: `${r.maChay} · ${r.ketQua} · ${r.soLoi}`,
            value: r.maChay,
        })),
    );

    readonly selectedRun = computed(() => this.runs.value.find((r) => r.maChay === this.selectedRunId.value));

    // ---- computed: lỗi của lượt đang chọn (BR-DAT104-001) ----
    readonly runErrors = computed(() => this.errors.value.filter((e) => e.runId === this.selectedRunId.value));

    readonly filteredErrors = computed(() => {
        let rows = this.runErrors.value;

        if (this.filterDataType.value !== 'all') {
            rows = rows.filter((e) => e.dataType === this.filterDataType.value);
        }
        if (this.filterSeverity.value !== 'all') {
            rows = rows.filter((e) => e.severity === this.filterSeverity.value);
        }
        if (this.filterSourceSystem.value !== 'all') {
            rows = rows.filter((e) => e.sourceSystem === this.filterSourceSystem.value);
        }

        // Lọc thời gian theo ngày trong `recordData.ngay` (dd/mm/yyyy).
        if (this.filterTimeRange.value !== 'all') {
            const cutoff = this.timeCutoff();
            rows = rows.filter((e) => this.recordDate(e) >= cutoff);
        }

        return rows;
    });

    readonly isEmpty = computed(() => !this.isLoading.value && !this.isError.value && this.filteredErrors.value.length === 0);

    // ---- computed: summary (SPEC §4.2) ----
    readonly summary = computed<ValidationSummaryDTO>(() => {
        const rows = this.runErrors.value;
        const errorRows = rows.filter((e) => e.severity === 'ERROR').length;

        return {
            totalRows: this.totalRows.value,
            validRows: Math.max(this.totalRows.value - rows.length, 0),
            errorRows: rows.length,
            errorCount: errorRows,
            warningCount: rows.filter((e) => e.severity === 'WARNING').length,
            infoCount: rows.filter((e) => e.severity === 'INFO').length,
        };
    });

    readonly unprocessedCount = computed(() => this.runErrors.value.filter((e) => e.actionTaken === undefined).length);

    // ---- computed: chi tiết ----
    readonly selectedError = computed(() => this.errors.value.find((e) => e.id === this.selectedErrorId.value));

    readonly detailVisible = computed(() => this.selectedError.value !== undefined);

    readonly detailRecordJson = computed(() =>
        this.selectedError.value === undefined ? '' : JSON.stringify(this.selectedError.value.recordData),
    );

    readonly detailProcessed = computed(() => this.selectedError.value?.actionTaken !== undefined);

    // ---- computed: selection / bulk (BR-DAT104-006) ----
    readonly selectionCount = computed(() => this.selectedIds.value.length);
    readonly hasSelection = computed(() => this.selectedIds.value.length > 0);
    readonly canBulk = computed(() => this.hasSelection.value && !this.isBusy.value);

    readonly selectableIds = computed(() => this.filteredErrors.value.map((e) => e.id));

    readonly allSelected = computed(
        () =>
            this.selectableIds.value.length > 0 &&
            this.selectableIds.value.every((id) => this.selectedIds.value.includes(id)),
    );

    // ---- computed: options ----
    readonly dataTypeOptions = computed<SelectOption[]>(() => [
        {text: DAT104_MSG.all, value: 'all'},
        ...DATA_TYPES.map((t) => ({text: t, value: t})),
    ]);

    readonly severityOptions = computed<SelectOption[]>(() => [
        {text: DAT104_MSG.allSeverity, value: 'all'},
        ...SEVERITIES.map((s) => ({text: this.severityLabel(s), value: s})),
    ]);

    readonly sourceOptions = computed<SelectOption[]>(() => [
        {text: DAT104_MSG.all, value: 'all'},
        ...SOURCE_SYSTEMS.map((s) => ({text: s, value: s})),
    ]);

    readonly timeRangeOptions = computed<SelectOption[]>(() => [
        {text: DAT104_MSG.all, value: 'all'},
        {text: DAT104_MSG.today, value: 'today'},
        {text: DAT104_MSG.yesterday, value: 'yesterday'},
        {text: DAT104_MSG.last7d, value: '7d'},
    ]);

    readonly ruleOptions = computed<SelectOption[]>(() =>
        CORRECTION_RULES.map((r) => ({text: r.label, value: r.id})),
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
            const {runs, errors} = await this.fetchHistory();
            this.runs.value = runs;
            this.errors.value = errors;

            // Ưu tiên lượt FAIL gần nhất (SPEC §1 — vào từ DAT-006 khi nạp lỗi)
            const firstFail = runs.find((r) => r.ketQua === 'FAIL') ?? runs[0];
            this.selectedRunId.value = firstFail?.maChay ?? '';
            this.selectedErrorId.value = '';
            this.selectedIds.value = [];
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT104_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    /** Chọn lượt chạy khác — reset chi tiết + selection. */
    onSelectRun(raw: unknown): void {
        this.selectedRunId.value = typeof raw === 'string' ? raw : '';
        this.selectedErrorId.value = '';
        this.selectedIds.value = [];
    }

    // ---- filter handlers ----
    onFilterDataType(raw: unknown): void {
        this.filterDataType.value = typeof raw === 'string' ? (raw as 'all' | DataType) : 'all';
    }

    onFilterSeverity(raw: unknown): void {
        this.filterSeverity.value = typeof raw === 'string' ? (raw as 'all' | ValidationSeverity) : 'all';
    }

    onFilterSource(raw: unknown): void {
        this.filterSourceSystem.value = typeof raw === 'string' ? (raw as 'all' | SourceSystem) : 'all';
    }

    onFilterTimeRange(raw: unknown): void {
        this.filterTimeRange.value = typeof raw === 'string' ? (raw as TimeRange) : 'all';
    }

    onResetFilters(): void {
        this.filterDataType.value = 'all';
        this.filterSeverity.value = 'all';
        this.filterSourceSystem.value = 'all';
        this.filterTimeRange.value = 'all';
    }

    // ---- detail / selection ----
    onSelectError(id: string): void {
        this.selectedErrorId.value = id;
        const row = this.errors.value.find((e) => e.id === id);
        this.correctionDraft.value =
            row?.suggestedCorrection === undefined
                ? ''
                : String(row.suggestedCorrection.amount);
    }

    onToggleSelect(id: string): void {
        this.selectedIds.value = this.selectedIds.value.includes(id)
            ? this.selectedIds.value.filter((x) => x !== id)
            : [...this.selectedIds.value, id];
    }

    /** Chọn tất cả dòng đang hiển thị (sau lọc). */
    onSelectAll(): void {
        this.selectedIds.value = [...this.selectableIds.value];
    }

    onClearSelection(): void {
        this.selectedIds.value = [];
    }

    onCorrectionDraftChange(raw: unknown): void {
        this.correctionDraft.value = typeof raw === 'string' ? raw : '';
    }

    // ---- actions đơn lẻ (SPEC §6) ----
    async onAccept(id: string): Promise<void> {
        await this.applyAction([id], 'accept');
    }

    async onCorrect(id: string): Promise<void> {
        const raw = Number(this.correctionDraft.value);
        if (!Number.isFinite(raw)) {
            return;
        }
        await this.applyAction([id], 'correct', {amount: raw, currency: 'VND', unit: 'VND'});
    }

    async onSkip(id: string): Promise<void> {
        await this.applyAction([id], 'skip');
    }

    /** BR-DAT104-005 — cần `ruleId` của chính lỗi đó. */
    async onApplyRule(id: string, ruleId: string): Promise<void> {
        if (ruleId === '') {
            return;
        }
        await this.applyAction([id], 'apply-rule', undefined, ruleId);
    }

    // ---- bulk (SPEC §6) ----
    async onBulkAccept(): Promise<void> {
        await this.applyAction(this.selectedIds.value, 'accept');
    }

    async onBulkCorrect(): Promise<void> {
        const raw = Number(this.correctionDraft.value);
        if (!Number.isFinite(raw)) {
            return;
        }
        await this.applyAction(this.selectedIds.value, 'correct', {
            amount: raw,
            currency: 'VND',
            unit: 'VND',
        });
    }

    async onBulkSkip(): Promise<void> {
        await this.applyAction(this.selectedIds.value, 'skip');
    }

    async onBulkApplyRule(ruleId: string): Promise<void> {
        if (ruleId === '') {
            return;
        }
        await this.applyAction(this.selectedIds.value, 'apply-rule', undefined, ruleId);
    }

    /**
     * Chạy lại validation (prototype `rerunValidation`).
     * Luôn nạp lại lịch sử từ BE — kể cả khi lịch sử đang rỗng, vì "chạy lại"
     * nghĩa là tạo lượt chạy mới chứ không phải chỉ làm mới danh sách.
     */
    async onRerun(): Promise<void> {
        this.state.value = 'RERUNNING';

        const runId = this.selectedRunId.value;
        const started = await this.rerunValidation(runId);

        this.rerunResult = started;
        await this.loadData();
    }

    /** Kết quả lần chạy lại gần nhất — phục vụ test. */
    rerunResult: boolean | null = null;

    /** Xóa lịch sử (prototype `clearHistory`). */
    async onClearHistory(): Promise<void> {
        this.state.value = 'CLEARING';
        await this.clearHistory();

        this.runs.value = [];
        this.errors.value = [];
        this.selectedRunId.value = '';
        this.selectedErrorId.value = '';
        this.selectedIds.value = [];
        this.state.value = 'LOADED';
    }

    /** Xuất lịch sử / xuất Excel lỗi. */
    onExport(target: 'history' | 'errors' = 'history'): void {
        this.lastNavigation = `export:${target}:${this.selectedRunId.value}`;
    }

    // ---- helpers ----
    severityLabel(severity: ValidationSeverity): string {
        if (severity === 'ERROR') {
            return DAT104_MSG.severityError;
        }
        if (severity === 'WARNING') {
            return DAT104_MSG.severityWarning;
        }
        return DAT104_MSG.severityInfo;
    }

    severityClass(severity: ValidationSeverity): string {
        if (severity === 'ERROR') {
            return 'dat104-badge--error';
        }
        if (severity === 'WARNING') {
            return 'dat104-badge--warn';
        }
        return 'dat104-badge--muted';
    }

    actionLabel(action: ValidationAction | undefined): string {
        if (action === 'ACCEPTED') {
            return DAT104_MSG.processed;
        }
        if (action === 'CORRECTED') {
            return DAT104_MSG.corrected;
        }
        if (action === 'SKIPPED') {
            return DAT104_MSG.skipped;
        }
        if (action === 'RULE_APPLIED') {
            return DAT104_MSG.ruleApplied;
        }
        return '—';
    }

    actionClass(action: ValidationAction | undefined): string {
        if (action === undefined) {
            return 'dat104-badge--muted';
        }
        if (action === 'SKIPPED') {
            return 'dat104-badge--warn';
        }
        return 'dat104-badge--ok';
    }

    /** Định dạng `HistoricalValue` — tiền tệ VN. */
    formatValue(value: HistoricalValue | undefined): string {
        if (value === undefined) {
            return '—';
        }
        return `${value.amount.toLocaleString('vi-VN')} ${value.unit}`;
    }

    /** BR-DAT104-007 — lỗi đã xử lý thì không xử lý lại. */
    isProcessed(row: ValidationErrorDTO): boolean {
        return row.actionTaken !== undefined;
    }

    isSelected(id: string): boolean {
        return this.selectedIds.value.includes(id);
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    // ---- internals ----
    /** Áp một hành động lên danh sách lỗi; bỏ qua lỗi đã xử lý (BR-DAT104-007). */
    private async applyAction(
        ids: string[],
        action: BulkAction,
        value?: HistoricalValue,
        ruleId?: string,
    ): Promise<void> {
        // BR-DAT104-006 — bulk cần ≥ 1 dòng
        if (ids.length === 0) {
            return;
        }

        // BR-DAT104-001 — chỉ xử lý lỗi thuộc lượt đang chọn
        const targets = ids.filter((id) => this.errors.value.some((e) => e.id === id && e.runId === this.selectedRunId.value));
        if (targets.length === 0) {
            return;
        }

        this.state.value = 'PROCESSING';

        const ok = await this.postAction({
            action,
            validationErrorIds: targets,
            parameters:
                value === undefined && ruleId === undefined
                    ? undefined
                    : {correctedValue: value, ruleId},
        });

        if (ok) {
            const now = new Date().toISOString();
            this.errors.value = this.errors.value.map((e) => {
                if (!targets.includes(e.id) || e.actionTaken !== undefined) {
                    return e;
                }

                const next: ValidationErrorDTO = {
                    ...e,
                    actionTaken: this.toAction(action),
                    processedBy: 'KTT',
                    processedAt: now,
                };

                if (action === 'correct' && value !== undefined) {
                    next.correctedValue = value;
                }
                if (action === 'apply-rule' && ruleId !== undefined) {
                    next.correctedValue = e.suggestedCorrection;
                }

                return next;
            });

            // Cập nhật `soLoi` của lượt chạy để KPI không lệch
            this.runs.value = this.runs.value.map((r) =>
                r.maChay === this.selectedRunId.value
                    ? {...r, soLoi: this.runErrors.value.filter((e) => e.actionTaken === undefined).length}
                    : r,
            );

            this.selectedIds.value = this.selectedIds.value.filter((id) => !targets.includes(id));
            this.state.value = 'LOADED';
        } else {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT104_MSG.error;
        }
    }

    private toAction(action: BulkAction): ValidationAction {
        if (action === 'accept') {
            return 'ACCEPTED';
        }
        if (action === 'correct') {
            return 'CORRECTED';
        }
        if (action === 'skip') {
            return 'SKIPPED';
        }
        return 'RULE_APPLIED';
    }

    /** Ngày bản ghi dạng số so sánh được (dd/mm/yyyy → yyyymmdd). */
    private recordDate(row: ValidationErrorDTO): number {
        const raw = row.recordData.ngay;
        if (typeof raw !== 'string') {
            return 0;
        }
        const [d, m, y] = raw.split('/').map((p) => Number(p));
        if (!Number.isFinite(d) || !Number.isFinite(m) || !Number.isFinite(y)) {
            return 0;
        }
        return y * 10000 + m * 100 + d;
    }

    private timeCutoff(): number {
        const now = new Date();
        const today = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();

        if (this.filterTimeRange.value === 'today') {
            return today;
        }
        if (this.filterTimeRange.value === 'yesterday') {
            return today - 1;
        }
        return today - 7;
    }

    /**
     * Mock — prototype `loadHistory()` + SPEC `GET /settings/data/validation/{loadRunId}`.
     * TODO(BE): thay bằng HTTP (GAP-DAT104-01).
     */
    private async fetchHistory(): Promise<{runs: ValidationRunDTO[]; errors: ValidationErrorDTO[]}> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return {
            runs: RUNS.map((r) => ({...r})),
            errors: ERRORS.map((e) => ({...e, recordData: {...e.recordData}})),
        };
    }

    /** Mock — `POST /settings/data/validation/bulk-action`. */
    private async postAction(req: {
        action: BulkAction;
        validationErrorIds: string[];
        parameters?: {correctedValue?: HistoricalValue; ruleId?: string};
    }): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return req.validationErrorIds.length > 0;
    }

    /** Mock — chạy lại validation của một lượt. */
    private async rerunValidation(runId: string): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return runId !== '';
    }

    /** Mock — xóa lịch sử. */
    private async clearHistory(): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return true;
    }
}