# ALGO-002 — validatePeriodRange

**Service:** PeriodSelectorService
**File:** domain/service/ALGO-002_validate-period-range.md
**Screen:** UID-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| fromPeriodId | string | fromPeriodId dropdown | required |
| toPeriodId | string | toPeriodId dropdown | required |
| allowedGrains | 'M' \| 'Q' \| 'Y' \| null | parent screen constraint | optional |
| maxRange | number \| null | max periods allowed | optional |

## Output

```typescript
interface PeriodValidationResponse {
    isValid: boolean;
    errors: {
        field: string;
        code: string;
        message: string;
    }[];
    warnings: {
        field: string;
        code: string;
        message: string;
    }[];
    availablePeriods: {
        periodId: string;
        label: string;
        grain: 'M' | 'Q' | 'Y';
        isCurrent: boolean;
        hasData: boolean;
    }[];
    recommendedGrain: 'M' | 'Q' | 'Y';
    rangeSpan: number;            // number of periods in range
}
```

## Algorithm

```
FUNCTION validatePeriodRange(input: ValidatePeriodRangeInput): PeriodValidationResponse

1. VALIDATE period existence:
   1a. LOAD period spine from analyticCalendar (SET-SYS-05)
   1b. IF fromPeriodId NOT IN period spine
         THEN ADD error: { field: 'fromPeriodId', code: 'INVALID_PERIOD', message: "Invalid from period" }
   1c. IF toPeriodId NOT IN period spine
         THEN ADD error: { field: 'toPeriodId', code: 'INVALID_PERIOD', message: "Invalid to period" }

2. VALIDATE from < to:
   2a. IF fromPeriodId >= toPeriodId (chronological order)
         THEN ADD error: { field: 'fromPeriodId', code: 'INVALID_ORDER', message: "From period must be before To period" }

3. VALIDATE grain consistency:
   3a. EXTRACT grain from fromPeriodId format:
         - "2026-01" → 'M'
         - "2026-Q1" → 'Q'
         - "2026" → 'Y'
   3b. EXTRACT grain from toPeriodId
   3c. IF fromGrain != toGrain
         THEN ADD error: { field: 'grain', code: 'GRAIN_MISMATCH', message: "From and To periods must have same grain" }

4. VALIDATE grain against allowedGrains:
   4a. IF input.allowedGrains IS NOT NULL
         AND fromGrain NOT IN allowedGrains
         THEN ADD error: { field: 'grain', code: 'GRAIN_NOT_ALLOWED', message: "Grain not allowed for this screen" }

5. VALIDATE range length:
   5a. COMPUTE rangeSpan = COUNT(periods from fromPeriodId to toPeriodId at fromGrain)
   5b. IF input.maxRange IS NOT NULL AND rangeSpan > input.maxRange
         THEN ADD error: { field: 'range', code: 'RANGE_TOO_WIDE', message: "Range exceeds maximum of {maxRange} periods" }
   5c. IF rangeSpan > 60  // ~5 years monthly
         THEN ADD warning: { field: 'range', code: 'WIDE_RANGE', message: "Wide range may affect performance" }

6. CHECK for sparse periods (gaps in calendar):
   6a. FOR each period in range:
         - CHECK if hasData = true in data availability
   6b. IF > 20% of periods have no data
         THEN ADD warning: { field: 'range', code: 'SPARSE_DATA', message: "Many periods in range have no data" }

7. RECOMMEND optimal grain:
   7a. IF rangeSpan <= 4
         THEN recommendedGrain = 'M'
   7b. IF rangeSpan > 4 AND rangeSpan <= 20
         THEN recommendedGrain = 'Q'
   7c. IF rangeSpan > 20
         THEN recommendedGrain = 'Y'
   7d. IF recommendedGrain != current grain AND rangeSpan > 4
         THEN ADD warning: { field: 'grain', code: 'SUBOPTIMAL_GRAIN', message: "Consider using {recommendedGrain} grain for better performance" }

8. BUILD availablePeriods list:
   8a. FOR each period in period spine:
         - periodId, label, grain, isCurrent, hasData
   8b. FILTER to only periods within validated range ± 6 periods context

9. DETERMINE isValid:
   9a. isValid = true IF errors = [] (warnings allowed)
   9b. isValid = false IF errors.length > 0

10. RETURN PeriodValidationResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Periods not consecutive | Error: "Invalid period sequence" |
| No data in range | Warning only; isValid still true |
| Range too large | Error with blocking |
| Period outside calendar spine | Error: "Period does not exist in calendar" |
| fromGrain != toGrain | Error: "Grain mismatch between from and to" |
| All periods have data | No warnings |
| Future periods in range | Allow; hasData = false; warning if > 1 future period |
| Suboptimal grain selected | Warning with recommendation |

## Invariants

```
INV-001: rangeSpan = COUNT(periods) = toPeriodId - fromPeriodId + 1
INV-002: isValid = false iff errors.length > 0 (warnings don't block)
INV-003: recommendedGrain is determined solely by rangeSpan
INV-004: availablePeriods includes only periods within the calendar spine
INV-005: fromGrain must equal toGrain (enforced)
INV-006: rangeSpan >= 1 (at minimum, from = to is valid)
```
