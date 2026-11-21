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
    treynorRatio: number;       // Excess return / beta (nondiversifiable risk) [CC-ANL-001-01]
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

18. COMPUTE treynor ratio (BR-ANL-015, evidence BR-02-elton9-Treynor-001 [CC-ANL-001-01]):
    // Treynor = (E(Rp) - Rf) / beta — excess return per unit of nondiversifiable risk (beta).
    // Sharpe counterpart when risk is measured by beta instead of total std dev
    // (Elton/Gruber/Brown/Goetzmann 9th, Ch.26 p684). Uses step-9 beta + step-5 Rf_annual.
    IF beta = 0
      THEN treynorRatio = null
      ELSE treynorRatio = (meanReturn - Rf_annual) / beta

19. SET calculatedAt = now()
20. RETURN RiskMetrics
```

## Edge Cases

| Case | Handling |
|---|---|
| < 30 daily observations | Throw INSUFFICIENT_DATA, return partial with nulls |
| All positive returns (no downside) | sortinoRatio = null (infinite), no cvar computation needed |
| Zero volatility (σ = 0) | sharpeRatio = null, sortinoRatio = null, alpha = meanReturn - Rf |
| Zero beta (β = 0) | treynorRatio = null (division by zero); note edge case [CC-ANL-001-01] |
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
INV-006: sharpeRatio, sortinoRatio, and treynorRatio are unitless ratios [CC-ANL-001-01]
```

## Data Lineage

```
Input:  PFL-001 → portfolioId, holdings
        SEC domain → security prices (252+ days)
        Market Index → benchmark returns
Output: RiskMetrics → ANL-001 Risk tab + KPI strip
```

## Book Evidence Trace (validation only, no logic change) [CC-ANL-001-02] [CC-ANL-001-05]

- **Empirical (nonparametric) VaR/CVaR** (steps 11–12: sorted returns → order-statistic quantile + tail mean):
  matches Tsay Ch.7 §7.4 "Quantile estimation provides a nonparametric approach to VaR calculation. It makes no
  specific distributional assumption … use empirical quantile directly; r(np) estimates the pth quantile, lower tail
  relevant for long positions" (book p298–299 / PDF p323–324) — evidence `BR-02-tsay-empVaR-001`. **MATCH.**
  (Tsay §7.2 RiskMetrics / GARCH parametric VaR remains the alternative; Finora keeps empirical — see
  `BR-02-tsay-GARCH-001`, NOT_APPLICABLE decision unchanged.)
- **Sortino / downside-risk family** (step 15: downside returns vs zero, downside std as risk):
  matches Elton 9th Ch.4 "Semivariance measures downside risk relative to a benchmark … other benchmarks,
  including a risk-free return or zero return. These generalized measures are referred to as lower partial
  moments" (PDF p62) — evidence `BR-02-elton9-SemiVar-001`. **MATCH** (Sortino = risk measured by downside
  deviation; zero-return benchmark is the documented choice in step 15 `r < 0`).
- **Maximum drawdown** (step 13 peak-to-trough): consistent with Chan Ch.8.2 max-drawdown constraint usage
  (existing registry record `BR-02-chan-ch08-Risk-002`, book p176–179). **MATCH.**
- **CVaR subadditivity** (steps 11–12, INV-004 `cvar_95 <= var_95`): matches Palomar §6.3.10 "the
  conditional value-at-risk (CVaR), also known as expected shortfall (ES), is defined as the expected value
  of the loss tail … the CVaR is subadditive, which means that the measure satisfies what is expected from
  diversification by merging portfolios" (evidence `BR-02-palomar-CVAR-001`, book p161 = PDF p177) — xác nhận
  **rationale chọn CVaR bên cạnh VaR** (book nêu rõ drawback của VaR: không subadditive). **MATCH.**
- **Information Ratio** (steps 16–17 `informationRatio = excessReturn/trackingError`, so với benchmark):
  matches Palomar §6.3.5 "the information ratio (IR) instead uses an arbitrary benchmark, for example the
  market index: IR = E(Rp − Rb)/Std(Rp − Rb)" (evidence `BR-02-palomar-IR-001`, book p159 = PDF p175) —
  phân biệt IR (so với benchmark) với Sharpe (so với risk-free). **MATCH** (nguồn độc lập thứ hai bên
  cạnh `BR-02-gt-IR-001` Grinold-Kahn).
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).
