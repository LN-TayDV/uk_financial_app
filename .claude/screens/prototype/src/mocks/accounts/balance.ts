// MOCK DATA - Accounts
// Source: MATRIX.md - ACC-001, ACC-002

export interface Account {
    id: string
    accountNumber: string
    accountName: string
    accountType: 'CASH' | 'MARGIN' | 'DERIVATIVES' | 'PENSION'
    bankName: string
    bankCode: string
    balance: number
    availableBalance: number
    withheldBalance: number
    currency: string
    status: 'ACTIVE' | 'FROZEN' | 'CLOSED'
    openDate: string
    lastUpdated: string
}

export interface CashTransaction {
    id: string
    accountId: string
    type: 'DEPOSIT' | 'WITHDRAW' | 'TRANSFER_IN' | 'TRANSFER_OUT' | 'FEE' | 'DIVIDEND' | 'INTEREST'
    amount: number
    balanceAfter: number
    reference: string
    description: string
    status: 'PENDING' | 'COMPLETED' | 'FAILED'
    createdAt: string
    completedAt: string | null
}

export const accountsMock: Account[] = [
    {
        id: 'ACC001',
        accountNumber: '1234567890',
        accountName: 'Tài khoản Chính',
        accountType: 'CASH',
        bankName: 'Vietcombank',
        bankCode: 'VCB',
        balance: 125_000_000,
        availableBalance: 115_000_000,
        withheldBalance: 10_000_000,
        currency: 'VND',
        status: 'ACTIVE',
        openDate: '2024-01-15',
        lastUpdated: '2025-01-14 15:00'
    },
    {
        id: 'ACC002',
        accountNumber: '0987654321',
        accountName: 'Tài khoản Phụ',
        accountType: 'CASH',
        bankName: 'VietinBank',
        bankCode: 'VTB',
        balance: 50_000_000,
        availableBalance: 50_000_000,
        withheldBalance: 0,
        currency: 'VND',
        status: 'ACTIVE',
        openDate: '2024-06-01',
        lastUpdated: '2025-01-14 15:00'
    },
    {
        id: 'ACC003',
        accountNumber: '1122334455',
        accountName: 'Tài khoản Margin',
        accountType: 'MARGIN',
        bankName: 'Vietcombank',
        bankCode: 'VCB',
        balance: 200_000_000,
        availableBalance: 280_000_000, // Has buying power
        withheldBalance: 0,
        currency: 'VND',
        status: 'ACTIVE',
        openDate: '2024-03-10',
        lastUpdated: '2025-01-14 15:00'
    }
]

export const cashTransactionsMock: CashTransaction[] = [
    {
        id: 'TXN001',
        accountId: 'ACC001',
        type: 'DEPOSIT',
        amount: 50_000_000,
        balanceAfter: 175_000_000,
        reference: 'NAPL001',
        description: 'Nạp tiền từ tài khoản ngân hàng',
        status: 'COMPLETED',
        createdAt: '2025-01-14 10:00:00',
        completedAt: '2025-01-14 10:00:05'
    },
    {
        id: 'TXN002',
        accountId: 'ACC001',
        type: 'TRANSFER_OUT',
        amount: -89_100_000,
        balanceAfter: 85_900_000,
        reference: 'ORD-20250114-001',
        description: 'Mua chứng khoán VNM - 1000 cp @ 89100',
        status: 'COMPLETED',
        createdAt: '2025-01-14 09:15:30',
        completedAt: '2025-01-14 09:15:35'
    },
    {
        id: 'TXN003',
        accountId: 'ACC001',
        type: 'FEE',
        amount: -89_100,
        balanceAfter: 85_810_900,
        reference: 'ORD-20250114-001',
        description: 'Phí giao dịch chứng khoán',
        status: 'COMPLETED',
        createdAt: '2025-01-14 09:15:30',
        completedAt: '2025-01-14 09:15:35'
    },
    {
        id: 'TXN004',
        accountId: 'ACC001',
        type: 'DIVIDEND',
        amount: 1_250_000,
        balanceAfter: 87_060_900,
        reference: 'VNM-CASH-2025',
        description: 'Cổ tức VNM tiền mặt',
        status: 'COMPLETED',
        createdAt: '2025-01-13 14:00:00',
        completedAt: '2025-01-13 14:00:10'
    },
    {
        id: 'TXN005',
        accountId: 'ACC001',
        type: 'WITHDRAW',
        amount: -30_000_000,
        balanceAfter: 57_060_900,
        reference: 'RUTT001',
        description: 'Rút tiền về tài khoản ngân hàng',
        status: 'COMPLETED',
        createdAt: '2025-01-12 16:00:00',
        completedAt: '2025-01-12 16:05:00'
    },
    {
        id: 'TXN006',
        accountId: 'ACC001',
        type: 'DEPOSIT',
        amount: 100_000_000,
        balanceAfter: 157_060_900,
        reference: 'NAPL002',
        description: 'Nạp tiền từ tài khoản ngân hàng',
        status: 'COMPLETED',
        createdAt: '2025-01-10 09:00:00',
        completedAt: '2025-01-10 09:00:05'
    },
    {
        id: 'TXN007',
        accountId: 'ACC001',
        type: 'FEE',
        amount: -550_000,
        balanceAfter: 156_510_900,
        reference: 'MONTHLY-FEE',
        description: 'Phí quản lý tài khoản tháng 1/2025',
        status: 'COMPLETED',
        createdAt: '2025-01-05 00:00:00',
        completedAt: '2025-01-05 00:00:05'
    }
]

export const accountTypes: Record<Account['accountType'], string> = {
    CASH: 'Tiền mặt',
    MARGIN: 'Ký quỹ (Margin)',
    DERIVATIVES: 'Phái sinh',
    PENSION: 'Hưu trí tự nguyện'
}

export const accountStatuses: Record<Account['status'], string> = {
    ACTIVE: 'Hoạt động',
    FROZEN: 'Bị khóa',
    CLOSED: 'Đã đóng'
}

export const transactionTypes: Record<CashTransaction['type'], string> = {
    DEPOSIT: 'Nạp tiền',
    WITHDRAW: 'Rút tiền',
    TRANSFER_IN: 'Chuyển vào',
    TRANSFER_OUT: 'Chuyển ra',
    FEE: 'Phí',
    DIVIDEND: 'Cổ tức',
    INTEREST: 'Lãi'
}

export const transactionStatuses: Record<CashTransaction['status'], string> = {
    PENDING: 'Đang xử lý',
    COMPLETED: 'Hoàn thành',
    FAILED: 'Thất bại'
}
