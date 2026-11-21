import {currentLang, setLanguage} from '@/composables/useLanguage'

import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ORD001A_1': 'Danh sách Lệnh',
        'ORD001A_10': 'Tổng lệnh',
        'ORD001A_11': 'Lệnh đang chờ',
        'ORD001A_12': 'Lệnh giao dịch',
        'ORD001A_13': 'Tổng mua',
        'ORD001A_14': 'Tổng bán',
        'ORD001A_15': 'Đã ghi nhận',
        'ORD001A_16': 'Cần theo dõi',
        'ORD001A_17': 'Theo dõi trạng thái lệnh mua, bán và chuyển đổi',
        'ORD001A_18': 'Tất cả trạng thái',
        'ORD001A_19': 'Chờ khớp',
        'ORD001A_2': 'Ngày',
        'ORD001A_20': 'Xuất',
        'ORD001A_21': 'Đóng',
        'ORD001A_22': 'Hủy lệnh',
        'ORD001A_23': 'Đang tải danh sách lệnh...',
        'ORD001A_24': 'Chưa có lệnh nào',
        'ORD001A_25': 'Không có lệnh khớp bộ lọc',
        'ORD001A_26': 'Đã xảy ra lỗi khi tải lệnh',
        'ORD001A_27': 'Thử lại',
        'ORD001A_28': 'Danh sách lệnh',
        'ORD001A_29': 'Đã khớp',
        'ORD001A_3': 'Mã',
        'ORD001A_30': 'Chi tiết lệnh',
        'ORD001A_31': 'Lọc trạng thái',
        'ORD001A_32': 'Tìm theo mã lệnh hoặc mã chứng khoán',
        'ORD001A_33': 'Đã hủy lệnh',
        'ORD001A_34': 'Chỉ lệnh đang chờ mới được hủy',
        'ORD001A_35': 'Đã xuất danh sách lệnh',
        'ORD001A_36': 'Đã hủy',
        'ORD001A_37': 'Tạo lệnh',
        'ORD001A_38': 'Mã lệnh',
        'ORD001A_39': 'Bộ lọc lệnh',
        'ORD001A_4': 'Loại',
        'ORD001A_40': 'Dữ liệu minh họa (MOCK). Notional = giá × số lượng; trạng thái phản ánh vòng đời lệnh; chi phí/spread/trượt giá không hiển thị.',
        'ORD001A_5': 'Số lượng',
        'ORD001A_6': 'Giá đặt',
        'ORD001A_7': 'Giá khớp',
        'ORD001A_8': 'Giá trị',
        'ORD001A_9': 'Trạng thái'
    },
    en: {
        'ORD001A_1': 'Order List',
        'ORD001A_10': 'Total Orders',
        'ORD001A_11': 'Pending Orders',
        'ORD001A_12': 'Trading Orders',
        'ORD001A_13': 'Total Buy',
        'ORD001A_14': 'Total Sell',
        'ORD001A_15': 'Recorded',
        'ORD001A_16': 'Needs Attention',
        'ORD001A_17': 'Track buy, sell, and convert order status',
        'ORD001A_18': 'All Status',
        'ORD001A_19': 'Pending',
        'ORD001A_2': 'Date',
        'ORD001A_20': 'Export',
        'ORD001A_21': 'Close',
        'ORD001A_22': 'Cancel Order',
        'ORD001A_23': 'Loading orders...',
        'ORD001A_24': 'No orders yet',
        'ORD001A_25': 'No orders match the filter',
        'ORD001A_26': 'An error occurred while loading orders',
        'ORD001A_27': 'Retry',
        'ORD001A_28': 'Order list',
        'ORD001A_29': 'Filled',
        'ORD001A_3': 'Ticker',
        'ORD001A_30': 'Order detail',
        'ORD001A_31': 'Filter by status',
        'ORD001A_32': 'Search by order ID or ticker',
        'ORD001A_33': 'Order cancelled',
        'ORD001A_34': 'Only pending orders can be cancelled',
        'ORD001A_35': 'Order list exported',
        'ORD001A_36': 'Cancelled',
        'ORD001A_37': 'Create Order',
        'ORD001A_38': 'Order ID',
        'ORD001A_39': 'Order filters',
        'ORD001A_4': 'Type',
        'ORD001A_40': 'Illustrative data (MOCK). Notional = price × quantity; status reflects order lifecycle; costs/spread/slippage illustrative.',
        'ORD001A_5': 'Quantity',
        'ORD001A_6': 'Order Price',
        'ORD001A_7': 'Filled Price',
        'ORD001A_8': 'Value',
        'ORD001A_9': 'Status'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: STATE
// ============================================================
export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR'

export const screenState = ref<ScreenState>('INITIAL')
export const errorMessage = ref('')
export const loading = ref(false)
export const statusFilter = ref('')
export const searchInput = ref('')

/** Test hook — forces the next loadOrders() to fail with the ERROR state. */
export const mockFailure = ref(false)

export const kpis = computed(() => {
    const isEn = currentLang.value === 'en'
    const dateRange = isEn ? '10/01 – 10/12/2026' : '01/10 – 12/10/2026'
    const buyValue = isEn ? '128.5B' : '128,5 tr'
    const sellValue = isEn ? '64.2B' : '64,2 tr'
    return [
        {id: '1', label: t('ORD001_18'), value: '48', icon: '◫', footer: dateRange},
        {id: '2', label: t('ORD001_19'), value: '3', icon: '◷', footer: t('ORD001_23'), footerClass: 'pill-amber'},
        {id: '3', label: t('ORD001_20'), value: buyValue, icon: '↗', valueClass: 'positive', footer: t('ORD001_22')},
        {id: '4', label: t('ORD001_21'), value: sellValue, icon: '↘', footer: t('ORD001_22')}
    ]
})

export interface TableColumn {
    key: string
    label: string
    width?: string
    align?: 'left' | 'center' | 'right'
}

export const columns = computed<TableColumn[]>(() => [
    {key: 'orderId', label: t('ORD001_9'), width: '140px'},
    {key: 'date', label: t('ORD001_10'), width: '100px'},
    {key: 'ticker', label: t('ORD001_11'), width: '80px'},
    {key: 'type', label: t('ORD001_12'), width: '80px'},
    {key: 'quantity', label: t('ORD001_13'), align: 'right'},
    {key: 'price', label: t('ORD001_14'), align: 'right'},
    {key: 'filledPrice', label: t('ORD001_15'), align: 'right'},
    {key: 'value', label: t('ORD001_16'), align: 'right'},
    {key: 'status', label: t('ORD001_17')},
    {key: 'actions', label: '', width: '80px'}
])

export interface OrderRecord {
    id: string
    date: string
    ticker: string
    type: string
    orderType: 'MARKET' | 'LIMIT'
    quantity: number
    filledQty: number
    price: number
    filledPrice: number | null
    value: number | null
    status: string
    notional: number
    estSpreadBps: number | null
    estSlippageBps: number | null
}

export const orders = ref<OrderRecord[]>([
    {id:'ORD-2026-048',date:'2026-10-12',ticker:'FPT',type:'BUY',orderType:'LIMIT',quantity:200,filledQty:200,price:135000,filledPrice:135000,value:27000000,status:'FILLED',notional:27000000,estSpreadBps:8,estSlippageBps:3},
    {id:'ORD-2026-047',date:'2026-10-12',ticker:'HPG',type:'SELL',orderType:'MARKET',quantity:500,filledQty:500,price:27100,filledPrice:27050,value:13525000,status:'FILLED',notional:13550000,estSpreadBps:12,estSlippageBps:18},
    {id:'ORD-2026-046',date:'2026-10-11',ticker:'E1VFVN30',type:'BUY',orderType:'LIMIT',quantity:1000,filledQty:1000,price:24000,filledPrice:24000,value:24000000,status:'FILLED',notional:24000000,estSpreadBps:4,estSlippageBps:1},
    {id:'ORD-2026-045',date:'2026-10-11',ticker:'VCB',type:'BUY',orderType:'LIMIT',quantity:300,filledQty:0,price:89000,filledPrice:null,value:null,status:'PENDING',notional:26700000,estSpreadBps:6,estSlippageBps:null},
    {id:'ORD-2026-044',date:'2026-10-10',ticker:'VNM',type:'SELL',orderType:'LIMIT',quantity:300,filledQty:180,price:64200,filledPrice:64150,value:11547000,status:'PARTIAL',notional:19260000,estSpreadBps:10,estSlippageBps:8},
])

export function getTickerStyle(ticker: string): Record<string, string> {
    const colors: Record<string, { bg: string; color: string }> = {
        'FPT': {bg: '#4263eb', color: 'white'},
        'HPG': {bg: '#fff0f1', color: '#c2444c'},
        'E1VFVN30': {bg: '#e8f7f0', color: '#16805e'},
        'VCB': {bg: '#e9f4ff', color: '#3475b7'},
        'VNM': {bg: '#fff3dd', color: '#9b6a14'}
    }
    const style = colors[ticker] || {bg: '#4263eb', color: 'white'}
    return {background: style.bg, color: style.color}
}

export function getStatusClass(status: string): string {
    if (status === 'FILLED' || status === 'Đã khớp') return 'pill-green'
    if (status === 'PENDING' || status === 'Chờ khớp') return 'pill-amber'
    if (status === 'PARTIAL' || status === 'Khớp một phần') return 'pill-blue'
    if (status === 'CANCELLED' || status === 'Đã hủy') return 'pill-red'
    return 'pill-gray'
}

/**
 * Danh sách lệnh đã lọc — nguồn sự thật duy nhất cho bảng.
 * `statusFilter` dùng giá trị enum domain (PENDING/FILLED/CANCELLED).
 */
export const filteredOrders = computed<OrderRecord[]>(() => {
    const status = statusFilter.value.trim().toUpperCase()
    const keyword = searchInput.value.trim().toLowerCase()
    return orders.value.filter((o) => {
        const statusOk = !status || o.status.toUpperCase() === status
        const keywordOk = !keyword ||
            o.id.toLowerCase().includes(keyword) ||
            o.ticker.toLowerCase().includes(keyword)
        return statusOk && keywordOk
    })
})

/** Tải danh sách lệnh — mô phỏng latency + nhánh lỗi. */
export async function loadOrders(): Promise<void> {
    screenState.value = 'LOADING'
    loading.value = true
    errorMessage.value = ''
    await new Promise((r) => setTimeout(r, 300))

    if (mockFailure.value) {
        loading.value = false
        screenState.value = 'ERROR'
        errorMessage.value = t('ORD001_57')
        return
    }

    loading.value = false
    screenState.value = filteredOrders.value.length === 0 ? 'EMPTY' : 'LOADED'
}

export function retryLoad(): void {
    void loadOrders()
}

/** Đặt lại bộ lọc (dùng cho empty state "Không có lệnh khớp bộ lọc"). */
export function clearFilters(): void {
    statusFilter.value = ''
    searchInput.value = ''
    void loadOrders()
}

/**
 * Hủy lệnh — chỉ lệnh PENDING mới được hủy (BR-ORD-20, UC-ORD-004).
 * Trả về thông điệp để caller hiển thị toast.
 */
export function cancelOrder(orderId: string): {ok: boolean; message: string} {
    const target = orders.value.find((o) => o.id === orderId)
    if (!target) return {ok: false, message: t('ORD001_57')}
    if (target.status !== 'PENDING') return {ok: false, message: t('ORD001_64')}
    target.status = 'CANCELLED'
    target.filledPrice = null
    target.value = null
    return {ok: true, message: t('ORD001_63')}
}

/** Xuất danh sách lệnh (đang lọc) ra CSV — file thật được tải xuống. */
export function exportCsv(): void {
    const header = [
        t('ORD001_9'),
        t('ORD001_10'),
        t('ORD001_11'),
        t('ORD001_12'),
        t('ORD001_13'),
        t('ORD001_14'),
        t('ORD001_15'),
        t('ORD001_16'),
        t('ORD001_17'),
    ]
    const rows = filteredOrders.value.map((o) => [
        o.id,
        o.date,
        o.ticker,
        displayType(o.type),
        o.quantity,
        o.price,
        o.filledPrice ?? '',
        o.value ?? '',
        displayStatus(o.status),
    ])
    const csv = [header, ...rows]
        .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
        .join('\n')
    const blob = new Blob([`﻿${csv}`], {type: 'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `orders-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}

export function displayType(type: string): string {
    if (type === 'BUY') return currentLang.value === 'en' ? 'Buy' : 'Mua'
    if (type === 'SELL') return currentLang.value === 'en' ? 'Sell' : 'Bán'
    return type
}


export function fillProgress(o: OrderRecord): number {
    if (!o.quantity) return 0
    return Math.max(0, Math.min(100, (o.filledQty / o.quantity) * 100))
}
export function executionQuality(o: OrderRecord): string {
    if (o.estSlippageBps == null) return '—'
    if (o.estSlippageBps <= 5) return currentLang.value === 'en' ? 'Good' : 'Tốt'
    if (o.estSlippageBps <= 15) return currentLang.value === 'en' ? 'Fair' : 'Khá'
    return currentLang.value === 'en' ? 'Impact' : 'Tác động'
}

export function displayStatus(status: string): string {
    if (status === 'FILLED') return currentLang.value === 'en' ? 'Filled' : 'Đã khớp'
    if (status === 'PENDING') return currentLang.value === 'en' ? 'Pending' : 'Chờ khớp'
    if (status === 'PARTIAL') return currentLang.value === 'en' ? 'Partial' : 'Khớp một phần'
    if (status === 'CANCELLED') return currentLang.value === 'en' ? 'Cancelled' : 'Đã hủy'
    return status
}

export function viewDetail(router: any, row: OrderRecord) {
    // Context contract ORD-002A: `orderId` là param canonical (SPEC §3.2)
    router.push({name: 'ORD002A', query: {orderId: row.id}})
}

export function openNewOrder(router: any) {
    router.push({name: 'ORD002B'})
}

export function formatDate(iso: string): string {
    if (!iso) return '—'
    const d = new Date(iso)
    if (isNaN(d.getTime())) return iso
    const bcp47 = currentLang.value === 'en' ? 'en-US' : 'vi-VN'
    return d.toLocaleDateString(bcp47)
}

export function fmtNum(value: number | string | null | undefined): string {
    if (value === null || value === undefined || value === '') return '—'
    const bcp47 = currentLang.value === 'en' ? 'en-US' : 'vi-VN'
    return Number(value).toLocaleString(bcp47)
}




