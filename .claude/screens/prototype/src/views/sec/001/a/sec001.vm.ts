import {currentLang} from '@/composables/useLanguage'

/**
 * SEC001 — Securities Search
 * ViewModel — Logic & State
 */
import {computed, ref} from 'vue'

export const i18n = {
    vi: {
        'SEC001_1': 'SEC-001 — Tìm kiếm chứng khoán',
        'SEC001_2': 'Tìm kiếm chứng khoán',
        'SEC001_3': 'Nhập mã hoặc tên chứng khoán...',
        'SEC001_4': 'Tìm kiếm',
        'SEC001_5': 'Tất cả sàn',
        'SEC001_6': 'HOSE',
        'SEC001_7': 'HNX',
        'SEC001_8': 'UPCOM',
        'SEC001_9': 'Tất cả ngành',
        'SEC001_10': 'Công nghệ',
        'SEC001_11': 'Tài chính',
        'SEC001_12': 'Bất động sản',
        'SEC001_13': 'Tất cả loại',
        'SEC001_14': 'Cổ phiếu',
        'SEC001_15': 'ETF',
        'SEC001_16': 'Trái phiếu',
        'SEC001_17': 'Kết quả',
        'SEC001_18': 'chứng khoán',
        'SEC001_19': 'Mã',
        'SEC001_20': 'Tên',
        'SEC001_21': 'Sàn',
        'SEC001_22': 'Giá',
        'SEC001_23': 'Thay đổi',
        'SEC001_24': 'KLGD',
        'SEC001_25': 'Thao tác',
        'SEC001_26': 'Đang tải...',
        'SEC001_27': 'Không có kết quả',
        'SEC001_28': 'Đã xảy ra lỗi',
        'SEC001_29': 'Thêm vào watchlist',
        'SEC001_30': 'Xóa khỏi watchlist',
        'SEC001_50': 'Xuất',
        'SEC001_51': 'Thao tác hàng loạt',
        'SEC001_52': 'Chi tiết',
        'SEC001_53': 'Tăng',
        'SEC001_54': 'Giảm',
        'SEC001_55': 'Đóng',
    },
    en: {
        'SEC001_1': 'SEC-001 — Securities Search',
        'SEC001_2': 'Securities Search',
        'SEC001_3': 'Enter symbol or name...',
        'SEC001_4': 'Search',
        'SEC001_5': 'All Exchanges',
        'SEC001_6': 'HOSE',
        'SEC001_7': 'HNX',
        'SEC001_8': 'UPCOM',
        'SEC001_9': 'All Industries',
        'SEC001_10': 'Technology',
        'SEC001_11': 'Finance',
        'SEC001_12': 'Real Estate',
        'SEC001_13': 'All Types',
        'SEC001_14': 'Stock',
        'SEC001_15': 'ETF',
        'SEC001_16': 'Bond',
        'SEC001_17': 'Results',
        'SEC001_18': 'securities',
        'SEC001_19': 'Symbol',
        'SEC001_20': 'Name',
        'SEC001_21': 'Exchange',
        'SEC001_22': 'Price',
        'SEC001_23': 'Change',
        'SEC001_24': 'Volume',
        'SEC001_25': 'Actions',
        'SEC001_26': 'Loading...',
        'SEC001_27': 'No results',
        'SEC001_28': 'Error occurred',
        'SEC001_29': 'Add to watchlist',
        'SEC001_30': 'Remove from watchlist',
        'SEC001_50': 'Export',
        'SEC001_51': 'Bulk Action',
        'SEC001_52': 'Details',
        'SEC001_53': 'Up',
        'SEC001_54': 'Down',
        'SEC001_55': 'Close',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface Security {
    ticker: string
    name: string
    exchange: string
    price: number
    change: number
    volume: number
    marketCap: number
    type: 'stock' | 'etf' | 'bond'
}

export const allSecurities = ref<Security[]>([
    {
        ticker: 'FPT',
        name: 'FPT Corporation',
        exchange: 'HOSE',
        price: 136400,
        change: 1.24,
        volume: 4820000,
        marketCap: 149000000000000,
        type: 'stock'
    },
    {
        ticker: 'VNM',
        name: 'Vinamilk',
        exchange: 'HOSE',
        price: 63850,
        change: -0.45,
        volume: 2100000,
        marketCap: 55000000000000,
        type: 'stock'
    },
    {
        ticker: 'E1VFVN30',
        name: 'ETF VN30',
        exchange: 'HOSE',
        price: 24275,
        change: 0.82,
        volume: 3200000,
        marketCap: 18000000000000,
        type: 'etf'
    },
    {
        ticker: 'HPG',
        name: 'Hòa Phát Group',
        exchange: 'HOSE',
        price: 27450,
        change: 2.15,
        volume: 8900000,
        marketCap: 85000000000000,
        type: 'stock'
    },
    {
        ticker: 'VCB',
        name: 'Vietcombank',
        exchange: 'HOSE',
        price: 89500,
        change: 0.33,
        volume: 1200000,
        marketCap: 520000000000000,
        type: 'stock'
    },
    {
        ticker: 'MWG',
        name: 'Đầu tư Thế Giới Di Động',
        exchange: 'HOSE',
        price: 66100,
        change: -1.12,
        volume: 3400000,
        marketCap: 45000000000000,
        type: 'stock'
    },
    {
        ticker: 'SSI',
        name: 'Chứng khoán SSI',
        exchange: 'HOSE',
        price: 31200,
        change: 0.65,
        volume: 5600000,
        marketCap: 32000000000000,
        type: 'stock'
    },
    {
        ticker: 'VIC',
        name: 'Vingroup',
        exchange: 'HOSE',
        price: 184500,
        change: -0.78,
        volume: 1800000,
        marketCap: 420000000000000,
        type: 'stock'
    },
    {
        ticker: 'TCB',
        name: 'Techcombank',
        exchange: 'HOSE',
        price: 42800,
        change: 1.45,
        volume: 4200000,
        marketCap: 310000000000000,
        type: 'stock'
    },
    {
        ticker: 'ACB',
        name: 'Á Châu Bank',
        exchange: 'HOSE',
        price: 32400,
        change: 0.92,
        volume: 2800000,
        marketCap: 95000000000000,
        type: 'stock'
    }
])

export const loading = ref(false)
export const searchQuery = ref('')
export const exchange = ref('')
export const assetType = ref('')
export const watchlist = ref<Security[]>([])

export const results = computed(() => {
    return allSecurities.value.filter(sec => {
        if (searchQuery.value && !sec.ticker.toLowerCase().includes(searchQuery.value.toLowerCase()) && !sec.name.toLowerCase().includes(searchQuery.value.toLowerCase())) return false
        if (exchange.value && sec.exchange !== exchange.value) return false
        if (assetType.value && sec.type !== assetType.value) return false
        return true
    })
})

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function search() {
    loadData()
}

export function addToWatchlist(row: Security) {
    if (watchlist.value.some(s => s.ticker === row.ticker)) {
        alert(row.ticker + ' đã có trong watchlist')
        return
    }
    watchlist.value.push(row)
    alert('Đã thêm ' + row.ticker + ' vào watchlist')
}

export function formatCurrency(v: number): string {
    if (v >= 1e12) return `${(v / 1e12).toFixed(1)} nghìn tỷ`
    if (v >= 1e9) return `${(v / 1e9).toFixed(0)} tỷ`
    return v.toLocaleString('vi-VN')
}

export function formatVolume(v: number): string {
    if (v >= 1e6) return `${(v / 1e6).toFixed(1)}M`
    if (v >= 1e3) return `${(v / 1e3).toFixed(0)}K`
    return v.toLocaleString('vi-VN')
}


