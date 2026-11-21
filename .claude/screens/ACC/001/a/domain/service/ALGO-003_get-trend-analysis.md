# ALGO-003 — getTrendAnalysis

**Service:** CashFlowAnalysisService
**File:** domain/service/ALGO-003_get-trend-analysis.md
**Screen:** ACC-001 — trendTab (Xu huong)

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| accountId | string | HOM-001 / URL | required |
| period | ReportingPeriod | HOM-001 / default Q3-2026 | required |

## Output

```typescript
interface CashTrendVM {
    period: ReportingPeriod;
    safetyThreshold: MonetaryAmount; // 120 ty
    breachDate: string | null;
    points: TrendPoint[];
    summary: {
        avgDailyInflow: MonetaryAmount;
        avgDailyOutflow: MonetaryAmount;
        peakInflow: MonetaryAmount;
        peakOutflow: MonetaryAmount;
        avgBalance: MonetaryAmount;
    };
}

interface TrendPoint {
    date: string;           // ISO date
    inflow: MonetaryAmount;  // daily inflow amount
    outflow: MonetaryAmount; // daily outflow amount
    cumulative: MonetaryAmount; // running total
    threshold: MonetaryAmount; // 120 ty (constant)
    isBreachDate: boolean;
    breachDepth: MonetaryAmount | null; // how much below threshold
}
```

## Algorithm

```
FUNCTION getTrendAnalysis(input): CashTrendVM

1. LOAD movements from LOCKED_V2
   WHERE accountId = input.accountId AND period matches

2. AGGREGATE by date:
   FOR EACH unique date IN movements:
     inflow = SUM(amount WHERE type = INFLOW AND date = this date)
     outflow = SUM(amount WHERE type = OUTFLOW AND date = this date)
     Add TrendPoint

3. COMPUTE cumulative for each date (chronological):
   runningTotal = 0
   breachDate = null
   FOR EACH point IN chronological order:
     runningTotal += point.inflow - point.outflow
     point.cumulative = runningTotal
     point.threshold = 120 ty
     IF runningTotal < 120 ty AND breachDate = null
       THEN point.isBreachDate = true
            point.breachDepth = 120 ty - runningTotal
            breachDate = point.date
            ELSE point.isBreachDate = false
                 point.breachDepth = null

4. COMPUTE summary statistics:
   avgDailyInflow = SUM(inflow) / COUNT(days)
   avgDailyOutflow = SUM(outflow) / COUNT(days)
   peakInflow = MAX(inflow)
   peakOutflow = MAX(outflow)
   avgBalance = AVG(cumulative)

5. RETURN CashTrendVM
```

## Edge Cases

| Case | Handling |
|---|---|
| No movements | points = [], breachDate = null, summary = zeros |
| Breach at day 1 | breachDate = first date, breachDepth = max |
| Multiple breach days | Only first breach date is marked; subsequent days are NOT breachDate |
| No breach | breachDate = null, all isBreachDate = false |

## Invariants

```
INV-001: points always sorted by date ASC
INV-002: breachDate = FIRST date where cumulative < 120 ty
INV-003: breachDepth = 120 ty - cumulative (only when isBreachDate = true)
INV-004: cumulative[last] = netFlow from ALGO-001
```
