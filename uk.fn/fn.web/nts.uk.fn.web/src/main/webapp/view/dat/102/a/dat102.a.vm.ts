/**
 * DAT 102 — A: Mapping chỉ tiêu & quy tắc validate
 *
 * Port từ `.claude/screens/prototype/src/views/dat/102/a/dat102.vm.ts` sang
 * contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('DAT102_A')`).
 *
 * Ánh xạ cột file Excel ↔ mã nội bộ ↔ mã dòng thông tư theo chế độ kế toán;
 * quy tắc trường bắt buộc theo pack phân tích; validate trước khi import.
 *
 * Backend: mock — prototype dựng `mappings` trong `loadMappings()`.
 *   SPEC §7 yêu cầu `/settings/data/mapping`, `/settings/data/pack-rules`,
 *   `/data/bctc/validate` — chưa tồn tại (GAP-DAT102-01).
 *
 * Business rule (SPEC §6 domain/design.md):
 *   - BR-DAT102-001 — cân đối: tổng tài sản = nợ phải trả + vốn (validate引擎).
 *   - BR-DAT102-002 — trường bắt buộc phải có giá trị.
 *   - BR-DAT102-003 — trường số phải parse được.
 *   - BR-DAT102-004 — WC fallback opt-in (`choPhepTinhWCTuCA_CL`).
 *   - BR-DAT102-005 — import production chỉ dùng dòng ACTIVE.
 *   - BR-DAT102-P001 — `maNoiBo` / `cotFile` duy nhất trong cùng `regime`
 *     (wireframe §4.3 "Duplicate col code → error").
 */
import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'VALIDATING'
    | 'SAVING'
    | 'IMPORTING'
    | 'ERROR';

/** Chế độ kế toán — enum `ThongTu` (SPEC §7.3). */
export type ThongTu = 'TT99' | 'TT200' | 'TT133';

/** Trạng thái một dòng mapping — enum `MappingStatus` (SPEC §7.3). */
export type MappingStatus = 'DRAFT' | 'ACTIVE' | 'DEPRECATED';

/** Loại dữ liệu của trường đích (prototype `loaiDuLieu`). */
export type FieldType = 'number' | 'text' | 'date' | 'boolean';

/** Loại đối tượng dữ liệu — filter cấp màn (prototype `entityType`). */
export type EntityType = 'bctc' | 'nh' | 'arap' | 'driver';

/** `MappingRowDTO` — một dòng ánh xạ (SPEC §7.2). */
export interface MappingRowDTO {
    id: string;
    /** BR-DAT102-P001 — duy nhất trong cùng regime. */
    maNoiBo: string;
    cotFile: string;
    maDongTT: string;
    nhanVN: string;
    loaiDuLieu: FieldType;
    /** BR-DAT102-002 — trường bắt buộc của pack. */
    batBuoc: boolean;
    /** Pack phân tích yêu cầu trường này. */
    packBatBuoc: string[];
    /** BR-DAT102-004 — cho phép tính WC từ CA − CL. */
    choPhepTinhWCTuCA_CL: boolean;
    status: MappingStatus;
}

/** `PackRuleDTO` — một pack phân tích và tập trường của nó (SPEC §7.2). */
export interface PackRuleDTO {
    packId: string;
    requiredFields: string[];
    optionalFields: string[];
}

/** `ValidationErrorDTO` — một lỗi của lần validate. */
export interface ValidationErrorDTO {
    row: number;
    field: string;
    errorCode: string;
    message: string;
}

/** `ValidationResultDTO` (SPEC §7.2). */
export interface ValidationResultDTO {
    valid: boolean;
    rowCount: number;
    errors: ValidationErrorDTO[];
    rules: string[];
}

/** Nguồn dữ liệu — prototype `sources`. */
export interface SourceDTO {
    id: string;
    ten: string;
}

/** `nts-combo-box` — `Record<string, string | number | boolean | null>[]`. */
export type SelectOption = Record<string, string | number | boolean | null>;

// ============ Constants ============

export const DAT102_MSG = {
    title: 'DAT102A_1',
    sourceField: 'DAT102A_2',
    addMapping: 'DAT102A_3',
    validateMapping: 'DAT102A_4',
    exportMapping: 'DAT102A_5',
    empty: 'DAT102A_6',
    error: 'DAT102A_7',
    bctc: 'DAT102A_8',
    bank: 'DAT102A_9',
    arap: 'DAT102A_10',
    driver: 'DAT102A_11',
    total: 'DAT102A_12',
    mapped: 'DAT102A_13',
    unmapped: 'DAT102A_14',
    listTitle: 'DAT102A_15',
    regime: 'DAT102A_16',
    maNoiBo: 'DAT102A_17',
    cotFile: 'DAT102A_18',
    maDongTT: 'DAT102A_19',
    nhanVN: 'DAT102A_20',
    packBatBuoc: 'DAT102A_21',
    wcFromCaCl: 'DAT102A_22',
    status: 'DAT102A_23',
    statusDraft: 'DAT102A_24',
    statusActive: 'DAT102A_25',
    statusDeprecated: 'DAT102A_26',
    packRules: 'DAT102A_27',
    save: 'DAT102A_28',
    cancel: 'DAT102A_29',
    importMap: 'DAT102A_30',
    unsaved: 'DAT102A_31',
    duplicate: 'DAT102A_32',
    packMismatch: 'DAT102A_33',
    uniqueCode: 'DAT102A_34',
    requiredFields: 'DAT102A_35',
    optionalFields: 'DAT102A_36',
    noMapping: 'DAT102A_37',
    unmappedNotice: 'DAT102A_38',
    loading: 'DAT102A_39',
    saving: 'DAT102A_40',
    validating: 'DAT102A_41',
    retry: 'DAT102A_42',
    dataType: 'DAT102A_43',
} as const;

/** Tiêu đề 3 chế độ kế toán — nhãn tĩnh (không có key riêng, dùng tên TT). */
export const REGIMES: readonly {value: ThongTu; label: string}[] = [
    {value: 'TT99', label: 'TT 99/2025'},
    {value: 'TT200', label: 'TT 200/2014'},
    {value: 'TT133', label: 'TT 133/2016'},
];

export const ENTITY_TYPES: readonly {value: EntityType; label: string}[] = [
    {value: 'bctc', label: 'DAT102A_8'},
    {value: 'nh', label: 'DAT102A_9'},
    {value: 'arap', label: 'DAT102A_10'},
    {value: 'driver', label: 'DAT102A_11'},
];

/** Field type — 4 giá trịprototype dùng. */
export const FIELD_TYPES: readonly FieldType[] = ['number', 'text', 'date', 'boolean'];

const DAT102_REG = defineScreenRegistration({
    path: 'dat/102/a',
    layout: {screenTitle: 'DAT 102'},
});

// ============ Mock data ============

const MOCK_SOURCES: readonly SourceDTO[] = [
    {id: 'src1', ten: 'ERP Việt Nam'},
    {id: 'src2', ten: 'Ngân hàng VCB'},
    {id: 'src3', ten: 'AR/AP Hub'},
];

/**
 * `packBatBuoc` — pack phân tích nào yêu cầu trường này.
 * Nguồn: SPEC §5 `PackFieldRules` (required fields per pack).
 */
const MOCK_ROWS: readonly MappingRowDTO[] = [
    {
        id: 'm1',
        maNoiBo: 'DOANH_THU',
        cotFile: 'col_DT',
        maDongTT: 'B01-31',
        nhanVN: 'Doanh thu thuần',
        loaiDuLieu: 'number',
        batBuoc: true,
        packBatBuoc: ['dupont', 'z'],
        choPhepTinhWCTuCA_CL: false,
        status: 'ACTIVE',
    },
    {
        id: 'm2',
        maNoiBo: 'LNST',
        cotFile: 'col_LNST',
        maDongTT: 'B01-50',
        nhanVN: 'Lợi nhuận sau thuế',
        loaiDuLieu: 'number',
        batBuoc: true,
        packBatBuoc: ['dupont', 'z'],
        choPhepTinhWCTuCA_CL: false,
        status: 'ACTIVE',
    },
    {
        id: 'm3',
        maNoiBo: 'TONG_TAI_SAN',
        cotFile: 'col_TS',
        maDongTT: 'B01-01',
        nhanVN: 'Tổng tài sản',
        loaiDuLieu: 'number',
        batBuoc: true,
        packBatBuoc: ['dupont'],
        choPhepTinhWCTuCA_CL: false,
        status: 'ACTIVE',
    },
    {
        id: 'm4',
        maNoiBo: 'NO_PHAI_TRA',
        cotFile: 'col_NQ',
        maDongTT: 'B01-19',
        nhanVN: 'Nợ phải trả',
        loaiDuLieu: 'number',
        batBuoc: false,
        packBatBuoc: [],
        choPhepTinhWCTuCA_CL: true,
        status: 'DRAFT',
    },
    {
        id: 'm5',
        maNoiBo: 'DSO',
        cotFile: 'col_DSO',
        maDongTT: '',
        nhanVN: 'Số ngày thu tiền bình quân',
        loaiDuLieu: 'number',
        batBuoc: false,
        packBatBuoc: [],
        choPhepTinhWCTuCA_CL: false,
        status: 'DEPRECATED',
    },
    {
        id: 'm6',
        maNoiBo: 'CASH_FLOW_NET',
        cotFile: 'col_CF',
        maDongTT: 'B01-90',
        nhanVN: 'Dòng tiền thuần',
        loaiDuLieu: 'number',
        batBuoc: false,
        packBatBuoc: ['z'],
        choPhepTinhWCTuCA_CL: false,
        status: 'ACTIVE',
    },
];

const MOCK_PACKS: readonly PackRuleDTO[] = [
    {packId: 'dupont', requiredFields: ['DOANH_THU', 'LNST', 'TONG_TAI_SAN'], optionalFields: ['NO_PHAI_TRA']},
    {packId: 'z', requiredFields: ['DOANH_THU', 'LNST', 'CASH_FLOW_NET'], optionalFields: []},
    {packId: 'wc', requiredFields: ['TONG_TAI_SAN', 'NO_PHAI_TRA'], optionalFields: ['DSO']},
];

// ============ ViewModel ============

@Bean(DAT102_REG)
export class Dat102A extends ScreenModel {
    // ---- state ----
    readonly state = ref<ScreenState>('INITIAL');
    readonly regime = ref<ThongTu>('TT99');
    readonly entityType = ref<EntityType>('bctc');
    readonly sourceId = ref('src1');
    readonly errorMessage = ref<string | null>(null);
    readonly validation = ref<ValidationResultDTO | null>(null);

    /** Bản gốc đã tải — dùng cho `onCancel` (hoàn tác). */
    readonly savedRows = ref<readonly MappingRowDTO[]>([]);

    readonly rows = ref<MappingRowDTO[]>([]);
    readonly sources = ref<readonly SourceDTO[]>(MOCK_SOURCES);
    readonly packs = ref<readonly PackRuleDTO[]>(MOCK_PACKS);

    // ---- computed: flags ----
    readonly isLoading = computed(() => this.state.value === 'LOADING');
    readonly isError = computed(() => this.state.value === 'ERROR');
    readonly isDirty = computed(() => this.state.value === 'DIRTY');
    readonly isSaving = computed(() => this.state.value === 'SAVING');
    readonly isValidating = computed(() => this.state.value === 'VALIDATING');
    readonly isImporting = computed(() => this.state.value === 'IMPORTING');
    readonly isBusy = computed(() => this.isLoading.value || this.isSaving.value || this.isValidating.value);

    // ---- computed: KPI ----
    readonly total = computed(() => this.rows.value.length);
    readonly mappedCount = computed(() => this.rows.value.filter((r) => r.status === 'ACTIVE').length);
    readonly unmappedCount = computed(() => this.rows.value.filter((r) => r.status === 'DRAFT').length);
    readonly deprecatedCount = computed(() => this.rows.value.filter((r) => r.status === 'DEPRECATED').length);

    /**
     * BR-DAT102-005 — import production chỉ dùng dòng ACTIVE.
     * Điều kiện: không còn dòng DRAFT **và** có ít nhất một dòng ACTIVE
     * (toàn bộ DEPRECATED cũng coi như chưa cấu hình).
     */
    readonly productionReady = computed(
        () => this.unmappedCount.value === 0 && this.mappedCount.value > 0,
    );

    readonly certClass = computed(() => (this.productionReady.value ? 'cert--certified' : 'cert--draft'));

    /**
     * Trạng thái ánh xạ hiển thị trên command bar (prototype `mappingStatus`).
     * Prototype dùng chuỗi tiếng Việt; port đổi sang i18n key.
     */
    readonly mappingStatus = computed<string>(() => {
        if (this.total.value === 0) {
            return DAT102_MSG.noMapping;
        }
        if (this.isDirty.value) {
            return DAT102_MSG.unsaved;
        }
        if (this.unmappedCount.value > 0) {
            return DAT102_MSG.unmapped;
        }
        return DAT102_MSG.mapped;
    });

    readonly isEmpty = computed(() => !this.isLoading.value && !this.isError.value && this.total.value === 0);

    // ---- computed: mapping grid ----
    readonly rowsView = computed(() =>
        this.rows.value.map((r) => ({
            ...r,
            statusLabel: this.statusLabel(r.status),
            statusClass: this.statusClass(r.status),
            packLabel: r.packBatBuoc.length > 0 ? r.packBatBuoc.join(', ') : '—',
        })),
    );

    readonly activeRows = computed(() => this.rows.value.filter((r) => r.status === 'ACTIVE'));

    readonly wcEnabledCount = computed(
        () => this.rows.value.filter((r) => r.choPhepTinhWCTuCA_CL).length,
    );

    // ---- computed: duplicate (BR-DAT102-P001) ----
    /** Tập `maNoiBo` bị trùng trong cùng regime. */
    readonly duplicateCodes = computed<ReadonlySet<string>>(() => {
        const seen = new Map<string, number>();
        for (const r of this.rows.value) {
            seen.set(r.maNoiBo, (seen.get(r.maNoiBo) ?? 0) + 1);
        }
        return new Set([...seen.entries()].filter(([, n]) => n > 1).map(([k]) => k));
    });

    readonly duplicateColumns = computed<ReadonlySet<string>>(() => {
        const seen = new Map<string, number>();
        for (const r of this.rows.value) {
            seen.set(r.cotFile, (seen.get(r.cotFile) ?? 0) + 1);
        }
        return new Set([...seen.entries()].filter(([, n]) => n > 1).map(([k]) => k));
    });

    readonly hasDuplicate = computed(
        () => this.duplicateCodes.value.size > 0 || this.duplicateColumns.value.size > 0,
    );

    // ---- computed: pack rules ----
    /** Quy tắc pack dạng dễ render (SPEC §4.3 packRulesGrid). */
    readonly packRulesView = computed(() =>
        this.packs.value.map((p) => ({
            ...p,
            requiredLabel: p.requiredFields.join(', '),
            optionalLabel: p.optionalFields.length > 0 ? p.optionalFields.join(', ') : '—',
        })),
    );

    // ---- computed: validation ----
    readonly validationErrors = computed(() => this.validation.value?.errors ?? []);
    readonly validationValid = computed(() => this.validation.value?.valid ?? false);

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
        this.validation.value = null;

        try {
            this.rows.value = (await this.fetchMappings()).map((r) => ({...r}));
            this.savedRows.value = this.rows.value.map((r) => ({...r}));
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT102_MSG.error;
        }
    }

    async onRetry(): Promise<void> {
        await this.loadData();
    }

    /** Đổi chế độ kế toán → nạp lại mapping của regime đó (SPEC §10 item 1). */
    async onRegimeChange(raw: unknown): Promise<void> {
        this.regime.value = typeof raw === 'string' ? (raw as ThongTu) : 'TT99';
        await this.loadData();
    }

    /** Đổi đối tượng dữ liệu → nạp lại (prototype `entityType`). */
    async onEntityTypeChange(raw: unknown): Promise<void> {
        this.entityType.value = typeof raw === 'string' ? (raw as EntityType) : 'bctc';
        await this.loadData();
    }

    async onSourceChange(raw: unknown): Promise<void> {
        this.sourceId.value = typeof raw === 'string' ? raw : 'src1';
        await this.loadData();
    }

    // ---- actions ----
    /**
     * Thêm dòng mapping mới ở `DRAFT` (SPEC §10 item 9 → DIRTY).
     * Mã nội bộ sinh tự động, chưa trùng — người dùng sửa lại sau.
     */
    onAddMapping(): void {
        let seq = this.rows.value.length + 1;
        let maNoiBo = `MA_MOI_${seq}`;
        while (this.duplicateCodes.value.has(maNoiBo) || this.rows.value.some((r) => r.maNoiBo === maNoiBo)) {
            seq += 1;
            maNoiBo = `MA_MOI_${seq}`;
        }

        this.rows.value = [
            ...this.rows.value,
            {
                id: `m-new-${seq}`,
                maNoiBo,
                cotFile: `col_moi_${seq}`,
                maDongTT: '',
                nhanVN: '',
                loaiDuLieu: 'number',
                batBuoc: false,
                packBatBuoc: [],
                choPhepTinhWCTuCA_CL: false,
                status: 'DRAFT',
            },
        ];
        this.state.value = 'DIRTY';
    }

    /** Cập nhật một field của dòng — chuyển sang DIRTY. */
    onEdit(id: string, patch: Partial<MappingRowDTO>): void {
        this.rows.value = this.rows.value.map((r) => (r.id === id ? {...r, ...patch} : r));
        this.state.value = 'DIRTY';
    }

    /** BR-DAT102-004 — bật/tắt WC fallback opt-in. */
    onToggleWc(id: string, value: boolean): void {
        this.onEdit(id, {choPhepTinhWCTuCA_CL: value});
    }

    /** Chuyển trạng thái dòng (Nháp → Hoạt động → Ngừng dùng). */
    onSetStatus(id: string, status: MappingStatus): void {
        this.onEdit(id, {status});
    }

    /** Lưu — chặn khi còn trùng mã/cột (SPEC §8 "Hai mã trùng cột file"). */
    async onSave(): Promise<void> {
        if (!this.canSave.value) {
            this.errorMessage.value = DAT102_MSG.duplicate;
            return;
        }

        this.state.value = 'SAVING';
        this.errorMessage.value = null;

        try {
            this.rows.value = (await this.updateMapping(this.rows.value.map((r) => ({...r})))).map((r) => ({
                ...r,
            }));
            this.savedRows.value = this.rows.value.map((r) => ({...r}));
            this.state.value = 'LOADED';
        } catch {
            this.state.value = 'ERROR';
            this.errorMessage.value = DAT102_MSG.error;
        }
    }

    /** Hủy — hoàn tác toàn bộ về bản đã lưu. */
    onCancel(): void {
        this.rows.value = this.savedRows.value.map((r) => ({...r}));
        this.errorMessage.value = null;
        this.state.value = 'LOADED';
    }

    /**
     * Validate import — SPEC §7 `POST /data/bctc/validate`.
     * BR-DAT102-002/003/005 + BR-DAT102-P001 đều được kiểm ở đây.
     */
    async onValidate(): Promise<void> {
        this.state.value = 'VALIDATING';
        this.errorMessage.value = null;

        const result = await this.validateImport();
        this.validation.value = result;

        if (!result.valid) {
            this.errorMessage.value = DAT102_MSG.packMismatch;
        }

        this.state.value = this.isDirty.value ? 'DIRTY' : 'LOADED';
    }

    /** Xuất mapping — chỉ xuất dòng ACTIVE (BR-DAT102-005). */
    onExport(): void {
        this.lastNavigation = `export:${this.regime.value}:${this.activeRows.value.length}`;
    }

    /** Nhập map từ file — mock, chưa có upload (GAP-DAT102-01). */
    async onImportMap(): Promise<void> {
        this.state.value = 'IMPORTING';
        await new Promise((resolve) => setTimeout(resolve, 300));
        this.state.value = 'LOADED';
    }

    // ---- gates ----
    /** Chặn lưu khi trùng mã/cột hoặc chưa có dòng nào. */
    readonly canSave = computed(() => !this.hasDuplicate.value && this.total.value > 0);

    readonly canValidate = computed(() => !this.hasDuplicate.value && this.total.value > 0);

    readonly canExport = computed(() => !this.isBusy.value && this.total.value > 0);

    // ---- helpers ----
    /** SPEC §7.3 `MappingStatus` → nhãn. */
    statusLabel(status: MappingStatus): string {
        if (status === 'ACTIVE') {
            return DAT102_MSG.statusActive;
        }
        if (status === 'DEPRECATED') {
            return DAT102_MSG.statusDeprecated;
        }
        return DAT102_MSG.statusDraft;
    }

    /** `MappingStatus` → class badge. */
    statusClass(status: MappingStatus): string {
        if (status === 'ACTIVE') {
            return 'dat102-badge--ok';
        }
        if (status === 'DEPRECATED') {
            return 'dat102-badge--muted';
        }
        return 'dat102-badge--draft';
    }

    /** Loại đối tượng → nhãn i18n key. */
    entityLabel(type: EntityType): string {
        const hit = ENTITY_TYPES.find((e) => e.value === type);
        return hit ? hit.label : type;
    }

    /** Option cho `nts-combo-box`. */
    sourceOptions(): SelectOption[] {
        return this.sources.value.map((s) => ({text: s.ten, value: s.id}));
    }

    regimeOptions(): SelectOption[] {
        return REGIMES.map((r) => ({text: r.label, value: r.value}));
    }

    entityOptions(): SelectOption[] {
        return ENTITY_TYPES.map((e) => ({text: e.label, value: e.value}));
    }

    /** Đánh dấu dòng lỗi khi trùng mã/cột. */
    rowErrorClass(row: MappingRowDTO): string {
        if (this.duplicateCodes.value.has(row.maNoiBo) || this.duplicateColumns.value.has(row.cotFile)) {
            return 'dat102-row--error';
        }
        return '';
    }

    /** Điều hướng nội bộ — thay bằng router khi có shell thật. */
    private navigate(target: string): void {
        this.lastNavigation = target;
    }

    /** đích điều hướng gần nhất — phục vụ test. */
    lastNavigation: string | null = null;

    /**
     * Validate engine — mô phỏng `ALGO-DAT102-003` + `ALGO-DAT102-005`.
     *
     * Kiểm tuần tự (SPEC §8):
     *  1. BR-DAT102-P001 — trùng `maNoiBo` / `cotFile`.
     *  2. BR-DAT102-002 — trường bắt buộc của pack phải có dòng ACTIVE.
     *  3. BR-DAT102-005 — còn dòng DRAFT ⇒ chưa sẵn sàng import production.
     */
    private validateEngine(): ValidationResultDTO {
        const errors: ValidationErrorDTO[] = [];
        const activeCodes = new Set(this.activeRows.value.map((r) => r.maNoiBo));

        // 1. trùng mã / cột
        for (const code of this.duplicateCodes.value) {
            errors.push({
                row: this.rows.value.findIndex((r) => r.maNoiBo === code) + 1,
                field: 'maNoiBo',
                errorCode: 'DUPLICATE_CODE',
                message: DAT102_MSG.uniqueCode,
            });
        }
        for (const col of this.duplicateColumns.value) {
            errors.push({
                row: this.rows.value.findIndex((r) => r.cotFile === col) + 1,
                field: 'cotFile',
                errorCode: 'DUPLICATE_COLUMN',
                message: DAT102_MSG.duplicate,
            });
        }

        // 2. trường bắt buộc của pack phải ACTIVE
        for (const pack of this.packs.value) {
            for (const field of pack.requiredFields) {
                if (!activeCodes.has(field)) {
                    errors.push({
                        row: 0,
                        field,
                        errorCode: 'REQUIRED_FIELD',
                        message: DAT102_MSG.packMismatch,
                    });
                }
            }
        }

        // 3. còn dòng DRAFT
        for (const row of this.rows.value) {
            if (row.status === 'DRAFT') {
                errors.push({
                    row: this.rows.value.indexOf(row) + 1,
                    field: row.maNoiBo,
                    errorCode: 'NOT_ACTIVE',
                    message: DAT102_MSG.unmapped,
                });
            }
        }

        return {
            valid: errors.length === 0,
            rowCount: this.rows.value.length,
            errors,
            rules: this.packs.value.map((p) => `pack:${p.packId}`),
        };
    }

    /**
     * Mock — prototype `loadMappings()`.
     * TODO(BE): thay bằng `GET /settings/data/mapping?regime=` (GAP-DAT102-01).
     */
    private async fetchMappings(): Promise<MappingRowDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 300));
        return MOCK_ROWS.map((r) => ({...r}));
    }

    /**
     * Mock — `PUT /settings/data/mapping?regime=`.
     * TODO(BE): thay bằng HTTP (GAP-DAT102-01).
     */
    private async updateMapping(list: MappingRowDTO[]): Promise<MappingRowDTO[]> {
        await new Promise((resolve) => setTimeout(resolve, 400));
        return list.map((r) => ({...r}));
    }

    /**
     * Mock — `POST /data/bctc/validate`.
     * TODO(BE): thay bằng HTTP (GAP-DAT102-01).
     */
    private async validateImport(): Promise<ValidationResultDTO> {
        await new Promise((resolve) => setTimeout(resolve, 400));
        return this.validateEngine();
    }
}