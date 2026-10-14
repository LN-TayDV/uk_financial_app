# Index — Where to find what

> **Read [`CLAUDE.md`](CLAUDE.md) first.** This index is a quick-reference
> map, not a substitute for the constitution.

---

## 1. Operating system (constitution, agent notes, memory)

| File | Purpose | Read when |
|---|---|---|
| [`CLAUDE.md`](CLAUDE.md) | Top-level entrypoint; imports constitution | Always (auto-discovered) |
| [`governance/AGENTS.md`](governance/AGENTS.md) | Read policy, runtime SoT, dev commands | Every task — defines lanes A/C/E and cascade-read guard |
| [`governance/fn-router.md`](governance/fn-router.md) | Ownership table; slash→skill; conflict resolution | Every task — defines who owns what |
| [`governance/LAW.md`](governance/LAW.md) | UI law (Lane C — `uk.fn/**/view/**`) | Touching UI |
| [`governance/MEMORY.md`](governance/MEMORY.md) | Memory index — concerns → authoritative files | Looking for an authoritative source on a topic |
| [`governance/fn-uk-constitution.md`](governance/fn-uk-constitution.md) | Path-scoped UK UI constitution | Touching `uk.fn/**/view/**` |
| [`governance/fn-be-python-ddd.md`](governance/fn-be-python-ddd.md) | Path-scoped BE rules | Touching `uk.core/**` or `uk.fn/fn.ctx/**` |
| [`governance/fn-formula.md`](governance/fn-formula.md) | Formula rules (skill frontmatter) | Working on `FormulaCatalog` / WACC / formula math |
| [`governance/launch.json`](governance/launch.json) | Browser preview launcher | Used by `mcp__Claude_Browser__preview_start` |
| [`governance/settings.local.json`](governance/settings.local.json) | Permissions + additional directories | Permission decisions |

---

## 2. Active skills (`.claude/skills/`)

> Claude Code auto-lists every `SKILL.md` in `.claude/skills/`. Only
> the two below are documented as **active** by `fn-router.md` §1 and
> `AGENTS.md`. The others exist for legacy step-*/uk-* pipelines; their
> status is under review.

| Skill | Domain | Auto-load? |
|---|---|---|
| [`skills/uk-design/SKILL.md`](skills/uk-design/SKILL.md) | UI/UX, screen architecture, layout, component, responsive, implementation, QA | Yes |
| [`skills/investment-architecture/SKILL.md`](skills/investment-architecture/SKILL.md) | Domain, entity, data model, formula, analytics, API contract, domain→screen mapping | Yes |
| `skills/step-1/` … `skills/step-6/` | Sequential Excel → SPEC → Vue pipeline | Yes (legacy — see `workflows/`) |
| `skills/uk-business/`, `skills/uk-domain/`, `skills/uk-code*/`, `skills/uk-damodaran/`, `skills/uk-doc/`, `skills/uk-research/`, `skills/uk-review/` | uk-* pipeline (Lane A) | Yes (legacy) |

---

## 3. Knowledge & references

| Directory | Content | When to read |
|---|---|---|
| [`screens/`](screens/) (PROTECTED, 5,180 files) | Screen design corpus: SPEC.md, HTML, domain, entity, i18n, Vue prototype, 13 UK-HTML pattern files | Reference for screen design. Runtime SoT is `uk.fn/fn.web/.../programs.json`, NOT this tree. |
| [`archive/docs/ddd/`](archive/docs/ddd/) | DDD reference book (parts 1–12) + decision framework | DDD methodology questions |
| [`archive/docs/excel/damodaran/`](archive/docs/excel/damodaran/) | 37 Damodaran workbooks (XLS/XLSX) | Step 1 input |
| [`archive/docs/excel/extracted_v2/`](archive/docs/excel/extracted_v2/) | Per-workbook cell-level JSON extractions | Step 1 / Step 6 input |
| [`archive/docs/excel/cbm/`](archive/docs/excel/cbm/) | CBM workbook JSON snapshots | CBM skill input |
| [`archive/docs/excel/*.md`](archive/docs/excel/) | EXTRACTION_MATRIX, CONCEPT_CATALOG, DDD_DOMAIN_MAP, CONCEPT_RELATIONSHIP_GRAPH, etc. | Step 1 analysis outputs |
| [`archive/docs/policy/`](archive/docs/policy/) | Policy registry + TT 91/2014 full HTML | Policy reference |
| [`knowledge/references/ui/old/`](knowledge/references/ui/old/) | Old SCREEN_DESIGN_LANGUAGE files (SUPERSEDED by `LAW.md`) | Historical — do not use as SoT |
| [`archive/docs/ui-excel/`](archive/docs/ui-excel/) | Damodaran Excel catalog and CBM source | Reference |
| [`knowledge/references/legal/`](knowledge/references/legal/) | Vietnamese tax law corpus (TT 111/2013, ND 91/2014, TT 133/2016, TT 65/2020, TT 99/2025, QĐ 22/2018, QĐ 75/2009, etc.) | Reference for Vietnamese law questions |
| [`archive/history/`](archive/history/) | 13 historical consolidation records | Reference only; explains past decisions |

---

## 4. Workflow state & current work

| Path | Content | Lifecycle |
|---|---|---|
| [`workflows/`](workflows/) | Step 1–6 pipeline outputs | Active for Step 6; Steps 1–5 outputs are historical |
| `workflows/step6/` | Step 6 phase outputs (6.1 committed; 6.2–6.4 uncommitted) | **WIP** — uncommitted in git, treat as in-progress |
| [`work/tasks/`](work/tasks/) | Task descriptions, including `PROJECT_CURRENT_STATE.md` (2026-09-27 snapshot) | Active for current tasks |
| [`work/diagnostics/`](work/diagnostics/) | Claude Code operating-system audits | Active for OS-level audits |

---

## 5. Reference: which file owns what (per `fn-router.md` §1)

| Concern | Authority | Path |
|---|---|---|
| DDD knowledge/reference | `archive/docs/ddd/reference/` | — |
| DDD decisions (HOW-TO-DECIDE) | `archive/docs/ddd/DDD-DECISION-FRAMEWORK.md` | — |
| Investment domain architecture | `investment-architecture` | `skills/investment-architecture/SKILL.md` |
| Domain design artifacts | `uk-domain` | `skills/uk-domain/SKILL.md` |
| Implementation (code scaffolding) | `uk-code-domain` / `uk-code-html` / `uk-code-i18n` | `skills/uk-*/SKILL.md` (legacy) |
| Screen/UI design & implementation | `uk-design` | `skills/uk-design/SKILL.md` |
| Financial formulas (numbers) | `fn-formula.md` (skill) | `governance/fn-formula.md` |
| UI law (Lane C) | `LAW.md` | `governance/LAW.md` |
| UI rules (outside LAW) | `uk-design/RULES.md` (does not exist; superseded by `LAW.md` per `LAW.md` §1) | — |

---

## 6. What is **not** authoritative

- `archive/CONSOLIDATION.md` (Round 2, 2026-08-06) — references deleted files (`uk-design/RULES.md`, `uk-design/MAP.md`, `archive/fn-sceen/`)
- `archive/README.md` — points to nonexistent `archive/fn-sceen/MASTER.md`
- `archive/history/CLAUDE.md` and `archive/history/CLAUDE_RULE_SKILL_REGISTRY.md` — historical records, not current
- `work/tasks/PROJECT_CURRENT_STATE.md` — 2026-09-27 snapshot, may be outdated
- `screens/REGISTRY.md` — self-flags as STALE; runtime SoT is `uk.fn/fn.web/.../programs.json`
- `knowledge/references/ui/old/SCREEN_DESIGN_LANGUAGE.md` — superseded by `LAW.md`

---

## 7. Diagnostics & reports (audit record)

| Report | Status | Scope |
|---|---|---|
| [`work/diagnostics/claude_code_operational_diagnostic.md`](work/diagnostics/claude_code_operational_diagnostic.md) | DONE (2026-10-14) | Operating-system migration audit (Stages 1–6 all committed; protected dir verified unchanged) |
| [`work/diagnostics/vuejs_skill_restructuring_diagnostic.md`](work/diagnostics/vuejs_skill_restructuring_diagnostic.md) | **PHASE I GATE — AWAITING APPROVAL** (2026-10-14) | Skill restructuring diagnostic for Vue.js + Domain A/B separation. Read before approving implementation. |
