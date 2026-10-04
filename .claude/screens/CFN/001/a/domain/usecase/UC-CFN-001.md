# UC-CFN-001: ViewConsolidatedFinancials

> **Screen**: CFN-001
> **Bounded Context**: CFO Analytics — Profitability Analysis (BC-3 sub-domain)
> **Actor**: CFO, GD, KTT
> **Trigger**: Open CFN-001 screen

## Use Case Description

The actor views consolidated financial statements and key profitability metrics (ROE, ROIC, EVA, Economic Spread) across multiple periods, with drill-down into Dupont decomposition and WACC inputs.

## Precondition

Financial statements imported for at least one period.

## Postcondition

Consolidated financials displayed with multi-period comparison.

## Flow

### Main Flow
1. Actor opens CFN-001 screen.
2. System retrieves consolidated financial statements (income statement, balance sheet) for the selected periods.
3. System calculates ROE = Net Income / Average Equity.
4. System calculates ROIC = NOPAT / Invested Capital.
5. System calculates EconomicSpread = ROIC - WACC.
6. System calculates EVA = Invested Capital * (ROIC - WACC).
7. System retrieves WACC inputs (see UC-CFN-002).
8. System displays consolidated financials with multi-period comparison and profitability metrics panel.

### Alternative Flows
- **AF-1**: Select specific periods for comparison → System recalculates metrics for the selected range.
- **AF-2**: No WACC configured → System displays ROE and ROIC but shows N/A for EconomicSpread and EVA with prompt to configure WACC.

### Exception Flows
- **EF-1**: Negative equity → ROE displayed as N/A with sign convention note.
- **EF-2**: Negative invested capital → ROIC displayed as N/A.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | View-only use case; no state changes. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-002 | Extends; WACC calculator accessible from CFN-001. |
| UC-CFN-003 | Extends; FCFF calculation accessible from CFN-001. |
| UC-CFN-004 | Extends; Dupont analysis tab accessible from CFN-001. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BC-3 #30 | ROE = Net Income / Average Equity (beginning + ending / 2). |
| BC-3 #234 | ROIC = NOPAT / Invested Capital. |
| BC-3 #233 | Economic Spread = ROIC - WACC. |
| BC-3 #141 | EVA = Invested Capital * (ROIC - WACC). |

## Notes

NOPAT (Net Operating Profit After Tax) is used for ROIC and EVA, not net income. Damodaran refs: #30 (ROE), #234 (ROIC), #233 (Economic spread), #141 (EVA).
