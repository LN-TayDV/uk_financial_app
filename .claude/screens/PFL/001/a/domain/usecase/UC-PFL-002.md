# UC-PFL-002: ViewHoldings

> **Screen**: PFL-001 (drill-down)
> **Bounded Context**: Portfolio Management
> **Actor**: Investor, Portfolio Manager
> **Trigger**: Click on a portfolio row in PFL-001

## Use Case Description

The actor views the detailed holdings list for a selected portfolio showing each security position with quantity, current price, market value, cost basis, and unrealized P&L.

## Precondition

A portfolio is selected from PFL-001.

## Postcondition

Holdings list displayed with position details and P&L for the selected portfolio.

## Flow

### Main Flow
1. Actor clicks on a portfolio row in PFL-001.
2. System retrieves the selected Portfolio entity by ID.
3. System loads all Holding entities associated with the portfolio.
4. For each holding, system fetches the current security price from market data.
5. System calculates market value (quantity x current price), cost basis, and unrealized P&L.
6. System displays the holdings list in a table format sorted by market value descending.
7. Each row shows: security name/ticker, quantity, current price, market value, cost basis, unrealized P&L (amount and %), weight in portfolio.

### Alternative Flows
- **AF-1**: Portfolio has no holdings → System displays an empty state with "Add your first position" prompt.
- **AF-2**: Security price unavailable → System shows "N/A" for price and marks the row with a data quality warning.

### Exception Flows
- **EF-1**: Portfolio not found → System returns to PFL-001 and displays an error toast.

## Domain Events Emitted

| Event | When |
|---|---|
| HoldingsViewed | After holdings list is loaded for the selected portfolio |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-001 | Extends (parent screen) |
| UC-PFL-006 | Extends (add new holding) |
| UC-PFL-007 | Extends (remove holding) |
| UC-PFL-008 | Extends (adjust position) |
| UC-SEC-001 | References (security search for adding holdings) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-005 | Holdings are sorted by market value descending by default. |
| BR-PFL-006 | Unrealized P&L percentage = (market value - cost basis) / cost basis x 100. |
| BR-PFL-007 | Weight in portfolio = holding market value / portfolio NAV x 100. |
| BR-PFL-008 | Cost basis is computed using the weighted average purchase price method. |

## Notes

Average cost basis per share is shown as a derived VO. Dividends received are tracked separately and not included in cost basis.
