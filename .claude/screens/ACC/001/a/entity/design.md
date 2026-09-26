# ACC-001 — Entity Design

## Entities

### account
| Column | Type | Constraints |
|--------|-------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → user |
| type | ENUM | CASH, MARGIN, RETIREMENT |
| currency | VARCHAR(3) | NOT NULL |
| available_balance | DECIMAL(18,2) | DEFAULT 0 |
| pending_balance | DECIMAL(18,2) | DEFAULT 0 |
| created_at | TIMESTAMP | |
| updated_at | TIMESTAMP | |

### transaction
| Column | Type | Constraints |
|--------|-------|-------------|
| id | UUID | PK |
| account_id | UUID | FK → account |
| type | ENUM | DEPOSIT, WITHDRAW, TRADE, DIVIDEND, FEE |
| amount | DECIMAL(18,2) | NOT NULL |
| status | ENUM | PENDING, COMPLETED, FAILED, CANCELLED |
| reference | VARCHAR(255) | |
| created_at | TIMESTAMP | |

## Relationships

```
account (1) ─── (n) transaction
```
