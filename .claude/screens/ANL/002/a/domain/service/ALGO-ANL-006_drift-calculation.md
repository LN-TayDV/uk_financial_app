# ALGO-ANL-006 — driftCalculation

**Service:** RebalanceService
**File:** domain/service/ALGO-ANL-006_drift-calculation.md
**Screen:** ANL-002
**Business Rule:** BR-1

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| actualPercent | number | ActualAllocation (computed from holdings × price) | 0–100 |
| targetPercent | number | TargetAllocation.AllocationItem.targetPercent | 0–100, Σ=100 |

## Output

| Field | Type | Note |
|---|---|---|
| drift | number | `actualPercent − targetPercent` (signed) |
| driftDirection | 'OVER' \| 'UNDER' \| 'ON_TARGET' | sign of drift |

## Algorithm

```
FUNCTION calculateDrift(actualPercent, targetPercent): DriftItem

1. drift = actualPercent − targetPercent            // BR-1
2. IF drift > 0  THEN driftDirection = 'OVER'
   ELSE IF drift < 0 THEN driftDirection = 'UNDER'
   ELSE driftDirection = 'ON_TARGET'
3. RETURN { drift, driftDirection }
```

## Edge Cases

| Case | Handling |
|---|---|
| actualPercent = targetPercent | drift = 0, ON_TARGET |
| Negative drift (underweight) | drift < 0, UNDER |
| Rounding | 2 decimal places |

## Invariants

```
INV-001: drift = actualPercent − targetPercent  (always, BR-1)
INV-002: driftDirection derived solely from sign(drift)
```

## Data Lineage

```
Input:  ANL-001 holdings snapshot × SEC prices → ActualAllocation
        TargetAllocation (persisted, user-defined)
Output: DriftItem[] → ANL-002 allocation comparison table
```
