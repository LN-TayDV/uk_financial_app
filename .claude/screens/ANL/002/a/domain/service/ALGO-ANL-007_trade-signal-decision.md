# ALGO-ANL-007 — tradeSignalDecision

**Service:** RebalanceService
**File:** domain/service/ALGO-ANL-007_trade-signal-decision.md
**Screen:** ANL-002
**Business Rule:** BR-2

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| drift | number | ALGO-ANL-006 output | — |
| threshold | number | TargetAllocation.threshold (default 5%) | 1–20 (BR-6) |

## Output

| Field | Type | Note |
|---|---|---|
| tradeAction | 'BUY' \| 'SELL' \| 'HOLD' | trade signal |
| tradeNeeded | boolean | \|drift\| > threshold |

## Algorithm

```
FUNCTION decideTradeSignal(drift, threshold): TradeSignal

1. IF ABS(drift) > threshold                     // BR-2 (strictly greater)
     THEN tradeNeeded = true
          IF drift > 0 THEN tradeAction = 'SELL'   // overweight → reduce
          ELSE tradeAction = 'BUY'                  // underweight → increase
   ELSE tradeNeeded = false
        tradeAction = 'HOLD'
2. RETURN { tradeAction, tradeNeeded }
```

## Edge Cases

| Case | Handling |
|---|---|
| \|drift\| = threshold exactly | HOLD (strictly greater, BR-2) |
| drift = 0 | HOLD |
| threshold not configured | default 5% |

## Invariants

```
INV-001: tradeNeeded = true  ⇔  ABS(drift) > threshold
INV-002: tradeAction = 'SELL'  ⇒  drift > threshold
INV-003: tradeAction = 'BUY'   ⇒  drift < -threshold
```

## Data Lineage

```
Input:  ALGO-ANL-006 DriftItem.drift + TargetAllocation.threshold
Output: tradeAction → ANL-002 proposed trades table (Action column)
```
