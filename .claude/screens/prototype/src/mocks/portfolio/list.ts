// MOCK DATA - Portfolio List
// Source: MATRIX.md - PFL-001

export interface Portfolio {
    id: string
    code: string
    name: string
    type: 'INDIVIDUAL' | 'JOINT' | 'CORPORATE' | 'PENSION' | 'TRUST'
    status: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'CLOSED'
    totalValue: number // VND
    totalCost: number // VND
    unrealizedGain: number
    unrealizedGainPercent: number
    realizedGain: number
    ytdReturn: number
    ytdReturnPercent: number
    cashBalance: number
    securitiesValue: number
    positionCount: number
    currency: string
    createdAt: string
    updatedAt: string
    manager?: string
    broker?: string
}

export const portfolioListMock: Portfolio[] = [
    {
        id: 'PFL001',
        code: 'CSSB-001',
        name: 'Danh mục Chính',
        type: 'INDIVIDUAL',
        status: 'ACTIVE',
        totalValue: 1_250_000_000,
        totalCost: 1_100_000_000,
        unrealizedGain: 150_000_000,
        unrealizedGainPercent: 13.64,
        realizedGain: 85_000_000,
        ytdReturn: 12.5,
        ytdReturnPercent: 12.5,
        cashBalance: 125_000_000,
        securitiesValue: 1_125_000_000,
        positionCount: 15,
        currency: 'VND',
        createdAt: '2024-01-15',
        updatedAt: '2025-01-14',
        manager: 'Nguyễn Văn A'
    },
    {
        id: 'PFL002',
        code: 'CSSB-002',
        name: 'Quỹ Trái phiếu Chính phủ',
        type: 'INDIVIDUAL',
        status: 'ACTIVE',
        totalValue: 500_000_000,
        totalCost: 485_000_000,
        unrealizedGain: 15_000_000,
        unrealizedGainPercent: 3.09,
        realizedGain: 12_500_000,
        ytdReturn: 2.8,
        ytdReturnPercent: 2.8,
        cashBalance: 50_000_000,
        securitiesValue: 450_000_000,
        positionCount: 5,
        currency: 'VND',
        createdAt: '2024-03-20',
        updatedAt: '2025-01-14',
        manager: 'Nguyễn Văn A'
    },
    {
        id: 'PFL003',
        code: 'CSSB-003',
        name: 'Quỹ Cổ phiếu Bluechip',
        type: 'INDIVIDUAL',
        status: 'ACTIVE',
        totalValue: 800_000_000,
        totalCost: 720_000_000,
        unrealizedGain: 80_000_000,
        unrealizedGainPercent: 11.11,
        realizedGain: 45_000_000,
        ytdReturn: 8.5,
        ytdReturnPercent: 8.5,
        cashBalance: 80_000_000,
        securitiesValue: 720_000_000,
        positionCount: 10,
        currency: 'VND',
        createdAt: '2024-06-10',
        updatedAt: '2025-01-14',
        manager: 'Trần Thị B'
    },
    {
        id: 'PFL004',
        code: 'CSSB-004',
        name: 'Quỹ Đầu tư Dài hạn',
        type: 'PENSION',
        status: 'ACTIVE',
        totalValue: 2_500_000_000,
        totalCost: 2_200_000_000,
        unrealizedGain: 300_000_000,
        unrealizedGainPercent: 13.64,
        realizedGain: 180_000_000,
        ytdReturn: 15.2,
        ytdReturnPercent: 15.2,
        cashBalance: 250_000_000,
        securitiesValue: 2_250_000_000,
        positionCount: 25,
        currency: 'VND',
        createdAt: '2023-09-01',
        updatedAt: '2025-01-14',
        manager: 'Lê Văn C'
    },
    {
        id: 'PFL005',
        code: 'CSSB-005',
        name: 'Danh mục Demo',
        type: 'INDIVIDUAL',
        status: 'INACTIVE',
        totalValue: 100_000_000,
        totalCost: 100_000_000,
        unrealizedGain: 0,
        unrealizedGainPercent: 0,
        realizedGain: 0,
        ytdReturn: 0,
        ytdReturnPercent: 0,
        cashBalance: 100_000_000,
        securitiesValue: 0,
        positionCount: 0,
        currency: 'VND',
        createdAt: '2025-01-01',
        updatedAt: '2025-01-01'
    }
]

export const portfolioTypes: Record<Portfolio['type'], string> = {
    INDIVIDUAL: 'Cá nhân',
    JOINT: 'Chung',
    CORPORATE: 'Doanh nghiệp',
    PENSION: 'Hưu trí',
    TRUST: 'Tín thác'
}

export const portfolioStatuses: Record<Portfolio['status'], string> = {
    ACTIVE: 'Hoạt động',
    INACTIVE: 'Không hoạt động',
    PENDING: 'Đang xử lý',
    CLOSED: 'Đã đóng'
}
