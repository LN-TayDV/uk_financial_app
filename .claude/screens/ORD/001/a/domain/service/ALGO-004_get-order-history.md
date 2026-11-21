# ALGO-004 — getOrderHistory

**Service:** OrderService
**File:** domain/service/ALGO-004_get-order-history.md
**Screen:** ORD-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down / URL | required |
| securityId | string \| null | filter by security | optional |
| year | number | year selector | required, valid year |

## Output

```typescript
interface OrderHistoryResponse {
    orders: {
        id: string;
        securityId: string;
        symbol: string;
        type: 'BUY' | 'SELL';
        side: 'MARKET' | 'LIMIT';
        quantity: number;
        filledQuantity: number;
        cancelledQuantity: number;
        limitPrice: number | null;
        avgFillPrice: number | null;
        status: OrderStatus;
        createdAt: string;
        filledAt: string | null;
        cancelledAt: string | null;
        executedValue: number;
    }[];
    summary: {
        filledVolume: number;         // SUM(filledQuantity)
        cancelledVolume: number;       // SUM(cancelledQuantity)
        totalExecutedValue: number;   // SUM(filledQuantity × avgFillPrice)
        executionRate: number;        // filledVolume / totalVolume × 100
        totalOrders: number;
    };
    monthlyBreakdown: {
        month: string;                // e.g. "2026-01"
        filledVolume: number;
        cancelledVolume: number;
        executedValue: number;
        orderCount: number;
    }[];
}
```

## Algorithm

```
FUNCTION getOrderHistory(input: OrderHistoryInput): OrderHistoryResponse

1. LOAD orders from OrderRepository
   WHERE portfolioId = input.portfolioId
     AND createdAt >= input.year-01-01
     AND createdAt <= input.year-12-31

2. FILTER by securityId if provided:
   2a. IF input.securityId IS NOT NULL
         THEN keep orders WHERE securityId = input.securityId

3. COMPUTE executedValue for each order:
   3a. IF order.status = 'FILLED' OR order.status = 'PARTIAL'
         THEN executedValue = order.filledQuantity × order.avgFillPrice
         ELSE executedValue = 0

4. COMPUTE summary:
   4a. filledVolume = SUM(where status IN ('FILLED', 'PARTIAL')) of filledQuantity
   4b. cancelledQuantity_total = SUM(where status = 'CANCELLED') of quantity
   4c. totalVolume = SUM(quantity) for all orders in year
   4d. executionRate = (filledVolume / totalVolume) × 100
   4e. totalExecutedValue = SUM(executedValue)
   4f. totalOrders = COUNT(all orders in year)

5. BUILD monthly breakdown:
   5a. GROUP orders by month (YYYY-MM format from createdAt)
   5b. FOR each month:
         filledVolume = SUM(filledQuantity)
         cancelledVolume = SUM(cancelledQuantity)
         executedValue = SUM(executedValue)
         orderCount = COUNT(orders)
   5c. SORT months ASC
   5d. FILL missing months with zeros (maintain continuous timeline)

6. SORT orders by createdAt DESC

7. RETURN OrderHistoryResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No orders in year | orders = [], summary all zeros, monthlyBreakdown = [] |
| Partial year (current year) | Only include orders up to today; future months = 0 |
| Security not traded in year | orders = [], summary all zeros |
| All orders cancelled | filledVolume = 0, cancelledVolume = totalVolume, executionRate = 0 |
| Partial fills | filledQuantity < quantity; include both in volume computation |
| Zero division for executionRate | If totalVolume = 0, executionRate = 0 |

## Invariants

```
INV-001: filledVolume = SUM(order.filledQuantity) for all orders (always)
INV-002: executionRate = (filledVolume / totalVolume) × 100 (always)
INV-003: totalExecutedValue = SUM(filledQuantity × avgFillPrice) (always)
INV-004: monthlyBreakdown covers all 12 months (zeros for missing)
INV-005: cancelledVolume + filledVolume <= totalVolume (always)
```
