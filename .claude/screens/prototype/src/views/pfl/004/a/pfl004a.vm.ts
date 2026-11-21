/**
 * PFL-004.a — Phân tích danh mục (Portfolio Analytics)
 * ViewModel — Logic & State
 *
 * Pattern: Pattern E — Portfolio / Investment Analysis (KB_UI_UX_REDESIGN §5)
 * Zone: Z-CMD + Z-SUB + Z-WORK
 * State: INITIAL → LOADING → LOADED → ERROR
 * Data: MOCK (per KB_UI_UX_REDESIGN)
 */

import {currentLang} from '@/composables/useLanguage'
export {currentLang}

// ============================================================
// LAYER 1: I18N — pattern PFL004A_{N}
// ============================================================
export const i18n = {
    vi: {
        'PFL004A_1': 'Phân tích danh mục',
        'PFL004A_10': 'Lợi nhuận',
        'PFL004A_11': 'Lợi nhuận %',
        'PFL004A_12': 'Biến động',
        'PFL004A_13': 'Volatility',
        'PFL004A_14': 'Phân bổ tài sản',
        'PFL004A_15': 'Theo mã chứng khoán',
        'PFL004A_16': 'Cổ phiếu chính',
        'PFL004A_17': 'Tổ thành danh mục',
        'PFL004A_18': 'Chi tiết các vị thế',
        'PFL004A_19': 'Chứng khoán',
        'PFL004A_2': 'Quay lại',
        'PFL004A_20': 'Trị giá thị trường',
        'PFL004A_21': 'Trọng số',
        'PFL004A_22': 'Giá mua TB',
        'PFL004A_23': 'Lãi/lỗ chưa thực hiện',
        'PFL004A_24': 'Lãi/lỗ %',
        'PFL004A_25': 'Tổng cộng',
        'PFL004A_26': 'Không thể tải phân tích danh mục',
        'PFL004A_27': 'Thử lại',
        'PFL004A_28': 'Chưa có dữ liệu phân tích',
        'PFL004A_29': 'Biểu đồ phân bổ tài sản',
        'PFL004A_3': 'Danh mục',
        'PFL004A_30': 'Bảng tổ thành danh mục',
        'PFL004A_31': 'Tóm tắt KPI danh mục',
        'PFL004A_32': 'Thanh công cụ phân tích danh mục',
        'PFL004A_33': 'Dữ liệu tham chiếu (MOCK/DERIVED) — chưa phản ánh thực tế. Dùng cho prototype.',
        'PFL004A_4': 'Làm mới',
        'PFL004A_5': 'Xuất báo cáo',
        'PFL004A_6': 'Tổng trị giá',
        'PFL004A_7': 'Tổng tài sản',
        'PFL004A_8': 'Tổng lãi/lỗ',
        'PFL004A_9': 'Lãi/lỗ chưa thực hiện'
    },
    en: {
        'PFL004A_1': 'Portfolio Analytics',
        'PFL004A_10': 'Return',
        'PFL004A_11': 'Return %',
        'PFL004A_12': 'Volatility',
        'PFL004A_13': 'Volatility',
        'PFL004A_14': 'Asset Allocation',
        'PFL004A_15': 'By Security',
        'PFL004A_16': 'Primary Asset',
        'PFL004A_17': 'Portfolio Composition',
        'PFL004A_18': 'Position Details',
        'PFL004A_19': 'Security',
        'PFL004A_2': 'Back',
        'PFL004A_20': 'Market Value',
        'PFL004A_21': 'Weight',
        'PFL004A_22': 'Cost Basis',
        'PFL004A_23': 'Unrealized P/L',
        'PFL004A_24': 'P/L %',
        'PFL004A_25': 'Total',
        'PFL004A_26': 'Failed to load portfolio analytics',
        'PFL004A_27': 'Retry',
        'PFL004A_28': 'No analytics data available',
        'PFL004A_29': 'Asset Allocation Chart',
        'PFL004A_3': 'Portfolio',
        'PFL004A_30': 'Portfolio Composition Table',
        'PFL004A_31': 'Portfolio KPI Summary',
        'PFL004A_32': 'Portfolio Analytics Toolbar',
        'PFL004A_33': 'Reference data (MOCK/DERIVED) — not reflecting reality. For prototype use.',
        'PFL004A_4': 'Refresh',
        'PFL004A_5': 'Export Report',
        'PFL004A_6': 'Total Value',
        'PFL004A_7': 'Total Assets',
        'PFL004A_8': 'Total P/L',
        'PFL004A_9': 'Unrealized P/L'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export interface PositionVO {
    symbol: string
    name: string
    sector: string
    quantity: number
    averageCost: number
    costBasis: number
    currentPrice: number
    marketValue: number
    weightPct: number
    unrealizedGain: number
    unrealizedGainPct: number
}

export interface AllocationItem {
    label: string
    pct: number
    color: string
}

// ============================================================
// LAYER 3: MOCK DATA
// ============================================================
export const MOCK_POSITIONS: PositionVO[] = [
    {
        symbol: 'VNM', name: 'Vinamilk', sector: 'Tiêu dùng',
        quantity: 100, averageCost: 80000, costBasis: 8000000, currentPrice: 85000,
        marketValue: 8500000, weightPct: 23.3, unrealizedGain: 500000, unrealizedGainPct: 6.25
    },
    {
        symbol: 'FPT', name: 'FPT Corp', sector: 'Công nghệ',
        quantity: 150, averageCost: 90000, costBasis: 13500000, currentPrice: 92000,
        marketValue: 13800000, weightPct: 37.8, unrealizedGain: 300000, unrealizedGainPct: 2.22
    },
    {
        symbol: 'VIC', name: 'Vingroup', sector: 'Bất động sản',
        quantity: 50, averageCost: 120000, costBasis: 6000000, currentPrice: 125000,
        marketValue: 6250000, weightPct: 17.1, unrealizedGain: 250000, unrealizedGainPct: 4.17
    },
    {
        symbol: 'HPG', name: 'Hòa Phát', sector: 'Tài chính',
        quantity: 200, averageCost: 30000, costBasis: 6000000, currentPrice: 28500,
        marketValue: 5700000, weightPct: 15.6, unrealizedGain: -300000, unrealizedGainPct: -5.0
    },
    {
        symbol: 'MSN', name: 'Masan Group', sector: 'Tiêu dùng',
        quantity: 80, averageCost: 75000, costBasis: 6000000, currentPrice: 72000,
        marketValue: 5760000, weightPct: 15.8, unrealizedGain: -240000, unrealizedGainPct: -4.0
    }
]

export const ALLOCATION_ITEMS: AllocationItem[] = [
    { label: 'Cổ phiếu', pct: 78.2, color: '#2563eb' },
    { label: 'Trái phiếu', pct: 12.5, color: '#10b981' },
    { label: 'Quỹ', pct: 6.3, color: '#8b5cf6' },
    { label: 'Tiền gửi', pct: 3.0, color: '#94a3b8' }
]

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
