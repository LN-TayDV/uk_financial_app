# BR-07 P05 — Data Lineage & Transformation Mapping

## LF-WACC-001
- Source: inputs (rf/beta/premium/kd/weights/tax) → Domain: CostOfCapital → Calc: WACC (#88) → Output: TM-WACC-001/002 → UI
- Transformations: weighting, after-tax adjustment (if debt), method selection
- Exists in impl: unknown
- Gaps: method provenance (Damodaran vs Benninga), sensitivity recompute path (FIN-016)
- Status: OUTLINED

## LF-PORT-001
- Source: returns/holdings → Domain: Portfolio → Calc: expected return/covariance (formulas #76,#79,#206,...) → Matrix: MM-PORT-001 → Views: frontier/GMVP → UI
- Transformations: covariance estimation, matrix symmetry enforcement, optimization
- Gaps: covariance contract, short sales constraints, PSD handling
- Status: OUTLINED

## LF-RISK-001
- Source: return series/benchmark → Domain: RiskMetrics → Calc: drawdown/VaR/downside deviation (#221-223) → Tables: TM-RISK-001/002 → UI
- Gaps: definition consistency (lookback, MAR)
- Status: OUTLINED

## LF-RISK-002 (backtest engine)
- Source: strategy config + series → Rules: Kelly/CPPI/stop-loss → Simulation → Equity curve/trades
- Status: DOMAIN_GAP NEEDS_BUSINESS_DECISION (not implemented by evidence)
- Notes: do not infer implementation; mark as proposed only if approved

General rule: mark EXISTS_IMPL=UNKNOWN unless verified; no claims of persistence/API.
