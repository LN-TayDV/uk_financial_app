# UC-ANL-006: ViewRebalanceRecommendations

> **Screen**: ANL-002
> **Bounded Context**: Portfolio Rebalancing
> **Actor**: Portfolio Manager
> **Trigger**: Open ANL-002 screen from ANL-001 Rebalance tab

## Use Case Description

The actor views detailed rebalancing recommendations including drift analysis, proposed trades with quantities and estimated prices, and total estimated fees. This screen provides the full rebalancing workflow for evaluating and acting on allocation drift.

## Precondition

Target allocation configured; portfolio holdings loaded.

## Postcondition

Rebalance recommendations displayed with all proposed trades and drift analysis.

## Flow

### Main Flow
1. Actor opens ANL-002 from ANL-001 Rebalance tab.
2. System loads portfolio context (portfolio ID, name, currency).
3. System loads TargetAllocation aggregate for the portfolio.
4. System loads current portfolio holdings and market prices.
5. System calculates drift analysis for each allocation segment:
   - Segment name, current %, target %, drift %, drift threshold status
6. System generates proposed trades:
   - For each segment exceeding drift threshold, calculate the trade needed to bring it to target
   - Determine security to buy/sell (for sector/asset class drift, pick the most liquid representative)
7. System calculates total estimated fees (brokerage + slippage estimates).
8. System displays the recommendation view:
   - Summary panel: Total sell value, Total buy value, Net cash flow, Estimated total fees
   - Drift table: per-segment current vs target with drift
   - Trade recommendations: security, action (BUY/SELL), quantity, estimated price, estimated value, estimated cost
9. System emits RebalanceTriggered event.

### Alternative Flows
- **AF-1**: Drift is within threshold for all segments → System displays "Portfolio is within tolerance" summary with no trades listed.
- **AF-2**: Actor changes drift threshold → System recalculates and updates recommendations.

### Exception Flows
- **EF-1**: Target allocation not configured → System shows configuration prompt; actor must set target allocation first.
- **EF-2**: Market prices unavailable for a holding → System marks that recommendation as "Price unavailable" and excludes from trade list.

## Domain Events Emitted

| Event | When |
|---|---|
| RebalanceTriggered | After recommendations are loaded |
| AllocationLoaded | After drift analysis is computed |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-005 | Called from; extends |
| UC-ANL-007 | Is-extended-by |
| UC-ANL-008 | Is-extended-by |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-024 | DriftItem entity captures: segmentType, segmentName, currentPct, targetPct, driftPct, threshold |
| BR-ANL-025 | ProposedTrade entity captures: securityId, action, quantity, estimatedPrice, estimatedValue, estimatedCost |
| BR-ANL-026 | Total estimated fees = sum of all ProposedTrade.estimatedCost |
| BR-ANL-027 | Recommendations are scoped to a single portfolio; cross-portfolio rebalancing is not supported |

## Notes

The DriftItem and ProposedTrade entities belong to the RebalanceAnalysis aggregate. This aggregate is responsible for managing the recommendation lifecycle (GENERATED -> ACCEPTED/REJECTED). When a recommendation is accepted, the ProposedTrade entities are converted to order drafts in the ORD domain.
