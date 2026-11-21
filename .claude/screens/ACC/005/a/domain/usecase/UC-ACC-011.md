# UC-ACC-011: UpdateDescriptionCode

> **Screen**: ACC-005
> **Bounded Context**: Cash Flow & Liquidity Management — Master Data
> **Actor**: KTT, QTV
> **Trigger**: Select a row and click Edit on ACC-005

## Use Case Description

The actor updates a description code's label or activates/deactivates it. Category is locked once the code has been used in any movement (usageCount > 0). Hard delete only when usageCount == 0.

## Precondition

Code exists; user has admin permission.

## Postcondition

DescriptionCode updated; audit log entry created; label editable even after use.

## Flow

### Main Flow
1. Actor selects a row and clicks Edit on ACC-005.
2. System opens an edit form pre-populated with current values: Code (read-only), Label, Category (editable only if usageCount == 0), Status.
3. Actor modifies the Label and/or Status.
4. If usageCount > 0, the Category field is locked and displays "Locked (code in use)".
5. Actor clicks Save.
6. System validates: Label is 1-120 chars; if status change is valid (e.g., cannot deactivate a code currently referenced by pending transactions).
7. System updates the DescriptionCode entity.
8. System refreshes the description code list.
9. System creates an audit log entry capturing old and new values.

### Alternative Flows
- **AF-1**: Actor cancels the form → System closes form; no changes made.
- **AF-2**: usageCount == 0 → System allows Category to be changed.
- **AF-3**: Actor attempts hard delete → System checks usageCount; if 0, allows deletion; otherwise shows "Cannot delete: code is in use."

### Exception Flows
- **EF-1**: Code not found (concurrently deleted) → System shows error; closes form.
- **EF-2**: Label exceeds 120 chars → System shows length validation error.
- **EF-3**: User lacks admin permission → System hides Edit button; action is not available.

## Domain Events Emitted

| Event | When |
|---|---|
| FlowCategoryChanged | When category is updated (only possible when usageCount == 0) |
| CashPositionUpdated | After description code is updated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-009 | Extends |
| UC-ACC-004 | Related (uses description codes for movement categorization) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-042 | Category is locked when usageCount > 0; label remains editable regardless of usageCount |
| BR-ACC-043 | Hard delete requires usageCount == 0; otherwise only deactivation is allowed |
| BR-ACC-044 | Deactivating a code prevents it from being selected for new transactions but does not affect existing movements |
| BR-ACC-045 | Only KTT and QTV roles can update description codes (SET-CF-02) |
| BR-ACC-046 | Audit log must capture: changedBy, timestamp, oldLabel, newLabel, oldStatus, newStatus, oldCategory, newCategory |

## Notes

The protection of category after first use is intentional to maintain consistency in cash flow historical data. If a code was mis-categorized initially, the KTT must create a new correct code and use UC-ACC-004 to re-categorize historical movements. Inactive codes remain searchable in ACC-001 for historical reference.
