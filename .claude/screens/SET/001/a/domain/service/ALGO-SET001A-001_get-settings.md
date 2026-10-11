# ALGO-SET001A-001 — getSettings

**Service:** SettingsService
**File:** domain/service/ALGO-SET001A-001_get-settings.md
**Screen:** SET-001a

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| category | 'general' \| 'display' \| 'notification' \| 'security' \| null | Query param | optional |

## Output

```typescript
interface SettingDTO {
    category: 'general' | 'display' | 'notification' | 'security';
    key: string;
    value: string | number | boolean;
    label: string;          // i18n key
    description?: string;   // i18n key
    type: 'string' | 'number' | 'boolean' | 'select';
    options?: { value: string; label: string }[];  // for select type
    isSystemSetting: boolean;  // true = admin only (QTV)
    updatedAt: string;
    updatedBy: string;
}
```

## Algorithm

```
FUNCTION getSettings(input: { category? }): SettingDTO[]

1. LOAD all system settings from database:
   1a. settings = SELECT * FROM system_settings
         ORDER BY category, key

2. LOAD user preferences:
   2a. prefs = SELECT * FROM user_preferences
         WHERE user_id = currentUserId

3. MERGE settings with user preferences:
   3a. FOR each setting IN settings:
         IF setting.key EXISTS IN prefs
            THEN setting.value = prefs[setting.key].value
                setting.isUserOverride = true
         ELSE
            setting.isUserOverride = false

4. FILTER by category (if provided):
   4a. IF input.category IS NOT NULL
         THEN settings = settings WHERE category = input.category

5. RETURN settings
```

## Edge Cases

| Case | Handling |
|---|---|
| No system settings | Return empty array |
| User has no preferences | All settings use system defaults |
| Category filter excludes all | Return empty array |

## Invariants

```
INV-001: System settings always have a default value
INV-002: User preference overrides system setting for same key
INV-003: System settings (isSystemSetting=true) only editable by QTV
```

## Data Lineage

```
Input:  Screen → category filter, Auth → userId
Source: system_settings table, user_preferences table
Output: SettingDTO[] → SET-001a tabs
```