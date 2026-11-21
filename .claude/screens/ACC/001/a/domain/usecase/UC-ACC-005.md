# UC-ACC-005: DrillDownToBreach

> **Screen**: ACC-001
> **Bounded Context**: Cash Flow & Liquidity Management (Financial Decision Support)
> **Actor**: CFO, KTT
> **Trigger**: Click on a row marked with BREACH status in ACC-001

## Use Case Description

The actor drills into a breach period to view the specific date, threshold level, cumulative balance at breach, and projected recovery actions. This enables the treasury team to understand liquidity shortfall events and plan remediation.

## Precondition

A cash flow movement is marked BREACH; ACC-001 is loaded.

## Postcondition

Breach detail panel displayed with date, threshold, and shortfall amount.

## Flow

### Main Flow
1. Actor clicks on a row marked with BREACH status in ACC-001.
2. System highlights the breach row.
3. System retrieves breach context: breach date, threshold level (configurable per account), cumulative balance at the breach moment, shortfall amount (threshold minus balance), and duration of breach period.
4. System displays a breach detail panel showing: Date of breach, Threshold level, Balance at breach, Shortfall amount, Recovery projection (if available), and Related movements.
5. System shows any configured recovery actions or notes associated with this breach period.

### Alternative Flows
- **AF-1**: Breach has associated recovery plan → System displays the recovery plan with projected recovery date and required actions.
- **AF-2**: Multiple consecutive breach rows → System groups them as a single BreachPeriod entity with start and end dates.

### Exception Flows
- **EF-1**: Breach record not found → System shows error; the breach row may represent a transient calculation state.
- **EF-2**: Threshold configuration missing → System shows breach details with threshold as "Not configured" and prompts KTT to set threshold.

## Domain Events Emitted

| Event | When |
|---|---|
| BreachDetected | When the breach detail is accessed (re-affirmed) |
| CashPositionUpdated | After breach details are loaded |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-ACC-001 | Extends |

## Business Rules

| Rule ID | Rule |
|---|---|
| BR-ACC-014 | BREACH status is determined when cumulative balance < treasury threshold for any day |
| BR-ACC-015 | Shortfall amount = Threshold level - Cumulative balance at breach moment |
| BR-ACC-016 | BreachPeriod entity must capture: startDate, endDate, threshold, balanceAtBreach, shortfallAmount |
| BR-ACC-017 | A recovery projection is calculated based on projected inflows and outflows in the next 5 business days |

## Notes

Breach periods are significant treasury events. The detail panel should also show the chain of movements that led to the breach, enabling root cause analysis. The recovery projection uses a simple linear forecast based on the last 7 days of cash flow velocity.
