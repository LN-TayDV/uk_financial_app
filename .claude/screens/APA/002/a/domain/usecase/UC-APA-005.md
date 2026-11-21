# UC-APA-005: ViewDPO

> **Screen**: APA-002
> **Bounded Context**: Accounts Payable Analysis (APAR)
> **Actor**: CFO, KTT
> **Trigger**: Click DPO card on APA-002

## Use Case Description

The actor views the Days Payable Outstanding metric and its time-series trend (12M/24M) showing how quickly the company pays its suppliers, including early payment savings opportunity.

## Precondition

APA-002 loaded; historical AP data available for trend.

## Postcondition

DPO value and trend displayed; early payment savings shown if applicable.

## Flow

### Main Flow
1. Actor clicks DPO card on APA-002.
2. System retrieves the current DPO value: DPO = avg_AP / cost_of_sales * days (per period).
3. System retrieves historical DPO series (DPOSeries) for the selected window (12M or 24M).
4. System calculates early_payment_savings for the period if early payment discounts are available.
5. System displays the DPO card with current value, trend chart, and early payment savings.

### Alternative Flows
- **AF-1**: Historical data spans less than requested window → System shows available data; truncates chart axis.
- **AF-2**: No early payment discount terms defined → System hides early payment savings section.

### Exception Flows
- **EF-1**: No cost of sales data → DPO cannot be calculated; system displays N/A.
- **EF-2**: DPO > 45 days → System displays warning indicator per BR-007.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-APA-004 | Parent; DPO is a detail of AP aging. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-004 | early_payment_savings = sum(amount * discount% * days_saved / 365). |
| BR-006 | DPO = avg_AP / cost_of_sales * days. avg_AP is the average of opening and closing AP for the period. |
| BR-007 | DPO target <= 30 days; >45 = warning. |

## Notes

DPO is a key input to the Cash Conversion Cycle (CCC) alongside DSO and DIO.
