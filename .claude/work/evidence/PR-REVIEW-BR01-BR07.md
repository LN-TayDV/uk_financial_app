# PR Review: BR-01–BR-07 (Data Model & SPEC Quality Review)

## Scope
Review quality of model data and SPEC foundation based on BR-01–BR-07 artifacts. Read-only review of evidence; no production code changes.

## Coverage Matrix by Domain/SPEC
| Domain | SPEC/Docs Referenced | Coverage | Evidence | Status |
|---|---|---|---|---|
| WACC / Cost of Capital | fn-formula (#88), cfo/* screens | Partial - method clarity needed | BR-01–BR-07, BR-05-verify-wacc.md | INFERRED_NEEDS_VERIFICATION |
| Portfolio / Var-Cov / Frontier | Formulas #76,#79,#206,#209,#210,#431,#434, PFL/ANL screens | Partial - contract gaps | BR-01–BR-07, BR-05-verify-portfolio-varcov.md | INFERRED_NEEDS_VERIFICATION |
| Backtest / Risk (VaR/drawdown/downside dev) | #221-223, ANL-001d | Partial metrics / Strategy blocked | BR-01–BR-07, BR-05-verify-backtest-risk.md | APPLICABLE + DOMAIN_GAP BLOCKED |
| AML ML | López de Prado references | Not applicable to Finora use cases | BR-03-validation-aml-ml.md | NOT_APPLICABLE |

## Findings (with evidence)
| Finding ID | Severity | Domain | Evidence | Finding | Status | Remediation |
|---|---|---|---|---|---|---|
| PR-F-001 | HIGH | WACC | BR-04-WACC-001, BR-05-verify-wacc.md | Damodaran vs Benninga method ambiguity in fn-formula/spec | OPEN | P5/P2 clarify canonical method and document differences |
| PR-F-002 | HIGH | Portfolio | BR-04-PORT-001, BR-05-verify-portfolio-varcov.md | Covariance contract (#76): symmetry/PSD/ordering/short sales undefined | OPEN | P5 define contract; validate before optimization |
| PR-F-003 | HIGH | Backtest/Risk | BR-04-RISK-001-004, BR-05-verify-backtest-risk.md | Kelly/CPPI/stop-loss/backtesting engine out of scope or needs decision | BLOCKED | Business decision required; do not implement |
| PR-F-004 | MEDIUM | WACC | BR-04-WACC-002 | Sensitivity path (FIN-016) needs verification | OPEN | P9 verify without production changes |
| PR-F-005 | MEDIUM | Cross-cutting | BR-07-gap-register.md | Implementation existence not verified for proposed paths | OPEN | Verify in context of P9/P2/P5 as needed |

## Remediation Backlog (prioritized)
| Item | Priority | Owner Track | Action | Due/Status |
|---|---|---|---|---|
| Clarify WACC method (Damodaran vs Benninga) | P0 | P5/P2 | Update fn-formula/spec docs with comparison and canonical choice | OPEN |
| Define covariance matrix contract (#76) | P0 | P5 | Document symmetry/PSD/ordering/short sales rules | OPEN |
| Business decision: Kelly/CPPI/stop-loss/backtesting | P0 | Business/PM | Decide in/out of scope | BLOCKED |
| Verify WACC sensitivity (FIN-016) | P1 | P9 | Check path/read-only | OPEN |
| Verify portfolio short-sales constraints | P1 | P5/P9 | Check contract/read-only | OPEN |

## Gaps Needing Research/Business Decision
- Strategy engine scope (Chan) - requires business decision
- WACC canonical method - needs technical decision documented
- Covariance contract - needs technical specification

## Conclusion
BR-01–BR-06 provide solid evidence trail. BR-07 delivers usable modeling framework and detailed artifacts. Key gaps are contractual/methodological and mostly proposals; no VERIFIED_ERROR forcing immediate production changes. Backtest strategy features blocked pending business decision.
