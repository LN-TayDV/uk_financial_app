# UC-SEC-006: ViewMarketOverview

> **Screen**: SEC-003
> **Bounded Context**: Market Data
> **Actor**: CFO, Portfolio Manager, Investor
> **Trigger**: Open SEC-003 screen from menu

## Use Case Description

The actor views the market overview dashboard showing major market indices, sector performance, market breadth indicators (advance/decline, new highs/lows), and top movers.

## Precondition

Market data feed is connected.

## Postcondition

Market overview displayed with indices, breadth, and movers for the current trading session.

## Flow

### Main Flow
1. Actor opens SEC-003 from the application menu.
2. System establishes a subscription to the market overview data feed.
3. System retrieves the current values for major market indices: S&P 500, NASDAQ, DOW, Russell 2000, VIX.
4. System calculates day change (absolute and %) for each index.
5. System retrieves sector performance data (11 GICS sectors) with day returns.
6. System calculates market breadth indicators: advance/decline ratio, new highs/lows count, McClellan Oscillator (if available).
7. System identifies top movers: top 5 gainers, top 5 losers, most active by volume.
8. System displays the market overview screen with:
   - Index tracker: tile grid showing major indices with sparklines.
   - Sector heatmap: color-coded grid of sector performance (green/red gradient).
   - Breadth panel: advance/decline, highs/lows, market sentiment indicators.
   - Movers panel: tabbed view of top gainers, losers, and most active.
9. Actor can click on any index or security to drill into SEC-002.

### Alternative Flows
- **AF-1**: Market is closed → System displays end-of-day summary data with a "Market Closed" banner. Sector heatmap and breadth are based on the day's final data.
- **AF-2**: Pre-market / after-hours → System shows the current extended-hours data where available, with a status indicator.

### Exception Flows
- **EF-1**: Market data feed disconnected → System displays the last cached data with a staleness indicator and a reconnect banner.
- **EF-2**: Breadth data unavailable → System hides the breadth panel and displays other available data.

## Domain Events Emitted

| Event | When |
|---|---|
| MarketOverviewViewed | After the market overview dashboard is loaded |
| IndexPriceUpdated | When any tracked index price changes (real-time stream) |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SEC-002 | Extends (drill-down on index components or individual securities) |
| UC-SEC-004 | Related (security performance comparison) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SEC-021 | Market breadth A/D ratio = (# of advancing issues) / (# of declining issues). |
| BR-SEC-022 | Sector heatmap colors are mapped to day return: green gradient for positive, red gradient for negative, intensity = magnitude. |
| BR-SEC-023 | Top movers are ranked by day return (gainers/losers) or volume (most active). |
| BR-SEC-024 | VIX is displayed in its own panel with a color-coded sentiment indicator: <15 calm, 15-25 neutral, >25 elevated. |

## Notes

The market overview refreshes every 15 seconds during market hours. Breadth data (advance/decline) is typically available at 5-minute intervals. Sector performance uses GICS classification.
