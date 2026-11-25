# Testing & Evidence Audit Strategy

## Testing layers
- BE: pytest with fixtures in `uk.core` + `uk.fn/fn.ctx` (domain logic, validation, edge cases; integration API contract)
- FE: vitest unit tests for ViewModel + component tests
- Integration: FE↔BE contract (Pact or similar)
- Sync: `node build/cli/uk.cjs sync` (38 types baseline)

## Evidence audit (s13) — mandatory per batch
- Verify git diff matches reported changes
- Verify all commands exit code 0
- Verify checklist items actually ticked (not just reported)
- Reject fabrication ("hallucination pass")
- Output PASS/FAIL with evidence links

## Baseline
- BE: 317 passed / 12 pre-existing failures
- FE type-check: 0 errors
- Sync: 38 types, 38 screens (Batch A + CAS-102)
- Programs registry: 6 entries
