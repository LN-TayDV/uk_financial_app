# ALGO-001 — getAuditLog

**Service:** AuditService
**File:** domain/service/ALGO-001_get-audit-log.md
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
| page | number | Pagination | default 1 |
| pageSize | number | Pagination | default 50 |

## Output

```typescript
interface AuditLog {
    items: AuditLogEntry[];
    pagination: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
}

interface AuditLogEntry {
    id: string;
    userId: string;
    userName: string;
    action: string;               // CREATE, UPDATE, DELETE, READ, EXPORT, LOGIN, etc.
    entityType: string;
    entityId: string | null;
    details: Record<string, unknown>;
    ipAddress: string;
    timestamp: string;             // ISO timestamp
    result: 'SUCCESS' | 'FAILURE';
}
```

## Algorithm

```
FUNCTION getAuditLog(input: AuditLogRequest): AuditLog

1. BUILD query:
   1a. SELECT * FROM audit_log
   1b. IF input.userId != null
         THEN AND userId = input.userId
   1c. IF input.actionType != null
         THEN AND action = input.actionType
   1d. IF input.entityType != null
         THEN AND entityType = input.entityType
   1e. IF input.fromDate != null
         THEN AND timestamp >= input.fromDate
   1f. IF input.toDate != null
         THEN AND timestamp <= input.toDate

2. COUNT total matching → total

3. PAGINATE:
   3a. OFFSET = (page - 1) * pageSize
   3b. LIMIT = pageSize
   3c. Sort by timestamp DESC

4. totalPages = CEIL(total / pageSize)

5. FOR each entry:
   5a. Load userName from user registry

6. RETURN AuditLog
```

## Edge Cases

| Case | Handling |
|---|---|
| No matching entries | items = [], total = 0 |
| dateFrom > dateTo | Return empty, error |
| page > totalPages | Return last page |
| User deleted (no userName) | userName = "(deleted user)" |

## Invariants

```
INV-001: items.length <= pageSize
INV-002: totalPages = CEIL(total / pageSize)
INV-003: Items sorted by timestamp DESC
```

## Data Lineage

```
Input:  SYS-102 → userId, actionType, entityType, fromDate, toDate, page, pageSize
Source: Audit log table
Output: AuditLog → SYS-102 audit log table
```
