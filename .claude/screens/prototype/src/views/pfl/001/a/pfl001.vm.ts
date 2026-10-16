import {currentLang, setLanguage} from '@/composables/useLanguage'

/**
 * PFL001 - Danh sách danh mục đầu tư
 * ViewModel - Logic & State
 * Data Source: .claude/screens/PFL/001/a/pfl-001.html
 */
import {ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        // Page
        'PFL001_1': 'Danh mục đầu tư',
        'PFL001_2': 'Xuất Excel',
        'PFL001_3': '+ Tạo mới',
        // KPIs
        'PFL001_10': 'Tổng giá trị',
        'PFL001_12': '▲ 8.46% từ chi phí',
        'PFL001_13': 'Tất cả danh mục · 2 hoạt động',
        'PFL001_14': 'Tổng lãi/lỗ',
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
        'PFL001_44': 'Vị thế',
        'PFL001_45': 'Trạng thái',
        'PFL001_46': 'Hành động',
        'PFL001_50': 'Xem',
        'PFL001_51': 'Sửa',
        'PFL001_52': 'Xóa',
        'PFL001_60': 'Ngừng',
        // Create modal
        'PFL001_70': 'Tạo danh mục mới',
        'PFL001_71': 'Tên danh mục',
        'PFL001_72': 'VD: Danh mục chính',
        'PFL001_73': 'Mô tả',
        'PFL001_74': 'Mô tả chiến lược đầu tư danh mục...',
        'PFL001_75': 'Tiền tệ',
        'PFL001_76': 'Việt Nam Đồng (VND)',
        'PFL001_77': 'US Dollar (USD)',
        'PFL001_80': 'Trạng thái',
        'PFL001_90': 'Hủy',
        'PFL001_91': 'Tạo',
        // Delete modal
        'PFL001_92': 'Xác nhận xóa',
        'PFL001_93': 'Bạn có chắc muốn xóa danh mục',
        'PFL001_94': 'không?',
        'PFL001_95': 'Hành động này không thể hoàn tác.',
    },
    en: {
        'PFL001_1': 'Portfolio List',
        'PFL001_2': 'Export Excel',
        'PFL001_3': '+ New',
        'PFL001_10': 'Total AUM',
        'PFL001_12': '▲ 8.46% from cost',
        'PFL001_13': 'All portfolios · 2 active',
        'PFL001_14': 'Total P/L',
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
        'PFL001_44': 'Positions',
        'PFL001_45': 'Status',
        'PFL001_46': 'Actions',
        'PFL001_50': 'View',
        'PFL001_51': 'Edit',
        'PFL001_52': 'Delete',
        'PFL001_60': 'Inactive',
        'PFL001_70': 'Create New Portfolio',
        'PFL001_71': 'Portfolio Name',
        'PFL001_72': 'e.g., Main Portfolio',
        'PFL001_73': 'Description',
        'PFL001_74': 'Describe investment strategy...',
        'PFL001_75': 'Currency',
        'PFL001_76': 'Vietnamese Dong (VND)',
        'PFL001_77': 'US Dollar (USD)',
        'PFL001_80': 'Status',
        'PFL001_90': 'Cancel',
        'PFL001_91': 'Create',
        'PFL001_92': 'Confirm Delete',
        'PFL001_93': 'Are you sure you want to delete portfolio',
        'PFL001_94': '?',
        'PFL001_95': 'This action cannot be undone.',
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
    value: number
    pl: number
    plPercent: number
    positions: number
    status: 'ACTIVE' | 'INACTIVE'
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
        status: 'ACTIVE'
    },
    {
        id: 'pfl-002',
        name: 'Danh mục dài hạn',
        value: 80000000,
        pl: 5000000,
        plPercent: 6.67,
        positions: 3,
        status: 'ACTIVE'
    },
    {
        id: 'pfl-003',
        name: 'Danh mục ngắn hạn',
        value: 20000000,
        pl: -500000,
        plPercent: -2.44,
        positions: 2,
        status: 'INACTIVE'
    }
]

export function getPortfolioList(query?: { search?: string; status?: string }): Portfolio[] {
    let data = [..._mockData]

    if (query?.search?.trim()) {
        const search = query.search.toLowerCase()
        data = data.filter(r => r.name.toLowerCase().includes(search))
    }

    if (query?.status && query.status.length > 0) {
        data = data.filter(r => r.status === query.status)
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
        pendingOrders: 2
    }
}

// ============================================================
// LAYER 3: Dialog Service
// ============================================================
export const showCreateModal = ref(false)
export const showDeleteModal = ref(false)
export const deleteTarget = ref<Portfolio | null>(null)

export function openCreateModal() {
    showCreateModal.value = true
}

export function closeCreateModal() {
    showCreateModal.value = false
}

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

export function exportExcel() {
    console.log('Export Excel')
    alert('Xuất Excel - MOCK')
}

export function viewPortfolio(portfolio: Portfolio) {
    // Navigation handled by component (needs setup-context router)
    console.log('[Mock] View portfolio:', portfolio.id)
}

export function editPortfolio(portfolio: Portfolio) {
    console.log('Edit:', portfolio.id)
    alert('Sửa danh mục - MOCK')
}

export function filterPortfolios() {
    // Filter is reactive, no action needed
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



