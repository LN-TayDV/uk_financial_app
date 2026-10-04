# ALGO-003 — getCashTrend

**Service:** HomeDecisionService
**File:** domain/service/ALGO-003_get-cash-trend.md
**Screen:** HOM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| periodId | string | HOM-001 period selector | required, format "YYYY-QN" |
| companyId | string | Current user session | required, UUID format |

## Output

```typescript
interface CashTrendResponse {
    portfolio: Array<{
        period: string;      // "Q3 2026"
        value: number;       // cash amount in billion
    }>;
    benchmark: Array<{
        period: string;
        value: number;
    }>;
    breachDate: string | null;  // ISO date when breach occurs
}
```

## Algorithm

```
FUNCTION getCashTrend(input: CashTrendRequest): CashTrendResponse

1. DETERMINE date range (12 months):
   endPeriod = input.periodId
   startPeriod = GET period 12 quarters before endPeriod

2. LOAD quarterly cash positions (12 periods):
   FOR each period IN [startPeriod ... endPeriod]:
       cashPos = CF_DATA.getCashPosition(period, companyId)
       portfolio[] += { period: period.label, value: cashPos.liquidityAmount }

3. LOAD industry benchmark data:
   industryCode = GET Company.industry FROM company entity
   FOR each period IN [startPeriod ... endPeriod]:
       benchmarkValue = GET IndustryBenchmark.cashAverage(industryCode, period)
       benchmark[] += { period: period.label, value: benchmarkValue }

4. CHECK for cash shortfall breach:
   IF cashShortfall exists for current period:
       breachDate = cashShortfall.breachDate
   ELSE:
       breachDate = null

5. FORMAT for ECharts consumption:
   // ECharts expects: xAxis data (periods), series data (values)
   xAxisLabels = [p.period FOR p IN portfolio]
   portfolioValues = [p.value FOR p IN portfolio]
   benchmarkValues = [b.value FOR b IN benchmark]

6. RETURN CashTrendResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No historical data for period | Return empty portfolio[], breachDate = null |
| No benchmark data for industry | benchmark[] = [], chart shows portfolio line only |
| Breach date outside 12-month range | breachDate still returned, chart marker at edge |
| Period = current (no future) | portfolio ends at current period |
| Single data point | chart shows single point, trend line not drawn |
| benchmark values all null | Return empty benchmark[] |

## Invariants

```
INV-001: portfolio.length = benchmark.length OR benchmark is empty
INV-002: portfolio[i].period = benchmark[i].period (aligned by period)
INV-003: breachDate = null OR breachDate is valid ISO date
INV-004: portfolio is ordered chronologically (oldest first)
```

## Data Lineage

```
Input:  HOM-001 → periodId, companyId
Source: CF-002 → cash position per quarter (12 months)
        Industry data → benchmark cash position
Output: CashTrendResponse → HOM-001 Cash Trend Chart (ECharts)
```
