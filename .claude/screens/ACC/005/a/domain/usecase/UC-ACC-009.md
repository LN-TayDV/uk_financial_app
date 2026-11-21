# UC-ACC-009: ViewDescriptionCodes

> **Screen**: ACC-005
> **Bounded Context**: Cash Flow & Liquidity Management — Master Data
> **Actor**: CFO, KTT, QTV
> **Trigger**: Open ACC-005 screen

## Use Case Description

The actor views the master list of description codes with search, category filter, and status filter. Summary counts show total active/inactive codes per category, providing an overview of the description code taxonomy used for cash flow categorization.

## Precondition

System initialized.

## Postcondition

Description code list displayed with filters and summary counts.

## Flow

### Main Flow
1. Actor opens ACC-005 screen.
2. System loads the DescriptionCodeBook aggregate (all DescriptionCode entities).
3. System calculates summary counts: total active codes, total inactive codes, per category (OPERATING, INVESTING, FINANCING).
4. System displays the description code list with columns: Code, Label, Category, Status, Usage Count, Last Updated.
5. System applies default filters: Status = ACTIVE, Category = All.
6. Actor can use search box to filter by code or label substring.
7. Actor can apply category and/or status filters.

### Alternative Flows
- **AF-1**: Search returns no results → System displays "No description codes match your search."
- **AF-2**: Actor selects INACTIVE filter → System shows inactive codes with greyed-out styling.

### Exception Flows
- **EF-1**: DescriptionCodeBook fails to load → System shows error; actor cannot proceed.

## Domain Events Emitted

| Event | When |
|---|---|
| CashPositionUpdated | After description code list is loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-010 | Is-extended-by |
| UC-ACC-011 | Is-extended-by |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-031 | Description codes are managed by the DescriptionCodeBook aggregate root |
| BR-ACC-032 | Code must be exactly 4 digits and unique across all description codes |
| BR-ACC-033 | Label length must be between 1 and 120 characters |
| BR-ACC-034 | Flow categories: OPERATING, INVESTING, FINANCING |
| BR-ACC-035 | Status values: ACTIVE, INACTIVE |

## Notes

The summary counts at the top of the screen provide a quick overview: how many codes exist per category and their active/inactive breakdown. Usage Count indicates how many cash flow movements reference each code.
