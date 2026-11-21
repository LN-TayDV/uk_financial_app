# BR-07 Domain Inventory & Business Object Discovery (P01)

## Domains Identified
| Domain | Evidence Status | Notes |
|---|---|---|
| WACC / Cost of Capital | VERIFIED structure / METHOD needs clarification | Benninga Ch3 pp.77–81 (DIRECTLY_VERIFIED); BR-03 APPLICABLE; BR-04 INFERRED_NEEDS_VERIFICATION (Damodaran vs Benninga) |
| Portfolio / Var-Cov / Efficient Frontier | APPLICABLE structure / CONTRACT gaps | Benninga Ch8–10 (DIRECTLY_VERIFIED); covariance vs correlation; symmetry/PD; BR-04 INFERRED_NEEDS_VERIFICATION (short sales, data contract) |
| Backtest / Risk Metrics | APPLICABLE (VaR/drawdown/downside deviation) / DOMAIN_GAP (strategy engine) | Chan Ch1/Ch8 (DIRECTLY_VERIFIED); Kelly/CPPI/stop loss/backtesting engine = DOMAIN_GAP NEEDS_BUSINESS_DECISION |

## Business Objects
| BO ID | Name | Definition | Evidence | Status |
|---|---|---|---|---|
| BO-WACC-001 | CostOfCapital | Aggregate of cost of equity/debt, weights, tax, WACC calculation | BR-02-benninga-ch03-wacc.md, BR-03-validation-wacc.md, fn-formula refs (#88) | DERIVED (schema) / NOT_VERIFIED impl |
| BO-PORT-001 | Portfolio | Holdings with weights/returns, constraints (long-only/short allowed) | BR-02-benninga-ch08-portfolio.md, BR-03-validation-portfolio-varcov.md | DERIVED / NOT_VERIFIED contract |
| BO-PORT-002 | CovarianceMatrix | Symmetric PSD matrix of asset returns | BR-02-benninga-ch10-varcov.md | DERIVED / NOT_VERIFIED contract (#76) |
| BO-RISK-001 | RiskMetrics | VaR, drawdown, downside deviation, Sharpe/Sortino related | BR-02-chan-ch08-risk.md, BR-03-validation-backtest-risk.md, formula #221-223 | VERIFIED_APPLICABLE (metrics) / PARTIAL |
| BO-RISK-002 | BacktestEngine | Strategy rules (Kelly/CPPI/stop loss) and simulation | Chan Ch1 concepts | DOMAIN_GAP NEEDS_BUSINESS_DECISION | NOT_VERIFIED / BLOCKED

## Use Cases
| UC ID | Domain | Question | Required Data | Outputs | Status |
|---|---|---|---|---|---|
| UC-WACC-001 | WACC | Compute WACC with chosen method (Damodaran vs Benninga) and show sensitivity | rf, market risk premium, beta, kd/rating/spread, tax, weights | WACC, components table, sensitivity table | DERIVED / NEEDS_CLARIFICATION |
| UC-PORT-001 | Portfolio | Compute expected return/covariance, GMVP, efficient frontier | returns/assets/covariance, constraints | weights, frontier points, covariance matrix view | DERIVED / CONTRACT_GAPS |
| UC-PORT-002 | Portfolio | Apply constraints (short sales) and see impact | constraints, covariance contract | adjusted weights/metrics | INFERRED_NEEDS_VERIFICATION |
| UC-RISK-001 | Risk | Compute drawdown/VaR/downside deviation | returns series, benchmark | risk table/time-series | APPLICABLE / PARTIAL |
| UC-RISK-002 | Risk | Apply Kelly/CPPI/stop loss rules in backtest | strategy params, rules | signals/trades/equity curve | DOMAIN_GAP NEEDS_BUSINESS_DECISION / BLOCKED |

## Inputs/Outputs
(As above; see domain models)

## Evidence Map
| evidence_id | maps_to | notes |
|---|---|---|
| BR-02-benninga-ch03-wacc-001/002 | BO-WACC-001, UC-WACC-001 | DIRECTLY_VERIFIED pp.77–81 |
| BR-02-benninga-ch08-portfolio-001 | BO-PORT-001, UC-PORT-001 | Ch8 pp.197–220 |
| BR-02-benninga-ch09-efficient-001 | BO-PORT-001, UC-PORT-001 | Ch9 pp.221–250 |
| BR-02-benninga-ch10-varcov-001 | BO-PORT-002, UC-PORT-001 | Ch10 pp.251–267 |
| BR-02-chan-ch01-backtest-001 | BO-RISK-002, UC-RISK-002 | Ch1 pp.1–38 |
| BR-02-chan-ch08-risk-001 | BO-RISK-001, UC-RISK-001 | Ch8 pp.169–186 |
| BR-03-* | validation across domains | APPLICABLE/DG/N/A |
| BR-04-*, BR-05-* | impact/verification | proposals/gaps/blockers |

## Gaps Initial
| Type | Description | Question for Decision |
|---|---|---|
| INFERRED_NEEDS_VERIFICATION | WACC: Benninga Method1/2 vs Damodaran chain (Finora). Need to clarify in fn-formula/spec. | Which method is canonical for Finora? Need to document difference or align? |
| INFERRED_NEEDS_VERIFICATION | Portfolio covariance data contract (#76): symmetry, positive definite, short sales constraints. | What are contract constraints? Is short selling allowed? |
| DOMAIN_GAP NEEDS_BUSINESS_DECISION | Kelly criterion, CPPI, stop-loss rules, backtesting engine (Chan). | Are these in scope for Finora? If yes, need requirements/spec; if no, exclude. |
| NOT_VERIFIED | Implementation existence for sensitivity/recompute paths. | Verify in codebase (P9) without modifying production. |
