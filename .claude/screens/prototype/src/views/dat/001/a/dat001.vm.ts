import {currentLang} from '@/composables/useLanguage'

import {computed, ref} from 'vue'

// ============================================================
// DAT001 — Data Readiness Center
// ViewModel — Logic & State
// Data Source: .claude/screens/DAT/001/a/SPEC.md
// ============================================================

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        DAT001_1: 'Kỳ phân tích',
        DAT001_2: 'Dải (tab Lịch sử)',
        DAT001_3: 'Ma trận pack×source',
        DAT001_4: '% pack Đủ',
        DAT001_5: 'Việc cần làm',
        DAT001_6: 'Nháp / Đã chốt',
        DAT001_7: 'Đủ / Thiếu / Lỗi thời / Lỗi / Thiếu kỳ',
        DAT001_8: 'Lịch sử đa kỳ',
        DAT001_9: 'Làm mới ma trận',
        DAT001_10: 'Nạp / mở nguồn',
        DAT001_11: 'Nạp lịch sử',
        DAT001_12: 'Publish nháp tổng',
        DAT001_13: 'Chốt số kỳ',
        DAT001_14: 'Tải bộ mẫu',
        DAT001_15: 'Chưa cấu hình SYS',
        DAT001_16: 'Chưa có dữ liệu kỳ này',
        DAT001_17: 'Lỗi thời ô',
        DAT001_18: 'Kỳ hiện tại',
    },
    en: {
        DAT001_1: 'Analysis Period',
        DAT001_2: 'Range (History tab)',
        DAT001_3: 'Matrix pack×source',
        DAT001_4: '% pack Complete',
        DAT001_5: 'To Do',
        DAT001_6: 'Draft / Locked',
        DAT001_7: 'Complete / Missing / Stale / Error / Missing Period',
        DAT001_8: 'Multi-period History',
        DAT001_9: 'Refresh Matrix',
        DAT001_10: 'Load / Open Source',
        DAT001_11: 'Load History',
        DAT001_12: 'Publish Draft Summary',
        DAT001_13: 'Lock Period Count',
        DAT001_14: 'Download Template',
        DAT001_15: 'SYS not configured',
        DAT001_16: 'No data for this period',
        DAT001_17: 'Stale Cell',
        DAT001_18: 'Current Period',
    },
}

export function t(key: string): string {
    const langData = i18n[currentLang.value as keyof typeof i18n]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'HISTORY' | 'REFRESHING' | 'PUBLISHING' | 'ERROR' | 'MISSING_PERIOD'

export type CellStatus = 'OK' | 'STALE' | 'MISSING' | 'ERROR' | 'MISSING_PERIOD'
export type PackStatus = 'READY' | 'WARNING' | 'MISSING' | 'ERROR'
export type CertStatus = 'DRAFT' | 'CERTIFIED'
export type TabMode = 'current' | 'history'

export interface SourceCell {
    sourceId: string
    sourceName: string
    status: CellStatus
    coveragePct: number
    asOf?: string
    errorCount?: number
    deepLink?: string
}

export interface PackRow {
    packId: string
    packName: string
    overallStatus: PackStatus
    cells: SourceCell[]
}

export interface PeriodData {
    id: string
    label: string
    isCurrent: boolean
    isDraft: boolean
    coverage: number
    todoItems: number
}

export interface TodoItem {
    action: string
    deepLink?: string
    priority: 'HIGH' | 'MEDIUM' | 'LOW'
}

export interface ReadinessHistoryItem {
    periodId: string
    bctc: boolean
    arAp: boolean
    nh: boolean
    pctReady: number
}

export interface ReadinessMatrixDTO {
    periodId: string
    packs: PackRow[]
    overallReadyPct: number
    certificationStatus: CertStatus
    todoList: TodoItem[]
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
export const sources = [
    {id: 'BCTC', name: 'BCTC'},
    {id: 'NH', name: 'NH'},
    {id: 'ARAP', name: 'AR/AP'},
    {id: 'WACC', name: 'Drivers'},
    {id: 'VAY', name: 'Vay'},
]

export const packs = [
    {id: 'DUPONT', name: 'Dupont'},
    {id: 'TS_RANGE', name: 'TS RANGE'},
    {id: 'CF_02', name: 'CF-02'},
]

export const periods = ref<PeriodData[]>([
    {id: '2026-Q2', label: '2026-Q2', isCurrent: true, isDraft: true, coverage: 75, todoItems: 2},
    {id: '2026-Q1', label: '2026-Q1', isCurrent: false, isDraft: false, coverage: 100, todoItems: 0},
    {id: '2025-Q4', label: '2025-Q4', isCurrent: false, isDraft: false, coverage: 100, todoItems: 0},
    {id: '2025-Q3', label: '2025-Q3', isCurrent: false, isDraft: false, coverage: 95, todoItems: 1},
])

export const todoItems = ref<TodoItem[]>([
    {action: 'Nạp BCTC kỳ trước', deepLink: '/view/dat/002/a', priority: 'HIGH'},
    {action: '[DATA-06] nạp bulk lịch sử', deepLink: '/view/dat/006/a', priority: 'MEDIUM'},
    {action: '[DATA-05] lịch vay', deepLink: '/view/dat/005/a', priority: 'LOW'},
])

export const historyItems = ref<ReadinessHistoryItem[]>([
    {periodId: '2026-Q2', bctc: true, arAp: true, nh: false, pctReady: 75},
    {periodId: '2026-Q1', bctc: true, arAp: true, nh: true, pctReady: 100},
    {periodId: '2025-Q4', bctc: true, arAp: true, nh: true, pctReady: 100},
    {periodId: '2025-Q3', bctc: true, arAp: false, nh: true, pctReady: 95},
])

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const screenState = ref<ScreenState>('INITIAL')
export const errorMessage = ref('')
export const activeTab = ref<TabMode>('current')
export const selectedPeriod = ref(periods.value[0])
export const certificationStatus = ref<CertStatus>('DRAFT')
export const overallReadyPct = ref(75)

// Fixture data (deterministic) — VERIFIED as fixture, not live backend (DOMAIN_GAP: backend readiness API not yet wired).
const FIXTURE_MATRIX: Record<string, CellStatus[]> = {
    DUPONT:   ['OK', 'OK', 'STALE', 'MISSING', 'ERROR'],
    TS_RANGE: ['OK', 'MISSING', 'OK', 'OK', 'OK'],
    CF_02:    ['OK', 'OK', 'OK', 'OK', 'OK'],
}
export const matrixRows = computed<PackRow[]>(() => {
    return packs.map(pack => {
        const statuses = FIXTURE_MATRIX[pack.id] || sources.map(() => 'OK' as CellStatus)
        const cells: SourceCell[] = sources.map((source, i) => {
            const status = statuses[i] ?? 'OK'
            return {
                sourceId: source.id,
                sourceName: source.name,
                status,
                coveragePct: status === 'OK' ? 100 : status === 'STALE' ? 60 : 0,
                asOf: status === 'OK' ? '2026-09-18' : undefined,
                errorCount: status === 'ERROR' ? 3 : undefined,
                deepLink: status !== 'OK' ? `/view/dat/002/a` : undefined,
            }
        })
        const hasError = cells.some(c => c.status === 'ERROR')
        const hasMissing = cells.some(c => c.status === 'MISSING')
        const overallStatus = hasError ? 'ERROR' : hasMissing ? 'MISSING' : cells.some(c => c.status === 'STALE') ? 'WARNING' : 'READY'
        return {packId: pack.id, packName: pack.name, overallStatus, cells}
    })
})

export const loading = ref(false)

export async function loadData() {
    screenState.value = 'LOADING'
    loading.value = true
    await new Promise(r => setTimeout(r, 400))
    loading.value = false
    screenState.value = 'LOADED'
}

export async function refreshMatrix() {
    screenState.value = 'REFRESHING'
    loading.value = true
    await new Promise(r => setTimeout(r, 600))
    loading.value = false
    screenState.value = 'LOADED'
}

export async function publishDraft() {
    screenState.value = 'PUBLISHING'
    loading.value = true
    await new Promise(r => setTimeout(r, 800))
    loading.value = false
    certificationStatus.value = 'CERTIFIED'
    screenState.value = 'LOADED'
}

export function selectPeriod(period: PeriodData) {
    selectedPeriod.value = period
    loadData()
}

export function setTab(tab: TabMode) {
    activeTab.value = tab
    if (tab === 'history') {
        screenState.value = 'HISTORY'
    } else {
        screenState.value = 'LOADED'
    }
}

export function loadHistory() {
    activeTab.value = 'history'
    screenState.value = 'HISTORY'
}

export function downloadTemplate() {
    const csv = 'packId,sourceId,status,coveragePct\n'
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'dat001-template.csv'
    a.click()
    URL.revokeObjectURL(url)
}

export function openSource(deepLink: string) {
    // Deep-link to DATA-02/03/04/05
    console.log('Deep-link:', deepLink)
}

export function getCellStatusLabel(status: CellStatus): string {
    const labels: Record<CellStatus, string> = {
        OK: 'Đủ',
        STALE: 'Lỗi thời',
        MISSING: 'Thiếu',
        ERROR: 'Lỗi',
        MISSING_PERIOD: 'Thiếu kỳ',
    }
    return labels[status]
}

export function getCellStatusClass(status: CellStatus): string {
    return `cell-status--${status.toLowerCase()}`
}

export function getPackStatusLabel(status: PackStatus): string {
    const labels: Record<PackStatus, string> = {
        READY: 'Đủ',
        WARNING: 'Cảnh báo',
        MISSING: 'Thiếu',
        ERROR: 'Lỗi',
    }
    return labels[status]
}

export function getCertLabel(status: CertStatus): string {
    return status === 'CERTIFIED' ? 'Đã chốt' : 'Nháp'
}

export function setError(msg: string) {
    screenState.value = 'ERROR'
    errorMessage.value = msg
}

export function setMissingPeriod() {
    screenState.value = 'MISSING_PERIOD'
}

// Expose typed helpers for template
export function tCell(status: CellStatus): string {
    return getCellStatusLabel(status)
}
