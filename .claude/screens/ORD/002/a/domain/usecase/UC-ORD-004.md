# UC-ORD-004: ViewOrderDetail

> **Screen**: ORD-002
> **Bounded Context**: Order Management
> **Actor**: Portfolio Manager, Investor, CFO
> **Trigger**: Click on an order row in ORD-001

## Use Case Description

The actor views the full order detail page showing all order attributes, execution history, filled quantities, remaining quantities, fees, and related position information.

## Precondition

Order exists; selected from ORD-001

## Postcondition

Order detail displayed with full execution history

## Flow

### Main Flow
1. Actor clicks on an order row in ORD-001
2. System retrieves the Order aggregate by Order ID
3. System displays order detail page (ORD-002) with:
   - Order header: Order ID, Status, Side, Security, Type
   - Quantity details: Total, Filled, Remaining
   - Price details: Limit price (if applicable), Average fill price, Total value
   - Time details: Created, Submitted, Last Updated
   - Execution history: List of all Execution events with timestamp, quantity, price
   - Fee breakdown: Commission, taxes, total fees
   - Related position information (if order is part of a position)
4. Actor can navigate back to ORD-001 or take action based on order status

### Alternative Flows
- **AF-1**: Order has no execution history (PENDING) → System displays empty execution table with "No executions yet" message
- **AF-2**: Order is CANCELLED → System displays cancellation reason and timestamp in execution history section

### Exception Flows
- **EF-1**: Order not found → System displays error; returns to ORD-001
- **EF-2**: Execution history retrieval failure → System displays order details without execution history; shows partial data warning

## Domain Events Emitted

| Event | When |
|---|---|
| OrderDetailViewed | ORD-002 screen opened |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ORD-001 | Navigation source; provides order selection |
| UC-ORD-003 | Accessible from ORD-002 if order is PENDING |
| UC-ORD-005 | Accessible from ORD-002 if order is PENDING |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ORD-15 | Order detail must show all Execution records in chronological order |
| BR-ORD-16 | Remaining quantity must equal Total quantity minus sum of all filled quantities |
| BR-ORD-17 | Average fill price must be displayed as weighted average of execution prices |
| BR-ORD-18 | Fee display must comply with regulatory reporting requirements |
| BR-ORD-19 | Order creator and viewing user must match, or viewing user must have admin role |

## Notes

ORD-002 is read-only for FILLED, PARTIAL, CANCELLED, and REJECTED orders. Only PENDING orders allow modification and cancellation actions from this screen.
