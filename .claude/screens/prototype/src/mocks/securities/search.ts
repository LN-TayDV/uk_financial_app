// MOCK DATA - Securities Search
// Source: MATRIX.md - SEC-001

export interface Security {
    id: string
    symbol: string
    name: string
    exchange: 'HOSE' | 'HNX' | 'UPCOM'
    sector: string
    industry: string
    type: 'STOCK' | 'ETF' | 'BOND' | 'CW'
    currentPrice: number
    previousClose: number
    change: number
    changePercent: number
    volume: number
    avgVolume: number
    marketCap: number
    high52w: number
    low52w: number
    pe: number | null
    pb: number | null
    roe: number | null
    debtEquity: number | null
    dividendYield: number | null
    certStatus: 'CERT' | 'DRAFT' | 'CALCULATED'
    lastUpdated: string
}

export const securitiesSearchMock: Security[] = [
    {
        id: 'SEC001',
        symbol: 'VNM',
        name: 'Công ty Cổ phần Sữa Việt Nam',
        exchange: 'HOSE',
        sector: 'Thực phẩm',
        industry: 'Sản xuất sữa',
        type: 'STOCK',
        currentPrice: 89000,
        previousClose: 87500,
        change: 1500,
        changePercent: 1.71,
        volume: 5_200_000,
        avgVolume: 4_800_000,
        marketCap: 185_000_000_000_000,
        high52w: 95000,
        low52w: 72000,
        pe: 18.5,
        pb: 4.2,
        roe: 22.5,
        debtEquity: 0.35,
        dividendYield: 3.2,
        certStatus: 'CERT',
        lastUpdated: '2025-01-14 15:30'
    },
    {
        id: 'SEC002',
        symbol: 'FPT',
        name: 'Công ty Cổ phần FPT',
        exchange: 'HOSE',
        sector: 'Công nghệ',
        industry: 'Phần mềm',
        type: 'STOCK',
        currentPrice: 145000,
        previousClose: 142000,
        change: 3000,
        changePercent: 2.11,
        volume: 3_800_000,
        avgVolume: 3_500_000,
        marketCap: 265_000_000_000_000,
        high52w: 168000,
        low52w: 115000,
        pe: 28.5,
        pb: 6.8,
        roe: 28.5,
        debtEquity: 0.15,
        dividendYield: 1.8,
        certStatus: 'CERT',
        lastUpdated: '2025-01-14 15:30'
    },
    {
        id: 'SEC003',
        symbol: 'VPB',
        name: 'Ngân hàng TMCP Việ Nam Thịnh Vượng',
        exchange: 'HOSE',
        sector: 'Tài chính',
        industry: 'Ngân hàng',
        type: 'STOCK',
        currentPrice: 52000,
        previousClose: 53500,
        change: -1500,
        changePercent: -2.80,
        volume: 12_500_000,
        avgVolume: 10_200_000,
        marketCap: 195_000_000_000_000,
        high52w: 62000,
        low52w: 38000,
        pe: 12.5,
        pb: 1.8,
        roe: 15.2,
        debtEquity: 5.2,
        dividendYield: 0,
        certStatus: 'CERT',
        lastUpdated: '2025-01-14 15:30'
    },
    {
        id: 'SEC004',
        symbol: 'VRE',
        name: 'Công ty Cổ phần Vincom Retail',
        exchange: 'HOSE',
        sector: 'Bất động sản',
        industry: 'Trung tâm thương mại',
        type: 'STOCK',
        currentPrice: 35000,
        previousClose: 34500,
        change: 500,
        changePercent: 1.45,
        volume: 2_100_000,
        avgVolume: 1_900_000,
        marketCap: 78_000_000_000_000,
        high52w: 42000,
        low52w: 28000,
        pe: 22.5,
        pb: 1.5,
        roe: 8.5,
        debtEquity: 1.2,
        dividendYield: 2.5,
        certStatus: 'CALCULATED',
        lastUpdated: '2025-01-14 15:30'
    },
    {
        id: 'SEC005',
        symbol: 'SSI',
        name: 'Công ty Cổ phần Chứng khoán SSI',
        exchange: 'HOSE',
        sector: 'Tài chính',
        industry: 'Chứng khoán',
        type: 'STOCK',
        currentPrice: 48000,
        previousClose: 47200,
        change: 800,
        changePercent: 1.69,
        volume: 8_200_000,
        avgVolume: 7_500_000,
        marketCap: 115_000_000_000_000,
        high52w: 55000,
        low52w: 35000,
        pe: 15.2,
        pb: 2.1,
        roe: 18.5,
        debtEquity: 2.8,
        dividendYield: 1.5,
        certStatus: 'CERT',
        lastUpdated: '2025-01-14 15:30'
    },
    {
        id: 'SEC006',
        symbol: 'HPG',
        name: 'Công ty Cổ phần Tập đoàn Hòa Phát',
        exchange: 'HOSE',
        sector: 'Sản xuất',
        industry: 'Thép',
        type: 'STOCK',
        currentPrice: 28000,
        previousClose: 28500,
        change: -500,
        changePercent: -1.75,
        volume: 15_800_000,
        avgVolume: 14_200_000,
        marketCap: 135_000_000_000_000,
        high52w: 35000,
        low52w: 22000,
        pe: 8.5,
        pb: 1.2,
        roe: 12.8,
        debtEquity: 1.8,
        dividendYield: 2.0,
        certStatus: 'DRAFT',
        lastUpdated: '2025-01-14 15:30'
    },
    {
        id: 'SEC007',
        symbol: 'MWG',
        name: 'Công ty Cổ phần Điện Máy Nguyễn Kim',
        exchange: 'HOSE',
        sector: 'Bán lẻ',
        industry: 'Điện máy',
        type: 'STOCK',
        currentPrice: 62000,
        previousClose: 60800,
        change: 1200,
        changePercent: 1.97,
        volume: 3_200_000,
        avgVolume: 2_800_000,
        marketCap: 92_000_000_000_000,
        high52w: 72000,
        low52w: 52000,
        pe: 18.8,
        pb: 3.2,
        roe: 22.5,
        debtEquity: 1.5,
        dividendYield: 1.8,
        certStatus: 'CERT',
        lastUpdated: '2025-01-14 15:30'
    },
    {
        id: 'SEC008',
        symbol: 'E1VFVN30',
        name: 'Quỹ ETF SSIAM VNX50',
        exchange: 'HOSE',
        sector: 'Quỹ',
        industry: 'ETF',
        type: 'ETF',
        currentPrice: 28500,
        previousClose: 28200,
        change: 300,
        changePercent: 1.06,
        volume: 850_000,
        avgVolume: 720_000,
        marketCap: 2_850_000_000_000,
        high52w: 32000,
        low52w: 24500,
        pe: null,
        pb: null,
        roe: null,
        debtEquity: null,
        dividendYield: 1.5,
        certStatus: 'CERT',
        lastUpdated: '2025-01-14 15:30'
    }
]

export const exchanges: Record<Security['exchange'], string> = {
    HOSE: 'HOSE',
    HNX: 'HNX',
    UPCOM: 'UPCOM'
}

export const securityTypes: Record<Security['type'], string> = {
    STOCK: 'Cổ phiếu',
    ETF: 'ETF',
    BOND: 'Trái phiếu',
    CW: 'Chứng quyền'
}

export const certStatuses: Record<Security['certStatus'], string> = {
    CERT: 'Đã chứng nhận',
    DRAFT: 'Nháp',
    CALCULATED: 'Đã tính'
}
