# PFL-002d — Entity Design (Inherits from PFL-002/a)

> **Bounded Context:** Portfolio Management (Supporting — Domain Service)
> **Parent:** PFL-002/a
> **Note:** This is a tab of PFL-002/a. Reads from `transaction` table (defined in PFL-002/a/entity/design.md).

---

## Persistence

PFL-002/d reads from entities defined in PFL-002/a:

- **`transaction`** table — primary read source
- FK references to `security` (SEC-002/a) for symbol lookup
- FK reference to `portfolio` (PFL-002/a) for parent portfolio

---

## Screen-Specific Query

```typescript
interface TransactionListQuery {
    portfolioId: UUID;         // from PFL-002a route param
    type?: TransactionType;   // BUY, SELL, DIVIDEND, FEE, DEPOSIT, WITHDRAW
    dateFrom?: string;        // ISO date
    dateTo?: string;          // ISO date
    search?: string;          // symbol keyword
}
```

---

## Transaction Amount (BC-14 Component)

| Field    | Formula                  | Damodaran Ref |
|----------|--------------------------|--------------|
| amount   | `quantity × price`        | BC-14        |
| fee      | from transaction record   | —            |
