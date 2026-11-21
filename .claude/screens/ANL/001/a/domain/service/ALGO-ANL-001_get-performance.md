# ALGO-ANL-001 — getPerformance

**Service:** AnalyticsService
**File:** domain/service/ALGO-ANL-001_get-performance.md
**Screen:** ANL-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down / URL | required, UUID format |
| period | PeriodOption | periodBtn (1W/1M/3M/6M/1Y/3Y/ALL) | default '1Y' |

## Output

```typescript
interface PerformanceMetrics {
    portfolioId: string;
    period: PeriodOption;
    alpha: number;             // Jensen's alpha (%)
    beta: number;              // Market sensitivity (dimensionless)
    totalReturn: number;       // Cumulative since inception (%)
    ytdReturn: number;        // Year-to-date return (%)
    year1Return: number;      // Trailing 1Y return (%)
    year3Return: number;      // Trailing 3Y return (%)
    sharpeRatio: number;       // (Rp - Rf) / σp (annualized)
    benchmarkName: string;
    calculatedAt: string;      // ISO timestamp
    portfolioValues: number[]; // Time series of portfolio values
    benchmarkValues: number[]; // Time series of benchmark values
    dates: string[];           // ISO date labels
}
```

## Algorithm

```
FUNCTION getPerformance(input: PerformanceRequest): PerformanceMetrics

1. LOAD portfolio entity from PFL domain
   WHERE portfolioId = input.portfolioId
   ASSERT portfolio exists, ELSE throw NOT_FOUND

2. LOAD market index benchmark data
   FOR each date IN period range:
       benchmarkValues[] += indexValue(date)
   SET benchmarkName = "VN30 Index"  // or from config

3. COMPUTE portfolio values time series:
   FOR each holding IN portfolio.holdings:
       FOR each date IN period range:
           price = getSecurityPrice(holding.securityId, date)
           value += holding.quantity * price
       portfolioValues[] += value

4. FILTER values to period:
   4a. MAP period option to date range:
         1W → last 7 calendar days
         1M → last 30 calendar days
         3M → last 90 calendar days
         6M → last 180 calendar days
         1Y → last 365 calendar days
         3Y → last 1095 calendar days
         ALL → inception to today
   4b. TRIM portfolioValues, benchmarkValues, dates to period range

5. COMPUTE daily returns:
   FOR i = 1 TO portfolioValues.length - 1:
       portfolioReturns[i] = (portfolioValues[i] / portfolioValues[i-1]) - 1
   FOR i = 1 TO benchmarkValues.length - 1:
       benchmarkReturns[i] = (benchmarkValues[i] / benchmarkValues[i-1]) - 1

6. LOAD risk-free rate:
   riskFreeRate = getRiskFreeRate()  // 10Y govt bond annual rate
   Rf_daily = riskFreeRate / 252

7. COMPUTE beta (BR-ANL-002):
   beta = Covariance(portfolioReturns, benchmarkReturns) / Variance(benchmarkReturns)

8. COMPUTE alpha (BR-ANL-001):
   Rp = Mean(portfolioReturns) * 252          // annualized portfolio return
   Rm = Mean(benchmarkReturns) * 252        // annualized benchmark return
   alpha = Rp - (Rf_daily * 252 + beta * (Rm - Rf_daily * 252))

9. COMPUTE total return (BC-15):
   totalReturn = (portfolioValues[last] / portfolioValues[first] - 1) * 100

10. COMPUTE YTD return (BR-ANL-010):
    startOfYear = January 1 of current year
    ytdReturn = (portfolioValues[current] / portfolioValues[startOfYear] - 1) * 100

11. COMPUTE year1Return:
    year1Return = (portfolioValues[current] / portfolioValues[1Y_ago] - 1) * 100

12. COMPUTE year3Return:
    year3Return = (portfolioValues[current] / portfolioValues[3Y_ago] - 1) * 100

13. COMPUTE sharpe ratio (BR-ANL-003):
    σp = StdDev(portfolioReturns) * sqrt(252)
    sharpeRatio = (Rp - riskFreeRate) / σp

14. SET calculatedAt = now()
15. RETURN PerformanceMetrics
```

## Edge Cases

| Case | Handling |
|---|---|
| Insufficient data (< 30 observations) | Return partial metrics, set .calculatedAt = null, include warning flag |
| Zero volatility (σp = 0) | sharpeRatio = null, no alpha/beta computed |
| Negative portfolio return | alpha, totalReturn, ytdReturn, year1Return, year3Return are negative (valid) |
| Convergence failure (NaN/Inf) | Return null for affected metric, include error flag |
| Period = ALL with no inception data | Default to 1Y |
| Benchmark data gap | Interpolate missing benchmark values linearly |
| Portfolio holdings changed within period | Use current holdings, note as disclaimer |

## Invariants

```
INV-001: portfolioValues.length = benchmarkValues.length = dates.length
INV-002: beta >= 0 (dimensionless sensitivity, can be negative in bear markets but rare)
INV-003: 0 <= portfolioValues[i] (no negative prices)
INV-004: dates[i] is strictly ascending
INV-005: totalReturn = (last/first - 1) * 100  (always)
```

## Data Lineage

```
Input:  PFL-001 → portfolioId, holdings
        User → period selection
Source: PFL domain (holdings) + SEC domain (security prices) + Market Index (benchmark)
Output: PerformanceMetrics → ANL-001 Performance tab + KPI strip
```
