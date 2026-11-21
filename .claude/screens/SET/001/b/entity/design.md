# SET-001 — Entity Design (User Settings)

## Tables

### user

| Column         | Type         | Constraints                | Description                |
|----------------|--------------|----------------------------|----------------------------|
| id             | UUID         | PK                         | Primary key                |
| email          | VARCHAR(255) | NOT NULL, UNIQUE           | Email address              |
| password_hash  | VARCHAR(255) | NOT NULL                   | Bcrypt hash                |
| full_name      | VARCHAR(255) | NOT NULL                   | Full name                  |
| phone          | VARCHAR(20)  |                            | Phone number               |
| date_of_birth  | DATE         |                            | Date of birth              |
| address        | TEXT         |                            | Address                    |
| avatar_url     | VARCHAR(500) |                            | Avatar URL                 |
| status         | ENUM         | NOT NULL, DEFAULT 'ACTIVE' | ACTIVE, SUSPENDED, DELETED |
| email_verified | BOOLEAN      | DEFAULT FALSE              | Email verified             |
| phone_verified | BOOLEAN      | DEFAULT FALSE              | Phone verified             |
| created_at     | TIMESTAMP    | NOT NULL                   | Creation time              |
| updated_at     | TIMESTAMP    | NOT NULL                   | Last update                |

### notification_settings

| Column               | Type      | Constraints       | Description |
|----------------------|-----------|-------------------|-------------|
| id                   | UUID      | PK                | Primary key |
| user_id              | UUID      | FK → user, UNIQUE | User        |
| email_order          | BOOLEAN   | DEFAULT TRUE      |             |
| email_dividend       | BOOLEAN   | DEFAULT TRUE      |             |
| email_weekly_report  | BOOLEAN   | DEFAULT TRUE      |             |
| email_monthly_report | BOOLEAN   | DEFAULT FALSE     |             |
| email_promotions     | BOOLEAN   | DEFAULT FALSE     |             |
| push_order           | BOOLEAN   | DEFAULT TRUE      |             |
| push_dividend        | BOOLEAN   | DEFAULT TRUE      |             |
| push_price_alert     | BOOLEAN   | DEFAULT FALSE     |             |
| push_news            | BOOLEAN   | DEFAULT FALSE     |             |
| sms_otp              | BOOLEAN   | DEFAULT TRUE      |             |
| sms_security         | BOOLEAN   | DEFAULT TRUE      |             |
| updated_at           | TIMESTAMP | NOT NULL          | Last update |

### security_settings

| Column               | Type         | Constraints       | Description      |
|----------------------|--------------|-------------------|------------------|
| id                   | UUID         | PK                | Primary key      |
| user_id              | UUID         | FK → user, UNIQUE | User             |
| two_factor_enabled   | BOOLEAN      | DEFAULT FALSE     |                  |
| two_factor_method    | ENUM         |                   | SMS, APP         |
| two_factor_phone     | VARCHAR(20)  |                   | Phone for 2FA    |
| two_factor_secret    | VARCHAR(255) |                   | Encrypted secret |
| last_password_change | TIMESTAMP    |                   | Last change      |
| updated_at           | TIMESTAMP    | NOT NULL          | Last update      |

### session

| Column         | Type         | Constraints   | Description      |
|----------------|--------------|---------------|------------------|
| id             | UUID         | PK            | Primary key      |
| user_id        | UUID         | FK → user     | User             |
| device         | VARCHAR(100) |               | Device           |
| browser        | VARCHAR(100) |               | Browser          |
| os             | VARCHAR(50)  |               | Operating system |
| ip_address     | VARCHAR(45)  |               | IP address       |
| user_agent     | TEXT         |               | Full user agent  |
| is_current     | BOOLEAN      | DEFAULT FALSE | Current session  |
| created_at     | TIMESTAMP    | NOT NULL      | Creation time    |
| expires_at     | TIMESTAMP    | NOT NULL      | Expiration time  |
| last_active_at | TIMESTAMP    | NOT NULL      | Last activity    |

### password_history

| Column        | Type         | Constraints | Description       |
|---------------|--------------|-------------|-------------------|
| id            | UUID         | PK          | Primary key       |
| user_id       | UUID         | FK → user   | User              |
| password_hash | VARCHAR(255) | NOT NULL    | Old password hash |
| created_at    | TIMESTAMP    | NOT NULL    | Creation time     |

## Indexes

```sql
-- user indexes
CREATE INDEX idx_user_email ON user(email);
CREATE INDEX idx_user_status ON user(status);

-- notification_settings indexes
CREATE INDEX idx_notification_user ON notification_settings(user_id);

-- security_settings indexes
CREATE INDEX idx_security_user ON security_settings(user_id);

-- session indexes
CREATE INDEX idx_session_user ON session(user_id);
CREATE INDEX idx_session_expires ON session(expires_at);
CREATE INDEX idx_session_user_current ON session(user_id, is_current);

-- password_history indexes
CREATE INDEX idx_password_history_user ON password_history(user_id);
```

## Relationships

```
┌─────────────┐
│    user     │
│             │
├─────────────┤
│             │
│ 1:1         │
│             │
└─────────────┘
       │
       │
       ├──────────────> notification_settings
       ├──────────────> security_settings
       └──────────────> session (1:n)
       
       └──────────────> password_history (1:n)
```

## Constraints

1. **User Constraints**
    - `email` UNIQUE
    - `full_name` NOT NULL

2. **Session Constraints**
    - Max 5 active sessions per user
    - `expires_at > created_at`

3. **Password Constraints**
    - Cannot reuse last 5 passwords
    - Password hash uses bcrypt

## Triggers / Auto-updates

1. **User update** → update updated_at
2. **Session create** → update last_active_at
3. **Session expire check** → cleanup on query
