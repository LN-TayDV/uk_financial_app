# UC-CAS-010: ViewStressTestResults

> **Screen**: CAS-102
> **Bounded Context**: Cash Flow Analysis — Stress Testing
> **Actor**: CFO, KTT
> **Trigger**: Open CAS-102 screen

## Use Case Description

The actor views stress test results showing how the company's cash position performs under adverse conditions (market shock, payment delays, funding constraints), including the survival horizon and breach dates.

## Precondition

Stress test has been run; assumptions configured.

## Postcondition

Stress test results displayed with survival horizon and breach indicators.

## Flow

### Main Flow
1. Actor opens CAS-102 screen.
2. System retrieves StressTest configuration and assumptions (StressScenario, stress parameters).
3. System calculates StressResult by applying stress factors to the cash flow model.
4. System computes SurvivalHorizon: the number of months the company can sustain operations under stress before cash breach.
5. System identifies breach dates: when projected cash falls below minimum threshold.
6. System displays stress test results with survival horizon, breach dates, and cash position projection chart.

### Alternative Flows
- **AF-1**: Stress test not yet run → System prompts to run the stress test first.
- **AF-2**: Actor adjusts stress parameters → System re-runs the stress test and refreshes results.

### Exception Flows
- **EF-1**: Survival horizon < 3 months → System displays CRITICAL severity indicator.
- **EF-2**: No breach date found → System displays "No breach within projection period" with survival horizon.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-007 | Consumer; stress test results inform risk severity. |
| UC-CAS-008 | Related; scenarios as comparison baseline. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | SurvivalHorizon = months until cash balance < minimum threshold. BreachDate = first period where projected cash < minimum threshold. |

## Notes

Stress test is a special case of scenario planning focused on adverse conditions. Multiple stress scenarios can be defined and compared.
