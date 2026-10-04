# UC-APA-004: ViewPayables

> **Screen**: APA-002
> **Bounded Context**: Accounts Payable Analysis (APAR)
> **Actor**: CFO, KTT
> **Trigger**: Open APA-002 screen

## Use Case Description

The actor views the AP aging grid showing open payables grouped by supplier with aging buckets, total payables, and payment schedule for the next 7 days.

## Precondition

AP snapshot exists for selected as_of date; at least one open invoice.

## Postcondition

AP aging grid displayed with buckets, totals, and 7-day payment schedule.

## Flow

### Main Flow
1. Actor opens APA-002 screen.
2. System loads AP snapshot for the selected as_of date.
3. System groups open invoices by supplier (vendor).
4. System calculates aging buckets per APBucket enum (CURRENT/PD1_30/PD31_60/PD61_90/PD90P).
5. System computes totalPayables and identifies invoices due in the next 7 days (ScheduleItem).
6. System displays the AP aging grid with per-supplier and per-bucket totals, plus the 7-day payment schedule.

### Alternative Flows
- **AF-1**: No AP snapshot for selected date → System shows empty state with last available snapshot date.
- **AF-2**: Supplier has no open invoices → Row excluded from grid.

### Exception Flows
- **EF-1**: Data freshness is STALE/FAILED/NO_DATA → System displays warning banner; stale indicator shown.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-APA-005 | Extends; DPO view accessible from APA-002. |
| UC-APA-006 | Related; credit utilization for supplier counterpart. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-001 | Sum of all buckets = totalPayables. |
| BR-005 | due_in_7_days = sum(amount) where due_date in [as_of, as_of+7]. |

## Notes

The 7-day payment schedule (EarlyPaymentSavings) shows how much early payment discount the company could capture by paying early.
