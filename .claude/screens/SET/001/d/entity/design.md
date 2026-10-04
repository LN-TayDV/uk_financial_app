# SET-001d — Entity Design (Inherits from SET-001/a)

> **Bounded Context:** User Management (Supporting — Generic)
> **Parent:** SET-001/a
> **Note:** Tab of SET-001/a. Reads/writes to `user` table (user entity) and `session` table.

---

## Persistence

SET-001/d reads/writes to entities defined in SET-001/a:

- **`user`** table — password hash, 2FA settings
- **`user_preference`** table — security preferences
- **`session`** table — active sessions

---

## Screen-Specific Fields

### user table (relevant fields for SET-001d)

| Column           | Type         | Constraints              | Description               |
|-----------------|--------------|-------------------------|--------------------------|
| password_hash    | VARCHAR(255) | NOT NULL               | Bcrypt hash              |
| two_factor_enabled | BOOLEAN    | DEFAULT false           | 2FA status              |
| two_factor_phone | VARCHAR(20)  |                        | 2FA phone number         |
| updated_at       | TIMESTAMP    | NOT NULL               | Last update              |

### session table (new for SET-001d)

| Column       | Type        | Constraints  | Description         |
|--------------|-------------|-------------|---------------------|
| id           | UUID        | PK          | Primary key         |
| user_id      | UUID        | FK → user  | Owner               |
| device       | VARCHAR(100) |            | Device info         |
| ip_address   | VARCHAR(45) |            | IP address          |
| created_at   | TIMESTAMP   | NOT NULL   | Login time          |
| last_active_at| TIMESTAMP  |            | Last activity       |
| is_current   | BOOLEAN     | DEFAULT false | Current session    |
