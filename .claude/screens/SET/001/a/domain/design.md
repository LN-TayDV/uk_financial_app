# SET-001 — Domain Design

**Screen:** SET-001 — Cài đặt
**Bounded Context:** System Administration (Supporting — Reference Data)
**Parent screen:** Menu → Cài đặt

---

## Ubiquitous Language

| Term             | Definition                      |
|-----------------|---------------------------------|
| Setting          | Cấu hình hệ thống              |
| UserPreference   | Cấu hình riêng của user        |
| SystemSetting    | Cấu hình hệ thống (read-only)  |

---

## Use Cases

### UC-SET-001: View Settings
**Actor:** Any user
**Trigger:** Open SET-001
**Postcondition:** Settings categories displayed

#### Flow
1. Load setting categories (general, display, notification, security)
2. Load user preferences
3. Render tabbed settings interface

### UC-SET-002: Update User Preference
**Actor:** Any user
**Trigger:** Change any setting toggle/field
**Postcondition:** Preference saved

#### Flow
1. User changes setting
2. `PUT /api/preferences/:key`
3. Apply immediately (no confirm button)
4. Emit `PreferenceUpdated` event

### UC-SET-003: Update System Setting
**Actor:** QTV (Admin)
**Trigger:** Change system-level setting
**Precondition:** User has QTV role
**Flow:**
1. Validate change
2. `PUT /api/settings/:category/:key`
3. Emit `SystemSettingUpdated` event
4. Notify affected users

---

## Setting Categories

### General
| Key             | Type      | Default      | Description              |
|-----------------|-----------|--------------|--------------------------|
| language        | string    | 'vi'         | Language                 |
| timezone        | string    | 'Asia/Ho_Chi_Minh' | Timezone            |
| dateFormat      | string    | 'DD/MM/YYYY' | Date format              |

### Display
| Key             | Type      | Default      | Description              |
|-----------------|-----------|--------------|--------------------------|
| theme           | string    | 'light'      | light / dark             |
| density         | string    | 'comfortable' | comfortable / compact   |
| currencyDisplay | string    | 'symbol'     | symbol / code            |

### Notification
| Key             | Type      | Default      | Description              |
|-----------------|-----------|--------------|--------------------------|
| emailAlerts     | boolean   | true         | Email notifications       |
| pushAlerts      | boolean   | true         | Push notifications       |

### Security
| Key             | Type      | Default      | Description              |
|-----------------|-----------|--------------|--------------------------|
| twoFactorEnabled| boolean   | false        | 2FA enabled              |
| sessionTimeout  | number    | 3600         | Session timeout (seconds)|

---

## API Contract

| Method | Resource                          | DTO                          |
|--------|-----------------------------------|------------------------------|
| GET    | `/api/settings?category=`          | `SettingDTO[]`               |
| PUT    | `/api/settings/:category/:key`    | `SettingDTO`                 |
| GET    | `/api/preferences`                | `UserPreferenceDTO[]`        |
| PUT    | `/api/preferences/:key`           | `UserPreferenceDTO`          |

---

## Domain Events

| Event                 | Description              |
|-----------------------|-------------------------|
| `PreferenceUpdated`   | User changed setting     |
| `SystemSettingUpdated`| Admin changed system set |

---

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | None | — | — | — |
| Same | SET domain | Setting categories (general, display, notification, security) | — | — |
| Downstream | SET-001/b (Profile) | UserProfileVO | — | User profile |
| Downstream | SET-001/c (Notifications) | NotificationPreferencesVO | — | Notification prefs |
| Downstream | SET-001/d (Security) | TwoFactorSettingsVO, SessionVO[] | — | Security settings |

---

## §6.3 I18N Key Coverage

| Prefix | Keys | Count |
|---|---|---|
| set_001a_ | header, settings.general, settings.display, settings.notification, settings.security | 5 |
