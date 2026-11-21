/**
 * DAT 103 — A: Ngưỡng stale & cảnh báo thiếu field
 *
 * Port từ `.claude/screens/prototype/src/views/dat/103/a/dat103.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT103_A')`).
 *
 * Định nghĩa số ngày coi là stale theo loại nguồn, ngưỡng lệch tiền BCTC–NH,
 * danh sách email và kênh cảnh báo.
 *
 * Backend: mock — prototype dựng `thresholds` trong `loadThresholds()`.
 *   SPEC §7 yêu cầu `/settings/data/stale-thresholds` — chưa tồn tại
 *   (GAP-DAT103-01).
 *
 * Business rule (SPEC §6 domain/design.md):
 *   - BR-DAT103-001/002/003 — `soNgayStaleBCTC|BANK|ARAP` ≥ 1.
 *   - BR-DAT103-004 — BCTC quá hạn → chặn báo cáo quý (cờ stale).
 *   - BR-DAT103-005 — NH quá hạn → CF-01 cảnh báo read-only.
 *   - BR-DAT103-006 — AR/AP quá hạn → badge cảnh báo ở AP-01/AR-01.
 *   - BR-DAT103-007 — |BCTC cash − Bank cash| > ngưỡng lệch → banner CF-01.
 *   - BR-DAT103-008 — email phải đúng định dạng.
 *   - BR-DAT103-010 — test notification cần ≥ 1 recipient và ≥ 1 kênh.
 *
 * Khác prototype: prototype là **danh sách ngưỡng** (current/proposed);
 * SPEC §4 là **form cấu hình** (3 số ngày + % lệch + email + kênh).
 * Port bám SPEC §4/§5, giữ danh sách nguồn của prototype như bảng chẩn đoán
 * (BR-DAT103-004/005/006) và cho bảng đó **phản ứng theo form**.
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'TESTING'
    | 'ERROR';

/** Kênh cảnh báo — enum `KenhCanhBao` (SPEC §7.3). */
export type KenhCanhBao = 'EMAIL' | 'IN_APP' | 'SMS';

/** `StaleThresholdDTO` — cấu hình ngưỡng (SPEC §7.2). */
export interface StaleThresholdDTO {
    soNgayStaleBCTC: number;
    soNgayStaleBANK: number;
    soNgayStaleARAP: number;
    nguongLechTienBctcNh: number;
    emailCanhBao: string[];
    kenhCanhBao: KenhCanhBao[];
    updatedAt: string;
    updatedBy: string;
}

/** `UpdateStaleThresholdDTO` — payload PUT (SPEC §7.1). */
export interface UpdateStaleThresholdDTO {
    soNgayStaleBCTC: number;
    soNgayStaleBANK: number;
    soNgayStaleARAP: number;
    nguongLechTienBctcNh: number;
    emailCanhBao: string[];
    kenhCanhBao: KenhCanhBao[];
}

/** Kết quả `evaluateStaleness()` — một nguồn dữ liệu. */
export interface StaleRowDTO {
    sourceId: string;
    sourceLabel: string;
    /** Số ngày kể từ lần cập nhật gần nhất (mock). */
    ageDays: number;
    /** Ngưỡng đang áp dụng. */
    thresholdDays: number;
    lastUpdate: string;
    stale: boolean;
}

/** `npx`-free email regex — BR-DAT103-008. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT103_MSG = {
    title: 'DAT103A_1',
    save: 'DAT103A_2',
    reset: 'DAT103A_3',
    exportThreshold: 'DAT103A_4',
    empty: 'DAT103A_5',
    error: 'DAT103A_6',
    bctc: 'DAT103A_7',
    bank: 'DAT103A_8',
    arap: 'DAT103A_9',
    driver: 'DAT103A_10',
    threshold: 'DAT103A_11',
    affectedSources: 'DAT103A_12',
    violations: 'DAT103A_13',
    listTitle: 'DAT103A_14',
    staleBySource: 'DAT103A_15',
    deviationAndAlerts: 'DAT103A_16',
    staleBctc: 'DAT103A_17',
    staleBank: 'DAT103A_18',
    staleArap: 'DAT103A_19',
    deviation: 'DAT103A_20',
    emailAlert: 'DAT103A_21',
    channels: 'DAT103A_22',
    notConfigured: 'DAT103A_23',
    emailInvalid: 'DAT103A_24',
    daysInvalid: 'DAT103A_25',
    cancel: 'DAT103A_26',
    testEmail: 'DAT103A_27',
    loading: 'DAT103A_28',
    saving: 'DAT103A_29',
    testing: 'DAT103A_30',
    addEmail: 'DAT103A_31',
    remove: 'DAT103A_32',
    lastUpdated: 'DAT103A_33',
    violation: 'DAT103A_34',
    source: 'DAT103A_35',
    unsaved: 'DAT103A_36',
    retry: 'DAT103A_37',
    chEmail: 'DAT103A_38',
    chInApp: 'DAT103A_39',
    chSms: 'DAT103A_40',
} as const;

/** Giá trị mặc định hệ thống (SPEC §4.3 behavior annotations). */
export interface DefaultThresholds {
    soNgayStaleBCTC: number;
    soNgayStaleBANK: number;
    soNgayStaleARAP: number;
    nguongLechTienBctcNh: number;
    emailCanhBao: string[];
    kenhCanhBao: KenhCanhBao[];
}

export const DEFAULT_THRESHOLDS: DefaultThresholds = {
    soNgayStaleBCTC: 30,
    soNgayStaleBANK: 2,
    soNgayStaleARAP: 3,
    nguongLechTienBctcNh: 5,
    emailCanhBao: ['ketoan@company.com'],
    kenhCanhBao: ['EMAIL', 'IN_APP'],
};

/** Giới hạn cho phép của số ngày — BR-DAT103-001/002/003 (≥ 1). */
export const MIN_STALE_DAYS = 1;

/** Giới hạn trên của ngưỡng lệch (%) — chặn nhập vô nghĩa. */
export const MAX_DEVIATION_PCT = 100;

export const CHANNELS: readonly {value: KenhCanhBao; label: string}[] = [
    {value: 'EMAIL', label: DAT103_MSG.chEmail},
    {value: 'IN_APP', label: DAT103_MSG.chInApp},
    {value: 'SMS', label: DAT103_MSG.chSms},
];

const DAT103_REG = defineScreenRegistration({
    path: 'dat/103/a',
    layout: {screenTitle: 'DAT 103'},
});

// ============ ViewModel ============

@Bean(DAT103_REG)
export class Dat103A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly errorMessage = ref<string | null>(null);

    // ---- form (spec §5) ----
    readonly soNgayStaleBCTC = ref(DEFAULT_THRESHOLDS.soNgayStaleBCTC);
    readonly soNgayStaleBANK = ref(DEFAULT_THRESHOLDS.soNgayStaleBANK);
    readonly soNgayStaleARAP = ref(DEFAULT_THRESHOLDS.soNgayStaleARAP);
    readonly nguongLechTienBctcNh = ref(DEFAULT_THRESHOLDS.nguongLechTienBctcNh);
    readonly emailCanhBao = ref<string[]>([...DEFAULT_THRESHOLDS.emailCanhBao]);
    readonly kenhCanhBao = ref<KenhCanhBao[]>([...DEFAULT_THRESHOLDS.kenhCanhBao]);

    /** Email đang nhập — chỉ vào `emailCanhBao` sau khi hợp lệ (BR-DAT103-008). */
    readonly emailDraft = ref('');

    readonly updatedAt = ref('—');
    readonly updatedBy = ref('—');

    /**
     * Ảnh đã lưu — dùng cho `onCancel` và so sánh DIRTY.
     * Khai báo **sau** `updatedAt`/`updatedBy` vì `snapshot()` đọc cả hai.
     */
    readonly saved = ref<StaleThresholdDTO>(this.snapshot());

    /**
     * Tuổi dữ liệu (ngày) của từng nguồn — mock `lastUpdateDate`.
     * Nguồn: `phase6_3_historical_data_domain.json` effectiveDate 2026-10-05.
     */
    readonly sourceAge = ref<Record<string, {ageDays: number; lastUpdate: string}>>({
        BCTC: {ageDays: 12, lastUpdate: '02/11/2026'},
        BANK: {ageDays: 4, lastUpdate: '10/11/2026'},
        ARAP: {ageDays: 2, lastUpdate: '12/11/2026'},
    });

    /** Chênh lệch tiền BCTC vs NH — mock đầu vào cho BR-DAT103-007. */
    readonly bctcCash = ref(1_250_000_000);
    readonly bankCash = ref(1_180_000_000);

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isTesting = computed(() => this.state.value === 'TESTING');
    readonly isDirty = computed(() => this.state.value === 'DIRTY');
    readonly isBusy = computed(() => this.isLoading.value || this.isSaving.value || this.isTesting.value);

    // ---- computed: validation ----
    /** BR-DAT103-001/002/003 — số ngày phải là số nguyên ≥ 1. */
    readonly bctcDaysError = computed<string | null>(() =>
        this.checkDays(this.soNgayStaleBCTC.value),
    );

    readonly bankDaysError = computed<string | null>(() =>
        this.checkDays(this.soNgayStaleBANK.value),
    );

    readonly arapDaysError = computed<string | null>(() =>
        this.checkDays(this.soNgayStaleARAP.value),
    );

    /** Email đã thêm bị sai định dạng (BR-DAT103-008). */
    readonly emailErrors = computed<string[]>(() =>
        this.emailCanhBao.value.filter((e) => !EMAIL_RE.test(e)),
    );

    /** Email đang nhập sai định dạng. */
    readonly draftEmailError = computed<string | null>(() => {
        const raw = this.emailDraft.value.trim();
        if (raw === '') {
            return null;
        }
        return EMAIL_RE.test(raw) ? null : DAT103_MSG.emailInvalid;
    });

    /** Ngưỡng lệch phải nằm trong [0, 100]. */
    readonly deviationError = computed<string | null>(() => {
        const v = this.nguongLechTienBctcNh.value;
        if (!Number.isFinite(v)) {
            return DAT103_MSG.deviation;
        }
        if (v < 0 || v > MAX_DEVIATION_PCT) {
            return `${DAT103_MSG.deviation} 0–${MAX_DEVIATION_PCT}`;
        }
        return null;
    });

    readonly hasErrors = computed(
        () =>
            this.bctcDaysError.value !== null ||
            this.bankDaysError.value !== null ||
            this.arapDaysError.value !== null ||
            this.emailErrors.value.length > 0 ||
            this.deviationError.value !== null,
    );

    /** BR-DAT103-010 — test notification cần ≥ 1 recipient và ≥ 1 kênh. */
    readonly canTest = computed(
        () =>
            this.emailCanhBao.value.length > 0 &&
            this.emailErrors.value.length === 0 &&
            this.kenhCanhBao.value.length > 0,
    );

    readonly canSave = computed(() => !this.hasErrors.value);

    // ---- computed: staleness (BR-DAT103-004/005/006) ----
    /** `evaluateStaleness()` cho 3 nguồn. */
    readonly staleRows = computed<StaleRowDTO[]>(() => {
        const sources: Array<{id: string; label: string; days: number}> = [
            {id: 'BCTC', label: DAT103_MSG.bctc, days: this.soNgayStaleBCTC.value},
            {id: 'BANK', label: DAT103_MSG.bank, days: this.soNgayStaleBANK.value},
            {id: 'ARAP', label: DAT103_MSG.arap, days: this.soNgayStaleARAP.value},
        ];

        return sources.map((s) => {
            const meta = this.sourceAge.value[s.id] ?? {ageDays: 0, lastUpdate: '—'};
            return {
                sourceId: s.id,
                sourceLabel: s.label,
                ageDays: meta.ageDays,
                thresholdDays: s.days,
                lastUpdate: meta.lastUpdate,
                stale: meta.ageDays > s.days,
            };
        });
    });

    readonly violationCount = computed(() => this.staleRows.value.filter((r) => r.stale).length);

    readonly affectedSources = computed(() => this.staleRows.value.length);

    /** BR-DAT103-007 — |BCTC cash − Bank cash| vượt ngưỡng lệch. */
    readonly cashDeviationPct = computed(() => {
        const base = Math.abs(this.bctcCash.value);
        if (base === 0) {
            return 0;
        }
        return (Math.abs(this.bctcCash.value - this.bankCash.value) / base) * 100;
    });

    readonly cashDeviationBreach = computed(
        () => this.cashDeviationPct.value > this.nguongLechTienBctcNh.value,
    );

    readonly cashDeviationLabel = computed(() => `${this.cashDeviationPct.value.toFixed(2)}%`);

    readonly certClass = computed(() =>
        this.violationCount.value === 0 && !this.cashDeviationBreach.value
            ? 'cert--certified'
            : 'cert--draft',
    );

    /** Trạng thái hiển thị trên command bar. */
    readonly thresholdStatus = computed<string>(() => {
        if (this.hasErrors.value) {
            return DAT103_MSG.daysInvalid;
        }
        if (this.isDirty.value) {
            return DAT103_MSG.unsaved;
        }
        if (this.updatedAt.value === '—') {
            return DAT103_MSG.notConfigured;
        }
        return DAT103_MSG.threshold;
    });

    readonly statusLabel = computed(() =>
        this.isSaving.value ? DAT103_MSG.saving : this.isTesting.value ? DAT103_MSG.testing : '',
    );

    // ---- computed: channel options ----
    readonly channelOptions = computed(() =>
        CHANNELS.map((c) => ({value: c.value, label: c.label, checked: this.kenhCanhBao.value.includes(c.value)})),
    );

    readonly channelLabels = computed(() =>
        this.kenhCanhBao.value.map((k) => {
            const hit = CHANNELS.find((c) => c.value === k);
            return hit ? hit.label : k;
        }),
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
            const dto = await this.fetchThresholds();
            this.applyDto(dto);
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT103_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- form handlers ----
    onBctcDaysChange(raw: unknown): void {
        this.soNgayStaleBCTC.value = this.toNumber(raw, this.soNgayStaleBCTC.value);
        this.markDirty();
    }

    onBankDaysChange(raw: unknown): void {
        this.soNgayStaleBANK.value = this.toNumber(raw, this.soNgayStaleBANK.value);
        this.markDirty();
    }

    onArapDaysChange(raw: unknown): void {
        this.soNgayStaleARAP.value = this.toNumber(raw, this.soNgayStaleARAP.value);
        this.markDirty();
    }

    onDeviationChange(raw: unknown): void {
        this.nguongLechTienBctcNh.value = this.toNumber(raw, this.nguongLechTienBctcNh.value);
        this.markDirty();
    }

    onEmailDraftChange(raw: unknown): void {
        this.emailDraft.value = typeof raw === 'string' ? raw : '';
    }

    /** BR-DAT103-008 — chỉ thêm email khi đúng định dạng. */
    onAddEmail(): void {
        const raw = this.emailDraft.value.trim();
        if (raw === '' || !EMAIL_RE.test(raw)) {
            return;
        }
        if (this.emailCanhBao.value.includes(raw)) {
            this.emailDraft.value = '';
            return;
        }

        this.emailCanhBao.value = [...this.emailCanhBao.value, raw];
        this.emailDraft.value = '';
        this.markDirty();
    }

    onRemoveEmail(email: string): void {
        this.emailCanhBao.value = this.emailCanhBao.value.filter((e) => e !== email);
        this.markDirty();
    }

    /** Toggle một kênh — BR-DAT103-010 yêu cầu ≥ 1 kênh khi gửi thử. */
    onToggleChannel(channel: KenhCanhBao): void {
        this.kenhCanhBao.value = this.kenhCanhBao.value.includes(channel)
            ? this.kenhCanhBao.value.filter((c) => c !== channel)
            : [...this.kenhCanhBao.value, channel];
        this.markDirty();
    }

    // ---- actions ----
    /** Lưu — chặn khi còn lỗi validate (SPEC §8). */
    async onSave(): Promise<void> {
        if (!this.canSave.value) {
            return;
        }

        this.state.value = 'SAVING';
        this.errorMessage.value = null;

        try {
            const dto = await this.updateThresholds(this.toUpdateRequest());
            this.applyDto(dto);
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT103_MSG.error;
        }
    }

    /** Hủy — hoàn tác về bản đã lưu. */
    onCancel(): void {
        this.applyDto(this.saved.value);
        this.state.value = 'LOADED';
        this.errorMessage.value = null;
    }

    /** Đặt lại về mặc định hệ thống (prototype `resetThreshold`). */
    onReset(): void {
        this.soNgayStaleBCTC.value = DEFAULT_THRESHOLDS.soNgayStaleBCTC;
        this.soNgayStaleBANK.value = DEFAULT_THRESHOLDS.soNgayStaleBANK;
        this.soNgayStaleARAP.value = DEFAULT_THRESHOLDS.soNgayStaleARAP;
        this.nguongLechTienBctcNh.value = DEFAULT_THRESHOLDS.nguongLechTienBctcNh;
        this.emailCanhBao.value = [...DEFAULT_THRESHOLDS.emailCanhBao];
        this.kenhCanhBao.value = [...DEFAULT_THRESHOLDS.kenhCanhBao];
        this.emailDraft.value = '';
        this.markDirty();
    }

    /**
     * BR-DAT103-010 — gửi thử. Chặn khi chưa có recipient hoặc kênh.
     * `target` là email cụ thể (rỗng = gửi cho toàn bộ danh sách).
     */
    async onTest(target = ''): Promise<void> {
        if (!this.canTest.value) {
            return;
        }

        const email = target.trim() !== '' ? target.trim() : this.emailCanhBao.value[0];
        if (email !== undefined && !EMAIL_RE.test(email)) {
            return;
        }

        this.state.value = 'TESTING';

        const ok = await this.sendTestNotification({
            email,
            kenh: this.kenhCanhBao.value[0],
        });

        this.testResult = ok;
        this.state.value = this.isDirtySnapshot() ? 'DIRTY' : 'LOADED';
    }

    /** Kết quả lần gửi thử gần nhất — phục vụ test. */
    testResult: boolean | null = null;

    /** Xuất cấu hình — prototype `exportThreshold`. */
    onExport(): void {
        this.lastNavigation = `export:${this.updatedAt.value}`;
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    // ---- helpers ----
    channelLabel(channel: KenhCanhBao): string {
        const hit = CHANNELS.find((c) => c.value === channel);
        return hit ? hit.label : channel;
    }

    /** Nhãn trạng thái một dòng staleness. */
    staleLabel(row: StaleRowDTO): string {
        return row.stale ? DAT103_MSG.violation : DAT103_MSG.threshold;
    }

    staleClass(row: StaleRowDTO): string {
        return row.stale ? 'dat103-badge--error' : 'dat103-badge--ok';
    }

    /** Số tiền định dạng VN — phục vụ bảng lệch tiền. */
    formatMoney(value: number): string {
        return value.toLocaleString('vi-VN');
    }

    // ---- internals ----
    private markDirty(): void {
        if (this.state.value === 'LOADED' || this.state.value === 'DIRTY') {
            this.state.value = 'DIRTY';
        }
    }

    private applyDto(dto: StaleThresholdDTO): void {
        this.soNgayStaleBCTC.value = dto.soNgayStaleBCTC;
        this.soNgayStaleBANK.value = dto.soNgayStaleBANK;
        this.soNgayStaleARAP.value = dto.soNgayStaleARAP;
        this.nguongLechTienBctcNh.value = dto.nguongLechTienBctcNh;
        this.emailCanhBao.value = [...dto.emailCanhBao];
        this.kenhCanhBao.value = [...dto.kenhCanhBao];
        this.updatedAt.value = dto.updatedAt;
        this.updatedBy.value = dto.updatedBy;
        this.saved.value = this.snapshot();
        this.emailDraft.value = '';
    }

    private snapshot(): StaleThresholdDTO {
        return {
            soNgayStaleBCTC: this.soNgayStaleBCTC.value,
            soNgayStaleBANK: this.soNgayStaleBANK.value,
            soNgayStaleARAP: this.soNgayStaleARAP.value,
            nguongLechTienBctcNh: this.nguongLechTienBctcNh.value,
            emailCanhBao: [...this.emailCanhBao.value],
            kenhCanhBao: [...this.kenhCanhBao.value],
            updatedAt: this.updatedAt.value,
            updatedBy: this.updatedBy.value,
        };
    }

    private toUpdateRequest(): UpdateStaleThresholdDTO {
        return {
            soNgayStaleBCTC: this.soNgayStaleBCTC.value,
            soNgayStaleBANK: this.soNgayStaleBANK.value,
            soNgayStaleARAP: this.soNgayStaleARAP.value,
            nguongLechTienBctcNh: this.nguongLechTienBctcNh.value,
            emailCanhBao: [...this.emailCanhBao.value],
            kenhCanhBao: [...this.kenhCanhBao.value],
        };
    }

    private isDirtySnapshot(): boolean {
        const a = JSON.stringify(this.snapshot());
        const b = JSON.stringify(this.saved.value);
        return a !== b;
    }

    /** BR-DAT103-001/002/003 — số ngày nguyên ≥ 1. */
    private checkDays(value: number): string | null {
        if (!Number.isFinite(value)) {
            return DAT103_MSG.daysInvalid;
        }
        if (!Number.isInteger(value)) {
            return DAT103_MSG.daysInvalid;
        }
        if (value < MIN_STALE_DAYS) {
            return DAT103_MSG.daysInvalid;
        }
        return null;
    }

    private toNumber(raw: unknown, fallback: number): number {
        if (typeof raw === 'number' && Number.isFinite(raw)) {
            return raw;
        }
        if (typeof raw === 'string' && raw.trim() !== '') {
            const parsed = Number(raw);
            if (Number.isFinite(parsed)) {
                return parsed;
            }
        }
        return fallback;
    }

    /**
     * Mock — prototype `loadThresholds()`.
     * TODO(BE): thay bằng `GET /settings/data/stale-thresholds` (GAP-DAT103-01).
     */
    private async fetchThresholds(): Promise<StaleThresholdDTO> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return {
            soNgayStaleBCTC: DEFAULT_THRESHOLDS.soNgayStaleBCTC,
            soNgayStaleBANK: DEFAULT_THRESHOLDS.soNgayStaleBANK,
            soNgayStaleARAP: DEFAULT_THRESHOLDS.soNgayStaleARAP,
            nguongLechTienBctcNh: DEFAULT_THRESHOLDS.nguongLechTienBctcNh,
            emailCanhBao: [...DEFAULT_THRESHOLDS.emailCanhBao],
            kenhCanhBao: [...DEFAULT_THRESHOLDS.kenhCanhBao],
            updatedAt: '2026-10-15T08:00:00Z',
            updatedBy: 'ketoan@company.com',
        };
    }

    /**
     * Mock — `PUT /settings/data/stale-thresholds`.
     * TODO(BE): thay bằng HTTP (GAP-DAT103-01).
     */
    private async updateThresholds(req: UpdateStaleThresholdDTO): Promise<StaleThresholdDTO> {
        await new Promise((resolve) => setTimeout(resolve, 400));
        return {...req, updatedAt: '2026-11-14T14:00:00Z', updatedBy: 'ketoan@company.com'};
    }

    /**
     * Mock — `POST /settings/data/stale-thresholds/test`.
     * TODO(BE): thay bằng HTTP (GAP-DAT103-01).
     */
    private async sendTestNotification(req: {email?: string; kenh: KenhCanhBao}): Promise<boolean> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return req.email !== undefined && req.kenh !== undefined;
    }
}