/**
 * FRM 001 — A: Thư viện Công thức (Formula Library)
 *
 * Port sang contract `uk.vue` MVVM (`@Bean` + `ScreenModel` + `getModel('FRM001_A')`).
 *
 * Business pattern **SDL-A / T1** — Thư viện công thức: list master + detail panel (SPEC §4.1).
 * Z-CMD (nav + actions) + Z-SUB (tabs + search + filter) + Z-WORK (catalog grid + detail panel).
 *
 * Backend: mock — SPEC §7 cần GET /formulas, POST /formulas/{id}/evaluate, etc.
 * Fixture từ SPEC §4.3 wireframe (510+ formulas, Ross groups).
 *
 * Damodaran BC mappings (SPEC §12): ROE DuPont, D/E, WACC, Beta levering, Dependency Graph, Formula Versioning.
 */

import {Bean, defineScreenRegistration, ScreenModel} from '@common/screen';
import {computed, ref} from 'vue';

// ============ Types (SPEC §7) ============

export type TheLoai = 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM';

export type FormulaStatus = 'ACTIVE' | 'DRAFT' | 'DEPRECATED';

export type Provenance = 'VERIFIED' | 'DERIVED' | 'FINANCIAL_REFERENCE' | 'MOCK' | 'DOMAIN_GAP';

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
    provenance: Provenance;
    provenanceNote?: string;
    dependencies: Array<{variable: string; derivedFrom?: string}>;
    createdAt: string;
    updatedAt: string;
}

export interface FormulaCatalogDTO {
    formulas: FormulaDTO[];
    theLoaiOptions: TheLoai[];
}

export interface DependencyGraphDTO {
    formulaId: string;
    dependencies: string[];
}

export interface FormulaQuery {
    group?: string;
    q?: string;
    status?: FormulaStatus;
    theLoai?: TheLoai;
}

export interface CreateFormulaCommand {
    tenCongThuc: string;
    theLoai: TheLoai;
    bieuThuc: string;
    bienSo: string[];
    moTa: string;
}

export interface DeprecateCommand {
    maCongThuc: string;
}

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'SELECTED'
    | 'EVALUATING'
    | 'GRAPH_LOAD'
    | 'DEPRECATING'
    | 'EMPTY'
    | 'ERROR';

// ============ i18n keys (vi/en parity, SPEC §13) ============

export const I18N_VI: Record<string, string> = {
    'FRM001_1': 'Thư viện Công thức',
    'FRM001_2': 'Danh mục',
    'FRM001_3': 'BCTC & Ross',
    'FRM001_4': 'Rủi ro & vốn',
    'FRM001_5': 'Tăng trưởng',
    'FRM001_6': 'Lộ trình',
    'FRM001_7': 'Tìm kiếm mã hoặc tên...',
    'FRM001_8': 'Lọc trạng thái',
    'FRM001_9': 'Mã',
    'FRM001_10': 'Tên',
    'FRM001_11': 'Nhóm',
    'FRM001_12': 'Trạng thái',
    'FRM001_13': 'Phiên bản',
    'FRM001_14': 'Xem',
    'FRM001_15': 'Tính',
    'FRM001_16': 'Nhân bản',
    'FRM001_17': 'Đóng băng',
    'FRM001_18': 'Biểu thức',
    'FRM001_19': 'Mô tả',
    'FRM001_20': 'Biến đầu vào',
    'FRM001_21': 'Ví dụ số',
    'FRM001_22': 'Không tìm thấy công thức.',
    'FRM001_23': 'Không thể tính — kiểm tra biến đầu vào.',
    'FRM001_24': 'Đang tải...',
    'FRM001_25': 'Đang tính...',
    'FRM001_26': 'Hoạt động',
    'FRM001_27': 'Nháp',
    'FRM001_28': 'Đóng băng',
    'FRM001_29': 'Đóng',
    'FRM001_30': 'Phụ thuộc',
    'FRM001_31': 'Thử lại',
    'FRM001_32': 'Nguồn',
    'FRM001_33': 'Kết quả',
    'FRM001_34': 'Đã kiểm chứng',
    'FRM001_35': 'Suy ra',
    'FRM001_36': 'Tham khảo tài chính',
    'FRM001_37': 'Dữ liệu giả lập',
    'FRM001_38': 'Thiếu nguồn nghiệp vụ',
    'FRM001_39': 'Dòng tiền',
} as const;

export const I18N_EN: Record<string, string> = {
    'FRM001_1': 'Formula Library',
    'FRM001_2': 'Catalog',
    'FRM001_3': 'BCTC & Ross',
    'FRM001_4': 'Risk & Capital',
    'FRM001_5': 'Growth',
    'FRM001_6': 'Roadmap',
    'FRM001_7': 'Search by code or name...',
    'FRM001_8': 'Filter status',
    'FRM001_9': 'Code',
    'FRM001_10': 'Name',
    'FRM001_11': 'Group',
    'FRM001_12': 'Status',
    'FRM001_13': 'Version',
    'FRM001_14': 'View',
    'FRM001_15': 'Evaluate',
    'FRM001_16': 'Clone',
    'FRM001_17': 'Deprecate',
    'FRM001_18': 'Expression',
    'FRM001_19': 'Description',
    'FRM001_20': 'Input Variables',
    'FRM001_21': 'Example Value',
    'FRM001_22': 'No formula found.',
    'FRM001_23': 'Cannot evaluate — check input variables.',
    'FRM001_24': 'Loading...',
    'FRM001_25': 'Evaluating...',
    'FRM001_26': 'Active',
    'FRM001_27': 'Draft',
    'FRM001_28': 'Deprecated',
    'FRM001_29': 'Close',
    'FRM001_30': 'Dependency',
    'FRM001_31': 'Retry',
    'FRM001_32': 'Source',
    'FRM001_33': 'Result',
    'FRM001_34': 'Verified',
    'FRM001_35': 'Derived',
    'FRM001_36': 'Financial Reference',
    'FRM001_37': 'Mock Data',
    'FRM001_38': 'Missing Business Source',
    'FRM001_39': 'Cash Flow',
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

// ============ Mock Data Store (fixture from SPEC §4.3) ============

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
    {
        id: '17',
        maCongThuc: '#17',
        tenCongThuc: 'EBITDA margin',
        theLoai: 'RATIO',
        bieuThuc: 'EBITDA margin = {EBITDA \\over Revenue}',
        bienSo: ['EBITDA (#22)', 'Revenue (#1)'],
        moTa: 'EBITDA margin ratio',
        viDuSo: 'EBITDA = 1.500 Tỷ / Revenue = 8.000 Tỷ → 18.75%',
        exampleValue: 18.75,
        donVi: 'PCT',
        phienBan: 'v1.0',
        trangThai: 'ACTIVE',
        damodaranRef: 'Ch.2 (Financial Metrics)',
        provenance: 'VERIFIED',
        dependencies: [{variable: 'EBITDA', derivedFrom: '#22'}, {variable: 'Revenue', derivedFrom: '#1'}],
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

function getFormulaCatalog(query: FormulaQuery): Promise<FormulaCatalogDTO> {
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
    return Promise.resolve({
        formulas: filtered,
        theLoaiOptions: ['RATIO', 'GROWTH', 'LEVERAGE', 'CASH_FLOW', 'CUSTOM'],
    });
}

function getFormulaDetail(formulaId: string): Promise<FormulaDTO | null> {
    const found = ALL_FORMULAS.find((f) => f.id === formulaId);
    return Promise.resolve(found ?? null);
}

function evaluateFormula(formulaId: string, inputs: Record<string, number>): Promise<{result: number}> {
    return new Promise((resolve) => {
        setTimeout(() => {
            const formula = ALL_FORMULAS.find((f) => f.id === formulaId);
            if (formula && formula.exampleValue !== undefined) {
                resolve({result: formula.exampleValue});
            } else {
                resolve({result: 0});
            }
        }, 600);
    });
}

function getDependencyGraph(formulaId: string): Promise<DependencyGraphDTO> {
    const formula = ALL_FORMULAS.find((f) => f.id === formulaId);
    return Promise.resolve({
        formulaId,
        dependencies: formula?.dependencies.map((d) => d.variable) ?? [],
    });
}

// ============ Screen Registration ============

const FRM001_A_REG = defineScreenRegistration({
    path: 'frm/001/a',
    layout: {screenTitle: 'FRM 001 — Thư viện Công thức'},
});

// ============ ViewModel ============

@Bean(FRM001_A_REG)
export class Frm001A extends ScreenModel {
    // ---- state (§9) ----
    readonly screenState = ref<ScreenState>('INITIAL');
    readonly formulas = ref<FormulaDTO[]>([]);
    readonly selectedFormula = ref<FormulaDTO | null>(null);
    readonly query = ref<FormulaQuery>({group: 'RATIO', q: '', status: 'ACTIVE'});
    readonly evaluationResult = ref<{result: number} | null>(null);
    readonly dependencyGraph = ref<DependencyGraphDTO | null>(null);
    readonly errorMessage = ref<string>('');

    // ---- computed ----
    readonly theLoaiOptions = computed(() => ['RATIO', 'GROWTH', 'LEVERAGE', 'CASH_FLOW', 'CUSTOM']);
    readonly statusOptions = computed(() => ['ACTIVE', 'DRAFT', 'DEPRECATED'] as FormulaStatus[]);
    readonly hasData = computed(() => this.screenState.value === 'LOADED' && this.formulas.value.length > 0);
    readonly isFormulaSelected = computed(() => this.selectedFormula.value !== null);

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
            const catalog = await getFormulaCatalog(this.query.value);
            this.formulas.value = catalog.formulas;
            this.screenState.value = catalog.formulas.length === 0 ? 'EMPTY' : 'LOADED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể tải danh sách công thức.';
        }
    }

    async selectFormula(formulaId: string): Promise<void> {
        const formula = await getFormulaDetail(formulaId);
        if (formula) {
            this.selectedFormula.value = formula;
            this.screenState.value = 'SELECTED';
        }
    }

    async evaluateFormula(formulaId: string): Promise<void> {
        const formula = this.selectedFormula.value;
        if (!formula || !formula.exampleInputs) {
            this.showToast(t('FRM001_23'), true);
            return;
        }
        this.screenState.value = 'EVALUATING';
        try {
            const result = await evaluateFormula(formulaId, formula.exampleInputs);
            this.evaluationResult.value = result;
            this.screenState.value = 'LOADED';
            this.showToast(t('FRM001_33') + ': ' + result.result, false);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? t('FRM001_23');
        }
    }

    async loadDependencyGraph(formulaId: string): Promise<void> {
        this.screenState.value = 'GRAPH_LOAD';
        try {
            const graph = await getDependencyGraph(formulaId);
            this.dependencyGraph.value = graph;
            this.screenState.value = 'SELECTED';
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không tải được lộ trình phụ thuộc.';
        }
    }

    async deprecateFormula(maCongThuc: string): Promise<void> {
        this.screenState.value = 'DEPRECATING';
        try {
            await new Promise((resolve) => setTimeout(resolve, 500));
            const formula = this.formulas.value.find((f) => f.maCongThuc === maCongThuc);
            if (formula) {
                formula.trangThai = 'DEPRECATED';
            }
            this.screenState.value = 'LOADED';
            this.showToast('Đã đóng băng công thức', false);
        } catch (err: any) {
            this.screenState.value = 'ERROR';
            this.errorMessage.value = err?.message ?? 'Không thể đóng băng công thức.';
        }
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

    clearSelection(): void {
        this.selectedFormula.value = null;
        this.evaluationResult.value = null;
        this.dependencyGraph.value = null;
        this.screenState.value = 'LOADED';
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
