# BR-07 P02 — Table & Data Dictionary Modeling

## TM-WACC-001 WACC Inputs
- Grain: 1 row = component/scenario context
- Keys: component_id (logical)
- Columns:
| Field | Type/Unit | Definition | Source | Status | Notes |
|---|---|---|---|---|---|
| component | enum/string | equity/debt/other/tax/weights | BR-02 Ch3 | DERIVED | Map to Finora CostOfCapital |
| rf | %/decimal | risk-free rate | BR-02/03 | DERIVED | |
| beta/market_premium | number | CAPM inputs | BR-02/03 | DERIVED | |
| kd/rating/spread | %/decimal | cost of debt | BR-02 Ch3 (Method1/2), Damodaran chain | INFERRED_NEEDS_VERIFICATION | Damodaran vs Benninga |
| tax_rate | %/decimal | marginal tax | BR-02/03 | DERIVED | |
| weight_e/weight_d | decimal | capital structure weights | BR-02/03 | DERIVED | |
| wacc | %/decimal | result | derived | DERIVED | Formula #88 |

## TM-WACC-002 WACC Sensitivity
- Grain: 1 row = scenario
- Columns: scenario_id, var_name, var_value, wacc_result, delta
- Status: DERIVED (Benninga discussion p77 footnote), implementation NOT_VERIFIED

## TM-PORT-001 Portfolio Holdings/Weights
- Grain: 1 row = asset in portfolio
- Columns: asset_id, weight, expected_return, position_type (long/short), constraints
- Status: DERIVED; short sales constraint NOT_VERIFIED

## TM-PORT-002 Covariance/Correlation View
- Grain: matrix structure (see MM)
- Columns/cells: cov(i,j), corr(i,j), diagonal
- Status: DERIVED; symmetry/PSD/contract (#76) INFERRED_NEEDS_VERIFICATION

## TM-RISK-001 Returns/Drawdown Series
- Grain: 1 row = time period
- Columns: date/asof, return, cum_return, peak, drawdown, benchmark_return
- Status: APPLICABLE (Chan concepts) / NOT_VERIFIED impl

## TM-RISK-002 Risk Metrics Summary
- Grain: 1 row = metric set (portfolio)
- Columns: var/cvar/downside_deviation/max_drawdown/sharpe/sortino
- Status: APPLICABLE (#221-223) / PARTIAL

## TM-RISK-003 Backtest Configuration
- Grain: 1 row = strategy config
- Columns: strategy_type (buy_hold/kelly/cppi/stop_loss/custom), params_json
- Status: DOMAIN_GAP NEEDS_BUSINESS_DECISION

## Data Dictionary (key)
| Field | Domain | Definition | Unit/Rule | Status | Notes |
|---|---|---|---|---|---|
| covariance | Portfolio | Cov(r_i,r_j) | same units as variance | DERIVED | must be symmetric; need PSD contract |
| correlation | Portfolio | Cov/(σ_i σ_j) | dimensionless [-1,1] | DERIVED | derived from covariance |
| drawdown | Risk | (peak - value)/peak or relative | % | APPLICABLE | Chan Ch8 |
| downside_deviation | Risk | deviation below MAR/mean | % | APPLICABLE | Chan Ch8 |
| VaR | Risk | value at risk (historical/parametric) | currency/% | APPLICABLE | Chan Ch8 |
| wacc | WACC | weighted avg cost of capital | % | DERIVED | method-dependent |
