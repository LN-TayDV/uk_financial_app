# ALGO-001 — getInvestmentPortfolios

**Service:** InvestmentPortfolioService
**File:** domain/service/ALGO-001_get-investment-portfolios.md
**Screen:** CAS-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |

## Output

```typescript
interface InvestmentPortfolios {
    items: PortfolioItem[];
    summary: {
        totalValue: number;        // VND
        totalCostBasis: number;  // VND
        totalUnrealizedPL: number; // VND
    };
}

interface PortfolioItem {
    id: string;                   // UUID
    name: string;                 // portfolio name
    type: string;               // 'EQUITY' | 'FIXED_INCOME' | 'ALTERNATIVE' | 'MONEY_MARKET'
    totalValue: number;          // current market value (VND)
    costBasis: number;          // total cost basis (VND)
    unrealizedPL: number;       // totalValue - costBasis (VND)
    inceptionDate: string;       // ISO date
    strategy: string;           // e.g. "Income", "Growth", "Balanced"
}
```

## Algorithm

```
FUNCTION getInvestmentPortfolios(input: { companyId }): InvestmentPortfolios

1. VALIDATE input:
   1a. companyId required

2. LOAD investment portfolios:
   2a. SELECT * FROM investment_portfolios
         WHERE company_id = input.companyId
         ORDER BY name ASC
   2b. portfolios = map to raw records

3. COMPUTE portfolio values:
   3a. FOR each portfolio IN portfolios:
         i.   Load holdings: SELECT * FROM portfolio_holdings WHERE portfolio_id = portfolio.id
         ii.  totalValue = SUM(holdings, current_price × quantity)
         iii. costBasis = SUM(holdings, purchase_price × quantity)
         iv.  unrealizedPL = totalValue - costBasis

4. MAP to PortfolioItem:
   4a. items = portfolios.map(p => {
           id: p.id,
           name: p.name,
           type: p.type,
           totalValue: computed,
           costBasis: computed,
           unrealizedPL: computed,
           inceptionDate: p.inception_date,
           strategy: p.strategy
       })

5. AGGREGATE summary:
   5a. totalValue = SUM(items, totalValue)
   5b. totalCostBasis = SUM(items, costBasis)
   5c. totalUnrealizedPL = totalValue - totalCostBasis

6. RETURN InvestmentPortfolios { items, summary }
```

## Edge Cases

| Case | Handling |
|---|---|
| No portfolios | items = [], summary all zeros |
| Portfolio with no holdings | totalValue = 0, costBasis = 0, unrealizedPL = 0 |
| All holdings at loss | unrealizedPL negative — shown as red in UI |
| All holdings at gain | unrealizedPL positive — shown as green |

## Invariants

```
INV-001: totalValue = SUM(items.totalValue)
INV-002: totalCostBasis = SUM(items.costBasis)
INV-003: totalUnrealizedPL = totalValue - totalCostBasis
INV-004: unrealizedPL = totalValue - costBasis (per item)
```

## Data Lineage

```
Input:  CAS-102 screen load
Source: investment_portfolios + portfolio_holdings + market_prices
Output: InvestmentPortfolios → CAS-102 portfolio list + summary
```
