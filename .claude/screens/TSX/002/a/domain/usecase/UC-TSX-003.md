# UC-TSX-003: ViewMetricComparison

> **Screen**: TSX-002
> **Bounded Context**: Time Series Analytics — Comparison
> **Actor**: CFO, KTT
> **Trigger**: Open TSX-002 screen

## Use Case Description

The actor views a metric comparison table and chart showing multiple KPIs side by side across periods, enabling trend analysis and relative performance assessment.

## Precondition

At least 2 metrics selected; data available for selected periods.

## Postcondition

Metric comparison displayed with table and chart.

## Flow

### Main Flow
1. User opens TSX-002 from the main menu or navigates from TSX-001.
2. System loads the selected metrics and period range (defaults from TSX-001 session or system defaults).
3. System retrieves KPI values for all selected metrics across the configured periods.
4. System constructs a comparison table with metrics as rows and periods as columns (TablePivot configuration).
5. System renders a comparative chart (grouped bar chart or overlapping line chart based on metric scale compatibility).
6. System calculates and displays comparative indicators: period-over-period change, growth rate, and relative ranking of metrics.
7. System displays the PeerGroup comparison panel if configured (comparing against sector averages or benchmarks).

### Alternative Flows
- **AF-1**: Only 1 metric selected → System prompts the user to select at least one additional metric.
- **AF-2**: Metrics with incompatible scales selected → System applies dual-axis charting or normalization and displays a legend explaining the display mode.

### Exception Flows
- **EF-1**: No data for selected metric/period combination → System displays N/A for the affected cells and excludes them from chart rendering.
- **EF-2**: All selected metrics lack data → System displays an empty comparison view with a data availability message.

## Domain Events Emitted

| Event | When |
|---|---|
| MetricComparisonViewed | When TSX-002 screen is loaded |
| MetricComparisonConfigured | When user changes comparison parameters |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TSX-001 | Related: metric selection and period range shared with TSX-001 |
| UC-TSX-004 | Related: trend analysis context from TSX-003 |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-012 | MetricComparison requires a minimum of 2 metrics |
| BR-TSX-013 | Period-over-period change is calculated as (Current - Previous) / Previous |
| BR-TSX-014 | Metrics are ranked by growth rate in the comparative analysis panel |
| BR-TSX-015 | PeerGroup benchmarks must be sourced from approved data providers |

## Notes

Metric comparison is most effective when comparing metrics within the same unit or scale. Use normalization for cross-scale comparisons. Damodaran BC-5 (Performance KPIs) provides the reference metric definitions.
