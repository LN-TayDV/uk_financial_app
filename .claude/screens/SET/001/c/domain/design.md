# SET-001c — Domain Design

**Screen:** SET-001c — Notifications Tab
**Bounded Context:** User Management (Supporting — Generic)
**Parent screen:** SET-001/a (Settings)

---

## Use Cases

### UC-SET-010: View Notification Preferences
**Actor:** Any user
**Trigger:** Click "Notifications" tab on SET-001/a
**Postcondition:** Notification toggles displayed with current values

#### Flow
1. `GET /api/preferences?category=notification`
2. Render toggle list grouped by channel (Email/Push/SMS)

### UC-SET-011: Update Notification Preferences
**Actor:** Any user
**Trigger:** Toggle any notification switch
**Postcondition:** Preference saved immediately

#### Flow
1. User toggles switch
2. `PUT /api/preferences/notification.{key}`
3. Apply immediately (no confirm)
4. Emit `PreferenceUpdated`

---

## Notification Channels

| Channel | Notifications                               |
|---------|---------------------------------------------|
| Email  | Order, Dividend, Weekly Report, Monthly Report, Promo |
| Push   | Order, Dividend, Price Alert, Market News   |
| SMS    | OTP, Security Alert                        |

---

## API Contract

| Method | Resource                    | DTO                              |
|--------|-----------------------------|----------------------------------|
| GET    | `/api/preferences?category=notification` | `UserPreferenceDTO[]` |
| PUT    | `/api/preferences/:key`    | `UserPreferenceDTO`              |
