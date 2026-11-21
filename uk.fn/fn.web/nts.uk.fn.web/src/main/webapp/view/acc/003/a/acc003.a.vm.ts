/**
 * ACC 003 — A: Xuất báo cáo dòng tiền (Export Modal)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('ACC003_A')`).
 *
 * Business pattern **SDL-G / T6 Setting Dialog (Export Modal)** (SPEC §4.1):
 * Z-DLG-BODY = radio định dạng + khoảng ngày (tuỳ chọn) + ước tính bản ghi +
 * (SUCCESS) thông tin file + link tải; Z-DLG-CMD = `[PRI Bắt đầu xuất] [Hủy]`.
 *
 * Pattern modal: dùng lại `acc/002/b` (§7.2 PORT_PLAN) — dialog render inline + thanh
 * trigger; test bằng VM.
 *
 * Backend: mock — SPEC §7.3 cần `POST /api/acc/cashflow/export` (ALGO-008).
 * `cashflow_api` chưa có endpoint export (GAP-ACC001-01) → mock + TODO(BE).
 *
 * Fixture `EXPORT_ROWS` lấy nguyên từ prototype `acc/003/a/acc003.vm.ts` (9 dòng, giống
 * `LOCKED_V2` của `acc/001/a`) → ước tính bản ghi theo khoảng ngày khớp danh sách ở
 * ACC/001 (không phát sinh số liệu mới).
 *
 * Business rule (INV-EXP-001..006 — SPEC §8.2):
 *   - BR-ACC003A-001 — mở modal → LOADING → LOADED → IDLE; format mặc định PDF,
 *     khoảng ngày rỗng, ước tính = toàn bộ fixture (9).
 *   - BR-ACC003A-002 — INV-EXP-001: `format` phải thuộc {PDF, EXCEL, CSV, JSON}.
 *   - BR-ACC003A-003 — INV-EXP-002: `dateFrom ≤ dateTo`; sai → lỗi inline, chặn export.
 *   - BR-ACC003A-004 — ước tính bản ghi = số dòng fixture nằm trong khoảng ngày.
 *   - BR-ACC003A-005 — INV-EXP-006: 0 bản ghi → chặn export.
 *   - BR-ACC003A-006 — INV-EXP-004: ước tính vượt `MAX_RECORDS` → chặn.
 *   - BR-ACC003A-007 — GENERATING khoá form, `[PRI]` chuyển "Đang tạo file...".
 *   - BR-ACC003A-008 — thành công → SUCCESS với `ExportResponse` (fileName theo format +
 *     khoảng ngày, recordCount, downloadUrl, expiresAt = +1 giờ — INV-EXP-005).
 *   - BR-ACC003A-009 — BE lỗi → ERROR + [Thử lại], giữ modal mở.
 *   - BR-ACC003A-010 — SUCCESS không auto-dismiss; `downloadFile()` ghi nhận URL đã tải,
 *     chặn khi link hết hạn (INV-EXP-005).
 *   - BR-ACC003A-011 — đóng modal reset về CLOSED (xoá ngày + kết quả).
 *   - BR-ACC003A-012 — `setFormat`/`setDateFrom`/`setDateTo` chạy VALIDATING → IDLE.
 *
 * Deviation: INV-EXP-003 (nằm trong năm tài chính) là soft warning → VM chỉ báo cờ
 * `isOutsideFiscalYear`, không chặn. Chuỗi hiển thị có placeholder do template gọi
 * `i18n('ACC003A_4', vm.recordEstimate)` (placeholder runtime là `{0}`, không phải `{n}`).
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7.1–§7.2) ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'IDLE'
    | 'VALIDATING'
    | 'GENERATING'
    | 'SUCCESS'
    | 'ERROR'
    | 'CLOSED';

export type ExportFormat = 'PDF' | 'EXCEL' | 'CSV' | 'JSON';

export interface ExportRequest {
    accountId: string;
    format: ExportFormat;
    dateFrom: string;
    dateTo: string;
}

export interface ExportResponse {
    exportId: string;
    format: ExportFormat;
    fileName: string;
    downloadUrl: string;
    recordCount: number;
    generatedAt: string;
    expiresAt: string;
}

export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const ACC003_MSG = {
    title: 'ACC003A_1',
    hintPeriod: 'ACC003A_2',
    dateInvalid: 'ACC003A_3',
    estimate: 'ACC003A_4',
    tooLarge: 'ACC003A_5',
    startExport: 'ACC003A_6',
    cancel: 'ACC003A_7',
    download: 'ACC003A_8',
    fileReady: 'ACC003A_9',
    fileInfo: 'ACC003A_10',
    expires: 'ACC003A_11',
    format: 'ACC003A_12',
    generateError: 'ACC003A_13',
    noData: 'ACC003A_14',
    downloadStarted: 'ACC003A_15',
    generating: 'ACC003A_16',
    formatPdf: 'ACC003A_17',
    retry: 'ACC003A_18',
    formatExcel: 'ACC003A_19',
    records: 'ACC003A_20',
    formatCsv: 'ACC003A_21',
    formatJson: 'ACC003A_22',
    dateRange: 'ACC003A_23',
    dateFrom: 'ACC003A_24',
    dateTo: 'ACC003A_25',
    close: 'ACC003A_26',
    account: 'ACC003A_27',
    reopen: 'ACC003A_28',
    closed: 'ACC003A_29',
    expired: 'ACC003A_30',
    outsideFiscalYear: 'ACC003A_31',
    validating: 'ACC003A_32',
    loading: 'ACC003A_33',
} as const;

export const EXPORT_FORMATS: readonly {value: ExportFormat; label: string; ext: string}[] = [
    {value: 'PDF', label: ACC003_MSG.formatPdf, ext: 'pdf'},
    {value: 'EXCEL', label: ACC003_MSG.formatExcel, ext: 'xlsx'},
    {value: 'CSV', label: ACC003_MSG.formatCsv, ext: 'csv'},
    {value: 'JSON', label: ACC003_MSG.formatJson, ext: 'json'},
];

/** INV-EXP-004 — trần kích thước ước tính (quy ra số bản ghi). */
export const MAX_RECORDS = 5_000;

/** INV-EXP-005 — link tải hết hạn sau 1 giờ. */
export const LINK_TTL_MS = 60 * 60 * 1000;

/** Năm tài chính của fixture. */
export const FISCAL_YEAR = 2026;

const ACCOUNT_ID = 'acc-001';

/** Fixture — 9 dòng giống `acc/001/a` (prototype `acc003.vm.ts`). */
export interface ExportableRow {
    id: string;
    date: string;
    reference: string;
    description: string;
}

export const EXPORT_ROWS: readonly ExportableRow[] = [
    {id: 'CF001', date: '2026-07-01', reference: 'NAP-001', description: 'Thu tiền bán hàng'},
    {id: 'CF002', date: '2026-07-15', reference: 'WIT-001', description: 'Chi trả nhà cung cấp'},
    {id: 'CF003', date: '2026-08-05', reference: 'WIT-002', description: 'Mua thiết bị mới'},
    {id: 'CF004', date: '2026-08-20', reference: 'NAP-002', description: 'Vốn vay ngân hàng'},
    {id: 'CF005', date: '2026-08-25', reference: 'WIT-003', description: 'Thanh toán kỳ phí'},
    {id: 'CF006', date: '2026-09-01', reference: 'WIT-004', description: 'Lương tháng 9'},
    {id: 'CF007', date: '2026-09-15', reference: 'NAP-003', description: 'Thu tiền khách hàng lớn'},
    {id: 'CF008', date: '2026-09-25', reference: 'WIT-005', description: 'Đầu tư cổ phiếu'},
    {id: 'CF009', date: '2026-09-30', reference: 'WIT-006', description: 'Chi phí cuối kỳ'},
];

const ACC003_REG = defineScreenRegistration({
    path: 'acc/003/a',
    layout: {screenTitle: 'ACC 003'},
});

// ============ ViewModel ============

@Bean(ACC003_REG)
export class Acc003A extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly isOpen = ref(false);
    readonly errorMessage = ref<string | null>(null);

    readonly format = ref<ExportFormat>('PDF');
    readonly dateFrom = ref('');
    readonly dateTo = ref('');
    readonly response = ref<ExportResponse | null>(null);

    /** Fixture dòng xuất được — BE sẽ thay bằng `GET /api/acc/cashflow/statement`. */
    readonly rawRows = ref<ExportableRow[]>(EXPORT_ROWS.map((r) => ({...r})));

    /** Hook test — bật để mock BE trả lỗi. */
    readonly failMode = ref(false);

    /** Hook test — nguồn random cho exportId/downloadUrl. */
    readonly randomSource = ref<() => number>(() => Math.random());

    /** Hook test — mốc thời gian cố định cho generatedAt/expiresAt. */
    readonly nowSource = ref<() => Date>(() => new Date());

    /** URL đã tải — phục vụ test BR-ACC003A-010. */
    downloadedUrl: string | null = null;

    /** Số lần gọi BE trong phiên. */
    readonly fetchCount = ref(0);

    /** Số lần submit được thực hiện. */
    readonly submitCount = ref(0);

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isIdle = computed(() => this.state.value === 'IDLE');
    readonly isValidating = computed(() => this.state.value === 'VALIDATING');
    readonly isGenerating = computed(() => this.state.value === 'GENERATING');
    readonly isSuccess = computed(() => this.state.value === 'SUCCESS');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isClosed = computed(() => this.state.value === 'CLOSED');
    readonly isFormVisible = computed(
        () => this.isOpen.value && !this.isSuccess.value && !this.isLoading.value,
    );
    readonly isLocked = computed(() => this.isGenerating.value);

    readonly formatOptions = computed<SelectOption[]>(() =>
        EXPORT_FORMATS.map((f) => ({text: f.label, value: f.value})),
    );

    readonly confirmLabel = computed(() =>
        this.isGenerating.value ? ACC003_MSG.generating : ACC003_MSG.startExport,
    );

    // ---- computed: estimate (BR-ACC003A-004) ----
    /** Số dòng fixture nằm trong khoảng ngày đã chọn. */
    readonly recordEstimate = computed<number>(() => this.rowsInRange().length);

    readonly isTooLarge = computed(() => this.recordEstimate.value > MAX_RECORDS);

    // ---- computed: validation (INV-EXP-001..004, 006) ----
    readonly dateError = computed<string | null>(() => {
        const from = this.dateFrom.value.trim();
        const to = this.dateTo.value.trim();
        if (from !== '' && to !== '' && from > to) {
            return ACC003_MSG.dateInvalid;
        }
        return null;
    });

    /** INV-EXP-003 — soft warning, không chặn. */
    readonly isOutsideFiscalYear = computed(() => {
        const dates = this.rowsInRange().map((r) => r.date);
        if (dates.length === 0) {
            return false;
        }
        const years = new Set(dates.map((d) => Number(d.slice(0, 4))));
        return [...years].some((y) => y !== FISCAL_YEAR);
    });

    readonly noData = computed(() => this.recordEstimate.value === 0);

    /** INV-EXP-002/004/006 — điều kiện chặn export (key i18n hoặc null). */
    readonly blockReason = computed<string | null>(() => {
        if (this.dateError.value !== null) {
            return this.dateError.value;
        }
        if (this.noData.value) {
            return ACC003_MSG.noData;
        }
        if (this.isTooLarge.value) {
            return ACC003_MSG.tooLarge;
        }
        return null;
    });

    /** BR-ACC003A-002 — SDL R36 enable rule. */
    readonly isFormValid = computed(() => this.blockReason.value === null);

    readonly canExport = computed(
        () => this.isFormValid.value && !this.isGenerating.value && !this.isSuccess.value,
    );

    /** INV-EXP-005 — link tải đã hết hạn. */
    readonly isExpired = computed(() => {
        const res = this.response.value;
        if (res === null) {
            return false;
        }
        const at = new Date(res.expiresAt).getTime();
        return Number.isFinite(at) ? this.nowSource.value().getTime() > at : false;
    });

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.openModal();
    }

    destroy(): void {}

    // ---- open / close ----
    /** SPEC §6 `openModal` — BR-ACC003A-001. */
    async openModal(): Promise<void> {
        this.isOpen.value = true;
        this.errorMessage.value = null;

        await this.loadDefaults();
        if (this.state.value !== 'LOADED') {
            return;
        }

        this.format.value = 'PDF';
        this.dateFrom.value = '';
        this.dateTo.value = '';
        this.response.value = null;
        this.state.value = 'IDLE';
    }

    /** Pre-fetch estimate defaults — LOADING → LOADED/ERROR. */
    async loadDefaults(): Promise<void> {
        this.state.value = 'LOADING';
        this.errorMessage.value = null;

        try {
            await this.fetchDefaults();
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC003_MSG.generateError;
        }
    }

    /** SPEC §6 `cancel` / `close` — BR-ACC003A-011. */
    closeModal(): void {
        this.isOpen.value = false;
        this.state.value = 'CLOSED';
        this.response.value = null;
        this.dateFrom.value = '';
        this.dateTo.value = '';
    }

    async reopen(): Promise<void> {
        await this.openModal();
    }

    // ---- form ----
    /** BR-ACC003A-012 — format/ngày đổi → VALIDATING → IDLE. */
    setFormat(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        this.format.value = this.pickFormat(raw);
        this.revalidate();
    }

    setDateFrom(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        this.dateFrom.value = typeof raw === 'string' ? raw : '';
        this.revalidate();
    }

    setDateTo(raw: unknown): void {
        if (this.isLocked.value) {
            return;
        }
        this.dateTo.value = typeof raw === 'string' ? raw : '';
        this.revalidate();
    }

    // ---- submit ----
    /** SPEC §6 `startExport` — BR-ACC003A-007/008. */
    async startExport(): Promise<void> {
        if (!this.canExport.value) {
            return;
        }

        this.state.value = 'GENERATING';
        this.errorMessage.value = null;

        try {
            const res = await this.generateExport();
            this.response.value = res;
            this.state.value = 'SUCCESS';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = ACC003_MSG.generateError;
        }
    }

    /** SPEC §6 `retryBtn` — BR-ACC003A-009. */
    async retry(): Promise<void> {
        if (this.isGenerating.value) {
            return;
        }
        this.response.value = null;
        this.errorMessage.value = null;
        await this.startExport();
    }

    /** SPEC §6 `downloadFile` — BR-ACC003A-010. */
    downloadFile(): boolean {
        const res = this.response.value;
        if (res === null || this.isExpired.value) {
            return false;
        }
        this.downloadedUrl = res.downloadUrl;
        return true;
    }

    // ---- helpers ----
    extOf(format: ExportFormat): string {
        const hit = EXPORT_FORMATS.find((f) => f.value === format);
        return hit ? hit.ext : 'pdf';
    }

    formatLabelOf(format: ExportFormat): string {
        const hit = EXPORT_FORMATS.find((f) => f.value === format);
        return hit ? hit.label : format;
    }

    formatDateTime(iso: string): string {
        if (iso === '') {
            return '—';
        }
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        return `${this.pad(d.getDate())}/${this.pad(d.getMonth() + 1)}/${d.getFullYear()} ${this.pad(d.getHours())}:${this.pad(d.getMinutes())}`;
    }

    /** Tên file mặc định — `cashflow_{scope}.{ext}`. */
    buildFileName(format: ExportFormat): string {
        const from = this.dateFrom.value.trim();
        const to = this.dateTo.value.trim();
        const scope = from === '' && to === '' ? 'all' : `${from || 'start'}_${to || 'end'}`;
        return `cashflow_${scope}.${this.extOf(format)}`;
    }

    // ---- internals ----
    private pad(n: number): string {
        return String(n).padStart(2, '0');
    }

    private pickFormat(raw: unknown): ExportFormat {
        return typeof raw === 'string' && EXPORT_FORMATS.some((f) => f.value === raw)
            ? (raw as ExportFormat)
            : 'PDF';
    }

    private revalidate(): void {
        const prev = this.state.value;
        if (prev !== 'IDLE' && prev !== 'VALIDATING') {
            return;
        }
        this.state.value = 'VALIDATING';
        this.state.value = 'IDLE';
    }

    /** BR-ACC003A-004 — lọc fixture theo khoảng ngày. */
    private rowsInRange(): ExportableRow[] {
        const from = this.dateFrom.value.trim();
        const to = this.dateTo.value.trim();

        return this.rawRows.value.filter((r) => {
            if (from !== '' && r.date < from) {
                return false;
            }
            if (to !== '' && r.date > to) {
                return false;
            }
            return true;
        });
    }

    /**
     * Mock — `POST /api/acc/cashflow/export` (ALGO-008).
     * TODO(BE): trả `ExportResponse` + URL ký thật (GAP-ACC001-01).
     */
    private async generateExport(): Promise<ExportResponse> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        this.submitCount.value += 1;
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }

        const now = this.nowSource.value();
        const request: ExportRequest = {
            accountId: ACCOUNT_ID,
            format: this.format.value,
            dateFrom: this.dateFrom.value.trim(),
            dateTo: this.dateTo.value.trim(),
        };
        const suffix = Math.floor(1000 + this.randomSource.value() * 9000);

        return {
            exportId: `EXP-${now.getTime()}`,
            format: request.format,
            fileName: this.buildFileName(request.format),
            downloadUrl: `https://mock.local/exports/${ACCOUNT_ID}/${suffix}.${this.extOf(request.format)}`,
            recordCount: this.recordEstimate.value,
            generatedAt: now.toISOString(),
            expiresAt: new Date(now.getTime() + LINK_TTL_MS).toISOString(),
        };
    }

    /**
     * Mock — `GET /api/acc/cashflow/export/defaults` (ước tính mặc định).
     * TODO(BE): trả `recordEstimate` từ BE thay vì đếm fixture (GAP-ACC001-01).
     */
    private async fetchDefaults(): Promise<void> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        this.fetchCount.value += 1;
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }
    }
}