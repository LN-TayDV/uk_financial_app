# UC-PFL-001: ViewPortfolio

> **Screen**: PFL-001
> **Bounded Context**: Portfolio Management
> **Actor**: Investor, Portfolio Manager, CFO
> **Trigger**: Open PFL-001 screen from menu

## Use Case Description

The actor views the portfolio list showing all investment portfolios with their NAV, unrealized gains/losses, status, and performance metrics as entry points to detailed analysis.

## Precondition

At least one portfolio exists in the system.

## Postcondition

Portfolio list displayed with NAV, gains, and status for each portfolio.

## Flow

### Main Flow
1. Actor opens PFL-001 screen from the application menu.
2. System retrieves all portfolios belonging to the actor's organization.
3. System calculates current NAV for each portfolio using real-time market data.
4. System calculates unrealized gain/loss for each portfolio based on cost basis vs current market value.
5. System retrieves performance metrics (total return, YTD return) for each portfolio.
6. System displays the portfolio list sorted by NAV descending, showing name, NAV, unrealized gain/loss, status badge, and performance sparklines.
7. Actor clicks on a portfolio row to drill into holdings (UC-PFL-002).

### Alternative Flows
- **AF-1**: No portfolios exist → System displays an empty state with a "Create Portfolio" call-to-action.
- **AF-2**: Market data feed is unavailable → System displays last known prices with a staleness indicator and disables real-time updates.

### Exception Flows
- **EF-1**: Portfolio list retrieval fails → System displays an error message and offers a retry option.

## Domain Events Emitted

| Event | When |
|---|---|
| PortfolioListViewed | After portfolio list is successfully loaded and displayed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-002 | Extends (drill-down into holdings) |
| UC-PFL-003 | Extends (drill-down into allocation) |
| UC-PFL-004 | Extends (drill-down into performance) |
| UC-PFL-005 | Extends (drill-down into portfolio detail) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-001 | Only portfolios belonging to the actor's organization are visible. |
| BR-PFL-002 | NAV is recalculated whenever a position price changes. |
| BR-PFL-003 | Unrealized gain/loss is computed as (current market value - cost basis). |
| BR-PFL-004 | Archived portfolios are hidden by default; user can toggle to show them. |

## Notes

Performance sparklines show 30-day trend. Stale market data (>15 min delay) shows an amber warning badge.
