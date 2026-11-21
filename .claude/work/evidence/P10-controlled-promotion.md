# P10 — Controlled Promotion (Prototype → Production)

Date: 2026-10-27
Status: AWAITING_APPROVAL (BLOCKED until user approval; P9 is IN_PROGRESS with G1==0)
Task ID: P10
Owner: Kilo (self-executed, no sub-agents)

## 1) Dependencies
- P3 DONE (evidence/P03-quality-scorecard.md): promotion candidates 0, max 68.8%, 33 missing tests, 13 SHELL excluded
- P4 DONE: Finora* ? Nts* mapping available
- P5 DONE (PARTIAL): formula engine/provenance evidence exists; formula catalog not fully present
- P6 DONE: backend API integration evidence exists
- P7 DONE: data lineage evidence exists
- P8 DONE: mathml presentation evidence exists
- P9 IN_PROGRESS (.claude/work/evidence/P09-gap-closure.md): cycles 1-11 done, full vitest 1218/1218 PASS, vue-tsc PASS, G1 counter 0 (no screen >=90% with all hard gates). No promotion-ready screens yet.

Condition to unlock: P9 = DONE with >=5 promotion candidates. Current: not met.

## 2) Current State (Production)
- Production view tree: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/ ? EMPTY (0 files). Verified.
- programs.json: missing under uk.fn/ (webapps.manifest.json points to deleted programs.json). [R6 finding]
- Generated types (routing-graph.generated.ts, screen-dev-loaders.generated.ts, screen-bean-ids.d.ts): described as EMPTY in task; prototype uses different setup.
- Registry: navigation_tree_builder.py _PROGRAMS has 62 entries (production registry concept). Route mapping needs care (production CF001A no separator vs prototype CFN/001/a).
- Scaffold: uk.vue/src/main/webapp/build/cli/scaffold-screen.cjs exists (to be used). uk.cjs provides scaffold/sync/platform/list.

## 3) [R1] Batch 1 Selection (3–5 screens)
P3 shows 0 promotion candidates. P9 has improved tests/i18n on several FULL screens (acc001/a, acc002/a, acc003/a, anl001/a, acc005/a, cfn003/a, cfn004/a, apa001/a) but none reach >=90% with all hard gates per rubric. Max score 68.8%.

Proposed batch (if P9 reaches threshold later):
1. apa001/a (AR Aging & Overdue) — FULL depth, complete SPEC, tests added (13)
2. acc005/a (Config) — FULL depth, SPEC with ACs, tests added (42)
3. anl001/a (Analytics Dashboard) — FULL depth, tests added (28)
4. acc003/a (Export Modal) — FULL depth, FIN-003 fixed, tests added (19)
5. cfn003/a or cfn004/a — if rubric passes

Selection rationale (current): Cannot select batch now because no screen meets >=90% + all hard gates. P10 remains BLOCKED pending P9 completion with >=5 candidates.

## 4) [R2] Compatibility Matrix (template)
Per screen when selected: component mapping (Finora* ? Nts* per P4), API mapping (prototype ? Ninja per P6), route mapping (prototype CFN/001/a ? production CF001A), i18n parity, state coverage (loading/error/empty/validation), data contract (P7), runtime contract (defineScreenRegistration + @Bean), codegen impact (npm run uk -- sync), no alert/console.log, tests exist and pass.

## 5) [R3] Diff Proposal (NOT APPLIED)
Use npm run uk -- scaffold <modulePath> <screenId> to create production structure. Do NOT copy prototype wholesale. Map components/APIs/i18n/state/routes. No files written to production view tree in this step.

## 6) [R4] Rollback Plan
Only after user approval. Snapshot before changes.
Commands:
```bash
git status
git log --oneline -5
git reset --hard HEAD~1
git checkout HEAD~1 -- .claude/work/STATUS.md 2>&1 || true
```
Affected: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/** (new), possibly i18n, registry, generated types. programs.json missing (R6).

## 7) [R5] npm run uk -- sync Impact Assessment
Regenerates routing-graph.generated.ts, screen-dev-loaders.generated.ts, screen-bean-ids.d.ts. Current types EMPTY, view tree empty. Risk if generator expects layout/registry (programs.json). Assessment PENDING - test in dry-run before commit; if generator cannot handle new layout ? BLOCKER.

## 8) [R6] Finding: programsJsonRelativePath points to deleted file
uk.vue/webapps.manifest.json line 14: programsJsonRelativePath points to src/main/webapp/view/_registry/programs.json which does not exist under uk.fn. Need to clarify SSOT (manifest vs Django nav tree vs generated). Blocker to understand before promotion.

## 9) [R7] STOP HERE - Request Approval
Report delivered, no production files written. Diff proposal not applied. Waiting for explicit OK PROMOTE TO PRODUCTION from user.

## 10) [R8] Evidence
- evidence/P10-controlled-promotion.md
- .claude/work/STATUS.md
- .claude/work/evidence/P03-quality-scorecard.md
- .claude/work/evidence/P09-gap-closure.md
- uk.vue/webapps.manifest.json
- uk.fn structure verified (empty view tree)
