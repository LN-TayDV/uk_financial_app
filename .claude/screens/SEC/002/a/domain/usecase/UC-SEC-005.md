# UC-SEC-005: ViewMarketData

> **Screen**: SEC-002 (Market Data tab)
> **Bounded Context**: Market Data
> **Actor**: Portfolio Manager, CFO
> **Trigger**: Click Market Data tab on SEC-002

## Use Case Description

The actor views real-time and delayed market data for a security including bid/ask prices, trading volume, market depth, and related market statistics.

## Precondition

Market data feed is available; a security is selected.

## Postcondition

Market data displayed with bid/ask, volume, market depth, and trading statistics.

## Flow

### Main Flow
1. Actor clicks the Market Data tab on SEC-002.
2. System retrieves the selected Security entity.
3. System establishes a subscription to the real-time market data feed for this security.
4. System loads the current bid/ask prices, last trade price, and volume data.
5. System loads the order book / market depth (top 5 bid and ask levels).
6. System loads trading statistics: day's high/low, 52-week high/low, average volume, shares outstanding.
7. System displays the market data section with:
   - Quote panel: last price, bid, ask, bid size, ask size, spread.
   - Order book: top 5 bid/ask levels with size.
   - Trading stats: day's range, volume, avg volume, market cap.
   - Time & sales: recent trades list (last 20 trades with time, price, size, side).
8. Real-time updates stream to the UI as trades occur.

### Alternative Flows
- **AF-1**: Market is closed → System displays the last traded prices with a "Market Closed" indicator and shows end-of-day summary data.
- **AF-2**: Real-time feed unavailable → System falls back to 15-minute delayed data with a "Delayed" badge.

### Exception Flows
- **EF-1**: Security is not traded on a recognized exchange (e.g., OTC) → System displays "Market data not available" with available static data only.
- **EF-2**: Data feed connection lost → System displays a connection error banner and attempts to reconnect automatically.

## Domain Events Emitted

| Event | When |
|---|---|
| MarketDataViewed | After the market data tab is opened |
| SecurityPriceUpdated | When the last price changes (real-time stream) |
| TradeExecuted | When a trade occurs for the security (real-time stream) |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SEC-002 | Extends (parent security detail screen) |
| UC-SEC-004 | Alternative (performance view) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SEC-017 | Bid-ask spread = ask price - bid price. |
| BR-SEC-018 | Day's volume is the total number of shares traded since market open. |
| BR-SEC-019 | Real-time data is provided during market hours (9:30 AM - 4:00 PM local time); delayed data is 15 minutes outside market hours. |
| BR-SEC-020 | Market depth shows the top 5 price levels on each side of the order book. |

## Notes

Real-time market data requires a market data subscription. The system handles pre-market and after-hours data when available (extended hours trading). Volume data resets at market open each trading day.
