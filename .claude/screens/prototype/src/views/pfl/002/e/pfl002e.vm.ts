/**
 * PFL-002.e — Chi tiết vị thế (Page)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/PFL/002/e/SPEC.md
 * DOMAIN: .claude/screens/PFL/002/e/domain/design.md
 *
 * Pattern: Page-level detail screen (child of PFL-002c)
 * State: INITIAL → LOADING → LOADED → ERROR
 */

import {ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// DOMAIN TYPES
// ============================================================

export type PositionVO = {
    positionId: string
    portfolioId: string
    securityId: string
    symbol: string
    name: string
    quantity: number
    averageCost: number
    costBasis: number
    currentPrice: number
    marketValue: number
    unrealizedGain: number
    unrealizedGainPct: number
    openedAt: string
    updatedAt: string
}

export type TransactionVO = {
    id: string
    portfolioId: string
    securityId?: string
    symbol?: string
    type: 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW'
    quantity?: number
    executedPrice?: number
    executedValue?: number
    brokerFee?: number
    realizedGain?: number
    dividendAmount?: number
    status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'
    executedAt: string
    createdAt: string
}

// ============================================================
// MOCK DATA (per domain/design.md)
// ============================================================

export const positions = ref<PositionVO[]>([
    {
        positionId: 'POS-001', portfolioId: 'pf-001', securityId: 'SEC-VNM',
        symbol: 'VNM', name: 'Vinamilk', quantity: 100, averageCost: 80000,
        costBasis: 8000000, currentPrice: 85000, marketValue: 8500000,
        unrealizedGain: 500000, unrealizedGainPct: 6.25,
        openedAt: '2026-08-01', updatedAt: '2026-09-19'
    },
    {
        positionId: 'POS-002', portfolioId: 'pf-001', securityId: 'SEC-HPG',
        symbol: 'HPG', name: 'Hòa Phát', quantity: 200, averageCost: 30000,
        costBasis: 6000000, currentPrice: 28500, marketValue: 5700000,
        unrealizedGain: -300000, unrealizedGainPct: -5.0,
        openedAt: '2026-07-15', updatedAt: '2026-09-20'
    },
    {
        positionId: 'POS-003', portfolioId: 'pf-001', securityId: 'SEC-VIC',
        symbol: 'VIC', name: 'Vingroup', quantity: 50, averageCost: 120000,
        costBasis: 6000000, currentPrice: 125000, marketValue: 6250000,
        unrealizedGain: 250000, unrealizedGainPct: 4.17,
        openedAt: '2026-06-10', updatedAt: '2026-09-21'
    },
    {
        positionId: 'POS-004', portfolioId: 'pf-001', securityId: 'SEC-FPT',
        symbol: 'FPT', name: 'FPT Software', quantity: 150, averageCost: 90000,
        costBasis: 13500000, currentPrice: 92000, marketValue: 13800000,
        unrealizedGain: 300000, unrealizedGainPct: 2.22,
        openedAt: '2026-05-20', updatedAt: '2026-09-22'
    },
    {
        positionId: 'POS-005', portfolioId: 'pf-001', securityId: 'SEC-MSN',
        symbol: 'MSN', name: 'Masan Group', quantity: 80, averageCost: 75000,
        costBasis: 6000000, currentPrice: 72000, marketValue: 5760000,
        unrealizedGain: -240000, unrealizedGainPct: -4.0,
        openedAt: '2026-04-05', updatedAt: '2026-09-23'
    }
])

export const allTransactions: TransactionVO[] = [
    {id: 'TXN-001', portfolioId: 'pf-001', securityId: 'SEC-VNM', symbol: 'VNM', type: 'BUY', quantity: 100, executedPrice: 85000, executedValue: 8500000, brokerFee: 85000, status: 'COMPLETED', executedAt: '2026-09-19T09:30:00Z', createdAt: '2026-09-19T09:30:00Z'},
    {id: 'TXN-002', portfolioId: 'pf-001', securityId: 'SEC-VNM', symbol: 'VNM', type: 'SELL', quantity: 50, executedPrice: 90000, executedValue: 4500000, brokerFee: 45000, realizedGain: 250000, status: 'COMPLETED', executedAt: '2026-09-20T10:15:00Z', createdAt: '2026-09-20T10:15:00Z'},
    {id: 'TXN-003', portfolioId: 'pf-001', securityId: 'SEC-VNM', symbol: 'VNM', type: 'DIVIDEND', dividendAmount: 1200000, status: 'COMPLETED', executedAt: '2026-09-21T08:00:00Z', createdAt: '2026-09-21T08:00:00Z'},
    {id: 'TXN-004', portfolioId: 'pf-001', securityId: 'SEC-HPG', symbol: 'HPG', type: 'BUY', quantity: 200, executedPrice: 28500, executedValue: 5700000, brokerFee: 57000, status: 'COMPLETED', executedAt: '2026-09-15T11:00:00Z', createdAt: '2026-09-15T11:00:00Z'},
    {id: 'TXN-005', portfolioId: 'pf-001', securityId: 'SEC-VIC', symbol: 'VIC', type: 'BUY', quantity: 50, executedPrice: 125000, executedValue: 6250000, brokerFee: 62500, status: 'COMPLETED', executedAt: '2026-09-21T08:00:00Z', createdAt: '2026-09-21T08:00:00Z'},
    {id: 'TXN-006', portfolioId: 'pf-001', securityId: 'SEC-FPT', symbol: 'FPT', type: 'BUY', quantity: 150, executedPrice: 92000, executedValue: 13800000, brokerFee: 138000, status: 'COMPLETED', executedAt: '2026-09-22T11:00:00Z', createdAt: '2026-09-22T11:00:00Z'},
]

// ============================================================
// STATE
// ============================================================

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const position = ref<PositionVO | null>(null)
export const positionTxns = ref<TransactionVO[]>([])
export const errorMessage = ref('')
export const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

// ============================================================
// PURE FUNCTIONS
// ============================================================

export function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => { toast.value = null }, 4000)
}

export function fmtMoney(value: number): string {
    return new Intl.NumberFormat('vi-VN').format(value) + ' đ'
}

export function formatQuantity(qty: number): string {
    return qty.toLocaleString('vi-VN')
}

export function formatDate(iso: string): string {
    return iso.substring(0, 10).split('-').reverse().join('/')
}

export function typeLabel(type: string): string {
    const labels: Record<string, string> = {
        BUY: 'Mua', SELL: 'Bán', DIVIDEND: 'Cổ tức', FEE: 'Phí', DEPOSIT: 'Nạp tiền', WITHDRAW: 'Rút tiền'
    }
    return labels[type] || type
}

export function statusBadgeClass(status: string): string {
    return 'badge--' + status.toLowerCase()
}

export function statusLabel(status: string): string {
    const labels: Record<string, string> = {
        PENDING: 'Chờ khớp', COMPLETED: 'Đã khớp', FAILED: 'Thất bại', CANCELLED: 'Đã hủy'
    }
    return labels[status] || status
}

// ============================================================
// LOAD LOGIC
// ============================================================

export function loadPosition(positionId: string, portfolioId: string): void {
    screenState.value = 'LOADING'
    position.value = null
    positionTxns.value = []
    errorMessage.value = ''
    const pos = positions.value.find(p => p.positionId === positionId && p.portfolioId === portfolioId)
    if (pos) {
        position.value = pos
        positionTxns.value = allTransactions.filter(tx =>
            tx.symbol === pos.symbol && tx.portfolioId === portfolioId
        )
        screenState.value = 'LOADED'
    } else {
        screenState.value = 'ERROR'
        errorMessage.value = 'Không tìm thấy vị thế'
    }
}

export function deletePosition(positionId: string) {
    const idx = positions.value.findIndex(p => p.positionId === positionId)
    if (idx === -1) return
    const removed = positions.value[idx]
    positions.value = positions.value.filter(p => p.positionId !== positionId)
    showToast('Đã xóa vị thế ' + (removed?.symbol || positionId), 'success')
}

// ============================================================
// LAYER 1: I18N — vi/en keys (pattern PFL002E_{N}) — per hard rule {SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}
// ============================================================

export const i18n = {
    vi: {
        'PFL002E_1': 'Chi tiết vị thế',
        'PFL002E_10': 'Giá trị thị trường',
        'PFL002E_11': 'Lãi/lỗ chưa thực hiện',
        'PFL002E_12': '% lãi/lỗ',
        'PFL002E_13': 'Ngày mở',
        'PFL002E_14': 'Sửa vị thế',
        'PFL002E_15': 'Xóa vị thế',
        'PFL002E_16': 'Lịch sử giao dịch',
        'PFL002E_17': 'Ngày',
        'PFL002E_18': 'Loại',
        'PFL002E_19': 'Số lượng',
        'PFL002E_2': 'Quay lại',
        'PFL002E_20': 'Giá',
        'PFL002E_21': 'Giá trị',
        'PFL002E_22': 'Trạng thái',
        'PFL002E_23': 'Không có giao dịch',
        'PFL002E_24': 'Đang tải...',
        'PFL002E_25': 'Màn hình PFL-002e — Chi tiết vị thế',
        'PFL002E_26': 'Quay lại danh sách vị thế',
        'PFL002E_27': 'Tổng quan vị thế',
        'PFL002E_28': 'Bảng lịch sử giao dịch',
        'PFL002E_29': 'Chế độ xem vị thế',
        'PFL002E_3': 'Thông tin vị thế',
        'PFL002E_4': 'Mã CK',
        'PFL002E_5': 'Tên CK',
        'PFL002E_6': 'Số lượng',
        'PFL002E_7': 'Giá mua TB',
        'PFL002E_8': 'Tổng giá mua',
        'PFL002E_9': 'Giá hiện tại'
    },
    en: {
        'PFL002E_1': 'Position Detail',
        'PFL002E_10': 'Market Value',
        'PFL002E_11': 'Unrealized Gain/Loss',
        'PFL002E_12': 'Gain/Loss %',
        'PFL002E_13': 'Opened Date',
        'PFL002E_14': 'Edit Position',
        'PFL002E_15': 'Delete Position',
        'PFL002E_16': 'Transaction History',
        'PFL002E_17': 'Date',
        'PFL002E_18': 'Type',
        'PFL002E_19': 'Quantity',
        'PFL002E_2': 'Back',
        'PFL002E_20': 'Price',
        'PFL002E_21': 'Value',
        'PFL002E_22': 'Status',
        'PFL002E_23': 'No transactions',
        'PFL002E_24': 'Loading...',
        'PFL002E_25': 'PFL-002e — Position Detail',
        'PFL002E_26': 'Back to positions list',
        'PFL002E_27': 'Position Summary',
        'PFL002E_28': 'Transaction History Table',
        'PFL002E_29': 'Position View Tabs',
        'PFL002E_3': 'Position Information',
        'PFL002E_4': 'Security Code',
        'PFL002E_5': 'Security Name',
        'PFL002E_6': 'Quantity',
        'PFL002E_7': 'Average Cost',
        'PFL002E_8': 'Total Cost',
        'PFL002E_9': 'Current Price'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}
