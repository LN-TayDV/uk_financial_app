# ALGO-001 — getHomeDecisionCenter

**Service:** HomeDecisionService
**File:** domain/service/ALGO-001_get-home-decision-center.md
**Screen:** HOM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| periodId | string | HOM-001 period selector | required, format "YYYY-QN" or "YYYY-QN-F" |
| companyId | string | Current user session | required, UUID format |
| includeForecast | boolean | Period type (forecast flag) | default false |

## Output

```typescript
interface HomeDecisionCenterResponse {
    company: {
        companyId: string;
        name: string;
        displayName: string;
        industry: string;
    };
    currentPeriod: {
        label: string;           // "Q3 2026"
        fiscalQuarter: number;
        fiscalYear: number;
        startDate: string;       // ISO date
        endDate: string;         // ISO date
        isForecast: boolean;
    };
    certification: {
        status: 'certified' | 'stamped' | 'not_certified';
        certDate?: string;
    };
    cashPosition: {
        liquidityAmount: number;  // in billion
        currency: string;        // "VND"
        safetyThreshold: number; // in billion (120)
        isSafe: boolean;
    };
    cashShortfall: {
        shortfallAmount: number;  // in billion
        breachDate: string;       // ISO date
        scenario: string;        // "Đã khóa v2"
        cfLocked: boolean;
    } | null;
    kpis: Array<{
        id: string;
        label: string;
        value: string;
        detail: string;
        trend: number[];
        status: 'ok' | 'warn' | 'danger' | 'neutral';
        tooltip: string;
        domainField: string;
    }>;
    quarterlyMetrics: Array<{
        period: string;
        roePercentage: number;
        dsoDays: number;
        cccDays: number;
        cashAmount: number;
        isCurrent: boolean;
    }>;
    cashTrend: {
        portfolio: Array<{ period: string; value: number }>;
        benchmark: Array<{ period: string; value: number }>;
    };
    alerts: Array<{
        id: string;
        severity: 'critical' | 'warn' | 'info';
        title: string;
        detail: string;
        targetScreen: string;
        actionLabel: string;
    }>;
    shortcuts: Array<{
        id: string;
        label: string;
        icon: string;
        targetScreen: string;
    }>;
}
```

## Algorithm

```
FUNCTION getHomeDecisionCenter(input: HomeRequest): HomeDecisionCenterResponse

1. LOAD company entity
   WHERE companyId = input.companyId
   ASSERT company exists, ELSE throw NOT_FOUND

2. LOAD reporting period
   WHERE periodId = input.periodId
   ASSERT period exists, ELSE throw NOT_FOUND

3. CHECK certification status (BR-HOM-008):
   certification.status = GET CertificationStatus(periodId, companyId)
   IF certified THEN certification.certDate = certDate

4. COMPUTE cashPosition from CF-002:
   cashPosition.liquidityAmount = FormulaCatalog.calculateCashPosition(periodId, companyId)
   cashPosition.safetyThreshold = 120  // billion VND
   cashPosition.currency = "VND"
   cashPosition.isSafe = (cashPosition.liquidityAmount >= cashPosition.safetyThreshold)

5. COMPUTE cashShortfall:
   IF cashPosition.isSafe = false THEN:
       shortfallAmount = cashPosition.safetyThreshold - cashPosition.liquidityAmount
       breachDate = CALCULATE first date where cumulative < threshold (from CF-002)
       scenario = "Đã khóa v2"
       cfLocked = true  // from scenario analysis
       cashShortfall = { shortfallAmount, breachDate, scenario, cfLocked }
   ELSE:
       cashShortfall = null

6. COMPUTE kpis from CFO-001:
   6a. ratios = CFO_DATA.getFinancialRatios(periodId, companyId)
   6b. FOR each KPI domain field:
         kpi.id = domain field name
         kpi.label = localized label
         kpi.value = formatted value
         kpi.detail = status description
         kpi.trend = [q1, q2, q3, q4] from quarterlyMetrics
         kpi.status = EVALUATE business rule (ok/warn/danger)
         kpi.tooltip = explanation text
         kpi.domainField = domain field name

7. LOAD quarterlyMetrics (last 12 months):
   FOR each period IN last 12 periods:
       metric = GET FinancialPosition(period, companyId)
       quarterlyMetrics[] = {
         period: period.label,
         roePercentage: metric.roe,
         dsoDays: metric.dso,
         cccDays: metric.ccc,
         cashAmount: metric.cash,
         isCurrent: (period.id = input.periodId)
       }

8. COMPUTE cashTrend:
   FOR each period IN quarterlyMetrics:
       portfolio[] = { period: period.label, value: period.cashAmount }
   benchmark[] = GET industryBenchmarkCashTrend(companyId)
   IF cashShortfall != null
     THEN breachDate = cashShortfall.breachDate

9. GENERATE alerts from BR-HOM rules:
   alerts[] = HomeDecisionService.getAlerts(periodId, companyId)

10. BUILD shortcuts from screen registry:
    shortcuts[] = HomeDecisionService.getShortcuts()

11. RETURN HomeDecisionCenterResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No cash shortfall | cashShortfall = null, CTA banner hidden |
| No alerts (all rules pass) | alerts = [] empty array, empty panel shown |
| Stale data (> 3 days old) | Add INFO alert per BR-HOM-007 |
| Period not certified | Add CRITICAL alert per BR-HOM-008 |
| Missing quarterlyMetrics | Return available periods, fill gaps with null |
| companyId not found | Throw NOT_FOUND |
| Forecast period | includeForecast = true, isForecast = true |

## Invariants

```
INV-001: cashPosition.isSafe = true  ⇔  cashShortfall = null
INV-002: cashPosition.isSafe = false  ⇔  cashShortfall != null
INV-003: quarterlyMetrics.isCurrent = true for exactly 1 element (or 0 if no match)
INV-004: SUM(kpis) > 0 when company exists
INV-005: alerts sorted by severity: CRITICAL first, then WARN, then INFO
```

## Data Lineage

```
Input:  User session → companyId, periodId
        HOM-001 → periodId selection
Source: Company entity
        CF-002 → cashPosition, cashShortfall
        CFO-001 → financial ratios (kpis), quarterlyMetrics
        Industry data → benchmark
Output: HomeDecisionCenterResponse → HOM-001 full screen
```
