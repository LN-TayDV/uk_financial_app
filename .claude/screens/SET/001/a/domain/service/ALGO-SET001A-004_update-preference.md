# ALGO-SET001A-004 — updatePreference

**Service:** SettingsService
**File:** domain/service/ALGO-SET001A-004_update-preference.md
**Screen:** SET-001a

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| key | string | Request body | required |
| value | string \| number \| boolean | Request body | required, type matches preference definition |

## Output

```typescript
interface UserPreferenceDTO {
    key: string;
    value: string | number | boolean;
    label: string;
    category: string;
    type: string;
    updatedAt: string;
}
```

## Algorithm

```
FUNCTION updatePreference(input: { key, value }): UserPreferenceDTO

1. VALIDATE preference exists in registry:
   1a. metadata = getPreferenceMetadata(input.key)
   1b. IF NOT FOUND → throw 404 Not Found

2. VALIDATE value type:
   2a. IF metadata.type = 'select' AND input.value NOT IN metadata.options
         THEN throw 400 Bad Request
   2b. IF metadata.type = 'number' AND typeof input.value != 'number'
         THEN throw 400 Bad Request
   2c. IF metadata.type = 'boolean' AND typeof input.value != 'boolean'
         THEN throw 400 Bad Request

3. UPSERT user preference:
   3a. INSERT INTO user_preferences (user_id, key, value, updated_at)
         VALUES (currentUserId, input.key, input.value, NOW())
         ON CONFLICT (user_id, key) DO UPDATE
         SET value = input.value, updated_at = NOW()

4. FIRE PreferenceUpdated event:
   4a. event = { key: input.key, oldValue: previousValue, newValue: input.value, userId: currentUserId }

5. APPLY immediately (no confirm needed):
   5a. FE applies change instantly to UI

6. RETURN updated UserPreferenceDTO
```

## Edge Cases

| Case | Handling |
|---|---|
| Preference not in registry | 404 Not Found |
| Invalid value type | 400 Bad Request |
| First time setting preference | INSERT (no previous value) |

## Invariants

```
INV-001: PreferenceUpdated event always fired on change
INV-002: Change immediately visible in UI (no page reload)
INV-003: Only current user's preferences affected
```

## Data Lineage

```
Input:  SET-001a/b/c/d → key, value; Auth → userId
Source: user_preferences table
Output: Updated UserPreferenceDTO → immediate UI update
Event:  PreferenceUpdated → consumers (e.g., theme change propagates)
```