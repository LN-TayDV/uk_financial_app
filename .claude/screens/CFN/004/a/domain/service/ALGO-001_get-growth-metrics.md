# ALGO-001 — getGrowthMetrics

**Service:** GrowthAnalyticsService
**File:** domain/service/ALGO-001_get-growth-metrics.md
**Screen:** CFN-004

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periods | string[] | period range selector | required, 3-12 periods |

## Output

```typescript
interface GrowthMetrics {
    revenueGrowth: (number | null)[];   // YoY % per period
    profitGrowth: (number | null)[];    // YoY % per period
    assetGrowth: (number | null)[];
    equityGrowth: (number | null)[];
    cagr: {
        revenue: number;         // CAGR %
        profit: number;         // CAGR %
    };
    sustainableGrowthRate: number;  // SGR = ROE × retention ratio
    growthQuality: {
        consistencyScore: number;  // 0-100: how consistent is growth
        revenueVsProfitAlignment: number;  // correlation coefficient
    };
}
```

## Algorithm

```
FUNCTION getGrowthMetrics(input: { companyId, periods }): GrowthMetrics

1. VALIDATE inputs:
   1a. companyId, periods required
   1b. periods.length ∈ [3, 12]
   1c. periods sorted chronologically

2. LOAD BCTC for all periods:
   2a. FOR each periodId IN periods:
         SELECT revenue, net_income, total_assets, total_equity
         FROM income_statement + balance_sheet
         WHERE company_id = input.companyId AND period_id = periodId

3. COMPUTE YoY growth per metric:
   3a. revenueGrowth[i] = (revenue[i] - revenue[i-1]) / |revenue[i-1]| × 100
   3b. profitGrowth[i] = (net_income[i] - net_income[i-1]) / |net_income[i-1]| × 100
   3c. assetGrowth[i] = (assets[i] - assets[i-1]) / |assets[i-1]| × 100
   3d. equityGrowth[i] = (equity[i] - equity[i-1]) / |equity[i-1]| × 100
   3e. NOTE: First period has no YoY → null

4. COMPUTE CAGR:
   4a. CAGR_formula = (EndValue / BeginValue)^(1/years) - 1
   4b. years = (periods.length - 1) in period units
   4c. revenueCAGR = CAGR(revenue)
   4d. profitCAGR = CAGR(net_income)

5. COMPUTE sustainable growth rate (SGR):
   5a. ROE = net_income / total_equity (most recent period)
   5b. retentionRatio = 1 - (dividends_paid / net_income)
   5c. sgr = ROE × retentionRatio × 100

6. COMPUTE growth quality:
   6a. consistencyScore:
         i.   Compute stddev of revenueGrowth[]
         ii.  consistencyScore = 100 - (stddev × 10) capped at 0-100
         iii. Higher score = more consistent growth
   6b. revenueVsProfitAlignment:
         i.   Compute Pearson correlation coefficient between revenueGrowth[] and profitGrowth[]
         ii.  alignment = correlation × 100
         iii. High positive = aligned (good), negative = diverging (concern)

7. RETURN GrowthMetrics { revenueGrowth, profitGrowth, assetGrowth, equityGrowth, cagr, sustainableGrowthRate, growthQuality }
```

## Edge Cases

| Case | Handling |
|---|---|
| Prior period = 0 | Growth = null (cannot compute) |
| Negative base value | Growth = null (sign misleading) |
| < 3 periods for CAGR | ValidationError |
| Dividends = 0 | retentionRatio = 1 (100% retained) |
| Net income = 0 | profitCAGR = 0 |

## Invariants

```
INV-001: revenueGrowth[0] = null (no prior period)
INV-002: CAGR formula: (end/begin)^(1/n) - 1
INV-003: sustainableGrowthRate = ROE × retentionRatio × 100
INV-004: consistencyScore ∈ [0, 100]
INV-005: alignment ∈ [-100, 100]
```

## Data Lineage

```
Input:  CFN-004 screen / period range selector
Source: income_statement, balance_sheet (BCTC)
Output: GrowthMetrics → CFN-004 growth metrics table + trend charts
```
