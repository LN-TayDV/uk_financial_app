# PFL-001 — Entity Design

## Entities

### portfolio

| Column      | Type         | Constraints                |
|-------------|--------------|----------------------------|
| id          | UUID         | PK                         |
| user_id     | UUID         | FK → user                  |
| name        | VARCHAR(255) | NOT NULL                   |
| description | TEXT         |                            |
| currency    | VARCHAR(3)   | NOT NULL, DEFAULT 'VND'    |
| status      | ENUM         | ACTIVE, INACTIVE, ARCHIVED |
| created_at  | TIMESTAMP    |                            |
| updated_at  | TIMESTAMP    |                            |

### position

| Column        | Type          | Constraints    |
|---------------|---------------|----------------|
| id            | UUID          | PK             |
| portfolio_id  | UUID          | FK → portfolio |
| security_id   | UUID          | FK → security  |
| quantity      | DECIMAL(18,4) | NOT NULL       |
| average_cost  | DECIMAL(18,2) | NOT NULL       |
| current_price | DECIMAL(18,2) |                |
| created_at    | TIMESTAMP     |                |
| updated_at    | TIMESTAMP     |                |

### target_allocation

| Column       | Type         | Constraints    |
|--------------|--------------|----------------|
| id           | UUID         | PK             |
| portfolio_id | UUID         | FK → portfolio |
| name         | VARCHAR(255) |                |
| created_at   | TIMESTAMP    |                |

### target_allocation_entry

| Column               | Type         | Constraints            |
|----------------------|--------------|------------------------|
| id                   | UUID         | PK                     |
| target_allocation_id | UUID         | FK → target_allocation |
| security_id          | UUID         | FK → security          |
| percentage           | DECIMAL(5,2) | NOT NULL               |
| min_percentage       | DECIMAL(5,2) |                        |
| max_percentage       | DECIMAL(5,2) |                        |

## Relationships

```
portfolio (1) ─── (n) position
portfolio (1) ─── (n) target_allocation (1) ─── (n) target_allocation_entry
```
