# UC-ACC-003: ExportCashFlow

> **Screen**: ACC-001
> **Bounded Context**: Cash Flow & Liquidity Management (Financial Decision Support)
> **Actor**: CFO, KTT
> **Trigger**: Click Export button on ACC-001

## Use Case Description

The actor exports the cash flow statement data to a file (Excel/CSV) with all movements, categories, and cumulative balances. The export includes the full movement table as currently filtered and displayed, enabling offline analysis and reporting.

## Precondition

ACC-001 data is loaded.

## Postcondition

Export file downloaded with correct data.

## Flow

### Main Flow
1. Actor clicks the Export button on ACC-001.
2. System presents format selection: Excel (.xlsx) or CSV (.csv).
3. Actor selects export format.
4. System validates the current data view (checks data completeness and integrity).
5. System generates the export file with columns: Date, Description Code, Label, Counterparty, Reference, Category, Amount, Currency, Cumulative Balance, Breach Status.
6. System triggers a file download in the browser with filename: `CashFlow_[AccountName]_[FromDate]_[ToDate].[ext]`.
7. System logs the export event with actor ID, timestamp, and record count.

### Alternative Flows
- **AF-1**: Actor selects Excel format → System generates .xlsx with formatting preserved (column widths, header styling).
- **AF-2**: Actor selects CSV format → System generates UTF-8 encoded .csv compatible with spreadsheet tools.
- **AF-3**: Large dataset (>10,000 rows) → System shows progress indicator during export generation.

### Exception Flows
- **EF-1**: Export generation fails → System displays error message with retry option; no file is downloaded.
- **EF-2**: Browser blocks download → System displays instructions to allow downloads for the application domain.

## Domain Events Emitted

| Event | When |
|---|---|
| CashPositionUpdated | After export is triggered (logging side effect) |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-001 | Extends |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-007 | Export must include all movements in the current filter/sort state |
| BR-ACC-008 | Cumulative balance column must reflect the calculated values at export time |
| BR-ACC-009 | Breach status must be included as a boolean or flag column |

## Notes

The export reflects the current filter state of ACC-001. If the actor has applied date filters or category filters, only matching movements are exported. Cumulative balance in the export represents the running total as of each movement's date.
