# UC-CAS-005: ViewSolvencyRatios

> **Screen**: CAS-002
> **Bounded Context**: Cash Flow Analysis
> **Actor**: CFO, KTT, GD
> **Trigger**: Open CAS-002 screen

## Use Case Description

The actor views solvency ratios (current ratio, quick ratio, cash ratio, interest coverage) calculated from balance sheet and income statement data, with trend over selectable periods.

## Precondition

Financial statements imported for the period.

## Postcondition

Solvency ratios displayed with values and trend indicators.

## Flow

### Main Flow
1. Actor opens CAS-002 screen.
2. System retrieves balance sheet data for the selected period(s).
3. System retrieves income statement data for the selected period(s).
4. System calculates CurrentRatio = Current Assets / Current Liabilities.
5. System calculates QuickRatio = (Current Assets - Inventory) / Current Liabilities.
6. System calculates CashRatio = Cash / Current Liabilities.
7. System calculates InterestCoverage = EBIT / Interest Expense.
8. System retrieves historical values to compute trend.
9. System displays all ratios with current values and trend chart.

### Alternative Flows
- **AF-1**: Multiple periods selected → System shows multi-period comparison table and trend chart.
- **AF-2**: No inventory data → QuickRatio falls back to CashRatio approach.

### Exception Flows
- **EF-1**: Interest expense = 0 → Interest Coverage shown as N/A (infinite).
- **EF-2**: Current liabilities = 0 → Ratios shown as N/A.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-006 | Extends; multiples tab on CAS-002. |
| UC-CAS-007 | Related; risk metrics context. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | CurrentRatio = Current Assets / Current Liabilities. QuickRatio = (Current Assets - Inventory) / Current Liabilities. CashRatio = Cash / Current Liabilities. InterestCoverage = EBIT / Interest Expense. |

## Notes

These ratios are key inputs for UC-CAS-007 (Risk Metrics) and UC-CFN-005 (Solvency Dashboard).
