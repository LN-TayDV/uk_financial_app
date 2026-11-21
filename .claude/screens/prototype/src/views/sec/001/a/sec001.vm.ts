import {currentLang} from '@/composables/useLanguage'

/**
 * SEC001 — Securities Search
 * ViewModel — Logic & State
 */
import {computed, ref} from 'vue'

export const i18n = {
    vi: {
        'SEC001A_1': 'SEC-001 — Tìm kiếm chứng khoán',
        'SEC001A_10': 'chứng khoán',
        'SEC001A_11': 'Mã',
        'SEC001A_12': 'Tìm kiếm chứng khoán',
        'SEC001A_13': 'Tên',
        'SEC001A_14': 'Sàn',
        'SEC001A_15': 'Giá',
        'SEC001A_16': 'Thay đổi',
        'SEC001A_17': 'KLGD',
        'SEC001A_18': 'Thao tác',
        'SEC001A_19': 'Đang tải...',
        'SEC001A_2': 'Công nghệ',
        'SEC001A_20': 'Không có kết quả',
        'SEC001A_21': 'Đã xảy ra lỗi',
        'SEC001A_22': 'Thêm vào watchlist',
        'SEC001A_23': 'Nhập mã, tên, sàn hoặc ngành...',
        'SEC001A_24': 'Xóa khỏi watchlist',
        'SEC001A_25': 'Tìm kiếm',
        'SEC001A_26': 'Tất cả sàn',
        'SEC001A_27': 'Xuất',
        'SEC001A_28': 'Thao tác hàng loạt',
        'SEC001A_29': 'Chi tiết',
        'SEC001A_3': 'Tài chính',
        'SEC001A_30': 'Tăng',
        'SEC001A_31': 'Giảm',
        'SEC001A_32': 'Đóng',
        'SEC001A_33': 'Đã thêm vào watchlist',
        'SEC001A_34': 'Ngành',
        'SEC001A_35': 'Vốn hóa',
        'SEC001A_36': 'P/E',
        'SEC001A_37': 'HOSE',
        'SEC001A_38': 'P/B',
        'SEC001A_39': '52W %',
        'SEC001A_4': 'Bất động sản',
        'SEC001A_40': 'KLGD/TB',
        'SEC001A_41': 'Thanh khoản',
        'SEC001A_42': 'So sánh nhanh',
        'SEC001A_43': 'Giá trị ước tính (MOCK)',
        'SEC001A_44': 'Làm mới',
        'SEC001A_45': 'HNX',
        'SEC001A_46': 'UPCOM',
        'SEC001A_47': 'Tất cả ngành',
        'SEC001A_48': 'Bộ lọc tìm kiếm chứng khoán',
        'SEC001A_49': 'Bảng kết quả chứng khoán',
        'SEC001A_5': 'Tất cả loại',
        'SEC001A_50': 'Dữ liệu giá/khối lượng minh họa (MOCK) · không phải feed thời gian thực; spread/chi phí giao dịch ảnh hưởng thực thi (market microstructure).',
        'SEC001A_6': 'Cổ phiếu',
        'SEC001A_7': 'ETF',
        'SEC001A_8': 'Trái phiếu',
        'SEC001A_9': 'Kết quả'
    },
    en: {
        'SEC001A_1': 'SEC-001 — Securities Search',
        'SEC001A_10': 'securities',
        'SEC001A_11': 'Symbol',
        'SEC001A_12': 'Securities Search',
        'SEC001A_13': 'Name',
        'SEC001A_14': 'Exchange',
        'SEC001A_15': 'Price',
        'SEC001A_16': 'Change',
        'SEC001A_17': 'Volume',
        'SEC001A_18': 'Actions',
        'SEC001A_19': 'Loading...',
        'SEC001A_2': 'Technology',
        'SEC001A_20': 'No results',
        'SEC001A_21': 'Error occurred',
        'SEC001A_22': 'Add to watchlist',
        'SEC001A_23': 'Enter symbol or name...',
        'SEC001A_24': 'Remove from watchlist',
        'SEC001A_25': 'Search',
        'SEC001A_26': 'All Exchanges',
        'SEC001A_27': 'Export',
        'SEC001A_28': 'Bulk Action',
        'SEC001A_29': 'Details',
        'SEC001A_3': 'Finance',
        'SEC001A_30': 'Up',
        'SEC001A_31': 'Down',
        'SEC001A_32': 'Close',
        'SEC001A_33': 'Added to watchlist',
        'SEC001A_34': 'Sector',
        'SEC001A_35': 'Market Cap',
        'SEC001A_36': 'P/E',
        'SEC001A_37': 'HOSE',
        'SEC001A_38': 'P/B',
        'SEC001A_39': '52W %',
        'SEC001A_4': 'Real Estate',
        'SEC001A_40': 'Vol/Avg',
        'SEC001A_41': 'Liquidity',
        'SEC001A_42': 'Quick Compare',
        'SEC001A_43': 'Estimated Value (MOCK)',
        'SEC001A_44': 'Refresh',
        'SEC001A_45': 'HNX',
        'SEC001A_46': 'UPCOM',
        'SEC001A_47': 'All Industries',
        'SEC001A_48': 'Securities search filters',
        'SEC001A_49': 'Securities results table',
        'SEC001A_5': 'All Types',
        'SEC001A_50': 'Illustrative price/volume data (MOCK) · not real-time; spreads/transaction costs affect execution (market microstructure).',
        'SEC001A_6': 'Stock',
        'SEC001A_7': 'ETF',
        'SEC001A_8': 'Bond',
        'SEC001A_9': 'Results'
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
    sector: string
    price: number
    change: number
    volume: number
    marketCap: number
    type: 'stock' | 'etf' | 'bond'
    pe: number | null
    pb: number | null
    high52w: number
    low52w: number
    avgVolume: number
    liquidity: 'Cao' | 'Trung bình' | 'Thấp'
}

export const allSecurities = ref<Security[]>([
    {ticker:'FPT',name:'FPT Corporation',exchange:'HOSE',sector:'Công nghệ',price:136400,change:1.24,volume:4820000,marketCap:149000000000000,type:'stock',pe:21.4,pb:5.2,high52w:152000,low52w:98000,avgVolume:4100000,liquidity:'Cao'},
    {ticker:'VNM',name:'Vinamilk',exchange:'HOSE',sector:'Hàng tiêu dùng',price:63850,change:-0.45,volume:2100000,marketCap:55000000000000,type:'stock',pe:16.8,pb:4.1,high52w:79000,low52w:61000,avgVolume:1900000,liquidity:'Cao'},
    {ticker:'E1VFVN30',name:'ETF VN30',exchange:'HOSE',sector:'ETF',price:24275,change:0.82,volume:3200000,marketCap:18000000000000,type:'etf',pe:null,pb:null,high52w:26800,low52w:20100,avgVolume:2800000,liquidity:'Cao'},
    {ticker:'HPG',name:'Hòa Phát Group',exchange:'HOSE',sector:'Vật liệu',price:27450,change:2.15,volume:8900000,marketCap:85000000000000,type:'stock',pe:14.2,pb:1.6,high52w:29900,low52w:21500,avgVolume:7600000,liquidity:'Cao'},
    {ticker:'VCB',name:'Vietcombank',exchange:'HOSE',sector:'Tài chính',price:89500,change:0.33,volume:1200000,marketCap:520000000000000,type:'stock',pe:15.1,pb:2.7,high52w:100500,low52w:80200,avgVolume:1100000,liquidity:'Cao'},
    {ticker:'MWG',name:'Thế Giới Di Động',exchange:'HOSE',sector:'Bán lẻ',price:66100,change:-1.12,volume:3400000,marketCap:45000000000000,type:'stock',pe:24.6,pb:3.4,high52w:70400,low52w:41000,avgVolume:3000000,liquidity:'Cao'},
    {ticker:'SSI',name:'Chứng khoán SSI',exchange:'HOSE',sector:'Tài chính',price:31200,change:0.65,volume:5600000,marketCap:32000000000000,type:'stock',pe:18.3,pb:2.0,high52w:40500,low52w:23800,avgVolume:4900000,liquidity:'Cao'},
    {ticker:'VIC',name:'Vingroup',exchange:'HOSE',sector:'Bất động sản',price:184500,change:-0.78,volume:1800000,marketCap:420000000000000,type:'stock',pe:38.5,pb:4.8,high52w:216000,low52w:39000,avgVolume:1600000,liquidity:'Trung bình'},
    {ticker:'TCB',name:'Techcombank',exchange:'HOSE',sector:'Tài chính',price:42800,change:1.45,volume:4200000,marketCap:310000000000000,type:'stock',pe:9.8,pb:1.4,high52w:45200,low52w:28600,avgVolume:3700000,liquidity:'Cao'},
    {ticker:'ACB',name:'Á Châu Bank',exchange:'HOSE',sector:'Tài chính',price:32400,change:0.92,volume:2800000,marketCap:95000000000000,type:'stock',pe:7.6,pb:1.5,high52w:35200,low52w:22400,avgVolume:2500000,liquidity:'Cao'},
])

export const loading = ref(false)
export const searchQuery = ref('')
export const exchange = ref('')
export const assetType = ref('')
export const sectorFilter = ref('')
export const watchlist = ref<Security[]>([])

// Toast state — replaces browser alert() calls (FIN-003)
export const toastList = ref<Array<{ id: number; message: string; isError: boolean }>>([])
let toastCounter = 0

export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => {
        toastList.value = toastList.value.filter(t => t.id !== id)
    }, 4000)
}

export const sectorOptions = computed(() => Array.from(new Set(allSecurities.value.map(s=>s.sector))).sort())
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
        showToast(t('SEC001_30'), true)
        return
    }
    watchlist.value.push(row)
    showToast(t('SEC001_56'))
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




export function exportCsv(): void {
    const header = ['ticker','name','exchange','sector','type','price','change','volume','marketCap','pe','pb']
    const rows = results.value.map(s => [s.ticker,s.name,s.exchange,s.sector,s.type,s.price,s.change,s.volume,s.marketCap,s.pe??'',s.pb??''])
    const csv = [header,...rows].map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(',')).join('\n')
    const blob = new Blob([`\ufeff${csv}`], {type:'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a=document.createElement('a'); a.href=url; a.download=`securities-${new Date().toISOString().slice(0,10)}.csv`; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url)
}
export function pctFrom52w(s: Security): number { const r=s.high52w-s.low52w; return r? ((s.price-s.low52w)/r)*100 : 0 }
export function volVsAvg(s: Security): number { return s.avgVolume? (s.volume/s.avgVolume)*100 : 0 }
