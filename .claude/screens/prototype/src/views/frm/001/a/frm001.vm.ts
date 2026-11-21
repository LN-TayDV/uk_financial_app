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
        'FRM001A_1': 'Thư viện Công thức',
        'FRM001A_10': 'Biểu thức',
        'FRM001A_11': 'Mô tả',
        'FRM001A_12': 'Danh mục',
        'FRM001A_13': 'Biến đầu vào',
        'FRM001A_14': 'Ví dụ số',
        'FRM001A_15': 'Không tìm thấy công thức.',
        'FRM001A_16': 'Không thể tính — kiểm tra biến đầu vào.',
        'FRM001A_17': 'Đang tải...',
        'FRM001A_18': 'Đang tính...',
        'FRM001A_19': 'Hoạt động',
        'FRM001A_2': 'Tên',
        'FRM001A_20': 'Nháp',
        'FRM001A_21': 'Đóng băng',
        'FRM001A_22': 'Đóng',
        'FRM001A_23': 'BCTC & Ross',
        'FRM001A_24': 'Phụ thuộc',
        'FRM001A_25': 'Thử lại',
        'FRM001A_26': 'Nguồn',
        'FRM001A_27': 'Kết quả',
        'FRM001A_28': 'Đã kiểm chứng',
        'FRM001A_29': 'Suy ra',
        'FRM001A_3': 'Nhóm',
        'FRM001A_30': 'Tham khảo tài chính',
        'FRM001A_31': 'Dữ liệu giả lập',
        'FRM001A_32': 'Thiếu nguồn nghiệp vụ',
        'FRM001A_33': 'Dòng tiền',
        'FRM001A_34': 'Rủi ro & vốn',
        'FRM001A_35': 'Tăng trưởng',
        'FRM001A_36': 'Lộ trình',
        'FRM001A_37': 'Tìm kiếm mã hoặc tên...',
        'FRM001A_38': 'Lọc trạng thái',
        'FRM001A_39': 'Mã',
        'FRM001A_4': 'Trạng thái',
        'FRM001A_5': 'Phiên bản',
        'FRM001A_6': 'Xem',
        'FRM001A_7': 'Tính',
        'FRM001A_8': 'Nhân bản',
        'FRM001A_9': 'Đóng băng'
    },
    en: {
        'FRM001A_1': 'Formula Library',
        'FRM001A_10': 'Expression',
        'FRM001A_11': 'Description',
        'FRM001A_12': 'Catalog',
        'FRM001A_13': 'Input Variables',
        'FRM001A_14': 'Example Value',
        'FRM001A_15': 'No formulas found.',
        'FRM001A_16': 'Cannot evaluate — check input variables.',
        'FRM001A_17': 'Loading...',
        'FRM001A_18': 'Evaluating...',
        'FRM001A_19': 'Active',
        'FRM001A_2': 'Name',
        'FRM001A_20': 'Draft',
        'FRM001A_21': 'Deprecated',
        'FRM001A_22': 'Close',
        'FRM001A_23': 'Financials & Ross',
        'FRM001A_24': 'Dependencies',
        'FRM001A_25': 'Retry',
        'FRM001A_26': 'Source',
        'FRM001A_27': 'Result',
        'FRM001A_28': 'Verified',
        'FRM001A_29': 'Derived',
        'FRM001A_3': 'Group',
        'FRM001A_30': 'Financial reference',
        'FRM001A_31': 'Mock data',
        'FRM001A_32': 'Domain gap',
        'FRM001A_33': 'Cash Flow',
        'FRM001A_34': 'Risk & Capital',
        'FRM001A_35': 'Growth',
        'FRM001A_36': 'Dependency',
        'FRM001A_37': 'Search code or name...',
        'FRM001A_38': 'Filter status',
        'FRM001A_39': 'Code',
        'FRM001A_4': 'Status',
        'FRM001A_5': 'Version',
        'FRM001A_6': 'View',
        'FRM001A_7': 'Evaluate',
        'FRM001A_8': 'Clone',
        'FRM001A_9': 'Deprecate'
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
