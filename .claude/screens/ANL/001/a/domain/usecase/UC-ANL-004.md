# UC-ANL-004: ViewRiskTab

> **Screen**: ANL-001
> **Bounded Context**: Portfolio Analytics (Supporting — Domain Service)
> **Actor**: Portfolio Manager, CFO
> **Trigger**: Click Risk tab on ANL-001

## Use Case Description

The actor views risk metrics for the portfolio including Value at Risk (VaR), CVaR, maximum drawdown, Sharpe ratio, and Sortino ratio with period-based calculations. This provides a quantitative assessment of portfolio risk exposure.

## Precondition

ANL-001 loaded; Risk tab active; historical price data available.

## Postcondition

Risk metrics displayed with VaR/CVaR/MDD indicators.

## Flow

### Main Flow
1. Actor clicks the Risk tab on ANL-001.
2. System emits TabChanged event with tab name "Risk".
3. System displays period selector for risk calculation: 1Y, 3Y, 5Y (default 1Y).
4. System retrieves historical price data for all holdings for the selected period.
5. System calculates risk metrics:
   - Value at Risk (VaR) at 95% confidence level
   - Conditional VaR (CVaR) at 95% confidence level
   - Maximum Drawdown (MDD) with peak and trough dates
   - Sharpe Ratio
   - Sortino Ratio
   - Portfolio volatility (annualized standard deviation)
6. System displays risk metrics in a dashboard format with visual indicators.
7. System displays a drawdown chart showing portfolio value vs peak over time.
8. System emits RiskMetricsLoaded event.

### Alternative Flows
- **AF-1**: Actor selects a longer period with insufficient data → System shows "Insufficient data for [N]Y period; using available [M]Y of data."
- **AF-2**: Portfolio has no price history → System shows empty state with message "Cannot calculate risk metrics without historical price data."

### Exception Flows
- **EF-1**: Historical data service unavailable → System shows error; risk metrics cannot be displayed.
- **EF-2**: Portfolio contains illiquid assets with sparse price data → System uses interpolation with a warning banner; notes the limitation in the calculation.

## Domain Events Emitted

| Event | When |
|---|---|
| TabChanged | After Risk tab is selected |
| PeriodChanged | When actor changes the risk calculation period |
| RiskMetricsLoaded | After risk metrics are calculated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-001 | Extends |
| UC-ANL-005 | Related (rebalance may consider risk metrics) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-014 | VaR is calculated using historical simulation method with daily returns |
| BR-ANL-015 | CVaR = Expected return given that return is in the worst 5% tail |
| BR-ANL-016 | Maximum Drawdown = (Trough Value - Peak Value) / Peak Value |
| BR-ANL-017 | Sortino Ratio = (Portfolio Return - Target Return) / Downside Deviation |
| BR-ANL-018 | Risk metrics are annualized using the square-root-of-time rule for periods < 1 year |

## Notes

VaR is reported as both an absolute amount and a percentage of portfolio value. The confidence level (95%) is configurable. The drawdown chart should highlight the deepest drawdown period in a distinct color. All calculations use the FormulaCatalog.
