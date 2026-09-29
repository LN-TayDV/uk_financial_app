# ACC-002b — Domain Design

> **Bounded Context**: Account Management (within Financial Operations)
> **Screen mapping**: ACC-002a (Account Detail) → ACC-002b (Deposit Modal)
> **Parent domain**: ACC-002/a/domain/design.md

---

## 1. Bounded Context

| Field             | Value                                      |
|-------------------|--------------------------------------------|
| **Bounded Context** | Account Management                          |
| **Sub-domain**    | Account Operations (Deposit Sub-flow)        |
| **Parent screen** | ACC-002a (Account Detail)                   |
| **Child modal**   | ACC-002b (Deposit — set-modal)              |

---

## 2. Domain Events

| Event               | Description                                   |
|---------------------|-----------------------------------------------|
| `DepositRequested`  | Deposit initiated, transaction created        |
| `DepositCompleted`  | Bank confirms transfer, balance updated       |
| `DepositFailed`     | Deposit rejected (validation / limit breach) |

**Event consumers**: ACC-001 (cash inflow), ACC-002a (balance refresh).

---

## 3. Core Domain Concepts

| Concept              | Description                              | Consistent with ACC-002/a |
|----------------------|------------------------------------------|--------------------------|
| **DepositRequest**   | Command to add funds to account          | `DepositRequest` VO      |
| **Transaction**      | Result entity after deposit              | `Transaction` entity     |
| **Account**          | Target account (pre-filled from parent)  | `Account` aggregate      |
| **PaymentMethod**    | BANK_TRANSFER \| CARD                     | `PaymentMethod` enum     |
| **TransactionStatus**| PENDING \| PROCESSING \| COMPLETED \| FAILED | `TransactionStatus` enum |

---

## 4. Use Case

```
UC-ACC-002b: Deposit Funds
  Actor: Investor
  Trigger: Click "Nạp tiền" on ACC-001 or ACC-002a
  Precondition: Account in ACTIVE status

  Flow:
    1. System displays deposit form (account pre-filled)
    2. User enters amount
    3. User selects payment method
    4. System auto-generates reference (NAP_{timestamp})
    5. System displays bank transfer instructions
    6. User confirms
    7. System validates (amount > 0, amount ≤ dailyLimit)
    8. System creates transaction (PENDING)
    9. System fires DepositRequested event
    10. ACC-001 receives CashPositionUpdated
```

---

## 5. Request / Result DTO

### DepositRequest

```typescript
interface DepositRequest {
    accountId: string;         // from parent (ACC-002a)
    amount: number;            // > 0, ≤ dailyDepositLimit
    paymentMethod: PaymentMethod; // BANK_TRANSFER | CARD
    reference: string;         // auto-generated NAP_{timestamp}
}
```

### DepositResponse

```typescript
interface DepositResponse {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;
    netAmount: number;
    reference: string;
    status: TransactionStatus; // PENDING
    availableBalance: number;   // after deposit
    transactionDate: string;   // ISO date
}
```

---

## 6. Business Rules

| Rule                        | Validation                  |
|-----------------------------|----------------------------|
| amount > 0                  | Error: "Số tiền phải lớn hơn 0" |
| amount ≤ dailyDepositLimit  | Error: "Số tiền vượt quá hạn mức" |
| paymentMethod required      | Error: "Vui lòng chọn phương thức" |
| reference auto-generated    | Format: NAP_{YYYYMMDD}_{random4} |
| Fee = 0 for deposit         | No fee on incoming transfer |

---

## 7. Domain Service

```typescript
interface DepositService {
    /**
     * ACC-002b: Create deposit request
     * UC-ACC-002b
     * Validates amount, generates reference, creates Transaction entity
     */
    deposit(request: DepositRequest): DepositResponse;

    /**
     * Validate deposit without creating transaction
     */
    validateDeposit(request: DepositRequest): ValidationResult;
}
```

---

## 8. Data lineage

```
ACC-002a: Account.id (pre-filled) → ACC-002b: DepositRequest.accountId
                                                        ↓
                                              Transaction (PENDING)
                                                        ↓
                              ACC-002a balance refresh (via DepositCompleted event)
```

---

## 9. UI State

| State          | Trigger                        |
|----------------|--------------------------------|
| INITIAL        | Modal opened                   |
| VALIDATING     | User changed amount/method    |
| SUBMITTING     | Click "Xác nhận nạp"          |
| SUCCESS        | API returns 200               |
| ERROR          | API returns 4xx/5xx           |
