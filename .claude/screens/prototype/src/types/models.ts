/**
 * TypeScript types for UK Financial App
 * Based on SPEC.md files from .claude/screens
 */

// ============ COMMON TYPES ============

export type Currency = 'VND' | 'USD' | 'EUR'
export type DateString = string // ISO date format

export interface MonetaryAmount {
    value: number
    currency: Currency
    unit?: string // 'ty' | 'tr' | 'dong'
}

export interface Pagination {
    current: number
    pageSize: number
    total: number
    totalPages: number
}

// ============ USER & AUTH ============

export interface User {
    id: string
    name: string
    email: string
    role: UserRole
    avatar?: string
    department?: string
}

export type UserRole = 'admin' | 'manager' | 'analyst' | 'viewer'

export interface AuthState {
    isAuthenticated: boolean
    user: User | null
    token: string | null
}

// ============ PORTFOLIO ============

export interface Portfolio {
    id: string
    code: string
    name: string
    type: PortfolioType
    status: PortfolioStatus
    totalValue: MonetaryAmount
    costBasis: MonetaryAmount
    unrealizedPL: MonetaryAmount
    unrealizedPLPercent: number
    ytdReturn: number
    ytdReturnPercent: number
    positions: Position[]
    createdAt: DateString
    updatedAt: DateString
}

export type PortfolioType = 'PERSONAL' | 'JOINT' | 'CORPORATE' | 'PENSION' | 'TRUST'
export type PortfolioStatus = 'ACTIVE' | 'INACTIVE' | 'PROCESSING' | 'CLOSED'

export interface Position {
    id: string
    portfolioId: string
    securityId: string
    ticker: string
    name: string
    quantity: number
    avgCost: MonetaryAmount
    currentPrice: MonetaryAmount
    marketValue: MonetaryAmount
    unrealizedPL: MonetaryAmount
    unrealizedPLPercent: number
    weight: number
    assetType: AssetType
    exchange?: string
}

export type AssetType = 'STOCK' | 'ETF' | 'BOND' | 'FUND' | 'CASH' | 'OTHER'

// ============ SECURITIES ============

export interface Security {
    id: string
    ticker: string
    name: string
    exchange: string
    assetType: AssetType
    sector?: string
    industry?: string
    currentPrice: MonetaryAmount
    priceChange: number
    priceChangePercent: number
    volume?: number
    marketCap?: MonetaryAmount
    peRatio?: number
    dividendYield?: number
}

export interface SecuritySearchResult {
    securities: Security[]
    pagination: Pagination
}

// ============ ORDERS ============

export interface Order {
    id: string
    orderNo: string
    portfolioId: string
    securityId: string
    ticker: string
    type: OrderType
    side: OrderSide
    quantity: number
    price?: MonetaryAmount
    orderPrice?: MonetaryAmount
    filledQuantity: number
    avgFilledPrice?: MonetaryAmount
    status: OrderStatus
    createdAt: DateString
    updatedAt: DateString
}

export type OrderType = 'MARKET' | 'LIMIT' | 'STOP' | 'STOP_LIMIT'
export type OrderSide = 'BUY' | 'SELL'
export type OrderStatus = 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED' | 'EXPIRED'

// ============ TRANSACTIONS ============

export interface Transaction {
    id: string
    transactionNo: string
    orderId?: string
    portfolioId: string
    securityId?: string
    ticker?: string
    type: TransactionType
    quantity: number
    price: MonetaryAmount
    amount: MonetaryAmount
    fee?: MonetaryAmount
    tax?: MonetaryAmount
    netAmount: MonetaryAmount
    tradeDate: DateString
    settlementDate?: DateString
    status: TransactionStatus
    reference?: string
    description?: string
    createdAt: DateString
}

export type TransactionType = 'BUY' | 'SELL' | 'DIVIDEND' | 'INTEREST' | 'FEE' | 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER'
export type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED'

// ============ CASH FLOW ============

export interface CashFlowStatement {
    id: string
    accountId: string
    period: ReportingPeriod
    totalInflow: MonetaryAmount
    totalOutflow: MonetaryAmount
    netFlow: MonetaryAmount
    safetyThreshold: MonetaryAmount
    breachDate: DateString | null
    movements: CashMovement[]
    pagination: Pagination
}

export interface CashMovement {
    id: string
    date: DateString
    type: MovementType
    category: FlowCategory
    amount: MonetaryAmount
    netAmount: MonetaryAmount
    status: MovementStatus
    cumulative: MonetaryAmount
    isBreachDate: boolean
    reference: string
    description: string
}

export type MovementType = 'INFLOW' | 'OUTFLOW'
export type MovementStatus = 'COMPLETED' | 'PENDING' | 'BREACH' | 'FAILED'
export type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING'

export interface ReportingPeriod {
    year: number
    quarter?: number
    month?: number
    dateFrom: DateString
    dateTo: DateString
}

// ============ ACCOUNTS ============

export interface Account {
    id: string
    accountNo: string
    name: string
    type: AccountType
    provider: string
    currency: Currency
    balance: MonetaryAmount
    availableBalance: MonetaryAmount
    status: AccountStatus
    lastSync?: DateString
}

export type AccountType = 'TRADING' | 'INVESTMENT' | 'CASH' | 'BANK'
export type AccountStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED'

// ============ ANALYTICS ============

export interface PortfolioAnalytics {
    portfolioId: string
    period: ReportingPeriod
    totalReturn: number
    totalReturnPercent: number
    twr: number // Time-weighted return
    mwr: number // Money-weighted return
    realizedPL: MonetaryAmount
    unrealizedPL: MonetaryAmount
    dividends: MonetaryAmount
    fees: MonetaryAmount
    benchmarkReturn?: number
    alpha?: number
    beta?: number
    sharpeRatio?: number
    maxDrawdown?: number
    volatility?: number
}

export interface RebalanceRecommendation {
    id: string
    portfolioId: string
    targetAllocation: AssetAllocation[]
    currentAllocation: AssetAllocation[]
    deviation: Deviation[]
    recommendedActions: RebalanceAction[]
}

export interface AssetAllocation {
    assetType: AssetType
    targetPercent: number
    currentPercent: number
    targetValue: MonetaryAmount
    currentValue: MonetaryAmount
}

export interface Deviation {
    assetType: AssetType
    deviationPercent: number
    severity: 'LOW' | 'MEDIUM' | 'HIGH'
}

export interface RebalanceAction {
    action: 'BUY' | 'SELL' | 'HOLD'
    ticker: string
    quantity: number
    amount: MonetaryAmount
    reason: string
}

// ============ TAX ============

export interface TaxRecord {
    id: string
    transactionId: string
    type: TaxType
    grossAmount: MonetaryAmount
    taxRate: number
    taxAmount: MonetaryAmount
    netAmount: MonetaryAmount
    status: TaxStatus
    assessmentDate?: DateString
    paymentDate?: DateString
}

export type TaxType = 'WITHHOLDING' | 'CAPITAL_GAINS' | 'INCOME' | 'FEE'
export type TaxStatus = 'ASSESSED' | 'PAID' | 'PENDING' | 'EXEMPT'

// ============ APPROVAL ============

export interface ApprovalRequest {
    id: string
    type: ApprovalType
    title: string
    description: string
    requester: User
    status: ApprovalStatus
    priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
    amount?: MonetaryAmount
    createdAt: DateString
    updatedAt: DateString
    approvers: ApprovalStep[]
    attachments?: Attachment[]
}

export type ApprovalType = 'ORDER' | 'TRANSACTION' | 'TRANSFER' | 'SETTLEMENT' | 'OTHER'
export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'

export interface ApprovalStep {
    order: number
    approver: User
    status: ApprovalStatus
    comment?: string
    actionDate?: DateString
}

export interface Attachment {
    id: string
    name: string
    url: string
    size: number
    type: string
}

// ============ NOTIFICATIONS ============

export interface Notification {
    id: string
    type: NotificationType
    title: string
    message: string
    read: boolean
    priority: 'LOW' | 'MEDIUM' | 'HIGH'
    actionUrl?: string
    createdAt: DateString
}

export type NotificationType = 'INFO' | 'WARNING' | 'ERROR' | 'SUCCESS' | 'ALERT'

// ============ SETTINGS ============

export interface AppSettings {
    language: 'vi' | 'en'
    currency: Currency
    dateFormat: string
    numberFormat: string
    timezone: string
    costMethod: 'FIFO' | 'AVERAGE' | 'LIFO'
    defaultReturnType: 'TWR' | 'XIRR'
    priceSource: string
}

// ============ WORKSPACE ============

export interface WorkspaceTab {
    id: string
    screenId: string
    title: string
    path: string
    params?: Record<string, string>
    isClosable: boolean
}

export interface WorkspaceState {
    tabs: WorkspaceTab[]
    activeTabId: string | null
}
