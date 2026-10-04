# ALGO-002 — getQualityIssues

**Service:** DataQualityService
**File:** domain/service/ALGO-002_get-quality-issues.md
**Screen:** DAT-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Company selector | required |
| severity | 'CRITICAL' \| 'WARNING' \| 'INFO' \| null | Filter dropdown | optional |
| status | 'OPEN' \| 'RESOLVED' \| null | Filter dropdown | optional |

## Output

```typescript
interface QualityIssuesResult {
    items: QualityIssue[];
    countBySeverity: {
        CRITICAL: number;
        WARNING: number;
        INFO: number;
    };
    countByStatus: {
        OPEN: number;
        RESOLVED: number;
    };
    topIssueTypes: IssueTypeSummary[];
}

interface QualityIssue {
    id: string;
    severity: 'CRITICAL' | 'WARNING' | 'INFO';
    type: string;
    field: string;
    table: string;
    description: string;
    rowCount: number;
    status: 'OPEN' | 'RESOLVED';
    detectedAt: string;
    resolvedAt: string | null;
    resolvedBy: string | null;
}

interface IssueTypeSummary {
    type: string;
    count: number;
    severity: string;
}
```

## Algorithm

```
FUNCTION getQualityIssues(input: QualityIssuesRequest): QualityIssuesResult

1. QUERY issue registry WHERE companyId = input.companyId

2. APPLY filters:
   2a. IF input.severity != null
         THEN keep rows WHERE severity = input.severity
   2b. IF input.status != null
         THEN keep rows WHERE status = input.status

3. COUNT by severity:
   3a. CRITICAL = COUNT(where severity = 'CRITICAL')
   3b. WARNING = COUNT(where severity = 'WARNING')
   3c. INFO = COUNT(where severity = 'INFO')

4. COUNT by status:
   4a. OPEN = COUNT(where status = 'OPEN')
   4b. RESOLVED = COUNT(where status = 'RESOLVED')

5. AGGREGATE by type:
   5a. Group by issue type
   5b. Count per type
   5c. Sort by count DESC
   5d. Keep top 5

6. SORT items:
   6a. severity DESC (CRITICAL first)
   6b. detectedAt DESC

7. RETURN QualityIssuesResult
```

## Edge Cases

| Case | Handling |
|---|---|
| No issues found | items = [], counts all 0, topIssueTypes = [] |
| Both severity and status filters set | AND logic (both must match) |
| Unknown companyId | Return empty result |
| All filters null | Return all open issues for company |

## Invariants

```
INV-001: items.length = COUNT(filtered rows)
INV-002: countBySeverity.CRITICAL + countBySeverity.WARNING + countBySeverity.INFO = total rows
INV-003: countByStatus.OPEN + countByStatus.RESOLVED = total rows
INV-004: topIssueTypes is sorted by count DESC, max 5 entries
```

## Data Lineage

```
Input:  DAT-002 → companyId, severity, status
Source: Data quality issue registry
Output: QualityIssuesResult → DAT-002 issue table
```
