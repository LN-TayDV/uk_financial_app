# UI GOVERNANCE INVENTORY

> Generated: 2026-08-07 · Scope: Financial Vue `/fn-ui` layout governance  
> Status legend: **AUTHORITATIVE | DERIVED | SUPPORTING | LEGACY | DUPLICATE | CONFLICTING | OBSOLETE**

---

## Competing “sole authority Eclaims (PRE-consolidation)

| Claimed authority | File | Domain | Verdict |
|-------------------|------|--------|---------|
| Product SOLE AUTHORITY | `skills/rules/01-constitution/01_final/SKILL.md` | Product / Decision OS / SPA skills | **KEEP** for **product**  E**NOT** UI layout SoT for `/fn-ui` |
| Design authority | `skills/financial-ui/grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md` | `/fn-ui` layout | **DEMOTE ↁEDERIVED** under FINAL-UI-CONSTITUTION |
| Foundation | `skills/financial-ui-grammar-engine/*` | Execution procedure | **DEMOTE ↁESKILL (L6)** |
| docs/ui-grammar | `docs/ui-grammar/*` | Layout grammar library | **PROMOTE ↁEPRIMARY L2 Grammar** (merged owner) |
| U1 Vue shell | `fn-sceen/.../09-uk-fn-vue-design-constitution.md` | Shell zones / nts-* | **KEEP L6 implementation**  Enot layout grammar |
| U0 checklist | `CHECKLIST-vue-edit.md` | Edit safety | **KEEP L6** |
| UK JSF constitution | `UniversalK-UI-Design-Constitution.md` | JSF evidence | **LEGACY evidence (U1b)**  Edo not apply to Vue |

---

## Inventory (UI-relevant)

| ID | File | Type | Authority | Scope | Purpose | Status |
|----|------|------|-----------|-------|---------|--------|
| G001 | `docs/ui-governance/FINAL-UI-CONSTITUTION.md` | Constitution | High | Global `/fn-ui` | **SOLE AUTHORITY** layout governance | **AUTHORITATIVE** (new) |
| G002 | `skills/rules/01-constitution/01_final/SKILL.md` | Product Constitution | High | Product/SPA | Product purpose & decision law | AUTHORITATIVE (**product only**) |
| G003 | `docs/ui-grammar/UI-GRAMMAR.md` + pack | Grammar | High | Layout | Primary UI Grammar library | **AUTHORITATIVE L2** |
| G004 | `docs/ui-grammar/UK-VIEW-COVERAGE.md` | Evidence | High | UK corpus | Coverage proof 561 xhtml | AUTHORITATIVE (evidence) |
| G005 | `skills/financial-ui/grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md` | Grammar | Medium | Layout | Consolidated narrative grammar | **DERIVED** ↁEpoints to G001/G003 |
| G006 | `skills/financial-ui/grammar/UK-*.md` | Evidence | Medium | UK | Pattern/spatial/interaction notes | DERIVED / SUPPORTING |
| G007 | `skills/financial-ui-grammar-engine/*` | Skill+Engine | Medium | Cursor exec | Phases, ultimate rules, templates | **SUPPORTING L6** (procedure) |
| G008 | `skills/financial-ui/constitution/00-simplicity.md` | Principle | High | Simplicity | Kinjirou / SIMP | **AUTHORITATIVE L1** (owned) |
| G009 | `skills/financial-ui/constitution/13-relational.md` | Principle | High | Relations | REL-* | **AUTHORITATIVE L1** |
| G010 | `skills/financial-ui/constitution/12-spatial.md` | Principle | High | Space | SPACE-* | **AUTHORITATIVE L1** |
| G011 | `constitution/01 E1` (layout…a11y) | Rules | Medium | Domain | Operational annex | DERIVED L3  Edemote over-spec |
| G012 | `financial-ui/patterns/*` | Patterns | Medium | Screen types | S-patterns | AUTHORITATIVE L4 |
| G013 | `financial-ui/anti-patterns/*` | Anti-pattern | Medium | Failures | AP-FUI-* | AUTHORITATIVE L4/L5 |
| G014 | `financial-ui/validators/*` | Lint | Medium | Validation | LINT-* | AUTHORITATIVE L5 |
| G015 | `docs/ui-grammar/UI-LAYOUT-LINT.md` | Lint | Medium | Layout lint | LAYOUT-001…015 | **MERGE owner L5** with G014 |
| G016 | `docs/ui-grammar/*-GRAMMAR.md` | Grammar | High | Topics | Table/MD/Chart/Form… | AUTHORITATIVE L2 topic files |
| G017 | `skills/fn-ui/SKILL.md` | Skill | High | `/fn-ui` | Execution Phases 1 E2 | AUTHORITATIVE L6 |
| G018 | `rules/fn-ui.mdc` | Router hint | Low | Trigger | On-demand gate | SUPPORTING |
| G019 | `.claude/rules/fn-router.mdcc` | Router | High | Lanes | Lane C binding | SUPPORTING |
| G020 | `rules/fn-financial-layout.mdc` | Rule | Medium | Archetypes | R-fin-L | DERIVED L6 (after grammar) |
| G021 | `rules/fn-fill-width.mdc` | Rule | Medium | Width | max-width 2400 | CONFLICTING vs compact  Econtextualize |
| G022 | `.claude/rules/fn-uk-constitution.mdcc` | Rule | Medium | Shell | Points U1 | SUPPORTING L6 |
| G023 | `rules/fn-screen-shell.mdc` | Rule | Medium | Shell | Chrome | SUPPORTING L6 |
| G024 | `fn-sceen/.../09-…constitution.md` | U1 Shell | High | Vue shell | Zones `#actions` | AUTHORITATIVE **shell only** |
| G025 | `CHECKLIST-vue-edit.md` | U0 | High | Edit gate | Safety checklist | AUTHORITATIVE L6 |
| G026 | `UniversalK-UI-Design-Constitution.md` | Evidence | Low | JSF | U1b | LEGACY evidence |
| G027 | `fn-sceen/.../11-spatial-density-contract.md` | Contract | Medium | Density | Spatial density | DUPLICATE ↁEG010/G016 |
| G028 | `financial-ui/research/*` | Process | Low | Evolution | Logs | SUPPORTING |
| G029 | `financial-ui/audits/*` | Audit | Low | History | Pilots | SUPPORTING |
| G030 | `grammar/UI-RULE-CONFLICT-MATRIX.md` | Audit | Low | Conflicts | Prior matrix | SUPPORTING ↁEsuperseded by this pack |
| G031 | `skills/fn-financial-layout/SKILL.md` | Skill | Medium | Archetype | Downstream of grammar | DERIVED L6 |
| G032 | `skills/vue-ui-components` / `fn-component-*` | Skill | Medium | Components | Tag pick | OUT OF SCOPE layout grammar |
| G033 | Product rules 06-visual / 08-validation | Product | Medium | SPA/product | Not Vue `/fn-ui` SoT | LEGACY for Lane E / product |

---

## Counts (BEFORE)

| Bucket | Count |
|--------|------:|
| Constitution files (fin-ui 00 E3) | 14 |
| docs/ui-grammar md | 17 |
| financial-ui/grammar md | 8 |
| Grammar engine md | 4 |
| Validators | 6 |
| Anti-patterns | 12 |
| Patterns | 10 |
| UI-related .mdc (approx) | 8+ |
| Headed rule IDs (rough) | ~80+ |
| Claimed “sole/design authority Edocs | **≥4 competing** |

## Problem summary

1. **Multiple SoT** for layout decisions (Grammar Design vs Engine vs docs/ui-grammar vs constitution P0).  
2. **Triple grammar** covering same MD/spatial/table ideas.  
3. **Dual lint** (validators + UI-LAYOUT-LINT).  
4. **Product FINAL constitution** wrongly interpretable as UI layout law.  
5. **Over-spec** pixels/archetypes mixed into principles.  
6. **Vague** “simple/clean Estill present in places without operationalization.
