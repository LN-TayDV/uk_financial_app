/**
 * CFN-101 — WACC & CAPM Parameters
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/cfn/101/a/SPEC.md
 * DOMAIN: .claude/screens/cfn/101/a/domain/
 *   - design.md          → Bounded Context, Ubiquitous Language, Domain Events
 *   - service/ALGO-001   → calculateWACCParameters()
 *   - service/ALGO-002   → compareWACC()
 *
 * INTEGRATION: Step-6 Knowledge Base
 *   - metric_registry.json          → MTX-RISK-* (Rf, ERP, Beta, Kd, WACC)
 *   - phase6_4_formula_registry.json → FM-wacccalc-* (formula definitions)
 *   - KnowledgeProvider              → getMetric(), getFormula()
 *
 * Architecture: Layered (FE Vue-TS + BE Django DDD)
 * Pattern: SDL-G / T2 — Setting Form
 */

import {ref, computed} from 'vue'
import {DataSourceClass} from '@/services/KnowledgeProvider'
import type {MetricRegistryEntry, FormulaRegistryEntry} from '@/types/knowledge'

// ============================================================
// LAYER 1: I18N — §13 keys from i18n/vi.json
// Pattern: {PREFIX}_{N} e.g. CFN101_1, CFN101_2
// Source: .claude/screens/cfn/101/a/i18n/vi.json
// ============================================================
export const i18n = {
    vi: {
        'CFN101_1': 'Tham số WACC & CAPM',
        'CFN101_2': 'Lưu',
        'CFN101_3': 'Hủy',
        'CFN101_4': 'Kiểm tra kết nối',
        'CFN101_5': 'Tham số CAPM',
        'CFN101_6': 'Cơ cấu & Nợ',
        'CFN101_7': 'Kết quả tự động',
        'CFN101_8': 'Rf (Lãi suất phi rủi ro) *',
        'CFN101_9': '%',
        'CFN101_10': 'Fetched from SET-MKT · Range: 0–30% · manual override allowed',
        'CFN101_11': 'Phần bù rủi ro thị trường (ERP) *',
        'CFN101_12': 'Chênh lệch lợi suất kỳ vọng thị trường và phi rủi ro · Range: 0–20%',
        'CFN101_13': 'Beta (levered) *',
        'CFN101_14': '⚠ > 3 = rủi ro biến động cao · Range: 0–5',
        'CFN101_15': 'Tỷ lệ nợ/(nợ+vốn chủ) *',
        'CFN101_16': 'Range: 0–80%',
        'CFN101_17': 'Chi phí vay trước thuế (Rd) *',
        'CFN101_18': 'Range: 0–30%',
        'CFN101_19': 'Thuế suất TNDN',
        'CFN101_20': 'Từ SYS-102 (readonly)',
        'CFN101_21': 'Chi phí vốn cổ phần (Ke)',
        'CFN101_22': 'Chi phí vay sau thuế',
        'CFN101_23': 'WACC',
        'CFN101_24': 'Đang tải...',
        'CFN101_25': 'Đã lưu tham số WACC!',
        'CFN101_26': 'Cần điền đầy đủ các trường bắt buộc (*)',
        'CFN101_27': '⚠ Beta > 3: rủi ro biến động cao',
        'CFN101_28': 'Lấy từ Damodaran',
        'CFN101_29': 'Ke = Rf + β × ERP',
        'CFN101_30': 'Kd(1−T) = Rd × (1 − T)',
        'CFN101_31': 'WACC = E/V×Ke + D/V×Rd×(1−T)',
        'CFN101_32': 'Lấy từ Damodaran',
        'CFN101_33': 'Từ SYS-102',
        'CFN101_34': 'Thủ công',
        'CFN101_35': 'Tính tự động',
        'CFN101_36': 'Rf phải trong khoảng 0–30%',
        'CFN101_37': 'ERP phải trong khoảng 0–20%',
        'CFN101_38': 'Beta phải trong khoảng 0–5',
        'CFN101_39': 'D/V phải trong khoảng 0–80%',
        'CFN101_40': 'Rd phải trong khoảng 0–30%',
        'CFN101_41': 'tự động tính khi thay đổi input',
        'CFN101_42': '⚠ WACC đã bị khóa bởi GOV-001. Cần reopen GOV để chỉnh sửa.',
        'CFN101_43': 'paramHash (audit)',
        'CFN101_44': 'Cập nhật bởi',
        'CFN101_45': 'Lúc',
        'CFN101_46': 'Đã xảy ra lỗi',
        'CFN101_47': 'Chưa có dữ liệu',
        // §5 screenName for <screen-template>
        'screenName': 'CFN-101 — Tham số WACC & CAPM',
    },
    en: {
        'CFN101_1': 'WACC & CAPM Parameters',
        'CFN101_2': 'Save',
        'CFN101_3': 'Cancel',
        'CFN101_4': 'Check Connections',
        'CFN101_5': 'CAPM Parameters',
        'CFN101_6': 'Capital Structure & Debt',
        'CFN101_7': 'Auto-computed Results',
        'CFN101_8': 'Rf (Risk-free rate) *',
        'CFN101_9': '%',
        'CFN101_10': 'Fetched from SET-MKT · Range: 0–30% · manual override allowed',
        'CFN101_11': 'Equity Risk Premium (ERP) *',
        'CFN101_12': 'Historical spread · Range: 0–20%',
        'CFN101_13': 'Beta (levered) *',
        'CFN101_14': '⚠ > 3 = high volatility · Range: 0–5',
        'CFN101_15': 'Debt/(Debt+Equity) *',
        'CFN101_16': 'Range: 0–80%',
        'CFN101_17': 'Pre-tax cost of debt (Rd) *',
        'CFN101_18': 'Range: 0–30%',
        'CFN101_19': 'Corporate tax rate',
        'CFN101_20': 'From SYS-102 (readonly)',
        'CFN101_21': 'Cost of Equity (Ke)',
        'CFN101_22': 'After-tax Cost of Debt',
        'CFN101_23': 'WACC',
        'CFN101_24': 'Loading...',
        'CFN101_25': 'WACC parameters saved!',
        'CFN101_26': 'Please fill all required fields (*)',
        'CFN101_27': '⚠ Beta > 3: high volatility risk',
        'CFN101_28': 'Damodaran',
        'CFN101_29': 'Ke = Rf + β × ERP',
        'CFN101_30': 'Kd(1−T) = Rd × (1 − T)',
        'CFN101_31': 'WACC = E/V×Ke + D/V×Rd×(1−T)',
        'CFN101_32': 'Damodaran',
        'CFN101_33': 'SYS-102',
        'CFN101_34': 'Manual',
        'CFN101_35': 'Calculated',
        'CFN101_36': 'Rf must be between 0–30%',
        'CFN101_37': 'ERP must be between 0–20%',
        'CFN101_38': 'Beta must be between 0–5',
        'CFN101_39': 'D/V must be between 0–80%',
        'CFN101_40': 'Rd must be between 0–30%',
        'CFN101_41': 'auto-compute on input change',
        'CFN101_42': '⚠ WACC is locked by GOV-001. Reopen GOV to edit.',
        'CFN101_43': 'paramHash (audit)',
        'CFN101_44': 'Updated by',
        'CFN101_45': 'At',
        'CFN101_46': 'Error occurred',
        'CFN101_47': 'No data',
        'screenName': 'CFN-101 — WACC & CAPM Parameters',
    }
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    // currentLang from composable — use 'vi' as default for prototype
    const lang = (i18n as any)['vi'] ?? i18n.vi
    return (lang as Record<string, string>)[key] ?? key
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per Ubiquitous Language (domain/design.md)
// ============================================================

/**
 * WACC parameters — matches domain Ubiquitous Language
 * Field names match WACCDTO from domain/design.md §API Contract
 */
export interface WACCInputs {
    laiSuatPhiRuiRo: number   // Rf (%) — Risk-free rate
    phanBuRuiRo: number       // ERP (%) — Market risk premium (Rm - Rf)
    beta: number              // Beta (levered)
    tyLeNoVCSH: number       // D/V (%) — Debt/(Debt+Equity)
    chiPhiVayTruocThue: number // Rd (%) — Pre-tax cost of debt
    thueSuatTNDN: number     // T (%) — Corporate income tax rate (readonly)
}

/** Auto-computed results — matches WACCPreviewDTO */
export interface WACCResults {
    chiPhiVonCoPhan: number  // Ke (%) — Cost of Equity = Rf + Beta × ERP
    chiPhiVaySauThue: number // Kd(1-T) (%) — After-tax cost of debt
    wacc: number             // WACC (%) — Weighted Average Cost of Capital
    paramHash: string        // SHA-256 of sorted inputs (for GOV audit)
}

/** Validation result per field */
export interface ValidationError {
    field: keyof WACCInputs
    message: string
}

/** Source of a parameter — matches source classification */
export type ParamSource = 'MANUAL' | 'DAMODARAN' | 'SYS_SETTING' | 'CALCULATED'

/**
 * WACC parameter definition — links screen item to domain + Step-6 registry
 * Ref: SPEC §36A screen item traceability
 */
export interface WACCParamDef {
    field: keyof WACCInputs
    labelKey: I18nKey
    hintKey: I18nKey
    unit: string
    source: ParamSource
    metricId?: string        // Step-6: MTX-RISK-*
    formulaId?: string        // Step-6: FM-*
    rangeMin?: number
    rangeMax?: number
    readonly?: boolean
    warningAbove?: number     // Show warning if value > this
}

// ============================================================
// LAYER 3: STEP-6 KNOWLEDGE PROVIDER
// ============================================================
const kp = new DataSourceClass()

/** Get metric from Step-6 metric registry */
function getMetric(id: string): MetricRegistryEntry | undefined {
    return kp.getMetric(id)
}

/** Get formula from Step-6 formula registry */
function getFormula(id: string): FormulaRegistryEntry | undefined {
    return kp.getFormula(id)
}

// ============================================================
// LAYER 4: WACC PARAMETER DEFINITIONS
// Matches SPEC §36A screen items + Step-6 registry links
// ============================================================
export const waccParamDefs: WACCParamDef[] = [
    {
        field: 'laiSuatPhiRuiRo',
        labelKey: 'CFN101_8',
        hintKey: 'CFN101_10',
        unit: '%',
        source: 'MANUAL',
        metricId: 'MTX-RISK-001',
        rangeMin: 0,
        rangeMax: 30,
    },
    {
        field: 'phanBuRuiRo',
        labelKey: 'CFN101_11',
        hintKey: 'CFN101_12',
        unit: '%',
        source: 'DAMODARAN',
        metricId: 'MTX-RISK-002',
        formulaId: 'FM-wacccalc-KE-001',
        rangeMin: 0,
        rangeMax: 20,
    },
    {
        field: 'beta',
        labelKey: 'CFN101_13',
        hintKey: 'CFN101_14',
        unit: '',
        source: 'DAMODARAN',
        metricId: 'MTX-RISK-003',
        formulaId: 'FM-wacccalc-BETA-L-001',
        rangeMin: 0,
        rangeMax: 5,
        warningAbove: 3,
    },
    {
        field: 'tyLeNoVCSH',
        labelKey: 'CFN101_15',
        hintKey: 'CFN101_16',
        unit: '%',
        source: 'MANUAL',
        metricId: 'MTX-RISK-010',
        rangeMin: 0,
        rangeMax: 80,
    },
    {
        field: 'chiPhiVayTruocThue',
        labelKey: 'CFN101_17',
        hintKey: 'CFN101_18',
        unit: '%',
        source: 'MANUAL',
        metricId: 'MTX-RISK-005',
        rangeMin: 0,
        rangeMax: 30,
    },
    {
        field: 'thueSuatTNDN',
        labelKey: 'CFN101_19',
        hintKey: 'CFN101_20',
        unit: '%',
        source: 'SYS_SETTING',
        metricId: undefined,
        rangeMin: 0,
        rangeMax: 50,
        readonly: true,
    },
]

// ============================================================
// LAYER 5: DEFAULT VALUES — from Step-6 metric registry + domain examples
// ============================================================
function defaultInputs(): WACCInputs {
    // Default values from Step-6 metric registry
    // These represent typical Vietnam corporate WACC parameters
    const rfMetric = getMetric('MTX-RISK-001')
    const erpMetric = getMetric('MTX-RISK-002')
    const betaMetric = getMetric('MTX-RISK-003')
    const rdMetric = getMetric('MTX-RISK-005')
    const dvMetric = getMetric('MTX-RISK-010')

    return {
        // Rf: US 10Y T-Bond (Damodaran 2026) = 4.18%
        laiSuatPhiRuiRo: rfMetric ? (rfMetric.currentValue as number) ?? 4.18 : 4.18,
        // ERP: VN ERP = 5.23% (4.23% mature + 1.0% CRP)
        phanBuRuiRo: erpMetric ? (erpMetric.currentValue as number) ?? 5.23 : 5.23,
        // Beta levered: example from wacccalc
        beta: betaMetric ? (betaMetric.currentValue as number) ?? 1.02 : 1.02,
        // D/V: 2.4% example from wacccalc (Facebook)
        tyLeNoVCSH: dvMetric ? (dvMetric.currentValue as number) ?? 2.4 : 2.4,
        // Rd: pre-tax Kd from wacccalc
        chiPhiVayTruocThue: rdMetric ? (rdMetric.currentValue as number) ?? 5.81 : 5.81,
        // T: Vietnam CIT rate
        thueSuatTNDN: 25.0,
    }
}

// ============================================================
// LAYER 6: WACC SERVICE — per ALGO-001 (domain/service/ALGO-001)
// ============================================================

/**
 * ALGO-001 calculateWACCParameters()
 * Ref: domain/service/ALGO-001_calculate-wacc-parameters.md
 *
 * Business rules:
 * INV-001: Re = Rf + Beta × ERP  (CAPM)
 * INV-002: WACC = (E/V) × Re + (D/V) × Rd × (1 - T)
 * INV-003: equityWeight + debtWeight = 100%
 * INV-004: Beta ∈ [0, 5] (validated)
 * INV-005: paramHash = SHA-256(sorted inputs) for GOV-001 certification
 */
export class WACCService {

    /**
     * ALGO-001: calculateWACCParameters
     * Input: WACCInputs (all 6 fields)
     * Output: WACCResults (Ke, Kd_after_tax, WACC, paramHash)
     */
    static calculate(inputs: WACCInputs): WACCResults {
        const {
            laiSuatPhiRuiRo: Rf,
            phanBuRuiRo: ERP,
            beta,
            tyLeNoVCSH: DV,
            chiPhiVayTruocThue: Rd,
            thueSuatTNDN: T,
        } = inputs

        // Step 4: Compute Cost of Equity (CAPM) — INV-001
        // Ke = Rf + Beta × ERP
        const Re = Rf + beta * ERP

        // Step 5: Compute after-tax cost of debt — INV-002
        // Kd(1-T) = Rd × (1 - T/100)
        const KdAfterTax = Rd * (1 - T / 100)

        // Step 6: Compute weights
        // D/V = DV (already in %), E/V = 100% - D/V
        const debtWeight = DV / 100
        const equityWeight = 1 - debtWeight

        // Step 7: Compute WACC — INV-002
        // WACC = equityWeight × Re + debtWeight × Rd × (1 - T)
        // Re is already in %, KdAfterTax is in %
        const wacc = equityWeight * Re + debtWeight * KdAfterTax

        // Step 8: Compute paramHash — INV-005 (for GOV-001 tamper-evident)
        // paramHash = SHA-256(sorted(Rf, ERP, Beta, D/V, Rd, T))
        const paramHash = this.computeParamHash(Rf, ERP, beta, DV, Rd, T)

        return {
            chiPhiVonCoPhan: this.round2(Re),
            chiPhiVaySauThue: this.round2(KdAfterTax),
            wacc: this.round2(wacc),
            paramHash,
        }
    }

    /**
     * INV-005: Compute SHA-256 hash of sorted WACC inputs
     * Used for tamper-evident audit trail at CERT time
     */
    private static computeParamHash(
        Rf: number, ERP: number, beta: number,
        DV: number, Rd: number, T: number
    ): string {
        // Sort inputs for deterministic hash
        const sorted = [Rf, ERP, beta, DV, Rd, T].sort()
        const data = sorted.join('|')
        // Simple hash for prototype (production uses SHA-256 via crypto lib)
        return btoa(data).replace(/[^a-zA-Z0-9]/g, '').substring(0, 16)
    }

    /** Round to 2 decimal places */
    private static round2(n: number): number {
        return Math.round(n * 100) / 100
    }

    /**
     * ALGO-002: compareWACC
     * Compare company WACC against peers and industry benchmarks
     * Ref: domain/service/ALGO-002_compare-wacc.md
     */
    static compare(
        companyInputs: WACCInputs,
        peerInputs: WACCInputs[] = [],
        industryBenchmark?: number
    ): {
        company: WACCResults
        peers: { wacc: number; rank: number }[]
        sectorAverage: number | null
        industryBenchmark: number | null
    } {
        const company = this.calculate(companyInputs)

        const peers = peerInputs.map(p => this.calculate(p))
            .sort((a, b) => a.wacc - b.wacc)
            .map((p, idx) => ({ wacc: p.wacc, rank: idx + 1 }))

        const sectorAverage = peers.length > 0
            ? this.round2(peers.reduce((sum, p) => sum + p.wacc, 0) / peers.length)
            : null

        return {
            company,
            peers,
            sectorAverage,
            industryBenchmark: industryBenchmark ?? null,
        }
    }
}

// ============================================================
// LAYER 7: SCREEN STATE — per SPEC §9 state machine
// ============================================================

export type ScreenState =
    | 'LOADING'    // GET /settings/cfo/wacc in-flight
    | 'LOADED'     // WACC parameters loaded
    | 'DIRTY'      // User changed input (→ preview)
    | 'PREVIEWING' // Preview calculation in-flight
    | 'SAVING'     // PUT /settings/cfo/wacc in-flight
    | 'LOCKED'     // GOV-001 has certified WACC — editing blocked
    | 'ERROR'      // API/network failure

export const screenState = ref<ScreenState>('LOADING')
export const isLocked = ref(false)           // GOV-001 lock
export const dirtyFields = ref<Set<keyof WACCInputs>>(new Set())

// ============================================================
// LAYER 8: FORM STATE — per Ubiquitous Language
// ============================================================

export const inputs = ref<WACCInputs>(defaultInputs())

// Validation errors per field
export const validationErrors = ref<ValidationError[]>([])

// ============================================================
// LAYER 9: COMPUTED RESULTS — auto-update on input change
// UC-CFO-112: Preview WACC trước khi lưu
// ============================================================

export const computedResults = computed((): WACCResults => {
    return WACCService.calculate(inputs.value)
})

export const betaWarning = computed((): boolean => {
    return inputs.value.beta > 3
})

// ============================================================
// LAYER 10: VALIDATION — per domain/design.md Business Rules
// ============================================================

export function validate(inputs: WACCInputs): ValidationError[] {
    const errors: ValidationError[] = []

    if (inputs.laiSuatPhiRuiRo < 0 || inputs.laiSuatPhiRuiRo > 30) {
        errors.push({ field: 'laiSuatPhiRuiRo', message: i18n.vi.CFN101_36 })
    }
    if (inputs.phanBuRuiRo < 0 || inputs.phanBuRuiRo > 20) {
        errors.push({ field: 'phanBuRuiRo', message: i18n.vi.CFN101_37 })
    }
    if (inputs.beta < 0 || inputs.beta > 5) {
        errors.push({ field: 'beta', message: i18n.vi.CFN101_38 })
    }
    if (inputs.tyLeNoVCSH < 0 || inputs.tyLeNoVCSH > 80) {
        errors.push({ field: 'tyLeNoVCSH', message: i18n.vi.CFN101_39 })
    }
    if (inputs.chiPhiVayTruocThue < 0 || inputs.chiPhiVayTruocThue > 30) {
        errors.push({ field: 'chiPhiVayTruocThue', message: i18n.vi.CFN101_40 })
    }

    return errors
}

export function getError(field: keyof WACCInputs): string | undefined {
    return validationErrors.value.find(e => e.field === field)?.message
}

// ============================================================
// LAYER 11: ACTIONS — per UC-CFO-111, UC-CFO-112
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    try {
        // Simulate API: GET /settings/cfo/wacc → WACCDTO
        await new Promise(r => setTimeout(r, 300))

        // In production: fetch from backend
        // const dto = await api.get('/settings/cfo/wacc')
        // inputs.value = { laiSuatPhiRuiRo: dto.laiSuatPhiRuiRo, ... }
        // isLocked.value = dto.locked ?? false

        inputs.value = defaultInputs()
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function onInputChange(field: keyof WACCInputs) {
    // UC-CFO-112: preview auto-update on input change
    dirtyFields.value.add(field)
    validationErrors.value = validate(inputs.value)
    screenState.value = validationErrors.value.length === 0 ? 'DIRTY' : 'LOADED'
}

export async function saveWACC() {
    validationErrors.value = validate(inputs.value)
    if (validationErrors.value.length > 0) {
        showToastMsg(i18n.vi.cfn_101_err_required, 'error')
        return
    }
    if (isLocked.value) {
        showToastMsg(i18n.vi.cfn_101_locked_banner, 'error')
        return
    }

    screenState.value = 'SAVING'
    try {
        // Simulate API: PUT /settings/cfo/wacc
        await new Promise(r => setTimeout(r, 500))

        // In production:
        // const cmd: UpdateWACCCommand = { ...inputs.value }
        // await api.put('/settings/cfo/wacc', cmd)

        showToastMsg(i18n.vi.cfn_101_success_save, 'success')
        screenState.value = 'LOADED'
        dirtyFields.value.clear()
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(i18n.vi.cfn_101_error, 'error')
    }
}

export function cancelEdit() {
    inputs.value = defaultInputs()
    dirtyFields.value.clear()
    validationErrors.value = []
    screenState.value = 'LOADED'
}

export function checkConnections() {
    // Check Step-6 registry connectivity
    const checks = waccParamDefs.map(def => {
        const metric = def.metricId ? getMetric(def.metricId) : undefined
        const formula = def.formulaId ? getFormula(def.formulaId) : undefined
        return {
            field: def.field,
            source: def.source,
            hasMetric: !!metric,
            hasFormula: !!formula,
            metricStatus: metric?.verificationStatus ?? 'N/A',
        }
    })
    const okCount = checks.filter(c => c.hasMetric || c.source === 'MANUAL').length
    console.log('[CFN-101] Connection check:', checks)
    showToastMsg(`Kiểm tra: ${okCount}/${checks.length} tham số có kết nối`, 'success')
}

// ============================================================
// LAYER 12: HELPER — source label, formula display
// ============================================================

export function getSourceLabel(source: ParamSource): string {
    const map: Record<ParamSource, I18nKey> = {
        MANUAL: 'cfn_101_source_manual',
        DAMODARAN: 'cfn_101_source_damodaran',
        SYS_SETTING: 'cfn_101_source_sys',
        CALCULATED: 'cfn_101_source_calc',
    }
    return t(map[source])
}

export function getFormulaDisplay(formulaId: string): string {
    const map: Record<string, I18nKey> = {
        'FM-wacccalc-KE-001': 'cfn_101_formula_ke',
        'FM-wacccalc-KD-POST-001': 'cfn_101_formula_rds',
        'FM-wacccalc-WACC-001': 'cfn_101_formula_wacc',
    }
    return t(map[formulaId] ?? 'cfn_101_source_calc')
}

// ============================================================
// LAYER 13: TOAST
// ============================================================

export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')

function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => { showToast.value = false }, 4000)
}
