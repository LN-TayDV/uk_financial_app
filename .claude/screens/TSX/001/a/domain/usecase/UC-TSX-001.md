# UC-TSX-001: ViewMultiPeriodAnalysis

> **Screen**: TSX-001
> **Bounded Context**: Time Series Analytics (Core — Analysis Service)
> **Actor**: CFO, KTT, GD
> **Trigger**: Open TSX-001 screen from menu

## Use Case Description

The actor views the multi-period analysis workspace showing a data table and chart of selected KPIs across multiple periods, with configurable period range, grain, and analysis mode.

## Precondition

Period spine configured; financial data imported for at least one period.

## Postcondition

Multi-period table and chart displayed with selected metrics and periods.

## Flow

### Main Flow
1. User navigates to TSX-001 from the main menu.
2. System loads the user's favorite metrics (from TSX-101) as default selections.
3. System loads the default period range from the current period configuration.
4. System retrieves KPI values for the selected metrics across all periods in the configured range.
5. System constructs the data table with periods as rows and metrics as columns.
6. System renders the corresponding chart (line chart for time series, bar chart for comparison).
7. System displays the workspace with: metric selector panel, period range controls (TuKy, DenKy), grain selector (MONTHLY/QUARTERLY/YEARLY), analysis mode selector (RANGE/YTD/QTD/MTD/CAGR/SINGLE), and data table with chart.

### Alternative Flows
- **AF-1**: No metrics selected → System displays the metric selector with favorites pre-loaded and an empty chart area.
- **AF-2**: No data for selected period range → System displays empty chart with a message indicating no data is available for the selected range.
- **AF-3**: User applies a saved preset (from TSX-101) → System loads the preset's metric selection, period range, and display configuration.

### Exception Flows
- **EF-1**: Period spine not configured → System redirects to TSX-102 with a prompt to configure the period spine.
- **EF-2**: KPI calculation error → System displays available data and marks the affected metric with an error indicator.

## Domain Events Emitted

| Event | When |
|---|---|
| MultiPeriodAnalysisViewed | When TSX-001 screen is loaded |
| MetricSelected | When a metric is added to or removed from the analysis |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TSX-002 | Extends: user can configure period range from this view |
| UC-TSX-003 | Extends: user can navigate to trend analysis from this view |
| UC-TSX-004 | Extends: user can navigate to metric comparison from this view |
| UC-TSX-005 | Feeds: favorite metrics loaded as default selections |
| UC-TSX-006 | Feeds: preset packs provide saved configurations |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-001 | Grain must be one of: MONTHLY, QUARTERLY, YEARLY |
| BR-TSX-002 | TuKy (start period) must be less than or equal to DenKy (end period) |
| BR-TSX-003 | OnlyCertified filter applies OnlyCertified periods from the period spine |
| BR-TSX-004 | AnalysisMode determines the KPI calculation method: RANGE aggregates over the full range, YTD/QTD/MTD compute year/quarter/month-to-date |
| BR-TSX-005 | CAGR mode requires at least 2 periods of data for calculation |
| BR-TSX-006 | KPI values must be sourced from certified periods when OnlyCertified is enabled |

## Notes

The multi-period workspace is the primary analytical tool for financial performance review. Damodaran BC-3 (Time Spine) and BC-5 (Performance KPIs) govern the underlying data model. The brush chart interaction allows sub-range selection within the main chart.
