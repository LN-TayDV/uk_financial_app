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

## §6.1 Screen Item Traceability

> **Screen**: SET-001a — Cài đặt (Settings Hub)
> **Screen Type**: S2 Settings Hub | **Density**: D1 | **Anchor**: settingsTabs
> **Screen Role**: main | **Pattern**: R-fin-S-01

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) | Interaction |
|---|---|---|---|---|---|---|---|---|
| 1 | pageTitle | DISPLAY | "Cài đặt" | — | — | — | LOADED | — |
| 2 | settingsTabs | NAVIGATION | Tab strip: General / Display / Notification / Security | — | — | UC-SET-001 | LOADED | Click → switch tab |
| 3 | generalTab | TAB | General settings (language, timezone, dateFormat) | SettingDTO[] | ALGO-SET001A-001 | UC-SET-001 | LOADED | — |
| 4 | languageSelect | INPUT | Language | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Change → auto-save |
| 5 | timezoneSelect | INPUT | Timezone | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Change → auto-save |
| 6 | dateFormatSelect | INPUT | Date format | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Change → auto-save |
| 7 | displayTab | TAB | Display settings (theme, density, currencyDisplay) | SettingDTO[] | ALGO-SET001A-001 | UC-SET-001 | LOADED | — |
| 8 | themeSelect | INPUT | Theme | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Change → auto-save |
| 9 | densitySelect | INPUT | Density | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Change → auto-save |
| 10 | currencyDisplaySelect | INPUT | Currency display | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Change → auto-save |
| 11 | notificationTab | TAB | Notification settings (emailAlerts, pushAlerts) | SettingDTO[] | ALGO-SET001A-001 | UC-SET-001 | LOADED | — |
| 12 | emailAlertsToggle | INPUT | Email alerts | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Toggle → auto-save |
| 13 | pushAlertsToggle | INPUT | Push alerts | SettingDTO.value | ALGO-SET001A-001 | UC-SET-002 | LOADED | Toggle → auto-save |
| 14 | securityTab | TAB | Security settings (2FA, sessionTimeout) | SettingDTO[] | ALGO-SET001A-001 | UC-SET-001 | LOADED | — |
| 15 | twoFactorToggle | INPUT | Two-factor auth | SettingDTO.value | ALGO-SET001A-001 | UC-SET-003 | LOADED | Toggle → auto-save |
| 16 | sessionTimeoutInput | INPUT | Session timeout | SettingDTO.value | ALGO-SET001A-001 | UC-SET-003 | LOADED | Change → auto-save |
| 17 | profileTabLink | NAVIGATION | Link to SET-001b (Profile) | — | — | UC-SET-001 | LOADED | Click → SET-001b |
| 18 | notificationsTabLink | NAVIGATION | Link to SET-001c (Notifications) | — | — | UC-SET-001 | LOADED | Click → SET-001c |
| 19 | securityDetailTabLink | NAVIGATION | Link to SET-001d (Security detail) | — | — | UC-SET-001 | LOADED | Click → SET-001d |
| 20 | loadingSkeleton | FEEDBACK | Loading state | — | — | — | LOADING | — |
| 21 | errorState | FEEDBACK | Error state | — | — | — | ERROR | — |

**Total: 21 items. Target: >= 10. Status: PASS.**

## §10 Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File | Status |
|---|---|---|---|---|---|
| ALGO-SET001A-001 | getSettings | `{ category? }` | `SettingDTO[]` | domain/service/ALGO-SET001A-001_get-settings.md | :white_check_mark: PASS |
| ALGO-SET001A-002 | updateSetting | `{ category, key, value }` | `SettingDTO` | domain/service/ALGO-SET001A-002_update-setting.md | :white_check_mark: PASS |
| ALGO-SET001A-003 | getPreferences | — | `UserPreferenceDTO[]` | domain/service/ALGO-SET001A-003_get-preferences.md | :white_check_mark: PASS |
| ALGO-SET001A-004 | updatePreference | `{ key, value }` | `UserPreferenceDTO` | domain/service/ALGO-SET001A-004_update-preference.md | :white_check_mark: PASS |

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
