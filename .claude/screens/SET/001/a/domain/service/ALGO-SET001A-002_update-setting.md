# ALGO-SET001A-002 — updateSetting

**Service:** SettingsService
**File:** domain/service/ALGO-SET001A-002_update-setting.md
**Screen:** SET-001a

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| category | 'general' \| 'display' \| 'notification' \| 'security' | Request body | required |
| key | string | Request body | required |
| value | string \| number \| boolean | Request body | required, type matches setting definition |

## Output

```typescript
interface SettingDTO {
    category: string;
    key: string;
    value: string | number | boolean;
    label: string;
    description?: string;
    type: string;
    isSystemSetting: boolean;
    updatedAt: string;
    updatedBy: string;
}
```

## Algorithm

```
FUNCTION updateSetting(input: { category, key, value }): SettingDTO

1. VALIDATE authorization:
   1a. setting = SELECT * FROM system_settings WHERE category = input.category AND key = input.key
   1b. IF setting.isSystemSetting = true AND currentUser.role != 'QTV'
         THEN throw 403 Forbidden

2. VALIDATE value:
   2a. IF setting.type = 'select' AND input.value NOT IN setting.options
         THEN throw 400 Bad Request
   2b. IF setting.type = 'number' AND typeof input.value != 'number'
         THEN throw 400 Bad Request
   2c. IF setting.type = 'boolean' AND typeof input.value != 'boolean'
         THEN throw 400 Bad Request

3. UPDATE system setting:
   3a. UPDATE system_settings
         SET value = input.value, updated_at = NOW(), updated_by = currentUserId
         WHERE category = input.category AND key = input.key

4. FIRE SystemSettingUpdated event:
   4a. event = { category: input.category, key: input.key, oldValue: setting.value, newValue: input.value, by: currentUserId }

5. NOTIFY affected users (if system-wide setting):
   5a. IF setting.isSystemSetting = true
         THEN broadcast SettingChanged to all active sessions

6. RETURN updated SettingDTO
```

## Edge Cases

| Case | Handling |
|---|---|
| Setting not found | 404 Not Found |
| Non-QTV tries to edit system setting | 403 Forbidden |
| Invalid value type | 400 Bad Request |
| Concurrent updates | Optimistic locking via updated_at |

## Invariants

```
INV-001: Only QTV can update system settings (isSystemSetting=true)
INV-002: SystemSettingUpdated event always fired on change
INV-003: Updated setting immediately effective for all users
```

## Data Lineage

```
Input:  SET-001a → category, key, value; Auth → userId, role
Source: system_settings table
Output: Updated SettingDTO → SET-001a UI + broadcast to other screens
Event:  SystemSettingUpdated → all consumers
```