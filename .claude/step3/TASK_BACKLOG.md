# TASK_BACKLOG — Finora Prototype Quality & Gaps (2026-10-17)

> Each task has: ID · Priority · Goal · Findings · Scope · Sources · Skill · Dependency ·
> Steps · Acceptance · Test · Evidence · Forbidden changes · Escalation · Effort.
> **Scope authority**: `.claude/screens/prototype/**` (Vue source) is the modification
> surface. `.claude/screens/**/SPEC.md`, `.claude/screens/uk-html/**`,
> `.claude/screens/MIGRATION_CHECKPOINT.md`, `.claude/screens/REGISTRY.md`,
> `.claude/screens/SOURCE_MAP.md` are immutable (per CLAUDE.md §3).
> Production runtime (`uk.fn/**`, `uk.vue/**`, `uk.core/**`) is **out of scope** unless
> a task explicitly targets it (none do in this backlog).

## Task ID convention

`FIN-{DOMAIN}-{NNN}` where DOMAIN ∈ {NAV, INTERACT, I18N, LAYOUT, DATA, TEST, ARCH, DOC, AUDIT}.

No two tasks in this backlog share an ID. Cross-references in `TASK_EXECUTION_MAP.md`.

## Dependency graph (read this first)

```
FIN-AUDIT-001  (re-run gap matrix, refresh SCREEN_GAP_MATRIX)
    ├── FIN-NAV-001  (PFL-003a/004a empty)        ─┐
    ├── FIN-NAV-002  (7 SPECs missing)              │  parallel safe
    ├── FIN-NAV-003  (DAT-104A missing runtime)     │
    ├── FIN-NAV-004  (auth/screens orphan)          ┘
    │
    ├── FIN-INTERACT-001  (17 console.log)
    ├── FIN-INTERACT-002  (41 alert placeholders)
    ├── FIN-INTERACT-003  (low router.push audit)
    │
    ├── FIN-I18N-001  (catalog 205+ strings)
    │       └── FIN-I18N-003  (en/vi parity script)
    ├── FIN-I18N-002  (key naming convention)   ── HUMAN DECISION
    │
    ├── FIN-LAYOUT-001  (ECharts migration)
    ├── FIN-LAYOUT-002  (aria-label manual pass)
    ├── FIN-LAYOUT-003  (remove `null/` dirs)
    │
    ├── FIN-DATA-001  (centralize mock data)
    │
    ├── FIN-TEST-001  (write 8 high-risk *.test.ts)
    │       └── FIN-TEST-002  (browser/E2E infra)  ── DEFERRED
    │
    ├── FIN-ARCH-001  (setLang convention rule)
    ├── FIN-ARCH-003  (delta report on SCREEN_GAP_MATRIX)
    │
    └── FIN-DOC-001   (rename stale gap matrix)
        FIN-DOC-002   (P3-RESUME checklist)
```

---

## FIN-AUDIT-001 · Re-run screen gap matrix (delta audit)

- **Priority**: P1 (gates all other tasks — without fresh evidence, any fix risks being
  applied to already-fixed code)
- **Goal**: Produce a delta report showing which of the 7 SCREEN_GAP_MATRIX findings are
  still open after P0/P1/P2 rounds.
- **Findings**: F-ARCH-003
- **Scope**: `.claude/screens/prototype/src/**` (read-only); write to `.claude/step3/`.
- **Sources**: `SCREEN_GAP_MATRIX.md` (the 7 findings), `router/index.ts` (current
  state), `views/**/index.vue` (current state), `p0/p1/p2-mock-i18n.md` (what's fixed).
- **Skill**: `kilo-run` (read-only inventory)
- **Dependency**: none
- **Steps**:
  1. Re-list `views/**/index.vue` and `router/index.ts` (current).
  2. For each of the 7 findings, mark RESOLVED / OPEN / UNCHANGED.
  3. List any new findings discovered during re-list.
- **Acceptance**: `.claude/step3/AUDIT_DELTA_2026-10-17.md` exists with 7 rows + new
  findings section. Mark each row with evidence (file path + line).
- **Test**: N/A (read-only)
- **Evidence**: AUDIT_DELTA_*.md + raw grep transcripts.
- **Forbidden**: do not edit any view. Do not delete SCREEN_GAP_MATRIX.md.
- **Escalation**: if a finding is ambiguous (partially fixed), mark UNCERTAIN and list
  what additional evidence is needed.
- **Effort**: S

## FIN-NAV-001 · Decide PFL-003a / PFL-004a

- **Priority**: P2
- **Goal**: Either build the missing PFL-003a/004a views + routes, OR remove the empty
  directories if out of scope.
- **Findings**: F-NAV-001, F-DATA-002
- **Scope**: `.claude/screens/prototype/src/views/pfl/003/a/**`,
  `.claude/screens/prototype/src/views/pfl/004/a/**`,
  `.claude/screens/prototype/src/router/index.ts`. **NOT** `.claude/screens/PFL/.../SPEC.md`
  (immutable).
- **Sources**: `.claude/screens/PFL/003/a/SPEC.md` (if exists) — read first to know
  what's promised. If no SPEC exists, default to REMOVE.
- **Skill**: `kilo-run` (after `uk-classify` if SPEC is ambiguous)
- **Dependency**: FIN-AUDIT-001 (re-confirm what's actually missing)
- **Steps**:
  1. Confirm SPEC existence via ls of `.claude/screens/PFL/003/a/` and `PFL/004/a/`.
  2. If SPEC exists: scaffold view + VM + i18n + route. Pattern: copy PFL-002a
     (sibling structure) and adapt.
  3. If SPEC does not exist: remove `views/pfl/003/a/null` and
     `views/pfl/004/a/null` (or empty dirs) after git check.
- **Acceptance**:
  - Build case: vue-tsc PASS; route returns 200; SPEC contracts honored.
  - Remove case: dirs gone; no router entry; no broken sidebar.
- **Test**: optional `*.test.ts` if new view exposes non-trivial logic.
- **Evidence**: build log + route 200 (build) OR git status (remove).
- **Forbidden**: do not modify SPEC.md. Do not silently rebuild without SPEC.
- **Escalation**: if SPEC exists but business logic is unclear, escalate to Claude.
- **Effort**: M

## FIN-NAV-002 · Decide 7 SPEC-less screens

- **Priority**: P2
- **Goal**: For each of {GOV-002A, SET-001A, SET-002A, SET-003A, SET-004A}, decide
  build / backfill SPEC / remove.
- **Findings**: F-NAV-002
- **Scope**: same as FIN-NAV-001 but for the 4 SET + 1 GOV + 2 (`auth`, `screens`) dirs.
- **Sources**: per-screen `views/**/index.vue` (read existing behavior first).
- **Skill**: `kilo-run`
- **Dependency**: FIN-AUDIT-001
- **Steps**: same pattern as FIN-NAV-001.
- **Acceptance**: per-screen decision log; either route 200 + SPEC backfilled (using
  `uk-design` or hand-written minimal SPEC) OR removal clean.
- **Forbidden**: do not auto-create SPEC content from guesswork; the task is to ESCALATE
  the missing SPEC, not to invent business rules.
- **Escalation**: if removal is contested (e.g. auth is a real flow), escalate.
- **Effort**: M (5 screens)

## FIN-NAV-003 · DAT-104A build or remove

- **Priority**: P2
- **Goal**: Same pattern as FIN-NAV-001 but for DAT-104A (SPEC exists, view missing).
- **Findings**: F-NAV-003
- **Scope**: `.claude/screens/prototype/src/views/dat/104/a/**` + `router/index.ts`.
- **Sources**: `.claude/screens/DAT/104/a/SPEC.md` (read first).
- **Skill**: `kilo-run` (after reading SPEC for the contracts)
- **Dependency**: FIN-AUDIT-001
- **Steps**:
  1. Read SPEC fully.
  2. If SPEC scope is implementable: scaffold using sibling DAT-103A as template.
  3. If SPEC is too ambitious for current round: defer with TODO and add
     FIN-NAV-003-DEF entry in backlog.
- **Acceptance**: view + route; vue-tsc PASS; minimum 1 i18n key round-trip test.
- **Forbidden**: do not invent business rules beyond SPEC.
- **Effort**: M–L (depends on SPEC scope)

## FIN-NAV-004 · `auth/` and `screens/` orphan views

- **Priority**: P3
- **Goal**: Determine if `views/auth/` and `views/screens/` are dead code, utility
  views, or missing integrations.
- **Findings**: F-NAV-004
- **Scope**: `.claude/screens/prototype/src/views/auth/**`,
  `.claude/screens/prototype/src/views/screens/**`, `router/index.ts`.
- **Sources**: any TS import referencing these paths.
- **Skill**: `kilo-run` (read-only grep)
- **Dependency**: FIN-AUDIT-001
- **Steps**: grep `from '@/views/auth'`, `from '@/views/screens'` across src.
  If only self-references: REMOVE. If external caller exists: STOP and escalate.
- **Acceptance**: report-only; or removal PR.
- **Effort**: S

## FIN-INTERACT-001 · Audit & fix 17 `console.log` in views

- **Priority**: P1
- **Goal**: Classify each of the 17 `console.log` calls in `src/views/**` (8 files) as
  (a) intentional debug → keep + comment, (b) dead handler → implement real behavior,
  or (c) miswired → fix.
- **Findings**: F-INTERACT-001
- **Scope**: 8 files listed in finding. **Not** any other file.
- **Sources**: per-file VM contract; SPEC for the screen (if applicable).
- **Skill**: `kilo-run` with surgical fix
- **Dependency**: FIN-AUDIT-001
- **Steps**: per file, read `*.vm.ts` for handler context; classify; fix (b)/(c); keep
  (a) with `// DEBUG:` comment.
- **Acceptance**: 0 new `console.log` handlers added; vue-tsc PASS; `console.log` count
  reduced or stays the same with audit notes.
- **Test**: add `*.test.ts` for any non-trivial handler fix.
- **Evidence**: per-file diff + classification table.
- **Forbidden**: do not touch `console.log` calls that are `vitest` tests'
  diagnostics. Do not bulk-remove.
- **Effort**: S–M

## FIN-INTERACT-002 · Audit & fix 41 `alert(...)` placeholders

- **Priority**: P1
- **Goal**: Same as FIN-INTERACT-001 but for `alert()` calls. Replace placeholders
  with real navigation OR mark `TBD-prototype-only` with explicit reason.
- **Findings**: F-INTERACT-002
- **Scope**: 41 `alert(` sites; scope per file.
- **Sources**: per-file handler + SPEC.
- **Skill**: `kilo-run` surgical
- **Dependency**: FIN-INTERACT-001 (same VMs may be touched)
- **Steps**: per call site, read surrounding code; replace with:
  - `router.push(...)` if a target screen exists;
  - `showToastMsg(...)` (existing helper) for transient feedback;
  - OR add `// PROTOTYPE-TBD: <reason>` comment and keep the alert.
- **Acceptance**: documented classification; vue-tsc PASS.
- **Test**: add a `*.test.ts` per replaced handler.
- **Forbidden**: do not blanket-remove; do not auto-add new modals without SPEC.
- **Effort**: M

## FIN-INTERACT-003 · `router.push` coverage audit

- **Priority**: P2
- **Goal**: Confirm the 5 `router.push` calls are sufficient and identify any
  handler that intends to navigate but only `return`s a route.
- **Findings**: F-INTERACT-003
- **Scope**: all VMs (read-only grep + spot-check).
- **Sources**: per-screen SPEC §3 (Entry/Deep-link).
- **Skill**: `kilo-run` read-only
- **Dependency**: FIN-INTERACT-001/002
- **Steps**: enumerate all action handlers; for each, check if SPEC §6 says it should
  navigate. Report gap.
- **Acceptance**: report-only, no code change unless a clear bug is found.
- **Effort**: S

## FIN-I18N-001 · Catalog & batch-fix 205+ hardcoded strings

- **Priority**: P2
- **Goal**: Reduce the 205+ hardcoded strings across 48+ screens to 0, batched by
  subsystem, by adding `t('KEY')` wrappers and corresponding i18n entries.
- **Findings**: F-I18N-001
- **Scope**: 48+ screens identified in `p2-mock-i18n.md`. Per-screen SPEC is
  the canonical source for which strings are user-facing.
- **Sources**: each `*.vm.ts` `i18n = { vi, en }` block; SPEC §13 I18N section.
- **Skill**: `kilo-run` (surgical) — pattern from `p2-mock-i18n.md` C.
- **Dependency**: FIN-AUDIT-001
- **Steps**:
  1. Per subsystem (ACC, ANL, APA, …), enumerate the strings in templates.
  2. Pick the most user-visible 5–10 per screen first.
  3. Add `t('SID_KEY')` to template + `vi` + `en` to VM.
  4. Build + smoke test the screen.
- **Acceptance**: vue-tsc PASS; per-screen i18n key count in template increased.
- **Test**: 1 golden test per screen: `render({ locale: 'en' })` contains
  English text.
- **Forbidden**: do not mass-rename keys (see FIN-I18N-002). Do not auto-fix
  date strings or numbers.
- **Effort**: L

## FIN-I18N-002 · Unify i18n key naming (HUMAN DECISION)

- **Priority**: P3
- **Goal**: Pick ONE convention (`SID_N` or `SIDA_N`) and migrate.
- **Findings**: F-I18N-002
- **Scope**: depends on decision.
- **Sources**: `p2-mock-i18n.md` §G.
- **Skill**: **NOT assigned to Kilo**. This is a Claude/user decision because it
  affects every i18n key in the system.
- **Dependency**: FIN-I18N-001 (do catalog first to estimate effort).
- **Steps**:
  1. Present options to user with cost estimate.
  2. User picks.
  3. THEN create FIN-I18N-002-IMPL task.
- **Acceptance**: decision logged in `DECISIONS_REQUIRED.md` → RESOLVED.
- **Effort**: 0 (decision) + L (impl, post-decision)

## FIN-I18N-003 · en/vi parity script

- **Priority**: P2
- **Goal**: Build a one-shot Node script that:
  1. Greps every `t('KEY')` call in `src/views/**/*.{vue,ts}`.
  2. Collects all `i18n = { vi, en }` keys from VMs.
  3. Reports: keys used in templates but missing in either vi or en; keys
     defined but never used.
- **Findings**: F-I18N-003
- **Scope**: read-only script + report.
- **Sources**: prototype source.
- **Skill**: `kilo-run` (script + report)
- **Dependency**: FIN-AUDIT-001
- **Acceptance**: `.claude/step3/I18N_PARITY_2026-10-17.md` exists with full table.
- **Test**: run the script and verify counts.
- **Effort**: S

## FIN-LAYOUT-001 · ECharts migration (replace placeholders)

- **Priority**: P2
- **Goal**: Replace `<div class="chart-echarts">Chart placeholder</div>` (and `<svg>`
  placeholders) with real `<apexchart>` or `<echart>` components using local mock data.
- **Findings**: F-LAYOUT-001
- **Scope**: any view with `.chart-echarts` or `<svg>` inside data region.
- **Sources**: SPEC §4 (Layout) for which chart type per screen.
- **Skill**: `kilo-run`
- **Dependency**: FIN-AUDIT-001; verify `apexcharts` or `echarts` is in
  `package.json` first.
- **Steps**:
  1. Audit package.json for chart lib.
  2. If neither: STOP, escalate to user (this is an architectural decision).
  3. Else, per screen, replace placeholder with component.
- **Acceptance**: vue-tsc PASS; visual check (screenshot) per replaced screen.
- **Test**: not strictly unit-testable; rely on SPEC + visual.
- **Forbidden**: do not invent chart data not in SPEC.
- **Effort**: L

## FIN-LAYOUT-002 · Manual aria-label pass

- **Priority**: P3
- **Goal**: For each interactive control (button, input, select) without visible text,
  add `:aria-label="t('KEY')"` or `:aria-label="'Localized string'"`.
- **Findings**: F-LAYOUT-002
- **Scope**: 81 views.
- **Sources**: `finora-progress.md` P3 (manual pass).
- **Skill**: `kilo-run` (surgical, per screen)
- **Dependency**: FIN-I18N-001 (need i18n keys for aria-labels).
- **Acceptance**: per screen, all interactive elements have either visible text or
  aria-label.
- **Test**: a11y lint or manual check.
- **Effort**: L (81 screens, but per-screen work is small)

## FIN-LAYOUT-003 · Remove accidental `null/` dirs

- **Priority**: P3
- **Goal**: Remove `.claude/screens/prototype/src/views/ord/001/a/null/` and any
  other `null/` subdirs that are empty and not in router.
- **Findings**: F-LAYOUT-003
- **Scope**: grep `-type d -name null` under `src/views/`.
- **Skill**: `kilo-run` (trivial cleanup)
- **Dependency**: none
- **Steps**: identify all `null/` dirs; verify empty; `rm -rf`; commit.
- **Acceptance**: 0 `null/` dirs; vue-tsc PASS.
- **Effort**: XS

## FIN-DATA-001 · Centralize mock data

- **Priority**: P1
- **Goal**: Move all inline `const mock*` and `const ALL_*` from VMs to
  `src/mocks/<domain>/` files; refactor VMs to import.
- **Findings**: F-DATA-001
- **Scope**: 80+ VMs (read content, extract, write centralized).
- **Sources**: per-VM MOCK section; SPEC entity contracts.
- **Skill**: `kilo-run` (large refactor)
- **Dependency**: FIN-AUDIT-001
- **Steps**:
  1. Per subsystem, grep `const mock[A-Z]\w* = \[` and `const ALL_\w* = \[`.
  2. Build a catalog of (file, var, type).
  3. Group by domain. Create one file per domain in `src/mocks/<domain>/`.
  4. Refactor VMs to import.
  5. Run vue-tsc + tests.
- **Acceptance**: 0 inline `const mock*` or `const ALL_*` definitions in VMs;
  all tests pass; new files in `src/mocks/<domain>/` are documented.
- **Test**: per file, a basic test that import resolves.
- **Forbidden**: do not change mock data shape. Do not delete VMs.
- **Effort**: L

## FIN-TEST-001 · Write 8 high-risk `*.test.ts`

- **Priority**: P1
- **Goal**: Add `*.test.ts` for PFL-001a, PFL-002a, SEC-001a, SEC-002a, SEC-003a,
  ORD-002b, FRM-001a, ACC-001a.
- **Findings**: F-TEST-001
- **Scope**: 8 new test files.
- **Sources**: existing `acc/002/a/acc002.test.ts` as template.
- **Skill**: `kilo-run`
- **Dependency**: FIN-AUDIT-001 (re-confirm which screens are still buggy); FIN-INTERACT-001/002 (if a screen's handler is fixed in those tasks, test must cover the fix).
- **Steps**: per screen, follow the 4 existing test patterns; cover VM exports, computed values, and at least one navigation call.
- **Acceptance**: vitest run → 8 new files PASS; total count > 46.
- **Test**: the tests themselves.
- **Forbidden**: do not write tests that only check `mockFunction` was called.
- **Effort**: M

## FIN-TEST-002 · Browser/E2E infrastructure (DEFERRED)

- **Priority**: P3
- **Goal**: Set up Playwright (or similar) for real browser interaction tests.
- **Findings**: F-TEST-002
- **Scope**: `.claude/screens/prototype/e2e/` (new dir).
- **Sources**: —
- **Skill**: deferred; needs user buy-in.
- **Dependency**: —
- **Acceptance**: 1 smoke E2E that visits HOM-001A and clicks one button.
- **Effort**: M

## FIN-ARCH-001 · setLang convention enforcement

- **Priority**: P1
- **Goal**: Add ESLint rule (or grep gate) preventing reintroduction of
  `export function setLang(_lang) {}` empty shims. New VMs must use `setLanguage()`.
- **Findings**: F-ARCH-001
- **Scope**: `.claude/screens/prototype/.eslintrc*` or new grep script.
- **Sources**: `p1-stub-fixes.md` §B4.
- **Skill**: `kilo-run` (tooling)
- **Dependency**: none
- **Acceptance**: rule added; existing 19 wired shims are NOT re-broken.
- **Effort**: S

## FIN-ARCH-003 · Delta report on SCREEN_GAP_MATRIX

- **Priority**: P1
- **Goal**: See FIN-AUDIT-001 (merged).
- **Dependency**: subsumed by FIN-AUDIT-001.

## FIN-DOC-001 · Rename stale SCREEN_GAP_MATRIX

- **Priority**: P2
- **Goal**: Rename `.claude/step3/SCREEN_GAP_MATRIX.md` to
  `SCREEN_GAP_MATRIX_2026-10-12.md` (or move to `diagnostics/`) to avoid being
  mistaken for current.
- **Findings**: F-DOC-001
- **Scope**: file move only.
- **Skill**: `kilo-run` (trivial)
- **Dependency**: FIN-AUDIT-001 (new gap matrix produced).
- **Acceptance**: old file renamed; new file references the old.
- **Effort**: XS

## FIN-DOC-002 · P3-RESUME checklist

- **Priority**: P3
- **Goal**: Create `.claude/work/diagnostics/p3-resume.md` listing P3 work that
  was REMAINING per `finora-progress.md`.
- **Findings**: F-DOC-002
- **Scope**: write-only.
- **Skill**: `kilo-run` (trivial)
- **Dependency**: none
- **Acceptance**: file exists with concrete checklist.
- **Effort**: XS

---

## Effort rollup

| Task | Priority | Effort | Risk | Notes |
|---|---|---|---|---|
| FIN-AUDIT-001 | P1 | S | low | gates everything |
| FIN-NAV-001 | P2 | M | med | SPEC-driven; may need clarification |
| FIN-NAV-002 | P2 | M | med | 4 SET + 1 GOV + 2 dirs = 7 decisions |
| FIN-NAV-003 | P2 | M–L | med | depends on SPEC scope |
| FIN-NAV-004 | P3 | S | low | grep + decide |
| FIN-INTERACT-001 | P1 | S–M | med | 8 files, surgical |
| FIN-INTERACT-002 | P1 | M | med | 41 sites, classify first |
| FIN-INTERACT-003 | P2 | S | low | read-only audit |
| FIN-I18N-001 | P2 | L | low | batched; many small edits |
| FIN-I18N-002 | P3 | 0+L | high | HUMAN DECISION |
| FIN-I18N-003 | P2 | S | low | script + report |
| FIN-LAYOUT-001 | P2 | L | med | chart lib must be in package.json |
| FIN-LAYOUT-002 | P3 | L | low | after I18N-001 |
| FIN-LAYOUT-003 | P3 | XS | low | cleanup |
| FIN-DATA-001 | P1 | L | med | refactor across 80 VMs |
| FIN-TEST-001 | P1 | M | low | 8 new test files |
| FIN-TEST-002 | P3 | M | high | infra decision |
| FIN-ARCH-001 | P1 | S | low | lint rule |
| FIN-DOC-001 | P2 | XS | low | rename |
| FIN-DOC-002 | P3 | XS | low | write checklist |

**Total**: 20 tasks. P1=7, P2=8, P3=5.
