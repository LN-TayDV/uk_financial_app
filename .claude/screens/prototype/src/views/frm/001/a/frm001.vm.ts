import {currentLang} from '@/composables/useLanguage'

/**
 * FRM001 — Formula Library
 * ViewModel — Logic & State
 *
 * SPEC trace: .claude/screens/FRM/001/a/SPEC.md
 * Pattern: SDL-A / T1 — Master List + Detail panel
 * State machine: INITIAL → LOADING → LOADED → SELECTED → EVALUATING → GRAPH_LOAD → DEPRECATING → ERROR → EMPTY
 */
import {computed, ref} from 'vue'

// ============================================================
// I18N — Keys match SPEC §13 exactly (FRM001_1 .. FRM001_25)
// ============================================================
export const i18n = {
    vi: {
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
    },
    en: {
        'FRM001_1': 'Formula Library',
        'FRM001_2': 'Catalog',
        'FRM001_3': 'BCTC & Ross',
        'FRM001_4': 'Risk & Capital',
        'FRM001_5': 'Growth',
        'FRM001_6': 'Dependency',
        'FRM001_7': 'Search code or name...',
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
        'FRM001_22': 'No formulas found.',
        'FRM001_23': 'Cannot evaluate — check input variables.',
        'FRM001_24': 'Loading...',
        'FRM001_25': 'Evaluating...',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value as keyof typeof i18n]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// Types (trace to SPEC §7 DTOs)
// ============================================================
export type FormulaStatus = 'ACTIVE' | 'DRAFT' | 'DEPRECATED'

export interface Formula {
    id: string
    maCongThuc: string
    tenCongThuc: string
    theLoai: 'RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM'
    bieuThuc: string
    bienSo: string[]
    moTa: string
    viDuSo?: string
    exampleValue?: number
    phienBan: string
    trangThai: FormulaStatus
    damodaranRef?: string
    createdAt: string
    updatedAt: string
}

export interface FormulaCatalogDTO {
    formulas: Formula[]
    theLoaiOptions: ('RATIO' | 'GROWTH' | 'LEVERAGE' | 'CASH_FLOW' | 'CUSTOM')[]
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SELECTED' | 'EVALUATING' | 'GRAPH_LOAD' | 'DEPRECATING' | 'ERROR' | 'EMPTY'

// ============================================================
// State
// ============================================================
export const screenState = ref<ScreenState>('INITIAL')
export const formulas = ref<Formula[]>([])
export const filteredFormulas = computed(() => {
    let result = formulas.value
    if (searchQuery.value) {
        const q = searchQuery.value.toLowerCase()
        result = result.filter(f => f.maCongThuc.toLowerCase().includes(q) || f.tenCongThuc.toLowerCase().includes(q))
    }
    if (selectedStatus.value && selectedStatus.value !== 'ALL') {
        result = result.filter(f => f.trangThai === selectedStatus.value)
    }
    if (selectedGroup.value && selectedGroup.value !== 'ALL') {
        result = result.filter(f => f.theLoai === selectedGroup.value)
    }
    return result
})
export const loading = ref(false)
export const searchQuery = ref('')
export const selectedGroup = ref<string>('ALL')
export const selectedStatus = ref<FormulaStatus | 'ALL'>('ALL')
export const selectedFormula = ref<Formula | null>(null)
export const errorMessage = ref<string | null>(null)
export const evaluatingFormulaId = ref<string | null>(null)
export const evaluateResult = ref<number | null>(null)
export const dependencyGraph = ref<string[]>([])

// Tab labels mapped to theLoai enum values
export const TABS: Array<{id: string; labelKey: string; theLoai: string | null}> = [
    {id: 'ALL', labelKey: 'FRM001_2', theLoai: null},
    {id: 'RATIO', labelKey: 'FRM001_3', theLoai: 'RATIO'},
    {id: 'GROWTH', labelKey: 'FRM001_5', theLoai: 'GROWTH'},
    {id: 'LEVERAGE', labelKey: 'FRM001_4', theLoai: 'LEVERAGE'},
    {id: 'CASH_FLOW', labelKey: 'FRM001_2', theLoai: 'CASH_FLOW'},
]

export const STATUS_OPTIONS = [
    {id: 'ALL', label: t('FRM001_8') + ': ' + t('FRM001_2')},
    {id: 'ACTIVE', label: 'Hoạt động'},
    {id: 'DRAFT', label: 'Nháp'},
    {id: 'DEPRECATED', label: 'Đóng băng'},
]

// ============================================================
// Data loading (mock SSOT — replace with API per SPEC §7)
// ============================================================
const MOCK_FORMULAS: Formula[] = [
    {
        id: '30',
        maCongThuc: '#30',
        tenCongThuc: 'ROE — Lợi nhuận trên vốn chủ sở hữu',
        theLoai: 'RATIO',
        bieuThuc: 'NetIncome \\over ShareholdersEquity',
        bienSo: ['NetIncome (#31)', 'ShareholdersEquity (#50)'],
        moTa: 'Tỷ suất lợi nhuận trên vốn chủ sở hữu — thành phần trong mô hình Dupont.',
        viDuSo: 'NetIncome = 1.234 Tỷ / Equity = 6.678 Tỷ → ROE = 18.5%',
        phienBan: '1.0',
        trangThai: 'ACTIVE',
        damodaranRef: 'Damodaran Ch.4 — ROE',
        createdAt: '2026-01-10',
        updatedAt: '2026-01-10',
    },
    {
        id: '45',
        maCongThuc: '#45',
        tenCongThuc: 'D/E — Đòn bẩy nợ-vốn',
        theLoai: 'LEVERAGE',
        bieuThuc: 'TotalDebt \\over TotalEquity',
        bienSo: ['TotalDebt (#102)', 'TotalEquity (#103)'],
        moTa: 'Tỷ lệ nợ trên vốn chủ sở hữu.',
        viDuSo: 'Debt = 3.000 Tỷ / Equity = 6.678 Tỷ → D/E = 0.45',
        phienBan: '1.0',
        trangThai: 'ACTIVE',
        damodaranRef: 'Damodaran Ch.4 — Leverage',
        createdAt: '2026-01-10',
        updatedAt: '2026-01-10',
    },
    {
        id: '22',
        maCongThuc: '#22',
        tenCongThuc: 'EBITDA margin',
        theLoai: 'RATIO',
        bieuThuc: 'EBITDA \\over Revenue',
        bienSo: ['EBITDA (#14)', 'Revenue (#1)'],
        moTa: 'Tỷ suất EBITDA trên doanh thu.',
        viDuSo: 'EBITDA = 1.500 Tỷ / Revenue = 8.100 Tỷ → 18.5%',
        phienBan: '1.2',
        trangThai: 'ACTIVE',
        damodaranRef: 'Damodaran Ch.2 — Profitability',
        createdAt: '2026-02-05',
        updatedAt: '2026-02-05',
    },
    {
        id: '88',
        maCongThuc: '#88',
        tenCongThuc: 'WACC — Chi phí vốn trung bình',
        theLoai: 'CASH_FLOW',
        bieuThuc: 'w_e \\times K_e + w_d \\times K_d \\times (1-t)',
        bienSo: ['CostOfEquity (#201)', 'CostOfDebt (#202)', 'TaxRate (#203)'],
        moTa: 'Chi phí vốn trung bình có trọng số — taux chiết khấu cho DCF.',
        viDuSo: 'WACC = 9.8%',
        phienBan: '1.0',
        trangThai: 'DRAFT',
        damodaranRef: 'Damodaran Ch.8 — Cost of Capital',
        createdAt: '2026-03-01',
        updatedAt: '2026-03-01',
    },
    {
        id: '17',
        maCongThuc: '#17',
        tenCongThuc: 'EBITDA margin',
        theLoai: 'RATIO',
        bieuThuc: 'EBITDA \\over Revenue',
        bienSo: ['EBITDA (#14)', 'Revenue (#1)'],
        moTa: 'Tỷ suất EBITDA trên doanh thu.',
        viDuSo: 'EBITDA = 1.500 Tỷ / Revenue = 8.100 Tỷ → 18.5%',
        phienBan: '1.0',
        trangThai: 'DEPRECATED',
        damodaranRef: 'Damodaran Ch.2 — Profitability',
        createdAt: '2026-01-15',
        updatedAt: '2026-01-15',
    },
]

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = null
    selectedFormula.value = null

    try {
        // Simulate API call per SPEC §7: GET /formulas?group=&q=&status=
        await new Promise(r => setTimeout(r, 400))
        formulas.value = MOCK_FORMULAS
        screenState.value = formulas.value.length === 0 ? 'EMPTY' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể tải danh sách công thức. Vui lòng thử lại.'
    } finally {
        loading.value = false
    }
}

export function selectFormula(formula: Formula) {
    selectedFormula.value = formula
    screenState.value = 'SELECTED'
}

export function closeDetail() {
    selectedFormula.value = null
    screenState.value = 'LOADED'
}

// ============================================================
// Actions per SPEC §6
// ============================================================

// UC-FRM-001: Tính thử (evaluate)
export async function evaluateFormula(formula: Formula) {
    selectedFormula.value = formula
    evaluatingFormulaId.value = formula.id
    evaluateResult.value = null
    screenState.value = 'EVALUATING'

    try {
        await new Promise(r => setTimeout(r, 600))
        // Deterministic mock evaluate based on formula inputs
        evaluateResult.value = formula.exampleValue ?? 0
        screenState.value = 'SELECTED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('FRM001_23')
    } finally {
        evaluatingFormulaId.value = null
    }
}

// UC-FRM-002: Xem lộ trình (dependency graph)
export async function viewDependencyGraph(formula: Formula) {
    selectedFormula.value = formula
    screenState.value = 'GRAPH_LOAD'
    try {
        await new Promise(r => setTimeout(r, 400))
        dependencyGraph.value = [...formula.bienSo]
        screenState.value = 'SELECTED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không tải được sơ đồ phụ thuộc.'
    }
}

// UC-FRM-003: Nhân bản (clone → navigate to FRM-002)
export function cloneFormula(formula: Formula) {
    // Per SPEC §6: [Nhân bản] → navigate to FRM-002 (formula test environment)
    // Trigger navigation via global event
    window.dispatchEvent(new CustomEvent('navigate-to-frm-002', {detail: {sourceFormulaId: formula.id}}))
}

// UC-FRM-004: Đóng băng (deprecate)
export function deprecateFormula(formula: Formula) {
    if (!window.confirm(t('FRM001_17') + ' công thức ' + formula.maCongThuc + '?')) return
    screenState.value = 'DEPRECATING'
    try {
        const idx = formulas.value.findIndex(f => f.id === formula.id)
        if (idx !== -1) {
            formulas.value[idx] = {...formulas.value[idx], trangThai: 'DEPRECATED'}
        }
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể đóng băng công thức.'
    }
}

export function refreshData() {
    loadData()
}

export function formatStatusLabel(status: FormulaStatus): string {
    const map: Record<FormulaStatus, string> = {
        ACTIVE: 'Hoạt động',
        DRAFT: 'Nháp',
        DEPRECATED: 'Đóng băng',
    }
    return map[status] ?? status
}

export function formatStatusBadgeClass(status: FormulaStatus): string {
    return 'badge--' + status.toLowerCase()
}
