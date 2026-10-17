import {currentLang} from '@/composables/useLanguage'

/**
 * SEC003 — Watchlist / Securities Analytics
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'SEC003_1': 'Danh sách theo dõi',
        'SEC003_2': 'Tạo mới',
        'SEC003_3': 'Đổi tên',
        'SEC003_4': 'Xóa danh sách',
        'SEC003_5': 'Thêm chứng khoán',
        'SEC003_6': 'Xóa khỏi danh sách',
        'SEC003_7': 'Mã',
        'SEC003_8': 'Tên',
        'SEC003_9': 'Giá',
        'SEC003_10': 'Thay đổi',
        'SEC003_11': '% Thay đổi',
        'SEC003_12': '{count} chứng khoán',
        'SEC003_13': 'Bạn chưa có watchlist nào',
        'SEC003_14': 'Danh sách trống. Thêm chứng khoán',
        'SEC003_15': 'Đã xảy ra lỗi. Thử lại',
        'SEC003_16': 'Xác nhận xóa?',
        'SEC003_17': 'Bạn có chắc muốn xóa danh sách này không?',
        'SEC003_18': 'Tên danh sách',
        'SEC003_19': 'Tìm mã hoặc tên chứng khoán...',
        'SEC003_20': 'Hủy',
        'SEC003_21': 'Đã đạt giới hạn 50 chứng khoán',
        'SEC003_22': 'Chứng khoán đã có trong danh sách',
        'SEC003_23': 'Mặc định',
        'SEC003_24': 'Đang tải...',
        'SEC003_25': 'Không có dữ liệu',
        'SEC003_26': 'Đã xảy ra lỗi',
        'SEC003_50': 'Xuất',
        'SEC003_51': 'Thao tác hàng loạt',
        'SEC003_52': 'Chi tiết',
        'SEC003_53': 'Tăng',
        'SEC003_54': 'Giảm',
        'SEC003_55': 'Đóng',
    },
    en: {
        'SEC003_1': 'Watchlist',
        'SEC003_2': 'Create New',
        'SEC003_3': 'Rename',
        'SEC003_4': 'Delete List',
        'SEC003_5': 'Add Securities',
        'SEC003_6': 'Remove from List',
        'SEC003_7': 'Symbol',
        'SEC003_8': 'Name',
        'SEC003_9': 'Price',
        'SEC003_10': 'Change',
        'SEC003_11': '% Change',
        'SEC003_12': '{count} securities',
        'SEC003_13': 'You have no watchlists',
        'SEC003_14': 'Empty list. Add securities',
        'SEC003_15': 'Error occurred. Try again',
        'SEC003_16': 'Confirm delete?',
        'SEC003_17': 'Are you sure you want to delete this list?',
        'SEC003_18': 'List Name',
        'SEC003_19': 'Search symbol or name...',
        'SEC003_20': 'Cancel',
        'SEC003_21': 'Limit of 50 securities reached',
        'SEC003_22': 'Security already in list',
        'SEC003_23': 'Default',
        'SEC003_24': 'Loading...',
        'SEC003_25': 'No data',
        'SEC003_26': 'Error occurred',
        'SEC003_50': 'Export',
        'SEC003_51': 'Bulk Action',
        'SEC003_52': 'Details',
        'SEC003_53': 'Up',
        'SEC003_54': 'Down',
        'SEC003_55': 'Close',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface WatchlistItem {
    ticker: string
    name: string
    price: number
    change: number
    changePct: number
}

export interface Watchlist {
    id: string
    name: string
    isDefault: boolean
    items: WatchlistItem[]
}

export const watchlists = ref<Watchlist[]>([
    {
        id: '1',
        name: 'Watchlist mặc định',
        isDefault: true,
        items: [
            {ticker: 'FPT', name: 'FPT Corporation', price: 136400, change: 1650, changePct: 1.24},
            {ticker: 'VNM', name: 'Vinamilk', price: 63850, change: -290, changePct: -0.45},
            {ticker: 'HPG', name: 'Hòa Phát Group', price: 27450, change: 578, changePct: 2.15},
            {ticker: 'VCB', name: 'Vietcombank', price: 89500, change: 294, changePct: 0.33}
        ]
    },
    {
        id: '2',
        name: 'Cổ phiếu ngành tài chính',
        isDefault: false,
        items: [
            {ticker: 'VCB', name: 'Vietcombank', price: 89500, change: 294, changePct: 0.33},
            {ticker: 'TCB', name: 'Techcombank', price: 42800, change: 612, changePct: 1.45},
            {ticker: 'ACB', name: 'Á Châu Bank', price: 32400, change: 295, changePct: 0.92}
        ]
    }
])

export const loading = ref(false)
export const selectedWatchlist = ref<Watchlist | null>(watchlists.value[0])

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function selectWatchlist(wl: Watchlist) {
    selectedWatchlist.value = wl
}

export function createWatchlist() {
    const name = prompt('Nhập tên watchlist:', 'Watchlist mới')
    if (!name) return
    const id = String(Date.now())
    watchlists.value.push({
        id,
        name,
        isDefault: false,
        items: []
    })
}

export function renameWatchlist(wl: Watchlist) {
    const name = prompt('Đổi tên watchlist:', wl.name)
    if (!name) return
    wl.name = name
}

export function deleteWatchlist(wl: Watchlist) {
    if (!confirm('Bạn có chắc muốn xóa watchlist "' + wl.name + '"?')) return
    const idx = watchlists.value.findIndex(w => w.id === wl.id)
    if (idx !== -1) watchlists.value.splice(idx, 1)
    if (selectedWatchlist.value?.id === wl.id) {
        selectedWatchlist.value = watchlists.value.length > 0 ? watchlists.value[0] : null
    }
}

export function addSecurity(ticker: string) {
    if (!selectedWatchlist.value) return
    if (selectedWatchlist.value.items.some(i => i.ticker === ticker)) {
        alert(ticker + ' đã có trong watchlist')
        return
    }
    if (selectedWatchlist.value.items.length >= 50) {
        alert('Đã đạt giới hạn 50 chứng khoán')
        return
    }
    selectedWatchlist.value.items.push({
        ticker,
        name: ticker,
        price: 0,
        change: 0,
        changePct: 0
    })
}

export function removeSecurity(ticker: string) {
    if (!selectedWatchlist.value) return
    const idx = selectedWatchlist.value.items.findIndex(i => i.ticker === ticker)
    if (idx !== -1) selectedWatchlist.value.items.splice(idx, 1)
}

export function fmtMoney(v: number): string {
    return v.toLocaleString('vi-VN')
}


