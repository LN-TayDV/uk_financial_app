# ALGO-ANL-004 — comparePortfolios

**Service:** AnalyticsService
**File:** domain/service/ALGO-ANL-004_compare-portfolios.md
**Screen:** ANL-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioIds | string[] | PFL-001 multi-select / comparison feature | required, max 5, UUID format each |

## Output

```typescript
interface ComparisonReport {
    portfolios: PortfolioSummary[];
    metricsTable: MetricsComparisonRow[];
    rankings: RankingRow[];
    generatedAt: string;        // ISO timestamp
}

interface PortfolioSummary {
    portfolioId: string;
    portfolioName: string;
    totalValue: number;
    holdingCount: number;
}

interface MetricsComparisonRow {
    metric: string;             // e.g., "Total Return (%)", "Alpha (%)"
    values: { [portfolioId: string]: number | null };
    best: string;               // portfolioId with best value
    worst: string;              // portfolioId with worst value
}

interface RankingRow {
    metric: string;
    rank: { [portfolioId: string]: number };  // 1 = best
    bestPortfolioId: string;
}
```

## Algorithm

```
FUNCTION comparePortfolios(input: CompareRequest): ComparisonReport

1. ASSERT input.portfolioIds.length <= 5
   IF > 5, TRIM to first 5 and warn

2. LOAD all portfolios in parallel:
   FOR each portfolioId IN input.portfolioIds:
       portfolio = GET PortfolioAggregate FROM PFL domain
       totalValue = SUM(holding.marketValue FOR all holdings)
       holdingCount = COUNT(portfolio.holdings)
       APPEND to portfolios[]

3. CALL getPerformance for each portfolioId in parallel:
   FOR each portfolioId IN input.portfolioIds:
       perf = AnalyticsService.getPerformance(portfolioId, '1Y')
       APPEND to performanceResults[]

4. CALL getRiskMetrics for each portfolioId in parallel:
   FOR each portfolioId IN input.portfolioIds:
       risk = AnalyticsService.getRiskMetrics(portfolioId, 0.95)
       APPEND to riskResults[]

5. BUILD metricsTable:
   5a. FOR each portfolioId:
         row = {
           metric = "Total Return (%)",
           values[portfolioId] = perf.totalReturn,
           best = MAX(perf.totalReturn),
           worst = MIN(perf.totalReturn)
         }
   5b. ADD rows for: Alpha, Beta, Sharpe Ratio, Volatility,
         Max Drawdown, VaR 95%, YTD Return, Year1 Return

6. DETERMINE best/worst per metric:
   6a. Total Return, Alpha, Sharpe, YTD, Year1, Beta: higher = better
   6b. Volatility, Max Drawdown, VaR 95%: lower = better
   6c. FOR each metric:
         sorted = SortByValue(values, ascending=False)
         best = sorted[0].portfolioId
         worst = sorted[last].portfolioId

7. BUILD rankings:
   7a. FOR each metric IN metricsTable:
         rank = ASSIGN ranks 1..N by sorted value
         APPEND to rankings[]

8. SORT rankings by metric importance:
   Priority: Total Return > Alpha > Sharpe > Max Drawdown > Volatility > VaR

9. SET generatedAt = now()
10. RETURN ComparisonReport
```

## Edge Cases

| Case | Handling |
|---|---|
| portfolioIds = empty array | Return empty report with empty arrays |
| 1 portfolio only | metricsTable shows single column, rankings all = rank 1 |
| 2 portfolios | Full comparison, best/worst clearly defined |
| Missing performance data for one portfolio | Show null for that metric, exclude from ranking for that metric |
| Different currencies | Convert to reporting currency using exchange rate |
| Insufficient data for one portfolio | Show partial data, add warning flag |

## Invariants

```
INV-001: rankings.length = metricsTable.length
INV-002: For any metric, SUM(rank) = N*(N+1)/2 where N = portfolio count
INV-003: best != worst when portfolioIds.length >= 2
INV-004: All portfolioIds in metricsTable are from input.portfolioIds
```

## Data Lineage

```
Input:  PFL-001 → portfolioIds selection
        PFL domain → portfolio aggregates
        SEC domain → security prices
Output: ComparisonReport → ANL-001 comparison view
```
