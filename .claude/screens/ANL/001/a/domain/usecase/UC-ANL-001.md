# UC-ANL-001: ViewPortfolioAnalytics

> **Screen**: ANL-001
> **Bounded Context**: Portfolio Analytics (Supporting — Domain Service)
> **Actor**: Investor, Portfolio Manager, CFO
> **Trigger**: Open ANL-001 screen from PFL-001 drill-down

## Use Case Description

The actor views the portfolio analytics dashboard with four tabs (Performance, Allocation, Risk, Rebalance) showing calculated KPIs, allocation breakdown, and risk metrics for the selected portfolio. The dashboard serves as the primary analytical interface for portfolio evaluation and decision-making.

## Precondition

Portfolio exists with holdings data; market prices available.

## Postcondition

Analytics dashboard displayed with default Performance tab; data loaded for all tabs.

## Flow

### Main Flow
1. Actor opens ANL-001 from PFL-001 drill-down or direct navigation.
2. System receives the selected portfolio context (portfolio ID).
3. System loads portfolio metadata (name, benchmark, currency, inception date).
4. System sets the default period to YTD.
5. System loads data for all four tabs in parallel: Performance, Allocation, Risk, Rebalance.
6. System emits PortfolioSelected event.
7. System displays the analytics dashboard with the Performance tab active.
8. System displays summary KPIs in the header: Total Value, Total Return %, YTD Return %, as of today's date.

### Alternative Flows
- **AF-1**: Portfolio has no holdings → System shows empty state with message "Add holdings to view analytics."
- **AF-2**: Market prices not available → System shows stale-data banner with last price update timestamp.
- **AF-3**: Navigate from PFL-001 with pre-selected period → System uses the pre-selected period from context.

### Exception Flows
- **EF-1**: Portfolio not found → System shows error; returns to PFL-001.
- **EF-2**: Market data service unavailable → System displays cached data with a warning banner; calculations marked as estimated.

## Domain Events Emitted

| Event | When |
|---|---|
| PortfolioSelected | After portfolio context is loaded |
| PerformanceLoaded | After performance data is calculated |
| AllocationLoaded | After allocation breakdown is computed |
| RiskMetricsLoaded | After risk metrics are calculated |
| TabChanged | When actor switches between tabs |
| PeriodChanged | When actor changes the analysis period |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-002 | Extends (Performance tab) |
| UC-ANL-003 | Extends (Allocation tab) |
| UC-ANL-004 | Extends (Risk tab) |
| UC-ANL-005 | Extends (Rebalance tab) |
| UC-ANL-006 | Is-extended-by (from Rebalance tab) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-001 | Portfolio must exist with at least one holding to display analytics |
| BR-ANL-002 | Default period is YTD unless otherwise specified in navigation context |
| BR-ANL-003 | All tab data must be refreshed when the portfolio selection changes |
| BR-ANL-004 | KPIs must be calculated using the formula catalog (see fn-formula.md) |

## Notes

The dashboard loads all tabs concurrently for responsiveness. Each tab shows a loading skeleton while its data is being calculated. The Performance tab is the default because it provides the highest-level overview of portfolio health.
