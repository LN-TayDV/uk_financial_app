# PFL-002 — Entity Design

**Screen:** PFL-002 — Chi tiết danh mục đầu tư
**Bounded Context:** Portfolio Management (Supporting — Domain Service)
**Source:** Damodaran BC-14 (Portfolio NAV) · BC-15 (Performance Analytics)
**§36A Status:** 23 screen items traceable → §36A §12 in SPEC.md

---

## Tables

### portfolio

| Column      | Type         | Constraints                | Description                | Calc Annotation          | Damodaran Ref |
|-------------|--------------|----------------------------|----------------------------|-------------------------|---------------|
| id          | UUID         | PK                         | Primary key                | Entity identity         | —             |
| user_id     | UUID         | FK → user                  | Owner                      | FK reference            | —             |
| name        | VARCHAR(255) | NOT NULL                   | Portfolio name              | Portfolio.name           | —             |
| description | TEXT         |                            | Description                | Portfolio.description    | —             |
| currency    | VARCHAR(3)   | NOT NULL, DEFAULT 'VND'    | VND or USD                 | Portfolio.currency       | —             |
| status      | ENUM         | NOT NULL, DEFAULT 'ACTIVE' | ACTIVE, INACTIVE, ARCHIVED | PortfolioStatus VO      | —             |
| created_at  | TIMESTAMP    | NOT NULL                   | Creation time               | Entity lifecycle        | —             |
| updated_at  | TIMESTAMP    | NOT NULL                   | Last update                | Entity lifecycle        | —             |
| deleted_at  | TIMESTAMP    |                            | Soft delete                | Entity lifecycle        | —             |

### position

| Column                       | Type          | Constraints    | Description                               | Calc Annotation          | Damodaran Ref |
|------------------------------|---------------|----------------|-------------------------------------------|-------------------------|---------------|
| id                           | UUID          | PK             | Primary key                               | Entity identity         | —             |
| portfolio_id                  | UUID          | FK → portfolio | Parent portfolio                          | FK → Portfolio AR       | —             |
| security_id                   | UUID          | FK → security  | Security                                  | FK → Security lookup    | SEC domain    |
| quantity                     | DECIMAL(18,4) | NOT NULL       | Shares owned                              | Position.quantity       | —             |
| average_cost                 | DECIMAL(18,2) | NOT NULL       | Average purchase price                   | AVG_COST formula        | BC-14         |
| current_price                | DECIMAL(18,2) |                | Current market price                      | From MarketData (R-109) | BC-14         |
| market_value                 | DECIMAL(18,2) |                | quantity × current_price                  | CALC: qty × price       | BC-14         |
| cost_basis                   | DECIMAL(18,2) |                | quantity × average_cost                   | CALC: qty × avgCost     | BC-14         |
| unrealized_gain_loss         | DECIMAL(18,2) |                | market_value − cost_basis                 | CALC: NAV − CostBasis   | BC-14         |
| unrealized_gain_loss_percent | DECIMAL(8,4)  |                | (gain_loss / cost_basis) × 100            | CALC: gain / cost × 100 | BC-14         |
| created_at                   | TIMESTAMP     | NOT NULL       | Creation time                             | Entity lifecycle        | —             |
| updated_at                   | TIMESTAMP     | NOT NULL       | Last update                               | Entity lifecycle        | —             |

**Calculation field annotations:**

| Field          | Formula                            | Damodaran | fn-formula #  |
|----------------|------------------------------------|-----------|---------------|
| `market_value` | `quantity × current_price`          | BC-14     | #PORTFOLIO_NAV component |
| `cost_basis`   | `quantity × average_cost`          | BC-14     | —             |
| `unrealized_gain_loss` | `market_value − cost_basis` | BC-14     | —             |
| `unrealized_gain_loss_percent` | `(gain_loss / cost_basis) × 100` | BC-14 | —      |

⚠️ **Calculation fields are NOT entities.** They are derived from `quantity × price`. Trigger auto-update per §Triggers.

### transaction

| Column       | Type          | Constraints    | Description                                 | Calc Annotation        | Damodaran Ref |
|--------------|---------------|----------------|---------------------------------------------|-----------------------|---------------|
| id           | UUID          | PK             | Primary key                                 | Entity identity       | —             |
| portfolio_id | UUID          | FK → portfolio | Parent portfolio                            | FK → Portfolio AR     | —             |
| security_id  | UUID          | FK → security  | Security                                    | FK → Security lookup  | SEC domain    |
| order_id     | UUID          | FK → order     | Related order                               | FK → Order (ORD)      | ORD domain    |
| type         | ENUM          | NOT NULL       | BUY, SELL, DIVIDEND, FEE, DEPOSIT, WITHDRAW | TransactionType VO    | —             |
| quantity     | DECIMAL(18,4) |                | For BUY/SELL                               | Transaction.quantity   | —             |
| price        | DECIMAL(18,2) |                | Execution price                            | Transaction.price      | —             |
| amount       | DECIMAL(18,2) | NOT NULL       | quantity × price                            | CALC: qty × price     | BC-14         |
| fee          | DECIMAL(18,2) |                | Transaction fee                             | Transaction.fee       | —             |
| status       | ENUM          | NOT NULL       | PENDING, COMPLETED, FAILED, CANCELLED       | TransactionStatus VO  | —             |
| executed_at  | TIMESTAMP     |                | Execution time                             | Transaction lifecycle  | —             |
| created_at   | TIMESTAMP     | NOT NULL       | Creation time                              | Entity lifecycle      | —             |
| updated_at   | TIMESTAMP     | NOT NULL       | Last update                                | Entity lifecycle      | —             |

---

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

---

## Relationships

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  portfolio  │────<│   position   │────>│  security   │
│   (AR)      │  1:n│             │  n:1│  (lookup)   │
└─────────────┘     └─────────────┘     └─────────────┘
       │
       │ 1:n
       ▼
┌─────────────┐     ┌─────────────┐
│ transaction │────<│    order    │
│             │  n:1│   (ORD)     │
└─────────────┘     └─────────────┘
```

**Relationship semantics (Damodaran):**
- `Portfolio → Position`: Aggregate owns positions; NAV = Σ(Position.market_value) — BC-14
- `Position → Security`: Lookup only, no lifecycle ownership
- `Transaction → Order`: BUY/SELL transactions originate from ORD orders

---

## Constraints

1. **Position Constraints**
    - `quantity > 0` → BR-PFL-01
    - `average_cost > 0` → BR-PFL-02
    - `portfolio_id` NOT NULL

2. **Transaction Constraints**
    - `amount > 0`
    - For BUY: `quantity > 0`
    - For SELL: `quantity > 0`
    - `executed_at` NOT NULL for COMPLETED status

---

## Triggers / Auto-updates

| Trigger                         | Action                                  | Damodaran Ref |
|---------------------------------|-----------------------------------------|---------------|
| `current_price` UPDATE          | Recalculate market_value, unrealized_gain_loss | BC-14    |
| `quantity` change               | Recalculate cost_basis, market_value     | BC-14         |
| `average_cost` change           | Recalculate cost_basis, unrealized_gain_loss | BC-14    |
| `transaction` INSERT (BUY/SELL) | Update position quantity (via service)   | —             |

---

## §36A Traceability — Entity to Screen Items

| Screen Item (PFL-002)           | Entity/Column     | DTO Field                              | Damodaran Ref |
|--------------------------------|-------------------|---------------------------------------|--------------|
| Tab: Positions                 | `position` table  | `PositionDTO[]`                       | —             |
| Table col: Mã                 | `position.security_id` | `PositionDTO.securityId`         | SEC domain    |
| Table col: SL                 | `position.quantity` | `PositionDTO.quantity`              | —             |
| Table col: Giá mua TB         | `position.average_cost` | `PositionDTO.averageCost`        | BC-14         |
| Table col: Giá hiện tại       | `position.current_price` | `PositionDTO.currentPrice`    | BC-14         |
| Table col: Lãi/Lỗ            | `position.unrealized_gain_loss` | `PositionDTO.unrealizedGainLoss` | BC-14 |
| Table col: %                  | `position.unrealized_gain_loss_percent` | `PositionDTO.gainLossPercent` | BC-14 |
| Tab: Transactions              | `transaction` table | `TransactionDTO[]`                  | —             |
| Table col: Ngày               | `transaction.executed_at` | `TransactionDTO.executedAt`     | —             |
| Table col: Loại               | `transaction.type`    | `TransactionDTO.type`             | —             |
| Table col: Mã                 | `transaction.security_id` | `TransactionDTO.securityId`     | SEC domain    |
| Table col: SL                 | `transaction.quantity` | `TransactionDTO.quantity`         | —             |
| Table col: Giá                | `transaction.price`   | `TransactionDTO.price`           | —             |
| Table col: Tổng              | `transaction.amount`  | `TransactionDTO.amount`          | BC-14         |
| Table col: Trạng thái         | `transaction.status`  | `TransactionDTO.status`          | —             |
| Action: Thêm Position         | FK cascade          | UC-PFL-006 AddPosition           | —             |
| Action: Sửa Position          | FK cascade          | UC-PFL-007 UpdatePosition        | —             |
| Action: Delete Position        | FK cascade          | UC-PFL-008 DeletePosition        | —             |
| KPI: Tổng NAV                 | `position.market_value` Σ + `portfolio.cash_balance` | `PortfolioDetailDTO.totalValue` | BC-14 |
| KPI: Lãi/Lỗ                  | `position.unrealized_gain_loss` Σ | `PortfolioDetailDTO.totalGainLoss` | BC-14 |
| Empty: Positions              | Position table empty | —                               | —             |
| Empty: Transactions           | Transaction table empty | —                            | —             |

**Total §36A traceable items: 23** ✅ (matching SPEC.md §11)
