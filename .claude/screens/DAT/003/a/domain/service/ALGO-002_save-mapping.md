# ALGO-002 — saveMapping

**Service:** BCTCMappingService
**File:** domain/service/ALGO-002_save-mapping.md
**Screen:** DAT-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Company selector | required |
| statementType | string | Statement type selector | required |
| periodId | string | Period selector | required |
| mappings | MappingItem[] | DAT-003 mapping grid | required |
| MappingItem.glAccount | string | GL account code | required |
| MappingItem.lineCode | string | BCTC line code | required |
| MappingItem.confidence | number | Auto or manual | 0-100 |
| MappingItem.override | boolean | Override existing | default false |

## Output

```typescript
interface MappingSaveResult {
    updatedCount: number;
    conflicts: MappingConflict[];
    validationErrors: ValidationError[];
}

interface MappingConflict {
    lineCode: string;
    existingGlAccount: string;
    proposedGlAccount: string;
}

interface ValidationError {
    lineCode: string;
    field: string;
    message: string;
}
```

## Algorithm

```
FUNCTION saveMapping(input: SaveMappingRequest): MappingSaveResult

1. updatedCount = 0
2. conflicts = []
3. validationErrors = []

4. FOR each mapping IN input.mappings:
   4a. VALIDATE glAccount:
         IF glAccount not in GL chart of accounts
           THEN add ValidationError { lineCode, "glAccount", "Unknown GL account" }
   4b. VALIDATE lineCode:
         IF lineCode not valid for statementType
           THEN add ValidationError { lineCode, "lineCode", "Invalid line code for statement" }
   4c. CHECK existing mapping:
         existing = LOAD mapping WHERE lineCode, statementType, periodId
         IF existing != null AND existing.glAccount != proposed.glAccount AND NOT override
           THEN add MappingConflict
                { lineCode, existing.glAccount, proposed.glAccount }

5. IF conflicts.length > 0 AND NO override flags:
   5a. RETURN early with conflicts list (no saves performed)

6. FOR each mapping (after validation):
   6a. UPSERT into mapping table:
         IF existing
           THEN UPDATE glAccount, confidence, updatedAt
           ELSE INSERT new row
   6b. updatedCount += 1

7. RETURN MappingSaveResult
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty mappings array | updatedCount = 0, no errors |
| All mappings have conflicts | Abort all, return conflicts list |
| Some mappings valid, some invalid | Only valid mappings are saved |
| Override = true | Skip conflict detection for that mapping |

## Invariants

```
INV-001: updatedCount = COUNT(mappings successfully saved)
INV-002: conflicts[] contains only non-overridden conflicting mappings
INV-003: validationErrors[] contains only structurally invalid mappings
INV-004: If conflicts.length > 0 and no override, NO mappings are saved
```

## Data Lineage

```
Input:  DAT-003 → companyId, statementType, periodId, mappings[]
Source: User input from DAT-003 mapping grid
Output: MappingSaveResult → DAT-003 save confirmation + grid refresh
```
