# ALGO-002 — getReconciliationReport

**Service:** ReconciliationService
**File:** domain/service/ALGO-002_get-reconciliation-report.md
**Screen:** DAT-005

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| reconciliationId | string | Report link / selection | required |

## Output

```typescript
interface ReconciliationReport {
    id: string;
    runAt: string;               // ISO timestamp
    source: 'BCTC' | 'GL' | 'FEED';
    target: 'BCTC' | 'GL' | 'FEED';
    matchRate: number;           // 0-100
    discrepancies: DiscrepancyDetail[];
    resolutionActions: ResolutionAction[];
    summary: {
        matchedRows: number;
        mismatchedRows: number;
        totalRows: number;
        bySeverity: { MATCH: number; MINOR: number; MAJOR: number; CRITICAL: number };
    };
}

interface DiscrepancyDetail {
    rowKey: string;
    field: string;
    sourceValue: number;
    targetValue: number;
    variance: number;
    variancePercent: number;
    severity: 'MATCH' | 'MINOR' | 'MAJOR' | 'CRITICAL';
    suggestedResolution: string | null;
}

interface ResolutionAction {
    action: string;
    description: string;
    applicableRows: number;
    severity: string;
}
```

## Algorithm

```
FUNCTION getReconciliationReport(input: ReportRequest): ReconciliationReport

1. LOAD reconciliation result WHERE id = input.reconciliationId

2. IF not found:
   2a. Throw error: "Reconciliation not found"

3. FORMAT discrepancies:
   3a. FOR each discrepancy:
         suggestedResolution = GENERATE_RESOLUTION(discrepancy)
   3b. Sort by severity DESC, ABS(variance) DESC

4. GENERATE resolution actions:
   4a. Group discrepancies by field
   4b. FOR each group:
         IF severity = 'CRITICAL'
           THEN action = "Review and correct source data"
         IF severity = 'MAJOR'
           THEN action = "Investigate variance > 1%"
         IF severity = 'MINOR'
           THEN action = "Accept variance within tolerance"
         applicableRows = count in group

5. COMPUTE summary:
   5a. bySeverity = COUNT grouped by severity

6. RETURN ReconciliationReport
```

## Edge Cases

| Case | Handling |
|---|---|
| Reconciliation not found | Throw error |
| All rows matched | discrepancies = [], resolutionActions = [] |
| Very large discrepancy count (>1000) | Paginate discrepancies, top 1000 by severity |

## Invariants

```
INV-001: summary.matchedRows + summary.mismatchedRows = summary.totalRows
INV-002: discrepancies is sorted by severity DESC
INV-003: resolutionActions count <= number of unique fields with discrepancies
```

## Data Lineage

```
Input:  DAT-005 → reconciliationId
Source: Reconciliation result store
Output: ReconciliationReport → DAT-005 report detail view
```
