# ALGO-002 — getPortfolioHoldings

**Service:** InvestmentPortfolioService
**File:** domain/service/ALGO-002_get-portfolio-holdings.md
**Screen:** CAS-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | URL param / row selection | required, UUID format |

## Output

```typescript
interface PortfolioHoldings {
    items: HoldingItem[];
    totalValue: number;          // VND
    totalCostBasis: number;     // VND
}

interface HoldingItem {
    securityId: string;
    name: string;               // security name / ticker
    value: number;              // current market value (VND)
    weight: number;            // % of portfolio total
    costBasis: number;         // total cost (VND)
    unrealizedPL: number;      // value - costBasis (VND)
    yield: number | null;     // dividend yield % (for equities)
    maturityDate: string | null; // for fixed income
}
```

## Algorithm

```
FUNCTION getPortfolioHoldings(input: { portfolioId }): PortfolioHoldings

1. VALIDATE input:
   1a. portfolioId required

2. LOAD holdings:
   2a. SELECT h.*, s.name, s.ticker, s.security_type, s.maturity_date, s.dividend_yield
         FROM portfolio_holdings h
         JOIN securities s ON h.security_id = s.id
         WHERE h.portfolio_id = input.portfolioId
         ORDER BY h.current_value DESC
   2b. holdings = map to raw records

3. COMPUTE per-holding metrics:
   3a. FOR each holding IN holdings:
         i.   current_price = latest market price from price_feed
         ii.  value = current_price × quantity
         iii. costBasis = purchase_price × quantity
         iv.  unrealizedPL = value - costBasis
         v.   yield = s.dividend_yield (or null for non-dividend securities)

4. COMPUTE total portfolio value:
   4a. totalValue = SUM(holdings, value)

5. COMPUTE weight per holding:
   5a. FOR each holding IN holdings:
         i.   weight = (holding.value / totalValue) × 100

6. COMPUTE portfolio totals:
   6a. totalCostBasis = SUM(holdings, costBasis)

7. MAP to PortfolioHoldings:
   7a. items = holdings.map(h => {
           securityId: h.security_id,
           name: h.name || h.ticker,
           value: computed,
           weight: computed,
           costBasis: computed,
           unrealizedPL: computed,
           yield: h.dividend_yield,
           maturityDate: h.maturity_date
       })
   7b. Sort items by value DESC

8. RETURN PortfolioHoldings { items, totalValue, totalCostBasis }
```

## Edge Cases

| Case | Handling |
|---|---|
| No holdings | items = [], totalValue = 0, totalCostBasis = 0 |
| Security with no market price | value = null, weight = 0 |
| Fixed income with no maturity | maturityDate = null |
| Empty portfolio | items = [], totals = 0 |
| Weight sum != 100% due to rounding | Normalize display to 100% |

## Invariants

```
INV-001: totalValue = SUM(items.value)
INV-002: totalCostBasis = SUM(items.costBasis)
INV-003: weight = (value / totalValue) × 100
INV-004: unrealizedPL = value - costBasis (per item)
INV-005: SUM(items.weight) ≈ 100% (allow for rounding)
```

## Data Lineage

```
Input:  CAS-102 portfolio selection
Source: portfolio_holdings + securities + market_price_feed
Output: PortfolioHoldings → CAS-102 holdings table + pie chart
```
