# ALGO-001 — runReconciliation

**Service:** ReconciliationService
**File:** domain/service/ALGO-001_run-reconciliation.md
**Screen:** DAT-005

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| source | 'BCTC' \| 'GL' \| 'FEED' | Source selector | required |
| target | 'BCTC' \| 'GL' \| 'FEED' | Target selector | required |
| periodId | string | Period selector | required |
| companyId | string | Company selector | required |

## Output

```typescript
interface ReconciliationResult {
    reconciliationId: string;
    matchedRows: number;
    mismatchedRows: number;
    discrepancies: Discrepancy[];
    matchRate: number;             // percentage 0-100
    status: 'RUNNING' | 'COMPLETED' | 'FAILED';
    runAt: string;                  // ISO timestamp
}

interface Discrepancy {
    rowKey: string;
    field: string;
    sourceValue: number;
    targetValue: number;
    variance: number;               // target - source
    variancePercent: number;
    severity: 'MATCH' | 'MINOR' | 'MAJOR' | 'CRITICAL';
}
```

## Algorithm

```
FUNCTION runReconciliation(input: ReconciliationRequest): ReconciliationResult

1. reconciliationId = UUID()
2. status = 'RUNNING'
3. runAt = NOW()

4. LOAD source data:
   4a. Query source table (BCTC/GL/FEED) for periodId, companyId
   4b. Build map: rowKey → { values }

5. LOAD target data:
   5a. Query target table for periodId, companyId
   5b. Build map: rowKey → { values }

6. matchedRows = 0
7. mismatchedRows = 0
8. discrepancies = []

9. FOR each rowKey IN source:
   9a. IF rowKey NOT IN target
         THEN discrepancies += { rowKey, field: 'MISSING_IN_TARGET', severity: 'CRITICAL' }
              mismatchedRows += 1
         ELSE:
         FOR each numeric field:
           sourceVal = source[rowKey][field]
           targetVal = target[rowKey][field]
           IF sourceVal == targetVal
             THEN matchedRows += 1
             ELSE:
               variance = targetVal - sourceVal
               variancePercent = ABS(variance / sourceVal) * 100
               severity = classify(variancePercent)
               discrepancies += { rowKey, field, sourceVal, targetVal, variance, variancePercent, severity }
               mismatchedRows += 1

10. FOR each rowKey IN target NOT IN source:
    10a. discrepancies += { rowKey, field: 'MISSING_IN_SOURCE', severity: 'CRITICAL' }
         mismatchedRows += 1

11. totalRows = matchedRows + mismatchedRows
12. matchRate = (matchedRows / totalRows) * 100 (or 100 if totalRows = 0)

13. status = 'COMPLETED'

14. SORT discrepancies by severity DESC, ABS(variance) DESC

15. SAVE ReconciliationResult to store

16. RETURN ReconciliationResult
```

### Severity Classification

```
FUNCTION classify(variancePercent):
  IF variancePercent = 0        → 'MATCH'
  IF variancePercent <= 0.01    → 'MINOR'    // <= 1%
  IF variancePercent <= 1.0     → 'MAJOR'    // 1-100%
  ELSE                          → 'CRITICAL' // > 100%
```

## Edge Cases

| Case | Handling |
|---|---|
| Source has no data | matchRate = 0, all rows marked MISSING_IN_TARGET |
| Target has no data | matchRate = 0, all rows marked MISSING_IN_SOURCE |
| Empty reconciliation (no data) | Return with matchRate = 100, matchedRows = 0, mismatchedRows = 0 |
| Source = target | All rows match automatically |
| Numeric field is null in source but 0 in target | Treat as mismatch |

## Invariants

```
INV-001: matchedRows + mismatchedRows = totalRows
INV-002: matchRate = (matchedRows / totalRows) * 100
INV-003: discrepancies.length = mismatchedRows
INV-004: discrepancies is sorted by severity DESC
```

## Data Lineage

```
Input:  DAT-005 → source, target, periodId, companyId
Source: BCTC table, GL table, FEED table
Output: ReconciliationResult → DAT-005 reconciliation summary
```
