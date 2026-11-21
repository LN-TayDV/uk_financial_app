# BR-07 P06 — Analytical Table/Matrix/View Mapping

## Use case → View mapping
| UC | Primary View | Tables/Matrices | Filters/Interaction | Status |
|---|---|---|---|---|
| UC-WACC-001 | WACC breakdown + sensitivity | TM-WACC-001, TM-WACC-002 | method selector, scenario inputs | DERIVED / NEEDS_CLARIFICATION |
| UC-PORT-001 | Holdings + covariance + frontier | TM-PORT-001, MM-PORT-001, MM-PORT-002 | constraints toggle, asset selection | DERIVED / CONTRACT_GAPS |
| UC-PORT-002 | Constrained optimization view | TM-PORT-001, matrices | short sales toggle | INFERRED_NEEDS_VERIFICATION |
| UC-RISK-001 | Risk summary + time series | TM-RISK-001, TM-RISK-002 | lookback period, benchmark | APPLICABLE / PARTIAL |
| UC-RISK-002 | Backtest results | TM-RISK-003 + equity curve/trades | strategy params | DOMAIN_GAP / BLOCKED |

## UI Representation Notes
- Prefer tables for precise values; matrices for pairwise; charts only to augment
- Avoid KPI-only cards without reconciliation to tables
- Mark derived views (correlation) clearly
- Do not invent new screens; map to analytical views

## Gaps
- Need to verify actual view structure in screens (read-only) if needed, but don't edit
- Backtest views blocked pending business decision
