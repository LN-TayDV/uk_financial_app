# BR-07 P04 — Entity Relationship & Data Contract Modeling

## Entities (conceptual)
| Entity | Key | Attributes (high level) | Relationships | Status |
|---|---|---|---|---|
| CostOfCapital | cost_of_capital_id (logical) | components[], weights[], tax, method | has WACCResult | DERIVED / NOT_VERIFIED impl |
| Portfolio | portfolio_id | holdings[], constraints, currency | has Assets, has Returns, has CovarianceMatrix | DERIVED / NOT_VERIFIED contract |
| Asset | asset_id | name/symbol/class | in Portfolio | DERIVED |
| CovarianceMatrix | matrix_id | assets[], values (symmetric), asof | belongs to Portfolio/Analysis | DERIVED / CONTRACT_GAPS |
| ReturnSeries | series_id | dates[], values[], asset_id/portfolio_id | source for RiskMetrics | APPLICABLE / NOT_VERIFIED |
| RiskMetricsSet | risk_set_id | metrics{}, params{}, asof | derived from ReturnSeries/Portfolio | APPLICABLE / PARTIAL |
| BacktestConfig | config_id | strategy_type, params | used by BacktestRun | DOMAIN_GAP |

## Relationships (cardinality conceptual)
- Portfolio 1:N Asset (holdings)
- Portfolio 1:1 or 1:N CovarianceMatrix (analysis snapshot)
- Portfolio/Asset 1:N ReturnSeries
- Portfolio 1:N RiskMetricsSet (time/asof)
- BacktestConfig 1:N BacktestRun (if exists) — DOMAIN_GAP

## Data Contracts (proposals, not asserted)
| Contract | Fields/Rules | Evidence | Status |
|---|---|---|---|
| CovarianceMatrixContract | symmetric, diagonal >=0, PSD (where applicable), consistent asset order | Benninga Ch10; BR-04 INFERRED_NEEDS_VERIFICATION (#76) | PROPOSAL / NOT_VERIFIED |
| PortfolioWeightsContract | sum to 1.0 (or 0 in some cases), long/short allowed only if specified | Benninga Ch8; BR-04 INFERRED_NEEDS_VERIFICATION | PROPOSAL / NOT_VERIFIED |
| WACCMethodContract | distinguish Damodaran vs Benninga method; document assumptions | BR-04 INFERRED_NEEDS_VERIFICATION | PROPOSAL / NOT_VERIFIED |

Notes: No DB/API schema asserted. All are conceptual contracts for modeling/validation.
