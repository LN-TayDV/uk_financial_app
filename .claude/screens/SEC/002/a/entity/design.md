# SEC-002 — Entity Design

## Tables

### security

| Column             | Type          | Constraints             | Description       |
|--------------------|---------------|-------------------------|-------------------|
| id                 | UUID          | PK                      | Primary key       |
| symbol             | VARCHAR(20)   | NOT NULL, UNIQUE        | Stock symbol      |
| name               | VARCHAR(255)  | NOT NULL                | Company name      |
| exchange_id        | UUID          | FK → exchange           | Exchange          |
| sector_id          | UUID          | FK → sector             | Sector            |
| asset_class_id     | UUID          | FK → asset_class        | Asset class       |
| currency           | VARCHAR(3)    | NOT NULL, DEFAULT 'VND' | Currency          |
| current_price      | DECIMAL(18,2) |                         | Current price     |
| previous_close     | DECIMAL(18,2) |                         | Previous close    |
| open               | DECIMAL(18,2) |                         | Open price        |
| high               | DECIMAL(18,2) |                         | Day high          |
| low                | DECIMAL(18,2) |                         | Day low           |
| day_change         | DECIMAL(18,2) |                         | Price change      |
| day_change_percent | DECIMAL(8,4)  |                         | % change          |
| volume             | BIGINT        |                         | Volume            |
| avg_volume         | BIGINT        |                         | 30-day avg volume |
| market_cap         | DECIMAL(18,2) |                         | Market cap        |
| enterprise_value   | DECIMAL(18,2) |                         | Enterprise value  |
| pe                 | DECIMAL(10,2) |                         | P/E ratio         |
| pb                 | DECIMAL(10,2) |                         | P/B ratio         |
| ps                 | DECIMAL(10,2) |                         | P/S ratio         |
| eps                | DECIMAL(10,2) |                         | EPS               |
| ev_ebitda          | DECIMAL(10,2) |                         | EV/EBITDA         |
| beta               | DECIMAL(6,4)  |                         | Beta              |
| week_52_high       | DECIMAL(18,2) |                         | 52W high          |
| week_52_low        | DECIMAL(18,2) |                         | 52W low           |
| dividend_yield     | DECIMAL(6,4)  |                         | Dividend yield    |
| annual_dividend    | DECIMAL(10,2) |                         | Annual dividend   |
| payout_ratio       | DECIMAL(5,2)  |                         | Payout ratio      |
| ex_dividend_date   | DATE          |                         | Ex-div date       |
| profit_margin      | DECIMAL(8,4)  |                         | Profit margin     |
| operating_margin   | DECIMAL(8,4)  |                         | Operating margin  |
| roe                | DECIMAL(8,4)  |                         | ROE               |
| roa                | DECIMAL(8,4)  |                         | ROA               |
| roic               | DECIMAL(8,4)  |                         | ROIC              |
| debt_equity        | DECIMAL(10,4) |                         | Debt/Equity       |
| current_ratio      | DECIMAL(8,4)  |                         | Current ratio     |
| quick_ratio        | DECIMAL(8,4)  |                         | Quick ratio       |
| total_debt         | DECIMAL(18,2) |                         | Total debt        |
| total_cash         | DECIMAL(18,2) |                         | Total cash        |
| total_assets       | DECIMAL(18,2) |                         | Total assets      |
| bid                | DECIMAL(18,2) |                         | Bid price         |
| ask                | DECIMAL(18,2) |                         | Ask price         |
| bid_size           | INT           |                         | Bid size          |
| ask_size           | INT           |                         | Ask size          |
| created_at         | TIMESTAMP     | NOT NULL                | Creation time     |
| updated_at         | TIMESTAMP     | NOT NULL                | Last update       |

### price_history

| Column         | Type          | Constraints   | Description    |
|----------------|---------------|---------------|----------------|
| id             | UUID          | PK            | Primary key    |
| security_id    | UUID          | FK → security | Security       |
| date           | DATE          | NOT NULL      | Trading date   |
| open           | DECIMAL(18,2) |               | Open price     |
| high           | DECIMAL(18,2) |               | High price     |
| low            | DECIMAL(18,2) |               | Low price      |
| close          | DECIMAL(18,2) | NOT NULL      | Close price    |
| volume         | BIGINT        |               | Volume         |
| adjusted_close | DECIMAL(18,2) |               | Adjusted close |

### corporate_action

| Column         | Type          | Constraints   | Description                |
|----------------|---------------|---------------|----------------------------|
| id             | UUID          | PK            | Primary key                |
| security_id    | UUID          | FK → security | Security                   |
| type           | ENUM          | NOT NULL      | DIVIDEND, STOCK_SPLIT, etc |
| effective_date | DATE          | NOT NULL      | Effective date             |
| record_date    | DATE          |               | Record date                |
| payment_date   | DATE          |               | Payment date               |
| amount         | DECIMAL(18,2) |               | Amount                     |
| description    | TEXT          |               | Description                |
| created_at     | TIMESTAMP     | NOT NULL      | Creation time              |

### watchlist

| Column     | Type         | Constraints | Description    |
|------------|--------------|-------------|----------------|
| id         | UUID         | PK          | Primary key    |
| user_id    | UUID         | FK → user   | Owner          |
| name       | VARCHAR(255) | NOT NULL    | Watchlist name |
| created_at | TIMESTAMP    | NOT NULL    | Creation time  |
| updated_at | TIMESTAMP    | NOT NULL    | Last update    |

### watchlist_security

| Column       | Type      | Constraints    | Description |
|--------------|-----------|----------------|-------------|
| id           | UUID      | PK             | Primary key |
| watchlist_id | UUID      | FK → watchlist | Watchlist   |
| security_id  | UUID      | FK → security  | Security    |
| added_at     | TIMESTAMP | NOT NULL       | Added time  |

### exchange

| Column | Type         | Constraints      | Description   |
|--------|--------------|------------------|---------------|
| id     | UUID         | PK               | Primary key   |
| code   | VARCHAR(10)  | NOT NULL, UNIQUE | Exchange code |
| name   | VARCHAR(255) | NOT NULL         | Exchange name |

### sector

| Column | Type         | Constraints | Description |
|--------|--------------|-------------|-------------|
| id     | UUID         | PK          | Primary key |
| name   | VARCHAR(255) | NOT NULL    | Sector name |

### asset_class

| Column | Type         | Constraints | Description |
|--------|--------------|-------------|-------------|
| id     | UUID         | PK          | Primary key |
| code   | VARCHAR(20)  | NOT NULL    | Class code  |
| name   | VARCHAR(255) | NOT NULL    | Class name  |

## Indexes

```sql
-- security indexes
CREATE INDEX idx_security_symbol ON security(symbol);
CREATE INDEX idx_security_exchange ON security(exchange_id);
CREATE INDEX idx_security_sector ON security(sector_id);
CREATE INDEX idx_security_asset_class ON security(asset_class_id);

-- price_history indexes
CREATE INDEX idx_price_history_security_date ON price_history(security_id, date);
CREATE INDEX idx_price_history_date ON price_history(date);

-- corporate_action indexes
CREATE INDEX idx_corporate_action_security ON corporate_action(security_id);
CREATE INDEX idx_corporate_action_date ON corporate_action(effective_date);

-- watchlist indexes
CREATE INDEX idx_watchlist_user ON watchlist(user_id);

-- watchlist_security indexes
CREATE INDEX idx_watchlist_security_watchlist ON watchlist_security(watchlist_id);
CREATE UNIQUE INDEX idx_watchlist_security_unique ON watchlist_security(watchlist_id, security_id);
```

## Relationships

```
┌─────────────┐     ┌─────────────────────┐
│  exchange   │────<│      security       │
│             │ 1:n │                     │
└─────────────┘     ├─────────────────────┤
                    │                     │
┌─────────────┐     │ 1:n                │ 1:n
│   sector   │────<│                     │────>│   price_history  │
│             │     │                     │     │                 │
└─────────────┘     │                     │     └─────────────────┘
                    │                     │
┌─────────────┐     │                     │     ┌─────────────────────┐
│ asset_class │────<│                     │────<│  corporate_action   │
│             │     └─────────────────────┘     │                     │
└─────────────┘                                 └─────────────────────┘
       │
       │ n:n
       ▼
┌─────────────┐     ┌─────────────────────┐
│  watchlist  │────<│  watchlist_security │
│             │ 1:n │                     │
└─────────────┘     └─────────────────────┘
```

## Constraints

1. **Security Constraints**
    - `symbol` UNIQUE
    - `current_price > 0`
    - `bid < ask`
    - `high >= low`

2. **Price History Constraints**
    - `security_id, date` UNIQUE
    - `high >= low`
    - `high >= open`
    - `high >= close`
    - `low <= open`
    - `low <= close`

3. **Watchlist Constraints**
    - Max 50 securities per watchlist
    - No duplicate securities per watchlist
