# ACC-002 — Entity Design

## Tables

### account

| Column                | Type          | Constraints                | Description                       |
|-----------------------|---------------|----------------------------|-----------------------------------|
| id                    | UUID          | PK                         | Primary key                       |
| user_id               | UUID          | FK → user                  | Owner                             |
| account_number        | VARCHAR(20)   | NOT NULL, UNIQUE           | Account number                    |
| bank_name             | VARCHAR(100)  |                            | Bank name                         |
| bank_branch           | VARCHAR(100)  |                            | Bank branch                       |
| bank_code             | VARCHAR(10)   |                            | Bank code                         |
| type                  | ENUM          | NOT NULL                   | PRIMARY, MARGIN, RETIREMENT, CASH |
| available_balance     | DECIMAL(18,2) | NOT NULL, DEFAULT 0        | Available balance                 |
| pending_balance       | DECIMAL(18,2) | NOT NULL, DEFAULT 0        | Pending balance                   |
| total_balance         | DECIMAL(18,2) | NOT NULL, DEFAULT 0        | Total balance                     |
| daily_deposit_limit   | DECIMAL(18,2) | DEFAULT 500000000          | Daily deposit limit               |
| daily_withdraw_limit  | DECIMAL(18,2) | DEFAULT 200000000          | Daily withdraw limit              |
| today_deposit_amount  | DECIMAL(18,2) | DEFAULT 0                  | Today's deposit                   |
| today_withdraw_amount | DECIMAL(18,2) | DEFAULT 0                  | Today's withdrawal                |
| status                | ENUM          | NOT NULL, DEFAULT 'ACTIVE' | ACTIVE, FROZEN, CLOSED            |
| created_at            | TIMESTAMP     | NOT NULL                   | Creation time                     |
| updated_at            | TIMESTAMP     | NOT NULL                   | Last update                       |

### account_transaction

| Column              | Type          | Constraints  | Description                                       |
|---------------------|---------------|--------------|---------------------------------------------------|
| id                  | UUID          | PK           | Primary key                                       |
| account_id          | UUID          | FK → account | Account                                           |
| type                | ENUM          | NOT NULL     | DEPOSIT, WITHDRAW, TRADE, DIVIDEND, FEE, INTEREST |
| amount              | DECIMAL(18,2) | NOT NULL     | Transaction amount                                |
| fee                 | DECIMAL(18,2) | DEFAULT 0    | Transaction fee                                   |
| net_amount          | DECIMAL(18,2) | NOT NULL     | net = amount - fee                                |
| balance_before      | DECIMAL(18,2) | NOT NULL     | Balance before                                    |
| balance_after       | DECIMAL(18,2) | NOT NULL     | Balance after                                     |
| status              | ENUM          | NOT NULL     | PENDING, PROCESSING, COMPLETED, FAILED, CANCELLED |
| reference           | VARCHAR(50)   |              | NAP_xxx, WIT_xxx                                  |
| bank_transaction_id | VARCHAR(100)  |              | External transaction ID                           |
| bank_code           | VARCHAR(10)   |              | For withdrawals                                   |
| bank_account_number | VARCHAR(30)   |              | For withdrawals                                   |
| bank_account_name   | VARCHAR(100)  |              | For withdrawals                                   |
| payment_method      | ENUM          |              | BANK_TRANSFER, CARD                               |
| description         | TEXT          |              | Description                                       |
| created_at          | TIMESTAMP     | NOT NULL     | Creation time                                     |
| processed_at        | TIMESTAMP     |              | Processing time                                   |
| completed_at        | TIMESTAMP     |              | Completion time                                   |

## Indexes

```sql
-- account indexes
CREATE INDEX idx_account_user_id ON account(user_id);
CREATE INDEX idx_account_number ON account(account_number);
CREATE INDEX idx_account_status ON account(status);

-- account_transaction indexes
CREATE INDEX idx_transaction_account_id ON account_transaction(account_id);
CREATE INDEX idx_transaction_type ON account_transaction(type);
CREATE INDEX idx_transaction_status ON account_transaction(status);
CREATE INDEX idx_transaction_reference ON account_transaction(reference);
CREATE INDEX idx_transaction_created_at ON account_transaction(created_at);
CREATE INDEX idx_transaction_account_type ON account_transaction(account_id, type);
CREATE INDEX idx_transaction_account_created ON account_transaction(account_id, created_at DESC);
```

## Relationships

```
┌─────────────┐     ┌──────────────────────┐
│    user     │────<│       account          │
│             │ 1:n │                       │
└─────────────┘     ├──────────────────────┤
                    │                       │
                    └──────────┬───────────┘
                               │ 1:n
                               ▼
                    ┌──────────────────────┐
                    │  account_transaction  │
                    │                      │
                    └──────────────────────┘
```

## Constraints

1. **Account Constraints**
    - `account_number` UNIQUE
    - `available_balance >= 0`
    - `pending_balance >= 0`
    - `total_balance >= 0`

2. **Transaction Constraints**
    - `amount > 0`
    - `reference` UNIQUE per type (NAP_xxx, WIT_xxx)
    - `balance_after = balance_before + amount` (for deposits)
    - `balance_after = balance_before - amount` (for withdrawals)

3. **Balance Validation**
    - Withdrawal: `amount <= available_balance`
    - Daily limit check before processing

## Triggers / Auto-updates

1. **Transaction insert (COMPLETED)** → update account.total_balance
2. **Deposit completed** → update account.available_balance
3. **Withdrawal requested** → update account.pending_balance
4. **Withdrawal completed** → move from pending to available
5. **Daily reset** → reset today_deposit_amount, today_withdraw_amount

## Business Logic

1. **Create Account**
    - Generate account_number
    - Set status = ACTIVE
    - Set initial balance = 0

2. **Deposit Process**
    - Validate reference (NAP_xxx)
    - Create transaction (PENDING)
    - On bank confirmation → COMPLETED
    - Update account.available_balance

3. **Withdrawal Process**
    - Validate balance and limits
    - Create transaction (PENDING)
    - Calculate fee
    - Update account.pending_balance
    - On processing → PROCESSING
    - On completion → COMPLETED, move to available_balance

4. **Daily Reset (00:00)**
    - today_deposit_amount = 0
    - today_withdraw_amount = 0
