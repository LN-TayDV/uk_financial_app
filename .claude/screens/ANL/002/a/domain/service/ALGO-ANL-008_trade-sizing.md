# ALGO-ANL-008 — tradeSizing

**Service:** RebalanceService
**File:** domain/service/ALGO-ANL-008_trade-sizing.md
**Screen:** ANL-002
**Business Rules:** BR-3, BR-5

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| drift | number | ALGO-ANL-006 output | — |
| totalPortfolioValue | number | PFL portfolio total market value | > 0 |
| currentPrice | number | SEC current price | > 0 |

## Output

| Field | Type | Note |
|---|---|---|
| tradeAmount | number | abs value in VND |
| tradeQty | number | tradeAmount / currentPrice (rounded down to lot) |

## Algorithm

```
FUNCTION calculateTradeSize(drift, totalPortfolioValue, currentPrice): TradeSize

1. driftValue = totalPortfolioValue × (drift / 100)   // BR-3
2. tradeAmount = ABS(driftValue)
3. IF tradeAmount < 100000                              // BR-5 min trade value
     THEN RETURN { tradeAmount: 0, tradeQty: 0, skipped: true }
4. tradeQty = FLOOR(tradeAmount / currentPrice)          // whole shares
5. IF tradeQty = 0 THEN RETURN { tradeAmount: 0, tradeQty: 0, skipped: true }
6. RETURN { tradeAmount, tradeQty, skipped: false }
```

## Edge Cases

| Case | Handling |
|---|---|
| tradeAmount < 100.000 VND | Skipped (BR-5) |
| tradeQty rounds to 0 | Skipped |
| currentPrice = 0 | throw INVALID_PRICE |

## Invariants

```
INV-001: tradeAmount = ABS(totalPortfolioValue × drift/100)  (BR-3)
INV-002: tradeAmount ≥ 100000 OR skipped  (BR-5)
INV-003: tradeQty × currentPrice ≤ tradeAmount  (whole shares)
```

## Data Lineage

```
Input:  ALGO-ANL-006 DriftItem.drift + PFL totalValue + SEC price
Output: qty/amount → ANL-002 proposed trades table (Qty, Amount columns)
```
