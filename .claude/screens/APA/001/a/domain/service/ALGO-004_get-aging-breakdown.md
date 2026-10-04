# ALGO-004 — getAgingBreakdown

**Service:** ReceivablesService
**File:** domain/service/ALGO-004_get-aging-breakdown.md
**Screen:** APA-001
**Source:** APA-001 domain design BR-001 to BR-010

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Screen navigation / URL param | required, UUID format |
| asOf | string | Date picker | required, ISO date (yyyy-MM-dd) |
| bucketFilters | ARBucketType[] | Chip filter (multi-select) | optional |
| customerId | string | Customer filter | optional |

## Output

```typescript
interface AgingBreakdownResponse {
    items: AgingItem[];
    summary: {
        total: number;             // tỷ VND
        current: number;
        pd1_30: number;
        pd31_60: number;
        pd61_90: number;
        pd90p: number;
    };
    overdueRate: number;           // % (0-100)
}

interface AgingItem {
    arOpenItemId: string;
    customerId: string;
    customerName: string;
    invoiceNo: string;
    dueDate: string;               // ISO date
    daysPastDue: number | null;   // null for CURRENT bucket
    bucket: ARBucketType;
    openAmount: number;            // VND
    creditLimit: number | null;
    utilization: number | null;    // % (0-100)
    creditLimitStatus: CreditLimitStatusType;
}

type ARBucketType = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';
type CreditLimitStatusType = 'WITHIN_LIMIT' | 'NEAR_LIMIT' | 'OVER_LIMIT' | 'UNKNOWN';
```

## Algorithm

```
FUNCTION getAgingBreakdown(input: AgingBreakdownRequest): AgingBreakdownResponse

1. LOAD AR open items from GL:
   1a. WHERE companyId = input.companyId
     AND asOfDate <= input.asOf
     AND openAmount > 0

2. COMPUTE daysPastDue per BR-002:
   2a. daysPastDue = asOf - dueDate
   2b. Keep negative values for CURRENT items (not yet due)

3. ASSIGN bucket per BR-003:
   3a. IF daysPastDue <= 0 THEN bucket = 'CURRENT'
   3b. ELSE IF daysPastDue <= 30 THEN bucket = 'PD1_30'
   3c. ELSE IF daysPastDue <= 60 THEN bucket = 'PD31_60'
   3d. ELSE IF daysPastDue <= 90 THEN bucket = 'PD61_90'
   3e. ELSE bucket = 'PD90P'

4. COMPUTE credit limit utilization per BR-005:
   4a. FOR each item:
         IF creditLimit IS NOT NULL AND creditLimit > 0
           utilization = (openAmount / creditLimit) × 100
         ELSE utilization = null
   4b. DETERMINE creditLimitStatus per BR-004:
         IF utilization >= 100 THEN creditLimitStatus = 'OVER_LIMIT'
         ELSE IF utilization >= 80 THEN creditLimitStatus = 'NEAR_LIMIT'
         ELSE IF utilization IS NOT NULL THEN creditLimitStatus = 'WITHIN_LIMIT'
         ELSE creditLimitStatus = 'UNKNOWN'

5. APPLY filters:
   5a. IF input.bucketFilters IS NOT NULL AND non-empty
         THEN keep items WHERE bucket IN input.bucketFilters
   5b. IF input.customerId IS NOT NULL
         THEN keep items WHERE customerId = input.customerId

6. COMPUTE summary:
   6a. summary.total   = Σ(items.openAmount)
   6b. summary.current = Σ(openAmount WHERE bucket = CURRENT)
   6c. summary.pd1_30  = Σ(openAmount WHERE bucket = PD1_30)
   6d. summary.pd31_60 = Σ(openAmount WHERE bucket = PD31_60)
   6e. summary.pd61_90 = Σ(openAmount WHERE bucket = PD61_90)
   6f. summary.pd90p   = Σ(openAmount WHERE bucket = PD90P)

7. COMPUTE overdueRate per BR-007:
   7a. pastDueTotal = summary.pd1_30 + summary.pd31_60 + summary.pd61_90 + summary.pd90p
   7b. IF summary.total > 0
         overdueRate = (pastDueTotal / summary.total) × 100
       ELSE overdueRate = 0

8. SORT items: by daysPastDue DESC, then by openAmount DESC

9. RETURN AgingBreakdownResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Future due date (daysPastDue < 0) | bucket = 'CURRENT', daysPastDue is negative (stored as negative, displayed as "-" per BR-002) |
| Missing credit limit | creditLimit = null, utilization = null, creditLimitStatus = 'UNKNOWN' |
| Credit limit = 0 | utilization = null, creditLimitStatus = 'UNKNOWN' |
| Overdue but within credit limit | creditLimitStatus = 'WITHIN_LIMIT' (overdue ≠ over-limit per BR-006) |
| Over-limit (utilization >= 100%) | creditLimitStatus = 'OVER_LIMIT', row highlighted red per BR-006 |
| Near limit (80% <= utilization < 100%) | creditLimitStatus = 'NEAR_LIMIT' |
| Filter returns empty | items = [], summary all zeros, overdueRate = 0 |
| All items CURRENT | summary.pd* = 0, overdueRate = 0 |
| bucketFilters empty array provided | Return all items (no bucket filter applied) |
| Customer with no open AR | items = [], summary = 0, overdueRate = 0 |

## Invariants

```
INV-001: Σ(5 summary buckets) = summary.total  (±1₫)
INV-002: daysPastDue = asOf - dueDate  (always, including negatives)
INV-003: bucket = 'CURRENT' iff daysPastDue <= 0
INV-004: bucket = 'PD90P' iff daysPastDue >= 91
INV-005: overdueRate = Σ(PD* buckets) / total × 100  (when total > 0)
INV-006: creditLimitStatus = 'OVER_LIMIT' iff utilization >= 100
INV-007: items is always sorted by daysPastDue DESC then openAmount DESC
INV-008: ∀ item: daysPastDue IS NOT NULL if bucket != 'CURRENT'
INV-009: overdueRate ∈ [0, 100]
```

## Data Lineage

```
Input:  Screen → companyId, asOf, bucketFilters, customerId
Source: GL AR open items → openAmount, dueDate, customerId, invoiceNo
        APA-101 (Credit Limit domain) → creditLimit, effectiveCreditLimit
Output: AgingBreakdownResponse → APA-001 AR Aging Grid + summary
```
