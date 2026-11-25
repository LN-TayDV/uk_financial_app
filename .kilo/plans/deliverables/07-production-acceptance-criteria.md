# Production Acceptance Criteria

## Per screen
- SPEC.md 14 sections complete; validator 7/7 PASS
- entity/design.md + domain/design.md exist (or DOMAIN_GAP documented)
- §36A traceability ≥10 rows, all DTO fields filled
- §36B checklist 14/14 PASS
- §36D Damodaran BC mapping ≥5 per screen
- i18n ≥15 keys with screen prefix, vi/en parity
- API contract in SPEC §7

## Per batch (quality gates)
- Type-check: `vue-tsc -p build/typescript/ts-config-view.json` → 0 errors
- BE unit tests: `pytest uk.core -k {context}` → no new failures vs 317/12 baseline
- FE unit tests: `npx vitest run {context}/{nnn}/a` → all PASS
- Sync codegen: `node build/cli/uk.cjs sync` → types/screens count increases correctly
- i18n audit: vi/en key parity, no dev shorthand
- Evidence audit s13: git diff matches report, commands exit 0
- uk.vue compliance: all components from uk.vue, tokens from --uk-app-*
- uk.core compliance: domain services in fn.ctx, API in uk.core, no logic in views
