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
        'ACC001_1': 'ACC-001 — Chi tiết Dòng tiền & Thanh khoản',
        'ACC001_2': 'Chi tiết Dòng tiền',
        'ACC001_3': 'Kỳ báo cáo',
        'ACC001_4': 'Xuất',
        'ACC001_5': 'Tổng tiền vào',
        'ACC001_6': 'Tổng tiền ra',
        'ACC001_7': 'Cân đối ròng',
        'ACC001_8': 'Ngưỡng thanh khoản',
        'ACC001_9': 'Xu hướng',
        'ACC001_10': 'Biểu đồ xu hướng tích lũy',
        'ACC001_11': 'Phân bổ',
        'ACC001_12': 'Danh sách',
        'ACC001_12_caption': 'Chuyển sang tab Phân bổ hoặc Xu hướng để xem biểu đồ',
        'ACC001_CAT_TITLE': 'Phân bổ theo danh mục',
        'ACC001_13': 'Danh mục',
        'ACC001_14': 'Trạng thái',
        'ACC001_15': 'Loại',
        'ACC001_17': 'Ngày',
        'ACC001_18': 'Số tiền',
        'ACC001_24': 'Tiền vào',
        'ACC001_25': 'Tiền ra',
        'ACC001_26': 'Trang chủ',
        'ACC001_27': 'Quay lại',
        'ACC001_29': 'Áp dụng',
        'ACC001_30': 'Xóa lọc',
        'ACC001_35': 'Tổng cộng',
        'ACC001_36': 'Chưa có giao dịch nào trong kỳ này',
        'ACC001_37': 'Đang tải dữ liệu...',
        'ACC001_38': 'Lỗi tải dữ liệu',
        'ACC001_39': 'Thử lại',
        'ACC001_44': 'Vi phạm ngưỡng',
        'ACC001_45': 'An toàn',
        'ACC001_46': 'Cảnh báo',
        'ACC001_47': 'Hoàn thành',
        'ACC001_48': 'Đang xử lý',
        'ACC001_49': 'Thất bại',
        'ACC001_52': 'Mô tả',
        'ACC001_57': 'Hoạt động',
        'ACC001_58': 'Đầu tư',
        'ACC001_59': 'Tài trợ',
        'ACC001_70': 'Tóm tắt phân bổ',
        'ACC001_71': 'Số giao dịch',
        'ACC001_72': 'Danh mục lớn nhất',
        'ACC001_73': 'Biểu đồ thanh theo danh mục',
        'ACC001_74': 'Tóm tắt xu hướng',
        'ACC001_75': 'Trung bình tiền vào/ngày',
        'ACC001_76': 'Trung bình tiền ra/ngày',
        'ACC001_77': 'Đỉnh tiền vào',
        'ACC001_78': 'Đỉnh tiền ra',
        'ACC001_79': 'Cân đối trung bình',
        'ACC001_80': 'Cân đối thấp nhất',
        'ACC001_81': 'Cân đối cao nhất',
        'ACC001_82': 'Mức sụt giảm',
        'ACC001_83': 'Ngày vi phạm',
        'ACC001_84': 'Vị trí tích lũy',
        'ACC001_85': 'Ngưỡng an toàn',
        'ACC001_86': 'Đường tích lũy theo ngày',
        'ACC001_87': 'Chưa có',
        'ACC001_88': 'Tiền vào (tỷ)',
        'ACC001_89': 'Tiền ra (tỷ)',
        'ACC001_90': 'hàng',
        'ACC001_91': 'tỷ',
        'ACC001_92': 'triệu',
        'ACC001_93': 'Tích lũy (tỷ)',
        'ACC001_94': 'Vi phạm',
        'ACC001_95': 'Mã chứng từ',
        'ACC001_96': 'Số tiền ròng',
        'ACC001_97': 'Cân đối tích lũy',
        'ACC001_98': 'Ngày',
        'ACC001_99': 'Xóa ngày',
        'ACC001_100': 'Hành động',
        'ACC001_PERIOD_Q3': 'Quý 3-2026',
        'ACC001_PERIOD_Q2': 'Quý 2-2026',
        'ACC001_PERIOD_Q1': 'Quý 1-2026',
        'ACC001_REFRESH': 'Làm mới',
        'TRANSACTION_TYPE.INFLOW': 'Tiền vào',
        'TRANSACTION_TYPE.OUTFLOW': 'Tiền ra',
        'MOVEMENT_STATUS.COMPLETED': 'Hoàn thành',
        'MOVEMENT_STATUS.PENDING': 'Đang xử lý',
        'MOVEMENT_STATUS.BREACH': 'Vi phạm ngưỡng',
        'MOVEMENT_STATUS.FAILED': 'Thất bại',
        'FLOW_CATEGORY.OPERATING': 'Hoạt động',
        'FLOW_CATEGORY.INVESTING': 'Đầu tư',
        'FLOW_CATEGORY.FINANCING': 'Tài trợ'
    },
    en: {
        'ACC001_1': 'ACC-001 — Cash Flow & Liquidity Detail',
        'ACC001_2': 'Cash Flow Detail',
        'ACC001_3': 'Reporting Period',
        'ACC001_4': 'Export',
        'ACC001_5': 'Total Inflow',
        'ACC001_6': 'Total Outflow',
        'ACC001_7': 'Net Cash Position',
        'ACC001_8': 'Safety Threshold',
        'ACC001_9': 'Trend',
        'ACC001_10': 'Cumulative Cash Flow Trend',
        'ACC001_11': 'Allocation',
        'ACC001_12': 'List',
        'ACC001_12_caption': 'Switch to Allocation or Trend tab to view chart',
        'ACC001_CAT_TITLE': 'Allocation by Category',
        'ACC001_13': 'Category',
        'ACC001_14': 'Status',
        'ACC001_15': 'Type',
        'ACC001_17': 'Date',
        'ACC001_18': 'Amount',
        'ACC001_24': 'Inflow',
        'ACC001_25': 'Outflow',
        'ACC001_26': 'Home',
        'ACC001_27': 'Back',
        'ACC001_29': 'Apply',
        'ACC001_30': 'Clear',
        'ACC001_35': 'Total',
        'ACC001_36': 'No transactions in this period',
        'ACC001_37': 'Loading...',
        'ACC001_38': 'Data load error',
        'ACC001_39': 'Retry',
        'ACC001_44': 'Breach',
        'ACC001_45': 'Safe',
        'ACC001_46': 'Warning',
        'ACC001_47': 'Completed',
        'ACC001_48': 'Pending',
        'ACC001_49': 'Failed',
        'ACC001_52': 'Description',
        'ACC001_57': 'Operating',
        'ACC001_58': 'Investing',
        'ACC001_59': 'Financing',
        'ACC001_70': 'Allocation Summary',
        'ACC001_71': 'Transactions',
        'ACC001_72': 'Largest Category',
        'ACC001_73': 'Category Bar Chart',
        'ACC001_74': 'Trend Summary',
        'ACC001_75': 'Avg Inflow / Day',
        'ACC001_76': 'Avg Outflow / Day',
        'ACC001_77': 'Peak Inflow',
        'ACC001_78': 'Peak Outflow',
        'ACC001_79': 'Average Balance',
        'ACC001_80': 'Min Balance',
        'ACC001_81': 'Max Balance',
        'ACC001_82': 'Breach Depth',
        'ACC001_83': 'Breach Date',
        'ACC001_84': 'Cumulative Position',
        'ACC001_85': 'Safety Threshold',
        'ACC001_86': 'Cumulative Line by Day',
        'ACC001_87': 'None',
        'ACC001_88': 'Inflow (bn)',
        'ACC001_89': 'Outflow (bn)',
        'ACC001_90': 'rows',
        'ACC001_91': 'bn',
        'ACC001_92': 'mn',
        'ACC001_93': 'Cumulative (bn)',
        'ACC001_94': 'Breach',
        'ACC001_95': 'Reference',
        'ACC001_96': 'Net Amount',
        'ACC001_97': 'Cumulative Balance',
        'ACC001_98': 'Date',
        'ACC001_99': 'Clear date',
        'ACC001_100': 'Actions',
        'ACC001_PERIOD_Q3': 'Q3-2026',
        'ACC001_PERIOD_Q2': 'Q2-2026',
        'ACC001_PERIOD_Q1': 'Q1-2026',
        'ACC001_REFRESH': 'Refresh',
        'TRANSACTION_TYPE.INFLOW': 'Inflow',
        'TRANSACTION_TYPE.OUTFLOW': 'Outflow',
        'MOVEMENT_STATUS.COMPLETED': 'Completed',
        'MOVEMENT_STATUS.PENDING': 'Pending',
        'MOVEMENT_STATUS.BREACH': 'Breach',
        'MOVEMENT_STATUS.FAILED': 'Failed',
        'FLOW_CATEGORY.OPERATING': 'Operating',
        'FLOW_CATEGORY.INVESTING': 'Investing',
        'FLOW_CATEGORY.FINANCING': 'Financing'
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
    return (v >= 0 ? '+' : '') + v.toFixed(1)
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


