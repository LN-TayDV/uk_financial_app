# ALGO-011: Get Account Summary (Dashboard VM)

## Metadata

| Field | Value |
|---|---|
| **Service** | AccountService |
| **Method** | getAccountSummary / getPortfolioSummary |
| **Input** | userId: string |
| **Output** | PortfolioSummaryVM |
| **Depends on** | Account table, ALGO-001, ALGO-002 |
| **Location** | `domain/service/ALGO-011_get-account-summary.md` |

---

## Purpose

Lấy tổng quan tất cả tài khoản của 1 user cho dashboard/listing.
Kết hợp balance + limit + recent transactions thành 1 View Model.

---

## Algorithm

```
1. GET user accounts
   ┌─────────────────────────────────────────────────────────────┐
   │ accounts = getAccounts(userId)                                 │
   │                                                             │
   │ Ví dụ: user có 3 tài khoản                               │
   │     - PRIMARY (VietinBank)                               │
   │     - MARGIN (Securities)                                 │
   │     - RETIREMENT (Insurance)                              │
   └─────────────────────────────────────────────────────────────┘

2. FOR EACH account IN accounts
   ┌─────────────────────────────────────────────────────────────┐
   │ a. GET balance VM                                         │
   │    balanceVM = ALGO-002(account.id)                        │
   │    // { available, total, pending }                       │
   │                                                             │
   │ b. CALCULATE limit remaining                               │
   │    depositRemaining = account.dailyDepositLimit             │
   │                     - account.todayDepositAmount            │
   │    withdrawRemaining = account.dailyWithdrawLimit           │
   │                      - account.todayWithdrawAmount          │
   │                                                             │
   │ c. GET recent transactions count (7 days)                  │
   │    recentCount = COUNT(*) FROM transactions               │
   │        WHERE accountId = account.id                        │
   │        AND createdAt >= NOW() - 7 DAYS                     │
   │                                                             │
   │ d. GET last transaction                                   │
   │    lastTx = SELECT TOP 1 * FROM transactions            │
   │        WHERE accountId = account.id                       │
   │        ORDER BY createdAt DESC                            │
   │                                                             │
   │ e. BUILD AccountSummaryVM                                 │
   │    vm = {                                                │
   │        accountId: account.id,                             │
   │        accountNumber: account.accountNumber,              │
   │        bankName: account.bankName,                        │
   │        type: account.type,                                │
   │        status: account.status,                           │
   │        availableBalance: balanceVM.available,             │
   │        pendingBalance: balanceVM.pending,                  │
   │        totalBalance: balanceVM.total,                     │
   │        depositLimitRemaining: depositRemaining,            │
   │        withdrawLimitRemaining: withdrawRemaining,         │
   │        lastTransaction: lastTx ? {                        │
   │            type: lastTx.type,                            │
   │            amount: lastTx.amount,                        │
   │            createdAt: lastTx.createdAt                   │
   │        } : NULL,                                         │
   │        recentTransactionCount: recentCount                │
   │    }                                                     │
   └─────────────────────────────────────────────────────────────┘
   END FOR

3. CALCULATE portfolio totals
   ┌─────────────────────────────────────────────────────────────┐
   │ totalAvailable = SUM(vm.availableBalance FOR vm IN vms)   │
   │ totalPending   = SUM(vm.pendingBalance FOR vm IN vms)     │
   │ totalBalance   = SUM(vm.totalBalance FOR vm IN vms)       │
   │                                                             │
   │ Ví dụ:                                                 │
   │     PRIMARY:  available 43M, pending 7M, total 50M     │
   │     MARGIN:   available -5M, pending 0M, total -5M      │
   │     RETIREMENT: available 20M, pending 0M, total 20M    │
   │     ───────────────────────────────────────────────────    │
   │     TOTAL:    available 58M, pending 7M, total 65M      │
   └─────────────────────────────────────────────────────────────┘

4. RETURN PortfolioSummaryVM
   ┌─────────────────────────────────────────────────────────────┐
   │ RETURN {                                                     │
   │     accounts: [vm1, vm2, vm3],                              │
   │     totals: {                                               │
   │         available: totalAvailable,                           │
   │         pending: totalPending,                               │
   │         total: totalBalance                                 │
   │     },                                                      │
   │     accountCount: LEN(accounts)                              │
   │ }                                                           │
   └─────────────────────────────────────────────────────────────┘
```

---

## Pseudocode

```
FUNCTION getPortfolioSummary(userId)
    // STEP 1
    accounts = DB.getAccounts(userId)

    vms = []
    FOR account IN accounts
        // a: balance
        balanceVM = calculateAvailableBalance(account.id)

        // b: limit remaining
        depositRemaining = account.dailyDepositLimit - account.todayDepositAmount
        withdrawRemaining = account.dailyWithdrawLimit - account.todayWithdrawAmount

        // c: recent count
        recentCount = DB.count("""
            SELECT COUNT(*) FROM transactions
            WHERE accountId = :id
            AND createdAt >= DATE_SUB(NOW(), INTERVAL 7 DAY)
        """, {id: account.id})

        // d: last transaction
        lastTx = DB.queryFirst("""
            SELECT type, amount, createdAt
            FROM transactions
            WHERE accountId = :id
            ORDER BY createdAt DESC
            LIMIT 1
        """, {id: account.id})

        // e: build VM
        vm = {
            accountId: account.id,
            accountNumber: account.accountNumber,
            bankName: account.bankName,
            type: account.type,
            status: account.status,
            availableBalance: balanceVM.available,
            pendingBalance: balanceVM.pending,
            totalBalance: balanceVM.total,
            depositLimitRemaining: depositRemaining,
            withdrawLimitRemaining: withdrawRemaining,
            lastTransaction: lastTx ? {type, amount, createdAt} : NULL,
            recentTransactionCount: recentCount
        }
        vms.append(vm)
    END FOR

    // STEP 3
    totals = {
        available: SUM(vm.availableBalance FOR vm IN vms),
        pending: SUM(vm.pendingBalance FOR vm IN vms),
        total: SUM(vm.totalBalance FOR vm IN vms)
    }

    // STEP 4
    RETURN {
        accounts: vms,
        totals: totals,
        accountCount: LEN(accounts)
    }
END FUNCTION
```

---

## View Model Structure

```
PortfolioSummaryVM
├── accounts: AccountSummaryVM[]
│   ├── accountId: string
│   ├── accountNumber: string
│   ├── bankName: string
│   ├── type: AccountType
│   ├── status: AccountStatus
│   ├── availableBalance: number
│   ├── pendingBalance: number
│   ├── totalBalance: number
│   ├── depositLimitRemaining: number
│   ├── withdrawLimitRemaining: number
│   ├── lastTransaction: {
│   │   ├── type: TransactionType
│   │   ├── amount: number
│   │   └── createdAt: DateTime
│   │ } | NULL
│   └── recentTransactionCount: number
├── totals: BalanceVM
│   ├── available: number
│   ├── pending: number
│   └── total: number
└── accountCount: number
```

---

## Example

```
Input: userId = 'user-001'

Accounts:
  1. PRIMARY (VietinBank)
     - available: 43.000.000
     - pending: 7.000.000
     - total: 50.000.000
     - depositLimitRemaining: 300.000.000
     - withdrawLimitRemaining: 150.000.000
     - lastTx: WITHDRAW 5.000.000 (2026-09-29)
     - recentCount: 12

  2. MARGIN (Securities)
     - available: -5.000.000  (vay margin)
     - pending: 0
     - total: -5.000.000
     - depositLimitRemaining: 0
     - withdrawLimitRemaining: 45.000.000
     - lastTx: DEPOSIT 10.000.000 (2026-09-28)
     - recentCount: 5

  3. RETIREMENT (Insurance)
     - available: 20.000.000
     - pending: 0
     - total: 20.000.000
     - depositLimitRemaining: 500.000.000
     - withdrawLimitRemaining: 0  (chưa đến hạn)
     - lastTx: DEPOSIT 5.000.000 (2026-09-25)
     - recentCount: 3

Output:
  {
    accounts: [...],
    totals: {
      available: 58.000.000,
      pending: 7.000.000,
      total: 65.000.000
    },
    accountCount: 3
  }
```

---

## Data Lineage

```
User
    └── accounts: Account[]

Account (per item)
    ├── id → getAccount(id)
    ├── dailyDepositLimit, todayDepositAmount → remaining
    ├── dailyWithdrawLimit, todayWithdrawAmount → remaining
    └── type, status → vm fields

Transaction (per item)
    ├── count (7 days) → recentTransactionCount
    └── top 1 (newest) → lastTransaction

ALGO-002 (per item)
    └── available, total, pending → balance fields

PortfolioSummaryVM
    ├── accounts[] → per-account summary
    ├── totals → SUM of all accounts
    └── accountCount → LEN(accounts)
```

---

## Invariants

1. **SUM consistency**: totals.available = SUM(accounts.availableBalance)
2. **MARGIN can be negative**: available có thể âm
3. **RETIREMENT limit**: withdrawLimitRemaining = 0 nếu chưa đến hạn
4. **lastTransaction có thể NULL**: Tài khoản mới chưa có giao dịch
