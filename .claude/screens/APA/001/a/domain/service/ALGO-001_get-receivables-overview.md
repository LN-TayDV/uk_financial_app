# ALGO-001 — getReceivablesOverview

**Service:** ReceivablesService
**File:** domain/service/ALGO-001_get-receivables-overview.md
**Screen:** APA-001
**Source:** fn-formula.md BC-4 (Working Capital, DSO), APA-001 domain design BR-001 to BR-015

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Screen navigation / URL param | required, UUID format |
| asOf | string | Date picker (AR Aging header) | required, ISO date (yyyy-MM-dd) |
| range | '12m' \| '24m' | Range selector | required, default '12m' |

## Output

```typescript
interface ReceivablesOverviewResponse {
    company: {
        companyId: string;
        name: string;
    };
    snapshot: {
        date: string;           // asOf date
        generatedAt: string;     // generated_at DateTime
        dataFreshness: DataFreshnessType;
    };
    kpis: {
        totalReceivables: number;   // tỷ VND
        dso: number;                // ngày
        ccc: number;                // ngày
        overdueRate: number;        // % (0-100)
        pastDueAmount: number;      // tỷ VND
    };
    bucketBreakdown: {
        CURRENT: number;    // tỷ VND
        PD1_30: number;
        PD31_60: number;
        PD61_90: number;
        PD90P: number;
    };
    customerCount: number;        // count of distinct customers with open AR
}

type DataFreshnessType = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';
```

## Algorithm

```
FUNCTION getReceivablesOverview(input: ReceivablesOverviewRequest): ReceivablesOverviewResponse

1. LOAD ARAging snapshot from GL
   WHERE companyId = input.companyId
     AND snapshot_date = input.asOf

2. IF no snapshot found THEN
     RETURN empty response with dataFreshness = 'NO_DATA'
     totalReceivables = 0, overdueRate = 0, pastDueAmount = 0, customerCount = 0
     GOTO step 10

3. LOAD company metadata (companyId, name)

4. ASSESS data freshness (BR-011 to BR-015):
   4a. businessDaysSinceSnapshot = DAYS(generatedAt, asOf)
   4b. IF businessDaysSinceSnapshot = 0 THEN dataFreshness = 'FRESH'
   4c. ELSE IF businessDaysSinceSnapshot <= 1 THEN dataFreshness = 'WARNING'
   4d. ELSE IF businessDaysSinceSnapshot <= 2 THEN dataFreshness = 'STALE'
   4e. ELSE dataFreshness = 'FAILED'

5. COMPUTE bucketBreakdown:
   5a. bucketBreakdown.CURRENT    = Σ(openAmount WHERE bucket = CURRENT)
   5b. bucketBreakdown.PD1_30    = Σ(openAmount WHERE bucket = PD1_30)
   5c. bucketBreakdown.PD31_60   = Σ(openAmount WHERE bucket = PD31_60)
   5d. bucketBreakdown.PD61_90   = Σ(openAmount WHERE bucket = PD61_90)
   5e. bucketBreakdown.PD90P     = Σ(openAmount WHERE bucket = PD90P)

6. COMPUTE totalReceivables:
   6a. totalReceivables = SUM of all 5 bucket values
   6b. VERIFY: Σ(5 buckets) ≈ totalReceivables ±1₫ per BR-001

7. COMPUTE pastDueAmount (BR-007):
   7a. pastDueAmount = bucketBreakdown.PD1_30 + bucketBreakdown.PD31_60
                          + bucketBreakdown.PD61_90 + bucketBreakdown.PD90P

8. COMPUTE overdueRate (BR-007):
   8a. IF totalReceivables > 0
         overdueRate = pastDueAmount / totalReceivables × 100
       ELSE overdueRate = 0

9. COMPUTE dso:
   9a. averageAr = (opening_ar + closing_ar) / 2  (from BCTC)
   9b. netCreditSales = net_revenue from income statement
   9c. days = 30 for monthly, 90 for quarterly, 365 for annual
   9d. dso = (averageAr / netCreditSales) × days  per BR-008

10. COMPUTE ccc (BR-009):
    10a. Get DIO from Inventory domain
    10b. Get DPO from AP domain
    10c. ccc = dso + DIO - DPO

11. COUNT distinct customers:
    11a. customerCount = COUNT(DISTINCT customerId) WHERE openAmount > 0

12. RETURN ReceivablesOverviewResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty aging (no AR records) | totalReceivables = 0, overdueRate = 0, pastDueAmount = 0, bucketBreakdown all 0 |
| asOf in future | Reject: return error "asOf date cannot be in the future" |
| Stale snapshot (>2 business days) | dataFreshness = 'STALE', compute KPIs normally, UI shows stale badge |
| Zero revenue (netCreditSales = 0) | dso = undefined (NaN displayed as "N/A"), ccc uses dso = 0 |
| Missing BCTC data | dso = null, ccc = null, kpis.dso = null, kpis.ccc = null |
| DIO/DPO not available from domains | ccc = null (cannot compute without all components) |
| NO_DATA (no snapshot) | Return full response with zeros and dataFreshness = 'NO_DATA' |
| Single customer, single invoice | customerCount = 1, normal computation |

## Invariants

```
INV-001: totalReceivables = Σ(bucketBreakdown[5 buckets])  (±1₫)
INV-002: overdueRate = pastDueAmount / totalReceivables × 100  (when totalReceivables > 0)
INV-003: pastDueAmount = bucketBreakdown.PD1_30 + PD31_60 + PD61_90 + PD90P
INV-004: dso ≥ 0 (when computable)
INV-005: overdueRate ∈ [0, 100]
INV-006: dataFreshness ∈ {FRESH, WARNING, STALE, FAILED, NO_DATA}
INV-007: customerCount ≥ 0
```

## Data Lineage

```
Input:  Screen → companyId, asOf, range
Source: GL ARAging snapshot → bucketBreakdown, openItems
        BCTC → opening_ar, closing_ar, net_revenue
        Inventory domain → DIO
        AP domain → DPO
Output: ReceivablesOverviewResponse → APA-001 KPI strip + bucket summary
```
