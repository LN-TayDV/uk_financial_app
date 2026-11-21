# UC-CFN-006: ViewCapitalBudgeting

> **Screen**: CFN-003
> **Bounded Context**: CFO Analytics — Capital Allocation
> **Actor**: CFO, KTT
> **Trigger**: Open CFN-003 screen

## Use Case Description

The actor views the capital budgeting dashboard with project proposals, their projected cash flows, and key investment metrics (NPV, IRR, Payback Period) to support capital allocation decisions.

## Precondition

At least one project proposal exists.

## Postcondition

Project list displayed with investment metrics.

## Flow

### Main Flow
1. Actor opens CFN-003 screen.
2. System retrieves all ProjectCashFlow entities (proposals with projected cash flows).
3. System calculates PaybackPeriod for each project (cumulative cash flows to recover initial investment).
4. System calculates NPV using the configured discount rate.
5. System calculates IRR for each project.
6. System calculates MIRR if both finance rate and reinvestment rate are provided.
7. System displays the project list sorted by NPV (default), with metrics columns: NPV, IRR, Payback, MIRR.

### Alternative Flows
- **AF-1**: Filter by project status → System filters to Active, Approved, or Rejected projects.
- **AF-2**: Sort by different metric → System re-sorts the project list.

### Exception Flows
- **EF-1**: IRR cannot be solved (unusual cash flow pattern) → IRR shown as N/A with explanation.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-007 | Extends; evaluate individual project with detailed calculation. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | NPV = sum of discounted cash flows minus initial investment. IRR = discount rate where NPV = 0. PaybackPeriod = periods to recover initial investment. MIRR = modified IRR with separate finance and reinvestment rates. |

## Notes

Projects are sorted by NPV descending by default. The default discount rate is WACC from UC-CFN-002.
