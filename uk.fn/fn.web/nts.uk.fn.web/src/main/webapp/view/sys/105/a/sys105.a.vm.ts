/**
 * SYS 105 — A: Kỳ phân tích (Current period)
 *
 * Pattern học từ `.claude/screens/prototype/src/views/sys/105/a/sys105.vm.ts`
 * (state machine + EMPTY + period label suy ra), port sang contract `uk.vue` MVVM:
 * `@Bean` + `ScreenModel` + `getModel('SYS105_A')`.
 *
 * Capability: C4 — `CurrentPeriodSettings` (kỳ phân tích đang chọn; ngữ cảnh toàn cục).
 * Contract:   `GET/PUT /api/v1/sys/period` → `uk.core/fixtures/api_registry/sys-period.json`
 * Spine:      danh sách kỳ khả dụng do backend trả về (`availablePeriods`).
 * Downstream: HOME / CFO-* / FORM-* / CF-* / APAR-* / DATA-* reload theo `GlobalPeriodChanged`.
 *
 * Business rules (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS105-01 — `periodId` phải nằm trong `availablePeriods`.
 *   - BR-SYS105-03 — `dataStatus` chuẩn hoá về READY / INCOMPLETE / STALE / UNKNOWN.
 *   - BR-SYS105-05 — rỗng `availablePeriods` → trạng thái EMPTY.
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
    | 'SAVED'
    | 'EMPTY'
    | 'ERROR';

/** Trạng thái dữ liệu của kỳ — chuẩn hoá từ `dataStatus` của backend. */
export type DataStatus = 'READY' | 'INCOMPLETE' | 'STALE' | 'UNKNOWN';

export interface PeriodResponse {
    periodId?: string;
    periodLabel?: string;
    asOf?: string;
    grain?: string;
    dataStatus?: string;
    availablePeriods?: string[];
}

export type FormErrors = Partial<Record<'periodId', string>>;

// ============ Constants ============

export const SYS_API_BASE = '/api/v1/sys';

export const SYS105_MSG = {
    loading: 'SYS105A_3',
    error: 'SYS105A_4',
    saved: 'SYS105A_15',
    saveFailed: 'SYS105A_17',
    sectionPeriod: 'SYS105A_7',
    colPeriod: 'SYS105A_8',
    colAsOf: 'SYS105A_9',
    colStatus: 'SYS105_COL_STATUS',
    currentPeriod: 'SYS105A_10',
    statusReady: 'SYS105A_11',
    statusIncomplete: 'SYS105A_12',
    statusStale: 'SYS105A_13',
    statusUnknown: 'SYS105A_14',
    emptyPeriods: 'SYS105A_23',
    emptyPeriodsHint: 'SYS105A_24',
    errRequired: 'SYS105A_21',
    errUnknown: 'SYS105A_22',
    hint: 'SYS105A_20',
    broadcast: 'SYS105A_16',
} as const;

const SYS105_A_REG = defineScreenRegistration({
    path: 'sys/105/a',
    layout: {screenTitle: 'SYS 105'},
});

// ============ ViewModel ============

@Bean(SYS105_A_REG)
export class Sys105A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly currentPeriodId = ref<string>('');
    readonly currentPeriodLabel = ref<string>('');
    readonly asOf = ref<string>('');
    readonly dataStatus = ref<string>('');
    readonly availablePeriods = ref<string[]>([]);
    readonly hasChanges = ref(false);
    readonly errors = ref<FormErrors>({});
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    private originalPeriodId = '';

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isSaved = computed(() => this.state.value === 'SAVED');
    readonly isEmpty = computed(() => this.state.value === 'EMPTY');

    readonly canSave = computed(
        () =>
            (this.state.value === 'LOADED' || this.state.value === 'DIRTY') &&
            !!this.currentPeriodId.value &&
            this.hasChanges.value,
    );

    /** Băng lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    /** BR-SYS105-03 — chuẩn hoá `dataStatus` của BE về 4 trạng thái domain. */
    readonly normalizedDataStatus = computed<DataStatus>(() => {
        switch (this.dataStatus.value) {
            case 'has_bctc':
                return 'READY';
            case 'incomplete':
                return 'INCOMPLETE';
            case 'stale':
                return 'STALE';
            default:
                return 'UNKNOWN';
        }
    });

    /** Key i18n của nhãn trạng thái dữ liệu. */
    readonly dataStatusLabel = computed<string>(() => {
        switch (this.normalizedDataStatus.value) {
            case 'READY':
                return SYS105_MSG.statusReady;
            case 'INCOMPLETE':
                return SYS105_MSG.statusIncomplete;
            case 'STALE':
                return SYS105_MSG.statusStale;
            default:
                return SYS105_MSG.statusUnknown;
        }
    });

    /** Danh sách kỳ kèm nhãn + ngày chốt — dựng cho bảng. */
    readonly periodRows = computed<Array<{periodId: string; label: string; asOf: string}>>(() =>
        this.availablePeriods.value.map((periodId) => ({
            periodId,
            label: this.periodLabel(periodId),
            asOf: this.periodAsOf(periodId),
        })),
    );

    // ---- labels ----
    /** Nhãn kỳ — `2026-Q2` → `Q2/2026`, `2026-06` → `06/2026`. */
    periodLabel(periodId: string): string {
        const quarter = /^(\d{4})-Q([1-4])$/.exec(periodId);
        if (quarter) {
            return `Q${quarter[2]}/${quarter[1]}`;
        }
        const month = /^(\d{4})-(\d{2})$/.exec(periodId);
        if (month) {
            return `${month[2]}/${month[1]}`;
        }
        return periodId;
    }

    /** Ngày chốt dữ liệu — chỉ kỳ hiện tại có `asOf` từ BE. */
    periodAsOf(periodId: string): string {
        return periodId === this.currentPeriodId.value ? this.asOf.value : '—';
    }

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    /** GET /api/v1/sys/period */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.loadError.value = null;
        this.saveError.value = null;
        this.errors.value = {};

        try {
            const raw = await this.request('GET');
            const doc = (raw ?? {}) as PeriodResponse;
            const periods = doc.availablePeriods ?? [];

            this.availablePeriods.value = [...periods];
            this.currentPeriodId.value = doc.periodId ?? '';
            this.currentPeriodLabel.value = doc.periodLabel ?? '';
            this.asOf.value = doc.asOf ?? '';
            this.dataStatus.value = doc.dataStatus ?? '';
            this.originalPeriodId = this.currentPeriodId.value;
            this.hasChanges.value = false;

            // BR-SYS105-05 — không có kỳ nào thì EMPTY, không cho chọn.
            this.state.value = periods.length === 0 ? 'EMPTY' : 'LOADED';
        } catch {
            this.loadError.value = SYS105_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- validation (BR-SYS105-01) ----
    validateForm(): FormErrors {
        if (!this.currentPeriodId.value) {
            return {periodId: SYS105_MSG.errRequired};
        }
        if (!this.availablePeriods.value.includes(this.currentPeriodId.value)) {
            return {periodId: SYS105_MSG.errUnknown};
        }
        return {};
    }

    errorFor(field: keyof FormErrors): string | undefined {
        return this.errors.value[field];
    }

    // ---- actions ----
    onPeriodChange(periodId: string): void {
        this.currentPeriodId.value = periodId;
        this.currentPeriodLabel.value = this.periodLabel(periodId);
        this.errors.value = {};
        this.hasChanges.value = true;
        this.state.value = 'DIRTY';
    }

    /** PUT /api/v1/sys/period */
    async onSave(): Promise<boolean> {
        const errors = this.validateForm();
        this.errors.value = errors;
        if (Object.keys(errors).length > 0) {
            this.state.value = 'ERROR';
            return false;
        }

        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            const raw = await this.request('PUT', {
                periodId: this.currentPeriodId.value,
                periodLabel: this.currentPeriodLabel.value,
            });
            const doc = (raw ?? {}) as PeriodResponse;

            // BE replace toàn bộ data → chỉ nhận khi BE echo lại periodId.
            if (doc.periodId) {
                this.currentPeriodLabel.value = doc.periodLabel ?? this.currentPeriodLabel.value;
                this.asOf.value = doc.asOf ?? '';
                this.dataStatus.value = doc.dataStatus ?? '';
            }
            this.originalPeriodId = this.currentPeriodId.value;
            this.hasChanges.value = false;
            this.state.value = 'SAVED';
            return true;
        } catch {
            this.saveError.value = SYS105_MSG.saveFailed;
            this.state.value = 'ERROR';
            return false;
        }
    }

    async onCancel(): Promise<void> {
        this.currentPeriodId.value = this.originalPeriodId;
        this.currentPeriodLabel.value = this.periodLabel(this.originalPeriodId);
        this.errors.value = {};
        this.hasChanges.value = false;
        this.state.value = this.availablePeriods.value.length === 0 ? 'EMPTY' : 'LOADED';
    }

    // ---- helpers ----
    private async request(method: 'GET' | 'PUT', body?: unknown): Promise<unknown> {
        const res = await fetch(`${SYS_API_BASE}/period`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SYS105] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}