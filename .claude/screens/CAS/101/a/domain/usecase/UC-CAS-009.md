# UC-CAS-009: CompareScenarios

> **Screen**: CAS-101
> **Bounded Context**: Cash Flow Analysis — Scenario Planning
> **Actor**: CFO, KTT
> **Trigger**: Select two or more scenarios to compare on CAS-101

## Use Case Description

The actor selects specific scenarios and compares their cash flow projections side by side, identifying key differences in assumptions and outcomes.

## Precondition

At least 2 scenarios exist.

## Postcondition

Scenario comparison table/chart displayed showing differences.

## Flow

### Main Flow
1. Actor selects two or more scenarios from the scenario list on CAS-101.
2. System retrieves ScenarioResult for each selected scenario.
3. System aligns results by time period and metric.
4. System computes delta between each non-base scenario and the base case.
5. System displays a comparison table: rows = time periods/metrics, columns = scenarios, cells = values and delta percentages.
6. System displays a comparison chart showing projected cash positions over time for all selected scenarios.

### Alternative Flows
- **AF-1**: Actor deselects a scenario → System removes it from comparison; recalculates deltas.
- **AF-2**: Actor selects only one scenario → System shows a single-scenario view with its assumption details.

### Exception Flows
- **EF-1**: Scenarios have different time horizons → System aligns to the overlapping period; flags extrapolation.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-008 | Parent; entry point to scenario comparison. |
| UC-CAS-010 | Related; stress test as a special scenario comparison. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | Delta = (scenario_value - base_value) / base_value * 100. |

## Notes

Comparison is always anchored to the Base scenario as the reference point. Delta columns are only shown for non-base scenarios.
