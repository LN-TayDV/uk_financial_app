# SET-001 — Entity Design

**Screen:** SET-001 — Cài đặt
**Bounded Context:** System Administration (Supporting — Reference Data)
**Source:** SET-001/a/set-001.html wireframe

---

## Tables

### setting

| Column      | Type         | Constraints              | Description                |
|-------------|--------------|-------------------------|----------------------------|
| id          | UUID         | PK                      | Primary key                |
| category    | VARCHAR(50)  | NOT NULL                | Category (general, display, notification, security) |
| key         | VARCHAR(100) | NOT NULL                | Setting key                |
| value       | TEXT         |                         | Setting value (JSON)       |
| type        | VARCHAR(20)  | NOT NULL                | 'string', 'number', 'boolean', 'json' |
| is_system   | BOOLEAN      | DEFAULT false           | System-level (read-only)    |
| updated_by  | UUID         | FK → user               | Last modifier              |
| updated_at  | TIMESTAMP    | NOT NULL                | Last update                |

**Unique constraint:** `(category, key)`

### user_preference

| Column      | Type         | Constraints              | Description                |
|-------------|--------------|-------------------------|----------------------------|
| id          | UUID         | PK                      | Primary key                |
| user_id     | UUID         | FK → user, NOT NULL     | Owner                      |
| key         | VARCHAR(100) | NOT NULL                | Preference key             |
| value       | TEXT         |                         | Preference value           |
| created_at  | TIMESTAMP    | NOT NULL                | Creation time              |
| updated_at  | TIMESTAMP    | NOT NULL                | Last update                |

**Unique constraint:** `(user_id, key)`

---

## Indexes

```sql
CREATE UNIQUE INDEX idx_setting_category_key ON setting(category, key);
CREATE INDEX idx_setting_user_id ON user_preference(user_id);
CREATE UNIQUE INDEX idx_user_preference_unique ON user_preference(user_id, key);
```

---

## Relationships

```
┌──────────────┐     ┌──────────────────┐
│     user     │────<│  user_preference │
│              │ 1:n │                  │
└──────────────┘     └──────────────────┘
        │
        │ 1:n
        ▼
┌──────────────┐
│    setting   │
│  (system)   │
└──────────────┘
```

---

## Setting Categories

| Category      | Description                    |
|---------------|--------------------------------|
| general       | Language, timezone, date format |
| display      | Theme, density, currency       |
| notification | Email, push, alert preferences |
| security     | 2FA, session timeout           |
