# UC-TSX-004: ViewTrendAnalysis

> **Screen**: TSX-003
> **Bounded Context**: Time Series Analytics — Trend
> **Actor**: CFO, KTT
> **Trigger**: Open TSX-003 screen or click Trend tab

## Use Case Description

The actor views trend analysis for selected KPIs showing directional trends, growth rates, seasonality patterns, and statistical significance over the configured period range.

## Precondition

Multiple periods of data available; at least one metric selected.

## Postcondition

Trend analysis displayed with charts, trend lines, and seasonal patterns.

## Flow

### Main Flow
1. User opens TSX-003 from the main menu or clicks the Trend tab on TSX-001.
2. System loads the selected metric(s) and period range.
3. System retrieves historical KPI values for the configured period range.
4. System calculates TrendDirection (increasing, decreasing, stable) and TrendStrength (strong, moderate, weak) based on regression analysis.
5. System detects SeasonalityPattern by decomposing the time series into trend, seasonal, and residual components.
6. System performs statistical significance testing on the trend.
7. System renders the trend chart with: actual data line, trend line, confidence intervals, and seasonality overlay.
8. System displays the trend summary panel showing: average growth rate, trend direction, strength indicator, and seasonality coefficient.

### Alternative Flows
- **AF-1**: Insufficient data for seasonality detection (fewer than 12 periods) → System performs linear trend analysis only and displays a note that seasonality requires more data.
- **AF-2**: No clear trend detected → System displays flat trend line with a stable indicator.
- **AF-3**: User switches to CAGR analysis mode → System calculates compound annual growth rate and overlays it on the chart.

### Exception Flows
- **EF-1**: Single data point → System cannot perform trend analysis and displays an error message requesting more data.
- **EF-2**: All zero values → System displays a flat line with zero variance indicator.

## Domain Events Emitted

| Event | When |
|---|---|
| TrendAnalysisViewed | When TSX-003 screen is loaded |
| TrendLineCalculated | When trend analysis is performed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TSX-001 | Related: metric and period selection shared |
| UC-TSX-002 | Related: period range changes trigger trend recalculation |
| UC-TSX-003 | Related: metric comparison context from TSX-002 |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-016 | TrendDirection is determined by the sign of the linear regression slope |
| BR-TSX-017 | TrendStrength is determined by the R-squared coefficient of the regression |
| BR-TSX-018 | SeasonalityPattern is detected using seasonal decomposition (STL or classical) with minimum 12 periods |
| BR-TSX-019 | Statistical significance is evaluated at the 95% confidence level |
| BR-TSX-020 | CAGR calculation requires at least 2 periods: CAGR = (EndValue / StartValue)^(1/n) - 1 |

## Notes

Trend analysis is most reliable with at least 24 periods of monthly data (2 years). Shorter series may show spurious trends. Always combine statistical analysis with domain knowledge when interpreting results.
