# ALGO-001 — getCashFlowMovements

**Service:** CashFlowAnalysisService
**File:** domain/service/ALGO-001_get-cash-flow-movements.md
**Screen:** ACC-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| accountId | string | HOM-001 drill-down / URL | required, UUID format |
| period | ReportingPeriod | HOM-001 / default Q3-2026 | required |
| filters.category | FlowCategory[] | categoryFilter | optional, multi-select |
| filters.status | MovementStatus[] | statusFilter | optional, multi-select |
| filters.type | MovementType[] | typeFilter | optional, multi-select |
| filters.dateFrom | string | dateRange picker | optional, ISO date |
| filters.dateTo | string | dateRange picker | optional, ISO date |
| sort | 'date' \| 'amount' | table column click | default 'date' |
| order | 'asc' \| 'desc' | table column click | default 'desc' |
| page | number | pagination | default 1 |
| pageSize | number | pagination | default 50 |

## Output

```typescript
interface CashFlowResponse {
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;     // SUM(where type = INFLOW)
    totalOutflow: MonetaryAmount;   // SUM(where type = OUTFLOW)
    netFlow: MonetaryAmount;         // totalInflow - totalOutflow
    safetyThreshold: MonetaryAmount; // 120 tỷ (constant from LOCKED_V2)
    breachDate: string | null;      // date where cumulative < safetyThreshold
    statements: CashFlowStatement[]; // paginated
    pagination: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
}

interface CashFlowStatement {
    id: string;
    date: string;                   // ISO date
    type: MovementType;             // INFLOW | OUTFLOW
    category: FlowCategory;         // OPERATING | INVESTING | FINANCING
    amount: MonetaryAmount;         // gross amount
    netAmount: MonetaryAmount;     // amount (inflow) or -(amount) (outflow)
    status: MovementStatus;        // COMPLETED | PENDING | BREACH | FAILED
    cumulative: MonetaryAmount;     // running total after this movement
    isBreachDate: boolean;         // true if this row caused breach
    reference: string;             // NAP_xxx, WIT_xxx
    description: string;
}
```

## Algorithm

```
FUNCTION getCashFlowMovements(input: CashFlowRequest): CashFlowResponse

1. LOAD all movements from LOCKED_V2 scenario
   WHERE accountId = input.accountId
     AND period matches input.period

2. APPLY filters (if present):
   2a. IF input.filters.category EXISTS
         THEN keep rows WHERE category IN input.filters.category
   2b. IF input.filters.status EXISTS
         THEN keep rows WHERE status IN input.filters.status
   2c. IF input.filters.type EXISTS
         THEN keep rows WHERE type IN input.filters.type
   2d. IF input.filters.dateFrom EXISTS
         THEN keep rows WHERE date >= dateFrom
   2e. IF input.filters.dateTo EXISTS
         THEN keep rows WHERE date <= dateTo

3. COMPUTE cumulative for each movement (chronological order):
   3a. Sort movements by date ASC
   3b. runningTotal = 0
   3c. FOR each movement IN sorted:
         IF movement.type = INFLOW
           THEN runningTotal += movement.amount
           ELSE runningTotal -= movement.amount
         movement.cumulative = runningTotal

4. COMPUTE totalInflow = SUM(amount WHERE type = INFLOW)
5. COMPUTE totalOutflow = SUM(amount WHERE type = OUTFLOW)
6. COMPUTE netFlow = totalInflow - totalOutflow
7. COMPUTE breachDate = FIRST date WHERE cumulative < safetyThreshold (120 tỷ)
   7a. FOR each movement IN chronological order:
         IF movement.cumulative < 120 tỷ AND movement.isBreachDate = false
           THEN movement.isBreachDate = true
                movement.status = BREACH
                breachDate = movement.date
                BREAK

8. SORT result:
   8a. IF input.sort = 'date'
         THEN sort by date input.order
         ELSE IF input.sort = 'amount'
         THEN sort by amount input.order

9. PAGINATE:
   9a. totalPages = CEIL(totalRows / pageSize)
   9b. statements = rows.slice((page-1)*pageSize, page*pageSize)

10. RETURN CashFlowResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| breachDate = null (no breach) | All rows SAFE, isBreachDate = false |
| No movements in period | totalInflow = 0, totalOutflow = 0, netFlow = 0, statements = [] |
| All filters applied, no match | statements = [], total = 0 |
| page > totalPages | Return last page |
| dateFrom > dateTo | Return empty, error |
| Scenario = LOCKED_V2 | data is read-only; edit operations DISABLED |

## Invariants

```
INV-001: netFlow = totalInflow - totalOutflow  (always)
INV-002: breachDate = null OR breachDate = FIRST date where cumulative < 120t
INV-003: cumulative[last] = netFlow (always)
INV-004: ∀ row: cumulative >= 0 OR isBreachDate = true
INV-005: statements is always sorted by date ASC for cumulative computation
```

## Data Lineage

```
Input:  HOM-001 → accountId, period
        User → filters, sort, order, pagination
Source: LOCKED_V2 scenario (read-only)
Output: CashFlowResponse → ACC-001 table + KPI cards
```
