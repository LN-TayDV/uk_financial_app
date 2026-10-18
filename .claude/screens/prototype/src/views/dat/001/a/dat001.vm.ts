import {currentLang} from '@/composables/useLanguage'

/**
 * DAT001 — Data Status Matrix
 * ViewModel — Logic & State
 * Data Source: .claude/screens/DAT/001/a/
 */
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'DAT001_1': 'Kỳ phân tích',
        'DAT001_2': 'Dải (tab Lịch sử)',
        'DAT001_3': 'Ma trận pack×source',
        'DAT001_4': '% pack Đủ',
        'DAT001_5': 'Việc cần làm',
        'DAT001_6': 'Nháp / Đã chốt',
        'DAT001_7': 'Đủ / Thiếu / Lỗi thời / Lỗi / Thiếu kỳ',
        'DAT001_8': 'Lịch sử đa kỳ',
        'DAT001_9': 'Làm mới ma trận',
        'DAT001_10': 'Nạp / mở nguồn',
        'DAT001_11': 'Nạp lịch sử',
        'DAT001_12': 'Publish nháp tổng',
        'DAT001_13': 'Chốt số kỳ',
        'DAT001_14': 'Tải bộ mẫu',
        'DAT001_15': 'Chưa cấu hình SYS',
        'DAT001_16': 'Chưa có dữ liệu kỳ này',
        'DAT001_17': 'Lỗi thời ô',
        'DAT001_18': 'Kỳ hiện tại'
    },
    en: {
        'DAT001_1': 'Analysis Period',
        'DAT001_2': 'Range (History tab)',
        'DAT001_3': 'Matrix pack×source',
        'DAT001_4': '% pack Complete',
        'DAT001_5': 'To Do',
        'DAT001_6': 'Draft / Locked',
        'DAT001_7': 'Complete / Missing / Stale / Error / Missing Period',
        'DAT001_8': 'Multi-period History',
        'DAT001_9': 'Refresh Matrix',
        'DAT001_10': 'Load / Open Source',
        'DAT001_11': 'Load History',
        'DAT001_12': 'Publish Draft Summary',
        'DAT001_13': 'Lock Period Count',
        'DAT001_14': 'Download Template',
        'DAT001_15': 'SYS not configured',
        'DAT001_16': 'No data for this period',
        'DAT001_17': 'Stale Cell',
        'DAT001_18': 'Current Period'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export interface MatrixCell {
    packId: string
    sourceId: string
    status: 'complete' | 'missing' | 'stale' | 'error' | 'missing_period'
    coveragePct: number
}

export interface PeriodData {
    id: string
    label: string
    isCurrent: boolean
    isDraft: boolean
    coverage: number
    todoItems: number
}

export interface MatrixRow {
    packId: string
    packName: string
    cells: MatrixCell[]
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
const packs = [
    {id: 'B01-CDKT', name: 'B01 CDKT'},
    {id: 'B02-KQKD', name: 'B02 KQHĐKD'},
    {id: 'B03-LCTT', name: 'B03 LCTT'},
    {id: 'B04-CSTT', name: 'B04 CSTT'},
    {id: 'CASH-FLOW', name: 'Tiền mặt'},
    {id: 'PORTFOLIO', name: 'Danh mục'}
]

export const sources = [
    {id: 'EXCEL', name: 'Excel Import'},
    {id: 'BANK-FEED', name: 'Bank Feed'},
    {id: 'BROKER', name: 'Broker API'},
    {id: 'MANUAL', name: 'Manual Entry'}
]

const createCells = (): MatrixCell[] => {
    const statuses: MatrixCell['status'][] = ['complete', 'complete', 'complete', 'missing', 'stale']
    return sources.map(s => ({
        packId: '',
        sourceId: s.id,
        status: statuses[Math.floor(Math.random() * 3)],
        coveragePct: Math.floor(Math.random() * 30) + 70
    }))
}

export const periods = ref<PeriodData[]>([
    {id: '2026-Q2', label: '2026-Q2', isCurrent: true, isDraft: true, coverage: 85, todoItems: 3},
    {id: '2026-Q1', label: '2026-Q1', isCurrent: false, isDraft: false, coverage: 100, todoItems: 0},
    {id: '2025-Q4', label: '2025-Q4', isCurrent: false, isDraft: false, coverage: 100, todoItems: 0},
    {id: '2025-Q3', label: '2025-Q3', isCurrent: false, isDraft: false, coverage: 95, todoItems: 1}
])

export const matrixRows = computed<MatrixRow[]>(() => {
    return packs.map(pack => {
        const cells = createCells().map(cell => ({...cell, packId: pack.id}))
        return {packId: pack.id, packName: pack.name, cells}
    })
})

export const selectedPeriod = ref(periods.value[0])

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const loading = ref(false)
export const error = ref(false)
export const activeTab = ref<'matrix' | 'history'>('matrix')

export async function loadData() {
    loading.value = true
    error.value = false
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function refreshMatrix() {
    loadData()
}

export function openSource() {
    activeTab.value = 'matrix'
    loadData()
}

export function loadHistory() {
    activeTab.value = 'history'
    loadData()
}

export function publishDraft() {
    loadData()
    alert('Đã publish nháp tổng hợp')
}

export function lockPeriodCount() {
    loadData()
    alert('Đã chốt số kỳ')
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

export function setTab(tab: 'matrix' | 'history') {
    activeTab.value = tab
}

export function selectPeriod(period: PeriodData) {
    selectedPeriod.value = period
    loadData()
}

// Helper
export function getStatusColor(status: MatrixCell['status']): string {
    switch (status) {
        case 'complete':
            return 'var(--success)'
        case 'missing':
            return 'var(--danger)'
        case 'stale':
            return 'var(--warning)'
        case 'error':
            return 'var(--danger)'
        case 'missing_period':
            return 'var(--text-light)'
        default:
            return 'var(--border)'
    }
}

export function getStatusLabel(status: MatrixCell['status']): string {
    switch (status) {
        case 'complete':
            return t('DAT001_7').split(' / ')[0]
        case 'missing':
            return t('DAT001_7').split(' / ')[1]
        case 'stale':
            return t('DAT001_7').split(' / ')[2]
        case 'error':
            return t('DAT001_7').split(' / ')[3]
        case 'missing_period':
            return t('DAT001_7').split(' / ')[4]
        default:
            return status
    }
}


import {navigateToChild} from '@/composables/useNavigationContext'

export function goToMetrics() {
    navigateToChild('DAT200A', {})
}

export function goToReference() {
    navigateToChild('DAT201A', {})
}

export function goToFormulas() {
    navigateToChild('DAT202A', {})
}

export function goToDataSources() {
    navigateToChild('DAT101A', {})
}

export function goToDataMapping() {
    navigateToChild('DAT102A', {})
}

export function goToStaleData() {
    navigateToChild('DAT103A', {})
}

export function goToHistoryImport() {
    navigateToChild('DAT006A', {})
}

export function goToBCTC() {
    navigateToChild('DAT002A', {})
}
