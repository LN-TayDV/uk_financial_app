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

## Book Evidence Trace (validation only, no logic change) [CC-ANL-002-01]

- **Drift-based sizing vs Kelly leverage** (steps 1–5: `driftValue = totalValue × drift/100`):
  Chan 2013 Ch.8 §Kelly Formula (book p172 / PDF p190) documents optimal-leverage sizing
  `f = m/s²` (eq 8.1) + half-Kelly as the money-management standard. Finora's ANL-002 deliberately uses
  **target-weight drift** (rebalance-to-target), NOT Kelly leverage sizing — **DOMAIN_GAP, recorded only,
  no spec change** (evidence `BR-02-chan-Kelly-001`; consistent with `BR-04-backtest-risk-impact-002`
  NEEDS_BUSINESS_DECISION, status PENDING_BUSINESS_DECISION).
- **Min-trade floor (BR-5) + whole-lot flooring** (steps 3–4): practical constraints, no book source needed.
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).
