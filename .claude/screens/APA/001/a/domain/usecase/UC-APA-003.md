# UC-APA-003: ViewAgingBreakdown

> **Screen**: APA-001
> **Bounded Context**: Accounts Receivable Analysis (APAR)
> **Actor**: CFO, KTT
> **Trigger**: Click on a customer row or bucket in APA-001

## Use Case Description

The actor drills into the aging breakdown for a specific customer or bucket to see individual invoices with due dates, amounts, days past due, and credit limit status.

## Precondition

APA-001 loaded; at least one customer/invoice exists.

## Postcondition

Aging breakdown displayed with individual invoices and DPD values.

## Flow

### Main Flow
1. Actor clicks on a customer row or a specific bucket cell in APA-001.
2. System retrieves all AROpenItem entities for the selected customer (or filtered by bucket).
3. System calculates days_past_due for each invoice: as_of - due_date.
4. System retrieves credit limit status (CreditLimitStatus) per customer: WITHIN_LIMIT / NEAR_LIMIT / OVER_LIMIT / UNKNOWN.
5. System displays the breakdown: invoice reference, due date, open amount, days past due, bucket, credit limit status.

### Alternative Flows
- **AF-1**: Actor clicks on a bucket column header → System filters all invoices across all customers belonging to that bucket, sorted by amount descending.
- **AF-2**: No invoices in selected bucket → System shows empty state for that bucket.

### Exception Flows
- **EF-1**: Customer credit limit is UNKNOWN → System displays "N/A" for utilization and OVER_LIMIT status with warning.
- **EF-2**: Invoice due date is in the future → days_past_due = 0; bucket = CURRENT.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-APA-001 | Parent; drilling from AR aging grid. |
| UC-APA-002 | Related; DSO metric context. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-002 | days_past_due = as_of - due_date. |
| BR-003 | Bucket assignment by DPD ranges. |
| BR-004 | OVER_LIMIT when utilization >= 100%. |
| BR-005 | utilization = open_amount / effective_limit * 100. |

## Notes

Individual invoice drill-down is sorted by days_past_due descending by default, highlighting the most overdue items.
