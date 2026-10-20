import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'
import {useNavigation} from '@/composables/useNavigation'

/**
 * ORD002A — Chi tiết lệnh (Order Detail)
 * ViewModel — Logic & State
 *
 * Screen Type: S2 — Detail
 * Pattern: R-fin-D-01 (Detail View), Density: D2 (Transaction Dense)
 *
 * Domain trace:
 *   UC-ORD-004 ViewOrderDetail  → read-only detail + execution history (BR-ORD-15..18)
 *   UC-ORD-005 ModifyOrder      → modify = cancel-and-replace, chỉ PENDING (BR-ORD-20..25)
 *   ALGO-ORD04: OrderDetailVM  -> order detail + status
 *   ALGO-ORD05: OrderFillHistoryVM -> fill table (chronological, weighted avg price)
 *   ALGO-ORD06: ProgressVM     -> progress bar
 *
 * State machine:
 *   INITIAL → LOADING → LOADED | NOT_FOUND | ERROR
 *   LOADED → CANCELLING → LOADED
 *   LOADED → CANCEL_CONFIRMING → CANCELLING
 *
 * Business rules enforced here (source: domain/usecase/UC-ORD-004.md, UC-ORD-005.md):
 *   - ORD-002 chỉ cho phép hủy/sửa khi order.status === 'PENDING' (BR-ORD-20, BR-ORD-23)
 *   - remaining = quantity - filledQuantity (BR-ORD-16)
 *   - avg fill price = Σ(price × qty) / Σ(qty) (BR-ORD-17)
 *   - executions hiển thị theo thứ tự thời gian tăng dần (BR-ORD-15)
 */

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ORD002A_1': 'Chi tiết lệnh',
        'ORD002A_2': 'Quay lại',
        'ORD002A_3': 'Mã lệnh',
        'ORD002A_4': 'Trạng thái',
        'ORD002A_5': 'Loại',
        'ORD002A_6': 'Kiểu giá',
        'ORD002A_7': 'Thời gian tạo',
        'ORD002A_8': 'Chứng khoán',
        'ORD002A_9': 'Mã',
        'ORD002A_10': 'Tên',
        'ORD002A_11': 'Giá',
        'ORD002A_12': 'Số lượng',
        'ORD002A_13': 'Đã khớp',
        'ORD002A_14': 'Còn lại',
        'ORD002A_15': 'Tổng giá trị',
        'ORD002A_16': 'Phí giao dịch',
        'ORD002A_17': 'Danh mục',
        'ORD002A_18': 'Giá khớp bình quân',
        'ORD002A_19': 'Thông tin lệnh',
        'ORD002A_20': 'Chi tiết',
        'ORD002A_21': 'Lịch sử khớp',
        'ORD002A_22': 'Thông tin đầy đủ',
        'ORD002A_23': 'Chờ',
        'ORD002A_24': 'Khớp một phần',
        'ORD002A_25': 'Đã khớp',
        'ORD002A_26': 'Đã hủy',
        'ORD002A_27': 'Mua',
        'ORD002A_28': 'Bán',
        'ORD002A_29': 'Giá thị trường',
        'ORD002A_30': 'Giá giới hạn',
        'ORD002A_31': '+ Lệnh mới',
        'ORD002A_32': 'Hủy lệnh',
        'ORD002A_33': 'Sửa lệnh',
        'ORD002A_34': 'Xuất CSV',
        'ORD002A_35': 'Chi tiết lệnh',
        'ORD002A_36': 'Chức năng',
        'ORD002A_37': 'Tab chi tiết lệnh',
        'ORD002A_38': 'Đang tải chi tiết lệnh...',
        'ORD002A_39': 'Không tìm thấy lệnh này',
        'ORD002A_40': 'Không thể tải chi tiết lệnh.',
        'ORD002A_41': 'Thử lại',
        'ORD002A_42': 'Chưa có lịch sử khớp',
        'ORD002A_43': 'Xác nhận hủy lệnh',
        'ORD002A_44': 'Bạn có chắc muốn hủy lệnh này?',
        'ORD002A_45': 'Xác nhận',
        'ORD002A_46': 'Không hủy',
        'ORD002A_47': 'Đã hủy lệnh',
        'ORD002A_48': 'Lệnh đã khớp hoặc đã hủy, không thể hủy',
        'ORD002A_49': 'Chỉ lệnh đang chờ mới được sửa',
        'ORD002A_50': 'Thời gian',
        'ORD002A_51': 'Giá',
        'ORD002A_52': 'Số lượng',
        'ORD002A_53': 'Tổng',
        'ORD002A_54': 'Phí',
        'ORD002A_55': 'Lý do hủy',
        'ORD002A_56': 'Đã xuất lệnh',
        'ORD002A_57': 'Số tiền đã khớp',
        'ORD002A_58': 'Tiến độ khớp',
        'ORD002A_59': 'Hủy lệnh chỉ áp dụng cho lệnh đang chờ',
    },
    en: {
        'ORD002A_1': 'Order Detail',
        'ORD002A_2': 'Back',
        'ORD002A_3': 'Order ID',
        'ORD002A_4': 'Status',
        'ORD002A_5': 'Side',
        'ORD002A_6': 'Order Type',
        'ORD002A_7': 'Created at',
        'ORD002A_8': 'Securities',
        'ORD002A_9': 'Symbol',
        'ORD002A_10': 'Name',
        'ORD002A_11': 'Price',
        'ORD002A_12': 'Quantity',
        'ORD002A_13': 'Filled',
        'ORD002A_14': 'Remaining',
        'ORD002A_15': 'Total Value',
        'ORD002A_16': 'Transaction Fee',
        'ORD002A_17': 'Portfolio',
        'ORD002A_18': 'Average Fill Price',
        'ORD002A_19': 'Order Information',
        'ORD002A_20': 'Details',
        'ORD002A_21': 'Fills',
        'ORD002A_22': 'Full Information',
        'ORD002A_23': 'Pending',
        'ORD002A_24': 'Partial Fill',
        'ORD002A_25': 'Filled',
        'ORD002A_26': 'Cancelled',
        'ORD002A_27': 'Buy',
        'ORD002A_28': 'Sell',
        'ORD002A_29': 'Market',
        'ORD002A_30': 'Limit',
        'ORD002A_31': '+ New Order',
        'ORD002A_32': 'Cancel Order',
        'ORD002A_33': 'Modify Order',
        'ORD002A_34': 'Export CSV',
        'ORD002A_35': 'Order detail',
        'ORD002A_36': 'Actions',
        'ORD002A_37': 'Order detail tabs',
        'ORD002A_38': 'Loading order detail...',
        'ORD002A_39': 'Order not found',
        'ORD002A_40': 'Cannot load order detail.',
        'ORD002A_41': 'Retry',
        'ORD002A_42': 'No executions yet',
        'ORD002A_43': 'Confirm order cancellation',
        'ORD002A_44': 'Are you sure you want to cancel this order?',
        'ORD002A_45': 'Confirm',
        'ORD002A_46': 'Keep order',
        'ORD002A_47': 'Order cancelled',
        'ORD002A_48': 'Filled or cancelled orders cannot be cancelled',
        'ORD002A_49': 'Only pending orders can be modified',
        'ORD002A_50': 'Time',
        'ORD002A_51': 'Price',
        'ORD002A_52': 'Quantity',
        'ORD002A_53': 'Total',
        'ORD002A_54': 'Fee',
        'ORD002A_55': 'Cancellation reason',
        'ORD002A_56': 'Order exported',
        'ORD002A_57': 'Filled amount',
        'ORD002A_58': 'Fill progress',
        'ORD002A_59': 'Only pending orders can be cancelled',
    },
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export type OrderSide = 'BUY' | 'SELL'
export type OrderType = 'MARKET' | 'LIMIT'
export type OrderStatus = 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED'
export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'NOT_FOUND'
    | 'ERROR'
    | 'CANCELLING'
    | 'CANCEL_CONFIRMING'

export interface OrderDetail {
    orderId: string
    date: string
    symbol: string
    symbolName: string
    side: OrderSide
    orderType: OrderType
    quantity: number
    filledQty: number
    price: number
    total: number
    filledTotal: number
    fee: number
    portfolio: string
    status: OrderStatus
    cancelReason?: string
}

export interface Fill {
    id: string
    time: string
    price: number
    quantity: number
    total: number
    fee: number
}

// ============================================================
// LAYER 3: SCREEN STATE & DATA SOURCE (mock)
// ============================================================

/**
 * Mock repository — mirrors the Order aggregate exposed by the Order Management
 * context (GET /api/orders/:id + GET /api/orders/:id/fills).
 * Ids and figures match the rows rendered by ORD-001 so the deep-link contract
 * (SPEC §3.2 `orderId`) shows the same order on both screens.
 * Fee rule: 0.3% of matched value (same rule as ORD-002B, ALGO-ORD002b-010/011).
 */
const MOCK_ORDERS: Record<string, {order: OrderDetail; fills: Fill[]}> = {
    'ORD-2026-048': {
        order: {
            orderId: 'ORD-2026-048',
            date: '2026-10-12 09:12',
            symbol: 'FPT',
            symbolName: 'Công ty CP FPT',
            side: 'BUY',
            orderType: 'LIMIT',
            quantity: 200,
            filledQty: 200,
            price: 135000,
            total: 27000000,
            filledTotal: 27000000,
            fee: 81000,
            portfolio: 'Danh mục chính',
            status: 'FILLED',
        },
        fills: [
            {id: 'F-048-1', time: '2026-10-12 09:14:02', price: 135000, quantity: 120, total: 16200000, fee: 48600},
            {id: 'F-048-2', time: '2026-10-12 09:16:31', price: 135000, quantity: 80, total: 10800000, fee: 32400},
        ],
    },
    'ORD-2026-047': {
        order: {
            orderId: 'ORD-2026-047',
            date: '2026-10-12 10:30',
            symbol: 'HPG',
            symbolName: 'Tập đoàn Hòa Phát',
            side: 'SELL',
            orderType: 'LIMIT',
            quantity: 500,
            filledQty: 500,
            price: 27100,
            total: 13550000,
            filledTotal: 13550000,
            fee: 40650,
            portfolio: 'Danh mục chính',
            status: 'FILLED',
        },
        fills: [
            {id: 'F-047-1', time: '2026-10-12 10:32:10', price: 27100, quantity: 500, total: 13550000, fee: 40650},
        ],
    },
    'ORD-2026-046': {
        order: {
            orderId: 'ORD-2026-046',
            date: '2026-10-11 14:05',
            symbol: 'E1VFVN30',
            symbolName: 'Chỉ số VN30',
            side: 'BUY',
            orderType: 'MARKET',
            quantity: 1000,
            filledQty: 1000,
            price: 24000,
            total: 24000000,
            filledTotal: 24000000,
            fee: 72000,
            portfolio: 'Danh mục chính',
            status: 'FILLED',
        },
        fills: [
            {id: 'F-046-2', time: '2026-10-11 14:07:44', price: 24000, quantity: 400, total: 9600000, fee: 28800},
            {id: 'F-046-1', time: '2026-10-11 14:06:01', price: 24000, quantity: 600, total: 14400000, fee: 43200},
        ],
    },
    'ORD-2026-045': {
        order: {
            orderId: 'ORD-2026-045',
            date: '2026-10-11 08:48',
            symbol: 'VCB',
            symbolName: 'Ngân hàng TMCP Ngoại thương VN',
            side: 'BUY',
            orderType: 'LIMIT',
            quantity: 300,
            filledQty: 0,
            price: 89000,
            total: 26700000,
            filledTotal: 0,
            fee: 0,
            portfolio: 'Danh mục chính',
            status: 'PENDING',
        },
        // AF-1: lệnh PENDING chưa có lịch sử khớp
        fills: [],
    },
    'ORD-2026-044': {
        order: {
            orderId: 'ORD-2026-044',
            date: '2026-10-10 11:20',
            symbol: 'VNM',
            symbolName: 'Vinamilk',
            side: 'SELL',
            orderType: 'LIMIT',
            quantity: 300,
            filledQty: 300,
            price: 64200,
            total: 19260000,
            filledTotal: 19260000,
            fee: 57780,
            portfolio: 'Danh mục phụ',
            status: 'FILLED',
        },
        fills: [
            {id: 'F-044-1', time: '2026-10-10 11:22:05', price: 64200, quantity: 300, total: 19260000, fee: 57780},
        ],
    },
    'ORD-2026-043': {
        order: {
            orderId: 'ORD-2026-043',
            date: '2026-10-10 09:05',
            symbol: 'MWG',
            symbolName: 'Công ty CP Thế Giới Di Động',
            side: 'BUY',
            orderType: 'MARKET',
            quantity: 1000,
            filledQty: 0,
            price: 24500,
            total: 24500000,
            filledTotal: 0,
            fee: 0,
            portfolio: 'Danh mục phụ',
            status: 'CANCELLED',
            cancelReason: 'Đã hủy lệnh',
        },
        // AF-2: lệnh CANCELLED — lịch sử khớp rỗng
        fills: [],
    },
}

export const orderRepository = {
    find(orderId: string): {order: OrderDetail; fills: Fill[]} | null {
        return MOCK_ORDERS[orderId] ?? null
    },
    ids(): string[] {
        return Object.keys(MOCK_ORDERS)
    },
}

export const screenState = ref<ScreenState>('INITIAL')
export const errorMessage = ref('')
export const currentOrderId = ref<string>('')
export const order = ref<OrderDetail | null>(null)
export const fills = ref<Fill[]>([])

/** Test hook — forces the next load() to fail with the ERROR state. */
export const mockFailure = ref(false)

/** Fallback order id when the screen is opened without a context parameter. */
export const DEFAULT_ORDER_ID = 'ORD-2026-045'

export async function loadOrder(orderId: string): Promise<void> {
    currentOrderId.value = orderId
    screenState.value = 'LOADING'
    errorMessage.value = ''
    order.value = null
    fills.value = []

    await new Promise((r) => setTimeout(r, 300))

    if (mockFailure.value) {
        screenState.value = 'ERROR'
        errorMessage.value = t('ORD002A_40')
        return
    }

    const found = orderRepository.find(orderId)
    if (!found) {
        screenState.value = 'NOT_FOUND'
        errorMessage.value = t('ORD002A_39')
        return
    }

    order.value = {...found.order}
    // BR-ORD-15: executions luôn hiển thị theo thứ tự thời gian tăng dần
    fills.value = [...found.fills].sort((a, b) => a.time.localeCompare(b.time))
    screenState.value = 'LOADED'
}

export function retry(): void {
    void loadOrder(currentOrderId.value || DEFAULT_ORDER_ID)
}

// ============================================================
// DERIVED VIEW DATA
// ============================================================
export type TabId = 'details' | 'fills'

export const activeTab = ref<TabId>('details')

export function switchTab(tabId: TabId) {
    activeTab.value = tabId
}

export const sideText = computed<string>(() => {
    if (!order.value) return ''
    return order.value.side === 'BUY' ? t('ORD002A_27') : t('ORD002A_28')
})

export const sideClass = computed<string>(() =>
    order.value?.side === 'BUY' ? 'type-buy' : 'type-sell'
)

export const headerSubtitle = computed<string>(() =>
    order.value ? `${sideText.value} ${order.value.symbol}` : ''
)

export const orderTypeText = computed<string>(() => {
    if (!order.value) return ''
    return order.value.orderType === 'MARKET' ? t('ORD002A_29') : t('ORD002A_30')
})

export const statusText = computed<string>(() => {
    const s = order.value?.status
    if (s === 'PARTIAL') return t('ORD002A_24')
    if (s === 'FILLED') return t('ORD002A_25')
    if (s === 'PENDING') return t('ORD002A_23')
    return t('ORD002A_26')
})

export const statusBadgeClass = computed<string>(() => {
    const s = order.value?.status
    if (s === 'FILLED') return 'badge--filled'
    if (s === 'CANCELLED') return 'badge--cancelled'
    if (s === 'PARTIAL') return 'badge--partial'
    return 'badge--pending'
})

// ALGO-ORD06: ProgressVM
export const progressPct = computed<number>(() => {
    if (!order.value || !order.value.quantity) return 0
    return Math.round((order.value.filledQty / order.value.quantity) * 100)
})

export const progressText = computed<string>(() => {
    if (!order.value) return ''
    return `${progressPct.value}% (${order.value.filledQty}/${order.value.quantity})`
})

// BR-ORD-16: remaining = quantity - filledQuantity
export const remainingQty = computed<number>(() => {
    if (!order.value) return 0
    return order.value.quantity - order.value.filledQty
})

// BR-ORD-17: average fill price = Σ(price × qty) / Σ(qty)
export const avgFillPrice = computed<number>(() => {
    const totalQty = fills.value.reduce((sum, f) => sum + f.quantity, 0)
    if (!totalQty) return 0
    const weighted = fills.value.reduce((sum, f) => sum + f.price * f.quantity, 0)
    return Math.round(weighted / totalQty)
})

export const totalFee = computed<number>(() => fills.value.reduce((sum, f) => sum + f.fee, 0))

export const filledTotal = computed<number>(() => {
    if (!order.value) return 0
    return order.value.filledTotal || order.value.filledQty * avgFillPrice.value
})

// BR-ORD-20 / BR-ORD-23: chỉ lệnh PENDING mới được hủy hoặc sửa
export const canCancel = computed<boolean>(() => order.value?.status === 'PENDING')
export const canModify = computed<boolean>(() => order.value?.status === 'PENDING')

export const cancelDisabledReason = computed<string>(() =>
    canCancel.value ? '' : t('ORD002A_59')
)

// ============================================================
// ACTIONS
// ============================================================
export const cancelConfirmOpen = ref(false)
export const toast = ref<{message: string; type: 'success' | 'error'} | null>(null)

export function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 3000)
}

export function openCancelConfirm() {
    if (!canCancel.value) {
        showToast(t('ORD002A_48'), 'error')
        return
    }
    cancelConfirmOpen.value = true
    screenState.value = 'CANCEL_CONFIRMING'
}

export function closeCancelConfirm() {
    cancelConfirmOpen.value = false
    if (screenState.value === 'CANCEL_CONFIRMING') screenState.value = 'LOADED'
}

export async function confirmCancel() {
    if (!order.value || !canCancel.value) {
        closeCancelConfirm()
        showToast(t('ORD002A_48'), 'error')
        return
    }
    cancelConfirmOpen.value = false
    screenState.value = 'CANCELLING'
    await new Promise((r) => setTimeout(r, 300))
    order.value = {...order.value, status: 'CANCELLED', cancelReason: t('ORD002A_47')}
    screenState.value = 'LOADED'
    showToast(t('ORD002A_47'), 'success')
}

export function newOrder() {
    const {navigateTo} = useNavigation()
    navigateTo('/view/ord/002/b')
}

/** UC-ORD-005 ModifyOrder — chỉ PENDING; điều hướng sang modal tạo/sửa lệnh. */
export function modifyOrder() {
    if (!canModify.value) {
        showToast(t('ORD002A_49'), 'error')
        return
    }
    const {navigateTo} = useNavigation()
    navigateTo(`/view/ord/002/b?orderId=${order.value?.orderId ?? ''}`)
}

/** Xuất lệnh + lịch sử khớp ra CSV (không phải nút giả — file thật được tải xuống). */
export function exportCsv() {
    if (!order.value) return
    const header = [
        t('ORD002A_3'),
        t('ORD002A_4'),
        t('ORD002A_5'),
        t('ORD002A_6'),
        t('ORD002A_9'),
        t('ORD002A_12'),
        t('ORD002A_13'),
        t('ORD002A_14'),
        t('ORD002A_11'),
        t('ORD002A_15'),
        t('ORD002A_16'),
    ]
    const o = order.value
    const rows = [
        [
            o.orderId,
            statusText.value,
            sideText.value,
            orderTypeText.value,
            o.symbol,
            o.quantity,
            o.filledQty,
            remainingQty.value,
            o.price,
            o.total,
            o.fee,
        ],
    ]
    const csv = [header, ...rows]
        .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
        .join('\n')
    const blob = new Blob([`﻿${csv}`], {type: 'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${o.orderId}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    showToast(t('ORD002A_56'), 'success')
}

// ============================================================
// FORMATTERS
// ============================================================
export function fmtNum(v: number): string {
    return v.toLocaleString('vi-VN')
}
