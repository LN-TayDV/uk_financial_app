# ALGO-001 — getProfitabilityAnalysis

**Service:** CFOAnalyticsService
**File:** domain/service/ALGO-001_get-profitability-analysis.md
**Screen:** CFN-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |
| comparisonPeriodId | string \| null | comparison selector | optional |

## Output

```typescript
interface ProfitabilityAnalysis {
    metrics: {
        margin: MarginMetrics;
        turnover: TurnoverMetrics;
        leverage: LeverageMetrics;
        roe: ROEMetrics;
    };
    periodValues: Record<string, number>;
    comparisonValues: Record<string, number>;
    delta: Record<string, number>;
    waterfallItems: WaterfallItem[];
}

interface MarginMetrics {
    grossMargin: number;       // (Revenue - COGS) / Revenue
    operatingMargin: number;  // EBIT / Revenue
    netMargin: number;       // Net Income / Revenue
    ebitMargin: number;       // EBIT / Revenue
}
```

## Algorithm

```
FUNCTION getProfitabilityAnalysis(input: { companyId, periodId, comparisonPeriodId? }): ProfitabilityAnalysis

1. VALIDATE inputs:
   1a. companyId, periodId required
   1b. comparisonPeriodId optional

2. LOAD BCTC for periodId:
   2a. SELECT * FROM income_statement WHERE period_id = input.periodId
   2b. SELECT * FROM balance_sheet WHERE period_id = input.periodId
   2c. Extract: revenue, cogs, ebit, net_income, interest_expense, equity

3. COMPUTE margin metrics (DuPont analysis):
   3a. grossMargin = (revenue - cogs) / revenue
   3b. operatingMargin = ebit / revenue
   3c. netMargin = net_income / revenue
   3d. ebitMargin = ebit / revenue

4. COMPUTE turnover metrics:
   4a. assetTurnover = revenue / total_assets
   4b. equityTurnover = revenue / equity

5. COMPUTE leverage metrics:
   5a. financialLeverage = total_assets / equity (equity multiplier)
   5b. debtRatio = total_debt / total_assets

6. COMPUTE ROE (DuPont decomposition):
   6a. ROE = netMargin × assetTurnover × financialLeverage
   6b. TaxBurden = net_income / ebit
   6c. InterestBurden = ebit / ebt
   6d. OperatingMargin = ebit / revenue

7. IF comparisonPeriodId provided:
   7a. Load BCTC for comparisonPeriodId
   7b. Recompute all metrics for comparison period
   7c. delta = periodValues - comparisonValues

8. BUILD waterfall decomposition:
   8a. Start: comparisonPeriod netIncome (or 0 if no comparison)
   8b. Add: revenue variance
   8c. Add: COGS variance
   8d. Add: operating expense variance
   8e. Add: interest expense variance
   8f. Add: tax expense variance
   8g. End: current period netIncome
   8h. Each item: { label, value, impact: positive/negative }

9. RETURN ProfitabilityAnalysis { metrics, periodValues, comparisonValues, delta, waterfallItems }
```

## Edge Cases

| Case | Handling |
|---|---|
| No comparison period | comparisonValues = null, delta = null |
| Revenue = 0 | Margins = null (cannot divide by zero) |
| Total assets = 0 | Turnover = null |
| Equity = 0 | ROE = null, financialLeverage = Infinity |

## Invariants

```
INV-001: grossMargin = (revenue - cogs) / revenue
INV-002: netMargin = net_income / revenue
INV-003: ROE = netMargin × assetTurnover × financialLeverage (DuPont)
INV-004: delta = periodValues - comparisonValues (when comparison provided)
```

## Data Lineage

```
Input:  CFN-002 screen / period selector
Source: income_statement, balance_sheet (BCTC)
Output: ProfitabilityAnalysis → CFN-002 metrics table + waterfall chart
```
