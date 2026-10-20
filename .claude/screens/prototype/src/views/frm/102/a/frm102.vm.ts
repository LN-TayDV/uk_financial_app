import {currentLang} from '@/composables/useLanguage'

/**
 * FRM102 — Formula Test Environment
 * ViewModel — Logic & State
 *
 * SPEC trace: .claude/screens/FRM/102/a/SPEC.md
 * DOMAIN
 *   ALGO-001 run-formula-batch → src/domain/formula/engine.ts (calculateFormula)
 *   Aggregate root `Formula` → src/domain/formula/catalog.ts
 *   Aggregate root `SystemVariable` → src/domain/formula/variables.ts
 *
 * CONTEXT CONTRACT (SPEC §3.2 / §14.1)
 *   Parent        : FRM-002a
 *   inherits      : formulaId, test context
 *   requiredParams: formulaId (optional)
 *   restoreOnBack : true
 *
 *   Query parameters
 *     formulaId — công thức cần kiểm thử
 *     testCaseId — test case cần mở (optional)
 */
import {computed, ref} from 'vue'
import {type Formula, formulas, formatFormulaValue, getFormulaById} from '@/domain/formula/catalog'
import {type CalculationResponse, calculateFormula} from '@/domain/formula/engine'
import {systemVariables} from '@/domain/formula/variables'

export const i18n = {
    vi: {
        'FRM102_1': 'FRM-102 — Môi trường Kiểm thử Công thức',
        'FRM102_2': 'Môi trường Kiểm thử Công thức',
        'FRM102_3': 'Công thức',
        'FRM102_4': 'Kỳ vọng',
        'FRM102_5': 'PASS/FAIL',
        'FRM102_6': 'Kết quả',
        'FRM102_7': 'Đang tải...',
        'FRM102_8': 'Đã xảy ra lỗi',
        'FRM102_9': 'Không có dữ liệu',
        'FRM102_10': 'Lưu',
        'FRM102_11': 'Hủy',
        'FRM102_12': 'Xóa',
        'FRM102_13': 'Sửa',
        'FRM102_14': 'Thêm',
        'FRM102_15': 'Xuất Excel',
        'FRM102_16': 'Làm mới',
        'FRM102_17': 'Tìm kiếm',
        'FRM102_18': 'Lọc',
        'FRM102_19': 'Xác nhận',
        'FRM102_20': 'Thành công',
        'FRM102_21': 'Bắt buộc',
        'FRM102_22': 'Không hợp lệ',
        'FRM102_23': 'Hành động',
        'FRM102_24': 'Chạy',
        'FRM102_25': 'Chạy tất cả',
        'FRM102_26': 'Đang chạy...',
        'FRM102_27': 'Chưa chạy',
        'FRM102_28': 'Đạt',
        'FRM102_29': 'Không đạt',
        'FRM102_30': 'Dung sai',
        'FRM102_31': 'Biến đầu vào',
        'FRM102_32': 'Tổng số',
        'FRM102_33': 'Số đạt',
        'FRM102_34': 'Số không đạt',
        'FRM102_35': 'Chưa có công thức nào được chọn.',
        'FRM102_36': 'Lỗi khi chạy công thức',
        'FRM102_37': 'Quay lại',
        'FRM102_38': 'Thêm test case',
        'FRM102_39': 'Mã công thức',
        'FRM102_40': 'Tên công thức',
        'FRM102_41': 'Giá trị kỳ vọng',
        'FRM102_42': 'Đã thêm test case',
        'FRM102_43': 'Nguồn dữ liệu',
        'FRM102_44': 'Nhập tay',
        'FRM102_45': 'Chưa chạy test case nào',
    },
    en: {
        'FRM102_1': 'FRM-102 — Formula Test Environment',
        'FRM102_2': 'Formula Test Environment',
        'FRM102_3': 'Formula',
        'FRM102_4': 'Expected',
        'FRM102_5': 'PASS/FAIL',
        'FRM102_6': 'Result',
        'FRM102_7': 'Loading...',
        'FRM102_8': 'Error occurred',
        'FRM102_9': 'No data',
        'FRM102_10': 'Save',
        'FRM102_11': 'Cancel',
        'FRM102_12': 'Delete',
        'FRM102_13': 'Edit',
        'FRM102_14': 'Add',
        'FRM102_15': 'Export Excel',
        'FRM102_16': 'Refresh',
        'FRM102_17': 'Search',
        'FRM102_18': 'Filter',
        'FRM102_19': 'Confirm',
        'FRM102_20': 'Success',
        'FRM102_21': 'Required',
        'FRM102_22': 'Invalid',
        'FRM102_23': 'Actions',
        'FRM102_24': 'Run',
        'FRM102_25': 'Run all',
        'FRM102_26': 'Running...',
        'FRM102_27': 'Not run',
        'FRM102_28': 'Pass',
        'FRM102_29': 'Fail',
        'FRM102_30': 'Tolerance',
        'FRM102_31': 'Input variables',
        'FRM102_32': 'Total',
        'FRM102_33': 'Passed',
        'FRM102_34': 'Failed',
        'FRM102_35': 'No formula selected.',
        'FRM102_36': 'Formula run failed',
        'FRM102_37': 'Back',
        'FRM102_38': 'Add test case',
        'FRM102_39': 'Formula code',
        'FRM102_40': 'Formula name',
        'FRM102_41': 'Expected value',
        'FRM102_42': 'Test case added',
        'FRM102_43': 'Data source',
        'FRM102_44': 'Manual',
        'FRM102_45': 'No test case has been run yet',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// Types
// ============================================================
export type TestStatus = 'pass' | 'fail' | 'pending' | 'error'

export interface TestCase {
    id: string
    formulaId: string
    formulaCode: string
    formulaName: string
    inputValues: Record<string, number>
    expected: number
    /** Dung sai cho phép (đơn vị tuyệt đối). */
    tolerance: number
    actual: number | null
    status: TestStatus
    /** Lỗi giải thích được khi chạy thất bại. */
    errors: string[]
    /** Dấu vết nguồn dữ liệu đầu vào. */
    lineage: Array<{code: string; value: number; source: string; period: string | null}>
    lastRunAt: string | null
}

export type TestScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'EMPTY'
    | 'RUNNING'
    | 'RUN_ALL'
    | 'ERROR'

// ============================================================
// State
// ============================================================
export const screenState = ref<TestScreenState>('INITIAL')
export const loading = ref(false)
export const runningTests = ref(false)
export const errorMessage = ref<string | null>(null)
export const toastMessage = ref<string | null>(null)
export const selectedFormula = ref<Formula | null>(null)
export const selectedTestCaseId = ref<string | null>(null)
export const testCases = ref<TestCase[]>([])

export const knownVariableCodes = computed(() => systemVariables.value.map(v => v.maBienSo))

export const summary = computed(() => ({
    total: testCases.value.length,
    pass: testCases.value.filter(tc => tc.status === 'pass').length,
    fail: testCases.value.filter(tc => tc.status === 'fail').length,
    error: testCases.value.filter(tc => tc.status === 'error').length,
    pending: testCases.value.filter(tc => tc.status === 'pending').length,
}))

export const selectedTestCase = computed(
    () => testCases.value.find(tc => tc.id === selectedTestCaseId.value) ?? null,
)

// ============================================================
// Seed test cases — dữ liệu MOCK (giá trị ví dụ), nguồn ghi rõ trong UI
// ============================================================
function seedTestCases(formula: Formula): TestCase[] {
    const inputs = formula.exampleInputs ?? {}
    const expected = formula.exampleValue ?? 0
    return [
        {
            id: `${formula.id}-TC1`,
            formulaId: formula.id,
            formulaCode: formula.maCongThuc,
            formulaName: formula.tenCongThuc,
            inputValues: {...inputs},
            expected,
            tolerance: 0.01,
            actual: null,
            status: 'pending',
            errors: [],
            lineage: [],
            lastRunAt: null,
        },
    ]
}

/**
 * Nạp môi trường kiểm thử theo context contract.
 * @param formulaId  — query `formulaId`
 * @param testCaseId — query `testCaseId` (optional)
 */
export async function loadData(formulaId?: string | null, testCaseId?: string | null) {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = null
    try {
        await new Promise(r => setTimeout(r, 150))
        const formula = getFormulaById(formulaId)
        if (!formula) {
            selectedFormula.value = null
            testCases.value = []
            errorMessage.value = t('FRM102_35')
            screenState.value = 'EMPTY'
            return
        }
        selectedFormula.value = formula
        const existing = testCases.value.filter(tc => tc.formulaId === formula.id)
        testCases.value = existing.length > 0 ? existing : seedTestCases(formula)
        selectedTestCaseId.value =
            (testCaseId && testCases.value.find(tc => tc.id === testCaseId)?.id) ??
            testCases.value[0]?.id ??
            null
        screenState.value = testCases.value.length === 0 ? 'EMPTY' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('FRM102_8')
    } finally {
        loading.value = false
    }
}

export function selectTestCase(id: string) {
    selectedTestCaseId.value = id
}

/** Chạy một test case qua calculation engine. */
export async function runTest(testCase: TestCase): Promise<CalculationResponse | null> {
    const formula = getFormulaById(testCase.formulaId)
    if (!formula) {
        testCase.status = 'error'
        testCase.errors = [t('FRM102_35')]
        return null
    }
    screenState.value = 'RUNNING'
    await new Promise(r => setTimeout(r, 100))
    const response = calculateFormula({
        formulaCode: formula.maCongThuc,
        expression: formula.bieuThuc,
        parameters: testCase.inputValues,
        knownVariables: knownVariableCodes.value,
    })
    testCase.lastRunAt = response.calculatedAt
    testCase.lineage = response.inputs.map(i => ({
        code: i.code,
        value: i.value,
        source: i.source === 'USER_INPUT' ? t('FRM102_44') : i.source,
        period: i.period,
    }))
    if (!response.isValid) {
        testCase.actual = null
        testCase.status = 'error'
        testCase.errors = response.validationErrors
    } else {
        const value = response.result ?? 0
        testCase.actual = value
        const diff = Math.abs(value - testCase.expected)
        testCase.status = diff <= testCase.tolerance ? 'pass' : 'fail'
        testCase.errors = []
    }
    screenState.value = 'LOADED'
    return response
}

/** Chạy toàn bộ test case của công thức đang chọn. */
export async function runAllTests() {
    runningTests.value = true
    screenState.value = 'RUN_ALL'
    for (const tc of testCases.value) {
        await runTest(tc)
    }
    runningTests.value = false
    screenState.value = 'LOADED'
}

export function addTestCase(input: {
    formulaId: string
    formulaCode: string
    formulaName: string
    expected: number
    tolerance?: number
    inputValues?: Record<string, number>
}): {ok: boolean; error?: string} {
    if (!input.formulaCode.trim()) return {ok: false, error: t('FRM102_21')}
    if (Number.isNaN(input.expected)) return {ok: false, error: t('FRM102_22')}
    const id = `${input.formulaId}-TC${testCases.value.filter(tc => tc.formulaId === input.formulaId).length + 1}`
    testCases.value.push({
        id,
        formulaId: input.formulaId,
        formulaCode: input.formulaCode.trim(),
        formulaName: input.formulaName.trim() || input.formulaCode.trim(),
        inputValues: input.inputValues ?? {},
        expected: input.expected,
        tolerance: input.tolerance ?? 0.01,
        actual: null,
        status: 'pending',
        errors: [],
        lineage: [],
        lastRunAt: null,
    })
    toastMessage.value = t('FRM102_42')
    return {ok: true}
}

export function deleteTestCase(id: string) {
    const idx = testCases.value.findIndex(tc => tc.id === id)
    if (idx === -1) return
    testCases.value.splice(idx, 1)
    if (selectedTestCaseId.value === id) {
        selectedTestCaseId.value = testCases.value[0]?.id ?? null
    }
}

export function updateTestCase(id: string, patch: Partial<Pick<TestCase, 'expected' | 'tolerance' | 'inputValues'>>) {
    const idx = testCases.value.findIndex(tc => tc.id === id)
    if (idx === -1) return
    testCases.value[idx] = {...testCases.value[idx], ...patch, status: 'pending', actual: null, errors: []}
}

export function formatStatusLabel(status: TestStatus): string {
    switch (status) {
        case 'pass':
            return t('FRM102_28')
        case 'fail':
            return t('FRM102_29')
        case 'error':
            return t('FRM102_8')
        default:
            return t('FRM102_27')
    }
}

/** Định dạng giá trị test case theo đơn vị của công thức (PCT → phần trăm). */
export function formatTestValue(value: number | null | undefined): string {
    return formatFormulaValue(value, selectedFormula.value?.donVi)
}

/** Danh sách công thức trong catalog để chọn trong FRM-102. */
export const availableFormulas = computed(() => formulas.value.filter(f => f.trangThai !== 'DEPRECATED'))
