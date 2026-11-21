# Finora — Claude Code Instructions

## 1. Core Rules

- Follow repository-root `CLAUDE.md` and the applicable governance rules.
- Governance authority: `.claude/governance/AGENTS.md`, `fn-router.md`, `LAW.md`, `MEMORY.md`.
- Read detailed instructions and skills only when relevant to the current task.
- Never invent financial rules, domain entities, formulas, APIs, schemas, data, or evidence.
- Preserve existing architecture and working changes. Do not overwrite or delete work without justification.

## 2. Scope and Permissions

- Default modification scope: `.claude/` only.
- **Screen spec artifacts are editable when evidence-driven** (rule change 2026-11-04).
  - Editable: `.claude/screens/{CTX}/{NNN}/**` — `SPEC.md`, `domain/`, `entity/`, `i18n/`, and the screen-level HTML mock.
  - Every spec edit must carry a trace: a BR `evidence_id` (from `work/evidence/book-research/`), a `FormulaCatalog` `#ID`, or an explicit user directive. No silent/invented edits (Core Rule 1).
  - Still protected — never restructure, move, rename, or delete: the directory layout, `screens/REGISTRY.md`, and `screens/prototype/` (generated runtime — regenerate, do not hand-edit).
- Do not modify `uk.fn`, `uk.vue`, application code, backend, database, configuration, or tests without explicit authorization.
- **Production gate unchanged**: `uk.fn/fn.web/view/` stays FORBIDDEN until P10 + user "OK PROMOTE TO PRODUCTION". Editing screen specs does **not** unlock it.
- Do not commit, deploy, or delegate work to Kilo unless explicitly authorized.
- If a task requires broader access, explain the boundary and request approval.

## 3. Context and Token Efficiency

**Use the smallest context necessary to complete the task correctly.**

1. Identify the task, scope, acceptance criteria, and relevant existing artifacts before reading source files.
2. Start with indexes, registries, manifests, or targeted search. Do not scan the entire repository by default.
3. For the approximately 90 screens, filter by screen ID, domain, dependency, and task. Inspect shared components once; expand coverage only when evidence requires it.
4. Read each relevant source once and reuse the findings. Reopen it only when it changed, evidence conflicts, or a specific detail remains unresolved.
5. Check existing task notes and checkpoints before repeating research. Reuse them when their source references and freshness remain valid.
6. Distinguish verified facts from assumptions. A summary or checkpoint must never be treated as stronger evidence than its source.
7. Maintain existing task artifacts at meaningful milestones. Record decisions, source references, modified paths, verification results, unresolved issues, and the next action.
8. Update existing artifacts instead of creating duplicate reports, indexes, caches, manifests, or status files.
9. Avoid repeating repository inventories, completed audits, successful build logs, and settled decisions unless a change makes them relevant.
10. If context is running low, save a concise checkpoint and continue from it rather than restarting the investigation.

## 4. Task Routing

- Follow `.claude/governance/fn-router.md` to select the appropriate workflow and skill.
- Read only the path-scoped rules and skill instructions needed for the current task.
- Verify a referenced skill exists and is applicable before using it.
- Do not load the archive by default. Consult `.claude/archive/` only when a specific unresolved question requires it.
- Preserve existing work under `.claude/work/tasks/`, `.claude/work/diagnostics/`, `.claude/archive/pipelines/old-workflows/`, and other established work locations.

## 5. Finora Architecture

Follow this sequence when relevant:

**Domain → Entity Research → Entity Model → Data → Calculation → Analytics → Screen**

- Use the established domain boundaries and architecture authorities.
- Represent financial relationships with appropriate tables, matrices, hierarchies, and analytical views; do not force every use case into generic cards or layouts.
- Keep domain logic, financial calculations, data contracts, and presentation responsibilities distinct.
- Use existing components when suitable. Design specialized financial components when existing components cannot correctly represent the domain.
- Preserve evidence labels and project conventions. Clearly identify mock data and unresolved domain gaps.
- Never claim completeness or verification beyond the work and evidence actually checked.

## 6. Execution and Verification

For each task:

1. Inspect the minimum relevant context.
2. Define the expected outcome and affected scope.
3. Implement the requested change within authorized boundaries.
4. Run targeted checks appropriate to the change.
5. Reuse valid prior verification; rerun checks when affected code or dependencies change.
6. Report actual results, failures, limitations, and remaining work.

Do not claim a test, build, audit, or verification passed unless it was actually executed or supported by reliable existing evidence.

## 7. Completion Report

Respond in Vietnamese unless requested otherwise. Keep reports concise and include:

- **Completed:** what changed.
- **Files:** exact paths modified.
- **Verification:** checks actually performed and their results.
- **Remaining:** unresolved issues, blockers, and the next action, if any.

Prefer direct implementation over repetitive narration. Ask questions only when missing information materially affects correctness, permissions, or architecture.

## 8. Maintenance Principle

Keep this file short and stable. Store detailed procedures in the existing governance documents and skills. Before adding a new rule or artifact, check whether an existing one already covers the need.

**Operating principle: Read selectively. Reuse verified context. Change only authorized files. Verify what matters. Preserve evidence and existing work.**
