# ACC-002 — Domain Design

## Bounded Context: Account Management

## Ubiquitous Language

| Term        | Definition                   |
|-------------|------------------------------|
| Account     | Tài khoản người dùng         |
| Balance     | Số dư tài khoản              |
| Transaction | Giao dịch (nạp, rút, chuyển) |
| Deposit     | Nạp tiền                     |
| Withdrawal  | Rút tiền                     |

---

## Aggregates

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
  
  // Methods
  deposit(amount: number): Transaction;
  withdraw(amount: number): Transaction;
  calculateTotalBalance(): number;
  canDeposit(amount: number): boolean;
  canWithdraw(amount: number): boolean;
}

type AccountType = 'PRIMARY' | 'MARGIN' | 'RETIREMENT' | 'CASH';
type AccountStatus = 'ACTIVE' | 'FROZEN' | 'CLOSED';
```

### Transaction Entity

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
  
  // Reference
  reference: string; // NAP_xxx, WIT_xxx
  bankTransactionId: string;
  
  // Bank info (for withdrawals)
  bankCode: string;
  bankAccountNumber: string;
  bankAccountName: string;
  
  // Timestamps
  createdAt: Date;
  processedAt: Date;
  completedAt: Date;
}

type TransactionType = 'DEPOSIT' | 'WITHDRAW' | 'TRADE' | 'DIVIDEND' | 'FEE' | 'INTEREST';
type TransactionStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
```

---

## Value Objects

```typescript
interface DepositRequest {
  accountId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  reference: string;
}

interface WithdrawRequest {
  accountId: string;
  amount: number;
  bankCode: string;
  bankAccountNumber: string;
  bankAccountName: string;
}

interface AccountSummary {
  accountId: string;
  accountNumber: string;
  bankName: string;
  availableBalance: number;
  pendingBalance: number;
  totalBalance: number;
  status: AccountStatus;
}

type PaymentMethod = 'BANK_TRANSFER' | 'CARD';
```

---

## Domain Services

```typescript
class AccountService {
  // Account CRUD
  getAccount(accountId: string): Account;
  getAccounts(userId: string): Account[];

  // Deposits
  deposit(request: DepositRequest): Transaction;
  validateDeposit(request: DepositRequest): ValidationResult;

  // Withdrawals
  withdraw(request: WithdrawRequest): Transaction;
  validateWithdrawal(request: WithdrawRequest): ValidationResult;

  // Transactions
  getTransactions(accountId: string, filters?: TransactionFilters): Transaction[];
  getTransaction(transactionId: string): Transaction;

  // Calculations
  calculateFee(type: TransactionType, amount: number): number;
  calculateDailyLimit(accountId: string, type: 'DEPOSIT' | 'WITHDRAW'): number;
}

class CashReconciliationService {
  reconcileCashPosition(): ReconciliationResultVM;
}

interface TransactionFilters {
  type?: TransactionType;
  status?: TransactionStatus;
  fromDate?: Date;
  toDate?: Date;
}
```

### Service Algorithm Index

Mỗi domain service method được implement theo algorithm document trong `domain/service/`:

| ALGO | Method | File |
|---|---|---|
| ALGO-001 | `calculateTotalBalance` | `service/ALGO-001_calculate-total-balance.md` |
| ALGO-002 | `calculateAvailableBalance` | `service/ALGO-002_calculate-available-balance.md` |
| ALGO-003 | `calculateWithdrawalFee` | `service/ALGO-003_calculate-withdrawal-fee.md` |
| ALGO-004 | `canDeposit` / `validateDeposit` | `service/ALGO-004_validate-deposit.md` |
| ALGO-005 | `executeDeposit` | `service/ALGO-005_execute-deposit.md` |
| ALGO-006 | `canWithdraw` / `validateWithdrawal` | `service/ALGO-006_validate-withdrawal.md` |
| ALGO-007 | `executeWithdrawal` | `service/ALGO-007_execute-withdrawal.md` |
| ALGO-008 | `completeWithdrawal` | `service/ALGO-008_complete-withdrawal.md` |
| ALGO-009 | `failWithdrawal` | `service/ALGO-009_fail-withdrawal.md` |
| ALGO-010 | `dailyLimitReset` | `service/ALGO-010_daily-limit-reset.md` |
| ALGO-011 | `getAccountSummary` / `getPortfolioSummary` | `service/ALGO-011_get-account-summary.md` |
| ALGO-012 | `getTransactions` | `service/ALGO-012_get-transactions.md` |
| ALGO-013 | `reconcileCashPosition` | `service/ALGO-013_reconcile-cash-position.md` |

---

## Domain Events

```typescript
interface DepositRequested {
  eventType: 'DepositRequested';
  accountId: string;
  transactionId: string;
  amount: number;
  reference: string;
  timestamp: Date;
}

interface DepositCompleted {
  eventType: 'DepositCompleted';
  accountId: string;
  transactionId: string;
  amount: number;
  newBalance: number;
  timestamp: Date;
}

interface WithdrawalRequested {
  eventType: 'WithdrawalRequested';
  accountId: string;
  transactionId: string;
  amount: number;
  bankAccountNumber: string;
  timestamp: Date;
}

interface WithdrawalCompleted {
  eventType: 'WithdrawalCompleted';
  accountId: string;
  transactionId: string;
  amount: number;
  fee: number;
  netAmount: number;
  timestamp: Date;
}
```

---

## Business Rules

1. **Balance Management**
    - `availableBalance` = totalBalance - pendingBalance
    - `totalBalance` = Σ all COMPLETED transactions

2. **Deposit Rules**
    - `amount > 0`
    - `amount <= dailyDepositLimit`
    - Reference must be unique (NAP_xxx)
    - Payment method required

3. **Withdrawal Rules**
    - `amount > 0`
    - `amount <= availableBalance`
    - `amount <= dailyWithdrawLimit`
    - Bank account info required
    - Fee = amount × 0.001 (0.1%, min 10.000, max 50.000)

4. **Fee Calculation**
   ```typescript
   function calculateWithdrawalFee(amount: number): number {
     const fee = amount * 0.001;
     return Math.max(10000, Math.min(50000, fee));
   }
   ```

5. **Processing Time**
    - Deposit: Instant (bank transfer confirmed)
    - Withdrawal: 1-3 business days

---

## API Contract

### Account Endpoints

```typescript
// GET /api/accounts
// Response: Account[]

// GET /api/accounts/:id
// Response: Account

// GET /api/accounts/:id/balance
// Response: { available, pending, total }

// GET /api/accounts/:id/transactions
// Query: TransactionFilters
// Response: Transaction[]
```

### Deposit Endpoints

```typescript
// POST /api/accounts/:id/deposit
// Request: DepositRequest
// Response: Transaction

// GET /api/accounts/:id/deposits
// Response: Transaction[]
```

### Withdrawal Endpoints

```typescript
// POST /api/accounts/:id/withdraw
// Request: WithdrawRequest
// Response: Transaction

// GET /api/accounts/:id/withdrawals
// Response: Transaction[]
```
