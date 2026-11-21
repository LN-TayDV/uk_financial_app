import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'
import {
    CalculationResult,
    CalculationSpec,
    FinancialModel,
    derived,
    evidence,
    evaluateCalculation,
    buildLineage,
    irrOf,
    npvOf,
    paybackOf
} from '@/services/cfnModel'

/**
 * CFN-003 — Thẩm định Dự án Đầu tư (NPV / IRR / Payback) — SoT per SPEC §1 + design.md.
 * Re-authored 2026-12-19 (M-13): was cash-flow analysis; SPEC identity is NPV/IRR.
 *
 * Evidence labels:
 *  IRR — EVIDENCE `BR-02-benninga5-IRR-001` (Benninga 5th p58, DIRECTLY_VERIFIED).
 *  NPV / Payback — DERIVED / FINANCIAL_REFERENCE (standard DCF, no dedicated book record).
 *  The screen builds & manages a structured investment model (assumptions → formula →
 *  validated result). No output is rendered until every required input + the formula
 *  are resolved (cfnModel.evaluateCalculation guardrail). No numbers are invented.
 */
export const i18n = {
    vi: {
        'CFN003A_1': 'Thêm năm',
        'CFN003A_10': 'Lãi suất chiết khấu (WACC)',
        'CFN003A_11': 'Đã xảy ra lỗi',
        'CFN003A_12': 'Giải thích',
        'CFN003A_13': 'Xuất PDF',
        'CFN003A_14': 'Chi phí đầu tư ban đầu',
        'CFN003A_15': 'Điền đủ đầu vào và công thức để xem kết quả',
        'CFN003A_16': 'Nên đầu tư',
        'CFN003A_17': 'IRR',
        'CFN003A_18': 'Không tính được IRR — kiểm tra dòng tiền.',
        'CFN003A_19': 'Đang tải...',
        'CFN003A_2': 'Không nên đầu tư',
        'CFN003A_20': 'Chưa có dữ liệu',
        'CFN003A_21': 'EVIDENCE (IRR · Benninga 5th p58 · BR-02-benninga5-IRR-001) · DERIVED (NPV/DCF, Payback) · WACC từ CFN-101 (FRM, D-04)',
        'CFN003A_22': 'NPV',
        'CFN003A_23': 'Thời gian hoàn vốn',
        'CFN003A_24': 'Tên dự án',
        'CFN003A_25': 'Đã lưu dự án',
        'CFN003A_26': 'Khuyến nghị',
        'CFN003A_27': 'Làm mới',
        'CFN003A_28': 'Xóa năm',
        'CFN003A_29': 'Lưu',
        'CFN003A_3': 'Tính toán',
        'CFN003A_30': 'Lưu dự án',
        'CFN003A_31': 'Đang lưu...',
        'CFN003A_32': 'WACC',
        'CFN003A_33': 'Chưa cấu hình WACC. [Tham số WACC]',
        'CFN003A_34': 'Năm',
        'CFN003A_35': 'năm',
        'CFN003A_4': 'Đang tính toán...',
        'CFN003A_5': 'Hủy',
        'CFN003A_6': 'Dòng tiền',
        'CFN003A_7': 'Dòng tiền từng năm',
        'CFN003A_8': 'So sánh dự án',
        'CFN003A_9': 'Cân nhắc'
    },
    en: {
        'CFN003A_1': 'Add year',
        'CFN003A_10': 'Discount rate (WACC)',
        'CFN003A_11': 'Error occurred',
        'CFN003A_12': 'Explain',
        'CFN003A_13': 'Export PDF',
        'CFN003A_14': 'Initial investment',
        'CFN003A_15': 'Fill in inputs and formula to see the result',
        'CFN003A_16': 'Invest',
        'CFN003A_17': 'IRR',
        'CFN003A_18': 'Cannot compute IRR — check cash flows.',
        'CFN003A_19': 'Loading...',
        'CFN003A_2': 'Do not invest',
        'CFN003A_20': 'No data',
        'CFN003A_21': 'EVIDENCE (IRR · Benninga 5th p58 · BR-02-benninga5-IRR-001) · DERIVED (NPV/DCF, Payback) · WACC from CFN-101 (FRM, D-04)',
        'CFN003A_22': 'NPV',
        'CFN003A_23': 'Payback period',
        'CFN003A_24': 'Project name',
        'CFN003A_25': 'Project saved',
        'CFN003A_26': 'Recommendation',
        'CFN003A_27': 'Refresh',
        'CFN003A_28': 'Remove year',
        'CFN003A_29': 'Save',
        'CFN003A_3': 'Calculate',
        'CFN003A_30': 'Save project',
        'CFN003A_31': 'Saving...',
        'CFN003A_32': 'WACC',
        'CFN003A_33': 'WACC not configured. [WACC Settings]',
        'CFN003A_34': 'Year',
        'CFN003A_35': 'years',
        'CFN003A_4': 'Calculating...',
        'CFN003A_5': 'Cancel',
        'CFN003A_6': 'Cash flow',
        'CFN003A_7': 'Cash flow by year',
        'CFN003A_8': 'Compare projects',
        'CFN003A_9': 'Consider'
    }
}

export type I18nKey = keyof typeof i18n.vi
export function t(key: I18nKey): string {
    return ((i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key]) || key
}

/* ------------------------------------------------------------------ *
 * Form state (the assumption inputs the user fills in)
 * ------------------------------------------------------------------ */

export interface CashFlowRow {
    year: number
    cashFlow: number | null
}

export const screenState = ref('INITIAL')
export const activeTab = ref('appraise')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')

// Project name + assumptions are user inputs; nothing is pre-filled with invented
// numbers. Empty values keep the model UNRESOLVED until the user fills them.
export const projectName = ref('')
export const initialInvestment = ref<number | null>(null)
export const discountRate = ref<number | null>(null) // from CFN/101 WACC or manual
export const cashFlowRows = ref<CashFlowRow[]>([{ year: 1, cashFlow: null }])

export function addYear() {
    cashFlowRows.value.push({year: cashFlowRows.value.length + 1, cashFlow: null})
}
export function removeYear(index: number) {
    cashFlowRows.value.splice(index, 1)
}

/* ------------------------------------------------------------------ *
 * The structured financial model (assumptions → formula → validated output)
 * ------------------------------------------------------------------ */

const NPV: CalculationSpec<number | null> = {
    id: 'CFN-003-NPV',
    label: 'NPV',
    screen: 'CFN-003',
    formula: 'NPV = −I₀ + Σₜ CFₜ/(1+r)ʸᵗ',
    formulaId: 'FM-capbudg-NPV-001', // FRM catalog reference (D-04: FRM owns formula-config)
    inputs: [
        {key: 'cf0', label: 'Chi phí đầu tư', unit: 'VND', source: 'user input', required: true, min: 1},
        {key: 'rate', label: 'Lãi suất chiết khấu', unit: '%', source: 'CFN/101 WACC (FRM)', required: true, min: 0.1, max: 50}
    ],
    dependencies: [],
    unit: 'VND',
    period: 'ANNUAL',
    output: 'Giá trị hiện tại ròng',
    validation: [],
    provenance: derived('Standard DCF — no dedicated book formula; do not trace'),
    compute: inp => {
        const flows = cashFlowRows.value.map(r => r.cashFlow ?? 0)
        return npvOf(inp.cf0, inp.rate / 100, flows)
    }
}

const IRR: CalculationSpec<number | null> = {
    id: 'CFN-003-IRR',
    label: 'IRR',
    screen: 'CFN-003',
    formula: 'IRR = r* s.t. NPV(r*) = 0',
    formulaId: 'FM-capbudg-IRR-001', // FRM catalog reference (D-04: FRM owns formula-config)
    inputs: [
        {key: 'cf0', label: 'Chi phí đầu tư', unit: 'VND', source: 'user input', required: true, min: 1}
    ],
    dependencies: [],
    unit: '%',
    period: 'ANNUAL',
    output: 'Tỷ suất hoàn vốn nội bộ',
    validation: [],
    provenance: evidence('BR-02-benninga5-IRR-001', 'IRR = r* where NPV(r*)=0 (Benninga 5th)', 'p58'),
    compute: inp => {
        const flows = cashFlowRows.value.map(r => r.cashFlow ?? 0)
        // Non-converged IRR is a legitimate null result, not a fabrication.
        return irrOf(inp.cf0, flows)
    }
}

const PAYBACK: CalculationSpec<number | null> = {
    id: 'CFN-003-PAYBACK',
    label: 'Thời gian hoàn vốn',
    screen: 'CFN-003',
    formula: 'Payback = t* s.t. Σ CFₜ ≥ I₀ (undiscounted)',
    inputs: [
        {key: 'cf0', label: 'Chi phí đầu tư', unit: 'VND', source: 'user input', required: true, min: 1}
    ],
    dependencies: [],
    unit: 'years',
    period: 'ANNUAL',
    output: 'Số năm hoàn vốn',
    validation: [],
    provenance: derived('Standard undiscounted payback — FINANCIAL_REFERENCE'),
    compute: inp => paybackOf(inp.cf0, cashFlowRows.value.map(r => r.cashFlow ?? 0))
}

const model = computed<FinancialModel>(() => ({
    id: 'CFN-003-MODEL',
    name: projectName.value || 'CFN-003',
    screen: 'CFN-003',
    assumptions: {
        id: 'draft',
        name: 'Draft assumptions',
        version: new Date().toISOString(),
        author: 'CFO',
        values: {cf0: initialInvestment.value ?? 0, rate: discountRate.value ?? 0}
    },
    versions: [],
    calculations: {'CFN-003-NPV': NPV, 'CFN-003-IRR': IRR, 'CFN-003-PAYBACK': PAYBACK},
    scenarios: []
}))

/** True only when the model has a fully-resolved assumption set. */
const inputsResolved = computed(
    () =>
        initialInvestment.value !== null &&
        initialInvestment.value > 0 &&
        discountRate.value !== null &&
        discountRate.value >= 0.1 &&
        discountRate.value <= 50 &&
        cashFlowRows.value.length >= 1 &&
        cashFlowRows.value.every(r => r.cashFlow !== null)
)

/** Run the model. Returns null when inputs are not yet defined → no output shown. */
const results = computed<Record<string, CalculationResult<number | null>> | null>(() => {
    if (!inputsResolved.value) return null
    const m = model.value
    const raw = {cf0: m.assumptions.values.cf0, rate: m.assumptions.values.rate}
    return {
        'CFN-003-NPV': evaluateCalculation(NPV, raw),
        'CFN-003-IRR': evaluateCalculation(IRR, raw),
        'CFN-003-PAYBACK': evaluateCalculation(PAYBACK, raw)
    }
})

export const npvResult = computed<CalculationResult<number | null> | null>(() => results.value?.['CFN-003-NPV'] ?? null)
export const irrResult = computed<CalculationResult<number | null> | null>(() => results.value?.['CFN-003-IRR'] ?? null)
export const paybackResult = computed<CalculationResult<number | null> | null>(() => results.value?.['CFN-003-PAYBACK'] ?? null)

export const hasResult = computed(() => results.value !== null)
export const npvOk = computed(() => npvResult.value?.status === 'OK')

/** Rule-bound verdict (design.md §Key Calculations). null until NPV resolves. */
export const recommendation = computed<'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN' | null>(() => {
    const npv = npvResult.value?.value
    if (npv === null || npv === undefined || npvResult.value?.status !== 'OK') return null
    const irr = irrResult.value?.value ?? null
    const r = discountRate.value
    const irrBetter = irr !== null && r !== null && irr > r / 100
    if (npv > 0 && irrBetter) return 'NEN_DAU_TU'
    if (npv > 0 || irrBetter) return 'CAN_NHAC'
    return 'KHONG_NEN'
})

/** Per-year schedule (present value / cumulative) for the results table. */
export const schedule = computed(() => {
    if (!inputsResolved.value) return []
    const r = (discountRate.value ?? 0) / 100
    let cumulative = 0
    return cashFlowRows.value.map(row => {
        const df = 1 / Math.pow(1 + r, row.year)
        const pv = (row.cashFlow ?? 0) * df
        cumulative += pv
        return {year: row.year, cashFlow: row.cashFlow ?? 0, discountFactor: df, presentValue: pv, cumulative}
    })
})

/** Lineage graph for the "? Explain" panel (formula + provenance per calc). */
export const lineage = computed(() => (results.value ? buildLineage(model.value, results.value) : []))

export function recommendationLabel(code: string | null): string {
    switch (code) {
        case 'NEN_DAU_TU':
            return t('invest')
        case 'CAN_NHAC':
            return t('consider')
        case 'KHONG_NEN':
            return t('avoid')
        default:
            return t('inputsRequired')
    }
}

/* ------------------------------------------------------------------ *
 * Money / percentage formatting (unit-aware)
 * ------------------------------------------------------------------ */
export function fmtMoney(n: number | null): string {
    if (n === null) return '—'
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
}
export function fmtPct(n: number | null): string {
    return n === null ? '—' : (n * 100).toFixed(1) + '%'
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {showToast.value = false}, 3000)
}
export function setActiveTab(tab: string) {
    activeTab.value = tab
}

export async function calculate() {
    if (!inputsResolved.value) {
        showToastMsg(t('inputsRequired'), 'error')
        return
    }
    screenState.value = 'CALCULATING'
    // Deterministic, synchronous model evaluation — no fake latency.
    results.value
    screenState.value = 'CALCULATED'
}

export async function saveProject() {
    if (!hasResult.value) {
        showToastMsg(t('inputsRequired'), 'error')
        return
    }
    screenState.value = 'SAVING'
    // Persist is a no-op in the prototype (no backend); mark state, not a fabricated value.
    screenState.value = 'SAVED'
    showToastMsg(t('projectSaved'), 'success')
}

export async function refresh() {
    screenState.value = 'LOADING'
    screenState.value = 'LOADED'
}
