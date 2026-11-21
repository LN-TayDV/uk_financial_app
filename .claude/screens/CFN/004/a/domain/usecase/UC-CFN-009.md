# UC-CFN-009: CalculateLBOIRR

> **Screen**: CFN-004
> **Bounded Context**: CFO Analytics — LBO
> **Actor**: CFO, Investment Analyst
> **Trigger**: Adjust LBO assumptions on CFN-004

## Use Case Description

The actor adjusts LBO model parameters (debt quantum, interest rate, exit multiple, hold period) and the system recalculates the LBO IRR and MoIC to assess returns under different scenarios.

## Precondition

LBO model exists in CFN-004.

## Postcondition

LBO IRR and MoIC recalculated and displayed.

## Flow

### Main Flow
1. Actor adjusts one or more LBO parameters on CFN-004 (debt quantum, interest rate, exit multiple, hold period).
2. System re-projects financial statements with the new debt quantum and interest rate.
3. System recalculates debt repayment schedule under the new assumptions.
4. System recalculates exit value using the new exit multiple and projected EBITDA.
5. System recalculates LBOIRR and MoIC.
6. System updates the returns panel with new IRR and MoIC values.
7. System highlights which parameters had the largest impact on returns.

### Alternative Flows
- **AF-1**: Actor reverts to original assumptions → System restores original values and recalculates.
- **AF-2**: Sensitivity mode: adjust multiple parameters simultaneously → System shows a sensitivity table.

### Exception Flows
- **EF-1**: Adjusted assumptions make debt unserviceable → System displays warning; shows maximum debt capacity.
- **EF-2**: Hold period < 1 year → System shows warning that IRR calculation may be unreliable for short periods.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | Calculation-only; parameters are stored and returns recalculated. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-008 | Parent; parameter adjustment is within the LBO model view. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | LBOIRR = IRR of all cash flows (equity invested at t=0, interest and principal repayments during hold, exit proceeds at t=n). MoIC = exit equity value / entry equity value. |

## Notes

IRR sensitivity to exit multiple is typically the most significant driver. A 1x change in exit EV/EBITDA often moves IRR by 2-4 percentage points.
