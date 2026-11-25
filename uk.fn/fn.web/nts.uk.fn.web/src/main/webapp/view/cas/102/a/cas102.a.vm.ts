/**
 * CAS 102 — A: Kịch bản Dự báo Dòng tiền
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('CAS102_A')`).
 *
 * Business pattern **SDL-E / T2 — Batch Grid** (SPEC §4.1): grid kịch bản + inline edit +
 * batch save (PUT full list). Phù hợp vì task = chỉnh sửa nhiều dòng kịch bản cùng lúc +
 * lưu hàng loạt (`UpdateScenariosCommand` = full list replace).
 *
 * Backend: mock — SPEC §7 cần `GET /settings/cf/scenarios`,
 * `PUT /settings/cf/scenarios`, `POST /settings/cf/scenarios`,
 * `DELETE /settings/cf/scenarios/{id}`,
 * `POST /settings/cf/scenarios/{id}/default`; chưa có endpoint (GAP-CAS102-01).
 *
 * Fixture lấy từ SPEC §4.3 wireframe (3 kịch bản: Cơ sở / Thận trọng / Lạc quan) —
 * giữ nguyên giá trị, chỉ đổi sang class ScreenModel.
 *
 * Business rule (SPEC §5.2, domain/design.md §6):
 *   - BR-CAS102-01 — Chỉ một `MacDinh=true` per organization.
 *   - BR-CAS102-02 — `NguongTienMatAnToan > 0`.
 *   - BR-CAS102-03 — Tên kịch bản unique per organization.
 *   - BR-CAS102-04 — `HeSoGiamDoanhThu ∈ [0, 100]`.
 *   - BR-CAS102-05 — `SoNgayTreThu ∈ [0, 90]`.
 *   - BR-CAS102-06 — `BienDongLaiSuat ∈ [-10, 10]`.
 *   - BR-CAS102-07 — `HeSoThanCao ∈ [1.0, 2.0]`.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref, reactive} from 'vue';

// ============ Types (SPEC §7) ============

export interface ForecastScenarioDTO {
    scenarioId: string;
    tenKichBan: string;
    heSoGiamDoanhThu: number;      // 0-100 (%)
    soNgayTreThu: number;          // 0-90 (days)
    bienDongLaiSuat: number;       // -10 to +10 (%)
    nguongTienMatAnToan: number;   // VND; > 0
    heSoThanCao: number;           // 1.0-2.0
    macDinh: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ScenarioListDTO {
    scenarios: ForecastScenarioDTO[];
    defaultScenarioId: string | null;
}

export interface CreateScenarioCommand {
    tenKichBan: string;
    heSoGiamDoanhThu?: number;     // default 0
    soNgayTreThu?: number;         // default 0
    bienDongLaiSuat?: number;      // default 0
    nguongTienMatAnToan: number;
    heSoThanCao?: number;          // default 1.0
    macDinh?: boolean;             // default false
}

export interface UpdateScenariosCommand {
    scenarios: ForecastScenarioDTO[];  // Full list replace (FE-side CRUD)
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'EDITING' | 'SAVING' | 'SAVED' | 'SETTING_DEFAULT' | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'CAS102_1': 'Tên kịch bản',
    'CAS102_2': 'Giảm doanh thu',
    'CAS102_3': 'Trễ thu thêm',
    'CAS102_4': 'Biến động lãi vay',
    'CAS102_5': 'Ngưỡng TM an toàn',
    'CAS102_6': 'Mặc định',
    'CAS102_7': 'Thêm kịch bản',
    'CAS102_8': 'Lưu tất cả',
    'CAS102_9': 'Đặt mặc định',
    'CAS102_10': 'Hủy',
    'CAS102_11': 'Bảng kịch bản',
    'CAS102_12': 'Chỉnh sửa',
    'CAS102_13': 'Kịch bản dự báo',
    'CAS102_14': 'Chưa có kịch bản',
    'CAS102_15': 'Không mặc định',
    'CAS102_16': 'Tên kịch bản bắt buộc',
    'CAS102_17': 'Ngưỡng an toàn bắt buộc',
    'CAS102_18': 'Tên kịch bản trùng',
    'CAS102_19': 'Ngày',
    'CAS102_20': '%',
    'CAS102_21': 'Tiền',
    'CAS102_22': 'Báo cáo LCTT',
    'CAS102_23': 'Nguồn dữ liệu',
    'CAS102_24': 'Chạy dự báo',
    'CAS102_25': 'Xuất',
} as const;

export const I18N_EN: Record<string, string> = {
    'CAS102_1': 'Scenario Name',
    'CAS102_2': 'Revenue Decline',
    'CAS102_3': 'Collection Delay',
    'CAS102_4': 'Interest Rate Change',
    'CAS102_5': 'Safety Cash Threshold',
    'CAS102_6': 'Default',
    'CAS102_7': 'Add Scenario',
    'CAS102_8': 'Save All',
    'CAS102_9': 'Set Default',
    'CAS102_10': 'Cancel',
    'CAS102_11': 'Scenario Grid',
    'CAS102_12': 'Edit',
    'CAS102_13': 'Forecast Scenario',
    'CAS102_14': 'No Scenarios',
    'CAS102_15': 'No Default',
    'CAS102_16': 'Scenario Name Required',
    'CAS102_17': 'Safety Threshold Required',
    'CAS102_18': 'Duplicate Scenario Name',
    'CAS102_19': 'Days',
    'CAS102_20': '%',
    'CAS102_21': 'Money',
    'CAS102_22': 'Cash Flow Statement',
    'CAS102_23': 'Data Source',
    'CAS102_24': 'Run Forecast',
    'CAS102_25': 'Export',
} as const;

export type I18nKey = keyof typeof I18N_VI;

let currentLang = 'vi';

export function setLang(lang: 'vi' | 'en'): void {
    currentLang = lang;
}

export function t(key: I18nKey): string {
    return (currentLang === 'en' ? I18N_EN : I18N_VI)[key] ?? key;
}

export function formatTemplate(str: string, vars: Record<string, string | number>): string {
    let out = str;
    Object.keys(vars).forEach((k) => {
        out = out.split(`{${k}}`).join(String(vars[k]));
    });
    return out;
}

// ============ Validation Helpers ============

interface DomainError {
    isDomainError: true;
    field: string | null;
    key: I18nKey;
    vars: Record<string, string | number>;
}

function fail(field: string | null, key: I18nKey, vars: Record<string, string | number> = {}): DomainError {
    return {isDomainError: true, field, key, vars};
}

function isDomainErr(r: ForecastScenarioDTO | DomainError): r is DomainError {
    return (r as DomainError).isDomainError === true;
}

export function validateScenario(scenario: Partial<ForecastScenarioDTO>, existingScenarios: ForecastScenarioDTO[], excludeId?: string): DomainError | null {
    // BR-CAS102-03: Tên kịch bản unique
    if (scenario.tenKichBan && existingScenarios.some(s => s.tenKichBan === scenario.tenKichBan && s.scenarioId !== excludeId)) {
        return fail('tenKichBan', 'CAS102_18');
    }
    // BR-CAS102-01: MacDinh cardinality (checked at save time for full list)
    // BR-CAS102-02: NguongTienMatAnToan > 0
    if (scenario.nguongTienMatAnToan !== undefined && scenario.nguongTienMatAnToan <= 0) {
        return fail('nguongTienMatAnToan', 'CAS102_17');
    }
    // BR-CAS102-04: HeSoGiamDoanhThu ∈ [0, 100]
    if (scenario.heSoGiamDoanhThu !== undefined && (scenario.heSoGiamDoanhThu < 0 || scenario.heSoGiamDoanhThu > 100)) {
        return fail('heSoGiamDoanhThu', 'CAS102_16');
    }
    // BR-CAS102-05: SoNgayTreThu ∈ [0, 90]
    if (scenario.soNgayTreThu !== undefined && (scenario.soNgayTreThu < 0 || scenario.soNgayTreThu > 90)) {
        return fail('soNgayTreThu', 'CAS102_16');
    }
    // BR-CAS102-06: BienDongLaiSuat ∈ [-10, 10]
    if (scenario.bienDongLaiSuat !== undefined && (scenario.bienDongLaiSuat < -10 || scenario.bienDongLaiSuat > 10)) {
        return fail('bienDongLaiSuat', 'CAS102_16');
    }
    // BR-CAS102-07: HeSoThanCao ∈ [1.0, 2.0]
    if (scenario.heSoThanCao !== undefined && (scenario.heSoThanCao < 1.0 || scenario.heSoThanCao > 2.0)) {
        return fail('heSoThanCao', 'CAS102_16');
    }
    return null;
}

export function validateFullList(scenarios: ForecastScenarioDTO[]): DomainError | null {
    // BR-CAS102-01: Chỉ một MacDinh=true
    const defaultCount = scenarios.filter(s => s.macDinh).length;
    if (defaultCount > 1) {
        return fail('macDinh', 'CAS102_15');
    }
    // BR-CAS102-03: Tên unique across list
    const names = new Set<string>();
    for (const s of scenarios) {
        if (names.has(s.tenKichBan)) {
            return fail('tenKichBan', 'CAS102_18');
        }
        names.add(s.tenKichBan);
    }
    return null;
}

// ============ Mock Data Store (LOCKED_V2 fixture from SPEC §4.3) ============

let scenarios: ForecastScenarioDTO[] = [
    {
        scenarioId: 'scenario-base',
        tenKichBan: 'Cơ sở',
        heSoGiamDoanhThu: 0,
        soNgayTreThu: 0,
        bienDongLaiSuat: 0,
        nguongTienMatAnToan: 5_000_000_000,
        heSoThanCao: 1.0,
        macDinh: true,
        createdAt: '2026-01-01T09:00:00Z',
        updatedAt: '2026-01-01T09:00:00Z',
    },
    {
        scenarioId: 'scenario-conservative',
        tenKichBan: 'Thận trọng',
        heSoGiamDoanhThu: 20,
        soNgayTreThu: 15,
        bienDongLaiSuat: 2,
        nguongTienMatAnToan: 8_000_000_000,
        heSoThanCao: 1.2,
        macDinh: false,
        createdAt: '2026-01-01T09:00:00Z',
        updatedAt: '2026-01-01T09:00:00Z',
    },
    {
        scenarioId: 'scenario-optimistic',
        tenKichBan: 'Lạc quan',
        heSoGiamDoanhThu: -10,
        soNgayTreThu: -7,
        bienDongLaiSuat: -1,
        nguongTienMatAnToan: 3_000_000_000,
        heSoThanCao: 1.0,
        macDinh: false,
        createdAt: '2026-01-01T09:00:00Z',
        updatedAt: '2026-01-01T09:00:00Z',
    },
];

function generateId(): string {
    return 'scenario-' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// ============ Domain Operations ============

function listScenarios(): Promise<ForecastScenarioDTO[]> {
    return Promise.resolve([...scenarios].sort((a, b) => {
        if (a.macDinh && !b.macDinh) return -1;
        if (!a.macDinh && b.macDinh) return 1;
        return a.tenKichBan.localeCompare(b.tenKichBan);
    }));
}

function upsertScenarios(command: UpdateScenariosCommand): Promise<ForecastScenarioDTO[]> {
    const validationError = validateFullList(command.scenarios);
    if (validationError) {
        return Promise.reject(validationError);
    }
    scenarios = command.scenarios.map(s => ({
        ...s,
        updatedAt: new Date().toISOString(),
    }));
    return Promise.resolve([...scenarios]);
}

function createScenario(command: CreateScenarioCommand): Promise<ForecastScenarioDTO> {
    const newScenario: ForecastScenarioDTO = {
        scenarioId: generateId(),
        tenKichBan: command.tenKichBan,
        heSoGiamDoanhThu: command.heSoGiamDoanhThu ?? 0,
        soNgayTreThu: command.soNgayTreThu ?? 0,
        bienDongLaiSuat: command.bienDongLaiSuat ?? 0,
        nguongTienMatAnToan: command.nguongTienMatAnToan,
        heSoThanCao: command.heSoThanCao ?? 1.0,
        macDinh: command.macDinh ?? false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    const error = validateScenario(newScenario, scenarios);
    if (error) {
        return Promise.reject(error);
    }
    scenarios.push(newScenario);
    return Promise.resolve(newScenario);
}

function deleteScenario(scenarioId: string): Promise<void> {
    scenarios = scenarios.filter(s => s.scenarioId !== scenarioId);
    return Promise.resolve();
}

function setDefaultScenario(scenarioId: string): Promise<ForecastScenarioDTO> {
    const scenario = scenarios.find(s => s.scenarioId === scenarioId);
    if (!scenario) {
        return Promise.reject(fail('scenarioId', 'CAS102_16'));
    }
    // Clear other defaults
    scenarios.forEach(s => s.macDinh = false);
    scenario.macDinh = true;
    scenario.updatedAt = new Date().toISOString();
    return Promise.resolve(scenario);
}

// ============ Screen Registration ============

const CAS102_A_REG = defineScreenRegistration({
    path: 'cas/102/a',
    layout: {screenTitle: 'CAS 102 — Cấu hình Kịch bản Dự báo'},
});

// ============ ViewModel ============

@Bean(CAS102_A_REG)
export class Cas102A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly editingId = ref<string | null>(null);
    readonly editForm = reactive({
        tenKichBan: '',
        heSoGiamDoanhThu: 0,
        soNgayTreThu: 0,
        bienDongLaiSuat: 0,
        nguongTienMatAnToan: 0,
        heSoThanCao: 1.0,
        macDinh: false,
    });
    readonly editErrors = reactive({
        tenKichBan: '',
        heSoGiamDoanhThu: '',
        soNgayTreThu: '',
        bienDongLaiSuat: '',
        nguongTienMatAnToan: '',
        heSoThanCao: '',
        macDinh: '',
        form: '',
    });
    readonly scenarios = ref<ForecastScenarioDTO[]>([]);
    readonly defaultScenarioId = ref<string | null>(null);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- computed ----
    readonly isDirty = computed(() => this.editingId.value !== null);

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.load();
    }

    destroy(): void {}

    // ---- data ----
    async load(): Promise<void> {
        this.screenState.value = 'LOADING';
        await new Promise((resolve) => setTimeout(resolve, 180));

        try {
            const list = await listScenarios();
            this.scenarios.value = list;
            this.defaultScenarioId.value = list.find(s => s.macDinh)?.scenarioId ?? null;
            this.screenState.value = list.length === 0 ? 'EMPTY' : 'LOADED';
        } catch {
            this.screenState.value = 'ERROR';
        }
    }

    startEdit(scenario: ForecastScenarioDTO): void {
        this.editingId.value = scenario.scenarioId;
        this.editForm.tenKichBan = scenario.tenKichBan;
        this.editForm.heSoGiamDoanhThu = scenario.heSoGiamDoanhThu;
        this.editForm.soNgayTreThu = scenario.soNgayTreThu;
        this.editForm.bienDongLaiSuat = scenario.bienDongLaiSuat;
        this.editForm.nguongTienMatAnToan = scenario.nguongTienMatAnToan;
        this.editForm.heSoThanCao = scenario.heSoThanCao;
        this.editForm.macDinh = scenario.macDinh;
        this.clearEditErrors();
        this.screenState.value = 'EDITING';
    }

    cancelEdit(): void {
        this.editingId.value = null;
        this.clearEditErrors();
        this.screenState.value = 'LOADED';
    }

    clearEditErrors(): void {
        this.editErrors.tenKichBan = '';
        this.editErrors.heSoGiamDoanhThu = '';
        this.editErrors.soNgayTreThu = '';
        this.editErrors.bienDongLaiSuat = '';
        this.editErrors.nguongTienMatAnToan = '';
        this.editErrors.heSoThanCao = '';
        this.editErrors.macDinh = '';
        this.editErrors.form = '';
    }

    async saveEdit(): Promise<boolean> {
        if (!this.editingId.value) {
            return false;
        }
        this.clearEditErrors();

        const updated: ForecastScenarioDTO = {
            ...this.scenarios.value.find(s => s.scenarioId === this.editingId.value)!,
            tenKichBan: this.editForm.tenKichBan,
            heSoGiamDoanhThu: this.editForm.heSoGiamDoanhThu,
            soNgayTreThu: this.editForm.soNgayTreThu,
            bienDongLaiSuat: this.editForm.bienDongLaiSuat,
            nguongTienMatAnToan: this.editForm.nguongTienMatAnToan,
            heSoThanCao: this.editForm.heSoThanCao,
            macDinh: this.editForm.macDinh,
            updatedAt: new Date().toISOString(),
        };

        const error = validateScenario(updated, this.scenarios.value, this.editingId.value);
        if (error) {
            if (error.field) {
                (this.editErrors as any)[error.field] = formatTemplate(t(error.key), error.vars);
            } else {
                this.editErrors.form = formatTemplate(t(error.key), error.vars);
            }
            return false;
        }

        // Update local state optimistically
        const idx = this.scenarios.value.findIndex(s => s.scenarioId === this.editingId.value);
        if (idx >= 0) {
            this.scenarios.value[idx] = updated;
        }
        this.editingId.value = null;
        this.screenState.value = 'LOADED';
        this.showToast(t('CAS102_8'), false);
        return true;
    }

    addNewScenario(): void {
        // Create a new empty scenario for editing
        this.editingId.value = 'new';
        this.editForm.tenKichBan = '';
        this.editForm.heSoGiamDoanhThu = 0;
        this.editForm.soNgayTreThu = 0;
        this.editForm.bienDongLaiSuat = 0;
        this.editForm.nguongTienMatAnToan = 0;
        this.editForm.heSoThanCao = 1.0;
        this.editForm.macDinh = false;
        this.clearEditErrors();
        this.screenState.value = 'EDITING';
    }

    async saveNew(): Promise<boolean> {
        this.clearEditErrors();

        const command: CreateScenarioCommand = {
            tenKichBan: this.editForm.tenKichBan,
            heSoGiamDoanhThu: this.editForm.heSoGiamDoanhThu,
            soNgayTreThu: this.editForm.soNgayTreThu,
            bienDongLaiSuat: this.editForm.bienDongLaiSuat,
            nguongTienMatAnToan: this.editForm.nguongTienMatAnToan,
            heSoThanCao: this.editForm.heSoThanCao,
            macDinh: this.editForm.macDinh,
        };

        const error = validateScenario(command, this.scenarios.value);
        if (error) {
            if (error.field) {
                (this.editErrors as any)[error.field] = formatTemplate(t(error.key), error.vars);
            } else {
                this.editErrors.form = formatTemplate(t(error.key), error.vars);
            }
            return false;
        }

        try {
            const newScenario = await createScenario(command);
            this.scenarios.value.push(newScenario);
            this.editingId.value = null;
            this.screenState.value = 'LOADED';
            this.showToast(formatTemplate(t('CAS102_7'), {name: newScenario.tenKichBan}), false);
            return true;
        } catch (err: unknown) {
            const e = err as DomainError;
            if (e.isDomainError) {
                if (e.field) {
                    (this.editErrors as any)[e.field] = formatTemplate(t(e.key), e.vars);
                } else {
                    this.editErrors.form = formatTemplate(t(e.key), e.vars);
                }
            }
            return false;
        }
    }

    async saveAll(): Promise<void> {
        this.screenState.value = 'SAVING';
        try {
            await upsertScenarios({scenarios: this.scenarios.value});
            this.screenState.value = 'SAVED';
            this.showToast(t('CAS102_8'), false);
            await new Promise(resolve => setTimeout(resolve, 800));
            this.screenState.value = 'LOADED';
        } catch (err: unknown) {
            const e = err as DomainError;
            if (e.isDomainError) {
                this.showToast(formatTemplate(t(e.key), e.vars), true);
            } else {
                this.showToast(t('CAS102_15'), true);
            }
            this.screenState.value = 'ERROR';
        }
    }

    async setDefault(scenarioId: string): Promise<void> {
        this.screenState.value = 'SETTING_DEFAULT';
        try {
            await setDefaultScenario(scenarioId);
            this.defaultScenarioId.value = scenarioId;
            // Update local list
            this.scenarios.value.forEach(s => s.macDinh = s.scenarioId === scenarioId);
            this.screenState.value = 'LOADED';
            this.showToast(t('CAS102_9'), false);
        } catch (err: unknown) {
            this.showToast(t('CAS102_15'), true);
            this.screenState.value = 'ERROR';
        }
    }

    async deleteScenario(scenarioId: string): Promise<void> {
        try {
            await deleteScenario(scenarioId);
            this.scenarios.value = this.scenarios.value.filter(s => s.scenarioId !== scenarioId);
            if (this.defaultScenarioId.value === scenarioId) {
                this.defaultScenarioId.value = this.scenarios.value[0]?.scenarioId ?? null;
            }
            this.showToast(t('CAS102_7'), false);
        } catch {
            this.showToast(t('CAS102_15'), true);
        }
    }

    showToast(message: string, isError = false, _vars?: Record<string, string | number>): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}