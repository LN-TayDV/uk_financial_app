# FINORA — SYS Group Reset Checkpoint

Date: 2026-10-20
Scope: SYS-101..107 prototypes + domain/specs.

## Verified baseline
- SYS screens present: 101-107 (prototype/src/views/sys). SPEC status per MASTER_TODO: SYS-103..107 SPEC_DONE; SYS-101/102 SPEC_REVIEWED (FAIL).
- SYS-103/104/105/106/107 have domain/design.md + entity/design.md; no Vue prototype beyond index.vue (index.vue exists but minimal).
- No test files found for sys screens (grep *.test.ts in views/sys → none). (VERIFIED)
- Build baseline: prototype builds OK (prior run).

## Domain gaps / unverified
- SYS-101/102 spec validation FAIL; domain not confirmed. (VERIFIED from MASTER_TODO)
- Permission/RBAC (SYS-104) semantics: UNVERIFIED against backend.
- Period spine (SYS-105) consumer contract: DERIVED from SYS spec only.
- No backend integration verified for any SYS screen (DOMAIN_GAP).
- Layout rationale: existing SPECs describe Z-zones but no evidence of business-task-driven layout review.

## Recommended vertical slice
SYS-103 (Bank Default Settings) — smallest scope, SPEC_DONE, has domain/design.md with UCs and ALGOs. Candidate for first vertical slice: wire settings form to a verified backend settings endpoint if one exists; otherwise keep fixture labeled.

## Next concrete tasks
1. Audit SYS-103 domain/design.md + entity/design.md for business rules.
2. Check backend settings endpoints (uk.core/uk.fn) for bank default settings.
3. If endpoint exists, wire; else mark DOMAIN_GAP and keep fixture.
4. Add unit tests for vm state machine.
5. Run typecheck/build/tests.

## Limitations
Full SYS reset (7 screens + domain + layout + tests + backend) exceeds single session. This checkpoint records verified state and next steps. No code changes made in this pass. No commit.
