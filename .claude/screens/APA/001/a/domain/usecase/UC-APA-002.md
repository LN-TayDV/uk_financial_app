# UC-APA-002: ViewDSO

> **Screen**: APA-001
> **Bounded Context**: Accounts Receivable Analysis (APAR)
> **Actor**: CFO, KTT
> **Trigger**: Click DSO card/section on APA-001, or DSO trend button

## Use Case Description

The actor views the Days Sales Outstanding metric and its time-series (12M/24M trend) showing how quickly the company collects receivables over time.

## Precondition

APA-001 loaded; historical AR data available for trend.

## Postcondition

DSO value and trend chart displayed.

## Flow

### Main Flow
1. Actor clicks DSO card or trend button on APA-001.
2. System retrieves the current DSO value: DSO = avg_AR / credit_sales * days (per period).
3. System retrieves historical DSO series (DSOSeries) for the selected window (12M or 24M).
4. System displays the DSO card with current value and a trend chart.

### Alternative Flows
- **AF-1**: Historical data spans less than requested window → System shows available data; truncates chart axis to available range.

### Exception Flows
- **EF-1**: No credit sales data → DSO cannot be calculated; system displays N/A with explanation.
- **EF-2**: Data freshness is STALE/FAILED/NO_DATA → System displays warning; DSO value shown with stale indicator.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-APA-001 | Parent; DSO is a detail of AR aging. |
| UC-APA-003 | Related; drill-down available from DSO context. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-008 | DSO = avg_AR / credit_sales * days. avg_AR is the average of opening and closing AR for the period. |

## Notes

DSO trend is calculated monthly. The CCC (Cash Conversion Cycle) uses DSO as an input component alongside DIO and DPO.
