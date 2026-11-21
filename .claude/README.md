# `.claude/` — Finora Project Operating System

This directory is the **operating system for Claude Code** in the Finora
repository. It contains the project's constitution, skills, knowledge,
workflow state, and history. It does **not** contain application code
(application code lives in `uk.core/`, `uk.fn/`, `uk.vue/`, `packages/`).

---

## What this directory is for

`.claude/` exists so that every Claude Code session in this repo can find
the authoritative answer to the recurring questions:

- What rules govern screen edits in `uk.fn/**/view/**`?
- What is the boundary between UI concerns and business-architecture concerns?
- Which skills are active and which are legacy?
- Where is the source of truth for the financial formula catalog?
- Where are the Vietnamese tax law references?
- What was decided in a prior consolidation, and why?
- What work is in-progress right now?

It is also where Claude Code looks first for top-level instructions: the
canonical `.claude/CLAUDE.md` at this directory's root is auto-discovered
by Claude Code and imports the project constitution.

---

## How to navigate it

| If you need to… | Read |
|---|---|
| **Where is the project right now / what's next / how to resume** | [`.claude/CURRENT.md`](CURRENT.md) — read this first |
| Start a task and don't know where to begin | [`.claude/CLAUDE.md`](CLAUDE.md) |
| Find a specific authoritative file by topic | [`.claude/INDEX.md`](INDEX.md) |
| Understand the project constitution | [`.claude/governance/AGENTS.md`](governance/AGENTS.md) → [`.claude/governance/fn-router.md`](governance/fn-router.md) → [`.claude/governance/LAW.md`](governance/LAW.md) |
| Use a Skill | [`.claude/skills/`](skills/) — auto-listed by Claude Code |
| Read a screen design (SPEC, HTML, domain, entity, i18n) | [`.claude/screens/`](screens/) (PROTECTED — reference only) |
| Find Damodaran Excel workbooks or DDD reference | [`.claude/archive/docs/`](archive/docs/) (reference, not SoT) |
| Find Vietnamese law corpus (TT 111/2013, ND 91/2014, etc.) | [`.claude/knowledge/references/legal/`](knowledge/references/legal/) |
| See current tasks | [`.claude/work/tasks/`](work/tasks/) — P1–P12 + BR-01…BR-07 |
| See archived step pipeline (historical) | [`.claude/archive/pipelines/old-workflows/`](archive/pipelines/old-workflows/) |
| See Claude Code operating-system audits | [`.claude/work/diagnostics/`](work/diagnostics/) |

---

## How Claude Code loads things

**Auto-discovered (Claude Code lists them automatically):**
- `.claude/CLAUDE.md` — top-level entrypoint (this directory's root)
- `.claude/skills/*/SKILL.md` — all skills, with their `name:` and
  `description:` frontmatter shown to Claude

**Loaded by reference (Claude Code will not auto-load these — read them
explicitly when needed):**
- `.claude/governance/LAW.md` and the rest of the constitution
- `.claude/screens/**` — design reference
- `.claude/archive/**` — historical record and reference data
- `.claude/knowledge/references/legal/**` — Vietnamese law corpus

**Path-scoped (Claude Code has no path-glob auto-attach unlike Cursor's
`.mdc`):**
- `governance/fn-uk-constitution.md` — applies to `uk.fn/**/view/**`
- `governance/fn-be-python-ddd.md` — applies to `uk.core/**` and
  `uk.fn/fn.ctx/**`
- `governance/fn-formula.md` — applies to formula work in
  `uk.fn/fn.ctx/func/...`

Open these explicitly when the task touches the matching paths.

---

## What is NOT in this directory

- Application source code — `uk.core/`, `uk.fn/`, `uk.vue/`, `packages/`
- Vue/TypeScript components and views — `uk.vue/src/main/webapp/`,
  `uk.fn/fn.web/.../view/`
- Python business logic — `uk.core/`, `uk.fn/fn.ctx/`
- Tests, CI configuration, package manifests
- Database files

Modifications to anything outside `.claude/` are out of scope for any
Claude Code session that only has authority over `.claude/`.

---

## Conventions specific to this project

This repository does not use the standard Claude Code layout. The
**operating instructions live in `governance/`** rather than at the
top of `.claude/`. Skills live at the canonical `.claude/skills/` path.
The reason for the split: a previous Cursor-based workflow used
`.cursor/rules/*.mdc` and was ported into `.claude/governance/*.md`.
The top-level `.claude/CLAUDE.md` is the bridge: it imports the contents
of `governance/` so that Claude Code discovers them through the
canonical file.

If you extend or restructure this directory, preserve the bridge.

---

## Protected subtree

**`.claude/screens/` tree layout is protected; spec content is editable.**
It contains ~5,180 files (excluding `prototype/node_modules` and
`prototype/dist`). A baseline of its files is recorded at
`/tmp/screens_baseline.txt` (outside the protected directory) for
verification. No restructuring, migration, cleanup, move, or rename is
permitted on this tree — only in-place content edits to screen spec
artifacts (`SPEC.md`, `domain/`, `entity/`, `i18n/`, HTML mock), and each
such edit must carry a BR `evidence_id` / FormulaCatalog `#ID` / user
directive (see `CLAUDE.md` §2, rule change 2026-11-04). `screens/REGISTRY.md`
and `screens/prototype/` remain read-only.
