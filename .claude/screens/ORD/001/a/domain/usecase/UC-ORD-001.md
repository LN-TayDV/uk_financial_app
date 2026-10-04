# UC-ORD-001: ViewOrders

> **Screen**: ORD-001
> **Bounded Context**: Order Management (Core — Transaction)
> **Actor**: Investor, Portfolio Manager, CFO
> **Trigger**: Open ORD-001 screen from menu or PFL-001

## Use Case Description

The actor views the order list showing all orders (buy and sell) with their current status, security, quantity, price, filled quantity, and timestamps.

## Precondition

At least one portfolio exists; user has order access

## Postcondition

Order list displayed with status indicators and pagination

## Flow

### Main Flow
1. Actor opens ORD-001 from menu or via navigation from PFL-001
2. System verifies user has order access permission
3. System retrieves all orders for the user's portfolio(s)
4. System displays order list with columns: Order ID, Side (BUY/SELL), Security, Type, Quantity, Price, Filled, Status, Created
5. System applies status-based color coding for OrderStatus badges
6. System displays pagination controls if order count exceeds page size
7. Actor can sort by any column or filter by status/date/security

### Alternative Flows
- **AF-1**: User has no portfolio → System displays empty state with "Create portfolio first" prompt
- **AF-2**: No orders exist → System displays empty state with "No orders yet" message
- **AF-3**: Filter returns no results → System displays "No orders match filter" message

### Exception Flows
- **EF-1**: Order data retrieval failure → System displays error banner; retry available
- **EF-2**: User lacks order access permission → System displays access denied; no order list shown

## Domain Events Emitted

| Event | When |
|---|---|
| OrderListViewed | ORD-001 screen opened |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ORD-002 | Accessed via "New Order" button |
| UC-ORD-003 | Accessed via "Cancel" action on a PENDING order |
| UC-ORD-004 | Accessed by clicking an order row |
| PFL-001 | Navigation source for portfolio context |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ORD-1 | Order list must only show orders belonging to user's portfolio(s) |
| BR-ORD-2 | Filled quantity must display as X/Y format (filled/total) |
| BR-ORD-3 | Status badges must use color coding: PENDING (blue), SUBMITTED (yellow), FILLED (green), PARTIAL (orange), CANCELLED (gray), REJECTED (red) |
| BR-ORD-4 | Buy orders and sell orders must be visually distinguishable |

## Notes

Order status lifecycle: PENDING -> SUBMITTED -> FILLED/PARTIAL/CANCELLED/REJECTED. PENDING orders are mutable; all others are immutable.
