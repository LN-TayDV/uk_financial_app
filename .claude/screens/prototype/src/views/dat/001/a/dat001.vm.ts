import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-001 — Readiness Matrix
 * ViewModel — Logic & State
 *
 * Traceability (SPEC §7 / §9 / §13):
 * - DTOs: ReadinessMatrixDTO, PackReadinessDTO, SourceReadinessDTO, ReadinessHistoryDTO, TodoItemDTO, PublishResult
 * - ALGO: ALGO-DAT001-001 getMatrix, ALGO-DAT001-002 getHistory, ALGO-DAT001-003 refresh, ALGO-DAT001-004 publishDraft, ALGO-DAT001-005 evaluateCellStatus
 * - States: INITIAL, LOADING, LOADED, HISTORY, REFRESHING, PUBLISHING, MISSING_PERIOD, REDIRECT_SOFT, ERROR, EMPTY
 * - I18N: DAT001_1..18 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT001A_1': 'Kỳ phân tích',
        'DAT001A_10': 'Kỳ hiện tại',
        'DAT001A_11': 'Ma trận pack×source',
        'DAT001A_12': 'Đã xảy ra lỗi',
        'DAT001A_13': 'Sẵn sàng',
        'DAT001A_14': '% pack Đủ',
        'DAT001A_15': 'Việc cần làm',
        'DAT001A_16': 'Nháp / Đã chốt',
        'DAT001A_17': 'Đủ / Thiếu / Lỗi thời / Lỗi / Thiếu kỳ',
        'DAT001A_18': 'Lịch sử đa kỳ',
        'DAT001A_19': 'Làm mới ma trận',
        'DAT001A_2': 'Nạp / mở nguồn',
        'DAT001A_3': 'Nạp lịch sử',
        'DAT001A_4': 'Publish nháp tổng',
        'DAT001A_5': 'Chốt số kỳ',
        'DAT001A_6': 'Tải bộ mẫu',
        'DAT001A_7': 'Chưa cấu hình SYS',
        'DAT001A_8': 'Chưa có dữ liệu kỳ này',
        'DAT001A_9': 'Lỗi thời ô'
    },
    en: {
        'DAT001A_1': 'Analysis Period',
        'DAT001A_10': 'Current Period',
        'DAT001A_11': 'Readiness Matrix pack×source',
        'DAT001A_12': 'Error occurred',
        'DAT001A_13': 'Ready',
        'DAT001A_14': '% Pack Ready',
        'DAT001A_15': 'Todo List',
        'DAT001A_16': 'Draft / Certified',
        'DAT001A_17': 'Ready / Missing / Stale / Error / Missing Period',
        'DAT001A_18': 'Multi-Period History',
        'DAT001A_19': 'Refresh Matrix',
        'DAT001A_2': 'Load / Open Source',
        'DAT001A_3': 'Load History',
        'DAT001A_4': 'Publish Draft',
        'DAT001A_5': 'Certify Period',
        'DAT001A_6': 'Download Template',
        'DAT001A_7': 'SYS not configured',
        'DAT001A_8': 'No data for this period',
        'DAT001A_9': 'Cell Stale'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// DTO interfaces
export interface ReadinessMatrixDTO {
    periodId: string
    packs: PackReadinessDTO[]
    overallReadyPct: number
    certificationStatus: 'DRAFT' | 'CERTIFIED'
    todoList: TodoItemDTO[]
}
export interface PackReadinessDTO {
    packId: string
    label: string
    sources: SourceReadinessDTO[]
    overallStatus: 'READY' | 'WARNING' | 'MISSING' | 'ERROR'
}
export interface SourceReadinessDTO {
    sourceId: string
    status: 'OK' | 'STALE' | 'MISSING' | 'ERROR' | 'WARNING'
    asOf?: string
    errorCount?: number
    deepLink?: string
}
export interface ReadinessHistoryDTO {
    periodId: string
    bctc: boolean
    arAp: boolean
    nh: boolean
    pctReady: number
}
export interface TodoItemDTO {
    action: string
    deepLink?: string
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
}
export interface PublishResult {
    success: boolean
    certificationId?: string
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'HISTORY' | 'REFRESHING' | 'PUBLISHING' | 'MISSING_PERIOD' | 'REDIRECT_SOFT' | 'ERROR' | 'EMPTY'

export const state = ref<ScreenState>('INITIAL')
export const periodId = ref('2026-Q2')
export const accountingStandard = ref('TT133')
export const certStatus = ref<'DRAFT' | 'CERTIFIED'>('DRAFT')
export const activeTab = ref<'current' | 'history'>('current')

export const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
export const sources = ref(['BCTC', 'NH', 'AR', 'AP', 'Drivers'])

export const matrix = ref<ReadinessMatrixDTO | null>(null)
export const history = ref<ReadinessHistoryDTO[]>([])
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const packs = computed(() => matrix.value?.packs || [])
export const overallReadyPct = computed(() => matrix.value?.overallReadyPct || 0)
export const readyCount = computed(() => packs.value.filter(p => p.overallStatus === 'READY').length)
export const totalPacks = computed(() => packs.value.length)
export const todoList = computed(() => matrix.value?.todoList || [])
export const certificationStatus = computed(() => matrix.value?.certificationStatus || 'DRAFT')

export const historyCoverage = computed(() => {
    if (history.value.length === 0) return '0/0'
    const withBctc = history.value.filter(h => h.bctc).length
    return `${withBctc}/${history.value.length}`
})
export const missingPeriodCount = computed(() => history.value.filter(h => !h.bctc || !h.arAp || !h.nh).length)

export const certifyDisabled = computed(() => {
    if (certificationStatus.value === 'CERTIFIED') return true
    return packs.value.some(p => p.overallStatus === 'MISSING' || p.overallStatus === 'ERROR')
})

export function cellStatus(pack: PackReadinessDTO, sourceId: string): string {
    const cell = pack.sources.find(s => s.sourceId === sourceId)
    if (!cell) return '—'
    const map: Record<string, string> = {OK: 'Đủ', STALE: 'Stale', MISSING: 'Thiếu', ERROR: 'Lỗi'}
    return map[cell.status] || cell.status
}
export function cellClass(pack: PackReadinessDTO, sourceId: string): string {
    const cell = pack.sources.find(s => s.sourceId === sourceId)
    if (!cell) return 'badge--missing-period'
    switch (cell.status) {
        case 'OK': return 'badge--ok'
        case 'STALE': return 'badge--stale'
        case 'MISSING': return 'badge--missing'
        case 'ERROR': return 'badge--error'
        default: return 'badge--missing-period'
    }
}
export function badgeClass(ok: boolean): string {
    return ok ? 'badge--ok' : 'badge--missing'
}

export async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        matrix.value = {
            periodId: periodId.value,
            packs: [
                {packId: 'Dupont', label: 'Dupont', overallStatus: 'READY',
                 sources: [{sourceId: 'BCTC', status: 'OK'}, {sourceId: 'NH', status: 'STALE'}, {sourceId: 'AR', status: 'OK'}, {sourceId: 'AP', status: 'OK'}, {sourceId: 'Drivers', status: 'WARNING'}]},
                {packId: 'TS_RANGE', label: 'TS RANGE', overallStatus: 'ERROR',
                 sources: [{sourceId: 'BCTC', status: 'MISSING'}, {sourceId: 'NH', status: 'ERROR'}, {sourceId: 'AR', status: 'MISSING'}, {sourceId: 'AP', status: 'MISSING'}, {sourceId: 'Drivers', status: 'MISSING'}]},
                {packId: 'CF-02', label: 'CF-02', overallStatus: 'WARNING',
                 sources: [{sourceId: 'BCTC', status: 'OK'}, {sourceId: 'NH', status: 'OK'}, {sourceId: 'AR', status: 'OK'}, {sourceId: 'AP', status: 'ERROR'}, {sourceId: 'Drivers', status: 'OK'}]},
            ],
            overallReadyPct: 75,
            certificationStatus: 'DRAFT',
            todoList: [
                {action: 'Nạp BCTC kỳ trước', deepLink: '/view/dat/006/a', priority: 'HIGH'},
                {action: '[DATA-06] nạp bulk LS', deepLink: '/view/dat/006/a', priority: 'MEDIUM'},
                {action: '[DATA-05] lịch vay', deepLink: '/view/dat/005/a', priority: 'LOW'},
            ],
        }
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được ma trận sẵn sàng', true)
    }
}

export async function refreshMatrix() {
    state.value = 'REFRESHING'
    try {
        await new Promise(r => setTimeout(r, 500))
        state.value = 'LOADED'
        showToast('Đã làm mới ma trận')
    } catch {
        state.value = 'ERROR'
        showToast('Làm mới thất bại', true)
    }
}

export function loadHistory() {
    activeTab.value = 'history'
    state.value = 'LOADING'
    setTimeout(() => {
        history.value = [
            {periodId: '2026-Q1', bctc: true, arAp: true, nh: true, pctReady: 100},
            {periodId: '2025-Q4', bctc: true, arAp: false, nh: true, pctReady: 67},
            {periodId: '2025-Q3', bctc: false, arAp: false, nh: false, pctReady: 0},
        ]
        state.value = 'LOADED'
    }, 400)
}

export async function publishDraft() {
    state.value = 'PUBLISHING'
    try {
        await new Promise(r => setTimeout(r, 600))
        const result: PublishResult = {success: true, certificationId: 'CERT-' + Date.now()}
        if (result.success) {
            certStatus.value = 'CERTIFIED'
            state.value = 'LOADED'
            showToast('Đã publish nháp tổng')
        }
    } catch {
        state.value = 'ERROR'
        showToast('Publish thất bại', true)
    }
}

export function certifyPeriod() {
    if (certifyDisabled.value) return
    showToast('Đang chuyển đến chốt số kỳ (MAIN-GOV-01)')
}

export function downloadTemplate() {
    showToast('Đã tải bộ mẫu')
}

export function navigateTo(url: string) {
    showToast(`Điều hướng: ${url}`)
}

export function deepLink(pack: PackReadinessDTO, sourceId: string) {
    const cell = pack.sources.find(s => s.sourceId === sourceId)
    if (cell?.deepLink) {
        navigateTo(cell.deepLink)
    } else {
        showToast(`Mở nguồn ${sourceId} cho pack ${pack.label}`)
    }
}