/**
 * CAS-003.a — Báo cáo Lưu chuyển Tiền tệ (B03)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/CAS/003/a/SPEC.md
 * DOMAIN: .claude/screens/CAS/003/a/domain/
 *   - design.md          → B03Report aggregate root, B03Row entity
 *   - service/ALGO-CAS-009 → getFiling
 *   - service/ALGO-CAS-010 → getRange
 *   - service/ALGO-CAS-011 → generateIndirect
 *   - service/ALGO-CAS-012 → validateReconciliation
 * ENTITY: entity/design.md → B03Report, B03Row, B03FiveYearMatrix
 *
 * Pattern: SDL-B / T2 — Báo cáo LCTT
 * Zone:    Z-CMD (top bar) + Z-WORK (table + charts)
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (29 keys, pattern CAS003_{N})
// ============================================================
export const i18n = {
    vi: {
        'CAS003_1': 'Kỳ neo / kỳ nộp',
        'CAS003_2': 'Phương pháp',
        'CAS003_3': 'Chế độ KT',
        'CAS003_4': 'Dải 5 năm',
        'CAS003_5': '2 cột kỳ neo',
        'CAS003_6': 'Năm nay',
        'CAS003_7': 'Năm trước',
        'CAS003_8': 'Xuất PDF',
        'CAS003_9': 'Tạo báo cáo',
        'CAS003_10': 'Đối chiếu Dòng tiền-01',
        'CAS003_11': 'Báo cáo LCTT',
        'CAS003_12': 'Bảng dòng B03',
        'CAS003_13': 'Nhóm I',
        'CAS003_14': 'Nhóm II',
        'CAS003_15': 'Nhóm III',
        'CAS003_16': 'Tiền đầu kỳ',
        'CAS003_17': 'Tiền cuối kỳ',
        'CAS003_18': 'Phương pháp trực tiếp',
        'CAS003_19': 'Phương pháp gián tiếp',
        'CAS003_20': 'Line tiền cuối kỳ 5 năm',
        'CAS003_21': 'Waterfall kỳ neo',
        'CAS003_22': 'Chưa có B03',
        'CAS003_23': 'Thiếu năm',
        'CAS003_24': 'Lệch Dòng tiền-01',
        'CAS003_25': 'Chỉ tiêu',
        'CAS003_26': 'Đơn vị',
        'CAS003_27': 'Đang tải',
        'CAS003_28': 'Thử lại',
        'CAS003_29': 'Đóng',
    },
    en: {
        'CAS003_1': 'Anchor Period / Filing Period',
        'CAS003_2': 'Method',
        'CAS003_3': 'Accounting Regime',
        'CAS003_4': '5-Year Range',
        'CAS003_5': '2-Column Anchor',
        'CAS003_6': 'Current Year',
        'CAS003_7': 'Prior Year',
        'CAS003_8': 'Export PDF',
        'CAS003_9': 'Create Report',
        'CAS003_10': 'Reconcile CashFlow-01',
        'CAS003_11': 'Cash Flow Statement',
        'CAS003_12': 'B03 Statement Table',
        'CAS003_13': 'Group I',
        'CAS003_14': 'Group II',
        'CAS003_15': 'Group III',
        'CAS003_16': 'Opening Cash',
        'CAS003_17': 'Closing Cash',
        'CAS003_18': 'Direct Method',
        'CAS003_19': 'Indirect Method',
        'CAS003_20': '5-Year Closing Cash Line',
        'CAS003_21': 'Anchor Waterfall',
        'CAS003_22': 'No B03 Available',
        'CAS003_23': 'Missing Year',
        'CAS003_24': 'CashFlow-01 Variance',
        'CAS003_25': 'Item',
        'CAS003_26': 'Unit',
        'CAS003_27': 'Loading',
        'CAS003_28': 'Retry',
        'CAS003_29': 'Close',
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value as keyof typeof i18n]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

export type ViewMode = 'RANGE_5Y' | 'FILING_2COL'
export type B03Method = 'DIRECT' | 'INDIRECT'
export type B03Group = 'I' | 'II' | 'III'

export interface B03Row {
    group: B03Group
    code: string
    label: string
    currentYear: number | null
    priorYear: number | null
    isTotal: boolean
}

export interface B03FilingDTO {
    periodId: string
    method: B03Method
    accountingStandard: string
    header: { companyName: string; taxId: string; address: string }
    rows: B03Row[]
    cashBeginning: number
    cashEnding: number
    priorYear: { periodId: string; rows: B03Row[]; cashEnding: number }
}

export interface B03RangeDTO {
    anchorYear: number
    years: number[]
    rows: B03Row[]
}

export interface B03GenerateResult {
    rows: B03Row[]
    cashBeginning: number
    cashEnding: number
}

export interface CrossCheckResult {
    b03Ending: number
    cf01Ending: number
    delta: number
    status: 'MATCH' | 'MISMATCH'
}

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'EMPTY'
    | 'GENERATING'
    | 'EXPORTING'
    | 'CROSS_CHECKING'
    | 'MISMATCH'
    | 'MISSING_YEARS'
    | 'ERROR'

// ============================================================
// LAYER 3: SCREEN STATE — per SPEC §9
// ============================================================

export const screenState = ref<ScreenState>('INITIAL')
export const loading = ref<boolean>(false)
export const errorMessage = ref<string>('')

// UI state
export const viewMode = ref<ViewMode>('RANGE_5Y')
export const method = ref<B03Method>('DIRECT')
export const selectedPeriod = ref<string>('2026')
export const anchorYear = ref<number>(2026)
export const years = ref<number[]>([2022, 2023, 2024, 2025, 2026])
export const accountingStandard = ref<string>('VAS')

// Data
export const filingData = ref<B03FilingDTO | null>(null)
export const rangeData = ref<B03RangeDTO | null>(null)
export const crossCheckResult = ref<CrossCheckResult | null>(null)

// Missing years tracking
export const missingYears = ref<number[]>([])

// Toast state
export const showToast = ref<boolean>(false)
export const toastMessage = ref<string>('')
export const toastType = ref<'success' | 'error'>('success')

// ============================================================
// LAYER 4: COMPUTED
// ============================================================

export const isRange5Y = computed(() => viewMode.value === 'RANGE_5Y')
export const isFiling2Col = computed(() => viewMode.value === 'FILING_2COL')

export const hasMissingYears = computed(() => missingYears.value.length > 0)

export const tableColumns = computed(() => {
    if (isFiling2Col.value) {
        return [t('CAS003_6'), t('CAS003_7')]
    }
    return years.value.map(y => y.toString())
})

export const netCashFlow = computed((): number => {
    if (!filingData.value) return 0
    return filingData.value.cashEnding - filingData.value.cashBeginning
})

export const canGenerate = computed((): boolean => {
    return screenState.value === 'LOADED' || screenState.value === 'ERROR'
})

export const canExport = computed((): boolean => {
    return screenState.value === 'LOADED' || screenState.value === 'MISMATCH'
})

export const canCrossCheck = computed((): boolean => {
    return screenState.value === 'LOADED' || screenState.value === 'MISMATCH'
})

export const isReconciled = computed((): boolean => {
    return crossCheckResult.value?.status === 'MATCH'
})

// ============================================================
// LAYER 5: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = ''
    missingYears.value = []
    try {
        await new Promise(r => setTimeout(r, 400))
        // Simulate loading 5-year range data
        const anchor = anchorYear.value
        years.value = [anchor - 4, anchor - 3, anchor - 2, anchor - 1, anchor]

        // Build mock filing data (current year)
        filingData.value = {
            periodId: selectedPeriod.value,
            method: method.value,
            accountingStandard: accountingStandard.value,
            header: {
                companyName: 'Công ty ABC',
                taxId: '0123456789',
                address: '123 Đường ABC, Quận 1, TP. HCM',
            },
            rows: [
                {group: 'I', code: '01', label: 'Tiền thu từ bán hàng, cung cấp dịch vụ', currentYear: 8500000000, priorYear: 7800000000, isTotal: false},
                {group: 'I', code: '02', label: 'Tiền thu khác', currentYear: 450000000, priorYear: 380000000, isTotal: false},
                {group: 'I', code: '03', label: 'Tiền chi trả cho người cung cấp', currentYear: -5200000000, priorYear: -4800000000, isTotal: false},
                {group: 'I', code: '04', label: 'Tiền chi trả cho người lao động', currentYear: -1800000000, priorYear: -1650000000, isTotal: false},
                {group: 'I', code: '05', label: 'Tiền chi trả lãi vay', currentYear: -320000000, priorYear: -280000000, isTotal: false},
                {group: 'I', code: '06', label: 'Tiền chi thuế TNDN', currentYear: -450000000, priorYear: -400000000, isTotal: false},
                {group: 'I', code: '07', label: 'Tiền chi khác', currentYear: -380000000, priorYear: -350000000, isTotal: false},
                {group: 'I', code: 'I_TOTAL', label: 'Lưu chuyển tiền thuần từ hoạt động kinh doanh (I)', currentYear: 800000000, priorYear: 680000000, isTotal: true},
                {group: 'II', code: '21', label: 'Tiền thu từ phát hành cổ phiếu', currentYear: 0, priorYear: 0, isTotal: false},
                {group: 'II', code: '22', label: 'Tiền thu từ vay', currentYear: 1500000000, priorYear: 1200000000, isTotal: false},
                {group: 'II', code: '23', label: 'Tiền chi trả nợ gốc', currentYear: -800000000, priorYear: -700000000, isTotal: false},
                {group: 'II', code: 'II_TOTAL', label: 'Lưu chuyển tiền thuần từ hoạt động đầu tư (II)', currentYear: 700000000, priorYear: 500000000, isTotal: true},
                {group: 'III', code: '31', label: 'Tiền chi mua TSCĐ', currentYear: -450000000, priorYear: -400000000, isTotal: false},
                {group: 'III', code: '32', label: 'Tiền thu từ bán TSCĐ', currentYear: 50000000, priorYear: 30000000, isTotal: false},
                {group: 'III', code: 'III_TOTAL', label: 'Lưu chuyển tiền thuần từ hoạt động tài chính (III)', currentYear: -400000000, priorYear: -370000000, isTotal: true},
            ],
            cashBeginning: 1420000000,
            cashEnding: 1720000000,
            priorYear: {
                periodId: '2025',
                rows: [],
                cashEnding: 1420000000,
            },
        }

        // Check for missing years in 5Y range
        missingYears.value = [2023] // simulate one missing year
        if (hasMissingYears.value) {
            screenState.value = 'MISSING_YEARS'
        } else {
            screenState.value = 'LOADED'
        }
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể tải báo cáo B03'
    } finally {
        loading.value = false
    }
}

export function onPeriodChange(period: string) {
    selectedPeriod.value = period
    screenState.value = 'LOADING'
}

export function onMethodChange(m: B03Method) {
    method.value = m
    screenState.value = 'LOADING'
}

export function onViewModeChange(mode: ViewMode) {
    viewMode.value = mode
    screenState.value = 'LOADED'
}

export async function createReport() {
    if (!canGenerate.value) return
    screenState.value = 'GENERATING'
    try {
        await new Promise(r => setTimeout(r, 600))
        showToastMsg(t('CAS003_9'), 'success')
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể tạo báo cáo'
    }
}

export async function exportPdf() {
    if (!canExport.value) return
    screenState.value = 'EXPORTING'
    try {
        await new Promise(r => setTimeout(r, 700))
        showToastMsg(t('CAS003_8') + ': B03_' + anchorYear.value + '.pdf', 'success')
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể xuất PDF'
    }
}

export async function crossCheck() {
    if (!canCrossCheck.value) return
    screenState.value = 'CROSS_CHECKING'
    try {
        await new Promise(r => setTimeout(r, 500))
        const b03Ending = filingData.value?.cashEnding ?? 0
        const cf01Ending = 1720000000 // from CAS-001
        const delta = b03Ending - cf01Ending
        crossCheckResult.value = {
            b03Ending,
            cf01Ending,
            delta,
            status: Math.abs(delta) < 1 ? 'MATCH' : 'MISMATCH',
        }
        if (crossCheckResult.value.status === 'MATCH') {
            screenState.value = 'LOADED'
        } else {
            screenState.value = 'MISMATCH'
        }
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không thể đối chiếu'
    }
}

export async function retry() {
    await loadData()
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// ============================================================
// LAYER 6: FORMAT HELPERS
// ============================================================

export function fmtMoney(n: number): string {
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
}

export function yoyPct(current: number, prior: number): string {
    if (!prior) return '—'
    const pct = ((current - prior) / Math.abs(prior)) * 100
    return pct >= 0 ? `+${pct.toFixed(1)}%` : `${pct.toFixed(1)}%`
}

export function yoyColorClass(current: number, prior: number): string {
    if (!prior) return 'neutral'
    const pct = ((current - prior) / Math.abs(prior)) * 100
    if (pct < 0) return 'negative'
    if (pct <= 5) return 'warning'
    return 'positive'
}

export function groupLabel(group: B03Group): string {
    const map: Record<B03Group, string> = {
        I: t('CAS003_13'),
        II: t('CAS003_14'),
        III: t('CAS003_15'),
    }
    return map[group]
}

export function methodLabel(m: B03Method): string {
    return m === 'DIRECT' ? t('CAS003_18') : t('CAS003_19')
}

export function viewModeLabel(mode: ViewMode): string {
    return mode === 'RANGE_5Y' ? t('CAS003_4') : t('CAS003_5')
}
