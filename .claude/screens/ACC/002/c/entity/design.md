# ACC-002c — Entity / Value Object / Enum Design

> **Domain consistency**: Entity and VO design follows same bounded context as ACC-002/a (Account Management).
> Pre-filled Account entity comes from ACC-002a route param.

---

## Entities

### WithdrawRequest (Command / VO — not persisted)

| Field             | Type            | Constraints       | Source                      |
|-------------------|-----------------|-------------------|-----------------------------|
| accountId         | UUID            | NOT NULL, FK     | ACC-002a route param        |
| amount            | MonetaryAmount   | NOT NULL, > 0     | User input                  |
| bankCode          | String          | NOT NULL          | User input                  |
| bankAccountNumber  | String          | NOT NULL          | User input                  |
| bankAccountName   | String          | NOT NULL          | User input                  |

### Transaction (Result Entity — reuses ACC-002/a Transaction)

| Field             | Type              | Constraints    | Source            |
|-------------------|-------------------|----------------|-------------------|
| id                | UUID              | PK             | System            |
| accountId         | UUID              | FK → Account   | WithdrawRequest   |
| type              | TransactionType   | WITHDRAW       | Fixed             |
| amount            | MonetaryAmount    | NOT NULL       | WithdrawRequest   |
| fee               | MonetaryAmount     | computed       | 0.1% of amount    |
| netAmount         | MonetaryAmount    | = amount - fee | Computed          |
| reference         | String            | unique         | WIT_{timestamp}   |
| status            | TransactionStatus | PENDING        | System            |

### BankAccount (Value Object)

| Field             | Type    | Constraints |
|-------------------|---------|-------------|
| bankCode          | String  | NOT NULL   |
| bankAccountNumber | String  | NOT NULL   |
| bankAccountName   | String  | NOT NULL   |

---

## Value Objects

### MonetaryAmount

```typescript
class MonetaryAmount {
  amount: Decimal(18,2);  // in VND
  currency: Currency;      // VND
}
```

### FeeBreakdown

```typescript
interface FeeBreakdown {
    amount: number;    // user-entered amount
    fee: number;       // 0.1%, min 10.000, max 50.000
    netAmount: number; // amount - fee
}
```

### WithdrawResponse

```typescript
interface WithdrawResponse {
    transactionId: string;
    accountId: string;
    amount: number;
    fee: number;
    netAmount: number;
    reference: string;
    status: TransactionStatus;
    availableBalance: number;
    processingTime: string;  // "1-3 ngày làm việc"
    transactionDate: string;
}
```

---

## Enums (reused from ACC-002/a)

### TransactionType

| Value     | Vietnamese label |
|-----------|------------------|
| WITHDRAW  | Rút tiền        |

### TransactionStatus

| Value       | Vietnamese label |
|-------------|------------------|
| PENDING     | Đang xử lý       |
| COMPLETED   | Hoàn thành       |
| FAILED      | Thất bại         |
| CANCELLED   | Đã hủy          |

---

## Relationships

```
Account (1) ─── (n) ──> Transaction
Transaction (n) ─── (1) ──> Account
WithdrawRequest ──→ Account (reference only, FK)
BankAccount (embed) ──> Transaction (destination info)
```
