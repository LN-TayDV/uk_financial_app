# ALGO-002 — getCAGRCalculation

**Service:** GrowthAnalyticsService
**File:** domain/service/ALGO-002_get-cagr-calculation.md
**Screen:** CFN-004

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| metric | string | metric selector | required, valid metric name |
| fromPeriodId | string | period selector | required |
| toPeriodId | string | period selector | required, must be after fromPeriodId |

## Output

```typescript
interface CAGRResult {
    metric: string;
    fromValue: number;           // VND
    toValue: number;             // VND
    periods: number;             // number of periods between
    cagr: number;                // compound annual growth rate %
    formula: string;             // human-readable: "(end/begin)^(1/n) - 1"
    annualized: number;          // annualized value in base units (e.g., VND/year)
}
```

## Algorithm

```
FUNCTION getCAGRCalculation(input: { companyId, metric, fromPeriodId, toPeriodId }): CAGRResult

1. VALIDATE inputs:
   1a. All fields required
   1b. fromPeriodId must be before toPeriodId chronologically
   1c. metric must be a valid BCTC metric:
         validMetrics = [
           "revenue", "net_income", "ebit", "total_assets",
           "total_equity", "operating_cash_flow", "gross_profit"
         ]

2. DETERMINE period granularity:
   2a. Determine if periods are monthly, quarterly, or annual
   2b. Compute periodCount:
         IF quarterly: number of quarters between from and to
         IF annual: number of years between from and to
         IF monthly: number of months between from and to

3. LOAD from value:
   3a. SELECT value FROM bctc_data
         WHERE company_id = input.companyId
           AND period_id = input.fromPeriodId
           AND metric = input.metric
   3b. fromValue = result.value

4. LOAD to value:
   4a. SELECT value FROM bctc_data
         WHERE company_id = input.companyId
           AND period_id = input.toPeriodId
           AND metric = input.metric
   4b. toValue = result.value

5. VALIDATE values:
   5a. IF fromValue <= 0 THEN throw ValidationError("fromValue must be > 0 for CAGR")
   5b. IF toValue IS NULL THEN throw ValidationError("Data not available for toPeriodId")
   5c. IF fromValue IS NULL THEN throw ValidationError("Data not available for fromPeriodId")

6. COMPUTE CAGR:
   6a. periodCount = number of periods between from and to
   6b. cagr = (toValue / fromValue)^(1 / periodCount) - 1
   6c. Convert to percentage: cagr_pct = cagr × 100

7. BUILD formula trace:
   7a. formula = "CAGR = (${toValue} / ${fromValue})^(1/${periodCount}) - 1 = ${cagr_pct.toFixed(2)}%"
   7b. Annualized (for non-annual periods):
         IF monthly: annualize = (1 + cagr)^12 - 1
         IF quarterly: annualize = (1 + cagr)^4 - 1

8. RETURN CAGRResult { metric, fromValue, toValue, periods: periodCount, cagr: cagr_pct, formula, annualized }
```

## Edge Cases

| Case | Handling |
|---|---|
| fromValue = 0 or negative | ValidationError — cannot compute CAGR |
| Same period for from and to | ValidationError — need at least 2 periods |
| toValue = 0 | CAGR = -100% (complete loss) |
| CAGR is negative | Valid — shows declining metric |
| fromValue > toValue | Negative CAGR — declining growth |

## Invariants

```
INV-001: CAGR formula: (toValue / fromValue)^(1/periodCount) - 1
INV-002: periods = number of period transitions between from and to
INV-003: fromValue > 0 (required for log-based calculation)
INV-004: annualized converts non-annual periods to annual equivalent
INV-005: cagr expressed as percentage (×100)
```

## Data Lineage

```
Input:  CFN-004 CAGR calculator / metric + period selectors
Source: bctc_data (BCTC data layer)
Output: CAGRResult → CFN-004 CAGR display + formula trace
```
