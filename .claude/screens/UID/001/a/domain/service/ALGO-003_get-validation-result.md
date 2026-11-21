# ALGO-003 — getValidationResult

**Service:** AnalyticsIntelligenceService
**File:** domain/service/ALGO-003_get-validation-result.md
**Screen:** UID-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| kpiCode | string | KPI selector | required |
| periodId | string | period context | required |
| companyId | string | company selector | required |

## Output

```typescript
interface ValidationResultResponse {
    kpiCode: string;
    value: number | null;
    isValid: boolean;
    certificationId: string | null;
    certStatus: 'CERTIFIED' | 'PROVISIONAL' | 'UNCERTIFIED' | null;
    certDate: string | null;       // ISO date
    dataSources: {
        sourceId: string;
        sourceName: string;
        sourceType: string;       // 'BCTC' | 'MarketData' | 'Manual'
        dataDate: string | null;   // ISO date of underlying data
        completeness: number;      // 0-100 %
        lastUpdated: string;       // ISO timestamp
    }[];
    dataQualityScore: number;     // 0-100
    freshnessDays: number | null;  // today - dataDate
    alerts: {
        level: 'INFO' | 'WARNING' | 'ERROR';
        code: string;
        message: string;
    }[];
}
```

## Algorithm

```
FUNCTION getValidationResult(input: GetValidationResultInput): ValidationResultResponse

1. LOAD KPI value:
   1a. FETCH from AnalyticsRepository WHERE kpiCode = input.kpiCode
                                        AND periodId = input.periodId
                                        AND companyId = input.companyId
   1b. IF NOT FOUND
         THEN value = null; isValid = false
         THEN ADD alert: { level: 'ERROR', code: 'KPI_NOT_FOUND', message: "KPI value not found" }

2. VALIDATE certification status (GOV-001):
   2a. FETCH certification record WHERE periodId = input.periodId
   2b. IF certification found:
         certId = certification.id
         certStatus = 'CERTIFIED'
         certDate = certification.date
   2c. IF certification pending:
         certStatus = 'PROVISIONAL'
         certId = null
         certDate = null
   2d. IF no certification record:
         certStatus = 'UNCERTIFIED'
         certId = null
         certDate = null

3. CHECK data sources availability:
   3a. FOR each data source required by kpiCode:
       - FETCH data availability from source (BCTC / SEC / Manual)
       - IF source unavailable
           THEN ADD alert: { level: 'ERROR', code: 'SOURCE_UNAVAILABLE', message: "Data source unavailable: {source}" }
   3b. BUILD dataSources[] with availability info

4. COMPUTE dataQualityScore (0-100):
   4a. completenessScore = % of required data points that have values
   4b. consistencyScore = consistency check between sources (0-100)
   4c. dataQualityScore = (completenessScore × 0.6) + (consistencyScore × 0.4)
   4d. ROUND to nearest integer

5. COMPUTE freshnessDays:
   5a. dataDate = MAX(date across all data sources)
   5b. freshnessDays = TODAY - dataDate
   5c. IF dataDate is null THEN freshnessDays = null

6. GENERATE validation alerts:
   6a. IF dataQualityScore < 50
         THEN ADD alert: { level: 'WARNING', code: 'LOW_QUALITY', message: "Data quality score is low" }
   6b. IF freshnessDays > 90
         THEN ADD alert: { level: 'WARNING', code: 'STALE_DATA', message: "Data is older than 90 days" }
   6c. IF certStatus = 'UNCERTIFIED'
         THEN ADD alert: { level: 'INFO', code: 'UNCERTIFIED', message: "Period data is not yet certified" }
   6d. IF certStatus = 'PROVISIONAL'
         THEN ADD alert: { level: 'INFO', code: 'PROVISIONAL', message: "Period data is provisional" }
   6e. IF value is null
         THEN ADD alert: { level: 'ERROR', code: 'NO_VALUE', message: "KPI value not available" }

7. DETERMINE isValid:
   7a. isValid = TRUE if:
         - value is not null
         - AND certStatus = 'CERTIFIED'
         - AND dataQualityScore >= 50
         - AND alerts has no ERROR-level items
   7b. isValid = FALSE otherwise

8. RETURN ValidationResultResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| KPI not found | value = null, isValid = false, ERROR alert |
| Uncertified period | certStatus = 'UNCERTIFIED'; isValid may still be true with warning |
| Data quality poor (<50) | isValid = false, WARNING alert |
| Multiple conflicting sources | dataQualityScore reduced; alerts for inconsistency |
| Data date unknown | freshnessDays = null, no staleness alert |
| All sources unavailable | isValid = false, multiple ERROR alerts |
| Future period selected | value = null, alert "Future period has no data" |

## Invariants

```
INV-001: isValid = true only when value ≠ null AND certStatus = 'CERTIFIED' AND dataQualityScore ≥ 50 AND no ERROR alerts
INV-002: dataQualityScore is always 0-100 (always)
INV-003: freshnessDays >= 0 when dataDate is known (always)
INV-004: certStatus = 'CERTIFIED' implies certId ≠ null AND certDate ≠ null
INV-005: All ERROR-level alerts cause isValid = false
```
