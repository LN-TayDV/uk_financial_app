# SEC-001 — Entity Design

## Entities

### security

| Column             | Type          | Constraints      |
|--------------------|---------------|------------------|
| id                 | UUID          | PK               |
| symbol             | VARCHAR(20)   | NOT NULL, UNIQUE |
| name               | VARCHAR(255)  | NOT NULL         |
| exchange_id        | UUID          | FK → exchange    |
| sector_id          | UUID          | FK → sector      |
| asset_class_id     | UUID          | FK → asset_class |
| current_price      | DECIMAL(18,2) |                  |
| day_change         | DECIMAL(18,2) |                  |
| day_change_percent | DECIMAL(8,4)  |                  |
| volume             | BIGINT        |                  |
| market_cap         | DECIMAL(18,2) |                  |
| created_at         | TIMESTAMP     |                  |
| updated_at         | TIMESTAMP     |                  |

### price_history

| Column         | Type          | Constraints   |
|----------------|---------------|---------------|
| id             | UUID          | PK            |
| security_id    | UUID          | FK → security |
| date           | DATE          | NOT NULL      |
| open           | DECIMAL(18,2) |               |
| high           | DECIMAL(18,2) |               |
| low            | DECIMAL(18,2) |               |
| close          | DECIMAL(18,2) |               |
| volume         | BIGINT        |               |
| adjusted_close | DECIMAL(18,2) |               |

### exchange

| Column | Type         | Constraints |
|--------|--------------|-------------|
| id     | UUID         | PK          |
| code   | VARCHAR(10)  | NOT NULL    |
| name   | VARCHAR(255) | NOT NULL    |

### sector

| Column | Type         | Constraints |
|--------|--------------|-------------|
| id     | UUID         | PK          |
| name   | VARCHAR(255) | NOT NULL    |

### asset_class

| Column | Type         | Constraints |
|--------|--------------|-------------|
| id     | UUID         | PK          |
| code   | VARCHAR(20)  | NOT NULL    |
| name   | VARCHAR(255) | NOT NULL    |

## Relationships

```
security (1) ─── (n) price_history
security (n) ─── (1) exchange
security (n) ─── (1) sector
security (n) ─── (1) asset_class
```
