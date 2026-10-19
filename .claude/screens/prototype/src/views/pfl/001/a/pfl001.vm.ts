import {currentLang, setLanguage} from '@/composables/useLanguage'
import {useNavigationContext} from '@/composables/useNavigationContext'

/**
 * PFL001 - Danh sách danh mục đầu tư
 * ViewModel - Logic & State
 * Data Source: .claude/screens/PFL/001/a/pfl-001.html
 *
 * Domain trace (SPEC §12 — Damodaran BC-14 Portfolio Performance):
 *   totalValue        = NAV = Σ(qty × price) của các danh mục
 *   pl                = Unrealized Gain/Loss = NAV − CostBasis
 *   plPercent         = (NAV − Cost) / Cost × 100
 *   allocationPercent = equity % của tổng NAV (BR-PFL-001-05: < 40% → cảnh báo)
 *   pendingOrders     = số lệnh PENDING/PARTIAL (cross-reference ORD-001)
 *
 * State machine (SPEC §9): INITIAL → LOADING → LOADED | EMPTY | ERROR,
 * LOADED → DELETE_CONFIRMING → LOADED, LOADED → MODAL (PFL-002b) → LOADED.
 */
import {computed, ref, watch} from 'vue'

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
        'PFL001_47': 'Hành động',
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
        'PFL001_101': 'Tên danh mục là bắt buộc',
        // Navigation / selection / bulk delete
        'PFL001_102': 'Quay lại',
        'PFL001_103': 'Xóa danh mục đã chọn',
        'PFL001_104': 'Chọn tất cả',
        'PFL001_105': 'danh mục đã chọn',
        'PFL001_106': 'Đã làm mới dữ liệu',
        'PFL001_107': 'Xác nhận xóa danh mục đã chọn',
        'PFL001_108': 'Các danh mục đã chọn sẽ bị xóa vĩnh viễn.',
        'PFL001_109': 'Đã xuất Excel',
        'PFL001_110': 'Chọn danh mục',
        // Accessibility labels
        'PFL001_ARIA_APP': 'Màn hình PFL-001 — Danh sách danh mục đầu tư',
        'PFL001_ARIA_HEADER': 'Tiêu đề trang',
        'PFL001_ARIA_ACTIONS': 'Hành động',
        'PFL001_ARIA_EXPORT': 'Xuất dữ liệu ra Excel',
        'PFL001_ARIA_KPI': 'Tổng quan KPI',
        'PFL001_ARIA_KPI_AUM': 'Tổng giá trị',
        'PFL001_ARIA_KPI_PL': 'Tổng lãi/lỗ',
        'PFL001_ARIA_KPI_COUNT': 'Số danh mục',
        'PFL001_ARIA_KPI_PENDING': 'Lệnh chờ',
        'PFL001_ARIA_SEARCH': 'Tìm kiếm và lọc',
        'PFL001_ARIA_TABLE': 'Bảng danh mục đầu tư',
        'PFL001_ARIA_F_STATUS': 'Lọc theo trạng thái',
        'PFL001_ARIA_F_CURRENCY': 'Lọc theo tiền tệ',
        'PFL001_ARIA_MODAL_CREATE': 'Tạo danh mục mới',
        'PFL001_ARIA_MODAL_DELETE': 'Xác nhận xóa danh mục',
        'PFL001_ARIA_SELECT_ALL': 'Chọn tất cả danh mục trên trang',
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
        'PFL001_47': 'Actions',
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
        'PFL001_101': 'Portfolio name is required',
        'PFL001_102': 'Back',
        'PFL001_103': 'Delete selected portfolios',
        'PFL001_104': 'Select all',
        'PFL001_105': 'portfolios selected',
        'PFL001_106': 'Data refreshed',
        'PFL001_107': 'Confirm bulk delete',
        'PFL001_108': 'The selected portfolios will be permanently deleted.',
        'PFL001_109': 'Excel exported',
        'PFL001_110': 'Select portfolio',
        'PFL001_ARIA_APP': 'PFL-001 screen — Portfolio List',
        'PFL001_ARIA_HEADER': 'Page header',
        'PFL001_ARIA_ACTIONS': 'Actions',
        'PFL001_ARIA_EXPORT': 'Export data to Excel',
        'PFL001_ARIA_KPI': 'KPI Summary',
        'PFL001_ARIA_KPI_AUM': 'Total AUM',
        'PFL001_ARIA_KPI_PL': 'Total P/L',
        'PFL001_ARIA_KPI_COUNT': 'Portfolio Count',
        'PFL001_ARIA_KPI_PENDING': 'Pending Orders',
        'PFL001_ARIA_SEARCH': 'Search and filter',
        'PFL001_ARIA_TABLE': 'Portfolio list',
        'PFL001_ARIA_F_STATUS': 'Filter by status',
        'PFL001_ARIA_F_CURRENCY': 'Filter by currency',
        'PFL001_ARIA_MODAL_CREATE': 'Create new portfolio',
        'PFL001_ARIA_MODAL_DELETE': 'Confirm delete portfolio',
        'PFL001_ARIA_SELECT_ALL': 'Select all portfolios on this page',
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

/** Payload trả về từ modal PFL-002b (PortfolioEditVO) khi CREATE/EDIT thành công. */
export interface PortfolioMutation {
    id: string
    name: string
    description?: string
    currency?: string
    status?: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED'
}

const INITIAL_MOCK_DATA: Portfolio[] = [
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

/**
 * Nguồn dữ liệu mock (MOCK).
 * Dùng `ref` để bảng/KPI trong UI tự cập nhật khi thêm/sửa/xóa danh mục
 * (computed chỉ re-evaluate khi dependency reactive thay đổi).
 */
const _mockData = ref<Portfolio[]>(INITIAL_MOCK_DATA.map(p => ({...p})))

/** Đưa dữ liệu mock về trạng thái gốc (dùng cho test và khi reload prototype). */
export function resetMockData(): void {
    _mockData.value = INITIAL_MOCK_DATA.map(p => ({...p}))
}

export function getPortfolioList(query?: { search?: string; status?: string; currency?: string }): Portfolio[] {
    let data = [..._mockData.value]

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
    const data = _mockData.value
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

/** Danh sách danh mục sẽ bị xóa (1 phần tử = xóa 1 dòng, > 1 = xóa hàng loạt). */
export const deleteTargets = ref<Portfolio[]>([])

/** Chế độ xác nhận xóa: 'single' (nút Xóa trên dòng) hoặc 'bulk' (nút Xóa danh mục đã chọn). */
export type DeleteMode = 'single' | 'bulk'
export const deleteMode = ref<DeleteMode>('single')

export const deleteTarget = computed<Portfolio | null>(() => deleteTargets.value[0] ?? null)

export function confirmDelete(portfolio: Portfolio) {
    deleteTargets.value = [portfolio]
    deleteMode.value = 'single'
    showDeleteModal.value = true
}

/** Mở confirm cho toàn bộ danh mục đang được chọn (Z-CMD [DES Xóa]). */
export function confirmBulkDelete() {
    if (selectedIds.value.length === 0) return
    const targets = getPortfolioList({
        search: searchQuery.value,
        status: statusFilter.value,
        currency: currencyFilter.value
    }).filter(p => selectedIds.value.includes(p.id))
    if (targets.length === 0) return
    deleteTargets.value = targets
    deleteMode.value = 'bulk'
    showDeleteModal.value = true
}

export function closeDeleteModal() {
    showDeleteModal.value = false
    deleteTargets.value = []
}

export function deletePortfolio() {
    const ids = deleteTargets.value.map(p => p.id)
    for (const id of ids) {
        const idx = _mockData.value.findIndex(p => p.id === id)
        if (idx !== -1) {
            _mockData.value.splice(idx, 1)
        }
    }
    // Bỏ các id vừa xóa khỏi tập chọn để không còn dangling selection.
    selectedIds.value = selectedIds.value.filter(id => !ids.includes(id))
    closeDeleteModal()
    showToast(t('PFL001_99'), 'success')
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

// Selection state (row selection → bulk delete, SPEC §4.4 colSelect / deleteBtn)
export const selectedIds = ref<string[]>([])

export const selectedCount = computed(() => selectedIds.value.length)

export function isSelected(id: string): boolean {
    return selectedIds.value.includes(id)
}

export function toggleSelect(id: string): void {
    selectedIds.value = isSelected(id)
        ? selectedIds.value.filter(x => x !== id)
        : [...selectedIds.value, id]
}

/** Chọn/bỏ chọn toàn bộ danh mục đang hiển thị trên trang hiện tại. */
export function toggleSelectAll(pageIds: string[]): void {
    const allSelected = pageIds.length > 0 && pageIds.every(id => isSelected(id))
    if (allSelected) {
        selectedIds.value = selectedIds.value.filter(id => !pageIds.includes(id))
    } else {
        selectedIds.value = Array.from(new Set([...selectedIds.value, ...pageIds]))
    }
}

export function clearSelection(): void {
    selectedIds.value = []
}

// Toast
export const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

export function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

/** Xuất danh sách danh mục ra file mở được bằng Excel (HTML table, charset UTF-8). */
export function exportExcel() {
    const data = getPortfolioList({
        search: searchQuery.value,
        status: statusFilter.value,
        currency: currencyFilter.value
    })
    const headers = [
        t('PFL001_40'),
        t('PFL001_41'),
        t('PFL001_42'),
        t('PFL001_43'),
        t('PFL001_44'),
        t('PFL001_45'),
        t('PFL001_46')
    ]
    const rows = data.map(p => [
        p.name,
        formatCurrency(p.value),
        formatCurrency(p.pl),
        formatPercent(p.plPercent),
        String(p.pendingOrders),
        formatAllocation(p.allocationPercent),
        p.status
    ])
    const html = [
        '<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>',
        '<table border="1">',
        `<tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>`,
        ...rows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`),
        '</table>',
        '</body></html>'
    ].join('\n')
    const blob = new Blob(['﻿', html], {type: 'application/vnd.ms-excel;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `danh-muc-dau-tu-${new Date().toISOString().slice(0, 10)}.xls`
    a.click()
    URL.revokeObjectURL(url)
    showToast(t('PFL001_109'), 'success')
}

export function refreshData() {
    loading.value = true
    error.value = null
    // Simulate API call
    setTimeout(() => {
        loading.value = false
        showToast(t('PFL001_106'), 'success')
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

/** Thêm danh mục mới từ payload modal PFL-002b (CREATE). */
export function addPortfolio(payload: PortfolioMutation): Portfolio {
    const created: Portfolio = {
        id: payload.id || `pfl-${Date.now()}`,
        name: payload.name,
        description: payload.description,
        value: 0,
        pl: 0,
        plPercent: 0,
        positions: 0,
        pendingOrders: 0,
        allocationPercent: 0,
        currency: (payload.currency === 'USD' ? 'USD' : 'VND'),
        status: payload.status === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE'
    }
    _mockData.value.push(created)
    return created
}

/** Cập nhật danh mục từ payload modal PFL-002b (EDIT). Tiền tệ giữ nguyên (field readonly ở modal EDIT). */
export function updatePortfolioRow(id: string, payload: PortfolioMutation): void {
    const target = _mockData.value.find(p => p.id === id)
    if (!target) return
    target.name = payload.name || target.name
    if (payload.description !== undefined) target.description = payload.description
    if (payload.status === 'ACTIVE' || payload.status === 'INACTIVE') {
        target.status = payload.status
    }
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

/** Danh sách id của các dòng đang hiển thị (dùng cho [Chọn tất cả]). */
export const pageIds = computed(() => paginatedPortfolios.value.map(p => p.id))

/** true khi tất cả dòng trên trang hiện tại đều được chọn. */
export const allPageSelected = computed(() =>
    pageIds.value.length > 0 && pageIds.value.every(id => selectedIds.value.includes(id))
)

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

// Đổi bộ lọc → về trang 1 để không bị "trang 3/1" (SPEC §6 filterChange)
watch([searchQuery, statusFilter, currencyFilter], () => {
    currentPage.value = 1
})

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
