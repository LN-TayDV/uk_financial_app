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
        'UID001A_1': 'Đường puits tính toán',
        'UID001A_10': 'Công thức',
        'UID001A_11': 'Phân tích đầu vào',
        'UID001A_12': 'Công thức',
        'UID001A_13': 'Kỳ',
        'UID001A_14': 'Nguồn',
        'UID001A_15': 'Giá trị',
        'UID001A_16': 'Mã KPI',
        'UID001A_17': 'Tên chỉ số',
        'UID001A_18': 'Không tìm thấy chỉ số KPI.',
        'UID001A_19': 'Đang tải giải thích...',
        'UID001A_2': 'Danh mục',
        'UID001A_20': 'Hash tham số',
        'UID001A_21': 'Kỳ',
        'UID001A_22': 'Thử lại',
        'UID001A_23': 'Thực tế',
        'UID001A_24': 'Ngân sách',
        'UID001A_25': 'Dự báo',
        'UID001A_26': 'Nguồn',
        'UID001A_27': 'Bước',
        'UID001A_28': 'Giải thích KPI',
        'UID001A_29': 'Chưa chứng thực',
        'UID001A_3': 'Chứng thực',
        'UID001A_30': 'Đơn vị',
        'UID001A_31': 'Cập nhật lúc',
        'UID001A_32': 'Giá trị',
        'UID001A_33': 'Xem chi tiết',
        'UID001A_4': 'Đã chứng thực',
        'UID001A_5': 'Đóng',
        'UID001A_6': 'Thành phần',
        'UID001A_7': 'Sao chép công thức',
        'UID001A_8': 'Xem chi tiết',
        'UID001A_9': 'Không thể tải giải thích KPI.'
    },
    en: {
        'UID001A_1': 'Calculation Lineage',
        'UID001A_10': 'Formula',
        'UID001A_11': 'Input Breakdown',
        'UID001A_12': 'Formula',
        'UID001A_13': 'Period',
        'UID001A_14': 'Source',
        'UID001A_15': 'Value',
        'UID001A_16': 'KPI Code',
        'UID001A_17': 'KPI Name',
        'UID001A_18': 'KPI not found.',
        'UID001A_19': 'Loading explanation...',
        'UID001A_2': 'Category',
        'UID001A_20': 'Param Hash',
        'UID001A_21': 'Period',
        'UID001A_22': 'Retry',
        'UID001A_23': 'Actual',
        'UID001A_24': 'Budget',
        'UID001A_25': 'Forecast',
        'UID001A_26': 'Source',
        'UID001A_27': 'Step',
        'UID001A_28': 'KPI Explanation',
        'UID001A_29': 'Uncertified',
        'UID001A_3': 'Certification',
        'UID001A_30': 'Unit',
        'UID001A_31': 'Updated at',
        'UID001A_32': 'Value',
        'UID001A_33': 'View Detail',
        'UID001A_4': 'Certified',
        'UID001A_5': 'Close',
        'UID001A_6': 'Component',
        'UID001A_7': 'Copy Formula',
        'UID001A_8': 'View Detail',
        'UID001A_9': 'Cannot load KPI explanation.'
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
    formula: 'DERIVED-roe-simple = NetIncome / ShareholdersEquity',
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
