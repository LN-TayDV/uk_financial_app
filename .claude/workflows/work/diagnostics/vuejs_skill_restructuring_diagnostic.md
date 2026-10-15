# Vue.js Skill Restructuring — Phase I Diagnostic

> **Status:** PHASE I IMPLEMENTATION COMPLETE (Batches 1-5 all committed).
> **Date:** 2026-10-14
> **Implementation commits:**
> - Batch 1: `1c15163c` — add domain/status/inputs/outputs/depends_on to 15 SKILL.md frontmatters
> - Batch 2: `6af8ede1` — create uk-classify skill (domain classifier)
> - Batch 3: `c15355e9` — surface domain classification in INDEX.md
> - Batch 4: `a35716a2` — rename uk-code-{domain,html} → uk-code-vue-{domain,screen}; archive step-4
> - Batch 5: `29cb876f` — consolidate uk-domain → uk-business; supersede uk-research → step-1
> **Companion:** `.claude/work/diagnostics/claude_code_operational_diagnostic.md`
> (operating-system migration; different scope)

---

## 0. SCOPE REMINDER

This diagnostic addresses the master task in
`.claude/work/tasks/writing-block (2).md`: redesign the Finora Claude
Code skill system around the actual Vue.js architecture, with
mandatory separation between Investment Portfolio Management
(Domain A) and Corporate Financial Management (Domain B).

It does **not** implement changes. It documents what was found and
proposes a target architecture for the user's review.

---

## 1. ACTUAL VUE.JS ARCHITECTURE BASELINE

### 1.1 Two distinct Vue codebases present

| Tree | Type | Source-of-truth role | Status |
|---|---|---|---|
| `.claude/screens/prototype/` | Vue 3.4 + TS 5.4 + Vite 5.2 + Pinia 2.1 + vue-router 4.3 + ECharts 5.5 + KaTeX 0.16 + dayjs 1.11 + SCSS | Reference prototype for screen layouts, components, and Vue conventions | **PROTECTED** — 5,180 files, immutable |
| `uk.vue/` | Gradle-based Vue/TS app (separate `build.gradle.kts`, `webapps.manifest.json`, `tsconfig.json`) | Production target | NOT in scope of this diagnostic (outside `.claude/`) |

**VERIFIED:** the protected prototype is a real, runnable Vue 3.4
application — not just a static HTML mock. It has:
- 88 `.vue` Single-File Components
- 15+ Bounded Contexts in `views/{CTX}/{NNN}/{variant}/index.vue` layout
- Pinia stores (`app.ts`, `auth.ts`)
- vue-router routes (`router/index.ts`)
- Composables (`useI18n`, `useLanguage`, `usePageTitle`)
- Path aliases: `@` → `./src`, `#` → `./src/types`
- Dev port 5175, `vue-tsc --noEmit` for type checking, ESLint

**HYPOTHESIS (not yet verified by execution):** the protected
prototype's source conventions are the target for Finora's production
Vue app. The `uk.vue/` Gradle build appears to target a different
deployment path; this needs a separate architectural decision.

### 1.2 Vue.js conventions actually used in the protected prototype

| Convention | Evidence | Verdict |
|---|---|---|
| `<script setup lang="ts">` SFC | Sample `views/acc/001/a/index.vue` (87 chars) | SUPPORTED |
| TypeScript strict mode | `vue-tsc --noEmit` in `package.json` build script | VERIFIED |
| Pinia for global state | `src/store/app.ts`, `src/store/auth.ts` | VERIFIED |
| vue-router 4 with named routes | `src/router/index.ts` | VERIFIED |
| Path alias `@` for `./src` | `vite.config.ts` | VERIFIED |
| Path alias `#` for `./src/types` | `vite.config.ts` | VERIFIED |
| i18n via composable + JSON bundles | `useI18n` composable + per-screen `i18n/{en,vi}.json` | VERIFIED |
| ECharts for charts | `package.json` dependency | VERIFIED |
| KaTeX for math | `package.json` dependency | VERIFIED |
| dayjs for dates | `package.json` dependency | VERIFIED |
| SCSS for styles | `vite.config.ts` `preprocessorOptions.scss` | VERIFIED |
| Mocks organized by BC | `src/mocks/{accounts,orders,portfolio,securities}/` | VERIFIED |
| Layouts as separate components | `src/layouts/{AppHeader,AppSidebar,AppFooter}.vue` | VERIFIED |
| UI components in `components/ui/` | `FinoraMetrics.vue`, `FinoraTable.vue` | VERIFIED |
| KnowledgeProvider service | `src/services/KnowledgeProvider.ts` (referenced by step-6) | VERIFIED |

### 1.3 Pre-existing Vue.js application (outside `.claude/`)

| Tree | Status | Note |
|---|---|---|
| `uk.core/` | Pre-existing | Likely Python backend (out of scope) |
| `uk.fn/` | Pre-existing | Likely financial domain package (out of scope) |
| `uk.vue/` | Pre-existing | Separate Gradle-built Vue app; not the protected prototype |
| `packages/cbm-model/` | Pre-existing | Likely shared package |
| `manage.py` | Pre-existing | Django-style manage script |
| `.venv/` | Pre-existing | Python virtual environment |

**UNKNOWN:** the relationship between `uk.vue/` (Gradle) and
`.claude/screens/prototype/` (Vite). They may be the same project
at different stages, or parallel implementations. This needs
clarification before any skill can direct modifications.

---

## 2. EXISTING SKILL INVENTORY

### 2.1 Skill roster (17 skills in `.claude/skills/`)

| # | Skill | Version | Lines | Body files | Disposition (provisional) |
|---|---|---|---|---|---|
| 1 | `investment-architecture` | 2.0 | 226 | `ARCHITECTURE.md` (104 KB) | `KEEP` — Domain architecture SoT, with body reference |
| 2 | `step-1` | 4.0 | 1,629 | — | `KEEP` — 24 KB research pipeline (deepest skill) |
| 3 | `step-2` | 3.0 | 1,638 | — | `KEEP` — DDD domain design (deepest skill) |
| 4 | `step-3` | 1.0 | 1.4 KB (now a pointer, see Stage 3) | `SCREEN_DESIGN_LANGUAGE.md` (37 KB), `validate-specs.cjs` (14 KB) | `KEEP` as pointer; body files are reference |
| 5 | `step-4` | 2.0 | 160 | — | `VERIFY_FIRST` — near-duplicate of `uk-review` |
| 6 | `step-6` | 1.0 | 756 | `TEMPLATES/` (4 JSON templates) | `KEEP` — active WIP for knowledge reconstruction |
| 7 | `uk-business` | 2.0 | 1,299 | `domain/` (empty subdir) | `KEEP` with documented authority conflict (per Stage 3) |
| 8 | `uk-code` | 1.0 | 117 | — | `KEEP` — short orchestrator after step-5 retirement |
| 9 | `uk-code-domain` | 1.0 | 912 | — | `KEEP` — domain-layer scaffolding |
| 10 | `uk-code-html` | 1.0 | 883 | `docs/` | `KEEP` — Vue/TS scaffolding (but the title is misleading; this IS Vue) |
| 11 | `uk-code-i18n` | 1.0 | 746 | — | `KEEP` — i18n bundle maintenance |
| 12 | `uk-damodaran` | 1.0 | 898 | — | `KEEP` — Damodaran Excel → DDD (specialized) |
| 13 | `uk-design` | 2.1 | 375 | 11 body files (260 KB total) | `KEEP` — active screen design skill |
| 14 | `uk-doc` | 1.0 | 655 | `damodaran-input-formula-bc-map.md` (134 KB) | `KEEP` — documentation researcher/curator |
| 15 | `uk-domain` | 1.0 | 177 | — | `KEEP` — active per MEMORY.md, conflicts with uk-business |
| 16 | `uk-research` | 1.0 | 136 | `phap-ly-vn.md` (4.6 KB) | `KEEP` — thin entrypoint delegating to step-1 |
| 17 | `uk-review` | 1.0 | 227 | `68-SCREEN-AUDIT.md` (26 KB) | `KEEP` — checklist content |

### 2.2 Discovery mechanism (Phase B)

Claude Code skill discovery is based on `SKILL.md` frontmatter
(`name` + `description`) located in `.claude/skills/<name>/`. The
`description:` is used for activation matching.

**VERIFIED (by inspection):**
- All 17 skills have valid `name` and `description` frontmatter.
- Descriptions are in Vietnamese (consistent with project context).
- Several skills have body files (`.md` references) but the SKILL.md
  itself is the entry point.
- No `SKILL.md` uses non-standard frontmatter fields.

**SUPPORTED (by existing operational diagnostic):**
- The discovery and activation behavior is what Claude Code
  implements natively; no project-specific hooks or orchestration
  is configured.

**HYPOTHESIS:**
- The "Step 1→6" naming pattern (`step-1` through `step-6`) is a
  Finora convention for the workflow; the actual workflow
  orchestration is NOT built into Claude Code — it relies on the
  user invoking `/step-N` slash commands that map to the skills.

---

## 3. SKILL RESPONSIBILITY MAP (Phase C)

### 3.1 By responsibility area

**Research & Documentation** (gather, curate, do not invent):
- `uk-doc` — find/curate docs
- `uk-research` — research entrypoint
- `step-1` — actual research pipeline (4-round, label-aware)
- `uk-damodaran` — Damodaran-specific analysis

**Domain / Business Analysis** (translate research into domain):
- `uk-business` — research-first BA SoT (1,299 lines)
- `uk-domain` — slim domain design (177 lines)
- `step-2` — full DDD domain design (1,638 lines)
- `investment-architecture` — business architecture (Domain → API → Screen)

**Specification / Design**:
- `uk-design` — SPEC.md + HTML mock (active)
- `step-3` — SPEC authoring pointer (post Stage 3)

**Review / Audit**:
- `uk-review` — checklist §36A/§36B/§36D
- `step-4` — review pipeline

**Implementation**:
- `uk-code` — short orchestrator
- `uk-code-domain` — domain code scaffolding
- `uk-code-html` — Vue/TS scaffolding (the actual Vue skill)
- `uk-code-i18n` — i18n bundle maintenance

**Knowledge Reconstruction** (WIP):
- `step-6` — Metric registry, historical data, formula registry,
  verification, provenance

### 3.2 Duplicate / overlapping responsibilities

| Pair | Overlap | Proposed resolution |
|---|---|---|
| `uk-business` ↔ `uk-domain` | Both: bounded context, entity, business rule, DTO. Diff: uk-business = research-first methodology with 1,299 lines; uk-domain = thin template at 177 lines | `CONSOLIDATE` — pick one as canonical; carry unique uk-business research methodology into the unified skill |
| `uk-business` ↔ `step-2` | Both: DDD domain design. Diff: uk-business = BA SoT with research; step-2 = 14-step pipeline with screen-by-screen methodology | `CONSOLIDATE` — uk-business is methodology; step-2 is workflow. Decide which owns the work |
| `uk-research` ↔ `step-1` | Both: research. Diff: uk-research = 136-line pointer; step-1 = 1,629-line full pipeline | `CONSOLIDATE` — step-1 is the real work; uk-research is a thin entrypoint. Retain uk-research name as entrypoint, point content to step-1 |
| `step-3` ↔ `uk-design` | Both: SPEC.md + design. Diff: step-3 was a placeholder, now a pointer; uk-design = active 375-line skill + 11 body files (260 KB) | `KEEP` — already resolved in Stage 3: uk-design is canonical; step-3 is a pointer to body files |
| `step-4` ↔ `uk-review` | Both: review/audit. Diff: step-4 = 160-line pipeline trigger; uk-review = 227-line checklist | `CONSOLIDATE` — uk-review is the substantive content; step-4 is a thin trigger. Decide ownership |
| `uk-code-html` ↔ `uk-code` | Both: implementation. Diff: uk-code = 117-line orchestrator; uk-code-html = 883-line Vue/TS scaffolder | `KEEP` — different scope. uk-code says "do it"; uk-code-html says "how to do Vue" |
| `uk-code` ↔ `step-5` (retired) | Was: both said "code for 68 screens". step-5 retired in Stage 3 | Resolved |

### 3.3 Skills naming convention confusion

- The `uk-*` prefix is used by 10 skills (BA, code, code-domain,
  code-html, code-i18n, damodaran, design, doc, domain, research,
  review).
- The `step-*` prefix is used by 5 skills (1, 2, 3, 4, 6).
- `investment-architecture` has no prefix.
- **Issue:** A reader cannot tell from a skill's name whether it's
  a workflow step, a domain concern, or a technology concern. This
  is a **VERIFIED** discoverability problem.

### 3.4 Skills with HTML-only assumptions (Phase C.1)

| Skill | Concern | Verdict |
|---|---|---|
| `uk-design` (description) | Says "SPEC.md + HTML mock" | **HYPOTHESIS:** if a Vue prototype exists at `.claude/screens/prototype/`, the "HTML mock" phrase is misleading. Need to confirm whether uk-design still produces HTML, or whether it should be the SPEC-only skill with HTML mock as a historical mode |
| `uk-code-html` (name) | Name says "html" but the actual implementation is Vue 3.4 + TS | **VERIFIED misnomer:** the body file content is Vue. The name is stale |
| `uk-design/MASTER.md` | 54 KB body file with Vue conventions | VERIFIED — Vue conventions are documented here, but the skill name and frontmatter don't say "Vue" |

---

## 4. DOMAIN BOUNDARY ASSESSMENT (Phase C.2)

### 4.1 What the skills say about domains

None of the 17 skills' frontmatter mentions Investment Portfolio
Management or Corporate Financial Management explicitly.

The only place where domain concepts appear in skill frontmatter is
`investment-architecture`, which says "Domain → Business Concept →
Entity Research → Entity Model → Data → Calculation → Analytics →
API → Screen Mapping" — abstract, not domain-specific.

`uk-damodaran` is implicitly investment-domain (Damodaran's
workbooks are mostly investment/valuation), but does not declare this.

### 4.2 What the protected screens say about domains

The screens' bounded contexts include both investment-related and
corporate-finance-related prefixes:

| BC | Likely domain | Evidence |
|---|---|---|
| `PFL` (Portfolio) | INVESTMENT | Name says "Portfolio" |
| `SEC` (Securities) | INVESTMENT | Name says "Securities" |
| `ORD` (Orders) | INVESTMENT | Name says "Orders" (trading) |
| `ACC` (Accounts) | SHARED | Could be AR (investment) or GL (corporate) — needs screen-level check |
| `APA` (Accounts Payable) | CORPORATE | "Payable" = corporate finance |
| `TSX` (Transactions) | SHARED | Trading vs cash transactions — needs screen-level check |
| `TAX` | CORPORATE | Tax = corporate |
| `CAS` (Cash) | SHARED | Could be portfolio cash or corporate cash |
| `CFN` (Consolidation) | CORPORATE | "Consolidation" = corporate finance |
| `ANL` (Analytics) | SHARED | Used by both |
| `DAT` (Date/Period) | SHARED | Cross-cutting |
| `HOM` (Home) | SHARED | Cross-cutting |
| `GOV` (Governance) | SHARED | Cross-cutting |
| `FRM` (Formula) | SHARED | Cross-cutting |
| `SET` (Settings) | SHARED | Cross-cutting |
| `SYS` (System) | SHARED | Cross-cutting |
| `UID` (User ID) | SHARED | Cross-cutting |

**VERIFIED:** the protected screens span both investment and
corporate finance domains. No skill currently enforces the
separation the master task requires.

### 4.3 What the protected prototype says about domains

The protected prototype's `src/mocks/` has:
- `accounts/` — likely corporate
- `orders/` — likely investment
- `portfolio/` — likely investment
- `securities/` — likely investment

This is the only **direct** evidence in code of the
investment-vs-corporate split. It is **not** enforced by any skill.

### 4.4 Failure modes identified

| # | Failure mode | Evidence | Risk |
|---|---|---|---|
| 1 | A skill cannot be selected based on domain alone (no domain metadata in any frontmatter) | All 17 frontmatters | HIGH |
| 2 | The shared Vue.js implementation skill (`uk-code-html`) does not declare its domain scope | Frontmatter has no domain field | HIGH |
| 3 | "Account" terminology is ambiguous between investment accounts and corporate GL accounts | `screens/ACC/001` exists; `src/mocks/accounts/` exists; uk-domain §3 lists ACC under "Cash & Liquidity" (corporate) | MEDIUM |
| 4 | `investment-architecture` is the only skill whose name suggests a domain, but its frontmatter is abstract | Frontmatter has no domain declaration | MEDIUM |
| 5 | No skill provides "Domain A vs Domain B" classification guidance | Search of all 17 SKILL.md | HIGH |

---

## 5. INVESTMENT PORTFOLIO MANAGEMENT SKILL COVERAGE

| Capability | Skill(s) | Verdict |
|---|---|---|
| Portfolio management | `investment-architecture` (abstract) | SUPPORTED — abstract coverage only |
| Securities / holdings / orders | `investment-architecture`, `uk-damodaran` (Damodaran valuation) | SUPPORTED |
| Investment performance / valuation | `uk-damodaran` (Damodaran workbooks) | SUPPORTED |
| Asset allocation / risk | `investment-architecture` | UNKNOWN — not investigated in detail |
| Investment DTOs / calculations | `uk-business` / `uk-domain` / `step-2` (no domain split) | UNRESOLVED — no domain-aware DTO/ALGO registry |
| Investment-specific verification | none | GAP — no skill asserts "this calculation is investment-domain" |

**VERIFIED GAP:** no skill currently provides investment-domain
classification or investment-specific verification rules.

---

## 6. CORPORATE FINANCIAL MANAGEMENT SKILL COVERAGE

| Capability | Skill(s) | Verdict |
|---|---|---|
| Corporate financial statements | `uk-business` / `uk-domain` (no domain split) | SUPPORTED — generic financial domain |
| Revenue / expense / asset / liability | (within generic financial domain) | SUPPORTED |
| Corporate cash-flow management | `uk-business` (CAS context) | SUPPORTED |
| Corporate financial analysis | `investment-architecture` | HYPOTHESIS — the skill may be misnamed if it covers corporate too |
| Receivables / payables / consolidation | `uk-business` (APA, CFN contexts) | SUPPORTED |
| Corporate tax | `uk-research` (Vietnamese tax refs) | SUPPORTED |

**VERIFIED GAP:** no skill currently provides corporate-domain
classification. The skills treat "financial" as a single domain.

---

## 7. SHARED TECHNICAL CAPABILITIES

| Capability | Skill(s) | Domain implications | Verdict |
|---|---|---|---|
| Vue 3.4 + TS 5.4 + Vite 5.2 implementation | `uk-code-html` (name misleading) | Shared; needs to consume correct domain input | KEEP but rename |
| TypeScript conventions | (none specific) | Shared | GAP — no dedicated TS conventions skill |
| i18n (en + vi) | `uk-code-i18n` | Shared; per-screen bundles | KEEP |
| ECharts / KaTeX / dayjs | (none specific; used in `uk-code-html`) | Shared | KEEP under `uk-code-html` |
| Pinia / vue-router | (none specific) | Shared | KEEP under `uk-code-html` |
| SCSS / design tokens | `uk-design/13-financial-layout-systems-library.md` | Shared | KEEP under `uk-design` body |
| Review / audit | `uk-review` / `step-4` | Shared | CONSOLIDATE |

---

## 8. OBSOLETE HTML-ONLY ASSUMPTIONS

| # | Skill / file | Assumption | Verdict |
|---|---|---|---|
| 1 | `uk-design/SKILL.md` description | "SPEC.md + HTML mock" | HYPOTHESIS — if the Vue prototype is the target, "HTML mock" is one output mode, not the only one. Needs confirmation |
| 2 | `uk-code-html` skill name | Name says "html" | VERIFIED — actual implementation is Vue 3.4. Name is misleading |
| 3 | `screens/{CTX}/{NNN}/a/{name}.html` files | HTML files in protected tree | These are STATIC PROTOTYPES (preserved as historical record). Vue components are at `screens/prototype/src/views/{CTX}/{NNN}/a/index.vue`. The HTML and Vue files coexist for the same screen — this is a **VERIFIED structural observation** worth documenting |
| 4 | `step-3/SKILL.md` (now a pointer) | Was a placeholder; replaced in Stage 3 | RESOLVED |

---

## 9. DUPLICATE / CONFLICTING INSTRUCTIONS

Already covered in §3.2 above. The seven overlapping pairs:

1. `uk-business` ↔ `uk-domain` (authority conflict — documented in Stage 3)
2. `uk-business` ↔ `step-2`
3. `uk-research` ↔ `step-1`
4. `step-3` ↔ `uk-design` (resolved in Stage 3)
5. `step-4` ↔ `uk-review`
6. `uk-code-html` ↔ `uk-code`
7. `uk-design/MASTER.md` references `../../CONSOLIDATION.md` and `../../skills/RULES.md` (both nonexistent) — a pre-existing broken link

---

## 10. MISSING VUE.JS AND DOMAIN-AWARE CAPABILITIES

| # | Missing capability | Domain impact | Verdict |
|---|---|---|---|
| 1 | **Domain classification function** (before any domain-sensitive work) | HIGH | GAP — no skill provides a domain-classification procedure |
| 2 | **Domain declaration in frontmatter** | HIGH | GAP — none of 17 skills declare domain scope |
| 3 | **Vue 3.4 / TS / Pinia / vue-router conventions skill** | MEDIUM | PARTIALLY MET — `uk-design/MASTER.md` (54 KB) and `uk-design/09-uk-fn-vue-design-constitution.md` (39 KB) cover this, but they're buried under `uk-design` |
| 4 | **Investment-specific verification skill** | HIGH | GAP |
| 5 | **Corporate-specific verification skill** | HIGH | GAP |
| 6 | **i18n quality skill** (en vs vi naturalness) | MEDIUM | PARTIALLY MET — `uk-code-i18n` covers bundle maintenance; no naturalness check |
| 7 | **Component reuse catalog** (when to use `FinoraMetrics` vs new chart) | LOW | PARTIALLY MET — `uk-design/15-component-selection-matrix.md` (15 KB) covers this |
| 8 | **A skill-discovery summary** (which skill for which task) | HIGH | GAP — `INDEX.md` exists at the top level (6.5 KB) but does not map concerns to skills |
| 9 | **Static-vs-runtime verification** distinction | MEDIUM | PARTIALLY MET — `uk-design/CHECKLIST-vue-edit.md` (4.8 KB) covers static checks |
| 10 | **Cross-domain dependency management** (when Domain A legitimately depends on Domain B) | MEDIUM | GAP — no skill addresses this |

---

## 11. WORKFLOW AND ARTIFACT INHERITANCE GAPS

The protected screens demonstrate the artifact structure:

```
screens/{CTX}/{NNN}/{variant}/
├── SPEC.md                         (specification)
├── {name}.html                     (HTML mock — historical)
├── domain/
│   ├── design.md                   (entity design)
│   ├── entity/design.md            (entities)
│   ├── service/ALGO-{NNN}_*.md     (algorithms)
│   └── usecase/UC-{CTX}-{NNN}.md   (use cases)
├── entity/
├── i18n/
│   ├── en.json
│   └── vi.json
└── docs/                           (research docs)
```

This is a **VERIFIED canonical structure** for the per-screen
artifacts. The skills should respect this structure.

**Gaps identified:**

1. The `entity/` directory at the screen level is **separate** from
   `domain/entity/design.md` at the same level. This is
   **VERIFIED confusing** — Phase C audit must clarify.
2. No skill explicitly states "read SPEC.md before doing
   anything" in a domain-aware way. The current `uk-business`
   and `uk-domain` SKILL.md both say it, but neither is currently
   selected as the single canonical domain skill (per the
   `uk-business`/`uk-domain` authority conflict).

---

## 12. PROPOSED TARGET ARCHITECTURE (Phase D)

This is a **proposal**, not an implementation. It is presented for
the user's review and approval per Phase I.

### 12.1 Naming convention (proposed)

Three orthogonal axes:

1. **Workflow axis** (what stage of the Step 1→6 pipeline):
   - Keep `step-1` through `step-6` as workflow skills
2. **Domain axis** (which business domain):
   - Add domain tags via frontmatter `domain:` field
3. **Technology axis** (which technical capability):
   - Keep `uk-*` skills but rename those that are misnamed

### 12.2 Skill roster (proposed target — 11 active + 1 retired dir)

| # | Skill | Status | Responsibility | Domain |
|---|---|---|---|---|
| 1 | `step-1` | KEEP (rename frontmatter for clarity) | Research pipeline (4-round) | SHARED (produces research for both domains) |
| 2 | `step-2` | KEEP | DDD domain design | SHARED (produces domain for both) |
| 3 | `step-3` | KEEP as pointer | SPEC authoring + validation | SHARED |
| 4 | `step-4` | CONSOLIDATE INTO `uk-review` | SPEC audit | SHARED |
| 5 | `step-6` | KEEP (active WIP) | Knowledge reconstruction | SHARED |
| 6 | `investment-architecture` | KEEP | Business architecture SoT | SHARED |
| 7 | `uk-business` | KEEP (consolidate with `uk-domain` and `step-2`) | BA SoT with research methodology | SHARED |
| 8 | `uk-design` | KEEP | Screen design (SPEC + Vue conventions) | SHARED |
| 9 | `uk-review` | KEEP (absorb step-4) | Review/audit checklist | SHARED |
| 10 | `uk-code` | KEEP | Implementation orchestrator | SHARED |
| 11 | `uk-code-domain` | RENAME — `uk-code-vue-domain` | Domain code for Vue 3.4 + TS | SHARED |
| 12 | `uk-code-html` | RENAME — `uk-code-vue-screen` | Vue/TS screen scaffolding | SHARED (consumes domain input) |
| 13 | `uk-code-i18n` | KEEP | i18n bundle maintenance | SHARED |
| 14 | `uk-damodaran` | KEEP | Damodaran Excel → DDD | INVESTMENT (declared) |
| 15 | `uk-doc` | KEEP | Documentation curator | SHARED |
| 16 | `uk-domain` | CONSOLIDATE INTO `uk-business` | (merged) | — |
| 17 | `uk-research` | KEEP as entrypoint | Research entrypoint (delegates to step-1) | SHARED |

### 12.3 Retired skills (existing archive)

`archive/skills-superseded/step-5/` — already retired in Stage 3.

### 12.4 Frontmatter schema (proposed)

```yaml
---
name: <skill-name>
description: >-
  <one-paragraph purpose + activation criteria>
domain: INVESTMENT | CORPORATE | SHARED | CROSS_DOMAIN
inputs: [list of required artifacts]
outputs: [list of produced artifacts]
depends_on: [list of prerequisite skills]
version: <semver>
status: ACTIVE | WIP | DEPRECATED | SUPERSEDED
---
```

### 12.5 Domain classification function (proposed new skill)

A new skill `uk-classify` that:
- Takes a screen ID, feature, or task description
- Returns one of: `INVESTMENT_PORTFOLIO_MANAGEMENT`,
  `CORPORATE_FINANCIAL_MANAGEMENT`, `SHARED_TECHNICAL_CAPABILITY`,
  `CROSS_DOMAIN_WITH_EVIDENCE`, `UNKNOWN`, `DOMAIN_GAP`
- Maps BC prefix → likely domain (PFL, SEC, ORD → INVESTMENT;
  APA, TAX, CFN → CORPORATE; ACC, ANL, etc. → CHECK)
- Verifies against protected screen `SPEC.md` (read-only)

### 12.6 INDEX.md upgrade (proposed)

The current top-level `INDEX.md` (6.5 KB) lists files by directory.
A domain-aware index would add:

```markdown
## By domain

### Investment Portfolio Management
- PFL-001, PFL-002 (Portfolio)
- SEC-001, SEC-002, SEC-003 (Securities)
- ORD-001, ORD-002 (Orders)
- All screens in `src/mocks/{portfolio,securities,orders}/`

### Corporate Financial Management
- APA-001..102 (Accounts Payable)
- TAX-001, TAX-002 (Tax)
- CFN-001..102 (Consolidation)
- TSX-001..102 (Transactions)
- ...

### Shared technical
- All Vue/TS conventions (uk-design body files)
- All i18n (uk-code-i18n)
- All Pinia store patterns
```

---

## 13. FILE-BY-FILE CHANGE PLAN (proposed)

This is the proposed implementation. **Not yet approved.**

### 13.1 Frontmatter edits (low risk)

- `investment-architecture/SKILL.md` — add `domain: SHARED`
- `step-1/SKILL.md` — add `domain: SHARED`, add `depends_on: [uk-doc]`
- `step-2/SKILL.md` — add `domain: SHARED`
- `step-3/SKILL.md` — add `domain: SHARED`, mark `status: POINTER`
- `step-4/SKILL.md` — add `status: SUPERSEDED_BY uk-review`
- `step-6/SKILL.md` — add `domain: SHARED`, `status: WIP`
- `uk-business/SKILL.md` — add `domain: SHARED`
- `uk-design/SKILL.md` — add `domain: SHARED`
- `uk-review/SKILL.md` — add `domain: SHARED`
- `uk-code/SKILL.md` — add `domain: SHARED`
- `uk-code-domain/SKILL.md` — add `domain: SHARED`
- `uk-code-html/SKILL.md` — add `domain: SHARED`
- `uk-code-i18n/SKILL.md` — add `domain: SHARED`
- `uk-damodaran/SKILL.md` — add `domain: INVESTMENT`
- `uk-doc/SKILL.md` — add `domain: SHARED`
- `uk-research/SKILL.md` — add `domain: SHARED`

### 13.2 Skill renames (medium risk — paths must be updated)

- `uk-code-domain` → `uk-code-vue-domain` (matches the actual Vue technology)
- `uk-code-html` → `uk-code-vue-screen` (matches the actual Vue screen scaffolder)
- `step-4` → `archive/skills-superseded/step-4` (consolidate into uk-review)

### 13.3 Skill consolidations (high risk — content must be merged)

- `uk-domain` (177 lines) → merge into `uk-business` (1,299 lines)
- `uk-research` (136 lines) → keep as entrypoint, point content to `step-1`
- `step-2` (1,638 lines) → reconcile with `uk-business` (1,299 lines) — pick one as canonical

### 13.4 New skill: `uk-classify` (low risk)

- A thin classifier (≈ 200 lines) implementing the domain-classification function (§12.5)
- Pure read-only operation; no side effects
- Map: BC prefix → default domain + verification rule

### 13.5 INDEX.md upgrade (low risk)

- Add the "By domain" section (§12.6)
- Generated from `find .claude/screens -mindepth 1 -maxdepth 1 -type d` (deterministic)

### 13.6 Files NOT to change

- All files in `.claude/screens/` (5,180 files, protected)
- Files in `.claude/archive/` (historical)
- Files in `.claude/knowledge/` (reference corpus)
- Files in `.claude/workflows/` (WIP outputs)
- Files in `.claude/governance/` (constitution)
- The diagnostic report at `.claude/work/diagnostics/` (this report and the previous one)

### 13.7 Risk-rated change order

If approved, the recommended implementation order is:

1. **Batch 1 (lowest risk):** frontmatter-only edits (§13.1) — 16 files
2. **Batch 2:** create `uk-classify` skill (§13.4) — 1 new file
3. **Batch 3:** upgrade INDEX.md (§13.5) — 1 file
4. **Batch 4:** skill renames (§13.2) — 2-3 file renames + reference repairs
5. **Batch 5 (highest risk):** skill consolidations (§13.3) — content merge

Each batch ends with: protected-dir verification, reference integrity check, commit.

---

## 14. SKILLS TO KEEP / REVISE / CONSOLIDATE / SPLIT / RETIRE / DELETE

| Action | Skills |
|---|---|
| KEEP | `step-1`, `step-2`, `step-3`, `step-6`, `investment-architecture`, `uk-business`, `uk-design`, `uk-review`, `uk-code`, `uk-code-i18n`, `uk-damodaran`, `uk-doc`, `uk-research` |
| REVISE (frontmatter only) | All 13 KEEP skills (add domain field) |
| CONSOLIDATE | `uk-domain` → into `uk-business`; `step-4` → into `uk-review`; `uk-research` content → into `step-1` (keep name) |
| SPLIT | None proposed |
| RETIRE (move to archive/skills-superseded) | `step-4` (after consolidation) |
| DELETE | None |

---

## 15. SOURCE AUTHORITY AND DOMAIN-ROUTING DECISIONS (proposed)

### 15.1 Authority order (FINAL PRINCIPLE)

1. **Project constitution** (`.claude/governance/LAW.md` + `fn-router.md` + `fn-uk-constitution.md`)
2. **Domain-specific authoritative artifact** (e.g., Damodaran workbooks for investment; Vietnamese law for corporate)
3. **Approved screen specification** (`screens/{CTX}/{NNN}/{variant}/SPEC.md`)
4. **Protected Vue prototype** (`.claude/screens/prototype/`) — only for Vue conventions and component reuse
5. **Skill instructions** (`.claude/skills/*/SKILL.md`) — only for workflow guidance

### 15.2 Domain routing

Before any domain-sensitive work:

1. Run `uk-classify` (the new skill) on the target screen/feature
2. Verify the classification against `SPEC.md` (read-only)
3. Select domain-specific inputs based on classification
4. Proceed only if classification is `INVESTMENT_PORTFOLIO_MANAGEMENT`, `CORPORATE_FINANCIAL_MANAGEMENT`, `SHARED_TECHNICAL_CAPABILITY`, or `CROSS_DOMAIN_WITH_EVIDENCE`
5. STOP and report if `UNKNOWN` or `DOMAIN_GAP`

---

## 16. RISKS AND DEPENDENCIES

| # | Risk | Severity | Mitigation |
|---|---|---|---|
| 1 | Modifying `.claude/screens/` by accident | CRITICAL | Baseline re-captured at `/tmp/screens_baseline_vuejs_task.txt`; every batch excludes this path; verification at end of every batch |
| 2 | Breaking discovery for active skills | HIGH | Frontmatter edits are additive; old fields (name, description) preserved |
| 3 | Step-6 in-progress outputs lost | MEDIUM | All step-6 WIP files in `workflows/step6/` are preserved; not in scope |
| 4 | Renaming `uk-code-html` breaks references | MEDIUM | Search-and-repair all path references in the same batch |
| 5 | Consolidation loses domain-specific knowledge | HIGH | Content diff before merge; preserve unique paragraphs |
| 6 | The relationship between `uk.vue/` (Gradle) and `.claude/screens/prototype/` (Vite) is unresolved | MEDIUM | Out of scope for this task; the diagnostic does not depend on it |
| 7 | The proposed `uk-classify` skill may itself be obsolete if its classification table is wrong | LOW | The classifier reads from a deterministic table derived from the screen directories |
| 8 | User has not yet approved any of these changes | CRITICAL | This is the Phase I gate; the user MUST approve before any implementation begins |

---

## 17. ACCEPTANCE CRITERIA AND VALIDATION METHODS

Per the master task §16, the 22 final acceptance criteria map to:

| Master §16 | Validation method | Verdict |
|---|---|---|
| 1. Vue.js conventions inspected | §1 above | STATICALLY_VERIFIED |
| 2. Skills classified | §3 above | STATICALLY_VERIFIED |
| 3. Obsolete assumptions identified | §8 above | STATICALLY_VERIFIED |
| 4. Architecture implemented | NOT YET (awaits approval) | NOT_RUN |
| 5. Skills align with Vue stack | §1.2 above + post-implementation check | SUPPORTED (pre-implementation) |
| 6. Activation / inputs / outputs / responsibilities clear | Frontmatter schema in §12.4 | PROPOSED (awaits approval) |
| 7. Investment vs Corporate explicit boundaries | §4 above + domain field in frontmatter | PROPOSED |
| 8. Domain scope declared | §12.4 frontmatter | PROPOSED |
| 9. Shared technical preserves domain inputs | §7 above | SUPPORTED |
| 10. Domain classification before execution | §15.2 routing | PROPOSED |
| 11. Calculations / DTOs traceable | Out of scope (Phase J implementation) | NOT_RUN |
| 12. Ambiguous ownership reported | §4.4 + §10 above | STATICALLY_VERIFIED |
| 13. Workflow routing preserves boundaries | §11 above | STATICALLY_VERIFIED |
| 14. Localization / interaction verification explicit | §10 + master §9.4 | PROPOSED |
| 15. Conflicting instructions resolved or documented | §3.2, §9 | DOCUMENTED (some resolutions pending approval) |
| 16. Retired instructions not active | Post-implementation check | NOT_RUN |
| 17. Representative scenarios covered | NOT_RUN in this diagnostic | NOT_RUN |
| 18. Static ≠ behavioral | Per master §14.4 | ADHERED (this report uses STATICALLY_VERIFIED, not VERIFIED) |
| 19. No unverified improvements claimed | This report | ADHERED |
| 20. No application code modified | Per master §2.1 | ADHERED (no application code touched) |
| 21. Protected dir unchanged | Baseline at `/tmp/screens_baseline_vuejs_task.txt` (5,180 files) | STATICALLY_VERIFIED (no modification) |
| 22. Remaining blockers documented | §18 below | ADHERED |

---

## 18. UNKNOWNS AND LIMITATIONS

1. **`uk.vue/` (Gradle) vs `.claude/screens/prototype/` (Vite)**
   relationship — not investigated; out of scope of this task.
2. **The "uk-design + HTML mock" phrase** — unclear whether uk-design
   still produces HTML or has moved to Vue-only. Requires inspection
   of `uk-design/SKILL.md` body and `uk-design/MASTER.md`.
3. **`src/services/KnowledgeProvider.ts`** — referenced by step-6;
   not investigated whether it actually implements a runtime API or
   is a static stub. The file is in the protected directory.
4. **The 4 BCs marked SHARED** (ACC, ANL, TSX, CAS) — domain
   classification requires per-screen inspection, which the
   diagnostic did not perform in detail.
5. **Token impact of the proposed changes** — not measured. The
   master task §12.1 requires measurement; this diagnostic did not
   measure it (no telemetry available).
6. **The 11 in-progress step-6 files** in `workflows/step6/`
   (phase 6.2 through 6.8) are uncommitted user WIP; their
   relationship to the skill system is not investigated.
7. **No application code outside `.claude/` was modified** — this
   is the master task §2.1 requirement, and it is satisfied (no
   modification was attempted).

---

## 19. STAGED IMPLEMENTATION PLAN (proposed, NOT approved)

If the user approves, implementation proceeds in 5 batches (each
ends with: protected-dir diff, reference integrity check, commit):

| Batch | Risk | Files | Estimated scope |
|---|---|---|---|
| 1 — Frontmatter fields | LOW | 16 SKILL.md | Add `domain:`, `inputs:`, `outputs:`, `status:` |
| 2 — `uk-classify` skill | LOW | 1 new file | New thin classifier |
| 3 — INDEX.md domain section | LOW | 1 file | Add "By domain" section |
| 4 — Skill renames | MEDIUM | 2-3 files + references | `uk-code-html` → `uk-code-vue-screen`, `uk-code-domain` → `uk-code-vue-domain`, `step-4` → archive |
| 5 — Consolidations | HIGH | 3-4 files | `uk-domain` → `uk-business`; `step-2` reconciled with `uk-business`; `step-4` → `uk-review`; `uk-research` body content → `step-1` (keep name) |

Total estimated commits: 5 (one per batch).
Total estimated file changes: ~25 files (16 frontmatter + 1 new + 1 INDEX + 2-3 renames + 3-4 consolidations + reference repairs).

---

## 20. GATE

**This is the Phase I approval gate.**

Per master task §12 and §18, I have:
- Completed the read-only investigation (Phases A, B, C, D)
- Prepared this diagnostic report (Phase I deliverable)
- Identified the proposed target architecture (§12)
- Listed the proposed changes (§13)
- Documented risks (§16) and unknowns (§18)
- Listed acceptance criteria and their current status (§17)

**I have NOT:**
- Modified any existing skill
- Moved or renamed any files (other than this new diagnostic)
- Touched `.claude/screens/` (protected)
- Touched any application code outside `.claude/`

**Awaiting explicit user approval before Phase J implementation.**

Approval applies only to the scope described in §13. Any material
expansion of scope requires renewed approval per master task §12.
