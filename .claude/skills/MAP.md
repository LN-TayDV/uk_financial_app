# MAP — Lane →path (Round 2)

> MAP = index. Agent không đọc cả MAP mỗi task. Router + LAW là entry.

## Entry

| Vai trò | Path |
|---------|------|
| Router | `.claude/fn-router.md` |
| Consolidation | `.claude/CONSOLIDATION.md` |
| Ops | `.claude/skills/RULES.md` |

## Lane A — Product / BA

| Cần | Path |
|-----|------|
| Tổng hợp | `fn-sceen/MASTER.md` |
| Scope / decision pack (**P0/P1 product**) | `fn-sceen/DECISION-PACK-P0-P1.md` |
| SPEC màn | `fn-sceen/financial-screens/` |
| Taxonomy cũ→mới | `fn-sceen/TAXONOMY-MAP.md` |
| Vertical slice | `fn-sceen/VERTICAL-SLICE.md` |

## Lane B — Research FIRDE (không SPA)

| Cần | Path |
|-----|------|
| Product BA / FIRDE | `skills/rules/09-product-ba/` |
| Decision spine + graph | `skills/rules/09-product-ba/03_decision-spine/SKILL.md` |
| Thin FIRDE skill | `skills/rules/08-validation/06_agent-skills/05_firde/SKILL.md` |
| User FIRDE charter | `~/.claude/skills/firde/SKILL.md` (binds to `.claude/fn-sceen`) |
| Constitution / Best-First | `skills/rules/01-constitution/` |
| Domain modules | `skills/rules/10-domain/` |
| Research memos (project) | `skills/rules/09-product-ba/03_decision-spine/` |
| Research memos (historic D*) | `archive/fn-screen/research/` |

## Lane C — Vue FE

| Cần | Path |
|-----|------|
| **Slash commands** | `skills/fn-commands` · `fn-fix` · `fn-set` · `fn-main` · `fn-audit` |
| **Command artifacts** | `.claude/fn-run/` (`queue.example.yaml` · `VALIDATE.md` · `done.json`) |
| **UI Governance (SOLE `/fn-ui` layout SoT)** | `docs/ui-governance/FINAL-UI-CONSTITUTION.md` v2 · `CORE-RULES.md` · pack `docs/ui-governance/` |
| **`/fn-ui-governance`** | `skills/fn-ui-stack/slash/fn-ui-governance.md` — consolidate rules; no UI edits |
| **UK UI Grammar library (L2)** | `docs/ui-grammar/` — UK-VIEW-COVERAGE + LAYOUT/TABLE/MD/LINT |
| **Grammar Engine (L6 procedure)** | `skills/fn-ui-stack/grammar-engine/` — execution; not competing SoT |
| **Financial UI principles (L1 annex)** | `skills/fn-ui-stack/principles/` — 00/12/13 + patterns/anti/validators |
| **`/fn-ui` reconstruct** | `skills/fn-ui-stack/slash/fn-ui.md` — Phases 1–2 under FINAL-UI-CONSTITUTION |
| **U0** checklist | `fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md` |
| **U1** UI law | `fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md` |
| **U1b** JSF evidence | `UniversalK-UI-Design-Constitution.md` (không apply Vue) |
| **Screen role map** | `fn-sceen/SCREEN-ROLE-MAP.md` (`main` · `set-modal` · `tab-of` · `chrome`) |
| UK fleet refactor | `_tools/UK-FLEET-INVENTORY.md` · `UK-FLEET-WAVE-PLAN.md` · `UK-FLEET-REFACTOR-LOG.md` |
| Catalog | `Skill(vue-ui-components)` |
| Shell on-demand | `00` · `00b` · `Skill(fn-ui-stack)` |
| Component pick | `15-component-selection-matrix.md` |
| Fill / density / chrome | `10` · `11` · `14` |
| Layout archetype | `13` · `Skill(fn-ui-stack)` — **sau** financial-ui type |
| Enforce | `.claude/fn-uk-constitution.md` · `Skill(fn-ui-stack)` |
| Seal SoI (AP0=0) | `fn-sceen/vue-ui-components/_tools/MASTER-SEAL-REPORT.md` |

## Lane D — Screen Agent

| Phase | Skill |
|-------|-------|
| Orchestrator | `screen-agent` |
| Discovery…Test | `screen-discovery` · `screen-ba` · `screen-coder` · `screen-review` · `screen-unit-test` |
| Registry SoT | `projects/financial-app/registry.md` |

## Lane E — Archive SPA

| Path | Ghi chú |
|------|---------|
| `skills/fn-screen/**` | FIN* + spa lab (src/spa cursorignore) |
| Gate #0–9 | `skills/rules/08-validation/01_gate/SKILL.md` (SPA only) |
| R0–R26 | `skills/rules/01-constitution/02_recursive-deployment/SKILL.md` |
