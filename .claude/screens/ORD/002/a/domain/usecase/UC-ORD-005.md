# UC-ORD-005: ModifyOrder

> **Screen**: ORD-002
> **Bounded Context**: Order Management
> **Actor**: Portfolio Manager
> **Trigger**: Click Modify on a PENDING order in ORD-001 or ORD-002

## Use Case Description

The actor modifies a pending order's parameters such as quantity or limit price. System cancels the existing order and creates a new replacement order with updated parameters.

## Precondition

Order exists with PENDING status; user is the order creator

## Postcondition

Original order cancelled; replacement order created with new parameters; both in list

## Flow

### Main Flow
1. Actor views a PENDING order in ORD-001 or ORD-002
2. Actor clicks Modify
3. System displays order modification form pre-populated with current values
4. Actor updates one or more of: Quantity, Limit Price, TimeInForce
5. System validates new values:
   - For SELL: new quantity does not exceed available holdings
   - For BUY: new quantity does not exceed credit limit
   - Price within allowed range
   - Quantity is positive and within lot size
6. Actor reviews modification summary
7. Actor confirms modification
8. System creates a replacement Order aggregate with updated parameters
9. System cancels the original order (OrderStatus = CANCELLED, cancellation reason = "Modified")
10. System emits OrderCancelled event for original order
11. System emits OrderCreated event for replacement order
12. System displays replacement order confirmation
13. Both orders appear in ORD-001 list (original as CANCELLED, replacement as PENDING)

### Alternative Flows
- **AF-1**: Actor cancels modification → System discards changes; no cancellation or creation
- **AF-2**: New quantity equals current quantity with only price change → System creates replacement with new price; holdings unchanged
- **AF-3**: No changes made to form → System displays info; no action taken

### Exception Flows
- **EF-1**: Order status changed during modification → System re-checks; if no longer PENDING, blocks modification
- **EF-2**: Validation failure on new values → System displays error; retains form values for correction
- **EF-3**: Replacement order creation failure → System rolls back; original order remains PENDING; error displayed

## Domain Events Emitted

| Event | When |
|---|---|
| OrderCancelled | Original order cancelled with "Modified" reason |
| OrderCreated | Replacement order created with new parameters |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ORD-001 | Both original and replacement orders appear in list |
| UC-ORD-003 | Cancellation is part of modification flow |
| UC-ORD-004 | Modification accessible from ORD-002 |
| UC-ORD-002 | Replacement order creation uses same validation as new order creation |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ORD-20 | Only PENDING orders can be modified |
| BR-ORD-21 | Modification creates a new order; the original is always cancelled |
| BR-ORD-22 | Replacement order inherits OrderSide and security from original; OrderType may change |
| BR-ORD-23 | MARKET orders cannot be modified (no price to change); must cancel and create new |
| BR-ORD-24 | Modification preserves order priority; replacement order is linked to original |
| BR-ORD-25 | Cancellation reason for original order must be "Modified" to distinguish from user-initiated cancellation |

## Notes

Modification is implemented as cancel-and-replace to ensure clean audit trail. The link between original and replacement order maintains historical traceability. Some markets support true modification (replace-in-place) which should be used when exchange supports it.
