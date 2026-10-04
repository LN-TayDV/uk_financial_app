# ALGO-001 — getNotificationSettings

**Service:** NotificationService
**File:** domain/service/ALGO-001_get-notification-settings.md
**Screen:** SYS-104

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | current session | required, UUID format |

## Output

```typescript
interface NotificationSettings {
    channels: {
        email: boolean;            // email notifications enabled
        push: boolean;             // push notifications enabled
        inApp: boolean;           // in-app notifications enabled
    };
    preferences: NotificationPreference[];  // per-event preferences
    contactInfo: {
        email: string | null;     // primary email address
        phone: string | null;      // mobile number
        slack: string | null;      // Slack webhook/user
    };
}

interface NotificationPreference {
    type: string;                 // e.g. "ALERT_BREACH", "REPORT_READY", "CERT_COMPLETE"
    enabled: boolean;
    frequency: 'IMMEDIATE' | 'HOURLY' | 'DAILY' | 'WEEKLY';
    threshold?: number;          // value threshold that triggers notification
}
```

## Algorithm

```
FUNCTION getNotificationSettings(input: { userId: string }): NotificationSettings

1. VALIDATE input.userId:
   1a. IF userId is null/empty
         THEN throw ValidationError("userId is required")

2. LOAD user notification preferences:
   2a. SELECT * FROM notification_settings WHERE user_id = input.userId
   2b. IF NOT EXISTS
         THEN use system defaults (step 2c)
   2c. Defaults:
         channels = { email: true, push: false, inApp: true }
         contactInfo = { email: user.email, phone: null, slack: null }

3. LOAD user preferences (per-event):
   3a. SELECT * FROM notification_preferences
         WHERE user_id = input.userId
   3b. preferences = map to NotificationPreference[]

4. MERGE with system defaults:
   4a. System default preferences (always present):
         [
           { type: "ALERT_BREACH", enabled: true, frequency: "IMMEDIATE" },
           { type: "REPORT_READY", enabled: true, frequency: "DAILY" },
           { type: "CERT_COMPLETE", enabled: true, frequency: "IMMEDIATE" },
           { type: "WORKFLOW_APPROVAL", enabled: true, frequency: "IMMEDIATE" },
           { type: "DATA_IMPORT_COMPLETE", enabled: true, frequency: "DAILY" },
           { type: "COVENANT_WARNING", enabled: true, frequency: "IMMEDIATE" }
         ]
   4b. Merge: user preferences override defaults by type

5. LOAD contact info:
   5a. SELECT email, phone, slack FROM user_contact
         WHERE user_id = input.userId
   5b. contactInfo = result (null for missing fields)

6. RETURN NotificationSettings { channels, preferences, contactInfo }
```

## Edge Cases

| Case | Handling |
|---|---|
| No settings record exists | Use system defaults |
| No contact info record | contactInfo fields = null |
| Preference type not in DB | Use system default for that type |
| User has all channels disabled | Valid — user opted out |

## Invariants

```
INV-001: channels.email = true implies contactInfo.email != null
INV-002: preferences contains all system default types (with possible override)
INV-003: frequency ∈ {IMMEDIATE, HOURLY, DAILY, WEEKLY}
INV-004: NotificationSettings.channels ∪ NotificationSettings.preferences covers all channels
```

## Data Lineage

```
Input:  SYS-104 screen load / current session
Source: notification_settings, notification_preferences, user_contact tables
Output: NotificationSettings → SYS-104 display
```
