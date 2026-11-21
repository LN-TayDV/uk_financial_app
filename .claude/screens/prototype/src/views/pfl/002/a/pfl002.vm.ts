import {currentLang} from '@/composables/useLanguage'

/**
 * PFL002 — Chi tiết danh mục đầu tư (Portfolio Detail)
 * ViewModel — Logic & State
 * Data Source: .claude/screens/PFL/002/a/pfl-002.html
 *
 * Domain trace:
 *   Portfolio (AR) — name, currency, cashBalance, totalValue, totalUnrealizedGain
 *   Position (Entity) — symbol, name, quantity, avgCost, currentPrice, marketValue, unrealizedGain, weight, dayPct
 *   PerformanceMetrics (VO) — YTD, 1Y return, volatility (XIRR/CAGR/Sharpe/Alpha)
 *   AllocationPercent (VO) — sector target vs actual
 *   Transaction (Entity) — date, type, symbol, quantity, price, amount, fee, status
 * State machine: INITIAL / LOADING / LOADED / ADDING_POSITION / CLOSING_POSITION / NAVIGATING / ERROR
 */
import {computed, ref} from 'vue'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'PFL002A_1': 'Chi tiết danh mục đầu tư',
        'PFL002A_10': 'Thêm vị thế đầu tư',
        'PFL002A_100': 'Danh mục sẽ chuyển sang trạng thái ngừng hoạt động',
        'PFL002A_101': 'Ngưỡng drift (minh họa)',
        'PFL002A_102': 'Vượt ngưỡng',
        'PFL002A_103': 'Trong ngưỡng',
        'PFL002A_104': 'Chỉ số danh mục',
        'PFL002A_105': 'Nhóm chi tiết danh mục',
        'PFL002A_106': 'Mã danh mục',
        'PFL002A_107': 'Dữ liệu minh họa (MOCK) · NAV/P&L/tỷ trọng tính từ vị thế; hiệu suất/benchmark minh họa',
        'PFL002A_11': 'Chưa có giao dịch nào',
        'PFL002A_12': 'Đã xảy ra lỗi khi tải dữ liệu',
        'PFL002A_13': 'Thử lại',
        'PFL002A_14': 'Tổng quan',
        'PFL002A_15': 'Vị thế đầu tư',
        'PFL002A_16': 'Giao dịch',
        'PFL002A_17': 'Phân bổ tài sản',
        'PFL002A_18': 'Số lượng',
        'PFL002A_19': 'Giá mua trung bình',
        'PFL002A_2': 'Tổng giá trị tài sản ròng',
        'PFL002A_20': 'Tổng giá trị',
        'PFL002A_21': 'Quay lại',
        'PFL002A_22': 'Đang tải...',
        'PFL002A_23': 'Tên danh mục',
        'PFL002A_24': 'Hiệu suất (12 tháng)',
        'PFL002A_25': 'Lợi nhuận YTD',
        'PFL002A_26': 'Số vị thế',
        'PFL002A_27': 'Chưa thực hiện',
        'PFL002A_28': 'Portfolio',
        'PFL002A_29': 'Benchmark',
        'PFL002A_3': 'Lãi/Lỗ',
        'PFL002A_30': 'YTD',
        'PFL002A_31': 'Lợi nhuận 1N',
        'PFL002A_32': 'Biến động',
        'PFL002A_33': 'Hoạt động gần đây',
        'PFL002A_34': 'Xem tất cả',
        'PFL002A_35': 'Ngày giao dịch',
        'PFL002A_36': 'Loại',
        'PFL002A_37': 'Mã chứng khoán',
        'PFL002A_38': 'Giá',
        'PFL002A_39': 'Trạng thái',
        'PFL002A_4': 'Tổng lợi nhuận',
        'PFL002A_40': 'Đã khớp',
        'PFL002A_41': 'Chờ khớp',
        'PFL002A_42': 'Danh sách vị thế',
        'PFL002A_43': 'Giá hiện tại',
        'PFL002A_44': 'Tỷ trọng',
        'PFL002A_45': 'Lãi/Lỗ chưa thực hiện',
        'PFL002A_46': 'Day %',
        'PFL002A_47': 'Hành động',
        'PFL002A_48': 'Tiền mặt / Cash',
        'PFL002A_49': 'Tổng cộng',
        'PFL002A_5': '% Lợi nhuận',
        'PFL002A_50': 'Xuất Excel',
        'PFL002A_51': 'Tất cả',
        'PFL002A_52': 'Cổ tức',
        'PFL002A_53': 'Từ ngày',
        'PFL002A_54': 'Đến ngày',
        'PFL002A_55': 'Tổng',
        'PFL002A_56': 'Phí',
        'PFL002A_57': 'Chứng khoán',
        'PFL002A_58': 'Tiền mặt',
        'PFL002A_59': 'Mục tiêu vs Thực tế (Sector)',
        'PFL002A_6': 'Sửa',
        'PFL002A_60': 'Nhóm ngành',
        'PFL002A_61': 'Mục tiêu',
        'PFL002A_62': 'Thực tế',
        'PFL002A_63': 'Chênh lệch',
        'PFL002A_64': 'Vượt vị thế',
        'PFL002A_65': 'Gần mục tiêu',
        'PFL002A_66': 'Thiếu vị thế',
        'PFL002A_67': 'Đề xuất cân đối lại',
        'PFL002A_68': 'Chạy Rebalance',
        'PFL002A_69': 'Số tiền',
        'PFL002A_7': 'Xóa',
        'PFL002A_70': 'Nguồn → Đích',
        'PFL002A_71': 'Tổng giao dịch',
        'PFL002A_72': 'Net',
        'PFL002A_73': 'Phí ước tính',
        'PFL002A_74': 'Danh mục chính',
        'PFL002A_75': 'Đơn vị',
        'PFL002A_76': 'Tỷ',
        'PFL002A_77': 'triệu',
        'PFL002A_78': 'nghìn',
        'PFL002A_79': 'Mua',
        'PFL002A_8': 'Thêm vị thế đầu tư',
        'PFL002A_80': 'Bán',
        'PFL002A_81': '1 tuần',
        'PFL002A_82': '1 tháng',
        'PFL002A_83': '3 tháng',
        'PFL002A_84': '6 tháng',
        'PFL002A_85': '1 năm',
        'PFL002A_86': '3 năm',
        'PFL002A_87': 'CAGR 3 năm',
        'PFL002A_88': 'Alpha',
        'PFL002A_89': 'Beta',
        'PFL002A_9': 'Chưa có vị thế đầu tư nào',
        'PFL002A_90': 'Sharpe',
        'PFL002A_91': 'Sụt giảm tối đa',
        'PFL002A_92': 'Hiệu suất',
        'PFL002A_93': 'Xác nhận xóa danh mục',
        'PFL002A_94': 'không?',
        'PFL002A_95': 'Bạn có chắc muốn xóa danh mục',
        'PFL002A_96': 'Không tìm thấy danh mục',
        'PFL002A_97': 'Đã cập nhật danh mục',
        'PFL002A_98': 'Đã ngừng hoạt động danh mục',
        'PFL002A_99': 'Đã xuất Excel'
    },
    en: {
        'PFL002A_1': 'Portfolio Detail',
        'PFL002A_10': 'Add Investment Position',
        'PFL002A_100': 'The portfolio will be set to inactive',
        'PFL002A_101': 'Drift threshold (illustrative)',
        'PFL002A_102': 'Threshold breached',
        'PFL002A_103': 'Within threshold',
        'PFL002A_104': 'Portfolio indicators',
        'PFL002A_105': 'Portfolio detail tabs',
        'PFL002A_106': 'Portfolio ID',
        'PFL002A_107': 'Illustrative data (MOCK) · NAV/P&L/weights derived from positions; performance/benchmark illustrative',
        'PFL002A_11': 'No Transactions',
        'PFL002A_12': 'Failed to Load Data',
        'PFL002A_13': 'Retry',
        'PFL002A_14': 'Overview',
        'PFL002A_15': 'Investment Positions',
        'PFL002A_16': 'Transactions',
        'PFL002A_17': 'Asset Allocation',
        'PFL002A_18': 'Quantity',
        'PFL002A_19': 'Avg Buy Price',
        'PFL002A_2': 'Total Net Asset Value',
        'PFL002A_20': 'Total Value',
        'PFL002A_21': 'Back',
        'PFL002A_22': 'Loading...',
        'PFL002A_23': 'Portfolio Name',
        'PFL002A_24': 'Performance (12 months)',
        'PFL002A_25': 'YTD Profit',
        'PFL002A_26': 'Position Count',
        'PFL002A_27': 'Unrealized',
        'PFL002A_28': 'Portfolio',
        'PFL002A_29': 'Benchmark',
        'PFL002A_3': 'Gain/Loss',
        'PFL002A_30': 'YTD',
        'PFL002A_31': '1Y Return',
        'PFL002A_32': 'Volatility',
        'PFL002A_33': 'Recent Activity',
        'PFL002A_34': 'View All',
        'PFL002A_35': 'Transaction Date',
        'PFL002A_36': 'Type',
        'PFL002A_37': 'Symbol',
        'PFL002A_38': 'Price',
        'PFL002A_39': 'Status',
        'PFL002A_4': 'Total Profit',
        'PFL002A_40': 'Filled',
        'PFL002A_41': 'Pending',
        'PFL002A_42': 'Positions List',
        'PFL002A_43': 'Current Price',
        'PFL002A_44': 'Weight',
        'PFL002A_45': 'Unrealized P/L',
        'PFL002A_46': 'Day %',
        'PFL002A_47': 'Action',
        'PFL002A_48': 'Cash / Cash',
        'PFL002A_49': 'Total',
        'PFL002A_5': 'Profit %',
        'PFL002A_50': 'Export Excel',
        'PFL002A_51': 'All',
        'PFL002A_52': 'Dividend',
        'PFL002A_53': 'From Date',
        'PFL002A_54': 'To Date',
        'PFL002A_55': 'Amount',
        'PFL002A_56': 'Fee',
        'PFL002A_57': 'Securities',
        'PFL002A_58': 'Cash',
        'PFL002A_59': 'Target vs Actual (Sector)',
        'PFL002A_6': 'Edit',
        'PFL002A_60': 'Sector',
        'PFL002A_61': 'Target',
        'PFL002A_62': 'Actual',
        'PFL002A_63': 'Diff',
        'PFL002A_64': 'Overweight',
        'PFL002A_65': 'Near target',
        'PFL002A_66': 'Underweight',
        'PFL002A_67': 'Rebalance Suggestion',
        'PFL002A_68': 'Run Rebalance',
        'PFL002A_69': 'Amount',
        'PFL002A_7': 'Delete',
        'PFL002A_70': 'Source → Target',
        'PFL002A_71': 'Total Trades',
        'PFL002A_72': 'Net',
        'PFL002A_73': 'Est. Fees',
        'PFL002A_74': 'Main Portfolio',
        'PFL002A_75': 'Unit',
        'PFL002A_76': 'billion',
        'PFL002A_77': 'million',
        'PFL002A_78': 'thousand',
        'PFL002A_79': 'Buy',
        'PFL002A_8': 'Add Investment Position',
        'PFL002A_80': 'Sell',
        'PFL002A_81': '1W',
        'PFL002A_82': '1M',
        'PFL002A_83': '3M',
        'PFL002A_84': '6M',
        'PFL002A_85': '1Y',
        'PFL002A_86': '3Y',
        'PFL002A_87': '3Y CAGR',
        'PFL002A_88': 'Alpha',
        'PFL002A_89': 'Beta',
        'PFL002A_9': 'No Investment Positions',
        'PFL002A_90': 'Sharpe',
        'PFL002A_91': 'Max Drawdown',
        'PFL002A_92': 'Performance',
        'PFL002A_93': 'Confirm Delete Portfolio',
        'PFL002A_94': '?',
        'PFL002A_95': 'Are you sure you want to delete portfolio',
        'PFL002A_96': 'Portfolio not found',
        'PFL002A_97': 'Portfolio updated',
        'PFL002A_98': 'Portfolio deactivated',
        'PFL002A_99': 'Excel exported'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export type PortfolioStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED'
export type Currency = 'VND' | 'USD'
export type Mode = 'CREATE' | 'EDIT'
export type ScreenState =
    'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'DEPOSITING'
    | 'WITHDRAWING'
    | 'CLOSED'
    | 'ERROR'

// ============================================================
// LAYER 2: DOMAIN DATA SOURCE (MOCK)
// ============================================================
export interface PortfolioDetail {
    id: string
    name: string
    currency: string
    status: PortfolioStatus
    totalValue: number
    totalCost: number
    totalGain: number
    gainPct: number
    ytdProfit: number
    ytdPct: number
    cashBalance: number
    positionCount: number
}

export interface Position {
    symbol: string
    name: string
    quantity: number
    avgCost: number
    currentPrice: number
    marketValue: number
    unrealizedGain: number
    weight: number
    dayPct: number
    sector: string
}

export interface Transaction {
    date: string
    type: 'BUY' | 'SELL' | 'DIV' | 'FEE'
    symbol: string
    quantity: number
    price: number
    amount: number
    fee: number
    status: 'filled' | 'pending'
}

export interface PerformanceData {
    labels: string[]
    portfolio: number[]
    benchmark: number[]
    metrics: {
        totalReturn: number
        ytd: number
        oneYear: number
        cagr3y: number
        alpha: number
        beta: number
        sharpe: number
        maxDrawdown: number
        volatility: number
    }
}

export interface AllocationItem {
    symbol: string
    name: string
    sector: string
    value: number
    pct: number
    color: string
}

export interface SectorTarget {
    sector: string
    target: number
    actual: number
    status: 'overweight' | 'near' | 'underweight'
}

export interface RebalanceTrade {
    amount: number
    sourceTarget: string
    side: 'BUY' | 'SELL'
}

export interface RebalanceData {
    trades: RebalanceTrade[]
    totalTrades: number
    net: number
    estFees: number
}

export interface ActivityItem {
    date: string
    type: 'BUY' | 'SELL'
    symbol: string
    amount: number
    status: 'filled' | 'pending'
}

const DomainDataSource = {
    portfolio: {
        id: 'PF-001',
        name: 'Danh mục chính',
        currency: 'VND',
        totalValue: 150000000000,
        totalCost: 83400000000,
        totalGain: 9450000000,
        gainPct: 11.33,
        ytdProfit: 11370000000,
        ytdPct: 8.2,
        cashBalance: 57150000000,
        positionCount: 5,
        status: 'ACTIVE'
    } as PortfolioDetail,
    positions: [
        {
            symbol: 'VCB',
            name: 'Vietcombank',
            quantity: 1000000,
            avgCost: 50000,
            currentPrice: 57500,
            marketValue: 57500000000,
            unrealizedGain: 7500000000,
            weight: 38.33,
            dayPct: 1.2,
            sector: 'Tài chính'
        },
        {
            symbol: 'VNM',
            name: 'Vinamilk',
            quantity: 50000,
            avgCost: 160000,
            currentPrice: 170000,
            marketValue: 8500000000,
            unrealizedGain: 500000000,
            weight: 5.67,
            dayPct: -0.4,
            sector: 'Tiêu dùng'
        },
        {
            symbol: 'VHM',
            name: 'Vinhomes',
            quantity: 80000,
            avgCost: 130000,
            currentPrice: 145000,
            marketValue: 11600000000,
            unrealizedGain: 1200000000,
            weight: 7.73,
            dayPct: 2.1,
            sector: 'Bất động sản'
        },
        {
            symbol: 'BID',
            name: 'BIDV',
            quantity: 60000,
            avgCost: 150000,
            currentPrice: 150000,
            marketValue: 9000000000,
            unrealizedGain: 0,
            weight: 6.0,
            dayPct: 0.0,
            sector: 'Tài chính'
        },
        {
            symbol: 'FPT',
            name: 'FPT Corporation',
            quantity: 25000,
            avgCost: 240000,
            currentPrice: 250000,
            marketValue: 6250000000,
            unrealizedGain: 250000000,
            weight: 4.17,
            dayPct: -1.1,
            sector: 'Công nghệ'
        }
    ] as Position[],
    transactions: [
        {
            date: '19/09/2026 10:30',
            type: 'BUY',
            symbol: 'VNM',
            quantity: 100,
            price: 170000,
            amount: 17000000,
            fee: 17000,
            status: 'filled'
        },
        {
            date: '18/09/2026 14:20',
            type: 'SELL',
            symbol: 'SSI',
            quantity: 200,
            price: 45000,
            amount: 9000000,
            fee: 9000,
            status: 'filled'
        },
        {
            date: '17/09/2026 09:00',
            type: 'BUY',
            symbol: 'TRC',
            quantity: 150,
            price: 88000,
            amount: 13200000,
            fee: 13200,
            status: 'pending'
        }
    ] as Transaction[],
    recentActivity: [
        {date: '16/09/2026 11:00', type: 'BUY', symbol: 'VCB', amount: 5750000000, status: 'filled'},
        {date: '15/09/2026 10:00', type: 'SELL', symbol: 'VHM', amount: 2800000000, status: 'filled'}
    ] as ActivityItem[],
    performance: {
        labels: ["Q4'25", "Q1'26", "Q2'26", "Q3'26"],
        portfolio: [138.9, 145.2, 154.8, 164.6],
        benchmark: [138.9, 141.5, 144.9, 148.3],
        metrics: {
            totalReturn: 18.5,
            ytd: 8.2,
            oneYear: 15.3,
            cagr3y: 12.4,
            alpha: 11.7,
            beta: 1.24,
            sharpe: 1.45,
            maxDrawdown: -12.5,
            volatility: 15.2
        }
    } as PerformanceData,
    allocation: [
        {symbol: 'VCB', name: 'VCB', sector: 'Tài chính', value: 57500000000, pct: 38.33, color: '#2563eb'},
        {symbol: 'VHM', name: 'VHM', sector: 'Bất động sản', value: 11600000000, pct: 7.73, color: '#10b981'},
        {symbol: 'BID', name: 'BID', sector: 'Tài chính', value: 9000000000, pct: 6.0, color: '#f59e0b'},
        {symbol: 'VNM', name: 'VNM', sector: 'Tiêu dùng', value: 8500000000, pct: 5.67, color: '#8b5cf6'},
        {symbol: 'FPT', name: 'FPT', sector: 'Công nghệ', value: 6250000000, pct: 4.17, color: '#ec4899'},
        {symbol: 'CASH', name: 'Tiền mặt', sector: 'Tiền mặt', value: 57150000000, pct: 38.1, color: '#94a3b8'}
    ] as AllocationItem[],
    sectorTargets: [
        {sector: 'Tài chính (VCB+BID)', target: 40.0, actual: 44.3, status: 'overweight'},
        {sector: 'Bất động sản (VHM)', target: 25.0, actual: 7.7, status: 'underweight'},
        {sector: 'Tiêu dùng (VNM)', target: 10.0, actual: 5.7, status: 'underweight'},
        {sector: 'Công nghệ (FPT)', target: 15.0, actual: 4.2, status: 'underweight'}
    ] as SectorTarget[],
    rebalance: {
        trades: [
            {amount: -6450000000, sourceTarget: 'Tài chính → Tiền mặt', side: 'SELL'},
            {amount: 25950000000, sourceTarget: 'Tiền mặt → Bất động sản', side: 'BUY'},
            {amount: 6450000000, sourceTarget: 'Tiền mặt → Tiêu dùng', side: 'BUY'},
            {amount: 16200000000, sourceTarget: 'Tiền mặt → Công nghệ', side: 'BUY'}
        ],
        totalTrades: 4,
        net: 42150000000,
        estFees: 55050000
    } as RebalanceData
}

// MOCK DATA - danh mục chi tiết keyed theo id (PFL-001A gửi pfl-001/pfl-002/pfl-003 qua route query).
// DomainDataSource giữ bản ghi duy nhất PF-001 để tương thích ngược với cashPct/dayChangePct.
const portfoliosById: Record<string, PortfolioDetail> = {
    'pfl-001': {
        id: 'pfl-001',
        name: 'Danh mục chính',
        currency: 'VND',
        status: 'ACTIVE',
        totalValue: 150000000000,
        totalCost: 83400000000,
        totalGain: 9450000000,
        gainPct: 11.33,
        ytdProfit: 11370000000,
        ytdPct: 8.2,
        cashBalance: 57150000000,
        positionCount: 5,
    } as PortfolioDetail,
    'pfl-002': {
        id: 'pfl-002',
        name: 'Danh mục dài hạn',
        currency: 'VND',
        status: 'ACTIVE',
        totalValue: 80000000000,
        totalCost: 72000000000,
        totalGain: 4500000000,
        gainPct: 6.25,
        ytdProfit: 6400000000,
        ytdPct: 5.5,
        cashBalance: 20000000000,
        positionCount: 3,
    } as PortfolioDetail,
    'pfl-003': {
        id: 'pfl-003',
        name: 'Danh mục ngắn hạn',
        currency: 'VND',
        status: 'INACTIVE',
        totalValue: 20000000000,
        totalCost: 21000000000,
        totalGain: -500000000,
        gainPct: -2.38,
        ytdProfit: -100000000,
        ytdPct: -0.5,
        cashBalance: 5000000000,
        positionCount: 2,
    } as PortfolioDetail,
    'PF-001': DomainDataSource.portfolio,
}

export const notFound = ref(false)
export const positions = computed<Position[]>(() => DomainDataSource.positions)
export const transactions = computed<Transaction[]>(() => DomainDataSource.transactions)
export const error = ref(false)
export const recentActivity = computed<ActivityItem[]>(() => DomainDataSource.recentActivity)
export const performance = computed<PerformanceData>(() => DomainDataSource.performance)
export const allocation = computed<AllocationItem[]>(() => DomainDataSource.allocation)
export const sectorTargets = computed<SectorTarget[]>(() => DomainDataSource.sectorTargets)
export const rebalance = computed<RebalanceData>(() => DomainDataSource.rebalance)

// Mutable working copies for interactive actions (edit/delete/add position)
const _portfolio = ref<PortfolioDetail>(DomainDataSource.portfolio)
const _positions = ref<Position[]>([...DomainDataSource.positions])

/**
 * Khởi tạo dữ liệu danh mục theo portfolioId từ route query.
 * Nếu ID không tồn tại trong mock, đặt notFound = true (không phải ERROR) và
 * hiển thị trạng thái phù hợp. Không âm thầm hiển thị danh mục không liên quan.
 */
export function initPortfolioData(portfolioId: string): void {
    const p = portfoliosById[portfolioId]
    if (!p) {
        notFound.value = true
        error.value = false
        return
    }
    notFound.value = false
    error.value = false
    _portfolio.value = {...p}
    _positions.value = [...DomainDataSource.positions]
}

export const livePortfolio = computed<PortfolioDetail>(() => _portfolio.value)
export const livePositions = computed<Position[]>(() => _positions.value)

export function updatePortfolio(patch: Partial<PortfolioDetail>) {
    _portfolio.value = {..._portfolio.value, ...patch}
}

export function addPosition(pos: Position) {
    _positions.value = [..._positions.value, pos]
}

export function deletePosition(symbol: string) {
    _positions.value = _positions.value.filter(p => p.symbol !== symbol)
}

// ============================================================
// LAYER 3: SCREEN STATE & ACTIONS
// ============================================================
export type TabId = 'overview' | 'positions' | 'transactions' | 'allocation' | 'performance'

export const loading = ref(false)
export const activeTab = ref<TabId>('overview')
export const activePeriod = ref('1y')
export const exporting = ref(false)

export const tabDefs: { id: TabId; key: string }[] = [
    {id: 'overview', key: 'PFL002A_14'},
    {id: 'positions', key: 'PFL002A_15'},
    {id: 'transactions', key: 'PFL002A_16'},
    {id: 'allocation', key: 'PFL002A_17'},
    {id: 'performance', key: 'PFL002A_92'}
]

export const periodDefs: { id: string; key: string; active?: boolean }[] = [
    {id: '1w', key: 'PFL002A_81'},
    {id: '1m', key: 'PFL002A_82'},
    {id: '3m', key: 'PFL002A_83'},
    {id: '6m', key: 'PFL002A_84'},
    {id: '1y', key: 'PFL002A_85', active: true},
    {id: '3y', key: 'PFL002A_86'},
    {id: 'all', key: 'PFL002A_51'}
]

export function setTab(tabId: TabId) {
    activeTab.value = tabId
}

export function setPeriod(periodId: string) {
    activePeriod.value = periodId
}

/**
 * Thử lại: nạp lại danh mục hiện tại (ERROR → LOADING → LOADED | NOT_FOUND).
 * portfolioId được truyền vào vì màn không tự đọc router.
 */
export function retry(portfolioId: string): void {
    loading.value = true
    error.value = false
    notFound.value = false
    initPortfolioData(portfolioId)
    setTimeout(() => {
        loading.value = false
    }, 500)
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
}

/** Nhãn loại giao dịch — không hiển thị enum thô trong UI. */
export function transactionTypeLabel(type: Transaction['type']): string {
    if (type === 'BUY') return t('PFL002A_79')
    if (type === 'SELL') return t('PFL002A_80')
    if (type === 'DIV') return t('PFL002A_52')
    return t('PFL002A_56')
}

/**
 * Xuất báo cáo danh mục (tổng quan + danh sách vị thế) ra file mở được bằng Excel.
 * Nguồn: MOCK trong prototype — file xuất ra là bản sao của dữ liệu đang hiển thị.
 */
export function exportExcel(): void {
    if (exporting.value) return
    exporting.value = true
    try {
        const p = _portfolio.value
        const summaryRows: string[][] = [
            [t('PFL002A_23'), p.name],
            [t('PFL002A_2'), fmtMoney(p.totalValue)],
            [t('PFL002A_3'), fmtMoney(p.totalGain)],
            [t('PFL002A_4'), p.gainPct.toFixed(2) + '%'],
            [t('PFL002A_26'), String(p.positionCount)],
            [t('PFL002A_48'), fmtMoney(p.cashBalance)]
        ]
        const positionRows = _positions.value.map(pos => [
            pos.symbol,
            pos.name,
            formatQuantity(pos.quantity),
            fmtMoney(pos.avgCost),
            fmtMoney(pos.currentPrice),
            fmtMoney(pos.marketValue),
            fmtMoney(pos.unrealizedGain),
            pos.weight.toFixed(2) + '%',
            pos.dayPct.toFixed(2) + '%'
        ])
        const transactionRows = DomainDataSource.transactions.map(tx => [
            tx.date,
            transactionTypeLabel(tx.type),
            tx.symbol,
            formatQuantity(tx.quantity),
            fmtMoney(tx.price),
            fmtMoney(tx.amount),
            fmtMoney(tx.fee),
            tx.status === 'filled' ? t('PFL002A_40') : t('PFL002A_41')
        ])
        const html = [
            '<html xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"></head><body>',
            `<h3>${escapeHtml(p.name)}</h3>`,
            '<table border="1">',
            `<tr><th>${escapeHtml(t('PFL002A_23'))}</th><th>${escapeHtml(t('PFL002A_20'))}</th></tr>`,
            ...summaryRows.map(r => `<tr><td>${escapeHtml(r[0])}</td><td>${escapeHtml(r[1])}</td></tr>`),
            '</table>',
            '<br/>',
            `<h4>${escapeHtml(t('PFL002A_42'))}</h4>`,
            '<table border="1">',
            `<tr>${[
                t('PFL002A_37'),
                t('PFL002A_23'),
                t('PFL002A_18'),
                t('PFL002A_19'),
                t('PFL002A_43'),
                t('PFL002A_20'),
                t('PFL002A_45'),
                t('PFL002A_44'),
                t('PFL002A_46')
            ].map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>`,
            ...positionRows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`),
            '</table>',
            '<br/>',
            `<h4>${escapeHtml(t('PFL002A_57'))}</h4>`,
            transactionRows.length === 0
                ? `<p>${escapeHtml(t('PFL002A_11'))}</p>`
                : `<table border="1"><tr>${[
                    t('PFL002A_35'),
                    t('PFL002A_36'),
                    t('PFL002A_37'),
                    t('PFL002A_18'),
                    t('PFL002A_38'),
                    t('PFL002A_55'),
                    t('PFL002A_56'),
                    t('PFL002A_39')
                ].map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>` +
                transactionRows.map(r => `<tr>${r.map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('') +
                '</table>',
            '</body></html>'
        ].join('\n')
        const blob = new Blob(['﻿', html], {type: 'application/vnd.ms-excel;charset=utf-8'})
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `danh-muc-${_portfolio.value.id}-${new Date().toISOString().slice(0, 10)}.xls`
        a.click()
        URL.revokeObjectURL(url)
        showToast(t('PFL002A_99'), 'success')
    } finally {
        exporting.value = false
    }
}

// ============================================================
// INTERACTIVE ACTIONS
// ============================================================
export const deleteConfirmOpen = ref(false)
export const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

export function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => {
        toast.value = null
    }, 4000)
}

export function openDeletePortfolio() {
    deleteConfirmOpen.value = true
}

export function closeDeleteConfirm() {
    deleteConfirmOpen.value = false
}

/**
 * Xác nhận xóa danh mục.
 * MOCK: prototype chưa có API DELETE nên chỉ chuyển trạng thái sang INACTIVE
 * (soft delete) rồi quay lại PFL-001a. Xem SPEC §14.2 AC-5.
 */
export function confirmDeletePortfolio() {
    updatePortfolio({status: 'INACTIVE'})
    closeDeleteConfirm()
    showToast(t('PFL002A_98'), 'success')
}

// ============================================================
// FORMATTERS
// ============================================================
export function fmtMoney(v: number): string {
    const abs = Math.abs(v)
    const sign = v < 0 ? '-' : ''
    if (abs >= 1e9) return sign + (abs / 1e9).toFixed(2).replace('.', ',') + ' ' + t('PFL002A_76')
    if (abs >= 1e6) return sign + (abs / 1e6).toFixed(1).replace('.', ',') + ' ' + t('PFL002A_77')
    if (abs >= 1e3) return sign + (abs / 1e3).toFixed(1).replace('.', ',') + ' ' + t('PFL002A_78')
    return sign + abs.toLocaleString('vi-VN')
}

export function formatQuantity(v: number): string {
    return v.toLocaleString('vi-VN')
}

// Position-derived aggregates (BC-14)
export function positionGainPct(pos: Position): number {
    const costBasis = pos.quantity * pos.avgCost
    return costBasis > 0 ? (pos.unrealizedGain / costBasis * 100) : 0
}

export const cashPct = computed<string>(() => {
    const p = _portfolio.value
    return (p.cashBalance / p.totalValue * 100).toFixed(1)
})

export const dayChangePct = computed<number>(() => {
    const mvSum = _positions.value.reduce((s, p) => s + p.marketValue, 0)
    return _positions.value.reduce((s, p) => s + p.marketValue * p.dayPct, 0) / mvSum
})


