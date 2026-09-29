# ACC-002c — Domain Design

> **Bounded Context**: Account Management (within Financial Operations)
> **Screen mapping**: ACC-002a (Account Detail) → ACC-002c (Withdraw Modal)
> **Parent domain**: ACC-002/a/domain/design.md

---

## 1. Bounded Context

| Field             | Value                                      |
|-------------------|--------------------------------------------|
| **Bounded Context** | Account Management                          |
| **Sub-domain**    | Account Operations (Withdraw Sub-flow)         |
| **Parent screen** | ACC-002a (Account Detail)                   |
| **Child modal**   | ACC-002c (Withdraw — set-modal)             |

---

## 2. Domain Events

| Event                   | Description                                   |
|-------------------------|-----------------------------------------------|
| `WithdrawalRequested`    | Withdrawal initiated, transaction created      |
| `WithdrawalCompleted`    | Bank confirms, funds transferred out            |
| `WithdrawalFailed`       | Withdrawal rejected (balance / limit breach)   |

**Event consumers**: ACC-001 (cash outflow), ACC-002a (balance refresh).

---

## 3. Core Domain Concepts

| Concept              | Description                              | Consistent with ACC-002/a |
|----------------------|------------------------------------------|--------------------------|
| **WithdrawRequest**   | Command to remove funds from account     | `WithdrawRequest` VO     |
| **Transaction**       | Result entity after withdrawal           | `Transaction` entity     |
| **Account**           | Source account (pre-filled from parent)   | `Account` aggregate      |
| **BankAccount**       | Destination bank account info            | `BankAccount` VO         |

---

## 4. Use Case

```
UC-ACC-002c: Withdraw Funds
  Actor: Investor
  Trigger: Click "Rút tiền" on ACC-001 or ACC-002a
  Precondition: Account in ACTIVE status, availableBalance > 0

  Flow:
    1. System displays withdrawal form (account pre-filled)
    2. User enters amount
    3. User selects destination bank and enters account number + name
    4. System computes fee (0.1%, min 10.000, max 50.000 VND)
    5. System computes net amount
    6. System displays fee breakdown and processing time (1-3 days)
    7. User confirms
    8. System validates (amount > 0, amount ≤ availableBalance, amount ≤ dailyLimit)
    9. System creates transaction (PENDING)
    10. System fires WithdrawalRequested event
    11. ACC-001 receives CashPositionUpdated (outflow)
```

---

## 5. Request / Result DTO

### WithdrawRequest

```typescript
interface WithdrawRequest {
    accountId: string;         // from parent (ACC-002a)
    amount: number;          // > 0, ≤ availableBalance, ≤ dailyWithdrawLimit
    bankCode: string;        // WIT_{timestamp}_{random4}
    bankAccountNumber: string; // valid bank account
    bankAccountName: string; // beneficiary name
}
```

### WithdrawResponse

```typescript
interface WithdrawResponse {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;           // 0.1%, min 10.000, max 50.000
    netAmount: number;    // amount - fee
    reference: string;
    status: TransactionStatus; // PENDING
    availableBalance: number;  // after withdrawal
    processingTime: string;    // "1-3 ngày làm việc"
    transactionDate: string;   // ISO date
}
```

---

## 6. Business Rules

| Rule                           | Validation                              |
|--------------------------------|----------------------------------------|
| amount > 0                     | Error: "Số tiền phải lớn hơn 0"       |
| amount ≤ availableBalance      | Error: "Số tiền vượt quá số dư khả dụng" |
| amount ≤ dailyWithdrawLimit    | Error: "Số tiền vượt quá hạn mức rút"  |
| bankAccountNumber required     | Error: "Vui lòng nhập số tài khoản"   |
| bankAccountName required       | Error: "Vui lòng nhập tên chủ tài khoản" |
| reference auto-generated       | Format: WIT_{YYYYMMDD}_{random4}       |
| fee = amount × 0.001           | min 10.000, max 50.000 VND             |
| processingTime = "1-3 ngày"   | Info displayed to user                 |

---

## 7. Fee Calculation (Domain Formula)

```typescript
function calculateWithdrawalFee(amount: number): number {
  const rate = 0.001; // 0.1%
  const fee = amount * rate;
  return Math.max(10000, Math.min(50000, fee));
}
```

---

## 8. Domain Service

```typescript
interface WithdrawService {
    /**
     * ACC-002c: Create withdrawal request
     * UC-ACC-002c
     * Validates amount against balance + limit, computes fee, creates Transaction entity
     */
    withdraw(request: WithdrawRequest): WithdrawResponse;

    /**
     * Validate withdrawal without creating transaction
     */
    validateWithdrawal(request: WithdrawRequest): ValidationResult;

    /**
     * Compute fee breakdown
     */
    computeFee(amount: number): FeeBreakdown;
}
```

---

## 9. Data lineage

```
ACC-002a: Account.id (pre-filled) → ACC-002c: WithdrawRequest.accountId
                                                           ↓
                                                 Transaction (PENDING)
                                                           ↓
                               ACC-002a balance refresh (via WithdrawalRequested event)
```
