# ALGO-ANL-009 — feeEstimation

**Service:** RebalanceService
**File:** domain/service/ALGO-ANL-009_fee-estimation.md
**Screen:** ANL-002
**Business Rule:** BR-4

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| tradeValue | number | ALGO-ANL-008 tradeAmount | ≥ 0 |
| feeRate | number | config (default 0.003 = 0.3%) | > 0 |

## Output

| Field | Type | Note |
|---|---|---|
| estimatedFee | number | tradeValue × feeRate |

## Algorithm

```
FUNCTION estimateFee(tradeValue, feeRate): number

1. estimatedFee = tradeValue × feeRate          // BR-4 (feeRate = 0.003)
2. RETURN ROUND(estimatedFee, 0)               // whole VND
```

## Edge Cases

| Case | Handling |
|---|---|
| tradeValue = 0 | fee = 0 |
| feeRate not configured | default 0.003 (0.3%) |

## Invariants

```
INV-001: estimatedFee = tradeValue × feeRate  (BR-4)
INV-002: estimatedFee ≥ 0
```

## Data Lineage

```
Input:  ALGO-ANL-008 tradeAmount + config feeRate
Output: estFee → ANL-002 proposed trades table (Est. Fee column) + Total Est. Fee KPI
```
