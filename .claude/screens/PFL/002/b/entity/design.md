# PFL-002b — Entity / Value Object / Enum Design

> **Bounded Context:** Portfolio Management (Supporting — Domain Service)
> **Inherits from:** PFL-002/a (same DB schema)
> **Note:** This is a modal; writes to `portfolio` table (defined in PFL-002/a/entity/design.md).

---

## Persistence

PFL-002/b does NOT introduce new tables. All entities are defined in PFL-002/a:

- **`portfolio`** table — PFL-002/a entity
- **`position`** table — PFL-002/a entity
- **`transaction`** table — PFL-002/a entity

---

## Command DTO (not persisted)

### CreatePortfolioCommand

| Field        | Type              | Constraints              | Source        |
|--------------|-------------------|-------------------------|---------------|
| name         | VARCHAR(255)     | NOT NULL, max 255       | User input    |
| description  | TEXT              | optional                | User input    |
| currency     | VARCHAR(3)        | 'VND' \| 'USD', default 'VND' | User input |

### UpdatePortfolioCommand

| Field        | Type              | Constraints              | Source        |
|--------------|-------------------|-------------------------|---------------|
| id           | UUID              | PK                      | Route param   |
| name         | VARCHAR(255)     | NOT NULL                | User input    |
| description  | TEXT              | optional                | User input    |
| status       | PortfolioStatus   | optional                | User input    |

---

## Enums

### PortfolioStatus

| Value     | Label VN        | Notes                          |
|-----------|-----------------|--------------------------------|
| ACTIVE    | Đang hoạt động | Default on create              |
| INACTIVE  | Tạm ngưng      | Optional                       |
| ARCHIVED  | Đã đóng        | Set by delete/archive flow    |
