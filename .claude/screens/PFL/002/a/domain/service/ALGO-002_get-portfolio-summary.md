# ALGO-002 — getPortfolioSummary

**Service:** PortfolioService
**File:** domain/service/ALGO-002_get-portfolio-summary.md
**Screen:** PFL-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | Portfolio selector | required |
| periodId | string | Period selector | required |

## Output

```typescript
interface PortfolioSummary {
    totalValue: number;            // Portfolio NAV at period end
    costBasis: number;             // Total cost basis
    unrealizedPL: number;         // Market value - cost basis
    unrealizedPLPercent: number;
    realizedPL: number;            // Realized gains/losses from SELL transactions
    totalReturn: number;           // unrealizedPL + realizedPL
    dividendIncome: number;        // Total dividends received
    feeTotal: number;              // Total fees paid
    cashBalance: number;
    positionCount: number;
    periodReturn: number;          // Return for this period
}
```

## Algorithm

```
FUNCTION getPortfolioSummary(input: PortfolioSummaryRequest): PortfolioSummary

1. LOAD portfolio at period end date:
   1a. Query portfolio snapshot WHERE portfolioId AND periodId
   1b. Get: totalValue, cashBalance, positionCount

2. LOAD cost basis:
   2a. Query tax lots WHERE portfolioId AND periodId
   2b. costBasis = SUM(quantity * avgCost) for all open lots

3. COMPUTE unrealizedPL = totalValue - cashBalance - costBasis
4. COMPUTE unrealizedPLPercent = (unrealizedPL / costBasis) * 100

5. LOAD realizedPL:
   5a. Query transactions WHERE portfolioId AND type = 'SELL' AND period matches periodId
   5b. For each SELL: compute costBasis of shares sold (FIFO)
   5c. realizedPL = SUM(sellProceeds - costBasisOfSoldShares)

6. COMPUTE totalReturn = unrealizedPL + realizedPL

7. LOAD dividend income:
   8a. Query transactions WHERE portfolioId AND type = 'DIVIDEND' AND period matches
   8b. dividendIncome = SUM(amount)

8. LOAD fee total:
   9a. Query transactions WHERE portfolioId AND type = 'FEE'
   9b. feeTotal = SUM(fee)

9. COMPUTE periodReturn:
   10a. Load portfolio value at period start and end
   10b. periodReturn = (endValue - startValue) / startValue * 100

10. RETURN PortfolioSummary
```

## Edge Cases

| Case | Handling |
|---|---|
| No holdings (cash only) | totalValue = cashBalance, costBasis = 0, unrealizedPL = 0 |
| periodId not found | Throw error: "Period not found" |
| Portfolio created after period start | Use inception date as start |
| Cost basis = 0 | unrealizedPLPercent = 0 |

## Invariants

```
INV-001: totalReturn = unrealizedPL + realizedPL
INV-001: totalValue = costBasis + unrealizedPL + cashBalance
INV-003: All monetary values in portfolio currency
```

## Data Lineage

```
Input:  PFL-002 → portfolioId, periodId
Source: Portfolio snapshot, tax lots, transactions
Output: PortfolioSummary → PFL-002 summary panel
```
