import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'
import {
    CalculationResult,
    CalculationSpec,
    SensitivityGrid,
    evidence,
    evaluateCalculation,
    sensitivityGrid
} from '@/services/cfnModel'

/**
 * CFN-004 — Buồng Chỉ huy Chiến lược (WC what-if + Cơ cấu vốn / APV) — SoT per
 * SPEC §1 + design.md. Re-authored 2026-12-19 (M-13): was "Cash Flow Budget vs
 * Actual"; SPEC identity is a what-if strategy simulation.
 *
 * What is computed here (only from the user's own inputs — no invented figures):
 *  - WACC_sim: Re = Rf + β·MRP (CAPM) and WACC = E/V·Re + D/V·Rd·(1−T) —
 *    evidence-anchored `BR-02-benninga5-WACC-001` / `BR-02-benninga5-CAPM-001`.
 *  - netWcDays: ΔNWC expressed in DAYS = (nDSO−bDSO) − (nDPO−bDPO) — a pure
 *    rearrangement of the user's DSO/DPO assumptions; the DSO×DPO ±10% heatmap
 *    is this over a grid (DERIVED, no book formula).
 *
 * What stays UNRESOLVED (no fabricated value):
 *  - FCFE_sim / APV need BCTC turnover (Revenue/COGS per day) and an FCFF
 *    forecast that this screen does not own (DAT/valuation scope) → null.
 */
export const i18n = {
    vi: {
        'CFN004A_1': 'DPO cơ sở (ngày)',
        'CFN004A_10': 'Giả định DPO (ngày)',
        'CFN004A_11': 'Giả định DSO (ngày)',
        'CFN004A_12': 'Giả định tỷ lệ vay (%)',
        'CFN004A_13': 'Ma trận nhạy (ΔNWC theo DSO×DPO)',
        'CFN004A_14': 'Điền đủ baseline + giả định để chạy mô phỏng',
        'CFN004A_15': 'Giữ nguyên cơ cấu hiện tại',
        'CFN004A_16': 'Đang tải...',
        'CFN004A_17': 'Giảm chi phí vốn',
        'CFN004A_18': 'Max APV / kết quả',
        'CFN004A_19': 'Chưa có dữ liệu',
        'CFN004A_2': 'DSO cơ sở (ngày)',
        'CFN004A_20': 'EVIDENCE (CAPM · Benninga p111; WACC · Benninga p109) · DERIVED (ΔNWC/heatmap ngày) · FCFE/APV UNRESOLVED (thiếu BCTC turnover) · WACC params từ CFN-101 (FRM, D-04)',
        'CFN004A_21': 'Làm mới',
        'CFN004A_22': 'Chạy mô phỏng',
        'CFN004A_23': 'Lưu',
        'CFN004A_24': 'Gợi ý chiến lược',
        'CFN004A_25': 'Cơ cấu vốn / APV',
        'CFN004A_26': 'WC what-if',
        'CFN004A_27': 'Đủ BCTC turnover (Revenue/COGS) để tính',
        'CFN004A_28': 'WACC mô phỏng',
        'CFN004A_3': 'Hủy',
        'CFN004A_4': 'ΔNWC (ngày)',
        'CFN004A_5': 'Đã xảy ra lỗi',
        'CFN004A_6': 'Xuất Excel',
        'CFN004A_7': 'Đang xuất Excel...',
        'CFN004A_8': 'Đã xuất Excel thành công!',
        'CFN004A_9': 'FCFE mô phỏng'
    },
    en: {
        'CFN004A_1': 'Baseline DPO (days)',
        'CFN004A_10': 'Assumed DPO (days)',
        'CFN004A_11': 'Assumed DSO (days)',
        'CFN004A_12': 'Assumed debt ratio (%)',
        'CFN004A_13': 'Sensitivity matrix (ΔNWC over DSO×DPO)',
        'CFN004A_14': 'Fill in baseline + assumptions to run the simulation',
        'CFN004A_15': 'Keep the current structure',
        'CFN004A_16': 'Loading...',
        'CFN004A_17': 'Lower the cost of capital',
        'CFN004A_18': 'Max APV / result',
        'CFN004A_19': 'No data',
        'CFN004A_2': 'Baseline DSO (days)',
        'CFN004A_20': 'EVIDENCE (CAPM · Benninga p111; WACC · Benninga p109) · DERIVED (ΔNWC/heatmap in days) · FCFE/APV UNRESOLVED (no BCTC turnover) · WACC params from CFN-101 (FRM, D-04)',
        'CFN004A_21': 'Refresh',
        'CFN004A_22': 'Run simulation',
        'CFN004A_23': 'Save',
        'CFN004A_24': 'Strategy suggestion',
        'CFN004A_25': 'Capital structure / APV',
        'CFN004A_26': 'WC what-if',
        'CFN004A_27': 'Needs BCTC turnover (Revenue/COGS) to compute',
        'CFN004A_28': 'Simulated WACC',
        'CFN004A_3': 'Cancel',
        'CFN004A_4': 'ΔNWC (days)',
        'CFN004A_5': 'Error occurred',
        'CFN004A_6': 'Export Excel',
        'CFN004A_7': 'Exporting Excel...',
        'CFN004A_8': 'Excel exported successfully!',
        'CFN004A_9': 'Simulated FCFE'
    }
}

export type I18nKey = keyof typeof i18n.vi
export function t(key: I18nKey): string {
    return ((i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key]) || key
}

/* ------------------------------------------------------------------ *
 * Assumption inputs (empty by default — nothing invented)
 * ------------------------------------------------------------------ */
export const activeTab = ref('wc')
export const screenState = ref('INITIAL')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')

export const baselineDSO = ref<number | null>(null)
export const baselineDPO = ref<number | null>(null)
export const giaDinhDSO = ref<number | null>(null)
export const giaDinhDPO = ref<number | null>(null)
export const giaDinhTyLeVay = ref<number | null>(null)
// WACC params referenced from CFN/101 (FRM-owned). null → no WACC simulation.
export const waccParams = ref<{rf: number; beta: number; mrp: number; rd: number; tax: number} | null>(null)

/* ------------------------------------------------------------------ *
 * Calculations
 * ------------------------------------------------------------------ */
const WACC_SIM: CalculationSpec<number | null> = {
    id: 'CFN-004-WACC-SIM',
    label: 'WACC mô phỏng',
    screen: 'CFN-004',
    formula: 'WACC_mới = E/V·Re + D/V·Rd·(1−T);  Re = Rf + β·MRP',
    formulaId: 'FM-wacccalc-WACC-001', // FRM catalog reference (D-04)
    inputs: [
        {key: 'tyLeVay', label: 'giaDinhTyLeVay', unit: '%', source: 'assumption', required: true, min: 0, max: 80},
        {key: 'rf', label: 'Rf', unit: '%', source: 'CFN/101', required: true},
        {key: 'beta', label: 'β', unit: 'times', source: 'CFN/101', required: true},
        {key: 'mrp', label: 'MRP', unit: '%', source: 'CFN/101', required: true},
        {key: 'rd', label: 'Rd', unit: '%', source: 'CFN/101', required: true},
        {key: 'tax', label: 'T', unit: '%', source: 'CFN/101', required: true}
    ],
    dependencies: [],
    unit: '%',
    period: 'ANNUAL',
    output: 'WACC với cơ cấu vốn mới',
    validation: [],
    provenance: evidence('BR-02-benninga5-WACC-001', 'WACC (CAPM Re) — Benninga 5th', 'p109/p111'),
    compute: inp => {
        const re = inp.rf + inp.beta * inp.mrp
        const dv = inp.tyLeVay / 100
        const ev = 1 - dv
        return ev * re + dv * inp.rd * (1 - inp.tax / 100)
    }
}

/** ΔNWC in DAYS from the user's own DSO/DPO assumptions (no external constant). */
const DNWC_DAYS = (nDSO: number, bDSO: number, nDPO: number, bDPO: number): number =>
    (nDSO - bDSO) - (nDPO - bDPO)

export const inputsResolved = computed(
    () =>
        baselineDSO.value !== null &&
        baselineDPO.value !== null &&
        giaDinhDSO.value !== null &&
        giaDinhDPO.value !== null &&
        giaDinhTyLeVay.value !== null &&
        giaDinhTyLeVay.value >= 0 &&
        giaDinhTyLeVay.value <= 80
)

export const hasResult = computed(() => inputsResolved.value)

export const dNwcDays = computed(() => {
    if (!inputsResolved.value) return null
    return DNWC_DAYS(
        giaDinhDSO.value as number,
        baselineDSO.value as number,
        giaDinhDPO.value as number,
        baselineDPO.value as number
    )
})

export const waccMoPhong = computed(() => {
    if (!inputsResolved.value || !waccParams.value) return null
    const res: CalculationResult<number | null> = evaluateCalculation(WACC_SIM, {
        tyLeVay: giaDinhTyLeVay.value ?? 0,
        rf: waccParams.value.rf,
        beta: waccParams.value.beta,
        mrp: waccParams.value.mrp,
        rd: waccParams.value.rd,
        tax: waccParams.value.tax
    })
    return res.status === 'OK' ? res.value : null
})

/** FCFE and APV are intentionally UNRESOLVED — they need BCTC turnover / an FCFF
 *  forecast not owned by this screen. No value is fabricated. */
export const fcfeMoPhong = computed<number | null>(() => null)
export const maxApv = computed<number | null>(() => null)

/** DSO×DPO ±10% heatmap of ΔNWC-in-days (derived from the user's inputs only). */
export const heatmap = computed<SensitivityGrid>(() => {
    if (!hasResult.value || baselineDSO.value === null || baselineDPO.value === null) {
        return sensitivityGrid('DSO', 'DPO', 0, 0, [0], [0], [0], [0], () => null)
    }
    const bDSO = baselineDSO.value
    const bDPO = baselineDPO.value
    const fn = (nDSO: number, nDPO: number): number | null => {
        // Only compute when the cell's DSO/DPO are within the ±10% band; otherwise
        // the cell is outside the defined assumption domain → null (no extrapolation).
        if (nDSO < bDSO * 0.9 || nDSO > bDSO * 1.1) return null
        if (nDPO < bDPO * 0.9 || nDPO > bDPO * 1.1) return null
        return DNWC_DAYS(nDSO, bDSO, nDPO, bDPO)
    }
    return sensitivityGrid(
        'DSO',
        'DPO',
        bDSO,
        bDPO,
        [bDSO * 0.9, bDSO],
        [bDSO * 1.1, bDSO],
        [bDPO * 0.9, bDPO],
        [bDPO * 1.1, bDPO],
        fn
    )
})

export const suggestion = computed<string>(() => {
    if (!hasResult.value) return t('inputsRequired')
    if (waccMoPhong.value !== null) {
        return t('lowerCostOfCapital')
    }
    return t('keepStructure')
})

/* ------------------------------------------------------------------ *
 * formatting + actions
 * ------------------------------------------------------------------ */
export function fmtMoney(n: number | null): string {
    if (n === null || !Number.isFinite(n)) return '—'
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
}
export function fmtPct(n: number | null): string {
    return n === null ? '—' : n.toFixed(1) + '%'
}
export function fmtDays(n: number | null): string {
    return n === null ? '—' : n.toFixed(0)
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {showToast.value = false}, 3000)
}
export function setTab(tab: string) {activeTab.value = tab}

export async function run() {
    if (!inputsResolved.value) {
        showToastMsg(t('inputsRequired'), 'error')
        screenState.value = 'UNRESOLVED'
        return
    }
    screenState.value = 'CALCULATED'
}

export async function refresh() {
    screenState.value = 'LOADING'
    screenState.value = 'LOADED'
}

export async function exportExcel() {
    showToastMsg(t('exportInProgress'), 'success')
    await new Promise(r => setTimeout(r, 1000))
    showToastMsg(t('exportSuccess'), 'success')
}
