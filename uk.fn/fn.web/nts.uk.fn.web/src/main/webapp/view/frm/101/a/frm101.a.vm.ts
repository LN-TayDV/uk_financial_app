/**
 * FRM 101 — A: Quản lý Biến Hệ thống (System Variable Management)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('FRM101_A')`).
 *
 * Business pattern — Quản lý biến hệ thống: danh sách biến, CRUD, tìm kiếm, lọc.
 * Z-CMD (nav + actions) + Z-SUB (tabs + search + filter) + Z-WORK (bảng biến + chi tiết).
 *
 * Backend: mock — SPEC cần GET /variables, POST /variables, PUT /variables/{id}, DELETE /variables/{id}.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types ============

export type VariableType = 'STRING' | 'NUMBER' | 'BOOLEAN' | 'DATE' | 'DECIMAL';

export type VariableScope = 'GLOBAL' | 'FORMULA' | 'REPORT' | 'USER';

export interface SystemVariableDTO {
    id: string;
    maBien: string;
    tenBien: string;
    loaiBien: VariableType;
    phamVi: VariableScope;
    giaTri: string;
    moTa: string;
    coTheSua: boolean;
    phienBan: string;
    createdAt: string;
    updatedAt: string;
}

export interface VariableQuery {
    q?: string;
    loaiBien?: VariableType;
    phamVi?: VariableScope;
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
    'FRM101_1': 'Quản lý Biến Hệ thống',
    'FRM101_2': 'Tạo biến mới',
    'FRM101_3': 'Lưu',
    'FRM101_4': 'Huỷ',
    'FRM101_5': 'Xóa',
    'FRM101_6': 'Mã biến',
    'FRM101_7': 'Tên biến',
    'FRM101_8': 'Loại biến',
    'FRM101_9': 'Phạm vi',
    'FRM101_10': 'Giá trị',
    'FRM101_11': 'Mô tả',
    'FRM101_12': 'Phiên bản',
    'FRM101_13': 'Có thể sửa',
    'FRM101_14': 'Tìm kiếm mã hoặc tên...',
    'FRM101_15': 'Lọc loại biến',
    'FRM101_16': 'Lọc phạm vi',
    'FRM101_17': 'Không tìm thấy biến.',
    'FRM101_18': 'Đang tải...',
    'FRM101_19': 'Đang lưu...',
    'FRM101_20': 'Đã lưu biến.',
    'FRM101_21': 'Đã xóa biến.',
    'FRM101_22': 'Có',
    'FRM101_23': 'Không',
    'FRM101_24': 'Toàn cục',
    'FRM101_25': 'Công thức',
    'FRM101_26': 'Báo cáo',
    'FRM101_27': 'Người dùng',
    'FRM101_28': 'Chuỗi',
    'FRM101_29': 'Số',
    'FRM101_30': 'Boolean',
    'FRM101_31': 'Ngày',
    'FRM101_32': 'Thập phân',
    'FRM101_33': 'Thử lại',
    'FRM101_34': 'Quay lại',
    'FRM101_35': 'Xem',
} as const;

export const I18N_EN: Record<string, string> = {
    'FRM101_1': 'System Variable Management',
    'FRM101_2': 'Create New Variable',
    'FRM101_3': 'Save',
    'FRM101_4': 'Cancel',
    'FRM101_5': 'Delete',
    'FRM101_6': 'Variable Code',
    'FRM101_7': 'Variable Name',
    'FRM101_8': 'Variable Type',
    'FRM101_9': 'Scope',
    'FRM101_10': 'Value',
    'FRM101_11': 'Description',
    'FRM101_12': 'Version',
    'FRM101_13': 'Editable',
    'FRM101_14': 'Search by code or name...',
    'FRM101_15': 'Filter variable type',
    'FRM101_16': 'Filter scope',
    'FRM101_17': 'No variable found.',
    'FRM101_18': 'Loading...',
    'FRM101_19': 'Saving...',
    'FRM101_20': 'Variable saved.',
    'FRM101_21': 'Variable deleted.',
    'FRM101_22': 'Yes',
    'FRM101_23': 'No',
    'FRM101_24': 'Global',
    'FRM101_25': 'Formula',
    'FRM101_26': 'Report',
    'FRM101_27': 'User',
    'FRM101_28': 'String',
    'FRM101_29': 'Number',
    'FRM101_30': 'Boolean',
    'FRM101_31': 'Date',
    'FRM101_32': 'Decimal',
    'FRM101_33': 'Retry',
    'FRM101_34': 'Back',
    'FRM101_35': 'View',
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

const ALL_VARIABLES: SystemVariableDTO[] = [
    {
        id: '1',
        maBien: 'SYS_CURRENCY',
        tenBien: 'Đơn vị tiền tệ',
        loaiBien: 'STRING',
        phamVi: 'GLOBAL',
        giaTri: 'VND',
        moTa: 'Đơn vị tiền tệ mặc định của hệ thống',
        coTheSua: true,
        phienBan: 'v1.0',
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: '2',
        maBien: 'SYS_TAX_RATE',
        tenBien: 'Thuế suất',
        loaiBien: 'DECIMAL',
        phamVi: 'GLOBAL',
        giaTri: '0.10',
        moTa: 'Thuế suất GTGT mặc định',
        coTheSua: true,
        phienBan: 'v1.0',
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: '3',
        maBien: 'SYS_PRECISION',
        tenBien: 'Độ chính xác',
        loaiBien: 'NUMBER',
        phamVi: 'FORMULA',
        giaTri: '2',
        moTa: 'Số chữ số sau dấu phẩy cho tính toán công thức',
        coTheSua: false,
        phienBan: 'v1.0',
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: '4',
        maBien: 'SYS_ROUNDING_MODE',
        tenBien: 'Chế độ làm tròn',
        loaiBien: 'STRING',
        phamVi: 'FORMULA',
        giaTri: 'HALF_UP',
        moTa: 'Chế độ làm tròn mặc định cho kết quả tính toán',
        coTheSua: true,
        phienBan: 'v1.0',
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
    {
        id: '5',
        maBien: 'SYS_REPORT_LOCALE',
        tenBien: 'Ngôn ngữ báo cáo',
        loaiBien: 'STRING',
        phamVi: 'REPORT',
        giaTri: 'vi-VN',
        moTa: 'Ngôn ngữ mặc định cho báo cáo tài chính',
        coTheSua: true,
        phienBan: 'v1.0',
        createdAt: '2026-01-15T09:00:00Z',
        updatedAt: '2026-09-20T14:30:00Z',
    },
];

const TYPE_LABELS: Record<VariableType, string> = {
    STRING: 'Chuỗi',
    NUMBER: 'Số',
    BOOLEAN: 'Boolean',
    DATE: 'Ngày',
    DECIMAL: 'Thập phân',
};

const SCOPE_LABELS: Record<VariableScope, string> = {
    GLOBAL: 'Toàn cục',
    FORMULA: 'Công thức',
    REPORT: 'Báo cáo',
    USER: 'Người dùng',
};

// ============ Domain Operations ============

function getVariableCatalog(query: VariableQuery): Promise<{variables: SystemVariableDTO[]}> {
    let filtered = [...ALL_VARIABLES];
    if (query.q) {
        const q = query.q.toLowerCase();
        filtered = filtered.filter(
            (v) => v.maBien.toLowerCase().includes(q) || v.tenBien.toLowerCase().includes(q),
        );
    }
    if (query.loaiBien) {
        filtered = filtered.filter((v) => v.loaiBien === query.loaiBien);
    }
    if (query.phamVi) {
        filtered = filtered.filter((v) => v.phamVi === query.phamVi);
    }
    return Promise.resolve({variables: filtered});
}

function getVariableDetail(variableId: string): Promise<SystemVariableDTO | null> {
    const found = ALL_VARIABLES.find((v) => v.id === variableId);
    return Promise.resolve(found ?? null);
}

function saveVariable(variable: SystemVariableDTO): Promise<SystemVariableDTO> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const idx = ALL_VARIABLES.findIndex((v) => v.id === variable.id);
            if (idx >= 0) {
                ALL_VARIABLES[idx] = {...variable, updatedAt: new Date().toISOString()};
            } else {
                ALL_VARIABLES.push({
                    ...variable,
                    id: String(ALL_VARIABLES.length + 1),
                    createdAt: new Date().toISOString(),
                });
            }
            resolve(variable);
        }, 400);
    });
}

function deleteVariable(variableId: string): Promise<void> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const idx = ALL_VARIABLES.findIndex((v) => v.id === variableId);
            if (idx >= 0) {
                ALL_VARIABLES.splice(idx, 1);
            }
            resolve();
        }, 400);
    });
}

// ============ Screen Registration ============

const FRM101_A_REG = defineScreenRegistration({
    path: 'frm/101/a',
    layout: {screenTitle: 'FRM 101 — Quản lý Biến Hệ thống'},
});

// ============ ViewModel ============

@Bean(FRM101_A_REG)
export class Frm101A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly variables = ref<SystemVariableDTO[]>([]);
    readonly selectedVariable = ref<SystemVariableDTO | null>(null);
    readonly editingVariable = ref<SystemVariableDTO | null>(null);
    readonly query = ref<VariableQuery>({q: '', loaiBien: undefined, phamVi: undefined});
    readonly errorMessage = ref<string>('');
    readonly isNew = ref(false);

    // ---- computed ----
    readonly typeOptions = computed(() => ['STRING', 'NUMBER', 'BOOLEAN', 'DATE', 'DECIMAL'] as VariableType[]);
    readonly scopeOptions = computed(() => ['GLOBAL', 'FORMULA', 'REPORT', 'USER'] as VariableScope[]);
    readonly hasData = computed(() => this.screenState.value === 'LOADED' && this.variables.value.length > 0);
    readonly isEditing = computed(() => this.screenState.value === 'EDITING');
    readonly isVariableSelected = computed(() => this.selectedVariable.value !== null);
    readonly hasChanges = computed(() => this.editingVariable.value !== null);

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
            const result = await getVariableCatalog(this.query.value);
            this.variables.value = result.variables;
            this.screenState.value = result.variables.length === 0 ? 'EMPTY' : 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể tải danh sách biến.';
        }
    }

    async selectVariable(variableId: string): Promise<void> {
        const variable = await getVariableDetail(variableId);
        if (variable) {
            this.selectedVariable.value = variable;
            this.editingVariable.value = null;
            this.screenState.value = 'SELECTED';
        }
    }

    async startEdit(variable: SystemVariableDTO | null): Promise<void> {
        if (variable) {
            this.editingVariable.value = {...variable};
        } else {
            this.editingVariable.value = {
                id: '',
                maBien: '',
                tenBien: '',
                loaiBien: 'STRING',
                phamVi: 'GLOBAL',
                giaTri: '',
                moTa: '',
                coTheSua: true,
                phienBan: 'v1.0',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };
        }
        this.isNew.value = !variable || variable.id === '';
        this.screenState.value = 'EDITING';
    }

    async saveVariable(variable: SystemVariableDTO): Promise<void> {
        this.screenState.value = 'SAVING';
        try {
            await saveVariable(variable);
            this.screenState.value = 'LOADED';
            this.editingVariable.value = null;
            this.showToast(t('FRM101_20'), false);
            await this.loadCatalog();
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể lưu biến.';
        }
    }

    async deleteVariable(variableId: string): Promise<void> {
        try {
            await deleteVariable(variableId);
            this.selectedVariable.value = null;
            this.screenState.value = 'LOADED';
            this.showToast(t('FRM101_21'), false);
            await this.loadCatalog();
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể xóa biến.';
        }
    }

    async retry(): Promise<void> {
        await this.loadCatalog();
    }

    setSearch(q: string): void {
        this.query.value.q = q;
        void this.loadCatalog();
    }

    setTypeFilter(type: VariableType): void {
        this.query.value.loaiBien = type;
        void this.loadCatalog();
    }

    setScopeFilter(scope: VariableScope): void {
        this.query.value.phamVi = scope;
        void this.loadCatalog();
    }

    clearFilters(): void {
        this.query.value = {q: '', loaiBien: undefined, phamVi: undefined};
        void this.loadCatalog();
    }

    cancelEdit(): void {
        this.editingVariable.value = null;
        this.screenState.value = 'LOADED';
    }

    updateEditingField<K extends keyof SystemVariableDTO>(field: K, value: SystemVariableDTO[K]): void {
        if (this.editingVariable.value) {
            this.editingVariable.value = {...this.editingVariable.value, [field]: value};
        }
    }

    toggleEditable(): void {
        if (this.editingVariable.value) {
            this.editingVariable.value = {
                ...this.editingVariable.value,
                coTheSua: !this.editingVariable.value.coTheSua,
            };
        }
    }

    getTypeLabel(type: VariableType): string {
        return TYPE_LABELS[type];
    }

    getScopeLabel(scope: VariableScope): string {
        return SCOPE_LABELS[scope];
    }

    getEditableLabel(coTheSua: boolean): string {
        return coTheSua ? t('FRM101_22') : t('FRM101_23');
    }

    showToast(message: string, isError = false): void {
        const id = ++this.toastCounter;
        this.toastList.value.push({id, message, isError});
        setTimeout(() => {
            this.toastList.value = this.toastList.value.filter((t) => t.id !== id);
        }, 4000);
    }
}
