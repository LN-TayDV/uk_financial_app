/**
 * SYS105 — Kỳ phân tích & báo cáo (Analysis & Reporting Period)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/SYS/105/a/sys-105.html
 *
 * Wireframe-draft screen (Draft status, Wire SPEC §4 + placeholder).
 * No i18nData / DomainDataSource script in source — keys derived from visible text.
 *
 * Wire content is stored as structured lines (Vue condenses template whitespace,
 * which would destroy the pre-wrap ASCII layout of the HTML mock).
 */
import { ref } from 'vue'

// ============================================================
// LAYER 1: I18N (derived from visible text — source has no i18nData)
// ============================================================
export const i18n = {
    vi: {
        'SYS105_1': 'SYS-105',
        'SYS105_2': 'SYS-105 — Kỳ phân tích & báo cáo',
        'SYS105_3': 'Draft',
        'SYS105_4': 'Xuất Excel',
        'SYS105_5': 'Làm mới',
        'SYS105_6': 'Wire — SPEC §4',
        'SYS105_7': 'HTML mẫu — thiết kế chi tiết',
        'SYS105_8': 'Cần triển khai đầy đủ theo wire + entity/domain/i18n định nghĩa trong thư mục này',
        'SYS105_9': 'Từ ngày',
        'SYS105_10': 'Đến ngày'
    },
    en: {
        'SYS105_1': 'SYS-105',
        'SYS105_2': 'SYS-105 — Analysis & Reporting Period',
        'SYS105_3': 'Draft',
        'SYS105_4': 'Export Excel',
        'SYS105_5': 'Refresh',
        'SYS105_6': 'Wire — SPEC §4',
        'SYS105_7': 'HTML sample — detailed design',
        'SYS105_8': 'Needs full implementation per wire + entity/domain/i18n defined in this folder',
        'SYS105_9': 'From date',
        'SYS105_10': 'To date'
    }
}

const currentLang = ref<'vi' | 'en'>('vi')

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: MOCK DATA
// ============================================================
export interface WireSegment {
    text: string
    mark?: boolean
}

/** Wire block content (SPEC §4) — one entry per visual line */
export const wireLines: WireSegment[][] = [
    [{ text: '-- Kỳ phân tích & báo cáo' }],
    [{ text: '----------------------------------------------------------' }],
    [{ text: '- Kỳ hiện tại *:' }],
    [{ text: '2026-Q2 ▼', mark: true }],
    [{ text: 'Trạng thái:' }],
    [{ text: 'Có BCTC / Thiếu / Stale', mark: true }],
    [{ text: '(readonly) -' }],
    [{ text: '- Hạn nộp BCTC năm (nhắc lịch, tuỳ chọn):' }],
    [{ text: '__/__/____', mark: true }],
    [{ text: '-' }],
    [{ text: '-' }],
    [{ text: 'Lưu', mark: true }],
    [{ text: 'Hủy', mark: true }],
    [{ text: '-' }],
    [{ text: '------------------------------------------------------------------------------------' }]
]

/** Placeholder KPI strip labels (values intentionally empty '—') */
export const kpis = [
    { label: 'KPI 1', value: '—' },
    { label: 'KPI 2', value: '—' },
    { label: 'KPI 3', value: '—' }
]

// ============================================================
// STATE & ACTIONS
// ============================================================
export const dateFrom = ref('')
export const dateTo = ref('')

export function exportExcel() {
    console.log('[Mock] SYS105 export Excel')
}

export function refresh() {
    console.log('[Mock] SYS105 refresh')
}
