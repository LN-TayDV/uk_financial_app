# ALGO-001 — importData

**Service:** DataImportService
**File:** domain/service/ALGO-001_import-data.md
**Screen:** DAT-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| file | Blob | File upload widget | required |
| fileType | 'CSV' \| 'XLSX' \| 'JSON' | Auto-detect or user selection | required |
| targetTable | string | DAT-001 UI dropdown | required |
| mappingConfig | record | DAT-001 column mapper | optional, default {} |
| periodId | string | Period selector | required |

## Output

```typescript
interface ImportResult {
    importId: string;               // UUID
    importedRows: number;
    failedRows: number;
    errors: ImportError[];          // max 100, oldest first
    validationWarnings: ValidationWarning[];
    duration: number;              // milliseconds
}

interface ImportError {
    row: number;
    field: string;
    message: string;
    value: string;
}

interface ValidationWarning {
    row: number;
    field: string;
    message: string;
}
```

## Algorithm

```
FUNCTION importData(input: ImportRequest): ImportResult

1. GENERATE importId = UUID()
2. START timer

3. PARSE file by type:
   3a. IF fileType = 'CSV'
         THEN rows = parseCSV(file)
   3b. IF fileType = 'XLSX'
         THEN rows = parseXLSX(file)
   3c. IF fileType = 'JSON'
         THEN rows = parseJSON(file)

4. LOAD schema for targetTable
   4a. Get required fields, field types, constraints

5. VALIDATE mappingConfig:
   5a. IF mappingConfig is empty
         THEN generate default mapping from first row headers

6. FOR each row IN rows (index = 1..n):
   6a. Apply mappingConfig: map source column → target field
   6b. FOR each field IN schema:
         IF field is required AND value is null/empty
           THEN add ValidationError { row, field, "Required field missing", value }
         IF value exists AND type mismatch
           THEN add ValidationError { row, field, "Type mismatch", value }
   6c. IF no errors
         THEN INSERT row into targetTable (staging)
              importedRows += 1
         ELSE add to failedRows

7. STOP timer; duration = elapsed ms

8. DEDUPLICATE errors: if same field+message appears in >5 rows, collapse into one warning

9. RETURN ImportResult
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty file | importedRows = 0, failedRows = 0, errors = [] |
| fileType mismatch | Return error: "File format does not match selected type" |
| Invalid mapping (unknown column) | Skip unmapped columns, log warning |
| Duplicate rows | Check unique constraint; reject duplicates with error |
| Row count > 100,000 | Batch insert in chunks of 5,000 |
| periodId not found | Return error: "Period not found" |

## Invariants

```
INV-001: importedRows + failedRows = totalRows
INV-002: errors[] length <= 100
INV-003: duration >= 0
INV-004: failedRows = COUNT(rows with at least one ValidationError)
```

## Data Lineage

```
Input:  DAT-001 → file, fileType, targetTable, mappingConfig, periodId
Source: User-uploaded file (Blob)
Output: ImportResult → DAT-001 import summary panel
```
