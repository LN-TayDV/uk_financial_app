# ALGO-002 — saveSettings

**Service:** SettingsService
**File:** domain/service/ALGO-002_save-settings.md
**Screen:** SET-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | Auth session | required |
| settings | record<string, unknown> | Settings form | required |

## Output

```typescript
interface SaveResult {
    savedCount: number;
    errors: SaveError[];
    validationWarnings: ValidationWarning[];
}

interface SaveError {
    key: string;
    message: string;
}

interface ValidationWarning {
    key: string;
    message: string;
}
```

## Algorithm

```
FUNCTION saveSettings(input: SaveSettingsRequest): SaveResult

1. savedCount = 0
2. errors = []
3. validationWarnings = []

4. FOR each (key, value) IN input.settings:
   4a. LOAD setting definition from registry WHERE key

   4b. IF setting not found:
         errors += { key, "Unknown setting" }
         CONTINUE

   4c. IF setting.editable = false:
         errors += { key, "Setting is read-only" }
         CONTINUE

   4d. VALIDATE type:
         IF type = 'number' AND value is not numeric
           → errors += { key, "Expected number" }
         IF type = 'boolean' AND value is not boolean
           → errors += { key, "Expected boolean" }
         IF type = 'select' AND value not in options
           → errors += { key, "Invalid option" }

   4e. VALIDATE range:
         IF range constraints defined AND value out of range
           → validationWarnings += { key, "Value outside recommended range" }

5. IF errors.length > 0:
   5a. DO NOT save any settings (atomic transaction)

6. FOR each validated (key, value):
   6a. UPSERT INTO user_settings (userId, key, value, updatedAt)
   6b. savedCount += 1

7. RETURN SaveResult
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty settings object | savedCount = 0, no errors |
| All settings invalid | savedCount = 0, all errors listed |
| Partial save (some valid, some invalid) | Atomic: save NOTHING if any error |
| System setting (editable = false) | Skip silently or error |

## Invariants

```
INV-001: savedCount = COUNT(settings successfully saved)
INV-002: Atomic: if any errors, NO settings are saved
INV-003: No partial saves
```

## Data Lineage

```
Input:  SET-001 → userId, settings{key: value}
Source: Settings registry (for validation)
Output: SaveResult → SET-001 save confirmation + form refresh
```
