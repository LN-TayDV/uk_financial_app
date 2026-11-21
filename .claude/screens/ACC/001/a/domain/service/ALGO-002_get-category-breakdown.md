# ALGO-002 — getCategoryBreakdown

**Service:** CashFlowAnalysisService
**File:** domain/service/ALGO-002_get-category-breakdown.md
**Screen:** ACC-001 — categoryTab (Phan bo)

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| accountId | string | HOM-001 / URL | required |
| period | ReportingPeriod | HOM-001 / default Q3-2026 | required |
| filters.category | FlowCategory[] | categoryFilter | optional |
| filters.dateFrom | string | dateRange picker | optional |
| filters.dateTo | string | dateRange picker | optional |

## Output

```typescript
interface CategoryBreakdownVM {
    categories: CategoryItem[];
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
}

interface CategoryItem {
    category: FlowCategory;  // OPERATING | INVESTING | FINANCING
    label: string;          // "Hoat dong" | "Dau tu" | "Tai tro"
    totalAmount: MonetaryAmount;
    inflowAmount: MonetaryAmount;
    outflowAmount: MonetaryAmount;
    percentageOfTotal: number;  // 0-100
    transactionCount: number;
}
```

## Algorithm

```
FUNCTION getCategoryBreakdown(input): CategoryBreakdownVM

1. LOAD movements from LOCKED_V2
   WHERE accountId = input.accountId AND period matches

2. APPLY filters (category, dateFrom, dateTo)

3. GROUP BY category:
   FOR EACH group IN (OPERATING, INVESTING, FINANCING):
     inflowAmount = SUM(amount WHERE type = INFLOW)
     outflowAmount = SUM(amount WHERE type = OUTFLOW)
     totalAmount = inflowAmount - outflowAmount
     transactionCount = COUNT(rows in group)
     percentageOfTotal = totalAmount / (grandTotalInflow + grandTotalOutflow) * 100

4. COMPUTE grand totals: totalInflow, totalOutflow

5. RETURN CategoryBreakdownVM
```

## Edge Cases

| Case | Handling |
|---|---|
| Category with no movements | inflowAmount = 0, outflowAmount = 0, percentageOfTotal = 0 |
| All movements in 1 category | Other categories = 0, one = 100% |
| No movements at all | categories = [], totalInflow = 0, totalOutflow = 0 |

## Invariants

```
INV-001: SUM(percentageOfTotal) = 100% (when rounded)
INV-002: totalAmount = inflowAmount - outflowAmount (always)
```
