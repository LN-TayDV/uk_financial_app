# Evidence File: Ross 13th Edition - Chapter 13: Cost of Capital (WACC)

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 13 - Cost of Capital
**Source Location**: CF_ROSS13.txt lines 37460-41000
**Evidence ID**: BR-29
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 13 develops the Weighted Average Cost of Capital (WACC) as the discount rate for firm valuation. It covers cost of equity (CAPM, DDM), cost of debt, cost of preferred stock, capital structure weights, divisional costs of capital, and flotation costs.

---

## Key Concepts and Formulas

### 13.1 Cost of Capital Basics
- **WACC = (E/V) × R_E + (D/V) × R_D × (1 - T_c)**
  - E = market value of equity
  - D = market value of debt
  - V = E + D = total firm value
  - R_E = cost of equity
  - R_D = cost of debt (pre-tax)
  - T_c = corporate tax rate
- **Target capital structure**: Use market value weights, not book value
- **Marginal vs Historical**: Use marginal cost for new projects

### 13.2 Cost of Equity
#### CAPM Approach
- **R_E = R_f + β_E × (E(Rₘ) - R_f)**
- **Beta estimation**: Regression of stock returns on market returns
- **Adjustments**: Levered vs unlevered beta (Hamada)

#### Dividend Discount Model (DDM)
- **R_E = D₁/P₀ + g** (constant growth)
- **Two-stage DDM**: For non-constant growth

#### Bond Yield Plus Risk Premium
- **R_E = R_D + Risk Premium** (heuristic)

### 13.3 Cost of Debt
- **R_D = YTM on outstanding debt** (not coupon rate)
- **After-tax cost**: R_D × (1 - T_c)
- **Tax deductibility**: Interest is tax-deductible
- **Private debt**: Use yield on comparable public debt

### 13.4 Cost of Preferred Stock
- **R_P = D_P / P_P** (fixed dividend / price)
- **No tax shield**: Preferred dividends not tax-deductible

### 13.5 Capital Structure Weights
- **Market Value Weights**: E/V, D/V from market prices
- **Book Value Weights**: Only if market values unavailable
- **Target Weights**: Long-term optimal structure

### 13.6 Divisional and Project Costs of Capital
- **Pure Play Approach**: Find comparable pure-play firms, use their beta
- **Subjective Approach**: Adjust firm WACC up/down by division risk
- **Project-specific discount rate**: Use project beta, not firm beta

### 13.7 Flotation Costs
- **Flotation costs**: Fees for issuing new securities
- **Correct approach**: Adjust project cash flows, not WACC
- **Incorrect approach**: Increase WACC by flotation cost percentage

### 13.8 WACC Calculation Example
- **Target**: 60% equity, 40% debt
- **Cost of Equity (CAPM)**: 14.4%
- **Cost of Debt (YTM)**: 8%, after-tax: 8% × (1-0.21) = 6.32%
- **WACC** = 0.60 × 14.4% + 0.40 × 6.32% = 8.64% + 2.53% = 11.17%

---

## Key Formulas

| Concept | Formula |
|---------|---------|
| WACC | (E/V)R_E + (D/V)R_D(1-T_c) |
| Cost of Equity (CAPM) | R_f + β_E(E(Rₘ)-R_f) |
| Cost of Equity (DDM) | D₁/P₀ + g |
| Cost of Debt (Pre-tax) | YTM on debt |
| Cost of Debt (After-tax) | R_D × (1 - T_c) |
| Cost of Preferred | D_P / P_P |
| Levered Beta (Hamada) | β_L = β_U[1 + (1-T)D/E] |
| Unlevered Beta | β_U = β_L / [1 + (1-T)D/E] |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| WACC Formula | CFN, ANL, PFL | CFN-001, CFN-002 |
| Cost of Equity (CAPM) | CFN, ANL, SEC | CFN-001, ANL-001 |
| Cost of Equity (DDM) | CFN, SEC | CFN-001 |
| Cost of Debt | CFN, TAX | CFN-001, TAX-001 |
| After-tax Cost of Debt | CFN, TAX | CFN-001, TAX-001 |
| Cost of Preferred | CFN, SEC | CFN-001 |
| Market Value Weights | CFN, PFL | CFN-001 |
| Divisional Cost of Capital | CFN, ANL | CFN-004 |
| Pure Play Method | CFN, ANL | CFN-004 |
| Subjective Adjustment | CFN, ANL | CFN-004 |
| Flotation Costs | CFN, ORD, TAX | CFN-002, ORD-001 |
| Levered/Unlevered Beta | CFN, FRM, ANL | CFN-001, FRM-001 |

---

## Evidence Quotes

> "The WACC is the discount rate for the firm's projects when the projects have the same risk as the firm overall." (Line 37520)

> "The cost of equity is the return required by equity investors." (Line 37680)

> "The CAPM approach: R_E = R_f + β_E × (E(Rₘ) - R_f)" (Line 37720)

> "The cost of debt is the yield to maturity on the firm's debt, not the coupon rate." (Line 38010)

> "Interest is tax-deductible, so the after-tax cost of debt is R_D × (1 - T_c)" (Line 38045)

> "Flotation costs should be accounted for by adjusting the project's cash flows, not by increasing the discount rate." (Line 38920)

> "When a firm uses a single discount rate for all projects, it will tend to reject good low-risk projects and accept bad high-risk projects." (Line 38510)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR29-0001 | WACC Formula | (E/V)R_E + (D/V)R_D(1-T_c) | CFN, ANL, PFL | CFN-001, CFN-002 |
| KI-BR29-0002 | Cost of Equity (CAPM) | R_f + β_E(E(Rₘ)-R_f) | CFN, ANL, SEC | CFN-001 |
| KI-BR29-0003 | Cost of Equity (DDM) | D₁/P₀ + g | CFN, SEC | CFN-001 |
| KI-BR29-0004 | Cost of Equity (Bond+RP) | R_D + Risk Premium | CFN | CFN-001 |
| KI-BR29-0005 | Cost of Debt (Pre-tax) | YTM on debt | CFN, TAX | CFN-001, TAX-001 |
| KI-BR29-0006 | Cost of Debt (After-tax) | R_D × (1 - T_c) | CFN, TAX | CFN-001, TAX-001 |
| KI-BR29-0007 | Tax Shield on Debt | Interest deductible | CFN, TAX | TAX-001 |
| KI-BR29-0008 | Cost of Preferred | D_P / P_P | CFN, SEC | CFN-001 |
| KI-BR29-0009 | Market Value Weights | E/V, D/V from market | CFN, PFL | CFN-001 |
| KI-BR29-0010 | Target Capital Structure | Long-term optimal weights | CFN, PFL | CFN-001 |
| KI-BR29-0011 | Divisional WACC | Adjust for division risk | CFN, ANL | CFN-004 |
| KI-BR29-0012 | Pure Play Approach | Comparable firm beta | CFN, ANL | CFN-004 |
| KI-BR29-0013 | Subjective Adjustment | Adjust firm WACC up/down | CFN, ANL | CFN-004 |
| KI-BR29-0014 | Project-Specific Rate | Project beta, not firm beta | CFN, ANL | CFN-004 |
| KI-BR29-0015 | Flotation Cost Treatment | Adjust CFs, not WACC | CFN, ORD, TAX | CFN-002, ORD-001 |
| KI-BR29-0016 | Levered Beta (Hamada) | β_L = β_U[1+(1-T)D/E] | CFN, FRM, ANL | CFN-001, FRM-001 |
| KI-BR29-0017 | Unlevered Beta | β_U = β_L/[1+(1-T)D/E] | CFN, FRM, ANL | CFN-001, FRM-001 |
| KI-BR29-0018 | Single Rate Pitfall | Rejects good low-risk, accepts bad high-risk | CFN, ANL | CFN-004 |

---

## Cross-References
- **Builds on**: Ross Ch11 (CAPM for cost of equity), Ch4 (DCF), Ch5 (NPV), Ch6 (Capital budgeting)
- **Applied in**: Project valuation, firm valuation, M&A
- **Bodie Ch13**: WACC context in portfolio management
- **Damodaran**: Cost of capital estimation templates

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas