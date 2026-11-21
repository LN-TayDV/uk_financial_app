/**
 * DAT 201 — A: Chi tiết kiểm tra dữ liệu (Validation Detail)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT201_A')`).
 * Prototype `.claude/screens/prototype/src/views/dat/201/a/dat201.vm.ts` là màn
 * "Tham chiếu FKB" — không liên quan SPEC §4, nên port bám SPEC.
 *
 * Xem chi tiết một kết quả kiểm tra: tóm tắt, danh sách lỗi và sửa lỗi
 * (SPEC §4 SDL-A T2 — Detail + Tabs).
 *
 * Backend: mock — SPEC §7 yêu cầu `GET /data/validation/{id}`,
 * `POST /data/validation/{id}/fix`, `POST /data/validation/{id}/skip`;
 * chưa tồn tại (GAP-DAT201-01).
 *
 * Business rule (SPEC §10 là placeholder nên bộ BR dưới đây là local, chốt theo §4–§9):
 *   - BR-DAT201-001 — `validationId` không có trong store → EMPTY (§8).
 *   - BR-DAT201-002 — `criticalErrors` = số dòng CRITICAL chưa xử lý.
 *   - BR-DAT201-003 — `warningErrors` = số dòng WARNING chưa xử lý.
 *   - BR-DAT201-004 — Sửa lỗi chỉ tác động dòng CRITICAL; bỏ qua chỉ tác động WARNING.
 *   - BR-DAT201-005 — hết dòng chưa xử lý sau sửa → status FIXED; sau bỏ qua → SKIPPED.
 *   - BR-DAT201-006 — chặn sửa/bỏ qua khi không còn dòng phù hợp.
 *   - BR-DAT201-007 — đổi tab không gọi BE, không đổi state.
 *   - BR-DAT201-008 — chỉ áp dụng gợi ý khi `giaTriDeXuat` khác rỗng.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'FIXING' | 'SKIPPED';

/** Tab Z-WORK — SPEC §4.2. */
export type ValidationTabId = 'SUMMARY' | 'ERRORS' | 'FIX';

export type ValidationSeverity = 'CRITICAL' | 'WARNING';

/** `ValidationDTO.status` (SPEC §7.2). */
export type ValidationStatus = 'PENDING' | 'FIXED' | 'SKIPPED';

export interface ValidationErrorDTO {
    maLoi: string;
    /** Trường dữ liệu bị lỗi — dùng ở tab Sửa lỗi. */
    maTruong: string;
    moTa: string;
    mucDo: ValidationSeverity;
    giaTriHienTai: string;
    giaTriDeXuat: string;
    daXuLy: boolean;
    cachXuLy: 'FIXED' | 'SKIPPED' | null;
}

/** `ValidationDTO` (SPEC §7.2). */
export interface ValidationDTO {
    code: string;
    totalErrors: number;
    criticalErrors: number;
    warningErrors: number;
    status: ValidationStatus;
    /** Nguồn dữ liệu bị kiểm tra (BCTC/BANK/ARAP). */
    maNguon: string;
    thoiDiemChay: string;
    errors: ValidationErrorDTO[];
}

/** `ValidationRequest` (SPEC §7.1) — `requiredParams: validationId`. */
export interface ValidationRequest {
    validationId: string;
}

// ============ Constants ============

export const DAT201_MSG = {
    title: 'DAT201A_1',
    back: 'DAT201A_2',
    fix: 'DAT201A_3',
    skip: 'DAT201A_4',
    tabSummary: 'DAT201A_5',
    tabErrors: 'DAT201A_6',
    tabFix: 'DAT201A_7',
    maKiemTra: 'DAT201A_8',
    tongLoi: 'DAT201A_9',
    loiNghiTrong: 'DAT201A_10',
    loiCanhBao: 'DAT201A_11',
    loading: 'DAT201A_12',
    fixOk: 'DAT201A_13',
    fixFail: 'DAT201A_14',
    skipOk: 'DAT201A_15',
    empty: 'DAT201A_16',
    retry: 'DAT201A_17',
    error: 'DAT201A_18',
    colMaLoi: 'DAT201A_19',
    colTruong: 'DAT201A_20',
    colMoTa: 'DAT201A_21',
    colMucDo: 'DAT201A_22',
    colHienTai: 'DAT201A_23',
    colDeXuat: 'DAT201A_24',
    colTrangThai: 'DAT201A_25',
    mucDoCritical: 'DAT201A_26',
    mucDoWarning: 'DAT201A_27',
    daXuLy: 'DAT201A_28',
    chuaXuLy: 'DAT201A_29',
    applyFix: 'DAT201A_30',
    useSuggestion: 'DAT201A_31',
    summaryTitle: 'DAT201A_32',
    errorsTitle: 'DAT201A_33',
    fixTitle: 'DAT201A_34',
    noError: 'DAT201A_35',
    source: 'DAT201A_36',
    runAt: 'DAT201A_37',
    statusPpending: 'DAT201A_38',
    statusFixed: 'DAT201A_39',
    statusSkipped: 'DAT201A_40',
} as const;

export const TABS: readonly {id: ValidationTabId; label: string}[] = [
    {id: 'SUMMARY', label: DAT201_MSG.tabSummary},
    {id: 'ERRORS', label: DAT201_MSG.tabErrors},
    {id: 'FIX', label: DAT201_MSG.tabFix},
];

const SEVERITIES: readonly ValidationSeverity[] = ['CRITICAL', 'WARNING'];

export {SEVERITIES};

/** Mock store — thay bằng `GET /data/validation/{id}` (GAP-DAT201-01). */
const VALIDATION_STORE: Readonly<Record<string, ValidationDTO>> = {
    'VAL-201': {
        code: 'VAL-201',
        totalErrors: 12,
        criticalErrors: 3,
        warningErrors: 9,
        status: 'PENDING',
        maNguon: 'BCTC',
        thoiDiemChay: '2026-11-10T02:00:00Z',
        errors: [
            {
                maLoi: 'ERR-001',
                maTruong: 'MaTaiKhoan',
                moTa: 'Mã tài khoản không tồn tại trong hệ thống danh mục.',
                mucDo: 'CRITICAL',
                giaTriHienTai: 'TK999',
                giaTriDeXuat: '999',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-002',
                maTruong: 'ThangKeToan',
                moTa: 'Kỳ kế toán ngoài phạm vi cho phép.',
                mucDo: 'CRITICAL',
                giaTriHienTai: '13',
                giaTriDeXuat: '12',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-003',
                maTruong: 'DonViTienTe',
                moTa: 'Đơn vị tiền tệ không hợp lệ.',
                mucDo: 'CRITICAL',
                giaTriHienTai: 'USDX',
                giaTriDeXuat: 'USD',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-004',
                maTruong: 'TenTaiKhoan',
                moTa: 'Tên tài khoản rỗng ở dòng 4.',
                mucDo: 'WARNING',
                giaTriHienTai: '',
                giaTriDeXuat: 'Phải thu khác',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-005',
                maTruong: 'TenTaiKhoan',
                moTa: 'Tên tài khoản rỗng ở dòng 5.',
                mucDo: 'WARNING',
                giaTriHienTai: '',
                giaTriDeXuat: 'Phải trả khác',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-006',
                maTruong: 'TenTaiKhoan',
                moTa: 'Tên tài khoản rỗng ở dòng 6.',
                mucDo: 'WARNING',
                giaTriHienTai: '',
                giaTriDeXuat: 'Chi phí khác',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-007',
                maTruong: 'SoDuCuoi',
                moTa: 'Số dư cuối âm — cần đối chiếu.',
                mucDo: 'WARNING',
                giaTriHienTai: '-1250000',
                giaTriDeXuat: '1250000',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-008',
                maTruong: 'SoDuDau',
                moTa: 'Số dư đầu không khớp số dư cuối kỳ trước.',
                mucDo: 'WARNING',
                giaTriHienTai: '980000000',
                giaTriDeXuat: '1180000000',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-009',
                maTruong: 'PhatSinhNo',
                moTa: 'Phát sinh Nợ lớn hơn phát sinh Có bất thường.',
                mucDo: 'WARNING',
                giaTriHienTai: '5200000000',
                giaTriDeXuat: '4200000000',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-010',
                maTruong: 'MaDong',
                moTa: 'Trùng mã dòng trong cùng tập dữ liệu.',
                mucDo: 'WARNING',
                giaTriHienTai: 'ROW-0012',
                giaTriDeXuat: 'ROW-0013',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-011',
                maTruong: 'MaChiNhanh',
                moTa: 'Thiếu mã chi nhánh ở dòng 11.',
                mucDo: 'WARNING',
                giaTriHienTai: '',
                giaTriDeXuat: 'CN001',
                daXuLy: false,
                cachXuLy: null,
            },
            {
                maLoi: 'ERR-012',
                maTruong: 'PhatSinhCo',
                moTa: 'Giá trị không đúng kiểu số.',
                mucDo: 'WARNING',
                giaTriHienTai: '1.2O0',
                giaTriDeXuat: '1200',
                daXuLy: false,
                cachXuLy: null,
            },
        ],
    },
    'VAL-202': {
        code: 'VAL-202',
        totalErrors: 0,
        criticalErrors: 0,
        warningErrors: 0,
        status: 'FIXED',
        maNguon: 'BANK',
        thoiDiemChay: '2026-11-09T02:00:00Z',
        errors: [],
    },
    'VAL-203': {
        code: 'VAL-203',
        totalErrors: 5,
        criticalErrors: 0,
        warningErrors: 5,
        status: 'PENDING',
        maNguon: 'ARAP',
        thoiDiemChay: '2026-11-08T02:00:00Z',
        errors: ['AR-01', 'AR-02', 'AR-03', 'AR-04', 'AR-05'].map((maLoi, i) => ({
            maLoi,
            maTruong: 'ThangKeToan',
            moTa: `Kỳ kế toán ${i + 1} chưa có đối chiếu công nợ.`,
            mucDo: 'WARNING' as ValidationSeverity,
            giaTriHienTai: 'Chưa đối chiếu',
            giaTriDeXuat: 'Đã đối chiếu',
            daXuLy: false,
            cachXuLy: null,
        })),
    },
};

const DAT201_REG = defineScreenRegistration({
    path: 'dat/201/a',
    layout: {screenTitle: 'DAT 201'},
});

// ============ ViewModel ============

@Bean(DAT201_REG)
export class Dat201A extends ScreenModel {
    // ---- state (§9) ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string | null>(null);

    /** `requiredParams: validationId` (SPEC §3.2). */
    readonly validationId = ref('VAL-201');

    readonly validation = ref<ValidationDTO | null>(null);
    readonly errors = ref<ValidationErrorDTO[]>([]);
    readonly activeTab = ref<ValidationTabId>('SUMMARY');

    /** Hook test — bật để mock BE trả lỗi (screen chưa có HTTP thật). */
    readonly failMode = ref(false);

    /** Kết quả lần sửa/bỏ qua gần nhất — phục vụ test. */
    fixResult: boolean | null = null;
    skipResult: boolean | null = null;

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isFixing = computed(() => this.state.value === 'FIXING');
    readonly isLoaded = computed(() => this.state.value === 'LOADED');
    readonly isSkipped = computed(() => this.state.value === 'SKIPPED');
    readonly isBusy = computed(() => this.isLoading.value || this.isFixing.value);

    /** BR-DAT201-001 — LOADED nhưng không có bản ghi kiểm tra. */
    readonly isEmpty = computed(() => this.isLoaded.value && this.validation.value === null);

    readonly tabOptions = computed(() => TABS.map((t) => ({id: t.id, label: t.label})));

    // ---- computed: đếm lỗi (BR-DAT201-002/003) ----
    /** BR-DAT201-002 — CRITICAL chưa xử lý. */
    readonly criticalErrors = computed(
        () => this.errors.value.filter((e) => e.mucDo === 'CRITICAL' && !e.daXuLy).length,
    );

    /** BR-DAT201-003 — WARNING chưa xử lý. */
    readonly warningErrors = computed(
        () => this.errors.value.filter((e) => e.mucDo === 'WARNING' && !e.daXuLy).length,
    );

    readonly totalErrors = computed(() => this.criticalErrors.value + this.warningErrors.value);

    readonly processedCount = computed(() => this.errors.value.filter((e) => e.daXuLy).length);

    readonly hasCritical = computed(() => this.criticalErrors.value > 0);
    readonly hasWarnings = computed(() => this.warningErrors.value > 0);

    /** BR-DAT201-006. */
    readonly canFix = computed(() => this.isLoaded.value && this.hasCritical.value);
    readonly canSkip = computed(() => this.isLoaded.value && this.hasWarnings.value);

    readonly statusLabel = computed(() => (this.isFixing.value ? DAT201_MSG.fix : ''));

    /** Tóm tắt tab SUMMARY — nhãn i18n key. */
    readonly summaryRows = computed(() => [
        {label: DAT201_MSG.maKiemTra, value: this.validation.value?.code ?? '—'},
        {label: DAT201_MSG.tongLoi, value: String(this.totalErrors.value)},
        {label: DAT201_MSG.loiNghiTrong, value: String(this.criticalErrors.value)},
        {label: DAT201_MSG.loiCanhBao, value: String(this.warningErrors.value)},
        {label: DAT201_MSG.source, value: this.validation.value?.maNguon ?? '—'},
    ]);

    readonly certClass = computed(() => (this.totalErrors.value === 0 ? 'cert--certified' : 'cert--draft'));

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
            const dto = await this.fetchValidation(this.validationId.value);
            this.applyDto(dto);
            this.state.value = 'LOADED';
        } catch {
            this.validation.value = null;
            this.errors.value = [];
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT201_MSG.error;
        }
    }

    /** BR-DAT201-008 — retry sau ERROR. */
    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- tabs ----
    /** BR-DAT201-007 — đổi tab không gọi BE, không đổi state. */
    setTab(tab: ValidationTabId): void {
        this.activeTab.value = tab;
    }

    openValidation(validationId: string): void {
        this.validationId.value = validationId;
        void this.loadData();
    }

    // ---- actions ----
    /** SPEC §6 — Sửa lỗi (Z-CMD PRI). BR-DAT201-004/005. */
    async onFix(): Promise<void> {
        if (!this.canFix.value) {
            return;
        }

        const ids = this.errors.value.filter((e) => e.mucDo === 'CRITICAL' && !e.daXuLy).map((e) => e.maLoi);
        if (ids.length === 0) {
            return;
        }

        this.state.value = 'FIXING';
        this.errorMessage.value = null;

        try {
            const ok = await this.fixValidation(this.validationId.value, ids);
            this.fixResult = ok;
            if (ok) {
                this.markHandled(ids, 'FIXED');
            }
            this.state.value = 'LOADED';
        } catch {
            this.fixResult = false;
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT201_MSG.fixFail;
        }
    }

    /** BR-DAT201-008 — áp dụng gợi ý cho một dòng (tab Sửa lỗi). */
    onApplyFix(maLoi: string): void {
        if (!this.isLoaded.value) {
            return;
        }
        const row = this.errors.value.find((e) => e.maLoi === maLoi);
        if (row === undefined || row.daXuLy || row.giaTriDeXuat.trim() === '') {
            return;
        }
        this.markHandled([maLoi], 'FIXED');
    }

    /** Sao chép giá trị gợi ý vào giá trị hiện tại của dòng. */
    onUseSuggestion(maLoi: string): void {
        const row = this.errors.value.find((e) => e.maLoi === maLoi);
        if (row === undefined || row.giaTriDeXuat.trim() === '') {
            return;
        }
        row.giaTriHienTai = row.giaTriDeXuat;
        this.errors.value = [...this.errors.value];
    }

    /** SPEC §6 — Bỏ qua (Z-CMD SEC). BR-DAT201-004/005. */
    async onSkip(): Promise<void> {
        if (!this.canSkip.value) {
            return;
        }

        const ids = this.errors.value.filter((e) => e.mucDo === 'WARNING' && !e.daXuLy).map((e) => e.maLoi);
        if (ids.length === 0) {
            return;
        }

        this.state.value = 'FIXING';

        try {
            const ok = await this.skipValidation(this.validationId.value, ids);
            this.skipResult = ok;
            if (ok) {
                this.markHandled(ids, 'SKIPPED');
            }
            this.state.value = 'LOADED';
        } catch {
            this.skipResult = false;
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT201_MSG.error;
        }
    }

    /** SPEC §6 — Quay lại DAT-002. */
    onBack(): void {
        this.lastNavigation = 'dat/002/a';
    }

    // ---- helpers ----
    severityLabel(severity: ValidationSeverity): string {
        return severity === 'CRITICAL' ? DAT201_MSG.mucDoCritical : DAT201_MSG.mucDoWarning;
    }

    severityClass(severity: ValidationSeverity): string {
        return severity === 'CRITICAL' ? 'dat201-badge--error' : 'dat201-badge--warn';
    }

    handledLabel(row: ValidationErrorDTO): string {
        return row.daXuLy ? DAT201_MSG.daXuLy : DAT201_MSG.chuaXuLy;
    }

    handledClass(row: ValidationErrorDTO): string {
        return row.daXuLy ? 'dat201-badge--ok' : 'dat201-badge--outline';
    }

    validationStatusLabel(status: ValidationStatus): string {
        if (status === 'FIXED') {
            return DAT201_MSG.statusFixed;
        }
        if (status === 'SKIPPED') {
            return DAT201_MSG.statusSkipped;
        }
        return DAT201_MSG.statusPpending;
    }

    /** dd/MM/yyyy HH:mm. */
    formatDateTime(iso: string): string {
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) {
            return '—';
        }
        const pad = (n: number): string => String(n).padStart(2, '0');
        return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    // ---- internals ----
    private applyDto(dto: ValidationDTO | null): void {
        if (dto === null) {
            this.validation.value = null;
            this.errors.value = [];
            return;
        }
        this.validation.value = dto;
        this.errors.value = dto.errors.map((e) => ({...e}));
        this.activeTab.value = 'SUMMARY';
    }

    /** BR-DAT201-005 — cập nhật status sau khi xử lý. */
    private markHandled(ids: string[], cachXuLy: 'FIXED' | 'SKIPPED'): void {
        const wanted = new Set(ids);
        this.errors.value = this.errors.value.map((e) =>
            wanted.has(e.maLoi) ? {...e, daXuLy: true, cachXuLy} : e,
        );

        const remaining = this.errors.value.filter((e) => !e.daXuLy).length;
        if (this.validation.value !== null) {
            const nextStatus: ValidationStatus = remaining === 0 ? cachXuLy : 'PENDING';
            this.validation.value = {
                ...this.validation.value,
                totalErrors: remaining,
                criticalErrors: this.criticalErrors.value,
                warningErrors: this.warningErrors.value,
                status: nextStatus,
            };
        }
    }

    /**
     * Mock — prototype không có API thật.
     * TODO(BE): `GET /data/validation/{id}` (GAP-DAT201-01).
     */
    private async fetchValidation(validationId: string): Promise<ValidationDTO | null> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        if (this.failMode.value) {
            throw new Error('mock-be-failure');
        }
        const hit = VALIDATION_STORE[validationId];
        if (hit === undefined) {
            return null;
        }
        return {...hit, errors: hit.errors.map((e) => ({...e}))};
    }

    /**
     * Mock — `POST /data/validation/{id}/fix`.
     * TODO(BE): trả kết quả xử lý thật (GAP-DAT201-01).
     */
    private async fixValidation(validationId: string, ids: string[]): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        const known = ids.every((id) => id.trim() !== '');
        return known && validationId.trim() !== '';
    }

    /**
     * Mock — `POST /data/validation/{id}/skip`.
     * TODO(BE): GAP-DAT201-01.
     */
    private async skipValidation(validationId: string, ids: string[]): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 120));
        return ids.length > 0;
    }
}