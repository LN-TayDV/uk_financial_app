import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'
import {useNavigation} from '@/composables/useNavigation'

/**
 * ORD002 — Chi tiết lệnh (Order Detail)
 * ViewModel — Logic & State
 *
 * Screen Type: S2 — Detail
 * Pattern: R-fin-D-01 (Detail View), Density: D2 (Transaction Dense)
 * Anchor: orderDetail (primary)
 *
 * Domain trace:
 *   ALGO-ORD04: OrderDetailVM -> order detail + status
 *   ALGO-ORD05: OrderFillHistoryVM -> fill table
 *   ALGO-ORD06: ProgressVM -> progress bar
 * State machine: INITIAL / LOADING / LOADED / CANCELLING / NAVIGATING
 */

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ORD002_1': 'Chi tiết lệnh',
        'ORD002_2': 'Quay lại',
        'ORD002_3': 'ORD-001',
        'ORD002_4': 'Mua VNM',
        'ORD002_5': '+ Lệnh mới',
        'ORD002_6': 'Hủy lệnh',
        'ORD002_7': 'Trạng thái',
        'ORD002_8': 'Khớp một phần',
        'ORD002_9': '50% (50/100)',
        'ORD002_10': 'Thông tin lệnh',
        'ORD002_11': 'Mã lệnh',
        'ORD002_12': 'Loại',
        'ORD002_13': 'Order Type',
        'ORD002_13a': 'Thị trường',
        'ORD002_14': 'Thời gian',
        'ORD002_15': 'Chứng khoán',
        'ORD002_16': 'Mã',
        'ORD002_17': 'Tên',
        'ORD002_18': 'Giá',
        'ORD002_19': 'Số lượng',
        'ORD002_20': 'Yêu cầu',
        'ORD002_21': 'Đã khớp',
        'ORD002_22': 'Còn lại',
        'ORD002_23': 'Tổng',
        'ORD002_24': 'Chi tiết',
        'ORD002_25': 'Fills',
        'ORD002_26': 'Thông tin đầy đủ',
        'ORD002_27': 'Danh mục',
        'ORD002_27a': 'Danh mục chính',
        'ORD002_28': 'Giá thực hiện',
        'ORD002_29': 'Tổng giá trị',
        'ORD002_30': 'Phí giao dịch',
        'ORD002_31': 'Lịch sử Fill',
        'ORD002_32': 'Thời gian',
        'ORD002_33': 'Giá',
        'ORD002_34': 'Số lượng',
        'ORD002_35': 'Tổng',
        'ORD002_36': 'Phí',
        'ORD002_37': 'Khớp một phần',
        'ORD002_38': 'Đã khớp',
        'ORD002_39': 'Đang chờ',
        'ORD002_40': 'Đã hủy',
        'ORD002_41': 'Mua',
        'ORD002_42': 'Bán',
        'ORD002_ARIA_APP': 'Chi tiết lệnh',
        'ORD002_ARIA_TOOLBAR': 'Chức năng',
        'ORD002_ARIA_TABS': 'Tab chi tiết lệnh'
    },
    en: {
        'ORD002_1': 'Order Detail',
        'ORD002_2': 'Back',
        'ORD002_3': 'ORD-001',
        'ORD002_4': 'Buy VNM',
        'ORD002_5': '+ New Order',
        'ORD002_6': 'Cancel Order',
        'ORD002_7': 'Status',
        'ORD002_8': 'Partial Fill',
        'ORD002_9': '50% (50/100)',
        'ORD002_10': 'Order Information',
        'ORD002_11': 'Order ID',
        'ORD002_12': 'Side',
        'ORD002_13': 'Order Type',
        'ORD002_13a': 'Market',
        'ORD002_14': 'Time',
        'ORD002_15': 'Securities',
        'ORD002_16': 'Symbol',
        'ORD002_17': 'Name',
        'ORD002_18': 'Price',
        'ORD002_19': 'Quantity',
        'ORD002_20': 'Required',
        'ORD002_21': 'Filled',
        'ORD002_22': 'Remaining',
        'ORD002_23': 'Total',
        'ORD002_24': 'Details',
        'ORD002_25': 'Fills',
        'ORD002_26': 'Full Information',
        'ORD002_27': 'Portfolio',
        'ORD002_27a': 'Main Portfolio',
        'ORD002_28': 'Execution Price',
        'ORD002_29': 'Total Value',
        'ORD002_30': 'Transaction Fee',
        'ORD002_31': 'Fill History',
        'ORD002_32': 'Time',
        'ORD002_33': 'Price',
        'ORD002_34': 'Quantity',
        'ORD002_35': 'Total',
        'ORD002_36': 'Fee',
        'ORD002_37': 'Partial Fill',
        'ORD002_38': 'Filled',
        'ORD002_39': 'Pending',
        'ORD002_40': 'Cancelled',
        'ORD002_41': 'Buy',
        'ORD002_42': 'Sell',
        'ORD002_ARIA_APP': 'Chi tiết lệnh',
        'ORD002_ARIA_TOOLBAR': 'Chức năng',
        'ORD002_ARIA_TABS': 'Tab chi tiết lệnh'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export type OrderSide = 'BUY' | 'SELL'
export type OrderType = 'MARKET' | 'LIMIT'
export type OrderStatus = 'PARTIAL' | 'FILLED' | 'PENDING' | 'CANCELLED'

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
}

export interface Fill {
    time: string
    price: number
    quantity: number
    total: number
    fee: number
}

const DomainDataSource = {
    // ALGO-ORD04: getOrderDetail
    getOrderDetail(_orderId: string): OrderDetail {
        return this._getMockData()
    },

    // ALGO-ORD05: getFillHistory
    getFillHistory(_orderId: string): Fill[] {
        return this._getMockFills()
    },

    _getMockData(): OrderDetail {
        return {
            orderId: 'ORD-001',
            date: '2026-09-19 10:30',
            symbol: 'VNM',
            symbolName: 'Vinamilk',
            side: 'BUY',
            orderType: 'MARKET',
            quantity: 100,
            filledQty: 50,
            price: 85000,
            total: 8500000,
            filledTotal: 4250000,
            fee: 25500,
            portfolio: 'Danh mục chính',
            status: 'PARTIAL'
        }
    },

    _getMockFills(): Fill[] {
        return [
            {time: '2026-09-19 10:30:05', price: 85000, quantity: 50, total: 4250000, fee: 12750}
        ]
    }
}

export const currentOrderId = 'ORD-001'

export const order = computed<OrderDetail>(() => DomainDataSource.getOrderDetail(currentOrderId))
export const fills = computed<Fill[]>(() => DomainDataSource.getFillHistory(currentOrderId))

// Mutable order status (allows cancelOrder to transition status)
export const orderStatus = ref<OrderStatus>(order.value.status)

// ============================================================
// LAYER 3: SCREEN STATE & ACTIONS
// ============================================================
export type TabId = 'details' | 'fills'

export const activeTab = ref<TabId>('details')

export function switchTab(tabId: TabId) {
    activeTab.value = tabId
}

export function newOrder() {
    const {navigateTo} = useNavigation()
    navigateTo('/view/ord/002/b')
}

export function cancelOrder() {
    if (orderStatus.value === 'CANCELLED') return
    orderStatus.value = 'CANCELLED'
    alert('Đã hủy lệnh ' + order.value.orderId)
}

// ============================================================
// DERIVED VIEW DATA
// ============================================================
export const sideText = computed<string>(() =>
    order.value.side === 'BUY' ? t('ORD002_41') : t('ORD002_42')
)

export const sideClass = computed<string>(() =>
    order.value.side === 'BUY' ? 'type-buy' : 'type-sell'
)

export const headerSubtitle = computed<string>(() => sideText.value + ' ' + order.value.symbol)

export const orderTypeText = computed<string>(() =>
    order.value.orderType === 'MARKET' ? t('ORD002_13a') : order.value.orderType
)

export const statusText = computed<string>(() => {
    const s = orderStatus.value
    if (s === 'PARTIAL') return t('ORD002_37')
    if (s === 'FILLED') return t('ORD002_38')
    if (s === 'PENDING') return t('ORD002_39')
    return t('ORD002_40')
})

export const statusBadgeClass = computed<string>(() => {
    const s = orderStatus.value
    if (s === 'FILLED') return 'badge--filled'
    if (s === 'CANCELLED') return 'badge--cancelled'
    return 'badge--pending'
})

// ALGO-ORD06: ProgressVM
export const progressPct = computed<number>(() =>
    Math.round((order.value.filledQty / order.value.quantity) * 100)
)

export const progressText = computed<string>(() =>
    `${progressPct.value}% (${order.value.filledQty}/${order.value.quantity})`
)

export const remainingQty = computed<number>(() => order.value.quantity - order.value.filledQty)

// ============================================================
// FORMATTERS
// ============================================================
export function fmtNum(v: number): string {
    return v.toLocaleString('vi-VN')
}



