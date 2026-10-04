# UC-TSX-002: ConfigurePeriodRange

> **Screen**: TSX-001
> **Bounded Context**: Time Series Analytics (Core — Analysis Service)
> **Actor**: CFO, KTT
> **Trigger**: Change period range or grain selector on TSX-001

## Use Case Description

The actor configures the period analysis range (start period, end period, grain: monthly/quarterly/yearly) and the system recalculates all KPI values and trend indicators for the new range.

## Precondition

TSX-001 loaded; data available for requested range.

## Postcondition

Table and chart updated with new period range and grain.

## Flow

### Main Flow
1. User changes the period range by adjusting TuKy (start period) or DenKy (end period), or by selecting a different grain.
2. System validates the requested range against the PeriodSpine.
3. System checks data availability for all periods in the new range.
4. System recalculates all KPI values for the new period range and grain.
5. System updates the data table with new rows (periods) and recalculated values.
6. System refreshes the chart with the new data series.
7. System updates any trend indicators or summary statistics in the KpiTomTat panel.
8. System preserves the current metric selection and analysis mode.

### Alternative Flows
- **AF-1**: User selects a range narrower than the available data → System applies the narrower range and displays the updated analysis.
- **AF-2**: User switches grain (e.g., from MONTHLY to QUARTERLY) → System aggregates data to the new grain; chart type may change to bar chart for aggregated data.
- **AF-3**: User selects YTD/QTD/MTD mode → System recalculates period-relative values and updates the display accordingly.

### Exception Flows
- **EF-1**: Requested range exceeds PeriodSpine boundaries → System clamps to the available range and displays a notification.
- **EF-2**: Data not available for all periods in range → System loads available data and marks missing periods with null indicators.
- **EF-3**: Invalid range (TuKy > DenKy) → System rejects the input and highlights the invalid field.

## Domain Events Emitted

| Event | When |
|---|---|
| PeriodRangeConfigured | When user changes the period range or grain |
| KPIValuesRecalculated | When KPI values are recalculated for the new range |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-TSX-001 | Extends: configuration changes triggered from the view use case |
| UC-TSX-004 | Extends: trend analysis also responds to period range changes |
| UC-TSX-007 | Related: period spine limits the available range |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-TSX-007 | TuKy must be within the PeriodSpine boundaries |
| BR-TSX-008 | DenKy must be within the PeriodSpine boundaries |
| BR-TSX-009 | Grain change triggers data re-aggregation; monthly data is summed for quarterly view |
| BR-TSX-010 | OnlyCertified filter must be respected when loading certified periods |
| BR-TSX-011 | YTD mode calculates from the start of the fiscal year to the current period |

## Notes

Period range configuration is a live interaction. Each change triggers an immediate recalculation. For large ranges with many metrics, consider using the OnlyCertified filter to optimize performance.
