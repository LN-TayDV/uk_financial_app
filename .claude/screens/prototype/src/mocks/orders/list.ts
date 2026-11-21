// MOCK DATA - Orders
// Source: MATRIX.md - ORD-001, ORD-002

export type OrderSide = 'BUY' | 'SELL'
export type OrderType = 'LO' | 'MO' | 'ATO' | 'ATC' | 'ODDLOT'
export type OrderStatus = 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED'

export interface Order {
    id: string
    orderId: string // Display ID like ORD-20250114-001
    symbol: string
    side: OrderSide
    type: OrderType
    quantity: number
    filledQuantity: number
    price: number | null // null for MKT orders
    avgPrice: number | null
    amount: number
    fee: number
    status: OrderStatus
    createdAt: string
    filledAt: string | null
    cancelledAt: string | null
    accountId: string
    accountName: string
    portfolioId: string
    portfolioName: string
    exchange: string
    notes?: string
}

export interface Fill {
    id: string
    orderId: string
    symbol: string
    price: number
    quantity: number
    amount: number
    fee: number
    executedAt: string
}

export const ordersListMock: Order[] = [
    {
        id: 'ORD001',
        orderId: 'ORD-20250114-001',
        symbol: 'VNM',
        side: 'BUY',
        type: 'LO',
        quantity: 1000,
        filledQuantity: 1000,
        price: 89000,
        avgPrice: 89100,
        amount: 89_100_000,
        fee: 89_100,
        status: 'FILLED',
        createdAt: '2025-01-14 09:15:00',
        filledAt: '2025-01-14 09:15:30',
        cancelledAt: null,
        accountId: 'ACC001',
        accountName: 'Tài khoản Chính',
        portfolioId: 'PFL001',
        portfolioName: 'Danh mục Chính',
        exchange: 'HOSE'
    },
    {
        id: 'ORD002',
        orderId: 'ORD-20250114-002',
        symbol: 'FPT',
        side: 'BUY',
        type: 'LO',
        quantity: 500,
        filledQuantity: 300,
        price: 145000,
        avgPrice: 145200,
        amount: 43_560_000,
        fee: 43_560,
        status: 'PARTIAL',
        createdAt: '2025-01-14 09:30:00',
        filledAt: null,
        cancelledAt: null,
        accountId: 'ACC001',
        accountName: 'Tài khoản Chính',
        portfolioId: 'PFL001',
        portfolioName: 'Danh mục Chính',
        exchange: 'HOSE'
    },
    {
        id: 'ORD003',
        orderId: 'ORD-20250114-003',
        symbol: 'VPB',
        side: 'SELL',
        type: 'LO',
        quantity: 2000,
        filledQuantity: 0,
        price: 52500,
        avgPrice: null,
        amount: 105_000_000,
        fee: 105_000,
        status: 'PENDING',
        createdAt: '2025-01-14 10:00:00',
        filledAt: null,
        cancelledAt: null,
        accountId: 'ACC001',
        accountName: 'Tài khoản Chính',
        portfolioId: 'PFL001',
        portfolioName: 'Danh mục Chính',
        exchange: 'HOSE'
    },
    {
        id: 'ORD004',
        orderId: 'ORD-20250113-004',
        symbol: 'SSI',
        side: 'BUY',
        type: 'MO',
        quantity: 1000,
        filledQuantity: 1000,
        price: null,
        avgPrice: 47800,
        amount: 47_800_000,
        fee: 47_800,
        status: 'FILLED',
        createdAt: '2025-01-13 14:30:00',
        filledAt: '2025-01-13 14:30:15',
        cancelledAt: null,
        accountId: 'ACC001',
        accountName: 'Tài khoản Chính',
        portfolioId: 'PFL003',
        portfolioName: 'Quỹ Cổ phiếu Bluechip',
        exchange: 'HOSE'
    },
    {
        id: 'ORD005',
        orderId: 'ORD-20250113-005',
        symbol: 'HPG',
        side: 'SELL',
        type: 'LO',
        quantity: 500,
        filledQuantity: 500,
        price: 28200,
        avgPrice: 28200,
        amount: 14_100_000,
        fee: 14_100,
        status: 'FILLED',
        createdAt: '2025-01-13 11:00:00',
        filledAt: '2025-01-13 11:05:30',
        cancelledAt: null,
        accountId: 'ACC002',
        accountName: 'Tài khoản Phụ',
        portfolioId: 'PFL002',
        portfolioName: 'Quỹ Trái phiếu',
        exchange: 'HOSE'
    },
    {
        id: 'ORD006',
        orderId: 'ORD-20250112-006',
        symbol: 'MWG',
        side: 'BUY',
        type: 'LO',
        quantity: 300,
        filledQuantity: 0,
        price: 63000,
        avgPrice: null,
        amount: 18_900_000,
        fee: 18_900,
        status: 'CANCELLED',
        createdAt: '2025-01-12 09:00:00',
        filledAt: null,
        cancelledAt: '2025-01-12 09:30:00',
        accountId: 'ACC001',
        accountName: 'Tài khoản Chính',
        portfolioId: 'PFL001',
        portfolioName: 'Danh mục Chính',
        exchange: 'HOSE',
        notes: 'Hủy theo yêu cầu khách hàng'
    },
    {
        id: 'ORD007',
        orderId: 'ORD-20250110-007',
        symbol: 'VRE',
        side: 'BUY',
        type: 'LO',
        quantity: 2000,
        filledQuantity: 2000,
        price: 34500,
        avgPrice: 34600,
        amount: 69_200_000,
        fee: 69_200,
        status: 'FILLED',
        createdAt: '2025-01-10 13:45:00',
        filledAt: '2025-01-10 13:50:00',
        cancelledAt: null,
        accountId: 'ACC001',
        accountName: 'Tài khoản Chính',
        portfolioId: 'PFL001',
        portfolioName: 'Danh mục Chính',
        exchange: 'HOSE'
    }
]

export const orderSides: Record<OrderSide, string> = {
    BUY: 'Mua',
    SELL: 'Bán'
}

export const orderTypes: Record<OrderType, string> = {
    LO: 'Giới hạn (LO)',
    MO: 'Thị trường (MO)',
    ATO: 'Đầu phiên (ATO)',
    ATC: 'Cuối phiên (ATC)',
    ODDLOT: 'Lẻ lô'
}

export const orderStatuses: Record<OrderStatus, string> = {
    PENDING: 'Chờ khớp',
    PARTIAL: 'Khớp một phần',
    FILLED: 'Đã khớp',
    CANCELLED: 'Đã hủy',
    REJECTED: 'Từ chối'
}

// Sample fills for order detail
export const fillsMock: Fill[] = [
    {
        id: 'FILL001',
        orderId: 'ORD-20250114-001',
        symbol: 'VNM',
        price: 89100,
        quantity: 1000,
        amount: 89_100_000,
        fee: 89_100,
        executedAt: '2025-01-14 09:15:30'
    },
    {
        id: 'FILL002',
        orderId: 'ORD-20250114-002',
        symbol: 'FPT',
        price: 145200,
        quantity: 300,
        amount: 43_560_000,
        fee: 43_560,
        executedAt: '2025-01-14 09:35:00'
    }
]
