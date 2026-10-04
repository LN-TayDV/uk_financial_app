# UC-ORD-003: CancelOrder

> **Screen**: ORD-001
> **Bounded Context**: Order Management (Core — Transaction)
> **Actor**: Portfolio Manager, Investor
> **Trigger**: Click Cancel on a PENDING order in ORD-001

## Use Case Description

The actor cancels a pending order that has not yet been filled or partially filled. System updates the order status to CANCELLED and releases any reserved holding limits.

## Precondition

Order exists with PENDING status; user is the order creator or has admin permission

## Postcondition

Order status set to CANCELLED; OrderCancelled event emitted; holdings released

## Flow

### Main Flow
1. Actor views a PENDING order in ORD-001
2. Actor clicks Cancel on the order row
3. System displays cancellation confirmation dialog
4. System verifies user is the order creator or has admin permission
5. Actor confirms cancellation
6. System updates OrderStatus to CANCELLED
7. System releases any reserved holding limits (for SELL orders)
8. System releases any reserved credit limits (for BUY orders)
9. System emits OrderCancelled event with reason and timestamp
10. System updates order row in list with CANCELLED status
11. System displays cancellation confirmation

### Alternative Flows
- **AF-1**: Order already filled before cancellation attempt → System detects FILLED status; cancellation not allowed; displays info message
- **AF-2**: Actor declines cancellation confirmation → System returns to order list; no changes made
- **AF-3**: PARTIAL fill occurred → System cancels remaining unfilled quantity; filled portion remains; displays partial cancellation notice

### Exception Flows
- **EF-1**: Unauthorized user (not creator, no admin permission) → System blocks cancellation; displays permission error
- **EF-2**: Order status changed during confirmation → System re-checks status; if no longer PENDING, blocks cancellation
- **EF-3**: Holding release failure → System logs incident; displays warning; order still cancelled

## Domain Events Emitted

| Event | When |
|---|---|
| OrderCancelled | After order status set to CANCELLED and holdings released |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ORD-001 | Accessed from order list; cancelled order status updated there |
| UC-ORD-002 | Creates orders that may be cancelled |
| UC-ORD-004 | Cancelled order details viewable post-cancellation |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ORD-10 | Only PENDING and PARTIAL orders can be cancelled |
| BR-ORD-11 | FILLED, CANCELLED, and REJECTED orders are immutable |
| BR-ORD-12 | Cancellation releases reserved holdings back to available portfolio balance |
| BR-ORD-13 | Admin can cancel any user's order; non-admin can only cancel own orders |
| BR-ORD-14 | Cancellation reason must be recorded for audit trail |

## Notes

Cancellation is the only way to terminate an order without execution. Partially filled orders can only have their remaining quantity cancelled. Domain events drive downstream processes (portfolio updates, audit logging).
