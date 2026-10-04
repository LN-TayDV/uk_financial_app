# SEC-003 — Entity Design

**Screen:** SEC-003 — Watchlist
**Bounded Context:** Market Data (Supporting — Core Reference Data)
**Parent entity:** Reuses `security` table from SEC-002/a

---

## Tables

### watchlist

| Column      | Type        | Constraints             | Description            |
|-------------|-------------|------------------------|------------------------|
| id          | UUID        | PK                     | Primary key            |
| user_id     | UUID        | FK → user              | Owner                  |
| name        | VARCHAR(100) | NOT NULL               | Watchlist name         |
| description | TEXT        |                        | Description            |
| is_default  | BOOLEAN     | DEFAULT false          | Default watchlist      |
| sort_order  | INT         | DEFAULT 0              | Display order          |
| created_at  | TIMESTAMP   | NOT NULL               | Creation time          |
| updated_at  | TIMESTAMP   | NOT NULL               | Last update            |

### watchlist_item

| Column       | Type        | Constraints                         | Description        |
|--------------|-------------|-------------------------------------|--------------------|
| id           | UUID        | PK                                 | Primary key        |
| watchlist_id | UUID        | FK → watchlist, NOT NULL           | Parent watchlist   |
| security_id  | UUID        | FK → security, NOT NULL             | Security           |
| added_at     | TIMESTAMP   | NOT NULL                           | When added         |
| note         | TEXT        |                                    | User note          |

**Unique constraint:** `(watchlist_id, security_id)` — no duplicate securities in same watchlist

---

## Indexes

```sql
-- watchlist indexes
CREATE INDEX idx_watchlist_user_id ON watchlist(user_id);
CREATE INDEX idx_watchlist_sort_order ON watchlist(user_id, sort_order);

-- watchlist_item indexes
CREATE INDEX idx_watchlist_item_watchlist_id ON watchlist_item(watchlist_id);
CREATE INDEX idx_watchlist_item_security_id ON watchlist_item(security_id);
CREATE UNIQUE INDEX idx_watchlist_item_unique ON watchlist_item(watchlist_id, security_id);
```

---

## Relationships

```
┌──────────────┐     ┌──────────────────┐     ┌──────────────┐
│     user     │────<│    watchlist     │────<│ watchlist_item │
│              │ 1:n │                  │  1:n│              │
└──────────────┘     └──────────────────┘     └───────┬──────┘
                                                      │ n:1
                                                      ▼
                                                 ┌──────────────┐
                                                 │   security   │
                                                 │  (SEC-002/a) │
                                                 └──────────────┘
```

---

## Constraints

1. `name` NOT NULL, max 100 chars
2. Each user can have only one `is_default = true` watchlist (enforced by app logic)
3. `watchlist_id + security_id` must be unique

---

## Triggers / Auto-updates

- **Watchlist item add**: No cascade; recalculate watchlist totals via service
- **Security price update**: Update cached `current_price` in `security` table (from SEC-002/a)
- **Watchlist item delete**: Soft-delete watchlist_item row
