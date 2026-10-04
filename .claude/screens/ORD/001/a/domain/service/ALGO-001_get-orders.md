# ALGO-001 — getOrders

**Service:** OrderService
**File:** domain/service/ALGO-001_get-orders.md
**Screen:** ORD-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down / URL param | required |
| statusFilter | OrderStatus[] \| null | statusFilter select | optional |
| sideFilter | 'BUY' \| 'SELL' \| null | typeFilter select | optional |
| dateFrom | string \| null | dateFromFilter picker | optional, ISO date |
| dateTo | string \| null | dateToFilter picker | optional, ISO date |
| page | number | pagination | default 1, min 1 |
| pageSize | number | pagination | default 20, min 1, max 100 |

## Output

```typescript
interface OrderListResponse {
    orders: {
        id: string;
        portfolioId: string;
        securityId: string;
        symbol: string;
        type: 'BUY' | 'SELL';
        side: 'MARKET' | 'LIMIT';
        quantity: number;
        filledQuantity: number;
        limitPrice: number | null;
        avgFillPrice: number | null;
        status: OrderStatus;
        createdAt: string;       // ISO 8601
        updatedAt: string;       // ISO 8601
        expiresAt: string | null;
    }[];
    pagination: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
    summary: {
        totalOrders: number;
        filledCount: number;
        pendingCount: number;
        cancelledCount: number;
    };
}
```

## Algorithm

```
FUNCTION getOrders(input: GetOrdersInput): OrderListResponse

1. LOAD orders from OrderRepository
   WHERE portfolioId = input.portfolioId

2. APPLY filters:
   2a. IF input.statusFilter IS NOT NULL AND NOT EMPTY
         THEN keep orders WHERE status IN input.statusFilter
   2b. IF input.sideFilter IS NOT NULL
         THEN keep orders WHERE type = input.sideFilter
   2c. IF input.dateFrom IS NOT NULL
         THEN keep orders WHERE createdAt >= input.dateFrom
   2d. IF input.dateTo IS NOT NULL
         THEN keep orders WHERE createdAt <= input.dateTo

3. SORT by createdAt DESC

4. COMPUTE summary:
   4a. totalOrders = COUNT(all filtered orders)
   4b. filledCount = COUNT(where status = 'FILLED')
   4c. pendingCount = COUNT(where status IN ('PENDING', 'PARTIAL'))
   4d. cancelledCount = COUNT(where status = 'CANCELLED')

5. PAGINATE:
   5a. totalPages = CEIL(totalOrders / pageSize)
   5b. page = MIN(input.page, totalPages)  // cap at last page
   5c. orders = filteredOrders.slice((page-1)*pageSize, page*pageSize)

6. ENRICH each order:
   6a. Lookup securityId → symbol from SEC domain
   6b. Compute avgFillPrice = filledQuantity > 0 ? totalFillValue / filledQuantity : null

7. RETURN OrderListResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty portfolio (no orders) | orders = [], summary all zeros, pagination total = 0 |
| No orders match filters | orders = [], summary all zeros |
| page beyond range | Return last available page |
| Expired order (expiresAt < now AND status = PENDING) | Mark as EXPIRED, include in results with status EXPIRED |
| Security lookup fails | symbol = 'UNKNOWN', no error thrown |

## Invariants

```
INV-001: orders.size <= pageSize (always)
INV-002: summary.totalOrders = filledCount + pendingCount + cancelledCount + otherCount
INV-003: pagination.totalPages = CEIL(pagination.total / pageSize)
INV-004: orders is always sorted by createdAt DESC
INV-005: ∀ order: filledQuantity <= quantity (never over-filled)
```
