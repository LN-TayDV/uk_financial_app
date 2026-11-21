# UC-PFL-007: RemoveHolding

> **Screen**: PFL-002
> **Bounded Context**: Portfolio Management
> **Actor**: Portfolio Manager
> **Trigger**: Click Remove on a holding row in PFL-002

## Use Case Description

The actor removes a security position from the portfolio, either by selling the entire position (creating a sell order in ORD) or by archiving the holding with zero quantity.

## Precondition

A holding exists in the portfolio; user has write permission.

## Postcondition

Holding removed from portfolio; NAV recalculated; ORD order created if this is a full exit via trade.

## Flow

### Main Flow
1. Actor clicks "Remove" or the delete icon on a holding row in PFL-002.
2. System displays a confirmation dialog showing: security name, current market value, unrealized P&L, and the selected removal action.
3. Actor selects one of the following removal actions:
   - **Sell Position**: Creates a sell order in ORD-001. The holding remains until the trade executes, shown as "pending exit".
   - **Archive (Manual)**: Archives the holding with quantity set to zero. No trade is created. Used for manual corrections.
4. Actor confirms the removal action.
5. If "Sell Position": System creates a sell order in ORD-001 with quantity equal to the current holding quantity and the current market price as the reference price. The holding status changes to PENDING_EXIT.
6. If "Archive": System sets the holding quantity to zero, archives the holding record, and removes it from the active holdings list.
7. System recalculates the portfolio's NAV and cost basis.
8. System emits HoldingRemoved domain event.
9. System refreshes the holdings list on PFL-002.

### Alternative Flows
- **AF-1**: Partial sell → Actor selects "Sell Position" but enters a quantity less than the full holding. A new lot is created for the remaining quantity. System creates ORD order for the sold portion only.
- **AF-2**: Cancel before confirmation → Actor cancels the dialog; no changes are made.

### Exception Flows
- **EF-1**: Portfolio status is ARCHIVED → System displays an error and blocks the removal.
- **EF-2**: User lacks write permission → System displays a permission error and hides the Remove button.
- **EF-3**: Sell order creation fails → System displays an error, the holding is not removed, and the actor is notified. Actor can retry or choose Archive instead.

## Domain Events Emitted

| Event | When |
|---|---|
| HoldingRemoved | After the holding is archived or marked pending exit |
| SellOrderCreated | When a sell order is created in ORD-001 |
| PortfolioNAVUpdated | After the portfolio's NAV is recalculated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-005 | Extends (parent screen) |
| UC-ORD-001 | Extends (creates a sell order) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-026 | A holding can only be removed if it is not part of a pending buy order. |
| BR-PFL-027 | Archiving a holding preserves the historical record for audit and tax reporting. |
| BR-PFL-028 | The sell order quantity cannot exceed the available quantity at the time of execution. |
| BR-PFL-029 | Realized P&L is calculated at the time of trade execution (ORD-001), not at removal. |

## Notes

Archived holdings remain accessible in the holdings history view for audit and tax reporting purposes. They are excluded from live NAV calculations.
