# UC-ANL-003: ViewAllocationTab

> **Screen**: ANL-001
> **Bounded Context**: Portfolio Analytics (Supporting — Domain Service)
> **Actor**: Investor, Portfolio Manager
> **Trigger**: Click Allocation tab on ANL-001

## Use Case Description

The actor views the portfolio allocation breakdown by sector, asset class, and security with drift percentages showing deviation from target allocation. This enables evaluation of portfolio concentration and compliance with strategic asset allocation policy.

## Precondition

ANL-001 loaded; Allocation tab active.

## Postcondition

Allocation breakdown displayed with drift indicators; target vs actual shown.

## Flow

### Main Flow
1. Actor clicks the Allocation tab on ANL-001.
2. System emits TabChanged event with tab name "Allocation".
3. System loads target allocation from the TargetAllocation aggregate (ANL-002 context).
4. System calculates current allocation by:
   - Sector breakdown (% of total portfolio value per sector)
   - Asset class breakdown (% per asset class: Equity, Fixed Income, Cash, Alternatives)
   - Security-level breakdown (top holdings as % of portfolio)
5. System calculates drift = Current allocation % - Target allocation %.
6. System displays allocation breakdown with drift indicators:
   - Green: within tolerance (drift < threshold)
   - Yellow: approaching threshold (drift between threshold and threshold*1.5)
   - Red: exceeds threshold
7. System displays a treemap or pie chart for visual allocation representation.
8. System emits AllocationLoaded event.

### Alternative Flows
- **AF-1**: No target allocation configured → System displays current allocation only with message "Target allocation not configured."
- **AF-2**: Actor toggles between Sector / Asset Class / Security view → System recalculates and re-displays the breakdown.
- **AF-3**: Portfolio is single-security → System displays single holding with 100% allocation and no drift.

### Exception Flows
- **EF-1**: Security sector classification missing → System groups unclassified securities as "Unclassified" and displays warning.
- **EF-2**: Target allocation has zero weight for a category → System shows 0% target with current % as drift.

## Domain Events Emitted

| Event | When |
|---|---|
| TabChanged | After Allocation tab is selected |
| AllocationLoaded | After allocation breakdown is calculated |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ANL-001 | Extends |
| UC-ANL-002 | Is-extended-by |
| UC-ANL-005 | Is-extended-by (Rebalance tab shows corrective actions) |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ANL-010 | Allocation percentages must sum to 100% for both current and target |
| BR-ANL-011 | Drift threshold is configurable per portfolio (default 5%) |
| BR-ANL-012 | Drift = Current % - Target % (expressed in percentage points, not relative %) |
| BR-ANL-013 | Allocation values are calculated using current market prices for holdings |

## Notes

The AllocationSegmentVO value object encapsulates: segmentType (SECTOR/ASSET_CLASS/SECURITY), segmentName, currentPercentage, targetPercentage, driftPercentage, marketValue. The drift threshold triggers a rebalance recommendation on the Rebalance tab.
