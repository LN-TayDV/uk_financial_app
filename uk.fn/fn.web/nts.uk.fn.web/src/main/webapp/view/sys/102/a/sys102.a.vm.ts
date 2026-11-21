/**
 * SYS 102 — A: Tham số thuế mô hình (Model tax parameters)
 *
 * Pattern học từ `.claude/screens/prototype/src/views/sys/102/a/sys102.vm.ts`
 * (state machine + ladder validation + after-tax factor), port sang contract
 * `uk.vue` MVVM: `@Bean` + `ScreenModel` + `getModel('SYS102_A')`.
 *
 * Capability: C2 — `ModelTaxParams`.
 * Contract:   `GET/PUT /api/v1/sys/tax` → `uk.core/fixtures/api_registry/sys-tax-params.json`
 *             (`citLadder[]` theo năm + `policyBaseline` + `vatReference`)
 *
 * ⚠ Domain tách bạch với TAX-001/002: đây là **tham số đầu vào mô hình**,
 *   không phải nghĩa vụ thuế.
 *
 * Business rules (`.claude/screens/SYS/SYS_DOMAIN_RESET.md` §5):
 *   - BR-SYS102-01 — CIT trong khoảng 0–50%.
 *   - BR-SYS102-02 — năm hợp lệ 2000–2100.
 *   - BR-SYS102-05 — ladder liên tục, không lỗ hổng năm.
 *   - BR-SYS102-03 — hệ số (1−T) của năm hiện hành là đầu vào CFN-101 (WACC).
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
    | 'ERROR';

/** Một dòng trong thang thuế suất TNDN theo năm. */
export interface LadderRow {
    year: number;
    citPct: number;
    current: boolean;
    /** Phân loại nguồn theo contract (`A` = luật, `D` = desk) — giữ nguyên khi lưu. */
    sourceClass: string;
}

/** Tham chiếu GTGT — chỉ để hiển thị, không vào công thức WACC. */
export interface VatReference {
    method: string;
    filingPeriod: string;
    note: string;
}

export interface TaxParamsResponse {
    sourceClass?: string;
    source?: string;
    how?: string;
    policyBaseline?: {defaultCitPct?: number};
    citLadder?: Array<{
        year: number;
        citPct: number;
        current?: boolean;
        sourceClass?: string;
    }>;
    vatReference?: Partial<VatReference>;
}

export type FieldName = 'year' | 'cit' | 'gap';

export type FormErrors = Partial<Record<FieldName | string, string>>;

// ============ Constants ============

export const SYS_API_BASE = '/api/v1/sys';

export const MIN_YEAR = 2000;
export const MAX_YEAR = 2100;
export const MIN_CIT_PCT = 0;
export const MAX_CIT_PCT = 50;

export const SYS102_MSG = {
    loading: 'SYS102A_3',
    error: 'SYS102A_4',
    saved: 'SYS102A_19',
    saveFailed: 'SYS102A_20',
    errRange: 'SYS102A_24',
    errGap: 'SYS102A_25',
    errYear: 'SYS102A_26',
    hint: 'SYS102A_23',
    sectionLadder: 'SYS102A_7',
    sectionVat: 'SYS102A_13',
    vatMethod: 'SYS102A_14',
    vatPeriod: 'SYS102A_15',
    vatNote: 'SYS102A_16',
    addYear: 'SYS102A_11',
    removeYear: 'SYS102A_12',
    colYear: 'SYS102A_8',
    colCit: 'SYS102A_9',
    current: 'SYS102A_10',
    previewLabel: 'SYS102A_17',
    previewFactor: 'SYS102A_18',
} as const;

const SYS102_A_REG = defineScreenRegistration({
    path: 'sys/102/a',
    layout: {screenTitle: 'SYS 102'},
});

// ============ ViewModel ============

@Bean(SYS102_A_REG)
export class Sys102A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly ladder = ref<LadderRow[]>([]);
    readonly vatReference = ref<VatReference>({method: '', filingPeriod: '', note: ''});
    readonly defaultCitPct = ref(20);
    readonly hasChanges = ref(false);
    readonly fieldErrors = ref<FormErrors>({});
    readonly loadError = ref<string | null>(null);
    readonly saveError = ref<string | null>(null);

    /** Snapshot lúc nạp — cơ sở hủy thay đổi. */
    private originalLadder: LadderRow[] = [];
    private originalVat: VatReference = {method: '', filingPeriod: '', note: ''};

    // ---- options ----
    readonly vatMethodOptions: Array<Record<string, string>> = [
        {value: 'deduction', text: 'SYS102_VAT_METHOD_DEDUCTION'},
        {value: 'direct', text: 'SYS102_VAT_METHOD_DIRECT'},
    ];
    readonly vatPeriodOptions: Array<Record<string, string>> = [
        {value: 'M', text: 'SYS102_VAT_PERIOD_MONTH'},
        {value: 'Q', text: 'SYS102_VAT_PERIOD_QUARTER'},
    ];

    // ---- computed ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isSaved = computed(() => this.state.value === 'SAVED');

    readonly canSave = computed(
        () =>
            (this.state.value === 'LOADED' || this.state.value === 'DIRTY') &&
            this.hasChanges.value &&
            Object.keys(this.validateLadder()).length === 0,
    );

    /** Băng lỗi hiện hành — load hay save. */
    readonly activeError = computed(() => this.saveError.value ?? this.loadError.value);

    /** Dòng năm hiện hành — backend đánh dấu `current: true`. */
    readonly currentRow = computed<LadderRow | undefined>(
        () =>
            this.ladder.value.find((row) => row.current) ??
            this.ladder.value[this.ladder.value.length - 1],
    );

    /** Hệ số (1−T) — công thức Damodaran BC-12 dùng cho WACC. */
    readonly afterTaxFactor = computed<number>(() => {
        const row = this.currentRow.value;
        if (!row) {
            return 1;
        }
        return 1 - row.citPct / 100;
    });

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadData();
    }

    destroy(): void {}

    // ---- data ----
    /** GET /api/v1/sys/tax */
    async loadData(): Promise<void> {
        this.state.value = 'LOADING';
        this.loadError.value = null;
        this.saveError.value = null;
        this.fieldErrors.value = {};

        try {
            const raw = await this.request('GET');
            const doc = (raw ?? {}) as TaxParamsResponse;
            const rows = this.toRows(doc.citLadder ?? []);

            this.ladder.value = rows;
            this.originalLadder = rows.map((r) => ({...r}));
            this.vatReference.value = {
                method: doc.vatReference?.method ?? '',
                filingPeriod: doc.vatReference?.filingPeriod ?? '',
                note: doc.vatReference?.note ?? '',
            };
            this.originalVat = {...this.vatReference.value};
            this.defaultCitPct.value = doc.policyBaseline?.defaultCitPct ?? 20;
            this.hasChanges.value = false;
            this.state.value = 'LOADED';
        } catch {
            this.loadError.value = SYS102_MSG.error;
            this.state.value = 'ERROR';
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    // ---- validation (BR-SYS102-01/02/05) ----
    /** Trả về lỗi rỗng nếu thang hợp lệ. */
    validateLadder(): FormErrors {
        const errors: FormErrors = {};
        const sorted = [...this.ladder.value].sort((a, b) => a.year - b.year);

        for (const row of sorted) {
            // BR-SYS102-02 — năm hợp lệ 2000–2100
            if (!Number.isInteger(row.year) || row.year < MIN_YEAR || row.year > MAX_YEAR) {
                errors[`year-${row.year}`] = SYS102_MSG.errYear;
            }
            // BR-SYS102-01 — CIT 0–50%
            if (
                !Number.isFinite(row.citPct) ||
                row.citPct < MIN_CIT_PCT ||
                row.citPct > MAX_CIT_PCT
            ) {
                errors[`cit-${row.year}`] = SYS102_MSG.errRange;
            }
        }

        // BR-SYS102-05 — ladder liên tục, không lỗ hổng năm
        for (let i = 1; i < sorted.length; i++) {
            if (sorted[i].year !== sorted[i - 1].year + 1) {
                errors[`gap-${sorted[i].year}`] = SYS102_MSG.errGap;
            }
        }

        return errors;
    }

    errorFor(key: string): string | undefined {
        return this.fieldErrors.value[key];
    }

    onFieldChange(): void {
        this.fieldErrors.value = this.validateLadder();
        this.hasChanges.value = true;
        this.state.value = 'DIRTY';
    }

    // ---- ladder actions ----
    /** Thêm năm kế tiếp — dùng CIT mặc định từ `policyBaseline`. */
    addYear(): void {
        const last = this.ladder.value[this.ladder.value.length - 1];
        const nextYear = last ? last.year + 1 : new Date().getFullYear();
        this.ladder.value = [
            ...this.ladder.value,
            {
                year: nextYear,
                citPct: this.defaultCitPct.value,
                current: false,
                sourceClass: last?.sourceClass ?? 'A',
            },
        ];
        this.onFieldChange();
    }

    /** Xoá năm — giữ tối thiểu 1 dòng. */
    removeYear(year: number): void {
        if (this.ladder.value.length <= 1) {
            return;
        }
        this.ladder.value = this.ladder.value.filter((row) => row.year !== year);
        this.onFieldChange();
    }

    updateRowCit(year: number, citPct: number): void {
        this.ladder.value = this.ladder.value.map((row) =>
            row.year === year ? {...row, citPct} : row,
        );
        this.onFieldChange();
    }

    updateRowYear(year: number, nextYear: number): void {
        this.ladder.value = this.ladder.value.map((row) =>
            row.year === year ? {...row, year: nextYear} : row,
        );
        this.onFieldChange();
    }

    // ---- actions ----
    /** PUT /api/v1/sys/tax */
    async onSave(): Promise<boolean> {
        const errors = this.validateLadder();
        this.fieldErrors.value = errors;
        if (Object.keys(errors).length > 0) {
            this.state.value = 'ERROR';
            return false;
        }

        this.state.value = 'SAVING';
        this.saveError.value = null;

        try {
            const payload = {
                citLadder: [...this.ladder.value]
                    .sort((a, b) => a.year - b.year)
                    .map((row) => ({
                        year: row.year,
                        citPct: row.citPct,
                        current: row.current,
                        sourceClass: row.sourceClass,
                    })),
                vatReference: {...this.vatReference.value},
            };

            await this.request('PUT', payload);
            // BE replace toàn bộ data → giữ giá trị đã nhập, chỉ lấy lại ladder nếu BE echo.
            this.originalLadder = this.ladder.value.map((r) => ({...r}));
            this.originalVat = {...this.vatReference.value};
            this.hasChanges.value = false;
            this.state.value = 'SAVED';
            return true;
        } catch {
            this.saveError.value = SYS102_MSG.saveFailed;
            this.state.value = 'ERROR';
            return false;
        }
    }

    async onCancel(): Promise<void> {
        this.ladder.value = this.originalLadder.map((r) => ({...r}));
        this.vatReference.value = {...this.originalVat};
        this.fieldErrors.value = {};
        this.hasChanges.value = false;
        this.state.value = 'LOADED';
    }

    // ---- helpers ----
    private toRows(
        entries: NonNullable<TaxParamsResponse['citLadder']>,
    ): LadderRow[] {
        return entries
            .map((e) => ({
                year: e.year,
                citPct: e.citPct,
                current: e.current === true,
                sourceClass: e.sourceClass ?? 'A',
            }))
            .sort((a, b) => a.year - b.year);
    }

    /**
     * Một cửa gọi BE — dev-proxy route `/api/v1` về Django :8082.
     * Không dùng `ajax()` của vue-ui vì helper đó luôn POST.
     */
    private async request(method: 'GET' | 'PUT', body?: unknown): Promise<unknown> {
        const res = await fetch(`${SYS_API_BASE}/tax`, {
            method,
            headers: {'Content-Type': 'application/json'},
            ...(body === undefined ? {} : {body: JSON.stringify(body)}),
        });
        if (!res.ok) {
            throw new Error(`[SYS102] ${res.status} ${res.statusText}`);
        }
        const text = await res.text();
        return text ? (JSON.parse(text) as unknown) : {};
    }
}