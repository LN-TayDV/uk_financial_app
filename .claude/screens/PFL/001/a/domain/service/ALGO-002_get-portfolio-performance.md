# ALGO-002 — getPortfolioPerformance

**Service:** PortfolioService
**File:** domain/service/ALGO-002_get-portfolio-performance.md
**Screen:** PFL-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | Portfolio list / URL | required |
| period | '1M' \| '3M' \| '6M' \| '1Y' \| '3Y' \| 'ALL' | Period selector | required |

## Output

```typescript
interface PerformanceData {
    portfolioId: string;
    period: string;
    dates: string[];               // ISO dates
    portfolioValues: number[];      // NAV per date
    benchmarkValues: number[];      // Index values per date
    metrics: PerformanceMetrics;
}

interface PerformanceMetrics {
    periodReturn: number;           // percentage
    annualizedReturn: number;       // percentage
    volatility: number;             // annualised std dev
    sharpeRatio: number;
    maxDrawdown: number;           // percentage (negative)
    beta: number;
    alpha: number;                  // annualised
    benchmarkReturn: number;
}
```

## Algorithm

```
FUNCTION getPortfolioPerformance(input: PerformanceRequest): PerformanceData

1. DETERMINE date range from period:
   1M  → from = TODAY - 1 month
   3M  → from = TODAY - 3 months
   6M  → from = TODAY - 6 months
   1Y  → from = TODAY - 1 year
   3Y  → from = TODAY - 3 years
   ALL → from = portfolio inception date

2. LOAD portfolio NAV history:
   2a. Query NAV series WHERE portfolioId AND date BETWEEN from AND TODAY
   2b. Sort by date ASC
   2c. Extract dates[] and portfolioValues[]

3. LOAD benchmark series (VN-Index):
   3a. Query index series WHERE date BETWEEN from AND TODAY
   3b. Normalise to start at same base as portfolioValues

4. COMPUTE returns:
   4a. portfolioReturns = pctChange(portfolioValues)
   4b. benchmarkReturns = pctChange(benchmarkValues)

5. COMPUTE metrics:
   5a. periodReturn = (portfolioValues[-1] - portfolioValues[0]) / portfolioValues[0] * 100
   5b. annualizedReturn = (1 + periodReturn/100)^(1/years) - 1) * 100
   5c. volatility = stdDev(portfolioReturns) * sqrt(252) * 100
   5d. sharpeRatio = (annualizedReturn - riskFreeRate) / volatility
   5e. maxDrawdown = computeMaxDrawdown(portfolioValues) * 100
   5f. beta = Cov(portfolioReturns, benchmarkReturns) / Var(benchmarkReturns)
   5g. alpha = annualizedReturn - (riskFreeRate + beta * (benchmarkReturn - riskFreeRate))
   5h. benchmarkReturn = (benchmarkValues[-1] - benchmarkValues[0]) / benchmarkValues[0] * 100

6. RETURN PerformanceData
```

## Edge Cases

| Case | Handling |
|---|---|
| Portfolio < 30 days old | Cannot compute volatility; set volatility = null |
| period = 'ALL' with no NAV history | Throw error: "Insufficient data" |
| Missing benchmark data | benchmarkValues = [] (no beta/alpha) |
| Division by zero (all same price) | Return 0 for all metrics |
| Risk-free rate unavailable | Use 4.5% (Vietnam 1Y gov bond) |

## Invariants

```
INV-001: dates.length = portfolioValues.length
INV-002: portfolioValues and benchmarkValues aligned by date index
INV-003: maxDrawdown <= 0 (always negative or zero)
INV-004: All metrics are annualised where applicable (volatility, sharpe, alpha)
```

## Data Lineage

```
Input:  PFL-001 → portfolioId, period
Source: Portfolio NAV history, VN-Index price series
Output: PerformanceData → PFL-001 performance chart + metrics table
```
