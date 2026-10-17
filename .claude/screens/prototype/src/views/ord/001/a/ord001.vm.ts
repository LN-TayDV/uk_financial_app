import {currentLang, setLanguage} from '@/composables/useLanguage'

import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ORD001_1': 'Danh sách Lệnh',
        'ORD001_2': 'Lệnh giao dịch',
        'ORD001_3': 'Theo dõi trạng thái lệnh mua, bán và chuyển đổi',
        'ORD001_4': 'Tất cả trạng thái',
        'ORD001_5': 'Chờ khớp',
        'ORD001_6': 'Đã khớp',
        'ORD001_7': 'Đã hủy',
        'ORD001_8': 'Tạo lệnh',
        'ORD001_9': 'Mã lệnh',
        'ORD001_10': 'Ngày',
        'ORD001_11': 'Mã',
        'ORD001_12': 'Loại',
        'ORD001_13': 'Số lượng',
        'ORD001_14': 'Giá đặt',
        'ORD001_15': 'Giá khớp',
        'ORD001_16': 'Giá trị',
        'ORD001_17': 'Trạng thái',
        'ORD001_18': 'Tổng lệnh',
        'ORD001_19': 'Lệnh đang chờ',
        'ORD001_20': 'Tổng mua',
        'ORD001_21': 'Tổng bán',
        'ORD001_22': 'Đã ghi nhận',
        'ORD001_23': 'Cần theo dõi',
        'ORD001_50': 'Xuất',
        'ORD001_51': 'Thao tác hàng loạt',
        'ORD001_52': 'Đóng',
        'ORD001_53': 'Hủy lệnh',
    },
    en: {
        'ORD001_1': 'Order List',
        'ORD001_2': 'Trading Orders',
        'ORD001_3': 'Track buy, sell, and convert order status',
        'ORD001_4': 'All Status',
        'ORD001_5': 'Pending',
        'ORD001_6': 'Filled',
        'ORD001_7': 'Cancelled',
        'ORD001_8': 'Create Order',
        'ORD001_9': 'Order ID',
        'ORD001_10': 'Date',
        'ORD001_11': 'Ticker',
        'ORD001_12': 'Type',
        'ORD001_13': 'Quantity',
        'ORD001_14': 'Order Price',
        'ORD001_15': 'Filled Price',
        'ORD001_16': 'Value',
        'ORD001_17': 'Status',
        'ORD001_18': 'Total Orders',
        'ORD001_19': 'Pending Orders',
        'ORD001_20': 'Total Buy',
        'ORD001_21': 'Total Sell',
        'ORD001_22': 'Recorded',
        'ORD001_23': 'Needs Attention',
        'ORD001_50': 'Export',
        'ORD001_51': 'Bulk Action',
        'ORD001_52': 'Close',
        'ORD001_53': 'Cancel Order',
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
export const loading = ref(false)
export const statusFilter = ref('')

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
    quantity: number
    price: number
    filledPrice: number | null
    value: number | null
    status: string
}

export const orders = ref<OrderRecord[]>([
    {
        id: 'ORD-2026-048',
        date: '2026-10-12',
        ticker: 'FPT',
        type: 'BUY',
        quantity: 200,
        price: 135000,
        filledPrice: 135000,
        value: 27000000,
        status: 'FILLED'
    },
    {
        id: 'ORD-2026-047',
        date: '2026-10-12',
        ticker: 'HPG',
        type: 'SELL',
        quantity: 500,
        price: 27100,
        filledPrice: 27100,
        value: 13550000,
        status: 'FILLED'
    },
    {
        id: 'ORD-2026-046',
        date: '2026-10-11',
        ticker: 'E1VFVN30',
        type: 'BUY',
        quantity: 1000,
        price: 24000,
        filledPrice: 24000,
        value: 24000000,
        status: 'FILLED'
    },
    {
        id: 'ORD-2026-045',
        date: '2026-10-11',
        ticker: 'VCB',
        type: 'BUY',
        quantity: 300,
        price: 89000,
        filledPrice: null,
        value: null,
        status: 'PENDING'
    },
    {
        id: 'ORD-2026-044',
        date: '2026-10-10',
        ticker: 'VNM',
        type: 'SELL',
        quantity: 300,
        price: 64200,
        filledPrice: 64200,
        value: 19260000,
        status: 'FILLED'
    }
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
    if (status === 'CANCELLED' || status === 'Đã hủy') return 'pill-red'
    return 'pill-gray'
}

export function displayType(type: string): string {
    if (type === 'BUY') return currentLang.value === 'en' ? 'Buy' : 'Mua'
    if (type === 'SELL') return currentLang.value === 'en' ? 'Sell' : 'Bán'
    return type
}

export function displayStatus(status: string): string {
    if (status === 'FILLED') return currentLang.value === 'en' ? 'Filled' : 'Đã khớp'
    if (status === 'PENDING') return currentLang.value === 'en' ? 'Pending' : 'Chờ khớp'
    if (status === 'CANCELLED') return currentLang.value === 'en' ? 'Cancelled' : 'Đã hủy'
    return status
}

export function viewDetail(router: any, row: OrderRecord) {
    router.push({name: 'ORD002A', query: {id: row.id}})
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




