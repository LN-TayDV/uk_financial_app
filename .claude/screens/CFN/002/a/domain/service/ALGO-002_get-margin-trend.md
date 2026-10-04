# ALGO-002 — getMarginTrend

**Service:** CFOAnalyticsService
**File:** domain/service/ALGO-002_get-margin-trend.md
**Screen:** CFN-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periods | string[] | period range selector | required, 2-12 periods |

## Output

```typescript
interface MarginTrend {
    periods: string[];           // period IDs in order
    grossMargin: (number | null)[];
    operatingMargin: (number | null)[];
    netMargin: (number | null)[];
    ebitMargin: (number | null)[];
    industryBenchmark: {
        grossMargin: number;
        operatingMargin: number;
        netMargin: number;
    };
}
```

## Algorithm

```
FUNCTION getMarginTrend(input: { companyId, periods }): MarginTrend

1. VALIDATE inputs:
   1a. companyId, periods required
   1b. periods.length ∈ [2, 12]
   1c. periods sorted in chronological order

2. LOAD BCTC for each period:
   2a. FOR each periodId IN periods:
         SELECT revenue, cogs, ebit, net_income
         FROM income_statement
         WHERE company_id = input.companyId AND period_id = periodId
   2b. results = map to array

3. COMPUTE margin ratios per period:
   3a. FOR each period IN results:
         i.   grossMargin = (revenue - cogs) / revenue
         ii.  operatingMargin = ebit / revenue
         iii. netMargin = net_income / revenue
         iv.  ebitMargin = ebit / revenue
         v.   If any component = 0 or null → margin = null

4. LOAD industry benchmark:
   4a. Load from SET-CFN-101 or a benchmark table:
         industryBenchmark = {
             grossMargin: industry_average_gross_margin,
             operatingMargin: industry_average_operating_margin,
             netMargin: industry_average_net_margin
         }
   4b. NOTE: These are reference values, not computed

5. BUILD arrays in period order:
   5a. periods = input.periods (chronological)
   5b. grossMargin = computed values in same order
   5c. operatingMargin = computed values
   5d. netMargin = computed values
   5e. ebitMargin = computed values

6. RETURN MarginTrend { periods, grossMargin, operatingMargin, netMargin, ebitMargin, industryBenchmark }
```

## Edge Cases

| Case | Handling |
|---|---|
| Revenue = 0 in a period | margin = null for that period |
| Period missing BCTC | margin = null for that period |
| < 2 periods | ValidationError |
| > 12 periods | ValidationError — too wide a range |

## Invariants

```
INV-001: periods.length = grossMargin.length = operatingMargin.length = netMargin.length = ebitMargin.length
INV-002: margin values ∈ [0, 1] or null
INV-003: periods sorted chronologically
INV-004: industryBenchmark is read-only reference data
```

## Data Lineage

```
Input:  CFN-002 margin trend selector
Source: income_statement (multiple periods), industry benchmark data
Output: MarginTrend → CFN-002 trend chart + industry comparison
```
