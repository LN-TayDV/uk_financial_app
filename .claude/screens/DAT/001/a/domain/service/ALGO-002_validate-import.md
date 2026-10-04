# ALGO-002 — validateImport

**Service:** DataImportService
**File:** domain/service/ALGO-002_validate-import.md
**Screen:** DAT-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| importId | string | Import result ID | required, UUID format |

## Output

```typescript
interface ValidationReport {
    importId: string;
    rowCount: number;
    validCount: number;
    errorCount: number;
    dataQualityScore: number;     // 0-100
    errorsByRow: RowError[];
    fieldErrors: FieldErrorSummary[];
}

interface RowError {
    row: number;
    field: string;
    message: string;
    value: string;
}

interface FieldErrorSummary {
    field: string;
    errorCount: number;
    sampleValue: string;
}
```

## Algorithm

```
FUNCTION validateImport(input: ValidateImportRequest): ValidationReport

1. LOAD all staging rows WHERE importId = input.importId

2. rowCount = total rows loaded

3. FOR each row:
   3a. FOR each field:
         IF validation fails
           THEN add to errorsByRow
                increment errorCount
                increment fieldErrors[field].count

4. validCount = rowCount - errorCount

5. COMPUTE dataQualityScore:
   5a. score = (validCount / rowCount) * 100
   5b. Round to 2 decimal places

6. FOR each field WITH errors:
   6a. Collect first sampleValue where error occurred

7. SORT errorsByRow by row ASC
8. SORT fieldErrors by errorCount DESC

9. RETURN ValidationReport
```

## Edge Cases

| Case | Handling |
|---|---|
| importId not found | Throw error: "Import not found" |
| All rows valid | errorCount = 0, dataQualityScore = 100 |
| All rows invalid | validCount = 0, dataQualityScore = 0 |
| Duplicate importId | Process most recent by timestamp |

## Invariants

```
INV-001: validCount + errorCount = rowCount
INV-002: dataQualityScore = (validCount / rowCount) * 100
INV-003: SUM(fieldErrors[].errorCount) = errorCount
INV-004: fieldErrors[] contains only fields with errors
```

## Data Lineage

```
Input:  DAT-001 → importId
Source: Staging import table
Output: ValidationReport → DAT-001 validation summary
```
