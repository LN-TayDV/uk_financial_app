# ACC-002b — Entity / Value Object / Enum Design

> **Domain consistency**: Entity and VO design follows same bounded context as ACC-002/a (Account Management).
> Pre-filled Account entity comes from ACC-002a route param.

---

## Entities

### DepositRequest (Command / VO — not persisted)

| Field           | Type            | Constraints        | Source                      |
|-----------------|-----------------|---------------------|-----------------------------|
| accountId       | UUID            | NOT NULL, FK       | ACC-002a route param        |
| amount          | MonetaryAmount  | NOT NULL, > 0      | User input                  |
| paymentMethod   | PaymentMethod   | NOT NULL           | User input                  |
| reference       | String          | NOT NULL, unique   | Auto: NAP_{timestamp}       |

### Transaction (Result Entity — reuses ACC-002/a Transaction)

| Field           | Type              | Constraints    | Source          |
|-----------------|-------------------|----------------|-----------------|
| id              | UUID              | PK             | System          |
| accountId       | UUID              | FK → Account   | DepositRequest  |
| type            | TransactionType   | DEPOSIT        | Fixed           |
| amount          | MonetaryAmount    | NOT NULL       | DepositRequest  |
| fee             | MonetaryAmount     | = 0            | No fee on deposit |
| netAmount       | MonetaryAmount    | = amount       | DepositRequest  |
| reference       | String            | unique         | NAP_{timestamp} |
| status          | TransactionStatus | default PENDING | System          |

---

## Value Objects

### MonetaryAmount

```typescript
class MonetaryAmount {
  amount: Decimal(18,2);  // in VND
  currency: Currency;     // VND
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
    status: TransactionStatus;
    availableBalance: number;
    transactionDate: string; // ISO date
}
```

---

## Enums (reused from ACC-002/a)

### PaymentMethod

| Value          | Vietnamese label     |
|----------------|----------------------|
| BANK_TRANSFER  | Chuyển khoản ngân hàng |
| CARD           | Thẻ                 |

### TransactionStatus

| Value       | Vietnamese label |
|-------------|------------------|
| PENDING     | Đang xử lý       |
| COMPLETED   | Hoàn thành       |
| FAILED      | Thất bại         |

### TransactionType

| Value    | Vietnamese label |
|----------|------------------|
| DEPOSIT  | Nạp tiền        |

---

## Relationships

```
Account (1) ─── (n) ──> Transaction
Transaction (n) ─── (1) ──> Account
DepositRequest ──→ Account (reference only, FK)
```
