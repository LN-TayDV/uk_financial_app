# UC-APA-001: ViewReceivables

> **Screen**: APA-001
> **Bounded Context**: Accounts Receivable Analysis (APAR)
> **Actor**: CFO, KTT
> **Trigger**: Open APA-001 screen

## Use Case Description

The actor views the AR aging grid showing open receivables grouped by customer with aging buckets (CURRENT, PD1_30, PD31_60, PD61_90, PD90P), total receivables, and overdue rate.

## Precondition

AR snapshot exists for the selected as_of date; at least one open invoice.

## Postcondition

AR aging grid displayed with buckets, totals, and overdue rate.

## Flow

### Main Flow
1. Actor opens APA-001 screen.
2. System loads AR snapshot for the selected as_of date.
3. System groups open invoices by customer.
4. System calculates aging buckets per ARBucket enum (CURRENT/PD1_30/PD31_60/PD61_90/PD90P) using days_past_due.
5. System computes totalReceivables (sum of all buckets) and overdue_rate.
6. System displays the AR aging grid with per-customer and per-bucket totals.

### Alternative Flows
- **AF-1**: No AR snapshot for selected date → System shows empty state with last available snapshot date.
- **AF-2**: Customer has no open invoices → Row excluded from grid.

### Exception Flows
- **EF-1**: Data freshness is STALE/FAILED/NO_DATA → System displays warning banner; stale or no data indicator shown per BR rule.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-APA-002 | Extends; DSO view accessible from APA-001. |
| UC-APA-003 | Extends; drilling into customer/bucket from APA-001. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-001 | Sum of all buckets = totalReceivables. |
| BR-002 | days_past_due = as_of - due_date. |
| BR-003 | Bucket assignment by DPD ranges: CURRENT (DPD <= 0), PD1_30 (1-30), PD31_60 (31-60), PD61_90 (61-90), PD90P (90+). |
| BR-007 | overdue_rate = sum(PD* buckets) / total * 100. |

## Notes

Credit limit status (WITHIN_LIMIT/NEAR_LIMIT/OVER_LIMIT/UNKNOWN) is derived from Utilization VO per customer.
