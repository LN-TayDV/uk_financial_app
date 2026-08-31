# SKILL_TAXONOMY.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. This is the raw classification
> layer: every file in `.claude/skills/` (except this package itself), one row each, with a verdict.
> **Method:** 4 parallel full-content audits (2026-07-21) covering agents/framework+projects,
> fn-sceen root+ba-prototype+legacy+siif+uk-core-refactor, fn-sceen/financial-screens, and
> vue-ui-components+the 8 SKILL.md wrappers — plus a direct verification pass on `.claude/docs/`.
> Verdicts use exactly one of: **KEEP · MERGE · SPLIT · REWRITE · ARCHIVE · DELETE**.
> DELETE is only used where dependency-freedom was directly confirmed (grep/find), per the
> five-point safety gate in [SKILL_CLEANUP_PLAN.md](SKILL_CLEANUP_PLAN.md). Anything not provably
> dependency-free is ARCHIVE, never DELETE.

---

## 1. `agents/` — portable governance framework (not an invokable Skill)

### 1.1 `agents/framework/` root + `discovery/`

| File | Classification | Reasoning |
|---|---|---|
| `agents/README.md` | KEEP | Thin, correct index pointer. |
| `agents/framework/README.md` | REWRITE | G5 gate text hardcodes `test{ScreenId}` as mandatory; contradicts `stack/uk-monorepo/gradle-test-guide.md`, which explicitly says this pattern is not mandatory for this stack. |
| `agents/framework/STRUCTURE.md` | KEEP | Accurate architecture/naming SSOT for this slice; extended (not duplicated) by [SKILL_ARCHITECTURE.md](SKILL_ARCHITECTURE.md). |
| `agents/framework/discovery/README.md` | REWRITE | Duplicate line linking `scripts/scan-screen.sh` twice. |
| `agents/framework/discovery/codebase-scan-method.md` | REWRITE | Describes a legacy stack (Q-format screen IDs, `pages/`, `store/`, JAX-RS `@Path`) that contradicts the real stack documented in `manifest.yaml`/`overview.md`/`stack/uk-monorepo/discovery-patterns.md`. Actively misleading for Phase 0 on this project. |
| `agents/framework/discovery/scripts/scan-screen.sh` | KEEP | Not read for content issues by audit scope; no flags raised. |

### 1.2 `agents/framework/process/`

| File | Classification | Reasoning |
|---|---|---|
| `process/bareme.md` | REWRITE | All framework-root-relative links broken (file lives in `process/` but links assume framework root). Mandates a `skills/` per-screen subfolder pattern (`framework/skills/{phase}/SKILL.md`) that doesn't exist anywhere in the repo — even the reference screen `com-demo-001` doesn't have it. |
| `process/new-screen-bootstrap.md` | REWRITE | Same broken-link class + stale `uks.fe/uks.be`, `pages/`, `store/modules` paths. |
| `process/standard-fix-process.md` | REWRITE (content sound, links broken) | Central master process, correct logic, but nearly every relative link is broken from its `process/` location. |
| `process/task-intake.md` | MERGE → `standard-fix-process.md` | >50% overlap: same Phase 0→4 flow restated. Unique value (BA/Coder output templates) should become a subsection of `standard-fix-process.md`, not a parallel doc. |

### 1.3 `agents/framework/quality/`

| File | Classification | Reasoning |
|---|---|---|
| `quality/agent-sync-and-delivery.md` | KEEP | Correctly linked (uses proper `../` prefixes). This is the real governance SSOT (§0 + S1–S13), already cited as canonical from root CLAUDE.md — extend, don't replace. |
| `quality/code-style-rules.md` | REWRITE | States comment language must be Japanese-only — directly contradicts root CLAUDE.md ("VN/JA/EN theo ngôn ngữ file xung quanh") and `overview.md`. Never synced when the newer rule was written — an S1–S13 violation in the wild. |
| `quality/framework-evaluation.md` | ARCHIVE | Dated point-in-time gap assessment ("Rà soát 2026"), not a living rule; broken framework-root-relative links; references a screen-specific file (`workflow-fe-map.md`) it has no business citing. |
| `quality/global-standards-gap.md` | ARCHIVE | Self-labeled "Snapshot 2026-06, trước khi merge `.cursor/` → `.claude/`" — author already flags it historical. >50% overlap with `framework-evaluation.md` (same gap-list genre, same window). |

### 1.4 `agents/framework/stack/uk-monorepo/`

| File | Classification | Reasoning |
|---|---|---|
| `discovery-patterns.md` | KEEP | Accurate, current, correctly `../../`-linked. Should be the canonical source `discovery/codebase-scan-method.md` is rewritten to match. |
| `gradle-test-guide.md` | KEEP | Accurate; the doc that exposes the framework/README.md G5 contradiction. |
| `uk-monorepo-api-conventions.md` | KEEP | Accurate, well-linked. |

### 1.5 `agents/framework/templates/`

| File | Classification | Reasoning |
|---|---|---|
| `templates/agent.template.md` | REWRITE | Legacy paths (`uks.fe/src/pages`, `store/modules`); references nonexistent `framework/skills/`; hardcodes `test{ScreenId}`. |
| `templates/api-inventory.template.md` | KEEP | Generic, stack-neutral. |
| `templates/business-analysis.template.md` | REWRITE | Pervasive double-blank-line formatting artifacts (broken save/export), otherwise fine. |
| `templates/risk-matrix.template.md` | KEEP | Generic, stack-neutral. |
| `templates/scan-report.template.md` | REWRITE | "FE pages path" field reflects legacy `pages/` convention vs actual `view/.../a/`. |
| `templates/test-case-catalog.template.md` | KEEP | Matches real usage. |
| `templates/test-matrix.template.md` | KEEP | Matches real usage. |
| `templates/test-traceability.template.md` | **DELETE** | 3-line stub, self-marked deprecated with a working redirect to `test-case-catalog.template.md`; only reference to it is itself documenting "(deprecated)" — confirmed zero live dependents. |
| `templates/workflow-coder-map.template.md` | KEEP | Matches real usage. |
| `templates/workflow-fe-map.template.md` | REWRITE | Legacy `pages/`, `store/modules/` paths; real `com-demo-001` doesn't follow this structure at all. |
| `templates/workflow.template.md` | REWRITE | `Vuex module` field doesn't match the actual `*.vm.ts` ScreenModel MVVM pattern; hardcodes `test{ScreenId}`. |
| `templates/skills/ba-requirements.template.md` | REWRITE | Off-by-one relative link (`../../../../../../skills/screen-ba/SKILL.md` lands one dir short). |
| `templates/skills/code-review.template.md` | REWRITE | Same off-by-one link bug. |
| `templates/skills/coder.template.md` | REWRITE | Same off-by-one link bug. |
| `templates/skills/unit-test.template.md` | REWRITE | Same off-by-one link bug. |

### 1.6 `agents/framework/testing/`

| File | Classification | Reasoning |
|---|---|---|
| `testing/agent-test-case-rule.md` | REWRITE | Every sibling link broken (self-referential `./testing/` prefix from inside `testing/` itself). Content sound. |
| `testing/bug-prediction-matrix-rule.md` | REWRITE | Same broken-link bug. |
| `testing/operation-test-matrix-method.md` | REWRITE | Same broken-link bug. |
| `testing/test-case-philosophy.md` | REWRITE | Same broken-link bug (4+ occurrences), heavily cross-linked so high-impact fix. |
| `testing/test-standards.md` | MERGE → `tm-traceability-rule.md` | >50% overlap (Phase 0/4 Java rules restated); unique value (naming table, pyramid table) foldable into target. |
| `testing/tm-traceability-rule.md` | MERGE ← absorb `agent-test-case-rule.md` overlap | Self-describes as replacing an older rule; reads like an unfinished consolidation — content should live in one file, not two. |
| `testing/unit-test-vigilance.md` | REWRITE | Same broken-link bug; Logic Gate content itself is strong, load-bearing. |

### 1.7 `agents/projects/financial-app/`

| File | Classification | Reasoning |
|---|---|---|
| `manifest.yaml` | KEEP | Accurate ground truth. |
| `overview.md` | KEEP | Accurate; exposes how stale process/discovery/templates are by contrast. |
| `registry.md` | KEEP | Accurate, current, correctly scoped. |
| `screens/com-demo-001/*` (8 files) | KEEP (barem gap) | Correct reference example, but doesn't have the `skills/` subfolder its own barem requires — the barem should relax to match reality, not the other way around (see [SKILL_STANDARD.md](SKILL_STANDARD.md)). |
| `screens/fn-fov-001/scan-report.md` | KEEP | Correct partial-discovery example (BE is new-logic, stops at G4). |
| `agents/_archive/` (MANIFEST.md, image.png) | ARCHIVE (already) | Untracked, already self-archived; out of active scope — leave as-is. |

---

## 2. `fn-sceen/` — domain & BA design SSOT

### 2.1 Root + `ba-prototype/`

| File | Classification | Reasoning |
|---|---|---|
| `fn-sceen/MASTER.md` | KEEP | Actively maintained aggregator, cross-links without duplicating, self-documents its own gaps. |
| `fn-sceen/ARCHITECTURE.md` | KEEP | Genuinely non-overlapping with MASTER.md (pure technical architecture vs business/domain). |
| `fn-sceen/PROCESS-FRAMEWORK.md` | KEEP (drift risk) | Explicitly subordinated cheat-sheet of `agents/framework/`; manually synced — real drift risk if framework/ changes without updating this. |
| `fn-sceen/financial_screens_design.md` | MERGE → `MASTER.md` | Self-describes as superseded index; stale version reference ("v1.10" vs actual v1.17); adds no link not already in MASTER. |
| `ba-prototype/README.md` | REWRITE | Broken link to nonexistent `modules/` (see [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §2 for the root cause). |
| `ba-prototype/00-quy-tac-danh-gia-lai-ba.md` | KEEP | Clean, actively invoked reassessment rule. |
| `ba-prototype/00-research-first-and-collaboration-contract.md` | KEEP | Load-bearing doctrine, disciplined changelog. |
| `ba-prototype/00-tong-quan-ba.md` | REWRITE | Broken `modules/` link; stale version ref. |
| `ba-prototype/01-ross-va-kien-truc.md` | REWRITE | Broken link to `modules/05-cfo.md`. |
| `ba-prototype/02-khung-thiet-ke-man-hinh-erp.md` | KEEP | Confirmed load-bearing mandatory design checklist. |
| `ba-prototype/03-phan-ra-he-sinh-thai-module.md` | KEEP | Confirmed load-bearing scope-gate doc. |
| `ba-prototype/05-huong-dan-prototype.md` | ARCHIVE | Describes a superseded Figma/wireframe-first workflow, contradicted by the higher-authority Interactive Prototype Standard (02 §11b); 2 broken `modules/` links. |
| `ba-prototype/99-danh-gia-san-sang.md` | REWRITE | Not re-run since 15/07/2026 despite 3+ subsequent trigger events (CFO-07/08/09, TS dissolution, SIIF) that its own reassessment rule requires. |
| `ba-prototype/99-review-erp-world-models.md` | KEEP (overlap flagged) | ~30-40% overlap with `99-danh-gia-san-sang.md` but has real unique depth (SoR/SoI mapping, ERP scorecard). |
| `ba-prototype/catalog/charts-timeseries.md` | REWRITE | Still lists dissolved `MAIN-TS-01/02/03` as live in §3 matrix. |
| `ba-prototype/catalog/formulas-map.md` | REWRITE (stale sections only) | High-value, mostly current, but §11.5/§12.3 still list dissolved TS screens as live. |
| `ba-prototype/catalog/params-market-industry-bank.md` | REWRITE | SET-CFO-02 field still tagged `#11` although `formulas-map.md` §11.3 documents the fix to `#399` on 16/07/2026 — fix never propagated here. |
| `ba-prototype/catalog/phap-ly-vn.md` | KEEP | Small, focused, correctly scoped complement to legacy legal doc. |
| `ba-prototype/mock/README.md` | REWRITE | Stale listing — omits 2 of 6 actual sample files. |
| `ba-prototype/mock/IMPORT-SCHEMAS.md` | KEEP | Current, well cross-referenced. |
| `ba-prototype/mock/samples/*.json` (6 files) | KEEP | Fixtures, correctly referenced. |
| `ba-prototype/product/10-product-scope-boundary.md` | REWRITE (stale section only) | Critical scope-gate SSOT, but §3.1 still lists dissolved TS screens as active "Core". |
| `ba-prototype/product/11-domain-model.md` | KEEP | Clean, current. |
| `ba-prototype/product/12-api-and-events.md` | REWRITE | §6 error codes still reference cut ACC/EXP entities (the exact open item MASTER.md §12 flags); duplicate table row in §5. |
| `ba-prototype/product/13-nfr-audit-security.md` | REWRITE | Disclaimer banner present but body never actually rewritten — still describes cut workflows verbatim. |
| `ba-prototype/product/14-integrations.md` | KEEP (minor) | Mostly current; §4 checklist still references undecided "Budget" scope item. |
| `ba-prototype/product/15-r2r-bctc-and-phase2-modules.md` | REWRITE | Banner-only staleness (same pattern as 12/13) + a literal Chinese-character typo in Vietnamese body text (line 108). |
| `ba-prototype/product/16-data-lineage-and-uat.md` | REWRITE | Line 19 still maps to Altman `#236` although the system-wide fix to `#256` (16/07/2026, per `formulas-map.md` §11.6) was never propagated here. |
| `ba-prototype/product/17-dinh-vi-decision-analytics.md` | KEEP | Small canonical one-pager, legitimate atomic-source overlap with MASTER §1. |

### 2.2 `legacy-fn-financial-analysis/`

| File | Classification | Reasoning |
|---|---|---|
| `README.md` | KEEP | Correctly repositioned (15/07/2026) as living domain reference for 32 real coded screens. |
| `MASTER.md` | KEEP (typo) | By-design convenience aggregator (same pattern as `fn-sceen/MASTER.md`); stray leading "e" breaks the H1 on line 1. |
| `00-khung-phap-ly.md` | KEEP | Actively maintained 18(+6)-VB legal SSOT. |
| `01-nhom-tong-quan.md` … `05-cai-dat-xac-thuc.md` (4 files) | KEEP | Clean, consistent, no issues. |
| `06-doi-chieu-cong-thuc-catalog.md` | KEEP | Precise, high-value; correctly flags the Altman #236-vs-#256 issue that `ba-prototype/product/16` still hasn't picked up. |

### 2.3 `siif-country-risk/` and `uk-core-refactor/`

| File | Classification | Reasoning |
|---|---|---|
| `siif-country-risk/README.md` | KEEP | Rigorous, single-source, self-critiquing, no competing doc. |
| `uk-core-refactor/README.md` | KEEP | Clean index. |
| `uk-core-refactor/P1-baseline.md` | ARCHIVE | All metric fields still placeholder (`_TBD_`) although the refactor is marked Done end-to-end — the baseline was apparently never actually measured. |
| `uk-core-refactor/P1-inventory.md`, `P2`–`P10` (9 files) | KEEP | Concise, accurate, current technical record backing `ARCHITECTURE.md` §3. |

### 2.4 `fn-sceen/financial-screens/` (largest single folder)

| File / group | Classification | Reasoning |
|---|---|---|
| `README.md` | KEEP | Dense v3.2 SSOT index. |
| `00-nguyen-tac-chung.md` | REWRITE | Stale `MAIN-TS-01` menu-row reference. |
| `00-quy-tac-bang-time-series-da-ky.md` | KEEP | Highest-value file in the folder; SSOT for the time-series golden rule. |
| `HOME/README.md`, `CF/README.md`, `CFO/README.md`, `APAR/README.md`, `DATA/README.md`, `FORM/README.md`, `GOV/README.md`, `SYS/README.md` (8 module docs) | KEEP | Each carries genuine per-screen content not duplicated at root level; `CFO/README.md` honestly self-flags its own partial staleness. |
| `TS/README.md` | ARCHIVE (already correct) | Explicit `⚠️ DEPRECATED` banner, dissolution into HOME-00 documented; keep as historical record, no live `TS/` screen folders exist. |
| `screens/README.md` | KEEP | Catalog index + bundle/design-token governance, not a duplicate of root README. |
| `screens/index.html` | KEEP | Legitimate browsable mirror of the catalog. |
| `screens/_GAP-REVIEW.md` | KEEP | High-value audit trail of real bugs found/fixed per module. |
| `screens/_TEMPLATE.md` | KEEP | Actively used 13-section per-screen template. |
| `screens/_bundle/decision-analytics-bundle.html` | KEEP (canonical) | Confirmed actively re-synced through 20/07/2026 — not dead content, treat as canonical per standing project policy. |
| `screens/_shared/app-ui.css` | KEEP | Locked design-system CSS, referenced by all 46 screens. |
| `screens/_shared/styles.css` | **DELETE** | Confirmed zero references from any of the 46+ screen HTML files (grep-verified); superseded by `app-ui.css` (locked 16/07/2026). |
| 46 per-screen dirs (`HOME-00`, `MAIN-CF-*`, `SET-CF-*`, `MAIN-CFO-*`, `SET-CFO-*`, `MAIN-APAR-*`, `SET-APAR-*`, `MAIN-DATA-*`, `SET-DATA-*`, `MAIN-FORM-*`, `SET-FORM-*`, `MAIN-GOV-01`, `SET-SYS-*`, `UI-EXPLAIN`, `UI-PERIOD-BAR`, `MAIN-SIIF-00`) | KEEP, 1 REWRITE | All real, non-placeholder specs with a genuine bug-fix audit trail. Exception: `UI-PERIOD-BAR/SPEC.md` — REWRITE for 2 literal dead hyperlinks to deleted `MAIN-TS-01`/`SET-TS-02`; `SET-CFO-01/SPEC.md` has 1 more dead link of the same kind. 8 further files carry stale plain-text TS mentions (not broken links) — see [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §1. |

---

## 3. Top-level invokable Skills (8 `SKILL.md` files) + `fn-sceen/vue-ui-components/`

| File | Classification | Reasoning |
|---|---|---|
| `fn-sceen/vue-ui-components/README.md` + `01`–`07` (8 files) | KEEP | Dense, non-redundant catalog; consistent SSOT-pointer discipline; only one topically-adjacent file (`06-program-manager-registration.md`, Java menu-wiring) kept in place with justification. |
| `vue-ui-components/SKILL.md` (top-level stub) | KEEP (tighten) | Confirmed genuine redirect and structurally necessary (only `SKILL.md`-bearing folders are tool-discoverable) — but re-explains the 2-tier model instead of purely redirecting; tighten to pure pointer to avoid two-places-to-sync drift. |
| `fn-financial-screens/SKILL.md` | REWRITE | Real 15/07/2026 merge of two prior skills, correctly defers content rather than duplicating — but one `description` field must cover two unrelated workflows (real fn code vs. mock BA HTML), forcing routing logic into body text. Tighten description/routing, don't split. |
| `screen-agent/SKILL.md` | SPLIT | Orchestration logic (top ~20%) is tight; ~75% of the file is a dev-ops/port/MVVM/routing cheatsheet unrelated to phase-sequencing. Split the cheatsheet into `agents/framework/stack/uk-monorepo/` as its own doc. |
| `screen-ba/SKILL.md` | KEEP | Distinct responsibility, self-contained. |
| `screen-coder/SKILL.md` | KEEP | Distinct from BA and Review. |
| `screen-discovery/SKILL.md` | KEEP | Narrowest, cleanest of the six. |
| `screen-review/SKILL.md` | KEEP | Intentional overlap with Coder's self-check is defense-in-depth, not duplication. |
| `screen-unit-test/SKILL.md` | KEEP | Only phase producing test code; unique rules not present elsewhere. |

---

## 4. Out-of-scope but material: `.claude/docs/`

| Path | Classification | Reasoning |
|---|---|---|
| `.claude/docs/DAC-TA-CHI-TIET-TOAN-HE-THONG.md`, `HE-THONG-PHAN-TICH-THU-GON.md`, `module-phap-ly-tuan-thu.md` | Already staged `D` | Consistent with MASTER.md's deletion claim — leave as-is, do not restage. |
| `.claude/docs/ARCHITECTURE.md`, `financial_screens_design.md`, `ba-prototype/**` (incl. `modules/` — 8 files), `financial-screens/**`, `uk-core-refactor/**` (148 files total) | **DELETE — gated** | `fn-sceen/MASTER.md` §13 explicitly claims this directory "đã xoá" (deleted) as the oldest, fully-superseded generation, but 148 of ~151 files were never actually removed — only untracked leftovers, confirmed via `git status`/`find`. Content appears superseded by `fn-sceen/`, **except** `ba-prototype/modules/` (8 files), which has no equivalent anywhere in the new structure and is the target of 5 broken links from `fn-sceen/ba-prototype/*.md`. **Do not delete until** the diff-and-confirm step in [SKILL_CLEANUP_PLAN.md](SKILL_CLEANUP_PLAN.md) §3 runs — `modules/` specifically needs a content check (migrate vs. confirm superseded) before its parent directory is removed. |

---

## Summary counts

| Classification | Count (approx., excludes `.claude/docs/` and `_archive/`) |
|---|---|
| KEEP | ~140 |
| REWRITE | ~45 |
| MERGE | 5 (into 3 target files) |
| ARCHIVE | 4 |
| DELETE (confirmed dependency-free) | 2 (`test-traceability.template.md`, `screens/_shared/styles.css`) |
| DELETE (gated, pending diff-confirm) | `.claude/docs/` — 148 files as one unit |

No file in the audited slices was found to have zero role and zero classification path (i.e., nothing is "unclassifiable"). The overwhelming majority of REWRITE items share one of three root causes — see [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) for the mechanical, batchable fixes rather than treating each as a bespoke edit.
