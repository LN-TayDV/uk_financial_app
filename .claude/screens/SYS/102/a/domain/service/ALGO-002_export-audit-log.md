# ALGO-002 — exportAuditLog

**Service:** AuditService
**File:** domain/service/ALGO-002_export-audit-log.md
**Screen:** SYS-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string \| null | User filter | optional |
| actionType | string \| null | Action type filter | optional |
| entityType | string \| null | Entity type filter | optional |
| fromDate | string \| null | Date range from | optional, ISO date |
| toDate | string \| null | Date range to | optional, ISO date |
| format | 'CSV' \| 'JSON' | Format selector | required |

## Output

```typescript
interface ExportResult {
    filename: string;
    content: Blob;
    rowCount: number;
    generatedAt: string;             // ISO timestamp
    contentType: string;            // 'text/csv' or 'application/json'
}
```

## Algorithm

```
FUNCTION exportAuditLog(input: ExportAuditLogRequest): ExportResult

1. BUILD query (same as getAuditLog but no pagination):

2. QUERY audit log:
   2a. SELECT * FROM audit_log
   2b. Apply same filters as getAuditLog
   2c. Sort by timestamp DESC
   2d. Fetch ALL matching rows (no pagination)

3. rowCount = total rows

4. LIMIT check:
   4a. IF rowCount > 100,000
         THEN Throw error: "Export limited to 100,000 rows"

5. GENERATE content:
   5a. IF format = 'CSV'
         THEN generate CSV: header row + data rows
              contentType = 'text/csv'
   5b. IF format = 'JSON'
         THEN generate JSON array of AuditLogEntry
              contentType = 'application/json'

6. GENERATE filename:
   6a. timestamp = YYYYMMDD_HHMMSS
   6b. filename = "audit_log_{timestamp}.{ext}"

7. generatedAt = NOW()

8. RETURN ExportResult
```

## Edge Cases

| Case | Handling |
|---|---|
| No matching rows | content = empty CSV/JSON, rowCount = 0 |
| rowCount > 100,000 | Throw error |
| dateFrom > dateTo | Throw error |
| Empty export | Valid CSV (header only) or JSON [] |
| Large details field | Truncate details JSON to 10KB per row |

## Invariants

```
INV-001: content != null
INV-001: filename matches pattern: audit_log_{timestamp}.{csv|json}
INV-003: generatedAt is ISO timestamp
INV-004: rowCount = actual rows exported
```

## Data Lineage

```
Input:  SYS-102 → userId, actionType, entityType, fromDate, toDate, format
Source: Audit log table
Output: ExportResult (Blob) → SYS-102 download
```
