import {currentLang} from '@/composables/useLanguage'
import {type SearchableStock, searchableStocksMock} from '@/mocks/securities/searchable'

/**
 * ORD002B ViewModel — Tạo lệnh (Order Create Form)
 * Screen Type: S3 — Form/Modal
 * Pattern: R-fin-F-01 (Order Create Form)
 * ALGO-ORD07: OrderCreateVM -> order form
 * ALGO-ORD08: StockSearchVM -> symbol autocomplete
 * ALGO-ORD09: OrderSummaryVM -> fee calculation
 */
import {computed, ref} from 'vue'

// ============ Types ============
export type OrderSide = 'BUY' | 'SELL'
export type OrderType = 'MARKET' | 'LIMIT'

export interface Stock {
    symbol: string
    name: string
    price: number
    change: string
}

// Re-export from mock for backward compatibility
export type {SearchableStock}

export interface OrderForm {
    side: OrderSide
    symbol: string
    orderType: OrderType
    quantity: number | null
    price: number | null
    portfolio: string
}

export type ModalState = 'INITIAL' | 'LOADED' | 'SUBMITTING' | 'SUCCESS' | 'ERROR'

// ============ i18n ============
export const i18n = {
    vi: {
        'ORD002B_1': 'Tạo lệnh',
        'ORD002B_10': 'Phương thức',
        'ORD002B_11': 'Thị trường',
        'ORD002B_12': 'Giới hạn',
        'ORD002B_13': 'Số lượng',
        'ORD002B_13a': '0',
        'ORD002B_13b': 'cổ phiếu',
        'ORD002B_14': 'Giá',
        'ORD002B_14a': 'đ',
        'ORD002B_15': 'Danh mục',
        'ORD002B_15a': 'Chọn danh mục',
        'ORD002B_15b': 'Danh mục chính',
        'ORD002B_15c': 'Danh mục dài hạn',
        'ORD002B_15d': 'Danh mục ngắn hạn',
        'ORD002B_16': 'Số lượng',
        'ORD002B_17': 'Giá',
        'ORD002B_18': 'Phí ước tính (0.3%)',
        'ORD002B_19': 'Tổng thanh toán',
        'ORD002B_2': 'Tạo lệnh',
        'ORD002B_20': 'Huỷ',
        'ORD002B_21': 'Đặt lệnh',
        'ORD002B_22': 'cổ phiếu',
        'ORD002B_23': 'Tạo lệnh mới',
        'ORD002B_24': 'Vui lòng chọn danh mục',
        'ORD002B_25': 'Giá phải lớn hơn 0',
        'ORD002B_26': 'Số lượng phải lớn hơn 0',
        'ORD002B_27': 'Vui lòng chọn mã chứng khoán',
        'ORD002B_3': 'Loại lệnh',
        'ORD002B_4': 'Mua',
        'ORD002B_5': 'Bán',
        'ORD002B_6': 'Mã chứng khoán',
        'ORD002B_6a': 'VD: VNM, FPT, VPB',
        'ORD002B_7': 'Giá hiện tại',
        'ORD002B_8': 'Thay đổi',
        'ORD002B_9': 'Khả dụng'
    },
    en: {
        'ORD002B_1': 'Create Order',
        'ORD002B_10': 'Order Type',
        'ORD002B_11': 'Market',
        'ORD002B_12': 'Limit',
        'ORD002B_13': 'Quantity',
        'ORD002B_13a': '0',
        'ORD002B_13b': 'shares',
        'ORD002B_14': 'Price',
        'ORD002B_14a': 'đ',
        'ORD002B_15': 'Portfolio',
        'ORD002B_15a': 'Select portfolio',
        'ORD002B_15b': 'Main Portfolio',
        'ORD002B_15c': 'Long-term Portfolio',
        'ORD002B_15d': 'Short-term Portfolio',
        'ORD002B_16': 'Quantity',
        'ORD002B_17': 'Price',
        'ORD002B_18': 'Estimated Fee (0.3%)',
        'ORD002B_19': 'Total Payment',
        'ORD002B_2': 'Create Order',
        'ORD002B_20': 'Cancel',
        'ORD002B_21': 'Place Order',
        'ORD002B_22': 'shares',
        'ORD002B_23': 'Create new order',
        'ORD002B_24': 'Please select a portfolio',
        'ORD002B_25': 'Price must be greater than 0',
        'ORD002B_26': 'Quantity must be greater than 0',
        'ORD002B_27': 'Please select a symbol',
        'ORD002B_3': 'Order Type',
        'ORD002B_4': 'Buy',
        'ORD002B_5': 'Sell',
        'ORD002B_6': 'Symbol',
        'ORD002B_6a': 'e.g. VNM, FPT, VPB',
        'ORD002B_7': 'Current Price',
        'ORD002B_8': 'Change',
        'ORD002B_9': 'Available'
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ Mock Data ============
// Re-use the centralized autocomplete stock list from @/mocks/securities/searchable
// so the symbol dropdown shows a consistent set of Vietnamese tickers across
// the prototype. In production this will be replaced by a search API call.
const ALL_STOCKS: Stock[] = searchableStocksMock

export const PORTFOLIOS = [
    {value: 'PFL-MAIN', label: 'Danh mục chính'},
    {value: 'PFL-LT', label: 'Danh mục dài hạn'},
    {value: 'PFL-ST', label: 'Danh mục ngắn hạn'},
]

export const portfolios = [
    {value: 'PFL-MAIN', labelKey: 'ORD002B_15b' as I18nKey},
    {value: 'PFL-LT', labelKey: 'ORD002B_15c' as I18nKey},
    {value: 'PFL-ST', labelKey: 'ORD002B_15d' as I18nKey},
]

// ============ State ============
export const screenState = ref<ModalState>('INITIAL')
export const currentSide = ref<OrderSide>('BUY')
export const currentOrderType = ref<OrderType>('MARKET')
export const selectedStock = ref<Stock | null>(null)
export const symbolInput = ref('')
export const dropdownOpen = ref(false)
export const quantity = ref<number | null>(null)
export const price = ref<number | null>(null)
export const portfolio = ref('')
export const errorMessage = ref('')
export const submittedOrderId = ref('')

// ============ Computed ============
export const feeRate = computed(() => 0.003)

export const fee = computed(() => {
    const qty = quantity.value ?? 0
    const prc = currentOrderType.value === 'MARKET' ? (selectedStock.value?.price ?? 0) : (price.value ?? 0)
    return qty * prc * feeRate.value
})

export const total = computed(() => {
    const qty = quantity.value ?? 0
    const prc = currentOrderType.value === 'MARKET' ? (selectedStock.value?.price ?? 0) : (price.value ?? 0)
    const subtotal = qty * prc
    return currentSide.value === 'BUY' ? subtotal + fee.value : subtotal
})

export const summaryQty = computed(() =>
    `${(quantity.value ?? 0).toLocaleString()} ${t('ORD002B_22')}`
)

export const summaryPrice = computed(() => {
    const prc = currentOrderType.value === 'MARKET' ? (selectedStock.value?.price ?? 0) : (price.value ?? 0)
    return prc > 0 ? `${prc.toLocaleString()} ${t('ORD002B_14a')}` : `- ${t('ORD002B_14a')}`
})

export const summaryFee = computed(() =>
    `${fee.value.toLocaleString()} ${t('ORD002B_14a')}`
)

export const summaryTotal = computed(() =>
    `${total.value.toLocaleString()} ${t('ORD002B_14a')}`
)

export const filteredStocks = computed(() => {
    if (!symbolInput.value) return ALL_STOCKS
    const q = symbolInput.value.toLowerCase()
    return ALL_STOCKS.filter(s =>
        s.symbol.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q)
    )
})

export const submitLabel = computed(() => t('ORD002B_21'))
export const submitClass = computed(() =>
    currentSide.value === 'BUY' ? 'btn--success' : 'btn--danger'
)

// ============ Actions ============
export function selectSide(side: OrderSide) {
    currentSide.value = side
    recalculate()
}

export function selectOrderType(type: OrderType) {
    currentOrderType.value = type
    recalculate()
}

export function onSymbolInput() {
    dropdownOpen.value = symbolInput.value.length > 0
}

export function selectSymbol(stock: Stock) {
    selectedStock.value = stock
    symbolInput.value = stock.symbol
    dropdownOpen.value = false
    recalculate()
}

export function clearSymbol() {
    selectedStock.value = null
    symbolInput.value = ''
    dropdownOpen.value = false
    recalculate()
}

export function onQuantityChange() {
    recalculate()
}

export function onPriceChange() {
    recalculate()
}

function recalculate() {
    // Triggers computed updates automatically in Vue
}

export async function submitOrder(): Promise<void> {
    errorMessage.value = ''

    if (!selectedStock.value) {
        errorMessage.value = t('ORD002B_ERR_SYMBOL')
        return
    }
    if (!quantity.value || quantity.value <= 0) {
        errorMessage.value = t('ORD002B_ERR_QTY')
        return
    }
    if (currentOrderType.value === 'LIMIT' && (!price.value || price.value <= 0)) {
        errorMessage.value = t('ORD002B_ERR_PRICE')
        return
    }
    if (!portfolio.value) {
        errorMessage.value = t('ORD002B_ERR_PORTFOLIO')
        return
    }

    screenState.value = 'SUBMITTING'

    await new Promise(resolve => setTimeout(resolve, 800))

    const orderId = `ORD-${Date.now()}`
    submittedOrderId.value = orderId
    screenState.value = 'SUCCESS'
}

export function showSuccess(_orderId: string) {
    // Visual success state is already driven by screenState === 'SUCCESS'
    // and rendered in the template. Kept for backward compatibility with
    // any external caller. No-op to avoid duplicate alerts.
}

export function showError(msg: string) {
    errorMessage.value = msg
    screenState.value = 'ERROR'
}

export function closeModal() {
    // Reset form to clean state so the modal is ready for next use.
    // Navigation back to ORD001A is handled in the template (requires
    // router instance from setup context).
    resetForm()
}

export function resetForm() {
    screenState.value = 'INITIAL'
    currentSide.value = 'BUY'
    currentOrderType.value = 'MARKET'
    selectedStock.value = null
    symbolInput.value = ''
    quantity.value = null
    price.value = null
    portfolio.value = ''
    errorMessage.value = ''
    submittedOrderId.value = ''
    dropdownOpen.value = false
}


