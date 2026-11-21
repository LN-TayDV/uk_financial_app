# UC-CFN-002: CalculateWACC

> **Screen**: CFN-001
> **Bounded Context**: CFO Analytics — Profitability Analysis (BC-3 sub-domain)
> **Actor**: CFO, KTT
> **Trigger**: Click WACC calculator on CFN-001

## Use Case Description

The actor inputs WACC parameters (cost of equity via CAPM, cost of debt, capital structure weights) and the system calculates the Weighted Average Cost of Capital used in Economic Spread and EVA calculations.

## Precondition

CFN-001 loaded; market data available for risk-free rate and beta.

## Postcondition

WACC value calculated; displayed alongside ROIC for Economic Spread.

## Flow

### Main Flow
1. Actor clicks WACC calculator on CFN-001.
2. System displays WACC input form with pre-populated defaults from market data.
3. Actor inputs or adjusts: risk-free rate, equity risk premium, levered beta, cost of debt, debt/equity weight, tax rate.
4. System calculates cost of equity using CAPM: Ke = Rf + Beta * ERP.
5. System calculates WACC: WACC = (E/V * Ke) + (D/V * Kd * (1 - tax rate)).
6. System displays WACC value and the component breakdown.
7. System saves WACC as a system parameter for use in EVA and Economic Spread calculations.

### Alternative Flows
- **AF-1**: Actor loads peer WACC data → System pre-fills weights from peer group averages.
- **AF-2**: Unlever beta provided → System applies Hamada equation to re-lever the beta.

### Exception Flows
- **EF-1**: Beta <= 0 → System displays validation error.
- **EF-2**: Debt + Equity weights != 100% → System normalizes weights to 100%.

## Domain Events Emitted

| Event | When |
|---|---|
| (none) | Calculation-only; WACC is a computed value stored as a system parameter. |

## Related Use Cases

| UC | Relationship |
|---|---|
| UC-CFN-001 | Parent; WACC is used in ROIC, Economic Spread, EVA calculations. |
| UC-CFN-003 | Related; WACC is the discount rate in FCFF. |

## Business Rules

| Rule ID | Rule |
|---|---|
| BC-3 #88 | WACC = (E/V * Ke) + (D/V * Kd * (1 - tax rate)). Ke = Rf + beta * ERP. |

## Notes

Damodaran ref #88 (WACC). WACC is stored as a global parameter and re-used across all CFN modules.
