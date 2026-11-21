# Phase 6.8 — Analysis Integration Specification

This document specifies how the verified financial data and metrics from Step-6 are integrated into financial analysis models (e.g., valuation, risk analysis) within the UK Financial App.

## 1. Overview

The Analysis Integration layer defines how the KnowledgeProvider (metrics, historical data, formulas) is consumed by higher-level analytical components (e.g., valuation models, risk calculators, portfolio analytics) to produce actionable financial insights.

## 2. Core Principles

- **Separation of Concerns**: The KnowledgeProvider is a pure data/service layer. Analysis components contain the business logic and orchestrate data calls.
- **Reusability**: Metrics and formulas are designed to be reused across multiple analysis models.
- **Traceability**: Every input to an analysis model can be traced back to its source metric, historical observation, or formula via the KnowledgeProvider.
- **Extensibility**: New metrics, historical data sources, or formulas can be added without changing existing analysis models (if they follow the same interfaces).

## 3. Key Analysis Models

We outline two representative analysis models that demonstrate integration:

### 3.1 Discounted Cash Flow (DCF) Valuation Model
- **Purpose**: Calculate the intrinsic value of a company based on projected free cash flows.
- **Inputs Required**:
  - Projections: Revenue, EBIT, tax rate, reinvestment rate, etc. (user-provided or from other modules)
  - Discount Rate: Weighted Average Cost of Capital (WACC)
  - Terminal Growth Rate: Long-term GDP growth rate (user-provided or from historical data)
- **Step-6 Data Used**:
  - **WACC**: Retrieved via the formula registry (`FM-wacccalc-WACC-001`) which depends on:
    - Cost of Equity (Ke) → from metric `MTX-RISK-004` or formula `FM-wacccalc-KE-001`
    - After‑tax Cost of Debt → from metric `MTX-RISK-005` or formula `FM-wacccalc-KD-POST-001`
    - Weights (We, Wd) → derived from market values (user-provided or from portfolio data)
  - **Risk‑Free Rate (Rf)**: Metric `MTX-RISK-001` (for building Ke and Kd if needed)
  - **Equity Risk Premium (ERP)**: Metric `MTX-RISK-002`
  - **Beta (β)**: Metric `MTX-RISK-003` (if using CAPM for Ke)
  - **Country Risk Premium (CRP)**: Metric `MTX-RISK-007` (for adjusting ERP for country risk)
  - **Industry Unlevered Beta (β_U)**: Metric `MTX-RISK-008` (for beta estimation via comparables)
- **How Integrated**:
  - An analysis service (e.g., `ValuationService`) depends on `KnowledgeProvider`.
  - To compute WACC, it could either:
    - Use the pre‑computed formula `FM-wacccalc-WACC-001` (if all inputs like weights are available), or
    - Compute Ke and Kd separately using their respective formulas and then combine.
  - The service would call:
    ```typescript
    const keFormula = knowledgeProvider.getFormula('FM-wacccalc-KE-001');
    // Then resolve inputs: B23 (Rf), C59 (Beta), B26 (ERP) from knowledgeProvider.getMetric(...)
    // Similarly for Kd and weights.
    ```
  - Alternatively, if the weights are known, it could directly use the WACC formula.

### 3.2 Risk Analysis: Beta Calculation for a Private Company
- **Purpose**: Estimate the beta of a private (or non‑public) company using industry comparables.
- **Inputs Required**:
  - Target company's industry (or list of industries)
  - Target company's debt‑to‑equity ratio (D/E) or market value of debt and equity
  - Tax rate
- **Step-6 Data Used**:
  - **Industry Unlevered Beta (β_U)**: Metric `MTX-RISK-008` (provides β_U for the target industry)
  - **Tax Rate**: Could be from user input or a metric (if available)
- **How Integrated**:
  - The analysis service fetches the industry β_U from the historical observations (for the latest period) or from the metric registry (if we store the latest value as a metric? Actually, β_U is a time‑invariant industry characteristic in the reference data, so it’s a historical observation with a single value per industry).
  - Then apply the Hamada equation to lever the beta:
    ```text
    β_L = β_U × [1 + (1‑t) × (D/E)]
    ```
  - Where `t` is the tax rate, D/E is the target company's debt‑to‑equity ratio.
  - The service would:
    1. Get the list of industries for the target company (user input).
    2. For each industry, get the β_U observation (using `knowledgeProvider.getHistoricalObservations` filtered by `metricId='MTX-RISK-008'` and `industryScope` = target industry).
    3. Compute the levered beta for each industry using the company's D/E and tax rate.
    4. Optionally, take a weighted average if the company operates in multiple industries.

### 3.3 Cost of Debt Estimation for a Private Company
- **Purpose**: Estimate the pre‑tax cost of debt for a private company using its credit rating or interest coverage ratio.
- **Inputs Required**:
  - Interest Coverage Ratio (ICR) = EBIT / Interest Expense (user-provided or from financial statements)
  - Approach: Synthetic rating or actual rating
- **Step-6 Data Used**:
  - **Synthetic Rating Spread Tables**: Embedded in the formula for pre‑tax cost of debt (see `FM-wacccalc-KD-PRE-001`), which references the 'Synthetic rating' sheet in `wacccalc.json`.
  - **Risk‑Free Rate (Rf)**: Metric `MTX-RISK-001`
  - **Country Spread**: Could be from historical data (if we had country default spreads) — but note: our current historical data only includes CRP and β_U. We would need to extend the historical data to include country default spreads if we want to automate country spread. For now, we note that the country spread is an input.
- **How Integrated**:
  - The analysis service would use the same logic as the `FM-wacccalc-KD-PRE-001` formula but with the company's ICR to determine the synthetic rating, then look up the spread, and add Rf and country spread.
  - Alternatively, if the formula is exposed via the KnowledgeProvider, the service could potentially reuse it by providing the necessary inputs (though the formula expects specific cell references from the wacccalc sheet). A better approach is to extract the logic into a reusable function.

## 4. Implementation Pattern for Analysis Services

### 4.1 Dependency on KnowledgeProvider
- Analysis services (e.g., in `src/services/analysis/`) should accept a `KnowledgeProvider` instance via constructor injection.
- Example:
  ```typescript
  export class ValuationService {
    constructor(private knowledgeProvider: KnowledgeProvider) {}
    // ...
  }
  ```

### 4.2 Data Retrieval
- Use the KnowledgeProvider to get:
  - Metrics: `getMetric(id)` or `getMetrics()`
  - Historical observations: `getHistoricalObservations(metricId, filters)`
  - Formulas: `getFormula(id)` or `getFormulas()`
- For formulas, the service must then resolve the input cells (e.g., B23, C59) by getting the corresponding metrics or user-provided values.

### 4.3 Caching and Performance
- The KnowledgeProvider already returns deep copies, so services can cache results if the data is static (which it is for the historical and metric data in this MVP).
- However, if user inputs change (e.g., weights for WACC), the service must recompute.

### 4.4 Error Handling
- If a required metric or historical observation is missing (verification status not VERIFIED), the service should throw a descriptive error or return a nullable result with a warning.

## 5. Example: WACC Calculation Service (Building on Pilot Verification)

We already verified the WACC formula with a specific set of inputs (from the Damodaran example). We can create a service that generalizes this.

### 5.1 Inputs
- `weight_equity` (number)
- `cost_equity` (number) — could be computed or input
- `weight_debt` (number)
- `cost_debt_after_tax` (number) — or we can compute pre‑tax cost of debt and tax rate
- `weight_preferred` (number, default 0)
- `cost_preferred` (number, default 0)

### 5.2 How to Get Cost of Equity and Cost of Debt
- **Cost of Equity**: 
  - Option 1: Input directly (if user provides).
  - Option 2: Compute via CAPM: `Rf + β × ERP`
    - Get Rf: `knowledgeProvider.getMetric('MTX-RISK-001')?.value`
    - Get β: `knowledgeProvider.getMetric('MTX-RISK-003')?.value` (or compute via industry β_u and levering)
    - Get ERP: `knowledgeProvider.getMetric('MTX-RISK-002')?.value`
- **Cost of Debt (Pre‑tax)**:
  - Option 1: Input directly.
  - Option 2: Use the synthetic rating approach (requires ICR and rating tables — more complex, so may be left as input for MVP).
  - Then compute after‑tax: `Kd_pre_tax × (1 - tax_rate)`

### 5.3 Service Method
```typescript
public calculateWACC(inputs: {
  weight_equity: number;
  cost_equity: number;
  weight_debt: number;
  cost_debt_after_tax: number;
  weight_preferred?: number;
  cost_preferred?: number;
}): number {
  const { weight_equity, cost_equity, weight_debt, cost_debt_after_tax, weight_preferred = 0, cost_preferred = 0 } = inputs;
  return (weight_equity * cost_equity) + (weight_debt * cost_debt_after_tax) + (weight_preferred * cost_preferred);
}
```
This service does not depend on KnowledgeProvider for the arithmetic, but the inputs would typically be obtained from the provider or user.

## 6. Acceptance Criteria for Analysis Integration

- [ ] Analysis services can be instantiated with a KnowledgeProvider.
- [ ] Services can retrieve metrics, historical data, and formulas via the KnowledgeProvider.
- [ ] Services implement at least one analysis model (e.g., WACC calculation) that uses Step-6 data.
- [ ] The analysis model's inputs and outputs are traceable to the source data (via metricId, formulaId, etc.).
- [ ] Error handling is in place for missing or unverified data.
- [ ] The design allows for easy addition of new analysis models without modifying the KnowledgeProvider.

## 7. Open Questions

- Should we precompute certain values (like latest WACC for a set of weights) and store them as metrics? This could improve performance but adds complexity.
- How to handle time‑varying metrics (e.g., CRP changes over year)? Our historical observations already support this via the `effectiveDate` field.
- Should we expose the formulas as executable functions (rather than just strings) in the KnowledgeProvider? This would make analysis services simpler but tightens the coupling. For now, we keep formulas as strings and let the service interpret them (or better, we extract the logic into pure functions).

## 8. References

- KnowledgeProvider interface: `src/types/knowledge.ts`
- DataSourceClass implementation: `src/services/KnowledgeProvider.ts`
- Metric registry: `src/assets/data/metric_registry.json`
- Historical data: `src/assets/data/phase6_3_historical_data_domain.json`
- Formula registry: `src/assets/data/phase6_4_formula_registry.json`
- WACC pilot verification: `src/assets/data/verification_results/VP-WACC-001.json`

## 9. Implementation Status

As of this specification, the following is already implemented:
- KnowledgeProvider and DataSourceClass (ready for use by analysis services).
- All necessary metrics, historical data, and formulas are in place.
- A pilot verification of the WACC formula exists.

What remains for analysis integration:
- Create analysis services (e.g., `ValuationService`, `BetaService`, `CostOfDebtService`) in `src/services/analysis/`.
- Use these services in Vue components (e.g., in a valuation dashboard or stock analysis screen).
- Write unit tests for the analysis services.

However, per the task constraints, if we cannot implement due to time or dependencies, we stop at the specification. Given that the data and provider are ready, a developer could implement these analysis services quickly using this spec.
