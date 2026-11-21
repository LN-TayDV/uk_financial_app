# ALGO-005 — drillDownToBreach

**Service:** CashFlowAnalysisService
**File:** domain/service/ALGO-005_drill-down-to-breach.md
**Screen:** ACC-001 — HOM-001 drill-down entry

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| accountId | string | HOM-001 alert context | required |
| breachDate | string | HOM-001/CashShortfall.breachDate | required |
| period | ReportingPeriod | HOM-001 | required |

## Output

```typescript
interface DrillDownResult {
    targetPage: number;    // which page contains breachDate row
    targetRowIndex: number; // index within that page (0-based)
    breachDate: string;
    preBreachCount: number; // rows before breach date
    scrollOffset: number;    // calculated scroll position
}
```

## Algorithm

```
FUNCTION drillDownToBreach(input): DrillDownResult

1. CALL getCashFlowMovements({
     accountId: input.accountId,
     period: input.period,
     sort: 'date',
     order: 'asc',
     page: 1,
     pageSize: 50  // default
   })

2. FIND breach row:
   preBreachCount = 0
   FOR EACH statement IN response.statements:
     IF statement.date = input.breachDate
       THEN found = statement
            BREAK
       ELSE preBreachCount++

3. IF breach row found:
     3a. targetPage = CEIL((preBreachCount + 1) / pageSize)
     3b. targetRowIndex = preBreachCount % pageSize
     3c. scrollOffset = targetRowIndex * rowHeight  // rowHeight = ~48px
     3d. RETURN DrillDownResult

4. IF breach row NOT found in page 1:
     4a. PAGINATE through all pages until breach row found
     4b. GOTO step 3

5. IF breach row NOT found at all:
     RETURN { targetPage: 1, targetRowIndex: 0, breachDate: null, preBreachCount: 0, scrollOffset: 0 }
```

## Edge Cases

| Case | Handling |
|---|---|
| breachDate row not in dataset | No scroll, show from page 1 |
| breachDate = null | Show from page 1, no scroll |
| breachDate is on page 3 | Auto-load page 3, scroll to row |
| Pre-breach count = 0 (breach is first row) | Scroll to top of table |

## Invariants

```
INV-001: targetPage >= 1 (always)
INV-002: targetRowIndex < pageSize (always)
INV-003: preBreachCount = COUNT(rows WHERE date < breachDate)
```
