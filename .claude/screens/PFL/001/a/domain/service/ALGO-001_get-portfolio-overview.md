# ALGO-001 — getPortfolioOverview

**Service:** PortfolioService
**File:** domain/service/ALGO-001_get-portfolio-overview.md
**Screen:** PFL-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | Portfolio list / URL | required, UUID format |

## Output

```typescript
interface PortfolioOverview {
    portfolio: {
        id: string;
        name: string;
        totalValue: number;          // Portfolio NAV
        cashBalance: number;
        investedValue: number;        // Cost basis
        dayReturn: number;            // Today's P&L
        dayReturnPercent: number;
        totalReturn: number;          // Unrealized + Realized
        totalReturnPercent: number;
        cashRatio: number;            // cash / totalValue * 100
        holdingsCount: number;
        lastUpdated: string;          // ISO timestamp
    };
    holdings: Holding[];
    summary: {
        topGainer: Holding | null;
        topLoser: Holding | null;
        sectorBreakdown: SectorAllocation[];
    };
}

interface Holding {
    securityId: string;
    symbol: string;
    quantity: number;
    avgCost: number;
    currentPrice: number;
    marketValue: number;              // quantity * currentPrice
    gainLoss: number;                 // marketValue - costBasis
    gainLossPercent: number;           // gainLoss / costBasis * 100
    weight: number;                   // marketValue / totalValue * 100
    dayChangePercent: number;
    sector: string;
}

interface SectorAllocation {
    sector: string;
    value: number;
    percentage: number;
}
```

## Algorithm

```
FUNCTION getPortfolioOverview(input: OverviewRequest): PortfolioOverview

1. LOAD portfolio aggregate WHERE id = input.portfolioId
   1a. Get: name, cashBalance, totalValue, holdingsCount

2. investedValue = totalCostBasis from portfolio

3. LOAD current prices from SEC service for all holdings

4. LOAD holdings:
   4a. Query holdings table WHERE portfolioId
   4b. For each holding:
         currentPrice = SEC.getPrice(holding.securityId)
         marketValue = holding.quantity * currentPrice
         costBasis = holding.quantity * holding.avgCost
         gainLoss = marketValue - costBasis
         gainLossPercent = (gainLoss / costBasis) * 100
         weight = (marketValue / totalValue) * 100
         dayChangePercent = SEC.getDayChange(holding.securityId)

5. LOAD portfolio NAV history:
   5a. Get today's open NAV and previous close NAV
   5b. dayReturn = currentNAV - todayOpenNAV
   5c. dayReturnPercent = (dayReturn / todayOpenNAV) * 100

6. COMPUTE totalReturn = totalValue - cashBalance - investedValue + realizedPL
7. COMPUTE totalReturnPercent = (totalReturn / investedValue) * 100
8. COMPUTE cashRatio = (cashBalance / totalValue) * 100

9. IDENTIFY top movers:
   9a. topGainer = holding with MAX(dayChangePercent)
   9b. topLoser = holding with MIN(dayChangePercent)

10. COMPUTE sectorBreakdown:
    10a. Group holdings by sector
    10b. Sum marketValue per sector
    10c. percentage = sectorValue / totalValue * 100

11. RETURN PortfolioOverview
```

## Edge Cases

| Case | Handling |
|---|---|
| Portfolio not found | Throw error: "Portfolio not found" |
| No holdings | holdings = [], topGainer = null, topLoser = null |
| Security price not available | currentPrice = 0, dayChangePercent = 0, with warning |
| Empty portfolio (cash only) | totalValue = cashBalance, all ratios = 0 |

## Invariants

```
INV-001: totalValue = cashBalance + Σ(holdings.marketValue)
INV-002: Σ(holdings.weight) = 100
INV-003: Σ(holdings.marketValue) = totalValue - cashBalance
INV-004: Σ(sectorBreakdown.percentage) = 100
```

## Data Lineage

```
Input:  PFL-001 → portfolioId
Source: Portfolio table, Holdings table, SEC price feed
Output: PortfolioOverview → PFL-001 KPI cards + holdings table + sector chart
```
