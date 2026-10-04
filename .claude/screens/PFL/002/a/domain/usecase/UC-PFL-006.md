# UC-PFL-006: AddHolding

> **Screen**: PFL-002
> **Bounded Context**: Portfolio Management
> **Actor**: Portfolio Manager
> **Trigger**: Click Add Position or New Holding button on PFL-002

## Use Case Description

The actor adds a new security position to the portfolio by selecting the security, quantity, and purchase price. System creates a new Holding entity and updates the portfolio's cost basis and NAV.

## Precondition

A portfolio is selected from PFL-002; the security exists in SEC-001; user has write permission.

## Postcondition

New Holding created; portfolio NAV and cost basis updated; position appears in the holdings list.

## Flow

### Main Flow
1. Actor clicks "Add Position" or "New Holding" button on PFL-002.
2. System validates that the portfolio status is ACTIVE.
3. System opens a dialog with the following fields: Security (search via SEC-001), Quantity, Purchase Price, Purchase Date, Broker/Notes (optional).
4. Actor searches and selects the security from SEC-001 (or enters ticker directly).
5. System validates that the security exists and has a valid price.
6. Actor enters quantity and purchase price (and optional purchase date, defaulting to today).
7. Actor confirms the entry.
8. System creates a new Holding entity linked to the Portfolio and Security.
9. System calculates and stores the cost basis (quantity x purchase price).
10. System recalculates the portfolio's aggregate NAV and cost basis.
11. System persists the Holding entity and updated Portfolio.
12. System emits HoldingAdded domain event.
13. System refreshes the holdings list on PFL-002.

### Alternative Flows
- **AF-1**: Security not found in SEC-001 → Actor is prompted to add the security first (UC-SEC-001 flow), then returns to complete the holding addition.
- **AF-2**: Partial entry → Actor saves as a draft; the draft is retrievable from PFL-002.

### Exception Flows
- **EF-1**: Portfolio status is ARCHIVED → System displays an error and blocks the operation.
- **EF-2**: User lacks write permission → System displays a permission error and hides the Add button.
- **EF-3**: Quantity or price is invalid (zero, negative, non-numeric) → System highlights invalid fields and prevents submission.
- **EF-4**: Duplicate holding for the same security → System prompts: add to existing position or create a separate lot. Actor chooses; if adding to existing, cost basis is averaged.

## Domain Events Emitted

| Event | When |
|---|---|
| HoldingAdded | After the new Holding entity is persisted |
| PortfolioCostBasisUpdated | After the portfolio's aggregate cost basis is recalculated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-005 | Extends (parent screen) |
| UC-SEC-001 | References (security search and validation) |
| UC-SEC-002 | References (security detail lookup) |
| UC-ORD-001 | May trigger (if this is a new buy trade, ORD order may be created) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-021 | A new Holding is created with a unique Holding ID linked to Portfolio ID and Security ID. |
| BR-PFL-022 | Cost basis per holding = quantity x purchase price. |
| BR-PFL-023 | When adding to an existing holding, the new cost basis = weighted average of existing and new purchase prices. |
| BR-PFL-024 | Purchase date determines the cost basis lot for tax reporting purposes. |
| BR-PFL-025 | Only ACTIVE portfolios allow new holdings. |

## Notes

If this represents a buy trade that has already been executed in an external system, the holding is created with the executed price. If this is a planned allocation, the holding is created in pending state until the trade executes (via ORD-001).
