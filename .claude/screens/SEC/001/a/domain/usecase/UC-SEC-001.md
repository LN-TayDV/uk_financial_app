# UC-SEC-001: SearchSecurities

> **Screen**: SEC-001
> **Bounded Context**: Market Data
> **Actor**: Investor, Portfolio Manager, CFO
> **Trigger**: Open SEC-001 screen from menu or type in search field

## Use Case Description

The actor searches for securities by name, ticker, or ISIN, viewing a results list with current prices, day changes, and security type badges.

## Precondition

Market data feed is connected; securities are indexed and searchable.

## Postcondition

Search results displayed with current prices and change indicators for each matching security.

## Flow

### Main Flow
1. Actor opens SEC-001 from the menu or the search field is auto-focused.
2. Actor types a search query (minimum 2 characters).
3. System searches the security index by ticker, name, ISIN, and sector.
4. System returns matching securities ranked by relevance (exact ticker match first, then name match, then partial match).
5. For each result, system fetches the current price and day change from market data.
6. System displays the results list showing: ticker, name, current price, day change (absolute and %), security type badge.
7. Actor can click on a row to view the security detail (UC-SEC-002).

### Alternative Flows
- **AF-1**: No results found → System displays a "No securities found" message with suggestions to broaden the search.
- **AF-2**: Recent searches → System shows a list of recently viewed securities below the search bar when the field is empty.

### Exception Flows
- **EF-1**: Search index unavailable → System displays an error and suggests retrying.
- **EF-2**: Market data feed disconnected → System displays last known prices with a staleness indicator.

## Domain Events Emitted

| Event | When |
|---|---|
| SecuritySearchPerformed | After a search query is submitted |
| SecurityResultViewed | After a search result is clicked |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SEC-002 | Extends (clicking a result opens security detail) |
| UC-SEC-003 | Extends (adding to watchlist) |
| UC-PFL-006 | References (security search when adding a holding) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SEC-001 | Search query must be at least 2 characters to trigger a search. |
| BR-SEC-002 | Exact ticker match ranks above name match regardless of edit distance. |
| BR-SEC-003 | Day change is calculated as (current price - previous close) / previous close x 100. |
| BR-SEC-004 | Search results are limited to 50 securities per query; pagination available for larger result sets. |

## Notes

Search is case-insensitive. Ticker symbols are normalized (e.g., "AAPL" matches "aapl"). The security index is refreshed nightly and supplemented with real-time price updates during market hours.
