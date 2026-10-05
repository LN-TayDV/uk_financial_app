# CLAUDE RULE / SKILL REGISTRY
**Generated:** 2026-09-27
**Audit basis:** Full codebase inspection + agent reports (FE: 162 screens, BE: 120+ API endpoints)

---

## METHODOLOGY

Each entry evaluated on: purpose, scope, correctness vs. actual codebase, reference chain, conflicts, duplicates, value.

---

## ACTIVE ROOT RULES

| File | Type | Purpose | Status | Action | Reason |
|---|---|---|---|---|---|
| `LAW.md` | Rule | Living UI SoT for Lane C (Vue FE `uk.fn/**/view/**`). MUST/MUST NOT for desk/B1/B2/criteria/cards/tabs/gap/units/pair table‖chart | **KEEP** | — | Single authoritative UI rule, matches actual codebase, referenced by fn-router.md |
| `fn-router.md` | Router | Maps 2 skills, slash commands, lanes A/C/E, handoff contracts, read cascade | **KEEP** | — | Entry point. Covers all routing needs. Round 6 cleanup confirms 2-skill model correct |
| `fn-uk-constitution.md` | Rule | Path-scoped constitution for `uk.fn/**/view/**` (R1 shell, R2 zones, R3 actions, R6 feedback, R8 grid, R11 legacy) | **KEEP** | — | Correct, path-scoped, minimal, referenced by fn-router.md |
| `fn-be-python-ddd.md` | Rule | Path-scoped BE rules for `uk.core/**`, `uk.fn/fn.ctx/**`. Naming, formula SSOT, forbidden patterns | **KEEP** | — | Correct, path-scoped, matches actual architecture |
| `fn-formula.md` | Skill | fn-formula skill entry — FormulaCatalog SSOT (#1–510), native eval, test waves | **KEEP** | — | Correct. FormulaCatalog exists in `uk.fn/fn.ctx/func/dom/formula/` |

---

## ACTIVE SKILLS

| File | Type | Purpose | Status | Action | Reason |
|---|---|---|---|---|---|
| `skills/uk-design/SKILL.md` | Skill | Domain-Driven Screen Design SoT. 46 sections. Full scope (Domain→Entity→Screen→UI). Entry for /fn /fn-fix /fn-set /fn-main /fn-ui /fn-audit /screen | **KEEP** | Minor UPDATE | SKILL.md correctly references `fn-screen/vue-ui-components/` archive path. This path exists and is correct. No change needed |
| `skills/uk-design/RULES.md` | Rule | Canonical UI rule source. 25KB, 7 sections, 100+ rules. Precedence: LAW > RULES > fn-uk-constitution > archive | **KEEP** | — | Comprehensive, correct, referenced by fn-router.md |
| `skills/uk-design/design/` | Doc | 5 files: layout-grid-density, principles, visual-system, spatial-relational, accessibility | **KEEP** | — | Correct, scoped, referenced by SKILL.md |
| `skills/uk-design/screen/` | Doc | 6 files: architecture, form, table, dashboard, navigation, patterns | **KEEP** | — | Correct, scoped, referenced by SKILL.md |
| `skills/uk-design/implementation/` | Doc | 4 files: commands, interaction, patterns, ui-stack | **KEEP** | — | Correct, scoped, referenced by SKILL.md |
| `skills/uk-design/qa/` | Doc | 3 files: audit, review, testing | **KEEP** | — | Correct, scoped, referenced by SKILL.md |
| `skills/uk-design/responsive/` | Doc | 2 files: viewport, responsive-rules | **KEEP** | — | Correct, scoped, referenced by SKILL.md |
| `skills/uk-design/workflow/` | Doc | 4 files: discovery, design, implementation, review | **KEEP** | — | Correct, scoped, referenced by SKILL.md |
| `skills/investment-architecture/SKILL.md` | Skill | Business architecture entry. Domain→Entity→Data→Calculation→Analytics→API→Screen Mapping | **KEEP** | — | Correct, separated from uk-design per 2026-09-26 refactor |
| `skills/investment-architecture/ARCHITECTURE.md` | Doc | 52-section business architecture SoT. 28KB. Domain map, entity research, calculations, analytics, screen mapping | **KEEP** | — | Comprehensive, correct, referenced by SKILL.md |

---

## PROJECT GUIDANCE FILES

| File | Type | Purpose | Status | Action | Reason |
|---|---|---|---|---|---|
| `.claude/AGENTS.md` (root) | Guidance | Dev commands, runtime SoT, routing reference | **UPDATE** | Fix broken references | References `_tools/dev-be.cmd` etc. (don't exist). Has duplicate routing content already in fn-router.md. Dev commands are correct |
| `CLAUDE.md` (root) | — | **MISSING** | **REMOVE** | Do not recreate | Was intentionally removed 2026-09-26 (fd0d4063). .claude/AGENTS.md + fn-router.md are the actual entry points |

---

## ARCHIVED (REFERENCE ONLY — DO NOT TOUCH)

| Path | Files | Status | Action | Reason |
|---|---|---|---|---|
| `.claude/archive/` | ~30 files, 2.2 MB | **KEEP** (reference) | — | Intentionally archived. Lane B FIRDE corpus. Old constitution pack. Migration history |
| `.claude/archive/history/` | 13 files | **KEEP** (reference) | — | Consolidation records, manifests, CSVs, file audits from previous cleanup rounds |
| `.claude/fn-sceen/` | Many files | **KEEP** (reference) | — | ARCHITECTURE.md (606 lines) still referenced in CLAUDE.md comments for "adding webapp/screen" guidance. MASTER.md (15/07/2026) still linked |

---

## ORPHANS / CANDIDATES

| File | Status | Action | Reason |
|---|---|---|---|
| `docs/mock/T21.md` | REMOVE | Delete | 6-byte placeholder ("# TEST"), no content, no references |
| `.claude/screens/` artifacts | MONITOR | No action yet | 365 HTML wireframes in `.claude/screens/`. Live Vue implementations are in `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/`. Potential for divergence. Verify periodically |
| `docs/mock/SCREEN_UPGRADE_MAP.md` | KEEP | — | Valid upgrade planning doc, references current SoT files |
| `.claude/AGENTS.md` §"Button run" | UPDATE | Fix `_tools` script references | Scripts don't exist; replace with working commands from .claude/README.md |

---

## SUMMARY

| Category | Count |
|---|---|
| KEEP (active) | 5 root rules + 14 skill/section files + 2 project guidance + archive reference |
| UPDATE | 1 (.claude/AGENTS.md — fix broken _tools references) |
| REMOVE from tracking | 1 (CLAUDE.md — already gone, not a deletion needed) |
| DELETE candidate | 1 (docs/mock/T21.md — empty placeholder) |
| Archive reference | ~43 files in `.claude/archive/` + `.claude/fn-sceen/` |

**No duplicate skills found.** The 2-skill model (uk-design + investment-architecture) is clean and correct.
**No conflicting rules found.** Precedence chain LAW > RULES > constitution > archive is respected throughout.
