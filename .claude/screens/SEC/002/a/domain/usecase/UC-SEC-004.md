# UC-SEC-004: ViewSecurityPerformance

> **Screen**: SEC-002 (Performance tab), SEC-001 (detail drill-down)
> **Bounded Context**: Market Data
> **Actor**: Portfolio Manager, Investor
> **Trigger**: Open SEC-002 screen or click Performance tab on SEC-001 detail

## Use Case Description

The actor views the performance chart and metrics for a security showing price returns over multiple periods, volatility, beta, and comparison against a benchmark index.

## Precondition

A security is selected; historical price data is available.

## Postcondition

Security performance displayed with chart and metrics for the selected period.

## Flow

### Main Flow
1. Actor navigates to the Performance tab on SEC-002 (or enters via SEC-001 drill-down).
2. System retrieves the selected Security entity.
3. System loads historical price data for the default period (1Y).
4. System calculates period returns: 1D, 1W, 1M, 3M, 6M, YTD, 1Y, 3Y, 5Y.
5. System retrieves the benchmark index performance for the same periods.
6. System calculates relative performance = security return - benchmark return for each period.
7. System computes volatility (annualized standard deviation of daily returns) and beta (against the benchmark).
8. System displays the performance section with:
   - Interactive line chart: security price vs benchmark, with period selector.
   - Returns table: period returns for both security and benchmark side by side.
   - Metrics panel: volatility, beta, Sharpe ratio (estimated), max drawdown.
9. Actor can change the benchmark index or the default period.

### Alternative Flows
- **AF-1**: Benchmark not available for this security type → System displays security-only performance without relative comparison.
- **AF-2**: Insufficient historical data for the selected period → System adjusts the chart to the longest available period and shows a notice.

### Exception Flows
- **EF-1**: Historical price data unavailable → System displays a "Data unavailable" message for the chart and metrics panels.
- **EF-2**: Security is newly listed (<1 year) → System shows available data only and notes that long-term metrics are not applicable.

## Domain Events Emitted

| Event | When |
|---|---|
| SecurityPerformanceViewed | After the performance chart and metrics are loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-SEC-002 | Extends (parent security detail screen) |
| UC-SEC-005 | Alternative (market data view) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-SEC-013 | Returns are calculated using price-to-price percentage change. |
| BR-SEC-014 | Volatility is annualized from daily returns: sigma_annual = sigma_daily x sqrt(252). |
| BR-SEC-015 | Beta is calculated as the covariance(security returns, benchmark returns) / variance(benchmark returns). |
| BR-SEC-016 | Max drawdown = (peak - trough) / peak x 100 over the selected period. |

## Notes

The default benchmark is S&P 500 for US equities. Beta is calculated using 2 years of weekly returns (104 data points minimum). For securities with insufficient history, beta may not be displayed.
