# UC-PFL-005: ViewPortfolioDetail

> **Screen**: PFL-002
> **Bounded Context**: Portfolio Management
> **Actor**: Portfolio Manager, CFO
> **Trigger**: Click into a portfolio from PFL-001 or drill-down from ANL-001

## Use Case Description

The actor views the comprehensive portfolio detail screen showing all holdings with real-time market data, performance attribution, and risk metrics for the selected portfolio.

## Precondition

A portfolio is selected; market data feed is connected.

## Postcondition

Portfolio detail displayed with all sections including holdings, performance, risk metrics, and real-time market data.

## Flow

### Main Flow
1. Actor clicks into a portfolio from PFL-001 or ANL-001.
2. System retrieves the Portfolio aggregate root by ID.
3. System loads all Holding entities with associated Security data.
4. System fetches real-time prices for all securities in the portfolio.
5. System recalculates NAV, market values, and unrealized P&L for all holdings.
6. System calculates performance attribution: contribution by security, sector, and asset class.
7. System computes risk metrics: portfolio beta, volatility, VaR, and concentration risk.
8. System displays the portfolio detail screen with the following sections:
   - Header: portfolio name, NAV, total return, status badge.
   - Holdings table: full position details with real-time prices.
   - Performance tab: returns, Sharpe ratio, benchmark comparison.
   - Risk tab: beta, volatility, VaR, drawdown, concentration.
   - Allocation tab: sector, asset class, geographic breakdown.
9. Actor can navigate to any sub-section for deeper analysis.

### Alternative Flows
- **AF-1**: Market data feed disconnects → System continues with last known prices and shows a connection status banner.
- **AF-2**: User has read-only permission → All edit buttons (Add, Remove, Adjust) are hidden.

### Exception Flows
- **EF-1**: Portfolio not found → System redirects to PFL-001 with an error notification.
- **EF-2**: Security price unavailable for a holding → System marks that holding's price as stale and excludes it from real-time NAV.

## Domain Events Emitted

| Event | When |
|---|---|
| PortfolioDetailViewed | After portfolio detail screen is loaded |
| SecurityPriceUpdated | When a security price changes (subscribed stream) |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-001 | Is-extended-by (drill-down from portfolio list) |
| UC-PFL-002 | Includes (holdings list view) |
| UC-PFL-003 | Includes (allocation view) |
| UC-PFL-004 | Includes (performance view) |
| UC-PFL-006 | Extends (add holding) |
| UC-PFL-007 | Extends (remove holding) |
| UC-PFL-008 | Extends (adjust position) |
| UC-ANL-001 | References (drill-down from analysis) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-017 | Portfolio NAV = sum of all holding market values. |
| BR-PFL-018 | Real-time NAV updates whenever a security price changes. |
| BR-PFL-019 | Risk metrics are recalculated on demand, not in real-time (computationally expensive). |
| BR-PFL-020 | Portfolio status ACTIVE/INACTIVE/ARCHIVED determines allowed operations. |

## Notes

PFL-002 is the canonical detail screen referenced by multiple entry points (PFL-001, ANL-001, ANL-002). VaR is calculated at 95% confidence, 1-day horizon using historical simulation.
