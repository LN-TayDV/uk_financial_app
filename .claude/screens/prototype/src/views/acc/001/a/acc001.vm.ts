import {currentLang} from '@/composables/useLanguage'

/**
 * ACC001 — Chi tiết Dòng tiền & Thanh khoản (Cash Flow & Liquidity Detail)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/ACC/001/a/acc-001.html
 *
 * Screen Type: S2 — Analysis (Pattern R-fin-L-02: Data Table + Chart Analysis)
 * Domain trace:
 *   ALGO-001: CashFlowStatement -> movementsTable + 4 KPIs
 *   ALGO-002: CategoryBreakdownVM -> categoryTab chart
 *   ALGO-003: CashTrendVM -> trendTab chart
 *   ALGO-004: ExportPayload -> exportBtn
 *   ALGO-005: DrillDownResult -> auto-scroll to breach row
 */
import {computed, ref} from 'vue'
// ============================================================
// NAVIGATION
// ============================================================
import {useNavigation} from '@/composables/useNavigation'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'ACC001A_1': 'Chi tiết Dòng tiền & Thanh khoản',
        'ACC001A_10': 'Phân bổ',
        'ACC001A_11': 'Xu hướng',
        'ACC001A_12': 'Kỳ báo cáo',
        'ACC001A_13': 'Kỳ trước',
        'ACC001A_14': 'Kỳ sau',
        'ACC001A_15': 'Danh mục',
        'ACC001A_16': 'Trạng thái',
        'ACC001A_17': 'Loại',
        'ACC001A_18': 'Từ ngày',
        'ACC001A_19': 'Đến ngày',
        'ACC001A_2': 'Trang chủ',
        'ACC001A_20': 'Áp dụng',
        'ACC001A_21': 'Xóa',
        'ACC001A_22': 'Ngày',
        'ACC001A_23': 'Mã chứng từ',
        'ACC001A_24': 'Diễn giải',
        'ACC001A_25': 'Danh mục',
        'ACC001A_26': 'Số tiền',
        'ACC001A_27': 'Số tiền ròng',
        'ACC001A_28': 'Cân đối tích lũy',
        'ACC001A_29': 'Trạng thái',
        'ACC001A_3': 'Xuất Excel',
        'ACC001A_30': 'Hành động',
        'ACC001A_31': 'Đang tải dữ liệu...',
        'ACC001A_32': 'Chưa có dòng tiền trong kỳ đã chọn.',
        'ACC001A_33': 'Đã xảy ra lỗi khi tải dữ liệu.',
        'ACC001A_34': 'Thử lại',
        'ACC001A_35': 'Đã xuất báo cáo thành công.',
        'ACC001A_36': 'Xuất báo cáo thất bại. Vui lòng thử lại.',
        'ACC001A_37': 'Đang xuất báo cáo...',
        'ACC001A_38': 'Cảnh báo: tiền mặt dưới ngưỡng an toàn',
        'ACC001A_39': 'Biểu đồ phân bổ',
        'ACC001A_4': 'Làm mới',
        'ACC001A_40': 'Biểu đồ xu hướng',
        'ACC001A_41': 'Phân trang',
        'ACC001A_42': 'Kích thước trang',
        'ACC001A_43': 'Trang trước',
        'ACC001A_44': 'Trang sau',
        'ACC001A_45': 'Xem chi tiết',
        'ACC001A_46': 'Chế độ xem',
        'ACC001A_47': 'Tiền vào / Tiền ra',
        'ACC001A_48': 'Thuần',
        'ACC001A_49': 'Đặt lại zoom',
        'ACC001A_5': 'Tổng tiền vào',
        'ACC001A_50': 'Đã ghi nhận',
        'ACC001A_51': 'Chờ duyệt',
        'ACC001A_52': 'Vượt ngưỡng',
        'ACC001A_53': 'Thất bại',
        'ACC001A_54': 'Hoạt động kinh doanh',
        'ACC001A_55': 'Hoạt động đầu tư',
        'ACC001A_56': 'Hoạt động tài chính',
        'ACC001A_57': 'Không có bộ lọc',
        'ACC001A_58': 'Bộ lọc không hợp lệ: ngày bắt đầu phải trước ngày kết thúc.',
        'ACC001A_59': 'Ngày',
        'ACC001A_6': 'Tổng tiền ra',
        'ACC001A_60': 'Số tiền',
        'ACC001A_61': 'dòng',
        'ACC001A_7': 'Cân đối',
        'ACC001A_8': 'Ngưỡng an toàn',
        'ACC001A_9': 'Danh sách',
    },
    en: {
        'ACC001A_1': 'Cash Flow & Liquidity Detail',
        'ACC001A_10': 'Breakdown',
        'ACC001A_11': 'Trend',
        'ACC001A_12': 'Reporting Period',
        'ACC001A_13': 'Previous Period',
        'ACC001A_14': 'Next Period',
        'ACC001A_15': 'Category',
        'ACC001A_16': 'Status',
        'ACC001A_17': 'Type',
        'ACC001A_18': 'From Date',
        'ACC001A_19': 'To Date',
        'ACC001A_2': 'Home',
        'ACC001A_20': 'Apply',
        'ACC001A_21': 'Clear',
        'ACC001A_22': 'Date',
        'ACC001A_23': 'Reference',
        'ACC001A_24': 'Description',
        'ACC001A_25': 'Category',
        'ACC001A_26': 'Amount',
        'ACC001A_27': 'Net Amount',
        'ACC001A_28': 'Cumulative Balance',
        'ACC001A_29': 'Status',
        'ACC001A_3': 'Export Excel',
        'ACC001A_30': 'Action',
        'ACC001A_31': 'Loading data...',
        'ACC001A_32': 'No cash flow in the selected period.',
        'ACC001A_33': 'Error occurred while loading data.',
        'ACC001A_34': 'Retry',
        'ACC001A_35': 'Report exported successfully.',
        'ACC001A_36': 'Export failed. Please try again.',
        'ACC001A_37': 'Exporting report...',
        'ACC001A_38': 'Warning: cash below safety threshold',
        'ACC001A_39': 'Breakdown Chart',
        'ACC001A_4': 'Refresh',
        'ACC001A_40': 'Trend Chart',
        'ACC001A_41': 'Pagination',
        'ACC001A_42': 'Page Size',
        'ACC001A_43': 'Previous Page',
        'ACC001A_44': 'Next Page',
        'ACC001A_45': 'View Detail',
        'ACC001A_46': 'View Mode',
        'ACC001A_47': 'Inflow / Outflow',
        'ACC001A_48': 'Net',
        'ACC001A_49': 'Reset Zoom',
        'ACC001A_5': 'Total Inflow',
        'ACC001A_50': 'Posted',
        'ACC001A_51': 'Pending',
        'ACC001A_52': 'Breach',
        'ACC001A_53': 'Failed',
        'ACC001A_54': 'Operating',
        'ACC001A_55': 'Investing',
        'ACC001A_56': 'Financing',
        'ACC001A_57': 'No filter',
        'ACC001A_58': 'Invalid filter: start date must be before end date.',
        'ACC001A_59': 'Date',
        'ACC001A_6': 'Total Outflow',
        'ACC001A_60': 'Amount',
        'ACC001A_61': 'rows',
        'ACC001A_7': 'Net Flow',
        'ACC001A_8': 'Safety Threshold',
        'ACC001A_9': 'List',
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
export type TransactionType = 'INFLOW' | 'OUTFLOW'
export type MovementStatus = 'COMPLETED' | 'PENDING' | 'BREACH' | 'FAILED'
export type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING'

export interface CashFlowMovement {
    id: string
    date: string
    type: TransactionType
    category: FlowCategory
    amount: number
    status: MovementStatus
    description: string
    reference: string
    netAmount?: number
    cumulative?: number
    isBreachDate?: boolean
}

export interface MonetaryValue {
    value: number
    currency: string
    unit: string
}

export interface MovementsQuery {
    filters?: {
        category?: string[]
        status?: string[]
        type?: string[]
        dateFrom?: string
        dateTo?: string
    }
    sort?: string
    order?: 'asc' | 'desc'
    page?: number
    pageSize?: number
}

export interface MovementsResponse {
    accountId: string
    period: { year: number; quarter: number; dateFrom: string; dateTo: string }
    totalInflow: MonetaryValue
    totalOutflow: MonetaryValue
    netFlow: MonetaryValue
    safetyThreshold: MonetaryValue
    breachDate: string | null
    statements: CashFlowMovement[]
    pagination: { current: number; pageSize: number; total: number; totalPages: number }
}

export interface CategoryBreakdown {
    categories: {
        category: FlowCategory;
        inflow: number;
        outflow: number;
        count: number;
        total: number;
        percentage: number
    }[]
    totalInflow: MonetaryValue
    totalOutflow: MonetaryValue
    transactionCount: number
}

export interface TrendPoint {
    date: string
    inflow: number
    outflow: number
    cumulative: number
    threshold: number
    isBreachDate: boolean
    breachDepth: number | null
}

export interface TrendAnalysis {
    period: { year: number; quarter: number }
    safetyThreshold: MonetaryValue
    breachDate: string | null
    points: TrendPoint[]
    summary: {
        avgDailyInflow: MonetaryValue
        avgDailyOutflow: MonetaryValue
        peakInflow: MonetaryValue
        peakOutflow: MonetaryValue
        avgBalance: MonetaryValue
        minCumulative: MonetaryValue
        maxCumulative: MonetaryValue
    }
}

export const SAFETY_THRESHOLD = 120

// ============================================================
// LOCKED_V2 mock data (from HTML source)
// ============================================================
function _getLockedV2Data(): CashFlowMovement[] {
    return [
        {
            id: 'CF001',
            date: '2026-07-01',
            type: 'INFLOW',
            category: 'OPERATING',
            amount: 45.0,
            status: 'PENDING',
            description: 'Thu tien ban hang',
            reference: 'NAP-001'
        },
        {
            id: 'CF002',
            date: '2026-07-15',
            type: 'OUTFLOW',
            category: 'OPERATING',
            amount: 38.0,
            status: 'COMPLETED',
            description: 'Chi tra nha cung cap',
            reference: 'WIT-001'
        },
        {
            id: 'CF003',
            date: '2026-08-05',
            type: 'OUTFLOW',
            category: 'INVESTING',
            amount: 12.5,
            status: 'PENDING',
            description: 'Mua thiet bi moi',
            reference: 'WIT-002'
        },
        {
            id: 'CF004',
            date: '2026-08-20',
            type: 'INFLOW',
            category: 'FINANCING',
            amount: 22.0,
            status: 'PENDING',
            description: 'Von vay ngan hang',
            reference: 'NAP-002'
        },
        {
            id: 'CF005',
            date: '2026-08-25',
            type: 'OUTFLOW',
            category: 'OPERATING',
            amount: 8.3,
            status: 'BREACH',
            description: 'Thanh toan ky phi',
            reference: 'WIT-003'
        },
        {
            id: 'CF006',
            date: '2026-09-01',
            type: 'OUTFLOW',
            category: 'OPERATING',
            amount: 15.0,
            status: 'PENDING',
            description: 'Luong thang 9',
            reference: 'WIT-004'
        },
        {
            id: 'CF007',
            date: '2026-09-15',
            type: 'INFLOW',
            category: 'OPERATING',
            amount: 35.0,
            status: 'PENDING',
            description: 'Thu tien KH lon',
            reference: 'NAP-003'
        },
        {
            id: 'CF008',
            date: '2026-09-25',
            type: 'OUTFLOW',
            category: 'INVESTING',
            amount: 10.0,
            status: 'PENDING',
            description: 'Dau tu co phieu',
            reference: 'WIT-005'
        },
        {
            id: 'CF009',
            date: '2026-09-30',
            type: 'OUTFLOW',
            category: 'OPERATING',
            amount: 2.3,
            status: 'PENDING',
            description: 'Chi phi cuoi ky',
            reference: 'WIT-006'
        }
    ]
}

// ============================================================
// LAYER 3: DOMAIN DATA SOURCE (ALGO-001 to ALGO-005)
// ============================================================
export function getCashFlowMovements(query: MovementsQuery): MovementsResponse {
    let rows: CashFlowMovement[] = _getLockedV2Data().map(r => ({...r}))

    // Apply filters
    if (query.filters) {
        if (query.filters.category && query.filters.category.length > 0) {
            rows = rows.filter(r => query.filters!.category!.includes(r.category))
        }
        if (query.filters.status && query.filters.status.length > 0) {
            rows = rows.filter(r => query.filters!.status!.includes(r.status))
        }
        if (query.filters.type && query.filters.type.length > 0) {
            rows = rows.filter(r => query.filters!.type!.includes(r.type))
        }
        if (query.filters.dateFrom) {
            rows = rows.filter(r => r.date >= query.filters!.dateFrom!)
        }
        if (query.filters.dateTo) {
            rows = rows.filter(r => r.date <= query.filters!.dateTo!)
        }
    }

    // Sort
    const sortField = query.sort || 'date'
    const sortOrder = query.order || 'desc'
    rows.sort((a: any, b: any) => {
        const av = a[sortField]
        const bv = b[sortField]
        if (typeof av === 'string') {
            return sortOrder === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
        }
        return sortOrder === 'asc' ? av - bv : bv - av
    })

    // Total
    let totalIn = 0
    let totalOut = 0
    rows.forEach(r => {
        if (r.type === 'INFLOW') totalIn += r.amount
        else totalOut += r.amount
    })

    // Compute cumulative + netAmount + breach detection
    let running = 0
    let breachFound = false
    rows.forEach(r => {
        r.netAmount = r.type === 'INFLOW' ? r.amount : -r.amount
        if (r.type === 'INFLOW') running += r.amount
        else running -= r.amount
        r.cumulative = running
        if (!breachFound && running < SAFETY_THRESHOLD) {
            r.isBreachDate = true
            breachFound = true
        } else {
            r.isBreachDate = false
        }
    })

    // Paginate
    const page = query.page || 1
    const pageSize = query.pageSize || 50
    const start = (page - 1) * pageSize
    const paged = rows.slice(start, start + pageSize)

    let breachDate: string | null = null
    for (let i = 0; i < rows.length; i++) {
        if (rows[i].isBreachDate) {
            breachDate = rows[i].date;
            break
        }
    }

    return {
        accountId: 'ABC-COMPANY',
        period: {year: 2026, quarter: 3, dateFrom: '2026-07-01', dateTo: '2026-09-30'},
        totalInflow: {value: Math.round(totalIn * 10) / 10, currency: 'VND', unit: 'ty'},
        totalOutflow: {value: Math.round(totalOut * 10) / 10, currency: 'VND', unit: 'ty'},
        netFlow: {value: Math.round((totalIn - totalOut) * 10) / 10, currency: 'VND', unit: 'ty'},
        safetyThreshold: {value: SAFETY_THRESHOLD, currency: 'VND', unit: 'ty'},
        breachDate,
        statements: paged,
        pagination: {
            current: page,
            pageSize,
            total: rows.length,
            totalPages: Math.ceil(rows.length / pageSize)
        }
    }
}

export function getCategoryBreakdown(): CategoryBreakdown {
    const rows = _getLockedV2Data()
    const cats: {
        category: FlowCategory;
        inflow: number;
        outflow: number;
        count: number;
        total: number;
        percentage: number
    }[] = [
        {category: 'OPERATING', inflow: 0, outflow: 0, count: 0, total: 0, percentage: 0},
        {category: 'INVESTING', inflow: 0, outflow: 0, count: 0, total: 0, percentage: 0},
        {category: 'FINANCING', inflow: 0, outflow: 0, count: 0, total: 0, percentage: 0}
    ]
    rows.forEach(r => {
        cats.forEach(c => {
            if (r.category === c.category) {
                if (r.type === 'INFLOW') c.inflow += r.amount
                else c.outflow += r.amount
                c.count++
            }
        })
    })
    let totalIn = 0
    let totalOut = 0
    cats.forEach(c => {
        totalIn += c.inflow
        totalOut += c.outflow
        c.total = Math.round((c.inflow - c.outflow) * 10) / 10
        c.inflow = Math.round(c.inflow * 10) / 10
        c.outflow = Math.round(c.outflow * 10) / 10
        c.percentage = totalIn + totalOut > 0 ? Math.round(c.total / (totalIn + totalOut) * 100) : 0
    })
    return {
        categories: cats,
        totalInflow: {value: Math.round(totalIn * 10) / 10, currency: 'VND', unit: 'ty'},
        totalOutflow: {value: Math.round(totalOut * 10) / 10, currency: 'VND', unit: 'ty'},
        transactionCount: rows.length
    }
}

export function getTrendAnalysis(): TrendAnalysis {
    const rows = _getLockedV2Data()
    // Aggregate by date
    const byDate: Record<string, { inflow: number; outflow: number }> = {}
    rows.forEach(r => {
        if (!byDate[r.date]) byDate[r.date] = {inflow: 0, outflow: 0}
        if (r.type === 'INFLOW') byDate[r.date].inflow += r.amount
        else byDate[r.date].outflow += r.amount
    })
    const dates = Object.keys(byDate).sort()
    let running = 0
    let breachDate: string | null = null
    let breachDepth: number | null = null
    const points: TrendPoint[] = dates.map(d => {
        running += byDate[d].inflow - byDate[d].outflow
        let isBreach = false
        if (!breachDate && running < SAFETY_THRESHOLD) {
            breachDate = d
            isBreach = true
            breachDepth = Math.round((SAFETY_THRESHOLD - running) * 10) / 10
        }
        return {
            date: d,
            inflow: Math.round(byDate[d].inflow * 10) / 10,
            outflow: Math.round(byDate[d].outflow * 10) / 10,
            cumulative: Math.round(running * 10) / 10,
            threshold: SAFETY_THRESHOLD,
            isBreachDate: isBreach,
            breachDepth: isBreach ? breachDepth : null
        }
    })
    // Summary statistics
    const dayCount = points.length || 1
    let sumIn = 0, sumOut = 0, peakIn = 0, peakOut = 0, sumCum = 0
    let minCum = points[0] ? points[0].cumulative : 0
    let maxCum = points[0] ? points[0].cumulative : 0
    points.forEach(p => {
        sumIn += p.inflow
        sumOut += p.outflow
        if (p.inflow > peakIn) peakIn = p.inflow
        if (p.outflow > peakOut) peakOut = p.outflow
        sumCum += p.cumulative
        if (p.cumulative < minCum) minCum = p.cumulative
        if (p.cumulative > maxCum) maxCum = p.cumulative
    })
    return {
        period: {year: 2026, quarter: 3},
        safetyThreshold: {value: SAFETY_THRESHOLD, currency: 'VND', unit: 'ty'},
        breachDate,
        points,
        summary: {
            avgDailyInflow: {value: Math.round((sumIn / dayCount) * 10) / 10, currency: 'VND', unit: 'ty'},
            avgDailyOutflow: {value: Math.round((sumOut / dayCount) * 10) / 10, currency: 'VND', unit: 'ty'},
            peakInflow: {value: peakIn, currency: 'VND', unit: 'ty'},
            peakOutflow: {value: peakOut, currency: 'VND', unit: 'ty'},
            avgBalance: {value: Math.round((sumCum / dayCount) * 10) / 10, currency: 'VND', unit: 'ty'},
            minCumulative: {value: minCum, currency: 'VND', unit: 'ty'},
            maxCumulative: {value: maxCum, currency: 'VND', unit: 'ty'}
        }
    }
}

// ============================================================
// LAYER 4: SCREEN STATE & ACTIONS
// ============================================================
export const loading = ref(false)
export const screenState = ref<'LOADING' | 'LOADED' | 'ERROR' | 'SELECTED'>('LOADING')
export const errorMessage = ref<string | null>(null)
export const activeTab = ref<'list' | 'category' | 'trend'>('list')
export const period = ref('ACC001_PERIOD_Q3')

// Initialize screen state to LOADED (data is computed synchronously)
screenState.value = 'LOADED'

// Filter state
export const filterCategory = ref('')
export const filterStatus = ref('')
export const filterType = ref('')
export const appliedFilters = ref<{ category: string[]; status: string[]; type: string[] }>({
    category: [],
    status: [],
    type: []
})
export const sortField = ref('date')
export const sortOrder = ref<'asc' | 'desc'>('desc')
export const currentPage = ref(1)
export const pageSize = 50

const _query = computed<MovementsQuery>(() => ({
    filters: {
        category: appliedFilters.value.category,
        status: appliedFilters.value.status,
        type: appliedFilters.value.type
    },
    sort: sortField.value,
    order: sortOrder.value,
    page: currentPage.value,
    pageSize
}))

export const movementsData = computed<MovementsResponse>(() => getCashFlowMovements(_query.value))
export const categoryData = computed<CategoryBreakdown>(() => getCategoryBreakdown())
export const trendData = computed<TrendAnalysis>(() => getTrendAnalysis())

/** Breach when any movement crosses below safety threshold (liquidity risk signal). */
export const isBreach = computed(() => !!movementsData.value.breachDate)

export function applyFilters() {
    appliedFilters.value = {
        category: filterCategory.value ? [filterCategory.value] : [],
        status: filterStatus.value ? [filterStatus.value] : [],
        type: filterType.value ? [filterType.value] : []
    }
    currentPage.value = 1
}

export function clearFilters() {
    filterCategory.value = ''
    filterStatus.value = ''
    filterType.value = ''
    appliedFilters.value = {category: [], status: [], type: []}
    currentPage.value = 1
}

export function sortBy(field: string) {
    if (sortField.value === field) {
        sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
    } else {
        sortField.value = field
        sortOrder.value = 'desc'
    }
    currentPage.value = 1
}

export function prevPage() {
    if (currentPage.value > 1) currentPage.value--
}

export function nextPage() {
    if (currentPage.value < movementsData.value.pagination.totalPages) currentPage.value++
}

export function switchTab(tab: 'list' | 'category' | 'trend') {
    activeTab.value = tab
}

export function exportData() {
    // Per SPEC §6: [Xuất Excel] → Open ACC-003 modal (export)
    // Trigger navigation to ACC-003 export modal
    const {navigateTo} = useNavigation()
    navigateTo('/view/acc/003/a')
}

export function refreshData() {
    screenState.value = 'LOADING'
    errorMessage.value = null
    // Re-fetch CashFlowStatement data (reactive via movementsData computed)
    // Simulate async reload
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 300)
}

// ============================================================
// FORMATTERS
// ============================================================
export function fmtNum(v: number): string {
    return v.toLocaleString('vi-VN')
}

export function fmtSigned(v: number): string {
    const sign = v >= 0 ? '+' : ''
    return sign + v.toFixed(1)
}

/**
 * Drill into a single cash flow statement row.
 * Routes to ACC-002 (account detail) with statement id in query.
 */
export function viewStatement(statementId: string): void {
    const {navigateTo} = useNavigation()
    navigateTo(`/view/acc/002/a?statementId=${encodeURIComponent(statementId)}`)
}

/**
 * Open ACC-005 (Account Codes) configuration.
 */
export function viewAccountCodes(): void {
    const {navigateTo} = useNavigation()
    navigateTo('/view/acc/005/a')
}

/**
 * Open ACC-101 (Account Settings) configuration.
 */
export function viewAccountSettings(): void {
    const {navigateTo} = useNavigation()
    navigateTo('/view/acc/101/a')
}

/**
 * Open ACC-003 (Period Close).
 */
export function viewPeriodClose(): void {
    const {navigateTo} = useNavigation()
    navigateTo('/view/acc/003/a')
}


