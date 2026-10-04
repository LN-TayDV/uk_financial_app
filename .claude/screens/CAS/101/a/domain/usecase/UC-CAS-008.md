# UC-CAS-008: ViewScenarioAnalysis

> **Screen**: CAS-101
> **Bounded Context**: Cash Flow Analysis — Scenario Planning
> **Actor**: CFO, KTT
> **Trigger**: Open CAS-101 screen

## Use Case Description

The actor views scenario analysis comparing multiple cash flow scenarios (Base, Optimistic, Pessimistic) side by side, showing projected cash positions, key assumptions, and variance analysis.

## Precondition

Multiple scenarios have been configured.

## Postcondition

Scenario comparison displayed with all assumptions and projections.

## Flow

### Main Flow
1. Actor opens CAS-101 screen.
2. System retrieves all Scenario entities (Base, Optimistic, Pessimistic, or custom).
3. System retrieves ScenarioAssumption values for each scenario (growth rates, cost assumptions, etc.).
4. System calculates ScenarioResult for each scenario using the cash flow model.
5. System computes variance analysis: difference between each scenario and the base case.
6. System displays the scenario overview with projected cash positions and assumption summary.

### Alternative Flows
- **AF-1**: No scenarios configured → System prompts to create the first scenario.
- **AF-2**: Actor selects a specific scenario for detailed editing → Navigates to scenario assumption editing (future scope).

### Exception Flows
- **EF-1**: Scenario model fails to converge → System displays error; suggests reviewing assumptions.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-009 | Extends; scenario comparison detail. |
| UC-CAS-007 | Consumer; risk metrics use scenario results. |
| UC-CAS-010 | Related; stress test is a special scenario type. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | ScenarioAssumption defines input parameters. ScenarioResult is the output cash position. |

## Notes

At least one "Base" scenario must exist. Optimistic and Pessimistic are defaults; users can create custom scenarios.
