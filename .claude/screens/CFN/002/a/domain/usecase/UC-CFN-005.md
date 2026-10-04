# UC-CFN-005: ViewSolvencyDashboard

> **Screen**: CFN-002
> **Bounded Context**: CFO Analytics — Solvency
> **Actor**: CFO, GD, KTT
> **Trigger**: Open CFN-002 screen

## Use Case Description

The actor views the solvency dashboard showing debt ratios, interest coverage, covenant compliance status, and debt service coverage across periods.

## Precondition

Financial statements and debt data imported.

## Postcondition

Solvency dashboard displayed with all covenant and coverage metrics.

## Flow

### Main Flow
1. Actor opens CFN-002 screen.
2. System retrieves balance sheet data: total debt, equity, assets.
3. System retrieves income statement data: EBIT, interest expense.
4. System retrieves debt schedule data for covenant thresholds.
5. System calculates DebtRatio = Total Debt / Total Assets.
6. System calculates InterestCoverage = EBIT / Interest Expense.
7. System calculates DebtServiceCoverage = Operating Cash Flow / Total Debt Service.
8. System evaluates CovenantCompliance for each defined covenant.
9. System displays all solvency metrics with compliance status (PASS/FAIL/WARNING) and trend.

### Alternative Flows
- **AF-1**: Multiple debt tranches exist → System shows per-tranche breakdown.
- **AF-2**: Covenant not defined → System omits that covenant row.

### Exception Flows
- **EF-1**: Interest expense = 0 → Interest Coverage shown as N/A.
- **EF-2**: Debt schedule not available → System shows balance-sheet-based ratios only; debt service coverage flagged as N/A.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CAS-005 | Related; CAS solvency ratios overlap with CFN-002. |
| UC-CAS-007 | Related; risk metrics use solvency data. |

## Business Rules

| Rule ID | Rule |
|---|---|
| (per Vo definitions) | DebtRatio = Total Debt / Total Assets. InterestCoverage = EBIT / Interest Expense. DebtServiceCoverage = Operating CF / Total Debt Service. |

## Notes

Covenant thresholds are sourced from debt agreements (contract-level data). PASS = within threshold; WARNING = within tolerance; FAIL = breached.
