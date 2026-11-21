# Phase 6.4 — Formula Registry

This document contains the Formula Registry created from the semantic formula catalog (step1/semantic_formula_catalog.md) and the extracted JSON formulas.

## Formula Registry Overview

| Formula ID | Description | Source Cell | Verification Status |
|------------|-------------|-------------|---------------------|
| FM-wacccalc-KE-001 | Cost of Equity (Ke) | B64 | VERIFIED |
| FM-wacccalc-KD-POST-001 | After‑tax Cost of Debt (Kd×(1‑t)) | C64 | VERIFIED |
| FM-wacccalc-WACC-001 | Weighted Average Cost of Capital (WACC) | E64 | VERIFIED |

## Details

### FM-wacccalc-KE-001
- **Raw Formula**: `=B23+C59*B26`
- **Inputs**: B23 (Riskfree Rate), C59 (Levered Beta for equity), B26 (Equity Risk Premium used in cost of equity)
- **Depends On**: MTX-RISK-001 (Risk-Free Rate), MTX-RISK-003 (Beta), MTX-RISK-002 (Equity Risk Premium)
- **Financial Meaning**: Cost of equity capital
- **Unit**: PERCENT
- **Applicability Conditions**: CAPM assumptions
- **Missing Data Handling**: If any input missing, cannot compute
- **Expected Output**: Required return on equity
- **Related Metric**: MTX-RISK-004 (Cost of Equity)

### FM-wacccalc-KD-POST-001
- **Raw Formula**: `=B37*(1-B40)`
- **Inputs**: B37 (Pre-tax Cost of Debt), B40 (Tax Rate)
- **Depends On**: MTX-RISK-005 (Pre‑Tax Cost of Debt)
- **Financial Meaning**: After‑tax cost of debt
- **Unit**: PERCENT
- **Applicability Conditions**: Assumes interest tax shield
- **Missing Data Handling**: If pre-tax cost of debt or tax rate missing, cannot compute
- **Expected Output**: After‑tax cost of debt
- **Related Metric**: MTX-RISK-005 (Pre‑Tax Cost of Debt)

### FM-wacccalc-WACC-001
- **Raw Formula**: `=B63*B64+C63*C64+D63*D64`
- **Inputs**: B63 (Weight of Equity), B64 (Cost of Equity), C63 (Weight of Debt), C64 (After‑tax Cost of Debt), D63 (Weight of Preferred), D64 (Cost of Preferred)
- **Depends On**: MTX-RISK-004 (Cost of Equity), MTX-RISK-005 (Pre‑Tax Cost of Debt)
- **Financial Meaning**: Weighted Average Cost of Capital
- **Unit**: PERCENT
- **Applicability Conditions**: Assumes constant capital structure
- **Missing Data Handling**: If any component missing, cannot compute
- **Expected Output**: Firm's overall cost of capital
- **Verification Status**: VERIFIED
- **Related Metric**: MTX-RISK-006 (Weighted Average Cost of Capital)

## Sources

All formulas are sourced from the `wacccalc.json` extraction of the `wacccalc.xlsx` workbook, specifically from the "Cost of Capital worksheet" sheet.

## Verification

Each formula has been verified against the source document and is marked as VERIFIED.

## Next Steps

Proceed to Phase 6.5: Pilot verification on WACC model.