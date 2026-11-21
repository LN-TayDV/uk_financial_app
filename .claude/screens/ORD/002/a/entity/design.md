# ORD-002 — Entity Design

## Tables

### order

| Column              | Type          | Constraints      | Description                                            |
|---------------------|---------------|------------------|--------------------------------------------------------|
| id                  | UUID          | PK               | Primary key                                            |
| order_number        | VARCHAR(20)   | NOT NULL, UNIQUE | Display order number                                   |
| user_id             | UUID          | FK → user        | Owner                                                  |
| portfolio_id        | UUID          | FK → portfolio   | Portfolio                                              |
| security_id         | UUID          | FK → security    | Security                                               |
| side                | ENUM          | NOT NULL         | BUY, SELL                                              |
| order_type          | ENUM          | NOT NULL         | MARKET, LIMIT                                          |
| quantity            | DECIMAL(18,4) | NOT NULL         | Ordered quantity                                       |
| price               | DECIMAL(18,2) |                  | Limit price                                            |
| current_price       | DECIMAL(18,2) |                  | Market price at order time                             |
| filled_quantity     | DECIMAL(18,4) | DEFAULT 0        | Filled quantity                                        |
| remaining_quantity  | DECIMAL(18,4) |                  | remaining = quantity - filled                          |
| total_amount        | DECIMAL(18,2) | NOT NULL         | quantity * price                                       |
| filled_amount       | DECIMAL(18,2) | DEFAULT 0        | Filled amount                                          |
| fee                 | DECIMAL(18,2) | DEFAULT 0        | Commission fee                                         |
| status              | ENUM          | NOT NULL         | PENDING, PARTIAL, FILLED, CANCELLED, REJECTED, EXPIRED |
| cancellation_reason | TEXT          |                  | Reason for cancellation                                |
| created_at          | TIMESTAMP     | NOT NULL         | Order creation time                                    |
| updated_at          | TIMESTAMP     | NOT NULL         | Last update                                            |
| executed_at         | TIMESTAMP     |                  | Completion time                                        |

### fill

| Column      | Type          | Constraints | Description      |
|-------------|---------------|-------------|------------------|
| id          | UUID          | PK          | Primary key      |
| order_id    | UUID          | FK → order  | Parent order     |
| quantity    | DECIMAL(18,4) | NOT NULL    | Fill quantity    |
| price       | DECIMAL(18,2) | NOT NULL    | Fill price       |
| amount      | DECIMAL(18,2) | NOT NULL    | quantity * price |
| fee         | DECIMAL(18,2) | NOT NULL    | Commission       |
| executed_at | TIMESTAMP     | NOT NULL    | Fill time        |

## Indexes

```sql
-- order indexes
CREATE INDEX idx_order_user_id ON order(user_id);
CREATE INDEX idx_order_portfolio_id ON order(portfolio_id);
CREATE INDEX idx_order_security_id ON order(security_id);
CREATE INDEX idx_order_status ON order(status);
CREATE INDEX idx_order_side ON order(side);
CREATE INDEX idx_order_created_at ON order(created_at);
CREATE INDEX idx_order_portfolio_status ON order(portfolio_id, status);

-- fill indexes
CREATE INDEX idx_fill_order_id ON fill(order_id);
CREATE INDEX idx_fill_executed_at ON fill(executed_at);
```

## Relationships

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  portfolio  │────<│    order    │────>│   security  │
│             │ 1:n │             │  n:1│             │
└─────────────┘     └──────┬──────┘     └─────────────┘
                            │ 1:n
                            ▼
                      ┌─────────────┐
                      │    fill     │
                      │             │
                      └─────────────┘
```

## Constraints

1. **Order Constraints**
    - `quantity > 0`
    - `price > 0` when order_type = 'LIMIT'
    - `filled_quantity <= quantity`
    - `remaining_quantity >= 0`
    - `total_amount = quantity * price`

2. **Fill Constraints**
    - `quantity > 0`
    - `price > 0`
    - `amount = quantity * price`
    - Sum of fills must equal order filled_quantity

3. **Status Transitions**
   ```
   PENDING → PARTIAL → FILLED
   PENDING → CANCELLED
   PARTIAL → FILLED
   PARTIAL → CANCELLED
   PENDING → REJECTED
   ```

## Triggers / Auto-updates

1. **Fill insert** → update order.filled_quantity, order.remaining_quantity
2. **Order status change to FILLED** → update order.executed_at
3. **Order cancel** → update order.cancellation_reason, order.updated_at

## Business Logic

1. **Create Order**
    - Generate order_number (format: ORD-YYYYMMDD-NNNN)
    - Set status = PENDING
    - Calculate total_amount = quantity * price

2. **Process Fill**
    - Create fill record
    - Update order.filled_quantity
    - Update order.remaining_quantity
    - Calculate order.filled_amount
    - If remaining = 0, set status = FILLED

3. **Cancel Order**
    - Set status = CANCELLED
    - Record cancellation_reason
    - Set executed_at = now()
