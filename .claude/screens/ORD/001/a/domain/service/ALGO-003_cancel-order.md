# ALGO-003 — cancelOrder

**Service:** OrderService
**File:** domain/service/ALGO-003_cancel-order.md
**Screen:** ORD-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| orderId | string | row click / cancelBtn | required, UUID format |
| reason | string \| null | cancel confirmation dialog | optional |

## Output

```typescript
interface CancelOrderResponse {
    order: {
        id: string;
        status: OrderStatus;     // always 'CANCELLED'
        cancelledAt: string;      // ISO 8601
        reason: string | null;
    };
    success: boolean;
    message: string;
}
```

## Algorithm

```
FUNCTION cancelOrder(input: CancelOrderInput): CancelOrderResponse

1. LOAD order from OrderRepository
   WHERE id = input.orderId

2. IF order NOT FOUND
     THEN RETURN success = false, message = "Order not found"

3. VALIDATE order can be cancelled:
   3a. IF order.status = 'FILLED'
         THEN RETURN success = false, message = "Cannot cancel: order already filled"
   3b. IF order.status = 'CANCELLED'
         THEN RETURN success = false, message = "Order already cancelled"
   3c. IF order.status = 'REJECTED'
         THEN RETURN success = false, message = "Cannot cancel: order already rejected"
   3d. IF order.filledQuantity > 0 AND order.filledQuantity < order.quantity
         THEN ADD warning: "Order is partially filled. Remaining quantity will be cancelled."

4. UPDATE order:
   4a. order.status = 'CANCELLED'
   4b. order.cancelledAt = NOW
   4c. order.reason = input.reason
   4d. order.updatedAt = NOW
   4e. SAVE to OrderRepository

5. IF order.type = 'BUY'
     THEN RELEASE reserved cash:
     5a. reservedAmount = (order.quantity - order.filledQuantity) × order.limitPrice
     5b. RELEASE reservedAmount back to portfolio cash balance (ACC domain)

6. PUBLISH OrderCancelled event with orderId, reason, cancelledAt

7. RETURN CancelOrderResponse with success = true, message = "Order cancelled successfully"
```

## Edge Cases

| Case | Handling |
|---|---|
| Order not found | Return success = false, message = "Order not found" |
| Order already filled | Return success = false, message = "Cannot cancel: order already filled" |
| Order already cancelled | Return success = false, message = "Order already cancelled" |
| Order already rejected | Return success = false, message = "Cannot cancel: order already rejected" |
| Order partially filled | Cancel remaining quantity only; filled portion stays; warning returned |
| No reason provided | reason = null, proceed normally |
| Unauthorized user | Return success = false, message = "Unauthorized" |
| Order expired (PENDING + past expiresAt) | Treat as non-cancellable, return appropriate message |

## Invariants

```
INV-001: Only orders with status IN ('PENDING', 'PARTIAL') can be cancelled
INV-002: Cancelled order.status = 'CANCELLED' (never reverts)
INV-003: cancelledAt is always set when status = 'CANCELLED'
INV-004: OrderCancelled event is published after successful cancellation
INV-005: Reserved cash is released only for BUY orders with remaining (unfilled) quantity
INV-006: filledQuantity is never modified during cancellation (filled portion is preserved)
```
