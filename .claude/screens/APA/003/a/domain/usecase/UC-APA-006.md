# UC-APA-006: ViewCreditUtilization

> **Screen**: APA-003
> **Bounded Context**: Accounts Payable / Receivable (APAR)
> **Actor**: CFO, KTT
> **Trigger**: Open APA-003 screen

## Use Case Description

The actor views the credit utilization dashboard showing each customer's credit limit, current utilization (open AR / credit limit), available credit, and credit status (WITHIN_LIMIT / NEAR_LIMIT / OVER_LIMIT).

## Precondition

Partner data from APA-101 is loaded; AR snapshot available.

## Postcondition

Credit utilization displayed per customer with status indicators.

## Flow

### Main Flow
1. Actor opens APA-003 screen.
2. System loads all Partner entities of type CUSTOMER with their EffectiveCreditLimit and Utilization.
3. System retrieves open AR amounts per customer from AR snapshot.
4. System calculates AvailableCredit = effective_limit - open_AR.
5. System determines CreditLimitStatus per customer:
   - OVER_LIMIT: utilization >= 100%
   - NEAR_LIMIT: utilization >= warningPct (e.g., 80%)
   - WITHIN_LIMIT: utilization < warningPct
   - UNKNOWN: effective_limit is null or zero
6. System displays the credit utilization grid with utilization bar, available credit, and status.

### Alternative Flows
- **AF-1**: Customer has no EffectiveCreditLimit defined → Status = UNKNOWN; available credit shown as N/A.
- **AF-2**: No open AR for a customer → Utilization = 0%; available credit = effective limit.

### Exception Flows
- **EF-1**: Partner data not loaded from APA-101 → System prompts to configure partners first.
- **EF-2**: AR snapshot stale → Warning banner displayed; utilization values marked as approximate.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-APA-007 | Prerequisites; partner data sourced from APA-101. |
| UC-APA-001 | Related; AR aging underlying the utilization calculation. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-004 | OVER_LIMIT when utilization >= 100%. |
| BR-005 | utilization = open_amount / effective_limit * 100. |
| BR-101-01 | creditLimit > 0. |
| BR-101-04 | warningPct in [50, 100]. |

## Notes

Credit utilization dashboard is sorted by utilization percentage descending to highlight the highest-risk customers first.
