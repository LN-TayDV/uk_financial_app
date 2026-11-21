# UC-ANL-008: RejectRecommendation

> **Screen**: ANL-002
> **Bounded Context**: Portfolio Rebalancing
> **Actor**: Portfolio Manager
> **Trigger**: Click Reject on a proposed trade in ANL-002

## Use Case Description

The actor rejects a rebalancing recommendation without converting it to an order, optionally adding a reason for rejection. Rejected trades are recorded for audit purposes and do not propagate to the ORD domain.

## Precondition

Recommendation displayed with proposed trade selected.

## Postcondition

Recommendation marked as REJECTED; not forwarded to ORD domain.

## Flow

### Main Flow
1. Actor clicks Reject on a proposed trade in ANL-002.
2. System opens a rejection dialog with optional reason field.
3. Actor optionally enters a rejection reason (free text, max 500 chars).
4. Actor confirms rejection.
5. System updates the ProposedTrade status to REJECTED with timestamp and reason.
6. System updates the RebalanceAnalysis aggregate status:
   - If all trades in the analysis are ACCEPTED or REJECTED, RebalanceAnalysis status -> COMPLETED
7. System updates the ANL-002 display to reflect the rejected status (greyed-out row with REJECTED badge and reason if provided).
8. System creates an audit log entry for the rejection with actor, timestamp, trade details, and reason.

### Alternative Flows
- **AF-1**: Actor rejects all recommendations at once → System processes each trade; shows confirmation dialog listing all trades to be rejected; creates audit entries for each.
- **AF-2**: Actor provides no reason → System accepts rejection without reason; audit log records "No reason provided."

### Exception Flows
- **EF-1**: Recommendation has already been accepted → System hides Reject button; cannot reject an accepted trade.
- **EF-2**: User lacks authority → System hides Reject button; action is not available.

## Domain Events Emitted

| Event | When |
|---|---|
| RebalanceTriggered | After recommendation is rejected |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-006 | Extends |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-032 | Rejected recommendation must record: tradeId, rejectedBy, rejectedAt, reason (optional) |
| BR-ANL-033 | Rejected recommendation is not forwarded to ORD domain |
| BR-ANL-034 | Rejection reason is stored but does not affect portfolio state |
| BR-ANL-035 | A rejected recommendation can be re-generated if the portfolio drift later exceeds threshold again |

## Notes

Rejection reasons are valuable for portfolio management review and governance reporting. Common reasons include: "Insufficient liquidity", "Market conditions unfavorable", "Pending corporate action", "Manual override by PM". The reason field should support free text to capture any context.
