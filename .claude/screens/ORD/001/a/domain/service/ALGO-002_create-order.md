# ALGO-002 — createOrder

**Service:** OrderService
**File:** domain/service/ALGO-002_create-order.md
**Screen:** ORD-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down / form | required, UUID format |
| securityId | string | security search (SEC domain) | required, must exist |
| type | 'BUY' \| 'SELL' | form toggle | required |
| side | 'MARKET' \| 'LIMIT' | form select | required |
| quantity | number | quantity input | required, > 0 |
| limitPrice | number \| null | price input | required if side = 'LIMIT', > 0 |
| expiresAt | string \| null | expiry date picker | optional, must be future date |

## Output

```typescript
interface CreateOrderResponse {
    order: {
        id: string;
        portfolioId: string;
        securityId: string;
        symbol: string;
        type: 'BUY' | 'SELL';
        side: 'MARKET' | 'LIMIT';
        quantity: number;
        limitPrice: number | null;
        status: OrderStatus;       // always 'PENDING'
        createdAt: string;         // ISO 8601
        estimatedValue: number;
    };
    validationWarnings: string[];
    success: boolean;
}
```

## Algorithm

```
FUNCTION createOrder(input: CreateOrderInput): CreateOrderResponse

1. VALIDATE inputs:
   1a. IF quantity <= 0
         THEN RETURN error: "Quantity must be greater than 0"
   1b. IF side = 'LIMIT' AND (limitPrice IS NULL OR limitPrice <= 0)
         THEN RETURN error: "Limit price must be greater than 0 for LIMIT orders"
   1c. IF expiresAt IS NOT NULL AND expiresAt <= NOW
         THEN RETURN error: "Expiry date must be in the future"

2. VALIDATE securityId:
   2a. LOAD security from SEC domain WHERE id = input.securityId
   2b. IF security NOT FOUND
         THEN RETURN error: "Security not found"

3. VALIDATE portfolio ownership for SELL:
   3a. IF type = 'SELL'
         THEN LOAD holdings from PFL domain WHERE portfolioId = input.portfolioId AND securityId = input.securityId
         AND quantity <= holding.quantity
         IF insufficient holdings
           THEN RETURN error: "Insufficient holdings for SELL order"

4. VALIDATE sufficient cash for BUY:
   4a. IF type = 'BUY'
         THEN currentPrice = LIMIT_PRICE OR fetch from SEC domain
         THEN estimatedValue = quantity × currentPrice
         THEN LOAD cash balance from PFL/ACC domain
         IF cash balance < estimatedValue
           THEN RETURN error: "Insufficient cash for BUY order"

5. COMPUTE estimatedValue:
   5a. executionPrice = side = 'LIMIT' ? limitPrice : fetch currentMarketPrice from SEC domain
   5b. estimatedValue = quantity × executionPrice

6. VALIDATE market hours:
   6a. CHECK if exchange is open (HOSE/HNX trading hours)
   6b. IF market closed AND side = 'MARKET'
         THEN ADD warning: "Market is currently closed. Order will be queued."

7. CREATE Order entity:
   7a. id = GENERATE_UUID
   7b. status = 'PENDING'
   7c. createdAt = NOW
   7d. filledQuantity = 0
   7e. SAVE to OrderRepository

8. PUBLISH OrderCreated event

9. RETURN CreateOrderResponse with success = true
```

## Edge Cases

| Case | Handling |
|---|---|
| Insufficient cash for BUY | Reject with error message |
| Insufficient holdings for SELL | Reject with error message |
| Invalid securityId | Reject with "Security not found" |
| Negative quantity | Reject at validation step 1 |
| limitPrice <= 0 for LIMIT | Reject at validation step 1 |
| expiresAt in past | Reject at validation step 1 |
| Market closed for MARKET order | Add warning, still create order |
| No market price available for MARKET | Fetch latest available; if none, reject |
| Portfolio not found | Reject with "Portfolio not found" |

## Invariants

```
INV-001: order.status = 'PENDING' on creation (always)
INV-002: estimatedValue = quantity × executionPrice (always)
INV-003: filledQuantity = 0 on creation (always)
INV-004: OrderCreated event is published after successful creation
INV-005: SELL order is rejected if portfolio does not hold sufficient quantity
INV-006: BUY order is rejected if portfolio cash < estimatedValue
```
