# ALGO-001 — getSettings

**Service:** SettingsService
**File:** domain/service/ALGO-001_get-settings.md
**Screen:** SET-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | Auth session | required |
| category | string \| null | Category filter | optional |

## Output

```typescript
interface SettingsResult {
    categories: SettingsCategory[];
    defaults: Record<string, unknown>;
}

interface SettingsCategory {
    key: string;
    label: string;
    description: string;
    settings: SettingItem[];
}

interface SettingItem {
    key: string;
    label: string;
    value: unknown;
    type: 'string' | 'number' | 'boolean' | 'select' | 'date' | 'color';
    options?: string[];             // for select type
    editable: boolean;
    description: string;
}
```

## Algorithm

```
FUNCTION getSettings(input: GetSettingsRequest): SettingsResult

1. LOAD setting registry (all defined settings with defaults)

2. APPLY category filter:
   2a. IF input.category != null
         THEN keep categories WHERE category.key = input.category

3. FOR each category:
   3a. FOR each setting in category:
         Load user override from user_settings WHERE userId, setting.key
         IF override exists
           THEN value = override.value
           ELSE value = setting.defaultValue

4. LOAD default values:
   4a. defaults = { setting.key: setting.defaultValue for all settings }

5. SORT categories by key ASC
6. SORT settings within each category by key ASC

7. RETURN SettingsResult
```

## Edge Cases

| Case | Handling |
|---|---|
| User has no saved settings | Return all default values |
| Unknown category | Return empty categories array |
| Setting value type mismatch | Fall back to default |
| Setting not in registry | Skip |

## Invariants

```
INV-001: All returned settings have values (never null/undefined)
INV-002: editable = true for user-settable, false for system settings
INV-003: categories sorted by key ASC
```

## Data Lineage

```
Input:  SET-001 → userId, category
Source: Settings registry + user_settings override table
Output: SettingsResult → SET-001 settings form
```
