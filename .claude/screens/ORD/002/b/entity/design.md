# ORD-002b — Entity / Value Object / Enum Design

> **Bounded Context:** Order Management (Core — Transaction)
> **Inherits from:** ORD-002/a (same DB schema)
> **Note:** This is a modal; writes to `order` table (defined in ORD-002/a/entity/design.md).

---

## Persistence

ORD-002/b does NOT introduce new tables. All entities are defined in ORD-002/a:

- **`order`** table — ORD-002/a entity
- **`fill`** table — ORD-002/a entity
- FK references to `portfolio` (PFL-002/a) and `security` (SEC-002/a)

---

## Command DTO (not persisted)

### CreateOrderCommand

| Field          | Type              | Constraints      | Source           |
|----------------|-------------------|------------------|------------------|
| portfolioId    | UUID              | FK → portfolio   | User selection   |
| securityId     | UUID              | FK → security    | Symbol lookup    |
| side           | OrderSide         | BUY \| SELL      | User selection   |
| orderType      | OrderType         | MARKET \| LIMIT  | User selection   |
| quantity       | Decimal(18,4)     | > 0              | User input       |
| price          | Decimal(18,2)     | > 0 if LIMIT     | User input       |

---

## Enums (reused from ORD-002/a)

| Enum          | Values                                                 |
|---------------|--------------------------------------------------------|
| OrderSide     | BUY, SELL                                             |
| OrderType     | MARKET, LIMIT                                         |
| OrderStatus   | PENDING, PARTIAL, FILLED, CANCELLED, REJECTED, EXPIRED |
