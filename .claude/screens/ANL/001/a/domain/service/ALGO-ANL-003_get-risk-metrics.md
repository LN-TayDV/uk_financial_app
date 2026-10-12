# ALGO-ANL-003 — getRiskMetrics

**Service:** AnalyticsService
**File:** domain/service/ALGO-ANL-003_get-risk-metrics.md
**Screen:** ANL-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down / URL | required, UUID format |
| confidenceLevel | number | config (risk settings) | default 0.95, range [0.90, 0.99] |

## Output

```typescript
interface RiskMetrics {
    portfolioId: string;
    confidenceLevel: number;
    volatility: number;         // Annualized std dev (%)
    beta: number;               // Market sensitivity (dimensionless)
    alpha: number;              // Jensen's alpha (%)
    sharpeRatio: number;        // Risk-adjusted return
    maxDrawdown: number;        // Peak-to-trough (%)
    var_95: number;             // VaR 95% (%)
    var_99: number;             // VaR 99% (%)
    cvar_95: number;            // CVaR 95 (%)
    sortinoRatio: number;       // Downside risk-adjusted return
    trackingError: number;      // vs benchmark (%)
    informationRatio: number;
    calculatedAt: string;       // ISO timestamp
}
```

## Algorithm

```
FUNCTION getRiskMetrics(input: RiskRequest): RiskMetrics

1. LOAD portfolio holdings from PFL domain
   WHERE portfolioId = input.portfolioId
   ASSERT portfolio exists, ELSE throw NOT_FOUND

2. LOAD price series (252+ days of daily prices for each holding)

3. COMPUTE daily portfolio returns:
   FOR i = 1 TO priceData.length - 1:
       portValue[i] = SUM(holding.quantity * price[holding, i])
       portValue[i-1] = SUM(holding.quantity * price[holding, i-1])
       portfolioReturns[i] = (portValue[i] / portValue[i-1]) - 1

4. LOAD benchmark returns (market index, same dates)
   FOR i = 1 TO benchmarkPrices.length - 1:
       benchmarkReturns[i] = (benchmarkPrices[i] / benchmarkPrices[i-1]) - 1

5. LOAD risk-free rate:
   Rf_annual = getRiskFreeRate()  // 10Y govt bond annual rate
   Rf_daily = Rf_annual / 252

6. ASSERT portfolioReturns.length >= 30, ELSE throw INSUFFICIENT_DATA
   // BR-ANL-014: minimum 30 daily return observations

7. COMPUTE mean return:
   meanReturn = Mean(portfolioReturns) * 252  // annualized

8. COMPUTE volatility (BR-ANL-009):
   σ_daily = StdDev(portfolioReturns)
   volatility = σ_daily * sqrt(252) * 100

9. COMPUTE beta (BR-ANL-002):
   beta = Covariance(portfolioReturns, benchmarkReturns) / Variance(benchmarkReturns)

10. COMPUTE alpha (BR-ANL-001):
    Rm_annual = Mean(benchmarkReturns) * 252
    alpha = meanReturn - (Rf_annual + beta * (Rm_annual - Rf_annual))

11. COMPUTE VaR at 95% and 99% (BR-ANL-004):
    sortedReturns = SortAscending(portfolioReturns)
    varIndex_95 = floor(0.05 * sortedReturns.length)
    varIndex_99 = floor(0.01 * sortedReturns.length)
    var_95 = sortedReturns[varIndex_95] * 100
    var_99 = sortedReturns[varIndex_99] * 100

12. COMPUTE CVaR 95% (BR-ANL-005):
    cvarReturns = [r FOR r IN portfolioReturns WHERE r <= var_95/100]
    cvar_95 = Mean(cvarReturns) * 100

13. COMPUTE max drawdown (BR-ANL-006):
    peak = portfolioValues[0]
    maxDD = 0
    FOR i = 0 TO portfolioValues.length - 1:
        IF portfolioValues[i] > peak
          THEN peak = portfolioValues[i]
        dd = (peak - portfolioValues[i]) / peak
        IF dd > maxDD
          THEN maxDD = dd
    maxDrawdown = maxDD * 100

14. COMPUTE sharpe ratio (BR-ANL-003):
    sharpeRatio = (meanReturn - Rf_annual) / volatility

15. COMPUTE sortino ratio:
    downsideReturns = [r FOR r IN portfolioReturns WHERE r < 0]
    IF downsideReturns.length = 0
      THEN sortinoRatio = null  // no downside = infinite sortino
      ELSE
        downsideStd = StdDev(downsideReturns)
        sortinoRatio = (meanReturn - Rf_annual) / (downsideStd * sqrt(252))

16. COMPUTE tracking error:
    activeReturns = [portfolioReturns[i] - benchmarkReturns[i] FOR i]
    σ_active = StdDev(activeReturns)
    trackingError = σ_active * sqrt(252) * 100

17. COMPUTE information ratio:
    excessReturn = meanReturn - Mean(benchmarkReturns) * 252
    informationRatio = excessReturn / trackingError

18. SET calculatedAt = now()
19. RETURN RiskMetrics
```

## Edge Cases

| Case | Handling |
|---|---|
| < 30 daily observations | Throw INSUFFICIENT_DATA, return partial with nulls |
| All positive returns (no downside) | sortinoRatio = null (infinite), no cvar computation needed |
| Zero volatility (σ = 0) | sharpeRatio = null, sortinoRatio = null, alpha = meanReturn - Rf |
| NaN/Inf from zero variance | Return null for affected metric |
| confidenceLevel = 0.95 (default) | var_95 and cvar_95 computed |
| confidenceLevel = 0.99 | var_99 and cvar_99 computed (already always computed) |
| Negative mean return | sharpeRatio may be negative (valid) |

## Invariants

```
INV-001: volatility >= 0  (always, std dev is non-negative)
INV-002: var_99 <= var_95  (99% VaR is more extreme than 95%)
INV-003: maxDrawdown >= 0  (always)
INV-004: cvar_95 <= var_95  (CVaR is the mean of worst 5%, worse than VaR)
INV-005: |beta| >= 0  (can be negative for inverse ETFs)
INV-006: sharpeRatio and sortinoRatio are unitless ratios
```

## Data Lineage

```
Input:  PFL-001 → portfolioId, holdings
        SEC domain → security prices (252+ days)
        Market Index → benchmark returns
Output: RiskMetrics → ANL-001 Risk tab + KPI strip
```
