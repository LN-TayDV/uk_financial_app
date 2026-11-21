# ORD-001 — Entity Design

## Entities

### order

| Column          | Type          | Constraints                                   |
|-----------------|---------------|-----------------------------------------------|
| id              | UUID          | PK                                            |
| user_id         | UUID          | FK → user                                     |
| portfolio_id    | UUID          | FK → portfolio                                |
| security_id     | UUID          | FK → security                                 |
| type            | ENUM          | BUY, SELL                                     |
| order_type      | ENUM          | MARKET, LIMIT, STOP                           |
| quantity        | DECIMAL(18,4) | NOT NULL                                      |
| price           | DECIMAL(18,2) |                                               |
| filled_quantity | DECIMAL(18,4) | DEFAULT 0                                     |
| filled_price    | DECIMAL(18,2) |                                               |
| status          | ENUM          | PENDING, PARTIAL, FILLED, CANCELLED, REJECTED |
| created_at      | TIMESTAMP     |                                               |
| updated_at      | TIMESTAMP     |                                               |

### transaction

| Column      | Type          | Constraints   |
|-------------|---------------|---------------|
| id          | UUID          | PK            |
| order_id    | UUID          | FK → order    |
| security_id | UUID          | FK → security |
| type        | ENUM          | BUY, SELL     |
| quantity    | DECIMAL(18,4) | NOT NULL      |
| price       | DECIMAL(18,2) | NOT NULL      |
| amount      | DECIMAL(18,2) | NOT NULL      |
| fee         | DECIMAL(18,2) |               |
| executed_at | TIMESTAMP     |               |

## Relationships

```
order (1) ─── (n) transaction
order (n) ─── (1) portfolio
order (n) ─── (1) security
```
