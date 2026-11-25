/**
 * FRM 002 — A: Trình chỉnh sửa Công thức (MVP clone)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('FRM002_A')`).
 *
 * Business pattern — Trình chỉnh sửa công thức: nhập biểu thức, biến, xem trước, lưu.
 * Z-CMD (nav + actions) + Z-SUB (tabs + search) + Z-WORK (editor panel + preview).
 *
 * Backend: mock — SPEC cần PUT /formulas/{id}, POST /formulas, etc.
 * Fixture từ SPEC §4.3 wireframe.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type TheLoai = 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';

export type FormulaStatus = 'ACTIVE' | 'DRAFT' | 'DEPRECATED';

export interface FormulaDTO {
    id: string;
    maCongThuc: string;
    tenCongThuc: string;
    theLoai: TheLoai;
    bieuThuc: string;
    bieuThucGoc?: string;
    bienSo: string[];
    moTa: string;
    viDuSo?: string;
    exampleValue?: number;
    donVi?: 'PCT' | 'X' | 'LAN' | 'VND';
    exampleInputs?: Record<string, number>;
    phienBan: string;
    trangThai: FormulaStatus;
    damodaranRef?: string;
    provenance: string;
    provenanceNote?: string;
    dependencies: Array<{variable: string; derivedFrom?: string}>;
    createdAt: string;
    updatedAt: string;
}

export interface FormulaQuery {
    group?: string;
    q?: string;
    status?: FormulaStatus;
    theLoai?: TheLoai;
}

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'SELECTED'
    | 'EDITING'
    | 'SAVING'
    | 'EMPTY'
    | 'ERROR';

// ============ i18n keys (vi/en parity) ============

export const I18N_VI: Record<string, string> = {
    'FRM002_1': 'Trình chỉnh sửa Công thức',
    'FRM002_2': 'Tạo công thức mới',
    'FRM002_3': 'Lưu',
    'FRM002_4': 'Huỷ',
    'FRM002_5': 'Nhân bản',
    'FRM002_6': 'Xóa',
    'FRM002_7': 'Mã công thức',
    'FRM002_8': 'Tên công thức',
    'FRM002_9': 'Nhóm',
    'FRM002_10': 'Trạng thái',
    'FRM002_11': 'Phiên bản',
    'FRM002_12': 'Biểu thức',
    'FRM002_13': 'Mô tả',
    'FRM002_14': 'Biến đầu vào',
    'FRM002_15': 'Ví dụ số',
    'FRM002_16': 'Đơn vị',
    'FRM002_17': 'Xem trước',
    'FRM002_18': 'Kết quả',
    'FRM002_19': 'Không tìm thấy công thức.',
    'FRM002_20': 'Đang tải...',
    'FRM002_21': 'Đang lưu...',
    'FRM002_22': 'Đã lưu công thức.',
    'FRM002_23': 'Đã nhân bản công thức.',
    'FRM002_24': 'Đã xóa công thức.',
    'FRM002_25': 'Hoạt động',
    'FRM002_26': 'Nháp',
    'FRM002_27': 'Đóng băng',
    'FRM002_28': 'Thử lại',
    'FRM002_29': 'Quay lại',
    'FRM002_30': 'Nguồn',
    'FRM002_31': 'Phụ thuộc',
    'FRM002_32': 'Biểu thức không hợp lệ.',
} as const;

export const I18N_EN: Record<string, string> = {
    'FRM002_1': 'Formula Editor',
    'FRM002_2': 'Create New Formula',
    'FRM002_3': 'Save',
    'FRM002_4': 'Cancel',
    'FRM002_5': 'Clone',
    'FRM002_6': 'Delete',
    'FRM002_7': 'Formula Code',
    'FRM002_8': 'Formula Name',
    'FRM002_9': 'Group',
    'FRM002_10': 'Status',
    'FRM002_11': 'Version',
    'FRM002_12': 'Expression',
    'FRM002_13': 'Description',
    'FRM002_14': 'Input Variables',
    'FRM002_15': 'Example Value',
    'FRM002_16': 'Unit',
    'FRM002_17': 'Preview',
    'FRM002_18': 'Result',
    'FRM002_19': 'No formula found.',
    'FRM002_20': 'Loading...',
    'FRM002_21': 'Saving...',
    'FRM002_22': 'Formula saved.',
    'FRM002_23': 'Formula cloned.',
    'FRM002_24': 'Formula deleted.',
    'FRM002_25': 'Active',
    'FRM002_26': 'Draft',
    'FRM002_27': 'Deprecated',
    'FRM002_28': 'Retry',
    'FRM002_29': 'Back',
    'FRM002_30': 'Source',
    'FRM002_31': 'Dependency',
    'FRM002_32': 'Invalid expression.',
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

// ============ Mock Data Store ============

const ALL_FORMULAS: FormulaDTO[] = [
    {
        id: '30',
        maCongThuc: '#30',
        tenCongThuc: 'ROE',
        theLoai: 'RATIO',
        bieuThuc: 'ROE = {NetIncome \\over ShareholdersEquity}',
        bienSo: ['NetIncome (#31)', 'ShareholdersEquity (#50)'],
        moTa: 'Return on Equity — DuPont decomposition',
        viDuSo: 'NetIncome = 1.234 Tỷ / Equity = 6.678 Tỷ → ROE = 18.5%',
        exampleValue: 18.5,
        donVi: 'PCT',
        exampleInputs: {NetIncome: 1234000000000, ShareholdersEquity: 6678000000000},
        phienBan: 'v1.0',
        trangThai: 'ACTIVE',
        damodaranRef: 'Ch.4 (DuPont)',
        provenance: 'VERIFIED',
        provenanceNote: 'Damodaran Ch.4 — DuPont Decomposition',
        dependencies: [{variable: 'NetIncome', derivedFrom: '#31'}, {variable: 'ShareholdersEquity', derivedFrom: '#50'}],
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: '45',
        maCongThuc: '#45',
        tenCongThuc: 'D/E',
        theLoai: 'LEVERAGE',
        bieuThuc: 'D/E = {TotalDebt \\over TotalEquity}',
        bienSo: ['TotalDebt (#51)', 'TotalEquity (#50)'],
        moTa: 'Debt-to-Equity ratio',
        viDuSo: 'TotalDebt = 3.000 Tỷ / Equity = 6.678 Tỷ → D/E = 0.45',
        exampleValue: 0.45,
        donVi: 'X',
        phienBan: 'v1.0',
        trangThai: 'ACTIVE',
        damodaranRef: 'Ch.4 (Capital Structure)',
        provenance: 'VERIFIED',
        dependencies: [{variable: 'TotalDebt', derivedFrom: '#51'}, {variable: 'TotalEquity', derivedFrom: '#50'}],
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: '88',
        maCongThuc: '#88',
        tenCongThuc: 'WACC',
        theLoai: 'CASH_FLOW',
        bieuThuc: 'WACC = {We \\times Ke} + {Wd \\times Kd \\times (1-t)}',
        bienSo: ['We', 'Ke', 'Wd', 'Kd', 't'],
        moTa: 'Weighted Average Cost of Capital',
        viDuSo: 'WACC = 12.05%',
        exampleValue: 12.05,
        donVi: 'PCT',
        phienBan: 'v1.0',
        trangThai: 'DRAFT',
        damodaranRef: 'Ch.4 (Cost of Capital)',
        provenance: 'DERIVED',
        dependencies: [{variable: 'Ke', derivedFrom: '#90'}, {variable: 'Kd', derivedFrom: '#91'}],
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
];

const THE_LOAI_LABELS: Record<TheLoai, string> = {
    RATIO: 'Tỷ lệ',
    GROWTH: 'Tăng trưởng',
    LEVERAGE: 'Đòn bẩy',
    CASH_FLOW: 'Dòng tiền',
    CUSTOM: 'Tùy chỉnh',
};

const STATUS_LABELS: Record<FormulaStatus, string> = {
    ACTIVE: 'Hoạt động',
    DRAFT: 'Nháp',
    DEPRECATED: 'Đóng băng',
};

// ============ Domain Operations ============

function getFormulaCatalog(query: FormulaQuery): Promise<{formulas: FormulaDTO[]}> {
    let filtered = [...ALL_FORMULAS];
    if (query.q) {
        const q = query.q.toLowerCase();
        filtered = filtered.filter(
            (f) => f.maCongThuc.toLowerCase().includes(q) || f.tenCongThuc.toLowerCase().includes(q),
        );
    }
    if (query.status) {
        filtered = filtered.filter((f) => f.trangThai === query.status);
    }
    if (query.theLoai) {
        filtered = filtered.filter((f) => f.theLoai === query.theLoai);
    }
    return Promise.resolve({formulas: filtered});
}

function getFormulaDetail(formulaId: string): Promise<FormulaDTO | null> {
    const found = ALL_FORMULAS.find((f) => f.id === formulaId);
    return Promise.resolve(found ?? null);
}

function saveFormula(formula: FormulaDTO): Promise<FormulaDTO> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const idx = ALL_FORMULAS.findIndex((f) => f.id === formula.id);
            if (idx >= 0) {
                ALL_FORMULAS[idx] = {...formula, updatedAt: new Date().toISOString()};
            } else {
                ALL_FORMULAS.push({...formula, id: String(ALL_FORMULAS.length + 1), createdAt: new Date().toISOString()});
            }
            resolve(formula);
        }, 400);
    });
}

function deleteFormula(formulaId: string): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const idx = ALL_FORMULAS.findIndex((f) => f.id === formulaId);
            if (idx >= 0) {
                ALL_FORMULAS.splice(idx, 1);
            }
            resolve();
        }, 400);
    });
}

// ============ Screen Registration ============

const FRM002_A_REG = defineScreenRegistration({
    path: 'frm/002/a',
    layout: {screenTitle: 'FRM 002 — Trình chỉnh sửa Công thức'},
});

// ============ ViewModel ============

@Bean(FRM002_A_REG)
export class Frm002A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly formulas = ref<FormulaDTO[]>([]);
    readonly selectedFormula = ref<FormulaDTO | null>(null);
    readonly editingFormula = ref<FormulaDTO | null>(null);
    readonly query = ref<FormulaQuery>({group: '', q: '', status: 'ACTIVE'});
    readonly errorMessage = ref<string>('');
    readonly isNew = ref(false);

    // ---- computed ----
    readonly theLoaiOptions = computed(() => ['RATIO', 'GROWTH', 'LEVERAGE', 'CASH_FLOW', 'CUSTOM']);
    readonly statusOptions = computed(() => ['ACTIVE', 'DRAFT', 'DEPRECATED'] as FormulaStatus[]);
    readonly hasData = computed(() => this.screenState.value === 'LOADED' && this.formulas.value.length > 0);
    readonly isEditing = computed(() => this.screenState.value === 'EDITING');
    readonly isFormulaSelected = computed(() => this.selectedFormula.value !== null);
    readonly hasChanges = computed(() => this.editingFormula.value !== null);

    // Toast
    readonly toastList = ref<Array<{id: number; message: string; isError: boolean}>>([]);
    private toastCounter = 0;

    // ---- lifecycle ----
    init(): void {}

    mount(): void {
        void this.loadCatalog();
    }

    destroy(): void {}

    // ---- data ----
    async loadCatalog(): Promise<void> {
        this.screenState.value = 'LOADING';
        this.errorMessage.value = '';
        try {
            const result = await getFormulaCatalog(this.query.value);
            this.formulas.value = result.formulas;
            this.screenState.value = result.formulas.length === 0 ? 'EMPTY' : 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể tải danh sách công thức.';
        }
    }

    async selectFormula(formulaId: string): Promise<void> {
        const formula = await getFormulaDetail(formulaId);
        if (formula) {
            this.selectedFormula.value = formula;
            this.editingFormula.value = null;
            this.screenState.value = 'SELECTED';
        }
    }

    async startEdit(formula: FormulaDTO | null): Promise<void> {
        if (formula) {
            this.editingFormula.value = {...formula};
        } else {
            this.editingFormula.value = {
                id: '',
                maCongThuc: '',
                tenCongThuc: '',
                theLoai: 'CUSTOM',
                bieuThuc: '',
                bienSo: [],
                moTa: '',
                phienBan: 'v1.0',
                trangThai: 'DRAFT',
                provenance: 'MOCK',
                dependencies: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };
        }
        this.isNew.value = !formula || formula.id === '';
        this.screenState.value = 'EDITING';
    }

    async saveFormula(formula: FormulaDTO): Promise<void> {
        this.screenState.value = 'SAVING';
        try {
            await saveFormula(formula);
            this.screenState.value = 'LOADED';
            this.editingFormula.value = null;
            this.showToast(t('FRM002_22'), false);
            await this.loadCatalog();
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('FRM002_32');
        }
    }

    async deleteFormula(formulaId: string): Promise<void> {
        try {
            await deleteFormula(formulaId);
            this.selectedFormula.value = null;
            this.screenState.value = 'LOADED';
            this.showToast(t('FRM002_24'), false);
            await this.loadCatalog();
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể xóa công thức.';
        }
    }

    async cloneFormula(formula: FormulaDTO): Promise<void> {
        await this.startEdit({...formula, id: '', maCongThuc: formula.maCongThuc + '-COPY', tenCongThuc: formula.tenCongThuc + ' (Bản sao)'});
        this.showToast(t('FRM002_23'), false);
    }

    async retry(): Promise<void> {
        await this.loadCatalog();
    }

    setSearch(q: string): void {
        this.query.value.q = q;
        void this.loadCatalog();
    }

    setStatusFilter(status: FormulaStatus): void {
        this.query.value.status = status;
        void this.loadCatalog();
    }

    setGroupFilter(group: TheLoai): void {
        this.query.value.group = group;
        void this.loadCatalog();
    }

    cancelEdit(): void {
        this.editingFormula.value = null;
        this.screenState.value = 'LOADED';
    }

    updateEditingField<K extends keyof FormulaDTO>(field: K, value: FormulaDTO[K]): void {
        if (this.editingFormula.value) {
            this.editingFormula.value = {...this.editingFormula.value, [field]: value};
        }
    }

    addVariable(variable: string): void {
        if (this.editingFormula.value && !this.editingFormula.value.bienSo.includes(variable)) {
            this.editingFormula.value = {
                ...this.editingFormula.value,
                bienSo: [...this.editingFormula.value.bienSo, variable],
            };
        }
    }

    removeVariable(variable: string): void {
        if (this.editingFormula.value) {
            this.editingFormula.value = {
                ...this.editingFormula.value,
                bienSo: this.editingFormula.value.bienSo.filter((v) => v !== variable),
            };
        }
    }

    getTheLoaiLabel(theLoai: TheLoai): string {
        return THE_LOAI_LABELS[theLoai];
    }

    getStatusLabel(status: FormulaStatus): string {
        return STATUS_LABELS[status];
    }

    getStatusClass(status: FormulaStatus): string {
        switch (status) {
            case 'ACTIVE':
                return 'text-success';
            case 'DRAFT':
                return 'text-warning';
            case 'DEPRECATED':
                return 'text-muted';
            default:
                return '';
        }
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
