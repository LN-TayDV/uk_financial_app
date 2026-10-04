# UC-ACC-004: UpdateFlowCategory

> **Screen**: ACC-001
> **Bounded Context**: Cash Flow & Liquidity Management (Financial Decision Support)
> **Actor**: KTT
> **Trigger**: Click Edit Category on a movement row in ACC-001

## Use Case Description

The actor reassigns a cash flow movement's category (Operating/Investing/Financing) using the Description Code picker from ACC-005. Changing the category triggers recalculation of cumulative totals and may affect breach detection.

## Precondition

Movement exists and is selected; user has edit permission.

## Postcondition

FlowCategoryChanged event emitted; movement category updated; cumulative totals recalculated.

## Flow

### Main Flow
1. Actor clicks Edit Category on a movement row in ACC-001.
2. System opens the Description Code picker panel (sourced from ACC-005/DescriptionCodeBook).
3. Actor selects a new Description Code for the movement.
4. System validates that the new Description Code belongs to a different category than the current one.
5. System updates the movement's category based on the new Description Code.
6. System emits FlowCategoryChanged event.
7. System recalculates cumulative balances for all movements in the same period and category grouping.
8. System re-evaluates breach indicators based on updated cumulative balances.
9. System refreshes the ACC-001 display with updated category and recalculated totals.
10. System creates an audit log entry for the category change.

### Alternative Flows
- **AF-1**: Actor cancels the picker without selecting → System closes picker; no changes made.
- **AF-2**: Selected Description Code is in the same category → System shows informational message; no update performed.

### Exception Flows
- **EF-1**: Description Code picker fails to load → System shows error; actor cannot update category.
- **EF-2**: Movement has already been reconciled or locked → System prevents edit and displays lock indicator.
- **EF-3**: User lacks edit permission → System hides Edit Category button; action is not available.

## Domain Events Emitted

| Event | When |
|---|---|
| FlowCategoryChanged | After category is updated on the movement record |
| CashPositionUpdated | After cumulative balances are recalculated |
| BreachDetected | If recalculation reveals a breach that was previously undetected |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-001 | Extends |
| UC-ACC-002 | Is-extended-by |
| UC-ACC-005 | Uses DescriptionCodeBook aggregate |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-010 | Only KTT role can edit flow category (SET-CF-02) |
| BR-ACC-011 | FlowCategoryChanged event must include: movementId, oldCategory, newCategory, changedBy, timestamp |
| BR-ACC-012 | Category change is auditable; audit log must capture old and new values |
| BR-ACC-013 | Category change triggers re-categorization of cumulative totals display |

## Notes

The Description Code picker in ACC-005 is the source of truth for valid categories. A DescriptionCode's category is locked once its usageCount exceeds zero. If the actor attempts to select a DescriptionCode that would lock the movement into a restricted category, the system should validate against the account's treasury policy.
