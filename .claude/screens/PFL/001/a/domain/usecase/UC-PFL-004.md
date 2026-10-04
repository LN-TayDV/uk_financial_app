# UC-PFL-004: ViewPerformance

> **Screen**: PFL-001 (Performance section)
> **Bounded Context**: Portfolio Management
> **Actor**: Investor, Portfolio Manager
> **Trigger**: Click Performance section on PFL-001

## Use Case Description

The actor views portfolio performance metrics including total return, YTD return, Sharpe ratio, and benchmark comparison with period-based filtering.

## Precondition

A portfolio is selected from PFL-001; historical price data is available.

## Postcondition

Performance metrics displayed with benchmark comparison for the selected period.

## Flow

### Main Flow
1. Actor clicks the Performance section tab on PFL-001.
2. System retrieves the selected Portfolio entity and its transaction history.
3. System calculates time-weighted return (TWR) for the portfolio over the selected period.
4. System calculates YTD return as percentage change from January 1 to current date.
5. System computes the Sharpe ratio using historical returns and risk-free rate.
6. System retrieves the benchmark index performance for the same period.
7. System calculates relative return = portfolio return - benchmark return.
8. System displays performance metrics panel: total return, YTD return, Sharpe ratio, max drawdown, volatility.
9. System displays a line chart comparing portfolio vs benchmark over the selected period.
10. Actor can filter by period: 1M, 3M, 6M, YTD, 1Y, 3Y, 5Y, ALL.

### Alternative Flows
- **AF-1**: Historical data insufficient for the selected period → System adjusts the period to the longest available and shows an informational message.
- **AF-2**: No benchmark configured for the portfolio → System displays portfolio performance only without relative comparison.

### Exception Flows
- **EF-1**: Transaction history unavailable → System displays a warning and falls back to NAV-only return calculation.

## Domain Events Emitted

| Event | When |
|---|---|
| PerformanceViewed | After performance metrics are calculated and displayed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-PFL-001 | Extends (parent screen) |
| UC-ANL-001 | References (portfolio performance is an input to analysis) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-PFL-013 | Sharpe ratio = (portfolio return - risk-free rate) / portfolio standard deviation. |
| BR-PFL-014 | Risk-free rate is sourced from the current 90-day Treasury bill yield. |
| BR-PFL-015 | YTD return is calculated using the NAV-to-NAV method. |
| BR-PFL-016 | Period returns use geometric linking of sub-period returns. |

## Notes

Benchmark is configurable per portfolio (default: relevant market index). Performance attribution decomposition is available via ANL-001.
