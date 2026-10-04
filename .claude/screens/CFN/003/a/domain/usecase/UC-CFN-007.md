# UC-CFN-007: EvaluateProject

> **Screen**: CFN-003
> **Bounded Context**: CFO Analytics — Capital Allocation
> **Actor**: CFO, KTT
> **Trigger**: Click Evaluate on a project in CFN-003

## Use Case Description

The actor inputs project assumptions (initial investment, cash flows, discount rate, project life) and the system calculates NPV, IRR, Payback Period, and MIRR to evaluate project viability.

## Precondition

Project data exists in CFN-003.

## Postcondition

Project evaluation results displayed with all capital budgeting metrics.

## Flow

### Main Flow
1. Actor clicks "Evaluate" on a project row in CFN-003.
2. System loads the ProjectCashFlow entity with pre-populated cash flow assumptions.
3. Actor reviews and adjusts: initial investment, annual cash flows, discount rate, project life, finance rate, reinvestment rate.
4. System validates inputs (positive initial investment, consistent cash flow count with project life).
5. System calculates NPV = sum of discounted cash flows minus initial investment.
6. System calculates IRR = rate where NPV = 0 (using numerical method).
7. System calculates PaybackPeriod = cumulative cash flow recovery period.
8. System calculates MIRR if finance and reinvestment rates are provided.
9. System displays the evaluation results: NPV, IRR, Payback, MIRR, and sensitivity analysis.

### Alternative Flows
- **AF-1**: Adjust discount rate → System recalculates NPV, IRR sensitivity.
- **AF-2**: Add cash flow scenario → System creates a new scenario for the project and displays side-by-side comparison.

### Exception Flows
- **EF-1**: IRR cannot be solved (no sign change in cash flows) → System displays N/A; suggests MIRR as alternative.
- **EF-2**: NPV negative → System displays WARNING that project destroys value at the given discount rate.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | Calculation-only; results are derived from inputs. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-006 | Parent; entry from project list. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | NPV = sum(CFt / (1+r)^t) - I0. IRR: solve for r where NPV = 0. PaybackPeriod = t where sum(CFt) >= I0. MIRR = ((FV of positive CFs / PV of negative CFs)^(1/n) - 1). |

## Notes

Sensitivity analysis shows how NPV and IRR change with +/- 1% and +/- 2% changes in the discount rate.
