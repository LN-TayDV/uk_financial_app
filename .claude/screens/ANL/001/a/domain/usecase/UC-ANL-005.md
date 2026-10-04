# UC-ANL-005: ViewRebalanceTab

> **Screen**: ANL-001
> **Bounded Context**: Portfolio Analytics (Supporting — Domain Service)
> **Actor**: Portfolio Manager
> **Trigger**: Click Rebalance tab on ANL-001

## Use Case Description

The actor views the rebalancing recommendations showing which positions need to be bought or sold to return to target allocation, with threshold settings and estimated costs. This tab aggregates the drift analysis from the Allocation tab into actionable trade recommendations.

## Precondition

ANL-001 loaded; Rebalance tab active; target allocation configured.

## Postcondition

Rebalance recommendations displayed with proposed trades and drift thresholds.

## Flow

### Main Flow
1. Actor clicks the Rebalance tab on ANL-001.
2. System emits TabChanged event with tab name "Rebalance".
3. System loads current allocation (from UC-ANL-003 calculation) and target allocation.
4. System calculates drift for each allocation segment.
5. System generates proposed trades to bring each segment within drift threshold:
   - For segments exceeding threshold: SELL recommendation
   - For segments below threshold: BUY recommendation
6. System calculates estimated costs for each proposed trade (brokerage, slippage estimates).
7. System displays rebalancing recommendations with:
   - Current % vs Target % per segment
   - Proposed action (BUY/SELL) with quantity and estimated price
   - Estimated cost per trade and total estimated cost
   - Net cash flow from rebalancing
8. System displays a summary: Total sells, Total buys, Total estimated fees, Net portfolio change.
9. System emits RebalanceTriggered event.

### Alternative Flows
- **AF-1**: All positions within drift threshold → System displays "Portfolio is within tolerance. No rebalancing needed." with green indicator.
- **AF-2**: No target allocation configured → System shows message "Configure target allocation to view rebalancing recommendations."
- **AF-3**: Actor adjusts drift threshold → System recalculates proposed trades with the new threshold.

### Exception Flows
- **EF-1**: Liquidity constraints detected (insufficient cash for buys) → System shows warning with projected cash shortfall and suggests partial rebalance.

## Domain Events Emitted

| Event | When |
|---|---|
| TabChanged | After Rebalance tab is selected |
| RebalanceTriggered | After rebalancing recommendations are generated |
| AllocationLoaded | After allocation data is loaded for rebalancing |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-001 | Extends |
| UC-ANL-003 | Uses allocation data from |
| UC-ANL-006 | Is-extended-by (detailed recommendation view) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-019 | Rebalancing only recommends trades for segments where |drift| > threshold |
| BR-ANL-020 | Estimated trade price = current market price (last available) |
| BR-ANL-021 | Estimated cost = trade value * cost rate (configurable, default 0.1%) |
| BR-ANL-022 | Proposed trades must respect minimum trade size (configurable per security) |
| BR-ANL-023 | Net cash flow = Total sells - Total buys - Total estimated fees |

## Notes

The rebalancing recommendations on this tab are read-only summaries. For full acceptance/rejection workflow, the actor should navigate to ANL-002 (UC-ANL-006). The threshold is configurable per portfolio and persists across sessions.
