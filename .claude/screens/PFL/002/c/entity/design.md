# PFL-002c — Entity Design (Inherits from PFL-002/a)

> **Bounded Context:** Portfolio Management (Supporting — Domain Service)
> **Parent:** PFL-002/a
> **Note:** This is a tab of PFL-002/a. Reads from `position` table (defined in PFL-002/a/entity/design.md).

---

## Persistence

PFL-002/c reads from entities defined in PFL-002/a:

- **`position`** table — primary read source
- FK references to `security` (SEC-002/a) for symbol lookup
- FK reference to `portfolio` (PFL-002/a) for parent portfolio

---

## Screen-Specific Query

```typescript
// PFL-002c: Get positions for a portfolio
interface PositionListQuery {
    portfolioId: UUID;       // from PFL-002a route param
    symbol?: string;        // optional filter
    sortBy?: 'symbol' | 'marketValue' | 'gainLoss';
    sortOrder?: 'asc' | 'desc';
}
```

---

## Damodaran BC-14 Position Calculations

| Field             | Formula                                  | Damodaran Ref |
|-------------------|------------------------------------------|--------------|
| market_value      | `position.quantity × current_price`       | BC-14        |
| cost_basis        | `position.quantity × average_cost`        | BC-14        |
| unrealized_gain_loss | `market_value − cost_basis`          | BC-14        |
| unrealized_gain_loss_percent | `(gain_loss / cost_basis) × 100` | BC-14 |
