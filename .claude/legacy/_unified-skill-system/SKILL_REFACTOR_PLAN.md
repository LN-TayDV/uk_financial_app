# SKILL_REFACTOR_PLAN.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. The MERGE/SPLIT/REWRITE
> action items from [SKILL_TAXONOMY.md](SKILL_TAXONOMY.md), grouped by root cause and prioritized.
> Mechanical, low-risk batch fixes are separated from judgment-requiring content rewrites so the
> former can be done quickly and the latter scheduled deliberately. **Nothing in this plan has been
> applied yet — it is a proposal, per the standing rule that Coder-phase changes need their own
> surgical, scoped pass, not a bundled mega-edit.**

---

## Priority 0 — mechanical, zero-judgment, batchable (do first)

These are link-path corrections only; no content changes, no risk of altering meaning.

| Fix | Files affected | Method |
|---|---|---|
| Fix framework-root-relative links to be `process/`-relative | `process/bareme.md`, `new-screen-bootstrap.md`, `standard-fix-process.md`, `task-intake.md` | Add `../` prefix to each broken sibling link (`./README.md`→`../README.md`, `./testing/*`→`../testing/*`, etc.) |
| Fix self-referential `./testing/` prefix | All 7 files in `agents/framework/testing/` | Remove the redundant `testing/` segment from sibling links within the same folder |
| Fix off-by-one path | `templates/skills/{ba-requirements,code-review,coder,unit-test}.template.md` | Remove one `../` level so links resolve to `.claude/skills/screen-*/SKILL.md` |
| Fix framework-root-relative links from `quality/` | `quality/framework-evaluation.md`, `quality/global-standards-gap.md` | Same `../` prefix fix as process/ (or skip if these are reclassified ARCHIVE per §Priority-3 below — archived files don't need live links fixed) |
| Remove duplicate line | `discovery/README.md` | Delete the repeated `scripts/scan-screen.sh` link line |
| Fix dead hyperlinks to deleted TS screens | `financial-screens/screens/UI-PERIOD-BAR/SPEC.md`, `SET-CFO-01/SPEC.md` | Repoint to `HOME/README.md#home00-multiseries` per `TS/README.md`'s own migration note, per `financial-screens/00-quy-tac-bang-time-series-da-ky.md` |

**Verification after Priority 0:** re-run the link-check portion of the audit (grep for the broken
patterns listed in [SKILL_DEPENDENCY_GRAPH.md](SKILL_DEPENDENCY_GRAPH.md) §3, §5) and confirm zero
matches remain.

## Priority 1 — stale-fact propagation (mechanical once located, needs a human factual check)

| Fix | Files affected | Method |
|---|---|---|
| Replace stale `MAIN-TS-01/02/03`/`SET-TS-01/02` plain-text mentions | `00-nguyen-tac-chung.md`, `catalog/charts-timeseries.md` §3, `catalog/formulas-map.md` §11.5/§12.3, `product/10-product-scope-boundary.md` §3.1, 8 per-screen `SPEC.md` files | Replace with the HOME-00 multi-series section reference per `TS/README.md`'s migration note |
| Propagate Altman `#236`→`#256` fix | `ba-prototype/product/16-data-lineage-and-uat.md` line 19 | Change to `#256`, matching `formulas-map.md` §11.6 |
| Propagate SET-CFO-02 field-tag fix | `ba-prototype/catalog/params-market-industry-bank.md` | Change `#11` tag to `#399`, matching `formulas-map.md` §11.3 |
| Fix stray typo | `product/15-r2r-bctc-and-phase2-modules.md` line 108 | Replace Chinese "假造" with Vietnamese "giả tạo" |
| Fix broken H1 | `legacy-fn-financial-analysis/MASTER.md` line 1 | Remove stray leading "e" character |
| Fix duplicate table row | `ba-prototype/product/12-api-and-events.md` §5 | Remove the duplicated "covenant-check" row |
| Update stale sample-file listing | `ba-prototype/mock/README.md` | Add the 2 missing files (`bctc_history_q_2025_2026.json`, `cf_drivers.json`) |

## Priority 2 — MERGE candidates (content consolidation, needs a real editorial pass)

| Merge | Rationale | Approach |
|---|---|---|
| `process/task-intake.md` → `process/standard-fix-process.md` | >50% overlap on Phase 0→4 flow | Keep `standard-fix-process.md` as the single process doc; move task-intake's unique value (BA output template §3.2, Coder output template §4.3) in as a subsection; redirect or remove task-intake.md |
| `testing/tm-traceability-rule.md` + `testing/test-standards.md` → `testing/agent-test-case-rule.md` | Both restate the same Phase 0/4 Java-test rules; tm-traceability-rule.md self-describes as replacing an older rule | Consolidate into one file; keep test-standards.md's unique naming-convention and testing-pyramid tables as a subsection |
| `fn-sceen/financial_screens_design.md` → `fn-sceen/MASTER.md` | Self-describes as superseded index, adds no unique link | Fold its one still-useful pointer (if any survive a final check) into MASTER §5/§11, then remove the file |

**Do not merge:** `screen-coder`'s self-check vs. `screen-review`'s full checklist (intentional
defense-in-depth, confirmed by audit — see [SKILL_ARCHITECTURE.md](SKILL_ARCHITECTURE.md) §3).
Do not merge `fn-sceen/legacy-fn-financial-analysis/` into `fn-sceen/financial-screens/` (two
genuinely different generations, see [SKILL_ARCHITECTURE.md](SKILL_ARCHITECTURE.md) §5).

## Priority 3 — SPLIT candidates

| Split | Rationale | Approach |
|---|---|---|
| `screen-agent/SKILL.md` | ~75% of the file is a dev-ops/port/MVVM/routing cheatsheet, not orchestration logic | Move the cheatsheet (ports, kill scripts, MVVM/routing rules) to a new doc under `agents/framework/stack/uk-monorepo/` (e.g. `uk-monorepo-dev-ops.md`); keep `screen-agent/SKILL.md` to registry lookup → gate check → phase routing only, ~50 lines |

## Priority 4 — REWRITE (content, not just links)

Content-level rewrites, needing a real accuracy pass against the current stack (per
`stack/uk-monorepo/*.md` as ground truth) — grouped because they share one root cause:

**Legacy-stack contamination** (describes `pages/`, `store/modules/`, Q-format screen IDs, JAX-RS
`@Path`, mandatory `test{ScreenId}` — none of which match the real `view/{module}/{num}/a/`,
`*.vm.ts` ScreenModel, `@RestController` stack documented in `manifest.yaml`/`overview.md`):
- `agents/framework/discovery/codebase-scan-method.md` — rewrite to match `stack/uk-monorepo/discovery-patterns.md`
- `agents/framework/templates/{agent,workflow,workflow-fe-map}.template.md` — rewrite paths to match real `com-demo-001` structure
- `agents/framework/templates/scan-report.template.md` — fix "FE pages path" field label
- `agents/framework/README.md` — fix G5 gate wording to match `gradle-test-guide.md` (not unconditionally mandatory)

**Other REWRITE items** (isolated, one-off, not part of the legacy-stack cluster):
- `quality/code-style-rules.md` — fix comment-language rule (see [SKILL_STANDARD.md](SKILL_STANDARD.md) §2)
- `templates/business-analysis.template.md` — fix double-blank-line formatting artifacts
- `fn-financial-screens/SKILL.md` — tighten `description` frontmatter + routing rule so two workflows (real fn code vs. mock BA HTML) aren't forced into one ambiguous trigger
- `vue-ui-components/SKILL.md` (top-level stub) — trim to a pure redirect, remove the duplicated 2-tier-model re-explanation
- `ba-prototype/99-danh-gia-san-sang.md` — re-run the readiness scorecard (overdue per its own reassessment rule)
- `ba-prototype/product/{12,13,15}.md` — resolve the "banner-only staleness" (see [SKILL_STANDARD.md](SKILL_STANDARD.md) §5): either actually rewrite the ACC/EXP-referencing body content or replace the banner with a tracked follow-up pointer

## Ordering recommendation

Priority 0 and Priority 1 are safe to batch and apply together (link/fact corrections only, no
structural change, easily verified by re-grep). Priority 2/3 (merges/splits) and Priority 4
(content rewrites) should go through the normal screen-agent-style surgical process — BA-equivalent
scoping, one file/cluster at a time — rather than as one large sweep, consistent with the "chỉ sửa
surgical" rule. This plan does not assume it will all happen in one sitting.
