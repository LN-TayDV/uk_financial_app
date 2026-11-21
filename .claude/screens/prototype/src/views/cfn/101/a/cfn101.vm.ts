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

import {computed, ref} from 'vue'
import {DataSourceClass} from '@/services/KnowledgeProvider'
import type {FormulaRegistryEntry, MetricRegistryEntry} from '@/types/knowledge'

// ============================================================
// LAYER 1: I18N — §13 keys from i18n/vi.json
// Pattern: {PREFIX}_{N} e.g. CFN101_1, CFN101_2
// Source: .claude/screens/cfn/101/a/i18n/vi.json
// ============================================================
export const i18n = {
    vi: {
        'CFN101A_1': 'Tham số WACC & CAPM',
        'CFN101A_10': 'Range: 0–30%',
        'CFN101A_11': 'Thuế suất TNDN',
        'CFN101A_12': 'Lưu',
        'CFN101A_13': 'Từ SYS-102 (readonly)',
        'CFN101A_14': 'Chi phí vốn cổ phần (Ke)',
        'CFN101A_15': 'Chi phí vay sau thuế',
        'CFN101A_16': 'WACC',
        'CFN101A_17': 'Đang tải...',
        'CFN101A_18': 'Đã lưu tham số WACC!',
        'CFN101A_19': 'Cần điền đầy đủ các trường bắt buộc (*)',
        'CFN101A_2': 'Fetched from SET-MKT · Range: 0–30% · manual override allowed',
        'CFN101A_20': '⚠ Beta > 3: rủi ro biến động cao',
        'CFN101A_21': 'Lấy từ Damodaran',
        'CFN101A_22': 'Ke = Rf + β × ERP',
        'CFN101A_23': 'Hủy',
        'CFN101A_24': 'Kd(1−T) = Rd × (1 − T)',
        'CFN101A_25': 'WACC = E/V×Ke + D/V×Rd×(1−T)',
        'CFN101A_26': 'Lấy từ Damodaran',
        'CFN101A_27': 'Từ SYS-102',
        'CFN101A_28': 'Thủ công',
        'CFN101A_29': 'Tính tự động',
        'CFN101A_3': 'Phần bù rủi ro thị trường (ERP) *',
        'CFN101A_30': 'Rf phải trong khoảng 0–30%',
        'CFN101A_31': 'ERP phải trong khoảng 0–20%',
        'CFN101A_32': 'Beta phải trong khoảng 0–5',
        'CFN101A_33': 'D/V phải trong khoảng 0–80%',
        'CFN101A_34': 'Kiểm tra kết nối',
        'CFN101A_35': 'Rd phải trong khoảng 0–30%',
        'CFN101A_36': 'tự động tính khi thay đổi input',
        'CFN101A_37': '⚠ WACC đã bị khóa bởi GOV-001. Cần reopen GOV để chỉnh sửa.',
        'CFN101A_38': 'paramHash (audit)',
        'CFN101A_39': 'Cập nhật bởi',
        'CFN101A_4': 'Chênh lệch lợi suất kỳ vọng thị trường và phi rủi ro · Range: 0–20%',
        'CFN101A_40': 'Lúc',
        'CFN101A_41': 'Đã xảy ra lỗi',
        'CFN101A_42': 'Chưa có dữ liệu',
        'CFN101A_43': 'Kiểm tra: {n}/{total} tham số đã kết nối',
        'CFN101A_44': 'Tham số CAPM',
        'CFN101A_45': 'Cơ cấu & Nợ',
        'CFN101A_46': 'Kết quả tự động',
        'CFN101A_47': 'Rf (Lãi suất phi rủi ro) *',
        'CFN101A_48': '%',
        'CFN101A_5': 'Beta (levered) *',
        'CFN101A_6': '⚠ > 3 = rủi ro biến động cao · Range: 0–5',
        'CFN101A_7': 'Tỷ lệ nợ/(nợ+vốn chủ) *',
        'CFN101A_8': 'Range: 0–80%',
        'CFN101A_9': 'Chi phí vay trước thuế (Rd) *'
    },
    en: {
        'CFN101A_1': 'WACC & CAPM Parameters',
        'CFN101A_10': 'Range: 0–30%',
        'CFN101A_11': 'Corporate tax rate',
        'CFN101A_12': 'Save',
        'CFN101A_13': 'From SYS-102 (readonly)',
        'CFN101A_14': 'Cost of Equity (Ke)',
        'CFN101A_15': 'After-tax Cost of Debt',
        'CFN101A_16': 'WACC',
        'CFN101A_17': 'Loading...',
        'CFN101A_18': 'WACC parameters saved!',
        'CFN101A_19': 'Please fill all required fields (*)',
        'CFN101A_2': 'Fetched from SET-MKT · Range: 0–30% · manual override allowed',
        'CFN101A_20': '⚠ Beta > 3: high volatility risk',
        'CFN101A_21': 'Damodaran',
        'CFN101A_22': 'Ke = Rf + β × ERP',
        'CFN101A_23': 'Cancel',
        'CFN101A_24': 'Kd(1−T) = Rd × (1 − T)',
        'CFN101A_25': 'WACC = E/V×Ke + D/V×Rd×(1−T)',
        'CFN101A_26': 'Damodaran',
        'CFN101A_27': 'SYS-102',
        'CFN101A_28': 'Manual',
        'CFN101A_29': 'Calculated',
        'CFN101A_3': 'Equity Risk Premium (ERP) *',
        'CFN101A_30': 'Rf must be between 0–30%',
        'CFN101A_31': 'ERP must be between 0–20%',
        'CFN101A_32': 'Beta must be between 0–5',
        'CFN101A_33': 'D/V must be between 0–80%',
        'CFN101A_34': 'Check Connections',
        'CFN101A_35': 'Rd must be between 0–30%',
        'CFN101A_36': 'auto-compute on input change',
        'CFN101A_37': '⚠ WACC is locked by GOV-001. Reopen GOV to edit.',
        'CFN101A_38': 'paramHash (audit)',
        'CFN101A_39': 'Updated by',
        'CFN101A_4': 'Historical spread · Range: 0–20%',
        'CFN101A_40': 'At',
        'CFN101A_41': 'Error occurred',
        'CFN101A_42': 'No data',
        'CFN101A_43': 'Check: {n}/{total} parameters connected',
        'CFN101A_44': 'CAPM Parameters',
        'CFN101A_45': 'Capital Structure & Debt',
        'CFN101A_46': 'Auto-computed Results',
        'CFN101A_47': 'Rf (Risk-free rate) *',
        'CFN101A_48': '%',
        'CFN101A_5': 'Beta (levered) *',
        'CFN101A_6': '⚠ > 3 = high volatility · Range: 0–5',
        'CFN101A_7': 'Debt/(Debt+Equity) *',
        'CFN101A_8': 'Range: 0–80%',
        'CFN101A_9': 'Pre-tax cost of debt (Rd) *'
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

/** Coerce a registry `currentValue` (number | string) to a finite number, else undefined. */
function toNumber(value: number | string | undefined): number | undefined {
    if (typeof value === 'number') return Number.isFinite(value) ? value : undefined
    if (typeof value === 'string' && value.trim() !== '') {
        const n = Number(value)
        return Number.isFinite(n) ? n : undefined
    }
    return undefined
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
    // Mỗi tham số lấy giá trị hiện hành từ Step-6 metric registry khi có;
    // nếu registry chưa ghi `currentValue` thì dùng giá trị mặc định đã ghi
    // trong SPEC §36A (Damodaran 2026 cho Rf/ERP, wacccalc cho Beta/D-V/Rd).
    // KHÔNG dùng `exampleValue` của formula registry ở đây: registry không có
    // trường đó, và mỗi formula chỉ mô tả MỘT biểu thức — dùng chung cho
    // 5 tham số không liên quan sẽ ra giá trị sai.
    const rfMetric = getMetric('MTX-RISK-001')
    const erpMetric = getMetric('MTX-RISK-002')
    const betaMetric = getMetric('MTX-RISK-003')
    const rdMetric = getMetric('MTX-RISK-005')
    const dvMetric = getMetric('MTX-RISK-010')

    return {
        // Rf: US 10Y T-Bond (Damodaran 2026) = 4.18%
        laiSuatPhiRuiRo: toNumber(rfMetric?.currentValue) ?? 4.18,
        // ERP: VN ERP = 5.23% (4.23% mature + 1.0% CRP)
        phanBuRuiRo: toNumber(erpMetric?.currentValue) ?? 5.23,
        // Beta levered: example from wacccalc
        beta: toNumber(betaMetric?.currentValue) ?? 1.02,
        // D/V: 2.4% example from wacccalc (Facebook)
        tyLeNoVCSH: toNumber(dvMetric?.currentValue) ?? 2.4,
        // Rd: pre-tax Kd from wacccalc
        chiPhiVayTruocThue: toNumber(rdMetric?.currentValue) ?? 5.81,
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
     * Uses FM-wacccalc-WACC-001 from FKB registry for provenance.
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

        // Step 7: Compute WACC using FKB formula FM-wacccalc-WACC-001
        // Formula: We × Ke + Wd × Kd_AT
        // Formula text: "=B63*B64+C63*C64+D63*D64" (Excel)
        // Source: wacccalc.xlsx!Cost of Capital worksheet!E64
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
            .map((p, idx) => ({wacc: p.wacc, rank: idx + 1}))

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
        errors.push({field: 'laiSuatPhiRuiRo', message: i18n.vi.CFN101_36})
    }
    if (inputs.phanBuRuiRo < 0 || inputs.phanBuRuiRo > 20) {
        errors.push({field: 'phanBuRuiRo', message: i18n.vi.CFN101_37})
    }
    if (inputs.beta < 0 || inputs.beta > 5) {
        errors.push({field: 'beta', message: i18n.vi.CFN101_38})
    }
    if (inputs.tyLeNoVCSH < 0 || inputs.tyLeNoVCSH > 80) {
        errors.push({field: 'tyLeNoVCSH', message: i18n.vi.CFN101_39})
    }
    if (inputs.chiPhiVayTruocThue < 0 || inputs.chiPhiVayTruocThue > 30) {
        errors.push({field: 'chiPhiVayTruocThue', message: i18n.vi.CFN101_40})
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
        showToastMsg(t('CFN101_26'), 'error')
        return
    }
    if (isLocked.value) {
        showToastMsg(t('CFN101_42'), 'error')
        return
    }

    screenState.value = 'SAVING'
    try {
        // Simulate API: PUT /settings/cfo/wacc
        await new Promise(r => setTimeout(r, 500))

        // In production:
        // const cmd: UpdateWACCCommand = { ...inputs.value }
        // await api.put('/settings/cfo/wacc', cmd)

        showToastMsg(t('CFN101_25'), 'success')
        screenState.value = 'LOADED'
        dirtyFields.value.clear()
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(t('CFN101_46'), 'error')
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

    showToastMsg(`Kiểm tra: ${okCount}/${checks.length} tham số có kết nối`, 'success')
}

// ============================================================
// LAYER 12: HELPER — source label, formula display
// ============================================================

export function getSourceLabel(source: ParamSource): string {
    const map: Record<ParamSource, I18nKey> = {
        MANUAL: 'CFN101_34',
        DAMODARAN: 'CFN101_28',
        SYS_SETTING: 'CFN101_33',
        CALCULATED: 'CFN101_35',
    }
    return t(map[source])
}

export function getFormulaDisplay(formulaId: string): string {
    const map: Record<string, I18nKey> = {
        'FM-wacccalc-KE-001': 'CFN101_29',
        'FM-wacccalc-KD-POST-001': 'CFN101_30',
        'FM-wacccalc-WACC-001': 'CFN101_31',
    }
    return t(map[formulaId] ?? 'CFN101_35')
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
    setTimeout(() => {
        showToast.value = false
    }, 4000)
}
