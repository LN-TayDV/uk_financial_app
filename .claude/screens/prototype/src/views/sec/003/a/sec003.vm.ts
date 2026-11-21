import {currentLang} from '@/composables/useLanguage'

/**
 * SEC003 — Watchlist / Securities Analytics
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'SEC003A_1': 'Danh sách theo dõi',
        'SEC003A_10': 'Tên danh sách',
        'SEC003A_11': 'Tìm mã hoặc tên chứng khoán...',
        'SEC003A_12': 'Tạo mới',
        'SEC003A_13': 'Hủy',
        'SEC003A_14': 'Đã đạt giới hạn 50 chứng khoán',
        'SEC003A_15': 'Chứng khoán đã có trong danh sách',
        'SEC003A_16': 'Mặc định',
        'SEC003A_17': 'Đang tải...',
        'SEC003A_18': 'Không có dữ liệu',
        'SEC003A_19': 'Đã xảy ra lỗi',
        'SEC003A_2': 'Thay đổi',
        'SEC003A_20': 'Đổi tên',
        'SEC003A_21': 'Xóa danh sách',
        'SEC003A_22': 'Thêm chứng khoán',
        'SEC003A_23': 'Xuất',
        'SEC003A_24': 'Thao tác hàng loạt',
        'SEC003A_25': 'Chi tiết',
        'SEC003A_26': 'Tăng',
        'SEC003A_27': 'Giảm',
        'SEC003A_28': 'Đóng',
        'SEC003A_29': 'Xóa khỏi danh sách',
        'SEC003A_3': '% Thay đổi',
        'SEC003A_30': 'Mã',
        'SEC003A_31': 'Tên',
        'SEC003A_32': 'Giá',
        'SEC003A_33': 'Vui lòng nhập tên danh sách',
        'SEC003A_34': 'Tên danh sách này đã tồn tại',
        'SEC003A_35': 'Không thể xóa danh sách mặc định',
        'SEC003A_36': 'Vui lòng nhập mã chứng khoán',
        'SEC003A_37': 'Thao tác',
        'SEC003A_38': 'Thao tác',
        'SEC003A_39': 'Chứng khoán có sẵn',
        'SEC003A_4': '{count} chứng khoán',
        'SEC003A_40': 'Đã tạo danh sách mới',
        'SEC003A_41': 'Đã đổi tên danh sách',
        'SEC003A_42': 'Đã xóa danh sách',
        'SEC003A_43': 'Đã thêm chứng khoán vào danh sách',
        'SEC003A_44': 'Tạo watchlist đầu tiên để bắt đầu theo dõi chứng khoán',
        'SEC003A_45': 'Lọc chứng khoán',
        'SEC003A_46': 'Không tìm thấy chứng khoán',
        'SEC003A_47': 'Không tìm thấy chứng khoán phù hợp',
        'SEC003A_48': 'Danh sách chứng khoán',
        'SEC003A_5': 'Bạn chưa có watchlist nào',
        'SEC003A_6': 'Danh sách trống. Thêm chứng khoán',
        'SEC003A_7': 'Đã xảy ra lỗi. Thử lại',
        'SEC003A_8': 'Xác nhận xóa?',
        'SEC003A_9': 'Bạn có chắc muốn xóa danh sách này không?'
    },
    en: {
        'SEC003A_1': 'Watchlist',
        'SEC003A_10': 'List Name',
        'SEC003A_11': 'Search symbol or name...',
        'SEC003A_12': 'Create New',
        'SEC003A_13': 'Cancel',
        'SEC003A_14': 'Limit of 50 securities reached',
        'SEC003A_15': 'Security already in list',
        'SEC003A_16': 'Default',
        'SEC003A_17': 'Loading...',
        'SEC003A_18': 'No data',
        'SEC003A_19': 'Error occurred',
        'SEC003A_2': 'Change',
        'SEC003A_20': 'Rename',
        'SEC003A_21': 'Delete List',
        'SEC003A_22': 'Add Securities',
        'SEC003A_23': 'Export',
        'SEC003A_24': 'Bulk Action',
        'SEC003A_25': 'Details',
        'SEC003A_26': 'Up',
        'SEC003A_27': 'Down',
        'SEC003A_28': 'Close',
        'SEC003A_29': 'Remove from List',
        'SEC003A_3': '% Change',
        'SEC003A_30': 'Symbol',
        'SEC003A_31': 'Name',
        'SEC003A_32': 'Price',
        'SEC003A_33': 'Please enter a list name',
        'SEC003A_34': 'A list with this name already exists',
        'SEC003A_35': 'Cannot delete the default list',
        'SEC003A_36': 'Please enter a security symbol',
        'SEC003A_37': 'Actions',
        'SEC003A_38': 'Actions',
        'SEC003A_39': 'Available securities',
        'SEC003A_4': '{count} securities',
        'SEC003A_40': 'List created',
        'SEC003A_41': 'List renamed',
        'SEC003A_42': 'List deleted',
        'SEC003A_43': 'Security added to list',
        'SEC003A_44': 'Create your first watchlist to start tracking securities',
        'SEC003A_45': 'Filter securities',
        'SEC003A_46': 'No securities found',
        'SEC003A_47': 'No matching securities found',
        'SEC003A_48': 'Securities list',
        'SEC003A_5': 'You have no watchlists',
        'SEC003A_6': 'Empty list. Add securities',
        'SEC003A_7': 'Error occurred. Try again',
        'SEC003A_8': 'Confirm delete?',
        'SEC003A_9': 'Are you sure you want to delete this list?'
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

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function selectWatchlist(wl: Watchlist) {
    selectedWatchlist.value = wl
}

// UI state for dialogs — replaces browser prompt()/confirm() (FIN-003)
export const createDialogOpen = ref(false)
export const createWatchlistName = ref('')
export const deleteConfirmOpen = ref(false)
export const deleteConfirmTarget = ref<Watchlist | null>(null)
export const renameTargetId = ref<string | null>(null)

export function openCreateDialog() {
    createWatchlistName.value = ''
    createDialogOpen.value = true
    renameTargetId.value = null
}

export function closeCreateDialog() {
    createDialogOpen.value = false
}

export function confirmCreateWatchlist() {
    const name = createWatchlistName.value.trim()
    if (!name) {
        showToast(t('SEC003_A1'), true)
        return
    }
    if (watchlists.value.some(w => w.name === name)) {
        showToast(t('SEC003_A2'), true)
        return
    }
    const id = String(Date.now())
    watchlists.value.push({
        id,
        name,
        isDefault: false,
        items: []
    })
    createDialogOpen.value = false
    showToast(t('SEC003_B1'))
}

export function openRenameDialog(wl: Watchlist) {
    createWatchlistName.value = wl.name
    createDialogOpen.value = true
    renameTargetId.value = wl.id
}

export function confirmRenameWatchlist() {
    const wl = watchlists.value.find(w => w.id === renameTargetId.value)
    if (!wl) {
        createDialogOpen.value = false
        return
    }
    const name = createWatchlistName.value.trim()
    if (!name) {
        showToast(t('SEC003_A1'), true)
        return
    }
    if (watchlists.value.some(w => w.id !== wl.id && w.name === name)) {
        showToast(t('SEC003_A2'), true)
        return
    }
    wl.name = name
    createDialogOpen.value = false
    renameTargetId.value = null
    showToast(t('SEC003_B2'))
}

export function confirmDialogAction() {
    if (renameTargetId.value) {
        confirmRenameWatchlist()
    } else {
        confirmCreateWatchlist()
    }
}

export function openDeleteDialog(wl: Watchlist) {
    if (wl.isDefault) {
        showToast(t('SEC003_A3'), true)
        return
    }
    deleteConfirmTarget.value = wl
    deleteConfirmOpen.value = true
}

export function closeDeleteDialog() {
    deleteConfirmOpen.value = false
    deleteConfirmTarget.value = null
}

export function confirmDeleteWatchlist() {
    const wl = deleteConfirmTarget.value
    if (!wl) return
    const idx = watchlists.value.findIndex(w => w.id === wl.id)
    if (idx !== -1) watchlists.value.splice(idx, 1)
    if (selectedWatchlist.value?.id === wl.id) {
        selectedWatchlist.value = watchlists.value.length > 0 ? watchlists.value[0] : null
    }
    deleteConfirmOpen.value = false
    deleteConfirmTarget.value = null
    showToast(t('SEC003_B3'))
}

// Add security dialog state
export const addDialogOpen = ref(false)
export const securityTickerInput = ref('')

export function addSecurityPrompt() {
    addDialogOpen.value = true
    securityTickerInput.value = ''
}

export function closeAddDialog() {
    addDialogOpen.value = false
    securityTickerInput.value = ''
}

export function confirmAddSecurity() {
    addSecurity(securityTickerInput.value)
    addDialogOpen.value = false
    securityTickerInput.value = ''
}

export function addSecurity(ticker: string) {
    if (!selectedWatchlist.value) return
    if (!ticker) {
        showToast(t('SEC003_A4'), true)
        return
    }
    if (selectedWatchlist.value.items.some(i => i.ticker === ticker)) {
        showToast(t('SEC003_22'), true)
        return
    }
    if (selectedWatchlist.value.items.length >= 50) {
        showToast(t('SEC003_21'), true)
        return
    }
    selectedWatchlist.value.items.push({
        ticker,
        name: ticker,
        price: 0,
        change: 0,
        changePct: 0
    })
    showToast(t('SEC003_B4'))
}

export function removeSecurity(ticker: string) {
    if (!selectedWatchlist.value) return
    const idx = selectedWatchlist.value.items.findIndex(i => i.ticker === ticker)
    if (idx !== -1) selectedWatchlist.value.items.splice(idx, 1)
}

export function fmtMoney(v: number): string {
    return v.toLocaleString('vi-VN')
}


