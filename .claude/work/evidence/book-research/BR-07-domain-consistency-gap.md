# BR-07 P07 — Cross-Domain Consistency & Gap Analysis

## Consistency Checks
| Check | Result | Notes |
|---|---|---|
| Units/tax treatment | CONSISTENT in principle | WACC after-tax debt noted; need to confirm Finora convention |
| Time basis/as-of | NOT_VERIFIED | need to check across series |
| Covariance symmetry | GAP | must enforce/validate per contract (#76) |
| Correlation vs covariance | CLARIFIED | correlation derived; distinct meanings documented |
| Metrics definitions | PARTIAL | VaR/drawdown/downside deviation aligned with Chan; definitions need explicit mapping |
| Method naming | CONFLICT_RISK | Damodaran vs Benninga naming needs disambiguation |

## Conflicts & Resolutions (proposals)
| Conflict | Resolution Proposal | Status |
|---|---|---|
| WACC method ambiguity | Document both in fn-formula/spec with canonical choice; don't auto-change impl | PROPOSAL / NEEDS_DECISION |
| Covariance contract missing | Define contract (symmetry/PSD/ordering) before relying on optimization | PROPOSAL / NEEDS_DECISION |
| Backtest strategy scope | Business decision required (Kelly/CPPI/stop-loss) | BLOCKED / NEEDS_BUSINESS_DECISION |

## Cross-Domain Gaps
| Gap ID | Domain | Type | Description | Priority |
|---|---|---|---|---|
| GAP-WACC-001 | WACC | INFERRED_NEEDS_VERIFICATION | Clarify Damodaran vs Benninga method in fn-formula | HIGH |
| GAP-PORT-001 | Portfolio | INFERRED_NEEDS_VERIFICATION | Covariance matrix contract (#76) - symmetry/PSD/short sales | HIGH |
| GAP-RISK-001 | Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | Kelly criterion in scope? | HIGH |
| GAP-RISK-002 | Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | CPPI strategy in scope? | HIGH |
| GAP-RISK-003 | Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | Stop-loss rules in scope? | HIGH |
| GAP-RISK-004 | Risk | DOMAIN_GAP NEEDS_BUSINESS_DECISION | Backtesting engine scope | HIGH |

All proposals only; no implementation changes.
