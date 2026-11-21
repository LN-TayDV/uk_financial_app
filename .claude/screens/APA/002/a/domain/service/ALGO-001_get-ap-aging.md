# ALGO-001 — getAPAging

**Service:** PayablesService
**File:** domain/service/ALGO-001_get-ap-aging.md
**Screen:** APA-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| asOf | string | date picker | required, ISO date |

## Output

```typescript
interface APAgingResponse {
    summary: {
        totalPayables: number;      // VND
        overdueAmount: number;      // VND (sum of all past-due buckets)
        apDays: number;             // DPO: (AP / COGS) × 365
    };
    bySupplier: SupplierAging[];
    byDueDate: DueDateBucket[];
}

interface SupplierAging {
    supplierId: string;
    name: string;
    total: number;
    current: number;
    pdl30: number;           // past-due 1-30
    p3160: number;          // past-due 31-60
    p6190: number;          // past-due 61-90
    p90p: number;          // past-due 90+
}
```

## Algorithm

```
FUNCTION getAPAging(input: { companyId, asOf }): APAgingResponse

1. VALIDATE inputs:
   1a. companyId and asOf required
   1b. asOf is valid ISO date

2. LOAD AP open items:
   2a. SELECT * FROM ap_open_items
         WHERE company_id = input.companyId
           AND status = 'OPEN'
         ORDER BY due_date ASC

3. ASSIGN aging buckets:
   3a. FOR each item IN openItems:
         i.   daysPastDue = asOf - item.due_date
         ii.  Bucket rules (BR-APA-003):
               - CURRENT: daysPastDue <= 0
               - PD1_30: 1 <= daysPastDue <= 30
               - PD31_60: 31 <= daysPastDue <= 60
               - PD61_90: 61 <= daysPastDue <= 90
               - PD90P: daysPastDue >= 91

4. COMPUTE bySupplier aggregation:
   4a. GROUP BY supplierId
   4b. FOR each supplier:
         i.   total = SUM(amounts)
         ii.  current = SUM(CURRENT bucket amounts)
         iii. pdl30 = SUM(PD1_30 amounts)
         iv.  p3160 = SUM(PD31_60 amounts)
         v.   p6190 = SUM(PD61_90 amounts)
         vi.  p90p = SUM(PD90P amounts)
         vii. Sort by total DESC

5. COMPUTE byDueDate aggregation:
   5a. GROUP BY dueDate (weekly buckets)
   5b. FOR each due date bucket:
         i.   total = SUM(amounts in bucket)
         ii.  Count = COUNT(items)
         iii. Sort by due date ASC

6. COMPUTE summary:
   6a. totalPayables = SUM(all open item amounts)
   6b. overdueAmount = SUM(PD1_30 + PD31_60 + PD61_90 + PD90P amounts)
   6c. Load COGS for the period
   6d. Load average AP: totalPayables
   6e. apDays = (totalPayables / COGS) × 365

7. RETURN APAgingResponse { summary, bySupplier, byDueDate }
```

## Edge Cases

| Case | Handling |
|---|---|
| No AP open items | summary = {0, 0, 0}, arrays = [] |
| All items CURRENT | overdueAmount = 0 |
| COGS = 0 | apDays = null (cannot compute) |
| Future due dates | All CURRENT bucket (daysPastDue negative) |

## Invariants

```
INV-001: Σ(5 buckets) = totalPayables (within 1 VND rounding)
INV-002: apDays = (totalPayables / COGS) × 365
INV-003: overdueAmount = pdl30 + p3160 + p6190 + p90p
```

## Data Lineage

```
Input:  APA-002 screen / asOf date selector
Source: ap_open_items, income_statement (COGS)
Output: APAgingResponse → APA-002 aging table + KPI cards
```
