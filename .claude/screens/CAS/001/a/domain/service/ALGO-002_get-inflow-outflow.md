# ALGO-002 — getInflowOutflow

**Service:** CashFlowService
**File:** domain/service/ALGO-002_get-inflow-outflow.md
**Screen:** CAS-001
**Source:** CAS-001 domain design, fn-formula.md BC-7

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Screen navigation / URL param | required, UUID format |
| fromDate | string | Date range picker | required, ISO date |
| toDate | string | Date range picker | required, ISO date |
| groupBy | 'day' \| 'week' \| 'month' | Aggregation toggle | required, default 'week' |

## Output

```typescript
interface InflowOutflowResponse {
    summary: {
        totalInflow: number;       // VND
        totalOutflow: number;     // VND
        netFlow: number;          // totalInflow - totalOutflow
    };
    series: PeriodSeriesItem[];
    inflowByCategory: CategoryBreakdown;
    outflowByCategory: CategoryBreakdown;
}

interface PeriodSeriesItem {
    period: string;               // e.g. "2026-W27" (week), "2026-07-01" (day), "2026-07" (month)
    periodStart: string;           // ISO date of period start
    periodEnd: string;            // ISO date of period end
    inflow: number;
    outflow: number;
    net: number;                  // inflow - outflow
}

interface CategoryBreakdown {
    OPERATING: number;
    INVESTING: number;
    FINANCING: number;
    OTHER: number;
}
```

## Algorithm

```
FUNCTION getInflowOutflow(input: InflowOutflowRequest): InflowOutflowResponse

1. LOAD transactions from cash flow ledger:
   1a. transactions = SELECT * FROM cash_flow_transactions
         WHERE companyId = input.companyId
           AND transaction_date BETWEEN input.fromDate AND input.toDate

2. CLASSIFY each transaction:
   2a. type = 'INFLOW' if amount > 0, 'OUTFLOW' if amount < 0
   2b. category = transaction.category  (OPERATING | INVESTING | FINANCING)
       IF category IS NULL THEN category = 'OTHER'

3. COMPUTE summary totals:
   3a. totalInflow = Σ(transactions.amount WHERE type = INFLOW)
   3b. totalOutflow = Σ(ABS(transactions.amount) WHERE type = OUTFLOW)
   3c. netFlow = totalInflow - totalOutflow

4. BUILD period series grouped by input.groupBy:
   4a. DETERMINE period buckets:
         IF groupBy = 'day'
           THEN bucketed by each calendar day
         IF groupBy = 'week'
           THEN bucketed by ISO week (Monday-Sunday)
         IF groupBy = 'month'
           THEN bucketed by calendar month

   4b. FOR each transaction:
         periodKey = COMPUTE_PERIOD_KEY(transaction_date, groupBy)
         bucket[periodKey].inflow += amount_if_INFLOW
         bucket[periodKey].outflow += ABS(amount)_if_OUTFLOW

   4c. FOR each periodKey in bucket:
         net = inflow - outflow

5. BUILD inflowByCategory:
   5a. inflowByCategory.OPERATING = Σ(transactions.amount WHERE category = OPERATING AND type = INFLOW)
   5b. inflowByCategory.INVESTING = Σ(transactions.amount WHERE category = INVESTING AND type = INFLOW)
   5c. inflowByCategory.FINANCING = Σ(transactions.amount WHERE category = FINANCING AND type = INFLOW)
   5d. inflowByCategory.OTHER = Σ(transactions.amount WHERE category = OTHER AND type = INFLOW)

6. BUILD outflowByCategory:
   6a. outflowByCategory.OPERATING = Σ(ABS(amount) WHERE category = OPERATING AND type = OUTFLOW)
   6b. outflowByCategory.INVESTING = Σ(ABS(amount) WHERE category = INVESTING AND type = OUTFLOW)
   6c. outflowByCategory.FINANCING = Σ(ABS(amount) WHERE category = FINANCING AND type = OUTFLOW)
   6d. outflowByCategory.OTHER = Σ(ABS(amount) WHERE category = OTHER AND type = OUTFLOW)

7. SORT series chronologically (oldest period first)

8. RETURN InflowOutflowResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No transactions in date range | summary = {0, 0, 0}, series = [], categories all 0 |
| Single day range | groupBy='day' → 1 period; groupBy='week'/'month' → 1 period spanning that day |
| Date range spans year boundary | Week/month grouping handles year boundaries correctly |
| Transaction amount = 0 | Skip (no inflow or outflow) |
| Missing category on transaction | Default to 'OTHER' |
| groupBy='week' on incomplete ISO week | Period end = toDate if week is current week |
| Currency mismatch (filter applied but mixed currency) | Filter to only matching currency before aggregating |
| Very long range (>2 years) with groupBy='day' | Limit to 730 periods max; suggest coarser grouping |

## Invariants

```
INV-001: summary.netFlow = summary.totalInflow - summary.totalOutflow
INV-002: Σ(series[].inflow) = summary.totalInflow
INV-003: Σ(series[].outflow) = summary.totalOutflow
INV-004: Σ(series[].net) = summary.netFlow
INV-005: inflowByCategory.OPERATING + INVESTING + FINANCING + OTHER = summary.totalInflow
INV-006: outflowByCategory.OPERATING + INVESTING + FINANCING + OTHER = summary.totalOutflow
INV-007: series is always sorted oldest-first by period
INV-008: series[].net = series[].inflow - series[].outflow
```

## Data Lineage

```
Input:  Screen → companyId, fromDate, toDate, groupBy
Source: Cash flow ledger → transactions (type, category, amount, date)
        CAS-001 domain → FlowCategory enum (OPERATING/INVESTING/FINANCING)
Output: InflowOutflowResponse → CAS-001 period series chart + column chart + category breakdown
```
