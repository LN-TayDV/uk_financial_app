# Skill System Overhaul — Phase A Inventory & Analysis Report

Generated: 2026-10-25. Scope: READ-ONLY. No skill files modified.

## 1. Actual inventory (15 skills)

| # | Dir | Frontmatter name | version | status | domain | depends_on |
|---|---|---|---|---|---|---|
| 1 | investment-architecture | investment-architecture | 2.0 | ACTIVE | SHARED | [] |
| 2 | kilo-evidence-verify | kilo-evidence-verify | 1.0 | ACTIVE | FINORA | [kilo-task-run] |
| 3 | kilo-run | kilo-run | 1.0 | ACTIVE | FINORA | [] |
| 4 | kilo-task-run | kilo-task-run | 1.0 | ACTIVE | FINORA | [kilo-evidence-verify] |
| 5 | step-1 | step-1 | 4.0 | ACTIVE | SHARED | [uk-doc] |
| 6 | step-2 | step-2 | 3.0 | ACTIVE | SHARED | [step-1, uk-business] |
| 7 | step-3 | step-3 | 1.0 | POINTER | SHARED | [uk-business, uk-design] |
| 8 | uk-business | uk-business | 3.0 | ACTIVE | SHARED | [uk-doc, uk-damodaran] |
| 9 | uk-classify | uk-classify | 1.0 | ACTIVE | SHARED | [uk-business, uk-design] |
| 10 | uk-code | uk-code | 1.0 | ACTIVE | SHARED | [uk-review, uk-code-i18n] |
| 11 | uk-code-i18n | uk-code-i18n | 1.0 | ACTIVE | SHARED | [uk-business, uk-design, uk-code] |
| 12 | uk-damodaran | uk-damodaran | 1.0 | ACTIVE | INVESTMENT | [uk-doc] |
| 13 | uk-design | uk-design | 2.1 | ACTIVE | SHARED | [uk-business] |
| 14 | uk-doc | uk-doc | 1.0 | ACTIVE | SHARED | [] |
| 15 | uk-review | uk-review | 1.0 | ACTIVE | SHARED | [uk-business, uk-design] |

Discrepancy vs CLAUDE.md §2: CLAUDE.md lists `investment-architecture` as archived, but it is present in `.claude/skills/` (ACTIVE, v2.0). Also `uk-domain` superseded into `uk-business` (archive present, not in skills). `uk-research` archived. `step-6` not present. `uk-code-vue-domain`/`uk-code-vue-screen` not present.

## 2. Classification decisions (Phase A proposed)

| Skill | Action | Rationale |
|---|---|---|
| investment-architecture | KEEP_AND_RENAME (s2-investment-architecture or s1-?) | Active, non-overlapping scope (business architecture SoT), referenced by design. |
| kilo-run | BLOCKED/DEPRECATE candidate | Kilo-dependent continuous improvement driver; conflicts with "Claude directly performs work" policy. Keep only if still needed; must not auto-activate. |
| kilo-task-run | DEPRECATE candidate | Kilo driver; evidence anti-fabrication concerns. |
| kilo-evidence-verify | KEEP (rename) | Independent auditor; useful regardless of Kilo. |
| step-1 | KEEP_AND_RENAME | Research phase; depends on uk-doc. |
| step-2 | KEEP_AND_RENAME | Domain design; depends step-1 + uk-business (overlap risk). |
| step-3 | KEEP (pointer) — MERGE into uk-design? | Thin pointer; canonical structure in uk-design §2. Consider MERGE to remove duplication. |
| uk-business | KEEP (canonical domain) | Sole canonical domain skill post-consolidation. |
| uk-classify | KEEP | Read-only classifier; gate before domain work. |
| uk-code | KEEP | Implementation after review PASS. |
| uk-code-i18n | KEEP (or merge into uk-code) | Specialized i18n; keep separate due to distinct inputs. |
| uk-damodaran | KEEP (or merge into step-1/uk-doc) | Specialized Damodaran extraction; completed artifacts. |
| uk-design | KEEP | Screen design SoT. |
| uk-doc | KEEP | Doc curator. |
| uk-review | KEEP | Read-only audit. |

## 3. Overlap / risk findings

- step-2 depends on both step-1 and uk-business → potential duplication between step-1 research and uk-business research-first methodology.
- step-3 is a pointer to uk-design §2 → duplication/maintenance risk; candidate MERGE.
- kilo-* skills: Kilo-dependent; must be evaluated against "Claude directly performs work" policy. kilo-evidence-verify has independent value.
- investment-architecture status in CLAUDE.md (archived) vs actual (active) → documentation drift.
- uk-business frontmatter has duplicate `version:` line (3.0 then 2.0) → metadata defect.
- Many skills declare depends_on but governance authority (fn-router) only lists 4 active (kilo-run, uk-design, uk-business, uk-review); supporting skills invoked via slash commands.

## 4. Proposed canonical naming (s<N>-...)

Proposed order (foundation → specialized → control):
1. s1-domain-architecture (investment-architecture)
2. s2-domain-business-research (step-1? or uk-doc?) — TBD needs dependency ordering
3. ...

Final ordering requires deeper dependency analysis; deferred to Phase B (approved migration phase).

## 5. Phase A limitations

- No files modified (per scope).
- No rename/move performed.
- Discovery mechanism: Claude Code auto-discovers `.claude/skills/*/SKILL.md`; renaming dirs changes activation names → must update CLAUDE.md + fn-router + AGENTS.md + task references.
- `.claude/screens/` untouched.

## 6. Required for Phase B (not started)

- Approved scope expansion to modify `.claude/`.
- Migration plan with rollback.
- Update all references (CLAUDE.md, fn-router.md, AGENTS.md, MEMORY.md, task files).
- Verify no broken paths.

Status: PASS (inventory complete). Migration: NOT RUN (Phase A scope).
