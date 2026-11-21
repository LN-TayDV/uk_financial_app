# ALGO-ANL-005 — checkRebalanceNeeded

**Service:** AnalyticsService
**File:** domain/service/ALGO-ANL-005_check-rebalance.md
**Screen:** ANL-001 (Rebalance tab) → ANL-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down / URL | required, UUID format |
| threshold | number | config (rebalance policy) | default 5.0 (%), range (0, 100] |

## Output

```typescript
interface RebalanceStatus {
    portfolioId: string;
    needed: boolean;          // true if any |drift| > threshold
    positionsExceeded: number; // count of segments with |drift| > threshold
    totalDrift: number;        // SUM(ABS(drift)) across bySector segments
    maxDrift: number;          // MAX(ABS(drift))
    threshold: number;         // threshold actually applied
    asOf: string;             // ISO timestamp
}
```

## Algorithm

```
FUNCTION checkRebalanceNeeded(input: RebalanceCheckRequest): RebalanceStatus

1. CALL AnalyticsService.getAllocation(portfolioId, 'sector')
   ASSERT allocation loaded, ELSE throw NOT_FOUND

2. SET threshold = input.threshold ?? 5.0   // BR-ANL-008 configurable

3. COMPUTE per-segment exceedance:
   exceeded = [s FOR s IN allocation.bySector WHERE ABS(s.drift) > threshold]

4. COMPUTE aggregates (BR-ANL-007, BR-ANL-008):
   4a. totalDrift   = SUM(ABS(s.drift) FOR s IN allocation.bySector)
   4b. maxDrift     = MAX(ABS(s.drift) FOR s IN allocation.bySector)
   4c. positionsExceeded = COUNT(exceeded)
   4d. needed = (positionsExceeded > 0)

5. SET asOf = now()
6. RETURN RebalanceStatus
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty portfolio (no holdings) | needed = false, all aggregates = 0 |
| All drifts exactly at threshold | needed = false (strictly greater, BR-ANL-008) |
| No target weights defined | drift = percentage for all segments → likely needed = true |
| Negative drift (underweight) | ABS() applied — underweight triggers rebalance same as overweight |

## Invariants

```
INV-001: needed = true  ⇔  positionsExceeded > 0
INV-002: maxDrift <= totalDrift  (always)
INV-003: positionsExceeded <= COUNT(allocation.bySector)
INV-004: threshold applied is the configured value (default 5.0), never hard-coded
```

## Data Lineage

```
Input:  PFL-001 → portfolioId
        ALGO-ANL-002 → AllocationMetrics.bySector (drift per segment)
Output: RebalanceStatus → ANL-001 Rebalance tab (CTA visibility: Σ|drift| > 10%)
        ANL-002 (full rebalance workflow)
```
