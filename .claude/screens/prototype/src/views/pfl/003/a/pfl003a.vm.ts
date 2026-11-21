/**
 * PFL-003.a — Lịch sử vị thế (Position History)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/PFL/003/a/SPEC.md (to be created)
 * DOMAIN: .claude/screens/PFL/003/a/domain/design.md (to be created)
 *
 * Pattern: Pattern C — Financial Period Matrix (KB_UI_UX_REDESIGN §3)
 * Zone: Z-CMD + Z-AUX + Z-WORK + Z-SUB (KPI strip)
 * State: INITIAL → LOADING → LOADED → ERROR
 * Data: MOCK (per KB_UI_UX_REDESIGN)
 */

import {currentLang} from '@/composables/useLanguage'
export {currentLang}

// ============================================================
// LAYER 1: I18N — vi/json keys (pattern PFL003A_{N})
// ============================================================
export const i18n = {
    vi: {
        'PFL003A_1': 'Lịch sử vị thế',
        'PFL003A_10': '1 năm',
        'PFL003A_11': 'YTD',
        'PFL003A_12': 'Chế độ',
        'PFL003A_13': 'Thực tế',
        'PFL003A_14': 'Kế hoạch',
        'PFL003A_15': 'Dự báo',
        'PFL003A_16': 'So sánh với',
        'PFL003A_17': 'Không so sánh',
        'PFL003A_18': 'Kỳ trước',
        'PFL003A_19': 'Cùng kỳ năm trước',
        'PFL003A_2': 'Quay lại',
        'PFL003A_20': 'Xóa bộ lọc',
        'PFL003A_21': 'Không thể tải lịch sử vị thế',
        'PFL003A_22': 'Thử lại',
        'PFL003A_23': 'Chưa có dữ liệu lịch sử',
        'PFL003A_24': 'Chứng khoán',
        'PFL003A_25': 'Trọng số',
        'PFL003A_26': 'Tổng cộng',
        'PFL003A_27': 'Giá trị hiện tại',
        'PFL003A_28': 'Thay đổi',
        'PFL003A_29': 'Thay đổi %',
        'PFL003A_3': 'Danh mục',
        'PFL003A_30': 'Số vị thế',
        'PFL003A_31': 'Lọc kỳ và chế độ dữ liệu',
        'PFL003A_32': 'Tóm tắt KPI lịch sử',
        'PFL003A_33': 'Ma trận lịch sử vị thế',
        'PFL003A_34': 'Chưa phân loại',
        'PFL003A_35': 'Thanh công cụ lịch sử vị thế',
        'PFL003A_36': 'Dữ liệu tham chiếu (MOCK/DERIVED) — chưa phản ánh thực tế. Dùng cho prototype.',
        'PFL003A_4': 'Làm mới',
        'PFL003A_5': 'Xuất CSV',
        'PFL003A_6': 'Kỳ',
        'PFL003A_7': '1 tháng',
        'PFL003A_8': '3 tháng',
        'PFL003A_9': '6 tháng'
    },
    en: {
        'PFL003A_1': 'Position History',
        'PFL003A_10': '1 Year',
        'PFL003A_11': 'YTD',
        'PFL003A_12': 'Mode',
        'PFL003A_13': 'Actual',
        'PFL003A_14': 'Budget',
        'PFL003A_15': 'Forecast',
        'PFL003A_16': 'Compare with',
        'PFL003A_17': 'None',
        'PFL003A_18': 'Previous Period',
        'PFL003A_19': 'Same Period Last Year',
        'PFL003A_2': 'Back',
        'PFL003A_20': 'Clear Filters',
        'PFL003A_21': 'Failed to load position history',
        'PFL003A_22': 'Retry',
        'PFL003A_23': 'No history data available',
        'PFL003A_24': 'Security',
        'PFL003A_25': 'Weight',
        'PFL003A_26': 'Total',
        'PFL003A_27': 'Current Value',
        'PFL003A_28': 'Change',
        'PFL003A_29': 'Change %',
        'PFL003A_3': 'Portfolio',
        'PFL003A_30': 'Positions',
        'PFL003A_31': 'Period and Mode Filter',
        'PFL003A_32': 'History KPI Summary',
        'PFL003A_33': 'Position History Matrix',
        'PFL003A_34': 'Unclassified',
        'PFL003A_35': 'Position History Toolbar',
        'PFL003A_36': 'Reference data (MOCK/DERIVED) — not reflecting reality. For prototype use.',
        'PFL003A_4': 'Refresh',
        'PFL003A_5': 'Export CSV',
        'PFL003A_6': 'Period',
        'PFL003A_7': '1 Month',
        'PFL003A_8': '3 Months',
        'PFL003A_9': '6 Months'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export type Period = '1M' | '3M' | '6M' | '1Y' | 'YTD'
export type Mode = 'ACTUAL' | 'BUDGET' | 'FORECAST'
export type Compare = 'NONE' | 'PREV' | 'YEAR'

export interface PositionHistoryPoint {
    period: string
    marketValue: number
    costBasis: number
    unrealizedGain: number
}

export interface PositionHistoryRow {
    symbol: string
    securityName: string
    sector?: string
    values: Record<string, number>
    weightPct: number
}

export interface HistorySummary {
    totalCurrentValue: number
    totalChange: number
    totalChangePct: number
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
export const MOCK_HISTORY: Record<string, PositionHistoryPoint[]> = {
    'VNM': [
        { period: '2026-04', marketValue: 7800000, costBasis: 8000000, unrealizedGain: -200000 },
        { period: '2026-05', marketValue: 8100000, costBasis: 8000000, unrealizedGain: 100000 },
        { period: '2026-06', marketValue: 7950000, costBasis: 8000000, unrealizedGain: -50000 },
        { period: '2026-07', marketValue: 8200000, costBasis: 8000000, unrealizedGain: 200000 },
        { period: '2026-08', marketValue: 8400000, costBasis: 8000000, unrealizedGain: 400000 },
        { period: '2026-09', marketValue: 8500000, costBasis: 8000000, unrealizedGain: 500000 }
    ],
    'FPT': [
        { period: '2026-04', marketValue: 13000000, costBasis: 13500000, unrealizedGain: -500000 },
        { period: '2026-05', marketValue: 13200000, costBasis: 13500000, unrealizedGain: -300000 },
        { period: '2026-06', marketValue: 13400000, costBasis: 13500000, unrealizedGain: -100000 },
        { period: '2026-07', marketValue: 13600000, costBasis: 13500000, unrealizedGain: 100000 },
        { period: '2026-08', marketValue: 13800000, costBasis: 13500000, unrealizedGain: 300000 },
        { period: '2026-09', marketValue: 13800000, costBasis: 13500000, unrealizedGain: 300000 }
    ],
    'VIC': [
        { period: '2026-04', marketValue: 5800000, costBasis: 6000000, unrealizedGain: -200000 },
        { period: '2026-05', marketValue: 6100000, costBasis: 6000000, unrealizedGain: 100000 },
        { period: '2026-06', marketValue: 5900000, costBasis: 6000000, unrealizedGain: -100000 },
        { period: '2026-07', marketValue: 6050000, costBasis: 6000000, unrealizedGain: 50000 },
        { period: '2026-08', marketValue: 6200000, costBasis: 6000000, unrealizedGain: 200000 },
        { period: '2026-09', marketValue: 6250000, costBasis: 6000000, unrealizedGain: 250000 }
    ],
    'HPG': [
        { period: '2026-04', marketValue: 5500000, costBasis: 5700000, unrealizedGain: -200000 },
        { period: '2026-05', marketValue: 5600000, costBasis: 5700000, unrealizedGain: -100000 },
        { period: '2026-06', marketValue: 5750000, costBasis: 5700000, unrealizedGain: 50000 },
        { period: '2026-07', marketValue: 5650000, costBasis: 5700000, unrealizedGain: -50000 },
        { period: '2026-08', marketValue: 5800000, costBasis: 5700000, unrealizedGain: 100000 },
        { period: '2026-09', marketValue: 5700000, costBasis: 5700000, unrealizedGain: 0 }
    ],
    'MSN': [
        { period: '2026-04', marketValue: 5900000, costBasis: 6000000, unrealizedGain: -100000 },
        { period: '2026-05', marketValue: 5700000, costBasis: 6000000, unrealizedGain: -300000 },
        { period: '2026-06', marketValue: 5800000, costBasis: 6000000, unrealizedGain: -200000 },
        { period: '2026-07', marketValue: 5850000, costBasis: 6000000, unrealizedGain: -150000 },
        { period: '2026-08', marketValue: 5800000, costBasis: 6000000, unrealizedGain: -200000 },
        { period: '2026-09', marketValue: 5760000, costBasis: 6000000, unrealizedGain: -240000 }
    ]
}

export const POSITIONS_META: Record<string, { name: string; sector: string }> = {
    VNM: { name: 'Vinamilk', sector: 'Tiêu dùng' },
    FPT: { name: 'FPT Corp', sector: 'Công nghệ' },
    VIC: { name: 'Vingroup', sector: 'Bất động sản' },
    HPG: { name: 'Hòa Phát', sector: 'Tài chính' },
    MSN: { name: 'Masan Group', sector: 'Tiêu dùng' }
}

// ============================================================
// FORMAT HELPERS
// ============================================================
export function fmtVND(value: number): string {
    return new Intl.NumberFormat('vi-VN').format(value)
}

export function tickerColor(sector?: string): string {
    const colors: Record<string, string> = {
        'Tài chính': '#2563eb',
        'Bất động sản': '#10b981',
        'Tiêu dùng': '#8b5cf6',
        'Công nghệ': '#ec4899',
        'Tiền mặt': '#94a3b8'
    }
    return sector ? (colors[sector] ?? '#64748b') : '#64748b'
}

export function valueClass(value: number): string {
    if (value > 0) return 'delta--positive'
    if (value < 0) return 'delta--negative'
    return 'delta--flat'
}
