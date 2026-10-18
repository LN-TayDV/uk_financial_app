import {currentLang, setLanguage} from '@/composables/useLanguage'
import {useNavigationContext} from '@/composables/useNavigationContext'

/**
 * PFL001 - Danh sách danh mục đầu tư
 * ViewModel - Logic & State
 * Data Source: .claude/screens/PFL/001/a/pfl-001.html
 */
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        // Page
        'PFL001_1': 'Danh mục đầu tư',
        'PFL001_2': 'Xuất Excel',
        'PFL001_3': '+ Tạo mới',
        'PFL001_4': 'Làm mới',
        // KPIs
        'PFL001_10': 'Tổng giá trị',
        'PFL001_11': '250.000.000 đ',
        'PFL001_12': '▲ 8.46% từ chi phí',
        'PFL001_13': 'Tất cả danh mục · 2 hoạt động',
        'PFL001_14': 'Tổng lãi/lỗ',
        'PFL001_15': '+19.500.000 đ',
        'PFL001_16': '▲ 8.46%',
        'PFL001_17': 'Từ 3 danh mục',
        'PFL001_18': 'Số danh mục',
        'PFL001_19': '3',
        'PFL001_20': '▲ 2 hoạt động',
        'PFL001_21': '1 ngừng hoạt động',
        'PFL001_22': 'Lệnh chờ',
        'PFL001_23': '2',
        'PFL001_24': '▲ Chờ khớp',
        'PFL001_25': 'TRC buy 100 · VNM sell 50',
        // Search
        'PFL001_26': 'Tìm kiếm danh mục',
        'PFL001_27': 'Tìm kiếm danh mục...',
        'PFL001_28': 'Lọc theo trạng thái',
        'PFL001_29': 'Tất cả trạng thái',
        'PFL001_30': 'Hoạt động',
        'PFL001_31': 'Ngừng hoạt động',
        // Table
        'PFL001_32': 'Danh sách danh mục',
        'PFL001_33': '3 danh mục',
        'PFL001_40': 'Tên danh mục',
        'PFL001_41': 'Giá trị (đ)',
        'PFL001_42': 'Lãi/Lỗ (đ)',
        'PFL001_43': '%',
        'PFL001_44': 'Lệnh chờ',
        'PFL001_45': 'Cấp phân thinh',
        'PFL001_46': 'Trạng thái',
        'PFL001_50': 'Xem',
        'PFL001_51': 'Sửa',
        'PFL001_52': 'Xóa',
        'PFL001_53': 'Thao tác hàng loạt',
        'PFL001_60': 'Ngừng',
        // Currency filter
        'PFL001_61': 'Lọc theo tiền tệ',
        'PFL001_62': 'Tất cả tiền tệ',
        'PFL001_63': 'Việt Nam Đồng (VND)',
        'PFL001_64': 'US Dollar (USD)',
        // Pagination
        'PFL001_65': 'Trang',
        'PFL001_66': 'của',
        // Empty state
        'PFL001_67': 'Chưa có danh mục nào',
        'PFL001_68': 'Tạo danh mục đầu tiên',
        // Loading/Error
        'PFL001_69': 'Đang tải...',
        'PFL001_70': 'Không thể tải danh sách danh mục',
        'PFL001_71': 'Thử lại',
        // Create modal
        'PFL001_72': 'Tạo danh mục mới',
        'PFL001_73': 'Tên danh mục',
        'PFL001_74': 'VD: Danh mục chính',
        'PFL001_75': 'Mô tả',
        'PFL001_76': 'Mô tả chiến lược đầu tư danh mục...',
        'PFL001_77': 'Tiền tệ',
        'PFL001_78': 'Việt Nam Đồng (VND)',
        'PFL001_79': 'US Dollar (USD)',
        'PFL001_80': 'Trạng thái',
        'PFL001_81': 'Hủy',
        'PFL001_82': 'Tạo',
        // Delete modal
        'PFL001_92': 'Xác nhận xóa',
        'PFL001_93': 'Bạn có chắc muốn xóa danh mục',
        'PFL001_94': 'không?',
        'PFL001_95': 'Hành động này không thể hoàn tác.',
        // Edit modal
        'PFL001_96': 'Sửa danh mục',
        'PFL001_97': 'Đã cập nhật danh mục',
        'PFL001_98': 'Đã tạo danh mục',
        'PFL001_99': 'Đã xóa danh mục',
        // Toast
        'PFL001_100': 'Thao tác thành công',
        'PFL001_101': 'Tên danh mục là bắt buộc'
    },
    en: {
        'PFL001_1': 'Portfolio List',
        'PFL001_2': 'Export Excel',
        'PFL001_3': '+ New',
        'PFL001_4': 'Refresh',
        'PFL001_10': 'Total AUM',
        'PFL001_11': '250,000,000 VND',
        'PFL001_12': '▲ 8.46% from cost',
        'PFL001_13': 'All portfolios · 2 active',
        'PFL001_14': 'Total P/L',
        'PFL001_15': '+19,500,000 VND',
        'PFL001_16': '▲ 8.46%',
        'PFL001_17': 'From 3 portfolios',
        'PFL001_18': 'Portfolio Count',
        'PFL001_19': '3',
        'PFL001_20': '▲ 2 active',
        'PFL001_21': '1 inactive',
        'PFL001_22': 'Pending Orders',
        'PFL001_23': '2',
        'PFL001_24': '▲ Awaiting fill',
        'PFL001_25': 'TRC buy 100 · VNM sell 50',
        'PFL001_26': 'Search portfolios',
        'PFL001_27': 'Search portfolios...',
        'PFL001_28': 'Filter by status',
        'PFL001_29': 'All statuses',
        'PFL001_30': 'Active',
        'PFL001_31': 'Inactive',
        'PFL001_32': 'Portfolio List',
        'PFL001_33': '3 portfolios',
        'PFL001_40': 'Portfolio Name',
        'PFL001_41': 'Value (VND)',
        'PFL001_42': 'P/L (VND)',
        'PFL001_43': '%',
        'PFL001_44': 'Pending Orders',
        'PFL001_45': 'Allocation %',
        'PFL001_46': 'Status',
        'PFL001_50': 'View',
        'PFL001_51': 'Edit',
        'PFL001_52': 'Delete',
        'PFL001_53': 'Bulk Action',
        'PFL001_60': 'Inactive',
        'PFL001_61': 'Filter by currency',
        'PFL001_62': 'All currencies',
        'PFL001_63': 'Vietnamese Dong (VND)',
        'PFL001_64': 'US Dollar (USD)',
        'PFL001_65': 'Page',
        'PFL001_66': 'of',
        'PFL001_67': 'No portfolios yet',
        'PFL001_68': 'Create first portfolio',
        'PFL001_69': 'Loading...',
        'PFL001_70': 'Failed to load portfolios',
        'PFL001_71': 'Retry',
        'PFL001_72': 'Create New Portfolio',
        'PFL001_73': 'Portfolio Name',
        'PFL001_74': 'e.g., Main Portfolio',
        'PFL001_75': 'Description',
        'PFL001_76': 'Describe investment strategy...',
        'PFL001_77': 'Currency',
        'PFL001_78': 'Vietnamese Dong (VND)',
        'PFL001_79': 'US Dollar (USD)',
        'PFL001_80': 'Status',
        'PFL001_81': 'Cancel',
        'PFL001_82': 'Create',
        'PFL001_92': 'Confirm Delete',
        'PFL001_93': 'Are you sure you want to delete portfolio',
        'PFL001_94': '?',
        'PFL001_95': 'This action cannot be undone.',
        'PFL001_96': 'Edit Portfolio',
        'PFL001_97': 'Portfolio updated',
        'PFL001_98': 'Portfolio created',
        'PFL001_99': 'Portfolio deleted',
        'PFL001_100': 'Action succeeded',
        'PFL001_101': 'Portfolio name is required'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export function toggleLang() {
    setLanguage(currentLang.value === 'vi' ? 'en' : 'vi')
}

// ============================================================
// LAYER 2: Domain Data Source (Mock)
// ============================================================
export interface Portfolio {
    id: string
    name: string
    description?: string
    value: number
    pl: number
    plPercent: number
    positions: number
    pendingOrders: number
    allocationPercent: number
    status: 'ACTIVE' | 'INACTIVE'
    currency: 'VND' | 'USD'
}

export interface PortfolioSummary {
    totalAUM: number
    totalPL: number
    portfolioCount: number
    activeCount: number
    inactiveCount: number
    pendingOrders: number
}

const _mockData: Portfolio[] = [
    {
        id: 'pfl-001',
        name: 'Danh mục chính',
        value: 150000000,
        pl: 15000000,
        plPercent: 11.11,
        positions: 5,
        pendingOrders: 3,
        allocationPercent: 52.3,
        currency: 'VND',
        status: 'ACTIVE'
    },
    {
        id: 'pfl-002',
        name: 'Danh mục dài hạn',
        value: 80000000,
        pl: 5000000,
        plPercent: 6.67,
        positions: 3,
        pendingOrders: 1,
        allocationPercent: 38.2,
        currency: 'VND',
        status: 'ACTIVE'
    },
    {
        id: 'pfl-003',
        name: 'Danh mục ngắn hạn',
        value: 20000000,
        pl: -500000,
        plPercent: -2.44,
        positions: 2,
        pendingOrders: 0,
        allocationPercent: 9.5,
        currency: 'VND',
        status: 'INACTIVE'
    }
]

export function getPortfolioList(query?: { search?: string; status?: string; currency?: string }): Portfolio[] {
    let data = [..._mockData]

    if (query?.search?.trim()) {
        const search = query.search.toLowerCase()
        data = data.filter(r => r.name.toLowerCase().includes(search))
    }

    if (query?.status && query.status.length > 0) {
        data = data.filter(r => r.status === query.status)
    }

    if (query?.currency && query.currency.length > 0) {
        data = data.filter(r => r.currency === query.currency)
    }

    return data
}

export function getPortfolioSummary(): PortfolioSummary {
    const data = _mockData
    const totalAUM = data.reduce((sum, p) => sum + p.value, 0)
    const totalPL = data.reduce((sum, p) => sum + p.pl, 0)
    const activeCount = data.filter(p => p.status === 'ACTIVE').length
    const inactiveCount = data.filter(p => p.status === 'INACTIVE').length

    return {
        totalAUM,
        totalPL,
        portfolioCount: data.length,
        activeCount,
        inactiveCount,
        pendingOrders: data.reduce((sum, p) => sum + p.pendingOrders, 0)
    }
}

// ============================================================
// LAYER 3: Dialog Service (Delete modal only - Create/Edit use PFL-002b modal via ModalHost)
// ============================================================
export const showDeleteModal = ref(false)
export const deleteTarget = ref<Portfolio | null>(null)

export function confirmDelete(portfolio: Portfolio) {
    deleteTarget.value = portfolio
    showDeleteModal.value = true
}

export function closeDeleteModal() {
    showDeleteModal.value = false
    deleteTarget.value = null
}

export function deletePortfolio() {
    if (deleteTarget.value) {
        const idx = _mockData.findIndex(p => p.id === deleteTarget.value!.id)
        if (idx !== -1) {
            _mockData.splice(idx, 1)
        }
    }
    closeDeleteModal()
}

// ============================================================
// LAYER 4: Screen State & Actions
// ============================================================
export const loading = ref(false)
export const searchQuery = ref('')
export const statusFilter = ref('')
export const currencyFilter = ref('')
export const currentPage = ref(1)
export const pageSize = 10

export const error = ref<string | null>(null)

// Toast
export const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

export function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

export function exportExcel() {
    const data = getPortfolioList({search: searchQuery.value, status: statusFilter.value, currency: currencyFilter.value})
    const headers = ['Tên danh mục', 'Giá trị', 'Lãi/Lỗ', '%', 'Lệnh chờ', 'Cấp phân thinh', 'Trạng thái']
    const rows = data.map(p => [
        p.name,
        formatCurrency(p.value),
        formatCurrency(p.pl),
        formatPercent(p.plPercent),
        String(p.pendingOrders),
        p.allocationPercent.toFixed(1) + '%',
        p.status
    ])
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `danh-muc-dau-tu-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast(t('PFL001_98'), 'success')
}

export function refreshData() {
    loading.value = true
    error.value = null
    // Simulate API call
    setTimeout(() => {
        loading.value = false
        showToast('Đã làm mới dữ liệu', 'success')
    }, 500)
}

export function viewPortfolio(portfolio: Portfolio) {
    const {navigateToChild} = useNavigationContext()
    navigateToChild('PFL002A', {portfolioId: portfolio.id})
}

export function retryLoad() {
    error.value = null
    // Trigger reload
    refreshData()
}

// Total filtered count (for toolbar display)
export const totalFilteredCount = computed(() => {
    return getPortfolioList({search: searchQuery.value, status: statusFilter.value, currency: currencyFilter.value}).length
})

// Pagination
export const totalPages = computed(() => {
    const data = getPortfolioList({search: searchQuery.value, status: statusFilter.value, currency: currencyFilter.value})
    return Math.ceil(data.length / pageSize) || 1
})

export const paginatedPortfolios = computed(() => {
    const data = getPortfolioList({search: searchQuery.value, status: statusFilter.value, currency: currencyFilter.value})
    const start = (currentPage.value - 1) * pageSize
    return data.slice(start, start + pageSize)
})

export function goToPage(page: number) {
    if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page
    }
}

export function nextPage() {
    goToPage(currentPage.value + 1)
}

export function prevPage() {
    goToPage(currentPage.value - 1)
}

// Format helpers
export function formatCurrency(value: number): string {
    return value.toLocaleString('vi-VN')
}

export function formatPercent(value: number): string {
    const sign = value >= 0 ? '+' : ''
    return `${sign}${value.toFixed(2)}%`
}

export function formatAUM(value: number): string {
    if (value >= 1000000000) {
        return `${(value / 1000000000).toFixed(3)} tỷ`
    }
    if (value >= 1000000) {
        return `${(value / 1000000).toFixed(0)} triệu`
    }
    return value.toLocaleString('vi-VN')
}

export function formatAllocation(value: number): string {
    return value.toFixed(1) + '%'
}



