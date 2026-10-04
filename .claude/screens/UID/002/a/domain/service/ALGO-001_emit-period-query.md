# ALGO-001 — emitPeriodQuery

**Service:** PeriodSelectorService
**File:** domain/service/ALGO-001_emit-period-query.md
**Screen:** UID-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| grain | 'M' \| 'Q' \| 'Y' | grainBtn click | required |
| mode | 'RANGE' \| 'YTD' \| 'QTD' \| 'MTD' \| 'CUSTOM' \| 'CAGR' | presetBtn click | required |
| fromPeriodId | string \| null | custom range / preset | required for CUSTOM |
| toPeriodId | string \| null | custom range / preset | required for CUSTOM |
| anchorPeriodId | string \| null | YTD/QTD/MTD preset | optional |
| scenario | 'ACTUAL' \| 'BUDGET' \| 'FORECAST' \| null | scenarioDropdown | optional, default 'ACTUAL' |
| compareEnabled | boolean | compareCheckbox toggle | default false |
| comparePeriodId | string \| null | compare dropdown | required if compareEnabled = true |

## Output

```typescript
interface PeriodQueryResponse {
    query: {
        grain: 'M' | 'Q' | 'Y';
        mode: 'RANGE' | 'YTD' | 'QTD' | 'MTD' | 'CUSTOM' | 'CAGR';
        fromPeriodId: string;
        toPeriodId: string;
        anchorPeriodId: string | null;
        scenario: 'ACTUAL' | 'BUDGET' | 'FORECAST';
        compareEnabled: boolean;
        comparePeriodId: string | null;
    };
    resolvedRanges: {
        label: string;
        fromPeriodId: string;
        toPeriodId: string;
    }[];
    isValid: boolean;
    validationErrors: {
        field: string;
        code: string;
        message: string;
        blocking: boolean;
    }[];
    presets: {
        id: string;
        label: string;
        grain: 'M' | 'Q' | 'Y';
        disabled: boolean;
        disabledReason: string | null;
    }[];
}
```

## Algorithm

```
FUNCTION emitPeriodQuery(input: EmitPeriodQueryInput): PeriodQueryResponse

1. VALIDATE grain compatibility with mode:
   1a. IF mode = 'CAGR' AND grain != 'Y'
         THEN ADD error: { field: 'grain', code: 'GRAIN_MISMATCH', message: "CAGR mode requires annual grain", blocking: true }
   1b. IF mode IN ('YTD', 'QTD', 'MTD') AND grain = 'Y'
         THEN ADD error: { field: 'grain', code: 'GRAIN_MISMATCH', message: "YTD/QTD/MTD require monthly or quarterly grain", blocking: true }

2. COMPUTE from/to from preset if mode != 'CUSTOM':
   2a. IF mode = 'YTD'
         THEN anchorPeriodId = current fiscal year start
         THEN fromPeriodId = fiscal year start
         THEN toPeriodId = current period
   2b. IF mode = 'QTD'
         THEN fromPeriodId = start of current quarter
         THEN toPeriodId = current period
   2c. IF mode = 'MTD'
         THEN fromPeriodId = start of current month
         THEN toPeriodId = current period
   2d. IF mode = 'RANGE'
         THEN fromPeriodId = user-selected range start
         THEN toPeriodId = user-selected range end

3. VALIDATE date range integrity:
   3a. IF mode = 'CUSTOM' AND (fromPeriodId IS NULL OR toPeriodId IS NULL)
         THEN ADD error: { field: 'customRange', code: 'MISSING_RANGE', message: "From and To period required", blocking: true }
   3b. IF mode = 'CUSTOM' AND fromPeriodId > toPeriodId
         THEN ADD error: { field: 'customRange', code: 'INVALID_RANGE', message: "From period must be before To period", blocking: true }
   3c. IF fromPeriodId and toPeriodId have DIFFERENT grain
         THEN ADD error: { field: 'grain', code: 'GRAIN_MISMATCH', message: "From/To periods must have same grain", blocking: true }

4. VALIDATE anchor period (YTD/QTD/MTD):
   4a. IF mode IN ('YTD', 'QTD', 'MTD') AND anchorPeriodId IS NULL
         THEN ADD warning: "Anchor period not set for {mode} mode"

5. VALIDATE compare period:
   5a. IF compareEnabled = true AND comparePeriodId IS NULL
         THEN ADD error: { field: 'comparePeriodId', code: 'MISSING_COMPARE', message: "Compare period required when compare is enabled", blocking: true }
   5b. IF comparePeriodId IS NOT NULL
         THEN VALIDATE comparePeriodId is in same grain as toPeriodId
         THEN VALIDATE comparePeriodId is within acceptable range of toPeriodId

6. GENERATE resolved ranges for chart axis:
   6a. resolvedRanges = []
   6b. GENERATE all period IDs from fromPeriodId to toPeriodId at specified grain
   6c. ADD to resolvedRanges with label = periodId

7. GENERATE available presets:
   7a. FOR each preset (YTD, QTD, MTD, 1Y, 3Y, 5Y):
       - CHECK isPresetAvailable(preset, grain, maxHistoryMonths)
       - IF available THEN disabled = false
       - ELSE disabled = true, disabledReason = "Khong du du lieu"

8. DETERMINE isValid:
   8a. isValid = true IF no blocking validation errors
   8b. isValid = false IF any blocking error exists

9. RETURN PeriodQueryResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Invalid grain/mode combination | Error with blocking = true |
| Future period selected | Allow; add warning "No data for future period" |
| Compare period outside main range | Error with blocking = true |
| No data for period | Valid query returned; parent screen handles empty data |
| Grain change resets presets | Per BR-UID2-001 |
| fromPeriodId > toPeriodId | Error with blocking = true |
| CAGR mode with non-yearly grain | Error with blocking = true |
| Missing compare period when enabled | Error with blocking = true |

## Invariants

```
INV-001: fromPeriodId <= toPeriodId when mode = 'CUSTOM' (enforced)
INV-002: Grain is always consistent across fromPeriodId and toPeriodId
INV-003: CAGR mode only works with grain = 'Y'
INV-004: YTD/QTD/MTD presets derive from/to from fiscal calendar
INV-005: comparePeriodId is always in the same grain as toPeriodId when set
INV-006: isValid = false iff blocking validation errors exist
```
