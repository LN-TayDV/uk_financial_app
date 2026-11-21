# UC-ANL-007: AcceptRecommendation

> **Screen**: ANL-002
> **Bounded Context**: Portfolio Rebalancing
> **Actor**: Portfolio Manager
> **Trigger**: Click Accept on a proposed trade in ANL-002

## Use Case Description

The actor accepts a rebalancing recommendation, converting it into a draft order in the ORD domain for execution. Accepted trades are forwarded to the order management workflow where they undergo the standard approval process.

## Precondition

Recommendation displayed with proposed trade selected; user has approval authority.

## Postcondition

Order draft created in ORD domain; recommendation status updated.

## Flow

### Main Flow
1. Actor clicks Accept on a proposed trade in ANL-002.
2. System validates that the proposed trade is still within tolerance (prices may have changed since display).
3. System creates a DraftOrder in the ORD domain with:
   - Portfolio ID, Security ID, Action (BUY/SELL), Quantity, Estimated Price, Order Type (MARKET), Related Recommendation ID
4. System updates the RebalanceAnalysis aggregate status:
   - ProposedTrade status -> ACCEPTED
   - If all trades in the analysis are ACCEPTED or REJECTED, RebalanceAnalysis status -> COMPLETED
5. System emits an integration event to ORD domain signaling new draft order.
6. System updates the ANL-002 display to reflect the accepted status (greyed-out row with ACCEPTED badge).
7. System creates an audit log entry for the acceptance with actor, timestamp, and order reference.

### Alternative Flows
- **AF-1**: Actor accepts all recommendations at once → System processes each trade sequentially; shows progress; generates multiple draft orders.
- **AF-2**: Draft order creation fails → System shows error; recommendation remains in ACCEPTED status with error note.

### Exception Flows
- **EF-1**: User lacks approval authority → System hides Accept button; action is not available.
- **EF-2**: Proposed trade is stale (price changed significantly) → System warns actor with new price estimate; actor confirms or cancels.
- **EF-3**: ORD domain unavailable → System queues the order creation for retry; shows "Order pending" status.

## Domain Events Emitted

| Event | When |
|---|---|
| RebalanceTriggered | After recommendation is accepted |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-006 | Extends |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-028 | Only Portfolio Manager role can accept recommendations (SET-ANL-01) |
| BR-ANL-029 | Accepted trade creates a DraftOrder in ORD with order type MARKET |
| BR-ANL-030 | Accepted recommendation cannot be un-accepted; must cancel the draft order in ORD |
| BR-ANL-031 | Order quantity and estimated price may be adjusted during ORD workflow |

## Notes

The bridge between ANL and ORD domains is an integration event (no shared entities). The DraftOrder in ORD carries a reference to the ANL recommendation ID for traceability. The Portfolio Manager should review the draft order in ORD before it is submitted for execution.
