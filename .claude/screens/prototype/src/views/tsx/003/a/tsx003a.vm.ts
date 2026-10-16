/**
 * TSX-003.a — So sánh kỳ & YoY / TTM / CAGR
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/TSX/003/a/SPEC.md
 * DOMAIN: .claude/screens/TSX/003/a/domain/design.md
 *   - Bounded Context: Time Series Analytics (Core — Analysis Service)
 *   - BC-5 (Performance KPIs) + BC-3 (Time Spine)
 *   - Use cases: UC-TSX-030..033 (loadComparison / computeDelta / computeCAGR / computeTTM)
 *   - ALGO: ALGO-TSX003-001 compare-periods · ALGO-TSX003-002 calculate-cagr
 * ENTITY: PeriodComparison AR (entity/design.md) — CompareMode enum + Grain/PeriodId VOs + ComparisonResult VM
 *
 * Pattern: PATTERN-007 (List Table + Action Bar)
 * Zone: Z-CMD + Z-WORK + Z-FB
 * State: INITIAL → LOADING → LOADED → MODE_CHANGED → EXPORTING → ERROR
 */

import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (19 keys, legacy dot-namespace)
// ============================================================
export const i18n = {
    vi: {
        screenId: 'TSX-003',
        screenName: 'TSX-003 — So sánh kỳ & YoY / TTM / CAGR',
        fields: {
            AnalysisMode: 'Chế độ'
        },
        messages: {
            loading: 'Đang tải...',
            error: 'Đã xảy ra lỗi',
            noData: 'Không có dữ liệu',
            save: 'Lưu',
            cancel: 'Hủy',
            delete: 'Xóa',
            edit: 'Sửa',
            add: 'Thêm',
            export: 'Xuất Excel',
            refresh: 'Làm mới',
            search: 'Tìm kiếm',
            filter: 'Lọc',
            confirm: 'Xác nhận',
            success: 'Thành công',
            required: 'Bắt buộc',
            invalid: 'Không hợp lệ'
        }
    },
    en: {
        screenId: 'TSX-003',
        screenName: 'TSX-003 — Period Comparison & YoY / TTM / CAGR',
        fields: {
            AnalysisMode: 'Mode'
        },
        messages: {
            loading: 'Loading...',
            error: 'An error occurred',
            noData: 'No data',
            save: 'Save',
            cancel: 'Cancel',
            delete: 'Delete',
            edit: 'Edit',
            add: 'Add',
            export: 'Export Excel',
            refresh: 'Refresh',
            search: 'Search',
            filter: 'Filter',
            confirm: 'Confirm',
            success: 'Success',
            required: 'Required',
            invalid: 'Invalid'
        }
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value] as any
    if (key.includes('.')) {
        const parts = key.split('.')
        let cur = langData
        for (const p of parts) {
            if (cur && typeof cur === 'object' && p in cur) {
                cur = cur[p]
            } else {
                return key
            }
        }
        return typeof cur === 'string' ? cur : key
    }
    return langData?.[key] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'MODE_CHANGED' | 'EXPORTING' | 'ERROR'
export type CompareMode = 'COMPARE_2' | 'YOY' | 'TTM' | 'CAGR'
export type Grain = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY'

/** PeriodVO — per entity/design.md */
export interface PeriodVO {
    periodId: string
    label: string
    status: 'DRAFT' | 'ACTIVE' | 'LOCKED'
}

/** PeriodComparisonDTO — per entity/design.md */
export interface PeriodComparison {
    metricId: string
    metricLabel: string
    valueA: number
    valueB: number
    delta: number
    deltaPct: number
    cagr?: number
    ttm?: number
    periodA: string
    periodB: string
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — UC-TSX-030/031/032/033
// ============================================================

export class PeriodComparisonService {

    /**
     * UC-TSX-030: loadComparison
     */
    static loadComparison(_periodA: string, _periodB: string, _mode: CompareMode, _metrics: string[]): PeriodComparison[] {
        const labels: Record<string, string> = {
            roe: 'ROE', dso: 'DSO', npm: 'NPM', bv: 'Biên LN ròng', at: 'Vòng quay TS'
        }
        return _metrics.map(mid => {
            const valueA = 0.10 + Math.random() * 0.20
            const valueB = valueA + (Math.random() - 0.5) * 0.05
            const delta = valueB - valueA
            const deltaPct = (delta / Math.abs(valueA)) * 100
            const result: PeriodComparison = {
                metricId: mid, metricLabel: labels[mid] || mid,
                valueA, valueB, delta, deltaPct,
                periodA: _periodA, periodB: _periodB
            }
            if (_mode === 'CAGR') {
                // 3Y CAGR: (B/A)^(1/3) - 1
                const cagr = valueA > 0 ? (Math.pow(valueB / valueA, 1 / 3) - 1) * 100 : 0
                result.cagr = Math.round(cagr * 100) / 100
            }
            if (_mode === 'TTM') {
                result.ttm = valueB
            }
            return result
        })
    }
}

// ============================================================
// LAYER 4: STATE
// ============================================================

const screenState = ref<ScreenState>('INITIAL')
const mode = ref<CompareMode>('COMPARE_2')
const periodA = ref('2025-Q2')
const periodB = ref('2026-Q2')
const grain = ref<Grain>('QUARTERLY')
const results = ref<PeriodComparison[]>([])
const errorMessage = ref('')

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

const modeOptions: {value: CompareMode, label: string}[] = [
    {value: 'COMPARE_2', label: 'So 2 kỳ'},
    {value: 'YOY', label: 'YoY'},
    {value: 'TTM', label: 'TTM'},
    {value: 'CAGR', label: 'CAGR 3Y'}
]

const grainOptions: Grain[] = ['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']

const metricIds = ['roe', 'dso', 'npm', 'bv', 'at']

const hasResults = computed(() => results.value.length > 0)

function badgeClass(delta: number): string {
    if (delta < 0) return 'badge--down'
    if (Math.abs(delta) < 2) return 'badge--marginal'
    return 'badge--up'
}

function badgeText(delta: number): string {
    if (delta < 0) return '🔴'
    if (Math.abs(delta) < 2) return '🟡'
    return '✅'
}

function deltaColor(delta: number): string {
    if (delta < 0) return 'gain--negative'
    if (Math.abs(delta) < 2) return 'gain--neutral'
    return 'gain--positive'
}

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

async function loadData() {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    try {
        const data = PeriodComparisonService.loadComparison(periodA.value, periodB.value, mode.value, metricIds)
        results.value = data
        screenState.value = 'LOADED'
    } catch (_e) {
        screenState.value = 'ERROR'
        errorMessage.value = (i18n[currentLang.value].messages.error as string)
    }
}

function setMode(newMode: CompareMode) {
    if (mode.value === newMode) return
    mode.value = newMode
    screenState.value = 'MODE_CHANGED'
    loadData()
}

function setPeriodA(period: string) {
    periodA.value = period
    loadData()
}

function setPeriodB(period: string) {
    periodB.value = period
    loadData()
}

function setGrain(g: Grain) {
    grain.value = g
}

function exportExcel() {
    // Mock CSV export
    const csv = 'metric,periodA,valueA,periodB,valueB,delta,deltaPct\n' +
        results.value.map(r => `${r.metricLabel},${r.periodA},${r.valueA},${r.periodB},${r.valueB},${r.delta},${r.deltaPct.toFixed(2)}`).join('\n')
    const blob = new Blob([csv], {type: 'text/csv'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `period-comparison-${periodA.value}_${periodB.value}.csv`
    a.click()
    URL.revokeObjectURL(url)
}

function backToWorkspace() {
    // Navigation event — parent handles
    window.history.back()
}

function retry() {
    loadData()
}

function formatPct(value: number): string {
    const sign = value > 0 ? '+' : ''
    return sign + value.toFixed(2) + '%'
}

function formatValue(value: number): string {
    if (Math.abs(value) < 1) return (value * 100).toFixed(1) + '%'
    return value.toFixed(2)
}

// ============================================================
// EXPORTS
// ============================================================

export {
    screenState,
    mode,
    periodA,
    periodB,
    grain,
    results,
    errorMessage,
    modeOptions,
    grainOptions,
    metricIds,
    hasResults,
    badgeClass,
    badgeText,
    deltaColor,
    loadData,
    setMode,
    setPeriodA,
    setPeriodB,
    setGrain,
    exportExcel,
    backToWorkspace,
    retry,
    formatPct,
    formatValue
}
