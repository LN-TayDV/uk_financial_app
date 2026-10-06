# ACC-002 — Domain Design

> **Bounded Context**: Account Management (Financial Operations)
> **Screen mapping**: HOM-001 (hub) → ACC-002a (Account Detail) → ACC-002b (Deposit) / ACC-002c (Withdraw)
> **Aggregate Root**: `Account` · **Entity**: `Transaction` · **Entity file**: `../entity/design.md`

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | Account Management (Financial Operations) |
| Sub-domain | Account Operations |
| Sub-domain Type | Supporting |
| Business Logic Pattern | Domain Model (Aggregate Root + Entities) |
| Architecture | Layered |
| Screen mapping | HOM-001 (hub) → ACC-002a (Account Detail) → ACC-002b (Deposit) · ACC-002c (Withdraw) |
| Child screens | ACC-002b (Deposit modal) · ACC-002c (Withdraw modal) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `DepositRequested` | Deposit initiated, transaction created (PENDING) |
| `DepositCompleted` | Bank confirms transfer, balance updated |
| `DepositFailed` | Deposit rejected (validation / limit breach) |
| `WithdrawalRequested` | Withdrawal initiated, transaction created (PENDING) |
| `WithdrawalCompleted` | Bank confirms, funds transferred out |
| `WithdrawalFailed` | Withdrawal rejected (balance / limit breach) |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with |
|---|---|---|
| **Account** | Aggregate Root — owner balance + limits + status | `account` table |
| **Transaction** | Entity — individual deposit/withdrawal/trade event | `account_transaction` table |
| **Balance** | `availableBalance` / `pendingBalance` / `totalBalance` | INV-BAL-001..003 |
| **DailyLimit** | Per-day deposit/withdrawal cap reset at 00:00 | ALGO-010 |
| **PaymentMethod** | BANK_TRANSFER \| CARD for deposits | ACC-002b |
| **BankAccount** | Destination info for withdrawals | ACC-002c |

---

## 4. Value Objects

```typescript
interface AccountSummary {
    accountId: string;
    accountNumber: string;
    bankName: string;
    availableBalance: number;
    pendingBalance: number;
    totalBalance: number;
    status: AccountStatus;
}

interface DepositRequest {
    accountId: string;
    amount: number;
    paymentMethod: PaymentMethod;
    reference: string;        // Auto: NAP_{YYYYMMDD}_{random4}
}

interface WithdrawRequest {
    accountId: string;
    amount: number;
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
}

type AccountType = 'PRIMARY' | 'MARGIN' | 'RETIREMENT' | 'CASH';
type AccountStatus = 'ACTIVE' | 'FROZEN' | 'CLOSED';
type PaymentMethod = 'BANK_TRANSFER' | 'CARD';
type TransactionType = 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';
type TransactionStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';

interface TransactionFilters {
    type?: TransactionType;
    status?: TransactionStatus;
    fromDate?: Date;
    toDate?: Date;
}
```

---

## 5. Entity & Aggregate Root

### Account (Aggregate Root)

```typescript
interface Account {
    id: string;
    userId: string;
    accountNumber: string;
    bankName: string;
    bankBranch: string;
    type: AccountType;

    // Balance
    availableBalance: number;
    pendingBalance: number;
    totalBalance: number;

    // Limits
    dailyDepositLimit: number;
    dailyWithdrawLimit: number;
    todayDepositAmount: number;
    todayWithdrawAmount: number;

    // Status
    status: AccountStatus;

    // Timestamps
    createdAt: Date;
    updatedAt: Date;
}
```

**Constraints**: `availableBalance >= 0` · `pendingBalance >= 0` · `totalBalance >= 0` · `accountNumber` UNIQUE

### Transaction (Entity)

```typescript
interface Transaction {
    id: string;
    accountId: string;
    type: TransactionType;
    amount: number;
    fee: number;
    netAmount: number;
    balanceBefore: number;
    balanceAfter: number;
    status: TransactionStatus;
    reference: string;           // NAP_xxx, WIT_xxx
    bankTransactionId: string;
    bankCode: string;
    bankAccountNumber: string;
    bankAccountName: string;
    paymentMethod: PaymentMethod;
    createdAt: Date;
    processedAt: Date;
    completedAt: Date;
}
```

---

## 6. Business Rules & Invariants

| ID | Rule | Constraint |
|---|---|---|
| INV-BAL-001 | `availableBalance = totalBalance - pendingBalance` | — |
| INV-BAL-002 | `totalBalance = Σ COMPLETED transactions` | — |
| INV-BAL-003 | `availableBalance >= 0` | Withdrawal blocked if violated |
| INV-DEP-001 | `amount > 0` | Deposit rejected |
| INV-DEP-002 | `amount <= dailyDepositLimit - todayDepositAmount` | Deposit rejected |
| INV-DEP-003 | `reference` unique (NAP_xxx format) | Deposit rejected |
| INV-WIT-001 | `amount > 0` | Withdrawal rejected |
| INV-WIT-002 | `amount <= availableBalance` | Withdrawal rejected |
| INV-WIT-003 | `amount <= dailyWithdrawLimit - todayWithdrawAmount` | Withdrawal rejected |
| INV-WIT-004 | Bank account fields required | Withdrawal rejected |
| INV-FEE-001 | `fee = amount × 0.001`, min 10,000, max 50,000 VND | Applied to withdrawals only |
| INV-TXN-001 | `reference` UNIQUE per type | Rejected if duplicate |

---

## 7. Domain State (LOCKED scenario)

> Not applicable — ACC-002a is an operational screen, not a locked analytical scenario.
> Domain state is derived from real-time account data (see `account` + `account_transaction` tables).

---

## 8. Domain Service

```typescript
class AccountService {
    // Account CRUD
    getAccount(accountId: string): Account;
    getAccounts(userId: string): Account[];
    getAccountSummary(accountId: string): AccountSummary;

    // Deposits (delegates to ACC-002b domain)
    deposit(request: DepositRequest): Transaction;
    validateDeposit(request: DepositRequest): ValidationResult;

    // Withdrawals (delegates to ACC-002c domain)
    withdraw(request: WithdrawRequest): Transaction;
    validateWithdrawal(request: WithdrawRequest): ValidationResult;

    // Transactions
    getTransactions(accountId: string, filters?: TransactionFilters): Transaction[];
    getTransaction(transactionId: string): Transaction;

    // Calculations
    calculateFee(type: TransactionType, amount: number): number;  // INV-FEE-001
    calculateDailyLimit(accountId: string, type: 'DEPOSIT' | 'WITHDRAW'): number;
}

class CashReconciliationService {
    reconcileCashPosition(): ReconciliationResultVM;
}
```

---

## 9. Data Lineage

```
HOM-001: account list → ACC-002a: Account.id (route param)
                                         ↓
ACC-002a: Account → balance + limits → displayed on page
                                         ↓
ACC-002b: DepositRequest (accountId pre-filled) → Transaction (PENDING) → balance refresh
ACC-002c: WithdrawRequest (accountId pre-filled) → Transaction (PENDING) → balance refresh
```

### §6.1 Screen Item Traceability

> **Screen**: ACC-002a — Account Detail
> **Screen Type**: S3 Detail | **Density**: D2 | **Anchor**: accountCard
> **Screen Role**: main | **Pattern**: R-fin-R-01

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | accountCard | DISPLAY | Thông tin tài khoản chính | AccountSummary | — | Loaded | — |
| 2 | accountNumber | DISPLAY | Số tài khoản | AccountSummary.accountNumber | — | Loaded | Copyable |
| 3 | bankName | DISPLAY | Tên ngân hàng | AccountSummary.bankName | — | Loaded | — |
| 4 | totalBalance | KPI | Tổng số dư = Σ COMPLETED txns | AccountSummary.totalBalance | — | Loaded | Formatted |
| 5 | availableBalance | KPI | Số dư khả dụng = total - pending | AccountSummary.availableBalance | — | Loaded | Formatted |
| 6 | pendingBalance | KPI | Số dư chờ xử lý | AccountSummary.pendingBalance | — | Loaded | Formatted |
| 7 | accountStatus | STATUS | ACTIVE / FROZEN / CLOSED badge | AccountSummary.status | — | Loaded | Color-coded |
| 8 | depositBtn | COMMAND | Mở modal nạp tiền | — | UC-ACC-002b | Idle | Click → ACC-002b |
| 9 | withdrawBtn | COMMAND | Mở modal rút tiền | — | UC-ACC-002c | Idle | Click → ACC-002c |
| 10 | depositLimitBar | ANALYSIS | Hạn mức nạp hôm nay | todayDepositAmount / dailyDepositLimit | — | Loaded | Progress bar |
| 11 | withdrawLimitBar | ANALYSIS | Hạn mức rút hôm nay | todayWithdrawAmount / dailyWithdrawLimit | — | Loaded | Progress bar |
| 12 | transactionTable | DISPLAY | Lịch sử giao dịch | Transaction[] | ALGO-012 | Loaded | — |
| 13 | txnColDate | DISPLAY | Ngày giao dịch | Transaction.createdAt | ALGO-012 | Loaded | Sortable |
| 14 | txnColType | DISPLAY | Loại giao dịch | Transaction.type | ALGO-012 | Loaded | Badge |
| 15 | txnColAmount | DISPLAY | Số tiền gốc | Transaction.amount | ALGO-012 | Loaded | Signed |
| 16 | txnColFee | DISPLAY | Phí | Transaction.fee | ALGO-012 | Loaded | — |
| 17 | txnColNet | DISPLAY | Số tiền ròng | Transaction.netAmount | ALGO-012 | Loaded | Signed |
| 18 | txnColStatus | STATUS | Trạng thái | Transaction.status | ALGO-012 | Loaded | Badge |
| 19 | txnPagination | NAVIGATION | Phân trang lịch sử | page / totalPages | ALGO-012 | Loaded | Click |

**Total: 19 items. Target: >= 15. Status: PASS.**

### §6.2 Domain Traceability Summary

| Domain Layer | ACC-002a Mapping |
|---|---|
| **Bounded Context** | Account Management |
| **Entity** | Account (Aggregate Root), Transaction (Entity) |
| **Value Object** | AccountSummary, DepositRequest, WithdrawRequest, TransactionFilters |
| **Aggregate Root** | Account — balance invariant, daily limit |
| **Service** | AccountService.getAccountSummary() · getTransactions() |
| **Domain Event** | DepositRequested/Completed/Failed, WithdrawalRequested/Completed/Failed |
| **Invariant** | INV-BAL-001..003 · INV-WIT-001..004 · INV-DEP-001..003 |
| **External Dependency** | HOM-001 (drill-down source), ACC-002b/ACC-002c (modal children) |

### §6.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| ACC002_1..30 | Header, account info, balance | 30 keys |
| ACC002_ENUM | Enum labels (status, type, paymentMethod) | 12 keys |
| **Total** | | **42+ keys** |

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-001 | calculateTotalBalance | accountId | totalBalance | [`service/ALGO-001_calculate-total-balance.md`](service/ALGO-001_calculate-total-balance.md) |
| ALGO-002 | calculateAvailableBalance | accountId | availableBalance | [`service/ALGO-002_calculate-available-balance.md`](service/ALGO-002_calculate-available-balance.md) |
| ALGO-003 | calculateWithdrawalFee | amount | fee | [`service/ALGO-003_calculate-withdrawal-fee.md`](service/ALGO-003_calculate-withdrawal-fee.md) |
| ALGO-004 | validateDeposit | DepositRequest | ValidationResult | [`service/ALGO-004_validate-deposit.md`](service/ALGO-004_validate-deposit.md) |
| ALGO-005 | executeDeposit | DepositRequest | Transaction | [`service/ALGO-005_execute-deposit.md`](service/ALGO-005_execute-deposit.md) |
| ALGO-006 | validateWithdrawal | WithdrawRequest | ValidationResult | [`service/ALGO-006_validate-withdrawal.md`](service/ALGO-006_validate-withdrawal.md) |
| ALGO-007 | executeWithdrawal | WithdrawRequest | Transaction | [`service/ALGO-007_execute-withdrawal.md`](service/ALGO-007_execute-withdrawal.md) |
| ALGO-008 | completeWithdrawal | transactionId | Transaction | [`service/ALGO-008_complete-withdrawal.md`](service/ALGO-008_complete-withdrawal.md) |
| ALGO-009 | failWithdrawal | transactionId | Transaction | [`service/ALGO-009_fail-withdrawal.md`](service/ALGO-009_fail-withdrawal.md) |
| ALGO-010 | dailyLimitReset | accountId | void | [`service/ALGO-010_daily-limit-reset.md`](service/ALGO-010_daily-limit-reset.md) |
| ALGO-011 | getAccountSummary | accountId | AccountSummary | [`service/ALGO-011_get-account-summary.md`](service/ALGO-011_get-account-summary.md) |
| ALGO-012 | getTransactions | accountId, TransactionFilters | Transaction[] | [`service/ALGO-012_get-transactions.md`](service/ALGO-012_get-transactions.md) |
| ALGO-013 | reconcileCashPosition | — | ReconciliationResultVM | [`service/ALGO-013_reconcile-cash-position.md`](service/ALGO-013_reconcile-cash-position.md) |
