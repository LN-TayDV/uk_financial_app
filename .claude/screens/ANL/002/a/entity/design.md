# ANL-002 — Entity Design

## Tables

### target_allocation

| Column         | Type         | Constraints    | Description                   |
|----------------|--------------|----------------|-------------------------------|
| id             | UUID         | PK             | Primary key                   |
| portfolio_id   | UUID         | FK → portfolio | Portfolio                     |
| type           | ENUM         | NOT NULL       | SECTOR, ASSET_CLASS, SECURITY |
| target_id      | UUID         |                | Sector/AssetClass/Security ID |
| target_name    | VARCHAR(255) | NOT NULL       | Name                          |
| target_percent | DECIMAL(5,2) | NOT NULL       | Target %                      |
| threshold      | DECIMAL(5,2) | DEFAULT 5      | Drift threshold %             |
| created_at     | TIMESTAMP    | NOT NULL       | Creation time                 |
| updated_at     | TIMESTAMP    | NOT NULL       | Last update                   |

### rebalance_analysis

| Column        | Type          | Constraints    | Description                   |
|---------------|---------------|----------------|-------------------------------|
| id            | UUID          | PK             | Primary key                   |
| portfolio_id  | UUID          | FK → portfolio | Portfolio                     |
| analysis_date | DATE          | NOT NULL       | Analysis date                 |
| max_drift     | DECIMAL(5,2)  |                | Max drift found               |
| trades_needed | INT           |                | Number of trades              |
| estimated_fee | DECIMAL(18,2) |                | Estimated fee                 |
| status        | ENUM          | NOT NULL       | PENDING, COMPLETED, CANCELLED |
| created_at    | TIMESTAMP     | NOT NULL       | Creation time                 |

### rebalance_trade

| Column          | Type          | Constraints             | Description      |
|-----------------|---------------|-------------------------|------------------|
| id              | UUID          | PK                      | Primary key      |
| analysis_id     | UUID          | FK → rebalance_analysis | Parent analysis  |
| security_id     | UUID          | FK → security           | Security         |
| action          | ENUM          | NOT NULL                | BUY, SELL        |
| quantity        | DECIMAL(18,4) | NOT NULL                | Trade quantity   |
| estimated_price | DECIMAL(18,2) | NOT NULL                | Estimated price  |
| estimated_value | DECIMAL(18,2) | NOT NULL                | quantity * price |
| estimated_fee   | DECIMAL(18,2) |                         | Estimated fee    |
| executed        | BOOLEAN       | DEFAULT FALSE           | Executed flag    |
| order_id        | UUID          | FK → order              | Related order    |
| created_at      | TIMESTAMP     | NOT NULL                | Creation time    |

## Indexes

```sql
-- target_allocation indexes
CREATE INDEX idx_target_allocation_portfolio ON target_allocation(portfolio_id);
CREATE INDEX idx_target_allocation_type ON target_allocation(portfolio_id, type);

-- rebalance_analysis indexes
CREATE INDEX idx_rebalance_analysis_portfolio ON rebalance_analysis(portfolio_id);
CREATE INDEX idx_rebalance_analysis_date ON rebalance_analysis(analysis_date);

-- rebalance_trade indexes
CREATE INDEX idx_rebalance_trade_analysis ON rebalance_trade(analysis_id);
CREATE INDEX idx_rebalance_trade_security ON rebalance_trade(security_id);
```

## Relationships

```
┌─────────────┐     ┌──────────────────────┐
│  portfolio  │────<│  target_allocation     │
│             │ 1:n │                       │
└─────────────┘     ├──────────────────────┤
                    │                       │
                    └──────────┬───────────┘
                               │ 1:n
                               ▼
                    ┌──────────────────────┐
                    │  rebalance_analysis   │
                    │                      │
                    ├──────────┬───────────┤
                    │          │ 1:n
                    │          ▼
                    │ ┌──────────────────┐│
                    │ │ rebalance_trade   ││
                    │ │                  ││
                    │ └──────────────────┘│
                    └──────────────────────┘
```

## Constraints

1. **Target Allocation Constraints**
    - Sum of target_percent per portfolio = 100%
    - Each target_percent >= 0
    - threshold between 1 and 20

2. **Rebalance Trade Constraints**
    - quantity > 0
    - estimated_price > 0

## Rebalancing Logic

1. **Calculate Actual Allocation**
   ```
   For each sector/asset_class:
     actual_percent = (sector_value / total_portfolio_value) × 100
   ```

2. **Calculate Drift**
   ```
   drift = actual_percent - target_percent
   ```

3. **Generate Trades**
   ```
   If |drift| > threshold:
     If drift > 0: SELL (drift_value)
     If drift < 0: BUY (abs(drift_value))
   ```

4. **Min Trade Value**
    - Ignore trades with value < 100.000 VND
