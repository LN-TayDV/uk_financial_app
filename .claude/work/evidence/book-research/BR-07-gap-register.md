# BR-07 Gap Register

## Gaps
| Gap ID | Domain | Classification | Description | Blocker | Owner/Route | Status |
|---|---|---|---|---|---|---|
| GAP-WACC-001 | WACC | INFERRED_NEEDS_VERIFICATION | Damodaran (Finora chain) vs Benninga Method1/2 (Ch3). Need clarity in fn-formula/spec. | NO (proposal) | P5/P2 | OPEN |
| GAP-WACC-002 | WACC | INFERRED_NEEDS_VERIFICATION | Sensitivity path (FIN-016) needs verification. | NO | P9 | OPEN |
| GAP-PORT-001 | Portfolio | INFERRED_NEEDS_VERIFICATION | Covariance contract (#76): symmetry, PSD, ordering, short sales. | NO (proposal) | P5 | OPEN |
| GAP-PORT-002 | Portfolio | INFERRED_NEEDS_VERIFICATION | Short sales constraints impact on optimization/GMVP. | NO | P5/P9 | OPEN |
| GAP-RISK-001 | Backtest/Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | Kelly criterion (Chan Ch1) - in scope? | YES (policy) | Business Decision | BLOCKED |
| GAP-RISK-002 | Backtest/Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | CPPI (Chan Ch1) - in scope? | YES | Business Decision | BLOCKED |
| GAP-RISK-003 | Backtest/Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | Stop-loss rules (Chan Ch1) - in scope? | YES | Business Decision | BLOCKED |
| GAP-RISK-004 | Backtest/Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | Backtesting engine/simulation - in scope? | YES | Business Decision | BLOCKED |
| GAP-IMPL-001 | Cross-cutting | NOT_VERIFIED | Implementation existence for proposed paths not confirmed. | NO | P9/P2 | OPEN |

## Notes
- No VERIFIED_ERROR found requiring immediate fix
- All gaps tracked; no production changes made
