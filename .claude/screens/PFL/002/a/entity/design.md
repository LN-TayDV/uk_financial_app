# PFL-002 — Entity Design

## Tables

### portfolio

| Column      | Type         | Constraints                | Description                |
|-------------|--------------|----------------------------|----------------------------|
| id          | UUID         | PK                         | Primary key                |
| user_id     | UUID         | FK → user                  | Owner                      |
| name        | VARCHAR(255) | NOT NULL                   | Portfolio name             |
| description | TEXT         |                            | Description                |
| currency    | VARCHAR(3)   | NOT NULL, DEFAULT 'VND'    | VND or USD                 |
| status      | ENUM         | NOT NULL, DEFAULT 'ACTIVE' | ACTIVE, INACTIVE, ARCHIVED |
| created_at  | TIMESTAMP    | NOT NULL                   | Creation time              |
| updated_at  | TIMESTAMP    | NOT NULL                   | Last update                |
| deleted_at  | TIMESTAMP    |                            | Soft delete                |

### position

| Column                       | Type          | Constraints    | Description                               |
|------------------------------|---------------|----------------|-------------------------------------------|
| id                           | UUID          | PK             | Primary key                               |
| portfolio_id                 | UUID          | FK → portfolio | Parent portfolio                          |
| security_id                  | UUID          | FK → security  | Security                                  |
| quantity                     | DECIMAL(18,4) | NOT NULL       | Shares owned                              |
| average_cost                 | DECIMAL(18,2) | NOT NULL       | Average purchase price                    |
| current_price                | DECIMAL(18,2) |                | Current market price                      |
| market_value                 | DECIMAL(18,2) |                | quantity * current_price                  |
| cost_basis                   | DECIMAL(18,2) |                | quantity * average_cost                   |
| unrealized_gain_loss         | DECIMAL(18,2) |                | market_value - cost_basis                 |
| unrealized_gain_loss_percent | DECIMAL(8,4)  |                | (unrealized_gain_loss / cost_basis) * 100 |
| created_at                   | TIMESTAMP     | NOT NULL       | Creation time                             |
| updated_at                   | TIMESTAMP     | NOT NULL       | Last update                               |

### transaction

| Column       | Type          | Constraints    | Description                                 |
|--------------|---------------|----------------|---------------------------------------------|
| id           | UUID          | PK             | Primary key                                 |
| portfolio_id | UUID          | FK → portfolio | Parent portfolio                            |
| security_id  | UUID          | FK → security  | Security                                    |
| order_id     | UUID          | FK → order     | Related order                               |
| type         | ENUM          | NOT NULL       | BUY, SELL, DIVIDEND, FEE, DEPOSIT, WITHDRAW |
| quantity     | DECIMAL(18,4) |                | For BUY/SELL                                |
| price        | DECIMAL(18,2) |                | Execution price                             |
| amount       | DECIMAL(18,2) | NOT NULL       | quantity * price                            |
| fee          | DECIMAL(18,2) |                | Transaction fee                             |
| status       | ENUM          | NOT NULL       | PENDING, COMPLETED, FAILED, CANCELLED       |
| executed_at  | TIMESTAMP     |                | Execution time                              |
| created_at   | TIMESTAMP     | NOT NULL       | Creation time                               |
| updated_at   | TIMESTAMP     | NOT NULL       | Last update                                 |

## Indexes

```sql
-- portfolio indexes
CREATE INDEX idx_portfolio_user_id ON portfolio(user_id);
CREATE INDEX idx_portfolio_status ON portfolio(status);

-- position indexes
CREATE INDEX idx_position_portfolio_id ON position(portfolio_id);
CREATE INDEX idx_position_security_id ON position(security_id);
CREATE INDEX idx_position_portfolio_security ON position(portfolio_id, security_id);

-- transaction indexes
CREATE INDEX idx_transaction_portfolio_id ON transaction(portfolio_id);
CREATE INDEX idx_transaction_security_id ON transaction(security_id);
CREATE INDEX idx_transaction_type ON transaction(type);
CREATE INDEX idx_transaction_executed_at ON transaction(executed_at);
CREATE INDEX idx_transaction_portfolio_type ON transaction(portfolio_id, type);
```

## Relationships

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  portfolio  │────<│   position   │────>│  security   │
│             │  1:n│             │  n:1│             │
└─────────────┘     └─────────────┘     └─────────────┘
       │
       │ 1:n
       ▼
┌─────────────┐     ┌─────────────┐
│ transaction │────<│    order    │
│             │  n:1│             │
└─────────────┘     └─────────────┘
```

## Constraints

1. **Position Constraints**
    - `quantity > 0`
    - `average_cost > 0`
    - `portfolio_id` NOT NULL

2. **Transaction Constraints**
    - `amount > 0`
    - For BUY: `quantity > 0`
    - For SELL: `quantity > 0`
    - `executed_at` NOT NULL for COMPLETED status

## Triggers / Auto-updates

1. **position current_price update** → recalculate market_value, unrealized_gain_loss
2. **position quantity change** → recalculate cost_basis
3. **transaction insert** → update position quantity
