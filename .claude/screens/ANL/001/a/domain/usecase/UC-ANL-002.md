# UC-ANL-002: ViewPerformanceTab

> **Screen**: ANL-001
> **Bounded Context**: Portfolio Analytics (Supporting — Domain Service)
> **Actor**: Investor, Portfolio Manager
> **Trigger**: Click Performance tab on ANL-001

## Use Case Description

The actor views performance metrics for the portfolio including total return, YTD return, Sharpe ratio, alpha, beta, benchmark comparison, and trailing returns over selectable periods. This tab provides the core investment performance evaluation data.

## Precondition

ANL-001 loaded; Performance tab active.

## Postcondition

Performance metrics displayed with period selector; benchmark comparison shown.

## Flow

### Main Flow
1. Actor clicks the Performance tab on ANL-001.
2. System emits TabChanged event with tab name "Performance".
3. System displays the Performance tab content with the last-selected period (default YTD).
4. System displays period selector: 1M, 3M, 6M, YTD, 1Y, 3Y, 5Y, Custom.
5. System calculates and displays performance metrics:
   - Total Return (since inception)
   - YTD Return
   - Trailing returns for each available period
   - Sharpe Ratio
   - Alpha
   - Beta
   - Benchmark comparison (portfolio return vs benchmark return over same period)
6. System displays a performance chart (line chart showing portfolio value vs benchmark over time).
7. System emits PerformanceLoaded event.

### Alternative Flows
- **AF-1**: Actor selects a different period → System recalculates all performance metrics for the new period; chart updates.
- **AF-2**: Actor selects Custom period → System opens date range picker; upon selection, recalculates metrics.
- **AF-3**: No benchmark configured → System hides benchmark comparison section; shows total return only.

### Exception Flows
- **EF-1**: Insufficient historical data for the selected period → System shows "Not enough data" for the metric and hides chart for that period.
- **EF-2**: Market data missing for some days → System uses available data points; notes any data gaps in chart.

## Domain Events Emitted

| Event | When |
|---|---|
| TabChanged | After Performance tab is selected |
| PeriodChanged | When actor changes the analysis period |
| PerformanceLoaded | After performance metrics are calculated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-001 | Extends |
| UC-ANL-003 | Is-extended-by |
| UC-ANL-004 | Is-extended-by |
| UC-ANL-005 | Is-extended-by |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-005 | Performance metrics must be calculated using standard formulas (see fn-formula.md) |
| BR-ANL-006 | Sharpe Ratio = (Portfolio Return - Risk-Free Rate) / Portfolio Standard Deviation |
| BR-ANL-007 | Alpha = Portfolio Return - (Risk-Free Rate + Beta * (Benchmark Return - Risk-Free Rate)) |
| BR-ANL-008 | Benchmark comparison must use the same date range for both portfolio and benchmark |
| BR-ANL-009 | Trailing returns are point-to-point returns, not annualized unless explicitly stated |

## Notes

Performance calculations should use the FormulaCatalog in the backend. The chart should support hover tooltips showing exact values at any point in time. Benchmark data is fetched from the configured benchmark source (typically an index ticker).
