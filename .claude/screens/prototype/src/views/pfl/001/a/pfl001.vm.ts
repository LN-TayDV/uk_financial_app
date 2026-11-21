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
        'PFL001A_1': 'Danh mục đầu tư',
        'PFL001A_10': 'Xác nhận xóa danh mục đã chọn',
        'PFL001A_100': 'Tìm kiếm và lọc',
        'PFL001A_101': 'Chọn tất cả danh mục trên trang',
        'PFL001A_102': 'Bảng danh mục đầu tư',
        'PFL001A_103': 'Dữ liệu tham chiếu (MOCK/DERIVED) — chưa phản ánh thực tế. Dùng cho prototype.',
        'PFL001A_11': 'Các danh mục đã chọn sẽ bị xóa vĩnh viễn.',
        'PFL001A_12': 'Đã xuất Excel',
        'PFL001A_13': '250.000.000 đ',
        'PFL001A_14': 'Chọn danh mục',
        'PFL001A_15': 'Xem chi tiết',
        'PFL001A_16': 'Chi tiết danh mục đã chọn',
        'PFL001A_17': 'Chưa chọn danh mục nào',
        'PFL001A_18': '▲ 8.46% từ chi phí',
        'PFL001A_19': 'Tất cả danh mục · 2 hoạt động',
        'PFL001A_2': 'Tổng giá trị',
        'PFL001A_20': 'Tổng lãi/lỗ',
        'PFL001A_21': '+19.500.000 đ',
        'PFL001A_22': '▲ 8.46%',
        'PFL001A_23': 'Từ 3 danh mục',
        'PFL001A_24': 'Số danh mục',
        'PFL001A_25': '3',
        'PFL001A_26': 'Xuất Excel',
        'PFL001A_27': '▲ 2 hoạt động',
        'PFL001A_28': '1 ngừng hoạt động',
        'PFL001A_29': 'Lệnh chờ',
        'PFL001A_3': 'Thao tác thành công',
        'PFL001A_30': '2',
        'PFL001A_31': '▲ Chờ khớp',
        'PFL001A_32': 'TRC buy 100 · VNM sell 50',
        'PFL001A_33': 'Tìm kiếm danh mục',
        'PFL001A_34': 'Tìm kiếm danh mục...',
        'PFL001A_35': 'Lọc theo trạng thái',
        'PFL001A_36': 'Tất cả trạng thái',
        'PFL001A_37': '+ Tạo mới',
        'PFL001A_38': 'Hoạt động',
        'PFL001A_39': 'Ngừng hoạt động',
        'PFL001A_4': 'Tên danh mục là bắt buộc',
        'PFL001A_40': 'Danh sách danh mục',
        'PFL001A_41': '3 danh mục',
        'PFL001A_42': 'Làm mới',
        'PFL001A_43': 'Tên danh mục',
        'PFL001A_44': 'Giá trị (đ)',
        'PFL001A_45': 'Lãi/Lỗ (đ)',
        'PFL001A_46': '%',
        'PFL001A_47': 'Lệnh chờ',
        'PFL001A_48': 'Cấp phân thinh',
        'PFL001A_49': 'Trạng thái',
        'PFL001A_5': 'Quay lại',
        'PFL001A_50': 'Hành động',
        'PFL001A_51': 'Xem',
        'PFL001A_52': 'Sửa',
        'PFL001A_53': 'Xóa',
        'PFL001A_54': 'Thao tác hàng loạt',
        'PFL001A_55': 'Ngừng',
        'PFL001A_56': 'Lọc theo tiền tệ',
        'PFL001A_57': 'Tất cả tiền tệ',
        'PFL001A_58': 'Việt Nam Đồng (VND)',
        'PFL001A_59': 'US Dollar (USD)',
        'PFL001A_6': 'Xóa danh mục đã chọn',
        'PFL001A_60': 'Trang',
        'PFL001A_61': 'của',
        'PFL001A_62': 'Chưa có danh mục nào',
        'PFL001A_63': 'Tạo danh mục đầu tiên',
        'PFL001A_64': 'Đang tải...',
        'PFL001A_65': 'Không thể tải danh sách danh mục',
        'PFL001A_66': 'Thử lại',
        'PFL001A_67': 'Tạo danh mục mới',
        'PFL001A_68': 'Tên danh mục',
        'PFL001A_69': 'VD: Danh mục chính',
        'PFL001A_7': 'Chọn tất cả',
        'PFL001A_70': 'Mô tả',
        'PFL001A_71': 'Mô tả chiến lược đầu tư danh mục...',
        'PFL001A_72': 'Tiền tệ',
        'PFL001A_73': 'Việt Nam Đồng (VND)',
        'PFL001A_74': 'US Dollar (USD)',
        'PFL001A_75': 'Trạng thái',
        'PFL001A_76': 'Hủy',
        'PFL001A_77': 'Tạo',
        'PFL001A_78': 'Xác nhận xóa',
        'PFL001A_79': 'Bạn có chắc muốn xóa danh mục',
        'PFL001A_8': 'danh mục đã chọn',
        'PFL001A_80': 'không?',
        'PFL001A_81': 'Hành động này không thể hoàn tác.',
        'PFL001A_82': 'Sửa danh mục',
        'PFL001A_83': 'Đã cập nhật danh mục',
        'PFL001A_84': 'Đã tạo danh mục',
        'PFL001A_85': 'Đã xóa danh mục',
        'PFL001A_86': 'Hành động',
        'PFL001A_87': 'Màn hình PFL-001 — Danh sách danh mục đầu tư',
        'PFL001A_88': 'Xuất dữ liệu ra Excel',
        'PFL001A_89': 'Lọc theo tiền tệ',
        'PFL001A_9': 'Đã làm mới dữ liệu',
        'PFL001A_90': 'Lọc theo trạng thái',
        'PFL001A_91': 'Tiêu đề trang',
        'PFL001A_92': 'Tổng quan KPI',
        'PFL001A_93': 'Tổng giá trị',
        'PFL001A_94': 'Số danh mục',
        'PFL001A_95': 'Lệnh chờ',
        'PFL001A_96': 'Tổng lãi/lỗ',
        'PFL001A_97': 'Tạo danh mục mới',
        'PFL001A_98': 'Xác nhận xóa danh mục',
        'PFL001A_99': 'Chi tiết danh mục đã chọn'
    },
    en: {
        'PFL001A_1': 'Portfolio List',
        'PFL001A_10': 'Confirm bulk delete',
        'PFL001A_100': 'Search and filter',
        'PFL001A_101': 'Select all portfolios on this page',
        'PFL001A_102': 'Portfolio list',
        'PFL001A_103': 'Reference data (MOCK/DERIVED) — not reflecting reality. For prototype use.',
        'PFL001A_11': 'The selected portfolios will be permanently deleted.',
        'PFL001A_12': 'Excel exported',
        'PFL001A_13': '250,000,000 VND',
        'PFL001A_14': 'Select portfolio',
        'PFL001A_15': 'View Detail',
        'PFL001A_16': 'Selected Portfolio Details',
        'PFL001A_17': 'No portfolio selected',
        'PFL001A_18': '▲ 8.46% from cost',
        'PFL001A_19': 'All portfolios · 2 active',
        'PFL001A_2': 'Total AUM',
        'PFL001A_20': 'Total P/L',
        'PFL001A_21': '+19,500,000 VND',
        'PFL001A_22': '▲ 8.46%',
        'PFL001A_23': 'From 3 portfolios',
        'PFL001A_24': 'Portfolio Count',
        'PFL001A_25': '3',
        'PFL001A_26': 'Export Excel',
        'PFL001A_27': '▲ 2 active',
        'PFL001A_28': '1 inactive',
        'PFL001A_29': 'Pending Orders',
        'PFL001A_3': 'Action succeeded',
        'PFL001A_30': '2',
        'PFL001A_31': '▲ Awaiting fill',
        'PFL001A_32': 'TRC buy 100 · VNM sell 50',
        'PFL001A_33': 'Search portfolios',
        'PFL001A_34': 'Search portfolios...',
        'PFL001A_35': 'Filter by status',
        'PFL001A_36': 'All statuses',
        'PFL001A_37': '+ New',
        'PFL001A_38': 'Active',
        'PFL001A_39': 'Inactive',
        'PFL001A_4': 'Portfolio name is required',
        'PFL001A_40': 'Portfolio List',
        'PFL001A_41': '3 portfolios',
        'PFL001A_42': 'Refresh',
        'PFL001A_43': 'Portfolio Name',
        'PFL001A_44': 'Value (VND)',
        'PFL001A_45': 'P/L (VND)',
        'PFL001A_46': '%',
        'PFL001A_47': 'Pending Orders',
        'PFL001A_48': 'Allocation %',
        'PFL001A_49': 'Status',
        'PFL001A_5': 'Back',
        'PFL001A_50': 'Actions',
        'PFL001A_51': 'View',
        'PFL001A_52': 'Edit',
        'PFL001A_53': 'Delete',
        'PFL001A_54': 'Bulk Action',
        'PFL001A_55': 'Inactive',
        'PFL001A_56': 'Filter by currency',
        'PFL001A_57': 'All currencies',
        'PFL001A_58': 'Vietnamese Dong (VND)',
        'PFL001A_59': 'US Dollar (USD)',
        'PFL001A_6': 'Delete selected portfolios',
        'PFL001A_60': 'Page',
        'PFL001A_61': 'of',
        'PFL001A_62': 'No portfolios yet',
        'PFL001A_63': 'Create first portfolio',
        'PFL001A_64': 'Loading...',
        'PFL001A_65': 'Failed to load portfolios',
        'PFL001A_66': 'Retry',
        'PFL001A_67': 'Create New Portfolio',
        'PFL001A_68': 'Portfolio Name',
        'PFL001A_69': 'e.g., Main Portfolio',
        'PFL001A_7': 'Select all',
        'PFL001A_70': 'Description',
        'PFL001A_71': 'Describe investment strategy...',
        'PFL001A_72': 'Currency',
        'PFL001A_73': 'Vietnamese Dong (VND)',
        'PFL001A_74': 'US Dollar (USD)',
        'PFL001A_75': 'Status',
        'PFL001A_76': 'Cancel',
        'PFL001A_77': 'Create',
        'PFL001A_78': 'Confirm Delete',
        'PFL001A_79': 'Are you sure you want to delete portfolio',
        'PFL001A_8': 'portfolios selected',
        'PFL001A_80': '?',
        'PFL001A_81': 'This action cannot be undone.',
        'PFL001A_82': 'Edit Portfolio',
        'PFL001A_83': 'Portfolio updated',
        'PFL001A_84': 'Portfolio created',
        'PFL001A_85': 'Portfolio deleted',
        'PFL001A_86': 'Actions',
        'PFL001A_87': 'PFL-001 screen — Portfolio List',
        'PFL001A_88': 'Export data to Excel',
        'PFL001A_89': 'Filter by currency',
        'PFL001A_9': 'Data refreshed',
        'PFL001A_90': 'Filter by status',
        'PFL001A_91': 'Page header',
        'PFL001A_92': 'KPI Summary',
        'PFL001A_93': 'Total AUM',
        'PFL001A_94': 'Portfolio Count',
        'PFL001A_95': 'Pending Orders',
        'PFL001A_96': 'Total P/L',
        'PFL001A_97': 'Create new portfolio',
        'PFL001A_98': 'Confirm delete portfolio',
        'PFL001A_99': 'Selected Portfolio Details'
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
