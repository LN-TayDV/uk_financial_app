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
        'FRM102A_1': 'FRM-102 — Môi trường Kiểm thử Công thức',
        'FRM102A_10': 'Lọc',
        'FRM102A_11': 'Xác nhận',
        'FRM102A_12': 'Môi trường Kiểm thử Công thức',
        'FRM102A_13': 'Thành công',
        'FRM102A_14': 'Bắt buộc',
        'FRM102A_15': 'Không hợp lệ',
        'FRM102A_16': 'Hành động',
        'FRM102A_17': 'Chạy',
        'FRM102A_18': 'Chạy tất cả',
        'FRM102A_19': 'Đang chạy...',
        'FRM102A_2': 'Lưu',
        'FRM102A_20': 'Chưa chạy',
        'FRM102A_21': 'Đạt',
        'FRM102A_22': 'Không đạt',
        'FRM102A_23': 'Công thức',
        'FRM102A_24': 'Dung sai',
        'FRM102A_25': 'Biến đầu vào',
        'FRM102A_26': 'Tổng số',
        'FRM102A_27': 'Số đạt',
        'FRM102A_28': 'Số không đạt',
        'FRM102A_29': 'Chưa có công thức nào được chọn.',
        'FRM102A_3': 'Hủy',
        'FRM102A_30': 'Lỗi khi chạy công thức',
        'FRM102A_31': 'Quay lại',
        'FRM102A_32': 'Thêm test case',
        'FRM102A_33': 'Mã công thức',
        'FRM102A_34': 'Kỳ vọng',
        'FRM102A_35': 'Tên công thức',
        'FRM102A_36': 'Giá trị kỳ vọng',
        'FRM102A_37': 'Đã thêm test case',
        'FRM102A_38': 'Nguồn dữ liệu',
        'FRM102A_39': 'Nhập tay',
        'FRM102A_4': 'Xóa',
        'FRM102A_40': 'Chưa chạy test case nào',
        'FRM102A_41': 'PASS/FAIL',
        'FRM102A_42': 'Kết quả',
        'FRM102A_43': 'Đang tải...',
        'FRM102A_44': 'Đã xảy ra lỗi',
        'FRM102A_45': 'Không có dữ liệu',
        'FRM102A_5': 'Sửa',
        'FRM102A_6': 'Thêm',
        'FRM102A_7': 'Xuất Excel',
        'FRM102A_8': 'Làm mới',
        'FRM102A_9': 'Tìm kiếm'
    },
    en: {
        'FRM102A_1': 'FRM-102 — Formula Test Environment',
        'FRM102A_10': 'Filter',
        'FRM102A_11': 'Confirm',
        'FRM102A_12': 'Formula Test Environment',
        'FRM102A_13': 'Success',
        'FRM102A_14': 'Required',
        'FRM102A_15': 'Invalid',
        'FRM102A_16': 'Actions',
        'FRM102A_17': 'Run',
        'FRM102A_18': 'Run all',
        'FRM102A_19': 'Running...',
        'FRM102A_2': 'Save',
        'FRM102A_20': 'Not run',
        'FRM102A_21': 'Pass',
        'FRM102A_22': 'Fail',
        'FRM102A_23': 'Formula',
        'FRM102A_24': 'Tolerance',
        'FRM102A_25': 'Input variables',
        'FRM102A_26': 'Total',
        'FRM102A_27': 'Passed',
        'FRM102A_28': 'Failed',
        'FRM102A_29': 'No formula selected.',
        'FRM102A_3': 'Cancel',
        'FRM102A_30': 'Formula run failed',
        'FRM102A_31': 'Back',
        'FRM102A_32': 'Add test case',
        'FRM102A_33': 'Formula code',
        'FRM102A_34': 'Expected',
        'FRM102A_35': 'Formula name',
        'FRM102A_36': 'Expected value',
        'FRM102A_37': 'Test case added',
        'FRM102A_38': 'Data source',
        'FRM102A_39': 'Manual',
        'FRM102A_4': 'Delete',
        'FRM102A_40': 'No test case has been run yet',
        'FRM102A_41': 'PASS/FAIL',
        'FRM102A_42': 'Result',
        'FRM102A_43': 'Loading...',
        'FRM102A_44': 'Error occurred',
        'FRM102A_45': 'No data',
        'FRM102A_5': 'Edit',
        'FRM102A_6': 'Add',
        'FRM102A_7': 'Export Excel',
        'FRM102A_8': 'Refresh',
        'FRM102A_9': 'Search'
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
