# UC-SEC-002: ViewSecurityDetail

> **Screen**: SEC-002
> **Bounded Context**: Market Data
> **Actor**: Investor, Portfolio Manager
> **Trigger**: Click on a security row in SEC-001

## Use Case Description

The actor views the detailed security information page showing price history, key statistics (P/E, P/B, market cap, dividend yield), financial statements summary, and related news.

## Precondition

A security is selected from the search results in SEC-001.

## Postcondition

Security detail displayed with all statistics, price history, and related information.

## Flow

### Main Flow
1. Actor clicks on a security row in SEC-001.
2. System retrieves the Security entity by ID.
3. System fetches the current price and intraday data from market data feed.
4. System loads key statistics: P/E ratio, P/B ratio, market cap, dividend yield, EPS, beta, 52-week high/low.
5. System loads price history for the last 5 years (daily data for 1Y, weekly for 3Y, monthly for 5Y).
6. System loads related news articles from the news feed.
7. System displays the security detail screen with the following sections:
   - Header: ticker, name, exchange, current price, day change, volume.
   - Price Chart: interactive chart with period selector (1D, 1W, 1M, 3M, 6M, YTD, 1Y, 3Y, 5Y).
   - Statistics: key valuation and financial metrics in a grid layout.
   - Fundamentals: financial statement summary (income statement, balance sheet, cash flow highlights).
   - News: recent news articles related to the security.
   - Related: securities in the same sector or with high correlation.
8. Actor can navigate to performance view (UC-SEC-004) or market data view (UC-SEC-005).

### Alternative Flows
- **AF-1**: Security is delisted or data unavailable → System displays available data with appropriate gaps and warnings.
- **AF-2**: No news available → System displays a "No recent news" message in the news section.

### Exception Flows
- **EF-1**: Security not found → System returns to SEC-001 with an error notification.
- **EF-2**: Market data feed disconnected → System displays last known prices with a staleness indicator.

## Domain Events Emitted

| Event | When |
|---|---|
| SecurityDetailViewed | After the security detail page is loaded |
| SecurityPriceUpdated | When the current price changes (real-time subscription) |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SEC-001 | Is-extended-by (parent search screen) |
| UC-SEC-003 | Extends (add to watchlist) |
| UC-SEC-004 | Extends (performance view) |
| UC-SEC-005 | Extends (market data view) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SEC-005 | P/E ratio = current price / EPS. If EPS is negative, P/E is displayed as "N/A". |
| BR-SEC-006 | Market cap = shares outstanding x current price. |
| BR-SEC-007 | Day change = (current price - previous close) / previous close x 100. |
| BR-SEC-008 | 52-week high/low is the highest/lowest traded price in the past 52 weeks. |

## Notes

Some statistics may be N/A for certain security types (e.g., P/E for companies with negative earnings). Data is sourced from the primary listing exchange during market hours and from delayed feeds outside market hours.
