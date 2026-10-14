# `.claude/` — Finora Project Operating System

> **Top-level entrypoint for Claude Code sessions in this repository.**
> This file is auto-discovered by Claude Code (it is the canonical top-level
> `CLAUDE.md`). It imports the project's constitution and operating rules.
>
> **Do not** bypass these imports. They are the project's actual authority.

---

## 1. CONSTITUTION (READ THESE ON EVERY TASK)

The project's operating rules live at `.claude/governance/`. Read them in
this order; do not skip the order:

| Order | File | Why |
|---|---|---|
| 1 | [`governance/AGENTS.md`](governance/AGENTS.md) | Routing & read policy (Lane A/C/E, cascade-read guard, audit scope) |
| 2 | [`governance/fn-router.md`](governance/fn-router.md) | Ownership table, slash→skill, lane definitions, conflict resolution |
| 3 | [`governance/LAW.md`](governance/LAW.md) | Living UI law (Lane C — `uk.fn/**/view/**`) |
| 4 | [`governance/MEMORY.md`](governance/MEMORY.md) | Memory index — current authoritative files for each concern |
| 5 | path-scoped (read when path matches) | `fn-uk-constitution.md` (uk.fn/**/view/**) · `fn-be-python-ddd.md` (uk.core/**, uk.fn/fn.ctx/**) · `fn-formula.md` (formula) |

**Claude Code has no path-glob auto-attach** (unlike Cursor's `.mdc`). The
path-scoped files above are loaded only when the task touches the matching
paths. If your task does, open the file explicitly.

---

## 2. SKILLS (AUTO-DISCOVERED)

Claude Code lists the contents of `.claude/skills/*/SKILL.md` as available
skills. The **active set** per `governance/fn-router.md` §1 and
`governance/AGENTS.md` is:

| Skill | Use when |
|---|---|
| `uk-design` | UI/UX, screen architecture, layout, component, responsive, implementation, QA |
| `investment-architecture` | Domain, entity, data model, formula, analytics, API contract |

Other skills in `.claude/skills/` (step-1…step-3, step-6, uk-business,
uk-classify, uk-code-vue-domain, uk-code-vue-screen, uk-code-i18n,
uk-damodaran, uk-doc, uk-research, uk-review) exist for the legacy
workflow pipeline AND the new active set (status confirmed by
diagnostic + Batches 1-5 of the Phase I skill-restructuring plan).
See `INDEX.md` §2 for current domain/status columns. Use with care
if a skill is marked `SUPERSEDED` (uk-research, uk-domain).

---

## 3. PROTECTED SUBDIRECTORY

**`.claude/screens/` is immutable.** It contains:

- 16 context directories of screen design artifacts (SPEC.md, HTML, domain,
  entity, i18n) for 68+ screen variants
- `prototype/` — Vue.js prototype (5,180 files total excluding `node_modules`/`dist`)
- `uk-html/` — 13 standalone HTML pattern references

Do not create, edit, delete, move, rename, or reorganize anything inside
`.claude/screens/`. It is reference for design intent; runtime SoT for screens
lives in `uk.fn/fn.web/.../view/_registry/programs.json` (out of `.claude/`).

See `governance/AGENTS.md` §"Read policy" and §"`.claude/screens/**`" for
the full read policy and runtime-vs-design boundary.

---

## 4. ARCHIVE

`.claude/archive/` is **REFERENCE ONLY** per `fn-router.md` §4 (Lane E) and
§6 (Read policy). It contains:

- `history/` — 13 historical records from prior consolidation rounds
- `docs/ddd/` — DDD reference book (parts 1–12)
- `docs/excel/damodaran/` — 37 Damodaran workbooks + cell-level extractions
  + analysis reports (used by Step 1 / Step 6)
- `docs/policy/` — Policy registry
- `docs/ui-excel/` and `docs/ui-reference/` — UI Excel and design references
  (most superseded by `LAW.md` and `uk-design`)

Do not load archive files by default. The `governance/fn-router.md` §6 rule
applies: "Trước khi mở file thứ 2: *file này có materially ảnh hưởng task
không?* → không thì **STOP**."

---

## 5. CURRENT WORK & DIAGNOSTICS

- `.claude/work/tasks/` — current task descriptions
- `.claude/work/diagnostics/` — Claude Code operating system audits
- `.claude/workflows/` — Step 1–6 workflow outputs (in-progress
  artifacts in `step6/` are uncommitted; treat as WIP)

---

## 6. SCOPE REMINDER

Authorized modification scope: `.claude/` only.
Absolutely protected: `.claude/screens/`.
Do not modify any application code, configuration, Vue, TypeScript, Python,
HTML, CSS, tests, package manifests, build configuration, database files,
or application behavior outside `.claude/`.
