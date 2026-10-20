import {currentLang} from '@/composables/useLanguage'

import {computed, ref} from 'vue'

// ============================================================
// UID001 — KPI Explain Panel
// ViewModel — Logic & State
// Data Source: .claude/screens/UID/001/a/SPEC.md
// Pattern: PATTERN-004 Detail + Tabs (S2 Detail Panel)
// ============================================================

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        // Panel
        UID001_TITLE: 'Giải thích KPI',
        UID001_CLOSE: 'Đóng',
        UID001_KPI_NAME: 'Tên chỉ số',
        UID001_KPI_CODE: 'Mã KPI',
        UID001_FORMULA: 'Công thức',
        UID001_VALUE: 'Giá trị',
        UID001_UNIT: 'Đơn vị',
        UID001_CATEGORY: 'Danh mục',
        UID001_SOURCE: 'Nguồn',
        UID001_PERIOD: 'Kỳ',
        UID001_CERTIFICATION: 'Chứng thực',
        UID001_CERTIFIED: 'Đã chứng thực',
        UID001_UNCERTIFIED: 'Chưa chứng thực',
        UID001_UPDATED_AT: 'Cập nhật lúc',
        UID001_PARAM_HASH: 'Hash tham số',

        // Input Breakdown
        UID001_INPUT_BREAKDOWN: 'Phân tích đầu vào',
        UID001_COMPONENT: 'Thành phần',
        UID001_INPUT_VALUE: 'Giá trị',
        UID001_INPUT_SOURCE: 'Nguồn',
        UID001_INPUT_PERIOD: 'Kỳ',
        UID001_INPUT_FORMULA: 'Công thức',
        UID001_DRILL_DETAIL: 'Xem chi tiết',

        // Calculation Lineage
        UID001_CALCULATION_LINEAGE: 'Đường puits tính toán',
        UID001_STEP: 'Bước',
        UID001_COPY_FORMULA: 'Sao chép công thức',
        UID001_VIEW_DETAIL: 'Xem chi tiết',

        // States
        UID001_LOADING: 'Đang tải giải thích...',
        UID001_ERROR: 'Không thể tải giải thích KPI.',
        UID001_KPI_NOT_FOUND: 'Không tìm thấy chỉ số KPI.',
        UID001_RETRY: 'Thử lại',

        // Scenarios
        UID001_SCENARIO_ACTUAL: 'Thực tế',
        UID001_SCENARIO_BUDGET: 'Ngân sách',
        UID001_SCENARIO_FORECAST: 'Dự báo',
    },
    en: {
        UID001_TITLE: 'KPI Explanation',
        UID001_CLOSE: 'Close',
        UID001_KPI_NAME: 'KPI Name',
        UID001_KPI_CODE: 'KPI Code',
        UID001_FORMULA: 'Formula',
        UID001_VALUE: 'Value',
        UID001_UNIT: 'Unit',
        UID001_CATEGORY: 'Category',
        UID001_SOURCE: 'Source',
        UID001_PERIOD: 'Period',
        UID001_CERTIFICATION: 'Certification',
        UID001_CERTIFIED: 'Certified',
        UID001_UNCERTIFIED: 'Uncertified',
        UID001_UPDATED_AT: 'Updated at',
        UID001_PARAM_HASH: 'Param Hash',

        UID001_INPUT_BREAKDOWN: 'Input Breakdown',
        UID001_COMPONENT: 'Component',
        UID001_INPUT_VALUE: 'Value',
        UID001_INPUT_SOURCE: 'Source',
        UID001_INPUT_PERIOD: 'Period',
        UID001_INPUT_FORMULA: 'Formula',
        UID001_DRILL_DETAIL: 'View Detail',

        UID001_CALCULATION_LINEAGE: 'Calculation Lineage',
        UID001_STEP: 'Step',
        UID001_COPY_FORMULA: 'Copy Formula',
        UID001_VIEW_DETAIL: 'View Detail',

        UID001_LOADING: 'Loading explanation...',
        UID001_ERROR: 'Cannot load KPI explanation.',
        UID001_KPI_NOT_FOUND: 'KPI not found.',
        UID001_RETRY: 'Retry',

        UID001_SCENARIO_ACTUAL: 'Actual',
        UID001_SCENARIO_BUDGET: 'Budget',
        UID001_SCENARIO_FORECAST: 'Forecast',
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR' | 'NOT_FOUND'
export type Scenario = 'Actual' | 'Budget' | 'Forecast'
export type CertStatus = 'CERTIFIED' | 'UNCERTIFIED'
export type PanelSize = 'desktop' | 'mobile'

export interface InputComponent {
    id: string
    name: string
    value: string
    source: string
    period: string
    formulaRef: string
    deepLink?: string
}

export interface LineageStep {
    id: string
    step: number
    description: string
    formula: string
    result: string
}

export interface KPIIdentity {
    kpiCode: string
    kpiName: string
    category: string
    formula: string
    value: string
    unit: string
    source: string
    period: string
    scenario: Scenario
    certificationId: string | null
    certStatus: CertStatus
    certifiedAt: string | null
    certifiedBy: string | null
    paramHash: string | null
    updatedAt: string
}

export interface ExplainDTO {
    kpiCode: string
    identity: KPIIdentity
    inputs: InputComponent[]
    lineage: LineageStep[]
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
export const isOpen = ref(false)
export const screenState = ref<ScreenState>('INITIAL')
export const errorMessage = ref('')
export const kpiCode = ref<string | null>(null)
export const periodId = ref<string | null>(null)
export const scenario = ref<Scenario>('Actual')

export const identity = ref<KPIIdentity>({
    kpiCode: 'ROE',
    kpiName: 'Return on Equity',
    category: 'Profitability',
    formula: '#30 = NetIncome / ShareholdersEquity',
    value: '18.5%',
    unit: '%',
    source: 'CFN-001 Dupont analysis',
    period: 'Q2-2026',
    scenario: 'Actual',
    certificationId: 'CERT-2025-Q2-001',
    certStatus: 'CERTIFIED',
    certifiedAt: '30/06/2026 14:23:00',
    certifiedBy: 'Nguyễn Văn A (KTT)',
    paramHash: 'sha256(a1b2c3d4e5f6...)',
    updatedAt: 'Q2-2026',
})

export const inputs = ref<InputComponent[]>([
    {
        id: 'IC-01',
        name: 'NetIncome',
        value: '1.234 Tỷ',
        source: 'B02 KQHDKD',
        period: 'Q2-2026',
        formulaRef: '#31',
        deepLink: '/view/dat/002/a',
    },
    {
        id: 'IC-02',
        name: 'ShareholdersEquity',
        value: '6.678 Tỷ',
        source: 'B01 CDKT',
        period: 'Q2-2026',
        formulaRef: '#50',
        deepLink: '/view/dat/002/a',
    },
])

export const lineage = ref<LineageStep[]>([
    {
        id: 'LS-01',
        step: 1,
        description: 'Lấy NetIncome',
        formula: '#31 (B02 KQHDKD row)',
        result: '1,234,000,000',
    },
    {
        id: 'LS-02',
        step: 2,
        description: 'Lấy ShareholdersEquity',
        formula: '#50 (B01 CDKT row)',
        result: '6,678,000,000',
    },
    {
        id: 'LS-03',
        step: 3,
        description: 'Tính ROE = NetIncome / ShareholdersEquity',
        formula: '1,234,000,000 / 6,678,000,000',
        result: '18.48%',
    },
    {
        id: 'LS-04',
        step: 4,
        description: 'Làm tròn',
        formula: '',
        result: '18.5%',
    },
])

export const allLineageSteps = computed(() => lineage.value)
export const certifiedCount = computed(() => (identity.value.certStatus === 'CERTIFIED' ? 1 : 0))

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const loading = ref(false)

/**
 * Registry of KPI codes the explain panel can resolve.
 * Deterministic on purpose: a code outside this set resolves to NOT_FOUND.
 * (The previous implementation used Math.random() < 0.1, which made the
 * screen state non-deterministic and the unit test flaky.)
 */
export const knownKpiCodes = ['ROE', 'ROA', 'EPS', 'NPM', 'EBITDA_MARGIN', 'DE', 'WACC'] as const

/** Last request issued by openPanel() — kept across closePanel() so retry() re-resolves the same KPI. */
export const lastRequest = ref<{kpi: string; period: string; scen: Scenario} | null>(null)

export function openPanel(kpi: string, period: string, scen: Scenario) {
    kpiCode.value = kpi
    periodId.value = period
    scenario.value = scen
    lastRequest.value = {kpi, period, scen}
    screenState.value = 'LOADING'
    loading.value = true
    isOpen.value = true
}

export async function loadExplain() {
    screenState.value = 'LOADING'
    loading.value = true
    await new Promise(r => setTimeout(r, 600))
    const code = lastRequest.value?.kpi ?? kpiCode.value
    if (!code || !(knownKpiCodes as readonly string[]).includes(code)) {
        screenState.value = 'NOT_FOUND'
        errorMessage.value = t('UID001_KPI_NOT_FOUND')
        loading.value = false
        return
    }
    screenState.value = 'LOADED'
    loading.value = false
}

export function closePanel() {
    isOpen.value = false
    screenState.value = 'INITIAL'
    kpiCode.value = null
    periodId.value = null
    errorMessage.value = ''
}

export function setError(msg: string) {
    screenState.value = 'ERROR'
    errorMessage.value = msg
    loading.value = false
}

export function retry() {
    loadExplain()
}

export async function copyFormula() {
    const formula = identity.value.formula
    try {
        await navigator.clipboard.writeText(formula)
    } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea')
        textarea.value = formula
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
    }
}

export function drillToDetail(deepLink: string) {
    // Navigate to source screen (DAT-002 etc.)
    console.log('Drill to:', deepLink)
}

export function getCertBadgeClass(status: CertStatus): string {
    return `cert-badge--${status.toLowerCase()}`
}

export function getScenarioLabel(s: Scenario): string {
    const labels: Record<Scenario, string> = {
        Actual: t('UID001_SCENARIO_ACTUAL'),
        Budget: t('UID001_SCENARIO_BUDGET'),
        Forecast: t('UID001_SCENARIO_FORECAST'),
    }
    return labels[s]
}

// Expose typed helpers
export function tCert(status: CertStatus): string {
    return status === 'CERTIFIED' ? t('UID001_CERTIFIED') : t('UID001_UNCERTIFIED')
}
