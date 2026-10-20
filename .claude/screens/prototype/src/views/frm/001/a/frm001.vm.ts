import {currentLang} from '@/composables/useLanguage'

/**
 * FRM001 — Formula Library
 * ViewModel — Logic & State
 *
 * SPEC trace: .claude/screens/FRM/001/a/SPEC.md
 * Pattern: SDL-A / T2 — Master List + Detail panel
 * State machine: INITIAL → LOADING → LOADED → SELECTED → EVALUATING → GRAPH_LOAD → DEPRECATING → ERROR → EMPTY
 *
 * DOMAIN
 *   Aggregate root `Formula` → src/domain/formula/catalog.ts
 *   ALGO-001 search-formulas, ALGO-002 get-formula-detail, ALGO-003 calculate-formula
 */
import {computed, ref} from 'vue'
import {
    type Formula,
    type FormulaStatus,
    type Provenance,
    type TheLoai,
    cloneFormula as cloneFormulaEntity,
    formatFormulaValue as formatValue,
    formulas,
    getDependencyGraph,
    getFormulaById,
    setFormulaStatus,
} from '@/domain/formula/catalog'
import {calculateFormula} from '@/domain/formula/engine'
import {getVariableByCode, systemVariables} from '@/domain/formula/variables'

// ============================================================
// I18N — Keys match SPEC §13 exactly (FRM001_1 .. FRM001_33)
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
    },
    en: {
        'FRM001_1': 'Formula Library',
        'FRM001_2': 'Catalog',
        'FRM001_3': 'Financials & Ross',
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
        'FRM001_26': 'Active',
        'FRM001_27': 'Draft',
        'FRM001_28': 'Deprecated',
        'FRM001_29': 'Close',
        'FRM001_30': 'Dependencies',
        'FRM001_31': 'Retry',
        'FRM001_32': 'Source',
        'FRM001_33': 'Result',
        'FRM001_34': 'Verified',
        'FRM001_35': 'Derived',
        'FRM001_36': 'Financial reference',
        'FRM001_37': 'Mock data',
        'FRM001_38': 'Domain gap',
        'FRM001_39': 'Cash Flow',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value as keyof typeof i18n]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// Types (trace to SPEC §7 DTOs)
// ============================================================
export type {Formula, FormulaStatus, Provenance, TheLoai}
export type FormulaCatalogDTO = {
    formulas: Formula[]
    theLoaiOptions: TheLoai[]
}

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'SELECTED'
    | 'EVALUATING'
    | 'GRAPH_LOAD'
    | 'DEPRECATING'
    | 'ERROR'
    | 'EMPTY'

// ============================================================
// State
// ============================================================
export const screenState = ref<ScreenState>('INITIAL')
export const filteredFormulas = computed(() => {
    let result = formulas.value
    if (searchQuery.value) {
        const q = searchQuery.value.toLowerCase()
        result = result.filter(
            f => f.maCongThuc.toLowerCase().includes(q) || f.tenCongThuc.toLowerCase().includes(q),
        )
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
export const evaluateErrors = ref<string[]>([])
export const dependencyGraph = ref<Array<{variable: string; derivedFrom?: string}>>([])

// Tab labels mapped to theLoai enum values
export const TABS: Array<{id: string; labelKey: string; theLoai: TheLoai | null}> = [
    {id: 'ALL', labelKey: 'FRM001_2', theLoai: null},
    {id: 'RATIO', labelKey: 'FRM001_3', theLoai: 'RATIO'},
    {id: 'GROWTH', labelKey: 'FRM001_5', theLoai: 'GROWTH'},
    {id: 'LEVERAGE', labelKey: 'FRM001_4', theLoai: 'LEVERAGE'},
    {id: 'CASH_FLOW', labelKey: 'FRM001_39', theLoai: 'CASH_FLOW'},
]

// ============================================================
// Data loading (catalog SSOT — src/domain/formula/catalog.ts)
// ============================================================
export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = null
    selectedFormula.value = null

    try {
        // Mock latency: the catalog is resolved from the shared domain store.
        await new Promise(r => setTimeout(r, 200))
        screenState.value = formulas.value.length === 0 ? 'EMPTY' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('FRM001_23')
    } finally {
        loading.value = false
    }
}

export function selectFormula(formula: Formula) {
    selectedFormula.value = formula
    evaluateResult.value = null
    evaluateErrors.value = []
    screenState.value = 'SELECTED'
}

export function closeDetail() {
    selectedFormula.value = null
    screenState.value = 'LOADED'
}

// ============================================================
// Actions per SPEC §6
// ============================================================

// UC-FRM-001: Tính thử (evaluate) — qua calculation engine
export async function evaluateFormula(formula: Formula) {
    selectedFormula.value = formula
    evaluatingFormulaId.value = formula.id
    evaluateResult.value = null
    evaluateErrors.value = []
    screenState.value = 'EVALUATING'

    try {
        await new Promise(r => setTimeout(r, 200))
        const response = calculateFormula({
            formulaCode: formula.maCongThuc,
            expression: formula.bieuThuc,
            parameters: formula.exampleInputs ?? {},
            knownVariables: systemVariables.value.map(v => v.maBienSo),
        })
        if (!response.isValid) {
            evaluateErrors.value = response.validationErrors
            screenState.value = 'SELECTED'
            return
        }
        evaluateResult.value = response.result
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
        await new Promise(r => setTimeout(r, 150))
        dependencyGraph.value = getDependencyGraph(formula)
        screenState.value = 'SELECTED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('FRM001_23')
    }
}

/**
 * UC-FRM-003: Nhân bản (clone → FRM-002).
 * Clone tạo bản sao ĐỘC LẬP; bản gốc trong catalog không bị thay đổi.
 * Điều hướng mang theo formulaId theo context contract của FRM-002.
 */
export function cloneFormula(formula: Formula): Formula {
    return cloneFormulaEntity(formula)
}

export function cloneAndNavigate(formula: Formula, navigate: (path: string) => void) {
    const clone = cloneFormula(formula)
    navigate(`/view/frm/002/a?formulaId=${encodeURIComponent(formula.id)}&mode=clone`)
    return clone
}

// UC-FRM-004: Đóng băng (deprecate)
export function deprecateFormula(formula: Formula) {
    screenState.value = 'DEPRECATING'
    try {
        setFormulaStatus(formula.id, 'DEPRECATED')
        if (selectedFormula.value?.id === formula.id) {
            selectedFormula.value = getFormulaById(formula.id)
        }
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('FRM001_23')
    }
}

export function refreshData() {
    loadData()
}

export function formatStatusLabel(status: FormulaStatus): string {
    const map: Record<FormulaStatus, string> = {
        ACTIVE: t('FRM001_26'),
        DRAFT: t('FRM001_27'),
        DEPRECATED: t('FRM001_28'),
    }
    return map[status] ?? status
}

export function formatStatusBadgeClass(status: FormulaStatus): string {
    return 'badge--' + status.toLowerCase()
}

/** Nhãn provenance — hiển thị nguồn gốc của công thức. */
export function formatProvenanceLabel(provenance: Provenance): string {
    return t(PROVENANCE_LABEL_KEY[provenance] ?? 'FRM001_38')
}

export const PROVENANCE_LABEL_KEY: Record<Provenance, string> = {
    VERIFIED: 'FRM001_34',
    DERIVED: 'FRM001_35',
    FINANCIAL_REFERENCE: 'FRM001_36',
    MOCK: 'FRM001_37',
    DOMAIN_GAP: 'FRM001_38',
}

/** Nhãn biến kèm mã chỉ tiêu BCTC (nếu có). */
export function formatVariableLabel(code: string): string {
    const variable = getVariableByCode(code)
    if (!variable) return code
    return variable.maChiTieuBCTC
        ? `${variable.tenBienSo} (${code} · BCTC ${variable.maChiTieuBCTC})`
        : `${variable.tenBienSo} (${code})`
}

/** Định dạng giá trị công thức theo đơn vị (PCT → phần trăm). */
export function formatFormulaValue(value: number | null | undefined, formula: Formula | null): string {
    return formatValue(value, formula?.donVi)
}
