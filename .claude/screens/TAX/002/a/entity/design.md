# TAX-002 — Entity Design

## Tables

### tax_lot

| Column               | Type          | Constraints   | Description                   |
|----------------------|---------------|---------------|-------------------------------|
| id                   | UUID          | PK            | Primary key                   |
| user_id              | UUID          | FK → user     | Owner                         |
| security_id          | UUID          | FK → security | Security                      |
| purchase_date        | DATE          | NOT NULL      | Purchase date                 |
| purchase_price       | DECIMAL(18,4) | NOT NULL      | Price per share               |
| quantity             | DECIMAL(18,4) | NOT NULL      | Shares purchased              |
| cost_basis           | DECIMAL(18,2) | NOT NULL      | quantity * price              |
| sale_date            | DATE          |               | Sale date                     |
| sale_price           | DECIMAL(18,4) |               | Sale price per share          |
| proceeds             | DECIMAL(18,2) |               | quantity * sale_price         |
| capital_gain         | DECIMAL(18,2) |               | proceeds - cost_basis         |
| holding_period_days  | INT           |               | Days held                     |
| is_long_term         | BOOLEAN       | DEFAULT FALSE | ≥ 365 days                    |
| tax_status           | ENUM          | NOT NULL      | OPEN, SOLD, WASH_SALE, EXEMPT |
| wash_sale_adjustment | DECIMAL(18,2) | DEFAULT 0     | Adjustment for wash sale      |
| tax_year             | INT           |               | Year for tax reporting        |
| created_at           | TIMESTAMP     | NOT NULL      | Creation time                 |
| updated_at           | TIMESTAMP     | NOT NULL      | Last update                   |

### tax_report

| Column   | Type | Constraints | Description                            |
|----------|------|-------------|----------------------------------------|
| id       | UUID | PK          | Primary key                            |
| user_id  | UUID | FK → user   | Owner                                  |
| tax_year | INT  | NOT NULL    | Tax year                               |
| status   | ENUM | NOT NULL    | DRAFT, CALCULATED, SUBMITTED, APPROVED |

### dividend

| Column           | Type          | Constraints   | Description           |
|------------------|---------------|---------------|-----------------------|
| id               | UUID          | PK            | Primary key           |
| user_id          | UUID          | FK → user     | Owner                 |
| security_id      | UUID          | FK → security | Security              |
| ex_date          | DATE          | NOT NULL      | Ex-dividend date      |
| record_date      | DATE          |               | Record date           |
| payment_date     | DATE          | NOT NULL      | Payment date          |
| amount_per_share | DECIMAL(18,4) | NOT NULL      | Dividend per share    |
| total_shares     | DECIMAL(18,4) | NOT NULL      | Total shares owned    |
| gross_amount     | DECIMAL(18,2) | NOT NULL      | total_shares * amount |
| tax_withheld     | DECIMAL(18,2) | NOT NULL      | 5% withholding        |
| net_amount       | DECIMAL(18,2) | NOT NULL      | gross - tax           |
| qualified        | BOOLEAN       | DEFAULT FALSE | Qualified dividend    |
| tax_year         | INT           | NOT NULL      | Tax year              |
| created_at       | TIMESTAMP     | NOT NULL      | Creation time         |

### wash_sale_record

| Column             | Type          | Constraints  | Description              |
|--------------------|---------------|--------------|--------------------------|
| id                 | UUID          | PK           | Primary key              |
| user_id            | UUID          | FK → user    | Owner                    |
| original_lot_id    | UUID          | FK → tax_lot | Original losing lot      |
| replacement_lot_id | UUID          | FK → tax_lot | Replacement lot          |
| original_loss      | DECIMAL(18,2) | NOT NULL     | Original disallowed loss |
| disallowed_amount  | DECIMAL(18,2) | NOT NULL     | Amount disallowed        |
| deferred_gain      | DECIMAL(18,2) |              | Deferred gain            |
| wash_sale_date     | DATE          | NOT NULL     | Date of wash sale        |
| tax_year           | INT           | NOT NULL     | Tax year                 |
| created_at         | TIMESTAMP     | NOT NULL     | Creation time            |

## Indexes

```sql
-- tax_lot indexes
CREATE INDEX idx_tax_lot_user_id ON tax_lot(user_id);
CREATE INDEX idx_tax_lot_security ON tax_lot(security_id);
CREATE INDEX idx_tax_lot_tax_year ON tax_lot(tax_year);
CREATE INDEX idx_tax_lot_purchase_date ON tax_lot(purchase_date);
CREATE INDEX idx_tax_lot_sale_date ON tax_lot(sale_date);
CREATE INDEX idx_tax_lot_status ON tax_lot(tax_status);

-- dividend indexes
CREATE INDEX idx_dividend_user_id ON dividend(user_id);
CREATE INDEX idx_dividend_security ON dividend(security_id);
CREATE INDEX idx_dividend_tax_year ON dividend(tax_year);
CREATE INDEX idx_dividend_payment_date ON dividend(payment_date);

-- wash_sale_record indexes
CREATE INDEX idx_wash_sale_user_id ON wash_sale_record(user_id);
CREATE INDEX idx_wash_sale_original_lot ON wash_sale_record(original_lot_id);
CREATE INDEX idx_wash_sale_replacement_lot ON wash_sale_record(replacement_lot_id);
```

## Relationships

```
┌─────────────┐     ┌─────────────┐
│    user     │────<│   tax_lot    │
│             │ 1:n │             │
└─────────────┘     ├─────────────┤
                    │             │
┌─────────────┐     │ 1:n        │ 1:n
│  security   │────<│             │────>│  wash_sale_record  │
│             │     └─────────────┘     │                   │
└─────────────┘                        └───────────────────┘
       │
       │ 1:n
       ▼
┌─────────────┐
│  dividend   │
│             │
└─────────────┘
```

## Constraints

1. **Tax Lot Constraints**
    - `cost_basis = quantity * purchase_price`
    - `proceeds = quantity * sale_price` (when sold)
    - `capital_gain = proceeds - cost_basis` (when sold)
    - `is_long_term = holding_period_days >= 365`

2. **Dividend Constraints**
    - `gross_amount = total_shares * amount_per_share`
    - `net_amount = gross_amount - tax_withheld`
    - `tax_withheld = gross_amount * 0.05`

3. **Wash Sale Constraints**
    - Disallowed loss ≤ original_loss
    - Adjustment added to replacement lot's cost_basis

## Tax Calculation Rules

1. **Short-term Capital Gains**
    - Holding period < 365 days
    - Tax rate: 20%

2. **Long-term Capital Gains**
    - Holding period ≥ 365 days
    - Tax rate: 10%

3. **Dividends**
    - Withholding tax: 5%
    - Automatic deduction at source

4. **Loss Offsetting**
    - Short-term losses offset short-term gains first
    - Long-term losses offset long-term gains first
    - Cross-type offsetting allowed
    - Excess losses carried forward 3 years
