# ALGO-SET001A-003 — getPreferences

**Service:** SettingsService
**File:** domain/service/ALGO-SET001A-003_get-preferences.md
**Screen:** SET-001a

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| (none) | — | Auth context | — |

## Output

```typescript
interface UserPreferenceDTO {
    key: string;
    value: string | number | boolean;
    label: string;          // i18n key
    category: 'general' | 'display' | 'notification' | 'security';
    type: 'string' | 'number' | 'boolean' | 'select';
    options?: { value: string; label: string }[];
    updatedAt: string;
}
```

## Algorithm

```
FUNCTION getPreferences(): UserPreferenceDTO[]

1. LOAD user preferences:
   1a. prefs = SELECT * FROM user_preferences
         WHERE user_id = currentUserId

2. ENRICH with metadata:
   2a. FOR each pref IN prefs:
         metadata = getPreferenceMetadata(pref.key)  // from settings registry
         pref.label = metadata.label
         pref.category = metadata.category
         pref.type = metadata.type
         pref.options = metadata.options

3. RETURN prefs
```

## Edge Cases

| Case | Handling |
|---|---|
| No preferences | Return empty array (defaults handled by FE) |
| Preference key not in registry | Skip or use generic metadata |

## Invariants

```
INV-001: All returned preferences belong to current user
INV-002: Preference metadata matches settings registry
```

## Data Lineage

```
Input:  Auth → userId
Source: user_preferences table
Output: UserPreferenceDTO[] → SET-001a/b/c/d tabs
```