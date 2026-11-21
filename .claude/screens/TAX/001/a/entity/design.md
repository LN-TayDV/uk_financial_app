# TAX-001 — Entity Design

## Entities

### tax_lot

| Column              | Type          | Constraints           |
|---------------------|---------------|-----------------------|
| id                  | UUID          | PK                    |
| portfolio_id        | UUID          | FK → portfolio        |
| security_id         | UUID          | FK → security         |
| purchase_date       | DATE          | NOT NULL              |
| quantity            | DECIMAL(18,4) | NOT NULL              |
| cost_basis          | DECIMAL(18,2) | NOT NULL              |
| adjusted_cost_basis | DECIMAL(18,2) |                       |
| term                | ENUM          | SHORT_TERM, LONG_TERM |
| wash_status         | ENUM          | WASHED, NOT_WASHED    |
| created_at          | TIMESTAMP     |                       |

### wash_sale

| Column                  | Type          | Constraints   |
|-------------------------|---------------|---------------|
| id                      | UUID          | PK            |
| original_lot_id         | UUID          | FK → tax_lot  |
| replacement_security_id | UUID          | FK → security |
| replacement_lot_id      | UUID          | FK → tax_lot  |
| disallowed_amount       | DECIMAL(18,2) |               |
| disallowed_period_start | DATE          |               |
| disallowed_period_end   | DATE          |               |

## Relationships

```
tax_lot (1) ─── (n) wash_sale
portfolio (1) ─── (n) tax_lot
```
