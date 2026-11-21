# UC-ACC-010: CreateDescriptionCode

> **Screen**: ACC-005
> **Bounded Context**: Cash Flow & Liquidity Management — Master Data
> **Actor**: KTT, QTV
> **Trigger**: Click Add button on ACC-005

## Use Case Description

The actor creates a new description code with a unique 4-digit code, label (1-120 chars), and assigns a flow category. System validates uniqueness and format before committing the new code to the DescriptionCodeBook.

## Precondition

User has admin permission; code is unique 4-digit; label is 1-120 chars.

## Postcondition

New DescriptionCode created with ACTIVE status; appears in list; selectable for new transactions.

## Flow

### Main Flow
1. Actor clicks the Add button on ACC-005.
2. System opens a creation form with fields: Code (4 digits), Label (1-120 chars), Category (dropdown: OPERATING, INVESTING, FINANCING).
3. Actor fills in all required fields.
4. Actor clicks Save.
5. System validates: Code is exactly 4 digits, Code is unique, Label is 1-120 chars, Category is a valid FlowCategory.
6. System creates a new DescriptionCode entity with status ACTIVE and usageCount = 0.
7. System adds the new DescriptionCode to the DescriptionCodeBook aggregate.
8. System refreshes the description code list.
9. System creates an audit log entry for the creation.

### Alternative Flows
- **AF-1**: Actor cancels the form → System closes form; no code created.
- **AF-2**: Code is not 4 digits → System shows format validation error before submission.

### Exception Flows
- **EF-1**: Code already exists → System shows error "Code already exists. Please choose a different code."
- **EF-2**: Label too long or too short → System shows length validation error.
- **EF-3**: User lacks admin permission → System hides Add button; action is not available.

## Domain Events Emitted

| Event | When |
|---|---|
| CashPositionUpdated | After description code is created |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-009 | Extends |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-036 | Code must be exactly 4 numeric digits (0000-9999) |
| BR-ACC-037 | Code must be unique across the entire DescriptionCodeBook |
| BR-ACC-038 | Label must be between 1 and 120 characters |
| BR-ACC-039 | Category must be one of: OPERATING, INVESTING, FINANCING |
| BR-ACC-040 | New codes are created with status ACTIVE and usageCount = 0 |
| BR-ACC-041 | Only KTT and QTV roles can create description codes (SET-CF-02) |

## Notes

The 4-digit code format is designed for compatibility with standard Vietnamese accounting systems. Codes starting with "0" are allowed (e.g., 0001). When suggesting a new code, the system can auto-increment from the highest existing code.
