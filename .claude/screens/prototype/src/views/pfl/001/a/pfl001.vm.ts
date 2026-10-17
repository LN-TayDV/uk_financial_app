import {currentLang, setLanguage} from '@/composables/useLanguage'
import {useNavigationContext} from '@/composables/useNavigationContext'

/**
 * PFL001 - Danh sách danh mục đầu tư
 * ViewModel - Logic & State
 * Data Source: .claude/screens/PFL/001/a/pfl-001.html
 */
import {reactive, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================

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
        'PFL001_53': 'Thao tác hàng loạt',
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
        'PFL001_53': 'Bulk Action',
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
        currency: 'VND',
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

export const newPortfolio = reactive<Partial<Portfolio> & { currency: string; status: string }>({
    name: '',
    description: '',
    currency: 'VND',
    status: 'ACTIVE'
})

// Edit modal state (PFL-001a opens PFL-002b edit context inline)
export const editModalOpen = ref(false)
export const editingPortfolio = ref<Portfolio | null>(null)
export const editForm = reactive<Partial<Portfolio> & { currency: string; status: string }>({
    name: '',
    description: '',
    currency: 'VND',
    status: 'ACTIVE'
})

// Toast
export const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

export function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

export function exportExcel() {
    const data = getPortfolioList({search: searchQuery.value, status: statusFilter.value})
    const headers = ['Tên danh mục', 'Giá trị', 'Lãi/Lỗ', '%', 'Vị thế', 'Trạng thái']
    const rows = data.map(p => [
        p.name,
        formatCurrency(p.value),
        formatCurrency(p.pl),
        formatPercent(p.plPercent),
        String(p.positions),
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

export function viewPortfolio(portfolio: Portfolio) {
    const {navigateToChild} = useNavigationContext()
    navigateToChild('PFL002A', {portfolioId: portfolio.id})
}

export function editPortfolio(portfolio: Portfolio) {
    editingPortfolio.value = portfolio
    editForm.name = portfolio.name
    editForm.description = portfolio.description || ''
    editForm.currency = portfolio.currency || 'VND'
    editForm.status = portfolio.status
    editModalOpen.value = true
}

export function closeEditModal() {
    editModalOpen.value = false
    editingPortfolio.value = null
    editForm.name = ''
    editForm.description = ''
    editForm.currency = 'VND'
    editForm.status = 'ACTIVE'
}

export function saveEdit() {
    if (!editForm.name?.trim()) {
        showToast(t('PFL001_101'), 'error')
        return
    }
    if (!editingPortfolio.value) return
    const idx = _mockData.findIndex(p => p.id === editingPortfolio.value!.id)
    if (idx === -1) return
    _mockData[idx] = {
        ..._mockData[idx],
        name: editForm.name!.trim(),
        description: editForm.description!,
        currency: editForm.currency as 'VND' | 'USD',
        status: editForm.status as 'ACTIVE' | 'INACTIVE'
    }
    closeEditModal()
    showToast(t('PFL001_97'), 'success')
}

export function createPortfolio() {
    if (!newPortfolio.name) {
        showToast(t('PFL001_101'), 'error')
        return
    }
    // Kiểm tra trùng tên (BR-PFL002B-01 spirit: unique per user)
    const exists = _mockData.some(p => p.name.trim().toLowerCase() === newPortfolio.name!.trim().toLowerCase())
    if (exists) {
        showToast('Tên danh mục đã tồn tại', 'error')
        return
    }
    const created: Portfolio = {
        id: 'pfl-new-' + Date.now(),
        name: newPortfolio.name!.trim(),
        description: newPortfolio.description || '',
        value: 0,
        pl: 0,
        plPercent: 0,
        positions: 0,
        status: newPortfolio.status as 'ACTIVE' | 'INACTIVE',
        currency: newPortfolio.currency as 'VND' | 'USD'
    }
    _mockData.push(created)
    closeCreateModal()
    showToast(t('PFL001_98'), 'success')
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



