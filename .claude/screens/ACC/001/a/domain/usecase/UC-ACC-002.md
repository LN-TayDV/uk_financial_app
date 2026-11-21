# UC-ACC-002: DrillDownToMovement

> **Screen**: ACC-001
> **Bounded Context**: Cash Flow & Liquidity Management (Financial Decision Support)
> **Actor**: CFO, KTT
> **Trigger**: Click on a cash flow movement row in ACC-001

## Use Case Description

The actor drills into a specific cash flow movement to view full details including the description code, counterparty, reference number, and related transactions. This provides granular visibility into individual cash flow entries for audit and investigation purposes.

## Precondition

ACC-001 is loaded with movement data.

## Postcondition

Movement detail panel displayed with all attributes.

## Flow

### Main Flow
1. Actor clicks on a cash flow movement row in ACC-001.
2. System highlights the selected row.
3. System loads full details for the selected movement: date, amount, currency, description code, counterparty name, reference number, category, and related transaction IDs.
4. System displays a detail panel (slide-in or modal) showing all movement attributes.
5. System shows any related transactions linked to this movement (e.g., split payments, linked receipts).

### Alternative Flows
- **AF-1**: Movement has no related transactions → System displays movement details only with a "No linked transactions" note.
- **AF-2**: Movement is a BREACH event → System includes breach context in the detail panel (threshold, shortfall amount).

### Exception Flows
- **EF-1**: Movement record not found → System shows error message; row may have been deleted concurrently.
- **EF-2**: Detail retrieval timeout → System displays partial data with a retry option.

## Domain Events Emitted

| Event | When |
|---|---|
| CashMovementCreated | When the movement detail is loaded (re-affirmed) |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-001 | Extends |
| UC-ACC-004 | Is-extended-by |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-005 | Movement details must include all attributes: date, amount, currency, descriptionCode, counterparty, reference, category |
| BR-ACC-006 | Related transactions are identified by shared reference number or explicit link table entries |

## Notes

The detail panel is read-only for standard actors. Editing of category is handled by UC-ACC-004.
