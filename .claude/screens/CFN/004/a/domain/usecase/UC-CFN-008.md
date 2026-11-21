# UC-CFN-008: ViewLBOModel

> **Screen**: CFN-004
> **Bounded Context**: CFO Analytics — LBO
> **Actor**: CFO, Investment Analyst
> **Trigger**: Open CFN-004 screen

## Use Case Description

The actor views the LBO model showing sources and uses of funds, entry/exit multiples, projected financial statements under leverage, and key returns metrics (IRR, MoIC).

## Precondition

Target company data available; LBO scenario configured.

## Postcondition

LBO model displayed with all financial projections and return metrics.

## Flow

### Main Flow
1. Actor opens CFN-004 screen.
2. System retrieves LBO scenario: target company, entry price, debt quantum, interest rate.
3. System retrieves LBOSources: equity contribution, debt tranches and amounts.
4. System retrieves LBOUses: purchase price, fees, other uses.
5. System projects financial statements under the leverage scenario (debt repayment schedule, interest expense, EBITDA growth).
6. System calculates EntryMultiple = Enterprise Value / EBITDA at entry.
7. System calculates ExitMultiple (assumed or calculated from exit price).
8. System calculates LBOIRR and MoIC from entry, exit, and cash flows during hold period.
9. System displays the LBO model: sources & uses table, projected financials, returns metrics.

### Alternative Flows
- **AF-1**: Multiple LBO scenarios exist → System shows scenario selector; actor can switch between scenarios.
- **AF-2**: No LBO scenario configured → System prompts to create one.

### Exception Flows
- **EF-1**: Debt cannot be serviced → System displays warning; projected financials show covenant breach.
- **EF-2**: Exit multiple not set → System uses entry multiple as assumed exit multiple.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-009 | Extends; recalculate LBO returns when assumptions change. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | EntryMultiple = EV / EBITDA at entry. ExitMultiple = EV / EBITDA at exit. LBOIRR = IRR of all cash flows (equity invested, interest, distributions, exit proceeds). MoIC = exit equity / entry equity. |

## Notes

LBO model is a forward-looking projection. IRR is the primary return metric; MoIC is the secondary check.
