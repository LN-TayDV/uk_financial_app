# TASK_EXECUTION_MAP — Finora Task → Skill/Workflow/Acceptance Map (2026-10-17)

> Single source of truth for "task X is executed by which skill, with which acceptance
> criteria, producing which evidence". Complements `TASK_BACKLOG.md`; do not duplicate
> full task text here.

## Map table

| Task ID | Skill | Workflow | Input package | Output | Evidence artifact | Acceptance criteria (PASS gate) |
|---|---|---|---|---|---|---|
| FIN-AUDIT-001 | `kilo-run` (read-only) | DISCOVER → ANALYZE → REPORT | SCREEN_GAP_MATRIX.md + p0/p1/p2 diagnostics | `.claude/step3/AUDIT_DELTA_2026-10-17.md` | AUDIT_DELTA_*.md | 7 rows marked RESOLVED/OPEN/UNCHANGED with file:line evidence |
| FIN-NAV-001 | `kilo-run` | DISCOVER → ANALYZE → PLAN → EXECUTE | `.claude/screens/PFL/003/a/SPEC.md` (if exists) + sibling PFL-002a | `views/pfl/003/a/{index.vue,*.vm.ts}` OR removal | build log + route 200 OR git rm log | vue-tsc PASS; route 200 OR no broken link |
| FIN-NAV-002 | `kilo-run` (per-screen) | same as FIN-NAV-001 | per-screen SPEC (if any) + view content | per-screen decision | decision log | 7 decisions documented; no zombie routes |
| FIN-NAV-003 | `kilo-run` | same as FIN-NAV-001 | `.claude/screens/DAT/104/a/SPEC.md` | view + route OR defer | build log | vue-tsc PASS; route 200 |
| FIN-NAV-004 | `kilo-run` (read-only) | DISCOVER → REPORT | grep `@/views/auth`, `@/views/screens` | report OR removal | report | report present; no orphan router references |
| FIN-INTERACT-001 | `kilo-run` (surgical) | per-file: READ → CLASSIFY → FIX | the 8 files | per-file diff | diff + classification table | 0 new console.log; classification table complete |
| FIN-INTERACT-002 | `kilo-run` (surgical) | per-call: READ → CLASSIFY → FIX | 41 sites | per-file diff | diff + classification table | 0 new alerts; classification complete |
| FIN-INTERACT-003 | `kilo-run` (read-only) | ANALYZE → REPORT | all VMs | report | report | report identifies any missing `router.push` per SPEC §6 |
| FIN-I18N-001 | `kilo-run` (surgical) | per-subsystem: CATALOG → FIX → TEST | 48+ screens, per-VM i18n | diffs | per-screen diff + build log | vue-tsc PASS; 0 new hardcoded user-facing strings per fixed screen |
| FIN-I18N-002 | **Claude/user decision** | DECIDE | `p2-mock-i18n.md` §G | decision in DECISIONS_REQUIRED.md | decision log | decision recorded; impl task created if approved |
| FIN-I18N-003 | `kilo-run` (script) | DISCOVER → SCRIPT → RUN → REPORT | all VMs + composables | script + report | `.claude/step3/I18N_PARITY_2026-10-17.md` | report with full table; 0 false positives |
| FIN-LAYOUT-001 | `kilo-run` | per-screen: AUDIT → MIGRATE | views with `.chart-echarts` / `<svg>` placeholder; package.json chart lib | per-screen diff | diff + screenshot | vue-tsc PASS; chart renders; SPEC §4 honored |
| FIN-LAYOUT-002 | `kilo-run` (manual) | per-screen: AUDIT → ADD | 81 views | per-screen diff | diff | all interactive elements have label |
| FIN-LAYOUT-003 | `kilo-run` (trivial) | FIND → REMOVE | `find -name null -type d` | removal | git log | 0 `null/` dirs; vue-tsc PASS |
| FIN-DATA-001 | `kilo-run` (large refactor) | CATALOG → CENTRALIZE → REFACTOR | all VMs | new files in `src/mocks/<domain>/` + diffs | diff + build log | 0 inline `mock*` or `ALL_*` in VMs; tests pass |
| FIN-TEST-001 | `kilo-run` | per-screen: WRITE TEST → RUN | 8 screens + existing 4 test files | 8 new test files | vitest output | > 46 tests; all PASS |
| FIN-TEST-002 | deferred | (Playwright setup) | — | — | — | decision in DECISIONS_REQUIRED.md |
| FIN-ARCH-001 | `kilo-run` (tooling) | RULE → VERIFY | `p1-stub-fixes.md` | ESLint rule or grep script | rule file + run | rule blocks reintroduction; existing shims untouched |
| FIN-DOC-001 | `kilo-run` (trivial) | RENAME | old file | new file | git log | old file gone; reference intact |
| FIN-DOC-002 | `kilo-run` (trivial) | WRITE | finora-progress.md | `.claude/work/diagnostics/p3-resume.md` | new file | file with concrete checklist |

## Dependency chains (must execute in order)

### Chain A: Refresh evidence before any fix
1. **FIN-AUDIT-001** → produces AUDIT_DELTA
2. Then ALL other tasks may start (they each reference AUDIT_DELTA for current state).

### Chain B: Interact fixes before tests
1. **FIN-INTERACT-001** (classify & fix 17 console.log)
2. **FIN-INTERACT-002** (classify & fix 41 alerts)
3. **FIN-INTERACT-003** (audit router.push coverage — read-only, parallel-safe with B1/B2)
4. **FIN-TEST-001** (write tests for the 8 high-risk screens — must reflect the fixed handlers)

### Chain C: i18n sequence
1. **FIN-I18N-003** (parity script → identifies real gaps)
2. **FIN-I18N-001** (fix the gaps, batched by subsystem)
3. **FIN-LAYOUT-002** (aria-labels use the i18n keys)
4. **FIN-I18N-002** (decision) → if approved, **FIN-I18N-002-IMPL** (post-decision)

### Chain D: Layout sequence
1. **FIN-LAYOUT-003** (remove `null/` dirs) — trivial, can run anytime
2. **FIN-LAYOUT-001** (ECharts migration) — needs chart lib verification first
3. **FIN-LAYOUT-002** (aria-labels) — needs i18n keys

### Chain E: Nav decisions
1. **FIN-NAV-004** (auth/screens orphan) — fastest
2. **FIN-NAV-001, 002, 003** — independent of each other; can run in parallel

### Chain F: Data + tests
1. **FIN-DATA-001** (centralize mocks) — should NOT run concurrently with FIN-TEST-001
   (test files may import from VM inline mocks).
2. **FIN-TEST-001** — must follow data centralization or run with snapshot pinning.

## Critical files shared across tasks

| File | Tasks that touch it | Rule |
|---|---|---|
| `src/router/index.ts` | FIN-NAV-001, 002, 003, 004 | One task at a time. Add a `// ROUTE-AUDIT-2026-10-17` banner. |
| `src/composables/useI18n.ts` | FIN-I18N-001 (Tier 1 keys added in P0/P1/P2) | Confirm before adding; duplicates exist (per p2-mock-i18n §C). |
| `package.json` | FIN-LAYOUT-001 (chart lib) | READ-ONLY unless adding a real lib. |
| `vitest.config.ts` | FIN-TEST-001 (new tests auto-included) | READ-ONLY. |
| `src/mocks/**` | FIN-DATA-001 | Additive only. |

## Acceptance gate status (this round, prior work only)

| Gate | Status | Evidence |
|---|---|---|
| A — Domain correctness | NOT_RUN | n/a (prototype, not domain) |
| B — Runtime integration | UNVERIFIED | SCREEN_GAP_MATRIX.md may be stale; re-verify in FIN-AUDIT-001 |
| C — Interaction | UNVERIFIED | 17 console.log + 41 alert remain; FIN-INTERACT-001/002 pending |
| D — I18N | PARTIAL | 13 strings fixed in 5 screens (P2 round); 205+ remain (FIN-I18N-001) |
| E — Tests | PARTIAL | 4 files / 46 tests; 77 views untested (FIN-TEST-001) |
| F — Regression | NOT_RUN | No E2E infra; `vue-tsc` + `vite build` only |

**No P0 finding was verified in this round**; the highest risk in this prototype is
broken handlers (P1). The first P1 task to execute is **FIN-AUDIT-001** to refresh
evidence, then **FIN-INTERACT-001** for handler fixes.
