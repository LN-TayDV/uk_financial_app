# ALGO-002 — saveNotificationSettings

**Service:** NotificationService
**File:** domain/service/ALGO-002_save-notification-settings.md
**Screen:** SYS-104

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | current session | required, UUID format |
| settings.channels | object | form | optional |
| settings.preferences | NotificationPreference[] | form | optional |

## Output

```typescript
interface SaveResult {
    savedAt: string;               // ISO timestamp
    validatedPreferences: NotificationPreference[];  // preferences that passed validation
}
```

## Algorithm

```
FUNCTION saveNotificationSettings(
    input: { userId: string, settings: { channels?, preferences? } }
): SaveResult

1. VALIDATE input.userId:
   1a. IF userId is null/empty
         THEN throw ValidationError("userId is required")

2. VALIDATE channels (if provided):
   2a. IF channels.email = true AND (no contact info email)
         THEN throw ValidationError("Email required when email channel is enabled")
   2b. IF channels.push = true AND (no device token registered)
         THEN throw ValidationError("No push device registered")
   2c. channel flags must be boolean (coerce if needed)

3. VALIDATE each preference in settings.preferences:
   3a. FOR each pref IN settings.preferences:
         i.   IF pref.type is null/empty
                THEN skip (ignore invalid entry)
         ii.  IF pref.frequency NOT IN {IMMEDIATE, HOURLY, DAILY, WEEKLY}
                THEN throw ValidationError("Invalid frequency: ${pref.frequency}")
         iii. IF pref.threshold exists AND is not numeric
                THEN throw ValidationError("Threshold must be numeric")
         iv.  validatedPreferences.push(pref)

4. VALIDATE contact info (referenced by channels):
   4a. SELECT email, phone FROM user_contact WHERE user_id = input.userId
   4b. IF settings.channels?.email = true AND email IS NULL
         THEN throw ValidationError("Email address required for email notifications")

5. SAVE to store (transaction):
   5a. BEGIN TRANSACTION
   5b. UPSERT INTO notification_settings (user_id, channels_json, updated_at)
         VALUES (input.userId, JSON(input.settings.channels), NOW())
   5c. DELETE FROM notification_preferences WHERE user_id = input.userId
   5d. FOR each pref IN validatedPreferences:
         INSERT INTO notification_preferences (user_id, type, enabled, frequency, threshold)
         VALUES (input.userId, pref.type, pref.enabled, pref.frequency, pref.threshold)
   5e. COMMIT TRANSACTION

6. RETURN SaveResult {
         savedAt: NOW().toISOString(),
         validatedPreferences
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| No preferences provided | validatedPreferences = [], save only channels |
| Invalid frequency value | Throw ValidationError, no save |
| Email channel enabled but no email | ValidationError — cannot save |
| Empty preferences array | Valid — all defaults apply (no rows in preferences table) |
| Partial update (only channels) | Merge with existing preferences, update only channels |

## Invariants

```
INV-001: savedAt is always set to server NOW() timestamp
INV-002: validatedPreferences contains only entries that passed all validations
INV-003: If channels.email = true → user has a valid email in contact_info
INV-004: Save is atomic — all-or-nothing via transaction
INV-005: If save fails, no partial state is left
```

## Data Lineage

```
Input:  SYS-104 notification settings form
Source: notification_settings, notification_preferences, user_contact tables
Output: SaveResult → SYS-104 confirmation
```
