# SKILL_WORKFLOW_DESIGN — Finora Kilo execution layer (2026-10-17)

> Design notes for the skills and workflow that Kilo will use to execute the
> `TASK_BACKLOG.md`. The 12 skills already present in `.claude/skills/` cover the
> substantive work. **No new skills should be created for this round** — the existing
> `kilo-run` + `uk-classify` + `uk-design` + `uk-business` + `uk-review` set is
> sufficient when tasks carry proper contracts. Adding skills just for the prototype
> audit would add overhead without quality gain.

## 1. Existing skill coverage matrix

| Capability | Existing skill | Used by tasks |
|---|---|---|
| Repository discovery & evidence collection | `kilo-run` (read-only mode) | FIN-AUDIT-001, FIN-NAV-004, FIN-INTERACT-003, FIN-I18N-003 |
| Domain & requirement traceability | `uk-business` + `uk-classify` | FIN-NAV-001, 002, 003 (when SPEC is ambiguous) |
| Navigation & runtime verification | `kilo-run` + `uk-design` (`/fn-fix` workflow) | FIN-NAV-*, FIN-INTERACT-001/002 |
| Screen interaction repair | `kilo-run` surgical | FIN-INTERACT-001/002, FIN-LAYOUT-001/002 |
| Financial UI & layout review | `uk-design` + `uk-review` | FIN-LAYOUT-* |
| I18N quality gate | `kilo-run` (surgical) | FIN-I18N-001/003 |
| Testing & regression | `kilo-run` (test author mode) | FIN-TEST-001 |
| Task execution & evidence reporting | `kilo-run` (built-in) | all tasks |

**Conclusion**: 8 capabilities × 1 skill each. No capability is uncovered; no skill is
underused enough to justify a 9th.

## 2. Workflow definitions

### 2.1 `wf-finora-discover` (read-only inventory)

```
PURPOSE: collect evidence without modifying code
PHASES:
  1. DISCOVER   — grep + find + ls; produce raw transcripts
  2. CLASSIFY   — tag each hit (RESOLVED / OPEN / UNCERTAIN / N/A)
  3. REPORT     — write into .claude/step3/ with evidence per row
SKILL CALLS: kilo-run
INPUT: a Task ID + scope boundaries (from the task file)
OUTPUT: a markdown table with file:line per row
ACCEPTANCE: every row has evidence; no row left "TBD"
```

### 2.2 `wf-finora-fix` (surgical fix, single screen or single VM)

```
PURPOSE: apply a bounded code change
PHASES:
  1. READ          — read the file(s) in scope; never touch the SPEC
  2. CLASSIFY      — for each defect, decide REPLACE / KEEP / DEFER
  3. PATCH         — write the minimal diff
  4. SELF-TEST     — run vue-tsc; run vitest for the affected screen if it has tests
  5. REPORT        — append to the task's evidence section
SKILL CALLS: kilo-run
INPUT: a Task ID, the affected file paths, the SPEC (read-only reference)
OUTPUT: diff + build log + (if any) new test results
ACCEPTANCE: vue-tsc PASS; no SPEC change; no out-of-scope file change
ESCALATION: if SPEC and code disagree on what the screen should do, STOP
```

### 2.3 `wf-finora-refactor` (multi-file refactor with risk)

```
PURPOSE: apply a refactor that touches > 3 files (e.g. mock centralization)
PHASES:
  1. CATALOG       — produce the migration list
  2. CHAIN PLAN    — group into dependency-ordered chains (see TASK_EXECUTION_MAP)
  3. PER-CHAIN PATCH — for each chain: read all → patch all → vue-tsc → vitest
  4. SMOKE         — run dev server and visit 1 sample screen per chain
  5. REPORT        — evidence per chain
SKILL CALLS: kilo-run
INPUT: a Task ID, the catalog (can be a JSON or markdown table)
OUTPUT: diff chain + smoke evidence
ACCEPTANCE: every file in catalog was touched; vue-tsc PASS; vitest PASS
ESCALATION: if smoke reveals runtime crash, REVERT the chain and escalate
```

### 2.4 `wf-finora-test` (add tests)

```
PURPOSE: add or extend unit tests for a screen VM
PHASES:
  1. READ VM       — load the .vm.ts; identify exported functions
  2. WRITE         — follow the existing pattern (acc/002/a/acc002.test.ts)
  3. RUN           — npx vitest run <path>
  4. REPORT        — vitest output snippet
ACCEPTANCE: vitest run shows new tests and they PASS
FORBIDDEN: do not write tests that only verify "mock was called"
```

## 3. Per-task skill + workflow binding (consolidated)

| Task | Primary skill | Workflow |
|---|---|---|
| FIN-AUDIT-001 | `kilo-run` | `wf-finora-discover` |
| FIN-NAV-001 | `kilo-run` (+ `uk-classify` if SPEC ambiguous) | `wf-finora-fix` |
| FIN-NAV-002 | `kilo-run` (per screen) | `wf-finora-fix` |
| FIN-NAV-003 | `kilo-run` (after reading SPEC) | `wf-finora-fix` |
| FIN-NAV-004 | `kilo-run` (read-only) | `wf-finora-discover` |
| FIN-INTERACT-001 | `kilo-run` | `wf-finora-fix` |
| FIN-INTERACT-002 | `kilo-run` | `wf-finora-fix` |
| FIN-INTERACT-003 | `kilo-run` (read-only) | `wf-finora-discover` |
| FIN-I18N-001 | `kilo-run` (per subsystem batch) | `wf-finora-fix` |
| FIN-I18N-002 | **Claude decision** | n/a |
| FIN-I18N-003 | `kilo-run` (script author) | `wf-finora-discover` |
| FIN-LAYOUT-001 | `kilo-run` (per screen) | `wf-finora-fix` |
| FIN-LAYOUT-002 | `kilo-run` (per screen) | `wf-finora-fix` |
| FIN-LAYOUT-003 | `kilo-run` (trivial) | `wf-finora-fix` |
| FIN-DATA-001 | `kilo-run` | `wf-finora-refactor` |
| FIN-TEST-001 | `kilo-run` | `wf-finora-test` |
| FIN-TEST-002 | deferred | n/a |
| FIN-ARCH-001 | `kilo-run` (tooling) | `wf-finora-fix` |
| FIN-DOC-001 | `kilo-run` (trivial) | `wf-finora-fix` |
| FIN-DOC-002 | `kilo-run` (trivial) | `wf-finora-fix` |

## 4. Why no new skills

| Reason | Detail |
|---|---|
| Existing skills already cover all 8 capabilities in §1 | Adding new skills is duplication |
| Tasks are bounded and contract-bearing | Skill overhead would slow execution |
| Token economy | Each new skill adds ~500–2,000 tokens of context to every invocation |
| Consistency | All execution goes through one orchestrator (`kilo-run`) — easier to audit |
| Historical pattern | Prior rounds (P0/P1/P2) used only `kilo-run` + manual scripts and were successful |

If, during execution, a recurring sub-pattern emerges (e.g. "convert console.log to
proper handler" is needed 8+ times), then consider extracting `kilo-run`'s sub-steps
into a dedicated skill — but only AFTER the first 3 such tasks are done and the
pattern is verified.

## 5. Token-saving rules for Kilo

1. **Never re-read SPEC files** for tasks that have already been read in a prior task
   in this round. Reference the AUDIT_DELTA artifact instead.
2. **Never re-grep the prototype** if a previous task produced a transcript. Reuse.
3. **One `vue-tsc` run per chain**, not per file. `vue-tsc` is slow; batch.
4. **One `vitest run` per chain**, not per file.
5. **One `npm run build` per round**, at the end.
6. **Do not load `archive/`** — it is reference only and not needed for this round.
7. **Do not load `uk.fn/**`, `uk.vue/**`, `uk.core/**`** — out of scope.
8. **Use relative paths** in evidence so files are clickable from the artifact.

## 6. Escalation matrix

| Condition | Action |
|---|---|
| SPEC and code disagree on what the screen does | STOP. Document disagreement. |
| `vue-tsc` reports new errors after a fix | REVERT the fix; try again with smaller scope. |
| A test fails because the VM is being changed concurrently | Wait for the other task to finish (per dependency chain in TASK_EXECUTION_MAP). |
| Production runtime appears broken | ESCALATE to user — out of scope for this round. |
| A chart library is not in `package.json` | STOP. Document. User decision needed. |
| i18n key naming convention blocks a fix | Use the existing key. Log in DECISIONS_REQUIRED.md. Do NOT rename. |
