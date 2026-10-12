/**
 * SYS107 — Ngôn ngữ & định dạng (Language & Formatting)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/SYS/107/a/sys-107.html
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
        'SYS107_1': 'SYS-107',
        'SYS107_2': 'SYS-107 — Ngôn ngữ & định dạng',
        'SYS107_3': 'Draft',
        'SYS107_4': 'Xuất Excel',
        'SYS107_5': 'Làm mới',
        'SYS107_6': 'Wire — SPEC §4',
        'SYS107_7': 'HTML mẫu — thiết kế chi tiết',
        'SYS107_8': 'Cần triển khai đầy đủ theo wire + entity/domain/i18n định nghĩa trong thư mục này',
        'SYS107_9': 'Từ ngày',
        'SYS107_10': 'Đến ngày'
    },
    en: {
        'SYS107_1': 'SYS-107',
        'SYS107_2': 'SYS-107 — Language & Formatting',
        'SYS107_3': 'Draft',
        'SYS107_4': 'Export Excel',
        'SYS107_5': 'Refresh',
        'SYS107_6': 'Wire — SPEC §4',
        'SYS107_7': 'HTML sample — detailed design',
        'SYS107_8': 'Needs full implementation per wire + entity/domain/i18n defined in this folder',
        'SYS107_9': 'From date',
        'SYS107_10': 'To date'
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
    [{ text: '-- Ngôn ngữ & định dạng' }],
    [{ text: '-------------------------------------------------------------' }],
    [{ text: '- Ngôn ngữ: Tiếng Việt (readonly MVP) -' }],
    [{ text: '- Định dạng ngày: dd/MM/yyyy (readonly) -' }],
    [{ text: '- Định dạng tiền: #.### ₫ (readonly) -' }],
    [{ text: '- Đơn vị tiền mặc định:' }],
    [{ text: 'VND ▼', mark: true }],
    [{ text: '-' }],
    [{ text: '-' }],
    [{ text: 'Lưu', mark: true }],
    [{ text: 'Hủy', mark: true }],
    [{ text: '-' }],
    [{ text: '--------------------------------------------------------------------------------------' }]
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
    console.log('[Mock] SYS107 export Excel')
}

export function refresh() {
    console.log('[Mock] SYS107 refresh')
}
