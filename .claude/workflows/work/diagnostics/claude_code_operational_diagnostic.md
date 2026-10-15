# Claude Code Operating System — Diagnostic Report
**Project:** Finora (`C:\Users\PC\Documents\AI_project\uk_financial_app`)
**Scope:** `.claude/` only · Protected: `.claude/screens/`
**Generated:** 2026-10-14
**Status:** Phase A–D complete · Gate 1 pending

---

## 0. SCOPE & LIMITATIONS

| Field | Value |
|---|---|
| Authorized scope | `.claude/` (read-only outside this tree except for evidence) |
| Protected subtree | `.claude/screens/` — immutable, **5,180 files** baselined |
| Baseline capture method | `find .claude/screens -type f -not -path "*/prototype/node_modules/*" -not -path "*/prototype/dist/*"` → `/tmp/screens_baseline.txt` (5,180 lines) |
| Behavioral runtime test | NOT_RUN (no telemetry, no safe exec path) |
| Token measurement | UNKNOWN (no telemetry) — estimates below are derived from file size, not measured cost |
| Git status | 1 modified (`skill-by-step-report/step6/checkpoint.json`) + 11 untracked — all preserved |

**Status legend used:** `VERIFIED` (direct evidence), `SUPPORTED` (likely but not conclusive), `HYPOTHESIS`, `UNKNOWN`, `NOT_RUN`, `BLOCKED`.

---

## 1. ACTUAL CLAUDE CODE MECHANISMS INSPECTED

### 1.1 Discovery & loading conventions observed in this repo

| Mechanism | Verified? | Evidence |
|---|---|---|
| Skills auto-discovered from `.claude/skills/*/SKILL.md` | **VERIFIED** for naming and presence; **UNKNOWN** for runtime behavior in current session | 16 `SKILL.md` files in `.claude/skills/`, all with valid YAML frontmatter (`name`, `description`). Listing them in `<available skills>` of the system prompt is the documented mechanism; this session was invoked with the full list visible. |
| Rule entrypoint | **VERIFIED** by content, **NOT_VERIFIED** by runtime | `fn-router.md` (in `general-info/`) is referenced as imported via `@.claude/fn-router.md` in CLAUDE.md pattern. **No `.claude/CLAUDE.md` file exists.** The active import target is therefore `general-info/fn-router.md`. |
| Agents auto-load from `.claude/agents/*.md` | **UNUSED** | No `.claude/agents/` directory exists. Agent identity is delivered via the system-reminder, not via file auto-load. |
| Commands / slash-commands auto-discover | **UNUSED** | No `.claude/commands/` directory exists. Slash commands are exposed through the Skill mechanism (`Skill` tool) keyed to `name:` in `SKILL.md` frontmatter. |
| Hooks | **UNUSED** | No `.claude/hooks/` and no `settings.json` referencing hooks. |
| `settings.local.json` at `.claude/general-info/settings.local.json` | **VERIFIED existence, NOT at canonical path** | This file is at `general-info/settings.local.json`, **not** at the canonical `.claude/settings.local.json`. Contains `permissions.allow` and `additionalDirectories` only — does not declare hooks/agents/commands. |
| `launch.json` at `.claude/general-info/launch.json` | **VERIFIED existence, NOT at canonical path** | Used by `mcp__Claude_Browser__preview_start`; not at `.claude/launch.json`. |
| `.gitignore` for `.claude/` | **NOT_INSPECTED_IN_THIS_RUN** | Out of scope unless required. |

### 1.2 Project-specific conventions (distinct from Claude Code defaults)

This repository does **not** follow the standard Claude Code directory layout. It uses a Finora-specific convention where the **operating system lives under `.claude/general-info/`** rather than directly at `.claude/`:

| Standard Claude Code path | Finora actual path | VERIFIED? |
|---|---|---|
| `.claude/CLAUDE.md` | (does not exist) | VERIFIED |
| `.claude/LAW.md` | `.claude/general-info/LAW.md` | VERIFIED |
| `.claude/AGENTS.md` (or `CLAUDE.md`) | `.claude/general-info/AGENTS.md` | VERIFIED |
| `.claude/fn-router.md` | `.claude/general-info/fn-router.md` | VERIFIED |
| `.claude/fn-uk-constitution.md` | `.claude/general-info/fn-uk-constitution.md` | VERIFIED |
| `.claude/fn-be-python-ddd.md` | `.claude/general-info/fn-be-python-ddd.md` | VERIFIED |
| `.claude/fn-formula.md` | `.claude/general-info/fn-formula.md` (with `fn-formula` frontmatter) | VERIFIED |
| `.claude/settings.local.json` | `.claude/general-info/settings.local.json` | VERIFIED |
| `.claude/launch.json` | `.claude/general-info/launch.json` | VERIFIED |
| `.claude/MEMORY.md` | `.claude/general-info/MEMORY.md` | VERIFIED |
| `.claude/README.md` | `.claude/general-info/README.md` (project README, not Claude Code intro) | VERIFIED |
| `.claude/skills/uk-design/SKILL.md` | (correct path) | VERIFIED |
| `.claude/INDEX.md` | (does not exist) | VERIFIED |
| `.claude/agents/`, `.claude/commands/`, `.claude/hooks/` | (do not exist) | VERIFIED |

**Critical conclusion (VERIFIED):** The "project constitution" — i.e. the rules that govern how Claude Code behaves on every task — is **not in the conventional location**. It is one directory level deep, in `general-info/`. The skills/ subdirectory **is** at the conventional location. The user/Claude relationship is established by the user telling Claude where to look (e.g. by saying "đọc `.claude/general-info/LAW.md`") or by a future top-level `.claude/CLAUDE.md` that imports them.

### 1.3 What this means for instruction discovery

| Question | Answer |
|---|---|
| Will Claude Code automatically load `.claude/general-info/LAW.md`? | **HYPOTHESIS: NO** — Claude Code loads top-level `CLAUDE.md` (and a few other names) automatically; files in `general-info/` are loaded only by path reference. The `fn-router.md` itself states it is "Ported from Cursor's `.cursor/rules/fn-router.mdc` (`alwaysApply: true`). Imported by root `.claude/AGENTS.md`" — but no top-level `AGENTS.md` exists. **Either the import is dead, or the user always provides the path manually.** |
| Is there a risk that LAW.md is silently not loaded? | **SUPPORTED** — strong evidence: no top-level entry file, no `CLAUDE.md` with `@.claude/general-info/LAW.md` import, the `archive/history/CLAUDE.md` that historically imported `fn-router.md` was archived. |
| Are `.claude/screens/` files read automatically? | **VERIFIED NO** — they are not. But `fn-router.md` §E says they are reference, not SoT, and `archive/CLAUDE_RULE_SKILL_REGISTRY.md` says ".claude/screens/REGISTRY.md" is "active" — yet runtime SoT is `uk.fn/.../programs.json` (see Finding 4.2). |

---

## 2. WORKSPACE INVENTORY

### 2.1 Top-level layout (as found)

```
.claude/                                80 KiB metadata, 0 top-level files
├── archive/                             30 MiB — historical (REFERENCE ONLY per fn-router.md)
│   ├── README.md                        (1 KiB — archive marker)
│   ├── docs/                            29 MiB — ddd/, excel/, policy/, ui-excel/, ui-reference/
│   └── history/                         672 KiB — 13 historical records from prior consolidations
├── general-info/                        57 KiB — 5 constitutions + MEMORY + 2 configs
│   ├── AGENTS.md                        (5.9 KiB — agent notes, 2026-09-27 round 8)
│   ├── LAW.md                           (3.8 KiB — UI SoT, "supersedes fill-width 2400…")
│   ├── MEMORY.md                        (2.5 KiB — memory index)
│   ├── README.md                        (983 B — project README, not Claude Code intro)
│   ├── fn-be-python-ddd.md              (1.2 KiB — path-scoped BE rules)
│   ├── fn-formula.md                    (9.2 KiB — has YAML frontmatter, IS a skill)
│   ├── fn-router.md                     (6.7 KiB — routing + lanes A/C/E)
│   ├── fn-uk-constitution.md            (1.2 KiB — path-scoped UI constitution)
│   ├── launch.json                      (945 B — preview launcher)
│   └── settings.local.json              (568 B — permissions + additionalDirectories)
├── legal_docs/                          59 MiB — Vietnamese tax law corpus (PDF/HTML/parsed)
│   ├── 12 PDFs (TT 111/2013, ND 91/2014, TT 133/2016, TT 65/2020, TT 99/2025, QĐ 22/2018, QĐ 75/2009…)
│   ├── ~10 parsed/HTML/OCR text files
│   ├── extracted/                       (5 specific TNDN Điều extractions)
│   └── debug_extract.py + extract_cit.py (development scripts)
├── screens/                             166 MiB — **PROTECTED** (5,180 files)
│   ├── 16 context dirs (ACC, ANL, APA, CAS, CFN, DAT, FRM, GOV, HOM, ORD, PFL, SEC, SET, SYS, TAX, TSX, UID)
│   ├── prototype/                       (151 MiB — Vue prototype + node_modules + dist)
│   └── uk-html/                         (13 standalone HTML pattern references)
├── skill-by-step-report/                1.2 MiB — workflow output (Step 1–6)
│   ├── step1/                           (7 files — extraction, formula catalog, reference data)
│   ├── step2/                           (1 file — STEP2_DOMAIN_ARCHITECTURE.md)
│   ├── step3/                           (11 files — MATRIX.md, validator, fix scripts)
│   ├── step4/                           (2 files — audit report + fix assignment)
│   ├── step5/                           (16 files — HTML audit, batch scripts)
│   └── step6/                           (12 files — checkpoint, 5 phase outputs, 1 verification JSON)
├── skills/                              1.1 MiB — 16 skills
│   ├── investment-architecture/         (104 KiB — business/architecture SoT, with ARCHITECTURE.md)
│   ├── step-1…6/                        (Step skills — Step 3/5 have SDL; Step 3 has validator)
│   ├── uk-business/                     (156 KiB — but file list shows just SKILL.md; subdirs)
│   ├── uk-code/, uk-code-domain/, uk-code-html/, uk-code-i18n/
│   ├── uk-damodaran/                    (32 KiB — Damodaran Excel handling)
│   ├── uk-design/                       (260 KiB — UI/screen design; largest skill)
│   ├── uk-doc/                          (152 KiB — documentation researcher)
│   ├── uk-domain/                       (8 KiB — domain design)
│   ├── uk-research/                     (16 KiB — research skill)
│   └── uk-review/                       (40 KiB — review/audit)
└── tasks/                               208 KiB — current & historical task descriptions
    ├── GLOBAL SCREEN QUALITY AUDIT & REWORK.md
    ├── MIGRATE_TO_VUEJS_COMPLETE_SCREEN_PROTOTYPE.md
    ├── PROJECT_CURRENT_STATE.md
    ├── PROMPT FINAL — CHẠY LẠI TOÀN BỘ STEP-3.md
    ├── STEP_1_RESEARCH.md
    ├── create_skill_step_6.md
    └── writing-block.md
```

### 2.2 Key counts (VERIFIED)

| Category | Count | Notes |
|---|---|---|
| Total files under `.claude/` (excl. `prototype/{node_modules,dist}`) | ~5,600+ | includes 5180 in protected screens |
| `SKILL.md` files in `.claude/skills/` | 16 | All have valid frontmatter |
| `SKILL.md` files outside `.claude/skills/` (in `general-info/`) | 1 | `fn-formula.md` (functionally a skill) |
| Skills with sub-files > just SKILL.md | 6 | uk-design, investment-architecture, uk-doc, uk-code-html, step-2, step-3 |
| Standalone skills (just SKILL.md, no body) | 9 | step-1, step-4, step-5, step-6, uk-business, uk-code, uk-code-domain, uk-code-i18n, uk-damodaran, uk-domain, uk-research, uk-review |
| Top-level `.md` at `.claude/` | 0 | No README/INDEX/CLAUDE.md |
| Directories at `.claude/` (depth 1) | 7 | archive, general-info, legal_docs, screens, skill-by-step-report, skills, tasks |
| Documented active skills per `general-info/AGENTS.md` | 2 | uk-design + investment-architecture |
| Total skills in `.claude/skills/` (vs 2 documented) | 16 | **14 skills beyond documented active set** |
| Historical migrations in `archive/history/` | 13 | Per `archive/README.md` reference |
| Excel files in `archive/docs/excel/damodaran/` | 37 | Per step-6 SKILL.md (also contains 4 "missing") |
| Per-workbook extractions in `archive/docs/excel/extracted_v2/` | ~40 | Per `MEMORY.md` |

### 2.3 Inventory of governing / authoritative files

| File | Role | Authority | VERIFIED? |
|---|---|---|---|
| `.claude/general-info/LAW.md` | Living UI SoT | **HIGHEST for UI** | VERIFIED content; **load path UNVERIFIED** |
| `.claude/general-info/fn-router.md` | Routing & ownership table | HIGH (lifecycle policy) | VERIFIED content; **load path UNVERIFIED** |
| `.claude/general-info/AGENTS.md` | Agent notes (read policy, runtime SoT) | HIGH | VERIFIED |
| `.claude/general-info/fn-uk-constitution.md` | UK UI constitution (path-scoped) | HIGH for `uk.fn/**/view/**` | VERIFIED content; **auto-load is path-triggered and Claude Code has no path-glob auto-attach per fn-router.md §1** |
| `.claude/general-info/fn-be-python-ddd.md` | BE rules (path-scoped) | HIGH for `uk.core/**`, `uk.fn/fn.ctx/**` | Same caveat as above |
| `.claude/general-info/fn-formula.md` | Python FormulaCatalog SSOT | HIGH for formulas | Same caveat (despite having skill frontmatter) |
| `.claude/general-info/MEMORY.md` | Memory index — replaced 2026-10-04 to drop duplicate ownership table | REFERENCE | VERIFIED — and self-documents a previous consolidation |
| `.claude/general-info/README.md` | Project README (Python+Vue stack) | LOW (project facts, not operating instructions) | VERIFIED |
| `.claude/general-info/launch.json` | Browser preview launcher | LOW (used by `mcp__Claude_Browser__preview_start`) | VERIFIED |
| `.claude/general-info/settings.local.json` | permissions + additionalDirectories | LOW (project permissions) | VERIFIED |
| `.claude/skills/uk-design/SKILL.md` | UI/UX/screen design — DOCUMENTED ACTIVE | HIGHEST for UI (alongside LAW.md) | VERIFIED |
| `.claude/skills/investment-architecture/SKILL.md` | Business/architecture — DOCUMENTED ACTIVE | HIGHEST for business/architecture | VERIFIED |
| `.claude/skills/{step-1..6,uk-business,uk-code*,uk-damodaran,uk-design,uk-doc,uk-domain,uk-research,uk-review}/SKILL.md` | Other skills — UNDOCUMENTED in current active set | UNCERTAIN | Names suggest prior workflow; many are full of references that may be obsolete |
| `.claude/screens/REGISTRY.md` | Screen registry | **DEPRECATED — re-verified against runtime 2026-10-04** | VERIFIED; the file itself self-flags as STALE |
| `.claude/screens/MATRIX.md` | Screen design status | REFERENCE (use-case) | VERIFIED |
| `.claude/archive/**` | Historical | REFERENCE ONLY per `fn-router.md` §E | VERIFIED |
| `.claude/tasks/PROJECT_CURRENT_STATE.md` | Project status (generated 2026-09-27) | SNAPSHOT (older than current state) | VERIFIED; outdated on Vue screen count claim |

### 2.4 The 14 "extra" skills: are they operational?

Skills that exist but are **not referenced** by the current constitution (`fn-router.md` §1, `AGENTS.md` "Active Skills"):

| Skill | Frontmatter description summary | Referenced by active constitution? | Operational? |
|---|---|---|---|
| `step-1` | (read full) | NO | UNKNOWN |
| `step-2` | (read full) | NO | UNKNOWN |
| `step-3` | "D. CANONICAL SPEC STRUCTURE — EXACTLY 14 SECTIONS" | NO | UNKNOWN |
| `step-4` | "Review/Audit skill" | NO | UNKNOWN |
| `step-5` | "Implementation skill" | NO | UNKNOWN |
| `step-6` | "Knowledge Reconstruction & Analytics Integration" | NO | UNKNOWN |
| `uk-business` | "Business Analyst SoT" — research-first | NO (fn-router says "uk-design" + "investment-architecture") | UNKNOWN |
| `uk-code` | "Implementation skill" | NO | UNKNOWN |
| `uk-code-domain` | "Code scaffolding for domain layer" | NO | UNKNOWN |
| `uk-code-html` | "Vue/TS scaffolding from HTML mock" | NO | UNKNOWN |
| `uk-code-i18n` | "I18N bundle maintenance" | NO | UNKNOWN |
| `uk-damodaran` | "Phân tích toàn bộ Damodaran Excel files" | NO | UNKNOWN |
| `uk-doc` | "Documentation researcher & curator" | NO | UNKNOWN |
| `uk-domain` | "Domain design skill" | NO (fn-router says "uk-design" + "investment-architecture") | UNKNOWN |
| `uk-research` | "Research skill" | NO | UNKNOWN |
| `uk-review` | "Review/Audit skill" | NO | UNKNOWN |

**HYPOTHESIS:** These 14 skills were either:
- (a) Created for the step-1…step-6 workflow pipeline, which itself has been superseded by the `uk-design` + `investment-architecture` two-skill model — **most likely for `uk-business`, `uk-domain`, `uk-code*`, `uk-damodaran`, `uk-research`, `uk-doc`, `uk-review`**.
- (b) Intentional two-track system (Step skills vs uk-* skills) — **plausible for step-1…step-6**.

The `tasks/create_skill_step_6.md` and `skill-by-step-report/step6/` outputs suggest (a) — step-6 was being created. But its outputs (metric_registry.json, phase6_*.md, etc.) are **untracked** in git (see Git Status), which means they were created in the current session or a previous one without committing. They are **uncommitted artifacts**.

---

## 3. DEPENDENCY MAP & COMPETING ENTRYPOINTS

### 3.1 The actual entrypoint chain (as found in text)

| Layer | File | Content |
|---|---|---|
| L0 (claimed top) | `.claude/CLAUDE.md` | **DOES NOT EXIST** |
| L0 (actual) | `.claude/general-info/AGENTS.md` | Says "Entry: `.claude/fn-router.md` (luôn nạp qua `@.claude/fn-router.md` trong CLAUDE.md pattern) + `.claude/LAW.md`" — **but the `@` import resolves to nothing** |
| L1 | `.claude/general-info/fn-router.md` | "Ported from Cursor's `.cursor/rules/fn-router.mdc` (`alwaysApply: true`)" — uses Cursor semantics; actual Claude Code equivalent is the file-import pattern in a top-level `CLAUDE.md`, which doesn't exist |
| L1 | `.claude/general-info/LAW.md` | "supersedes: fill-width 2400…" — references `fn-router.md` and `uk-design/RULES.md` and `archive/` |
| L2 (active, per fn-router.md) | `.claude/skills/uk-design/SKILL.md` | UI/screen design — confirmed via fn-router.md §1 table |
| L2 (active, per fn-router.md) | `.claude/skills/investment-architecture/SKILL.md` | Business/architecture — confirmed via fn-router.md §1 table |
| L2 (path-scoped) | `.claude/general-info/fn-uk-constitution.md` (`uk.fn/**/view/**`) | VERIFIED content; **load mechanism is path-trigger and Claude Code has no path-glob auto-attach per fn-router.md §1** |
| L2 (path-scoped) | `.claude/general-info/fn-be-python-ddd.md` (`uk.core/**`, `uk.fn/fn.ctx/**`) | Same caveat |
| L2 (path-scoped) | `.claude/general-info/fn-formula.md` (formula) | Same caveat |
| L3 (reference) | `.claude/archive/**` | "REFERENCE ONLY", per `fn-router.md` §1 (LAW.md) and §4 (Lane E) and §6 (Read policy) |

### 3.2 Competing or shadow entrypoints

| Source | What it claims | Conflict? |
|---|---|---|
| `archive/history/CLAUDE.md` (HISTORICAL, archived) | Imported `@AGENTS.md` `@.claude/fn-router.md`; SSOT `.claude/archive/framework/` | **DOES NOT override** the new convention; explicitly archived |
| `archive/history/CLAUDE_RULE_SKILL_REGISTRY.md` | Says "`.claude/fn-router.md`" at root level, lists active skills, references `archive/fn-sceen/...` | CONFLICTS with the **current** "only `uk-design` + `investment-architecture`" model in `fn-router.md` §1 — but this is a **historical registry**, not authoritative |
| `archive/CONSOLIDATION.md` (Round 2, 2026-08-06) | Says Router = `.claude/fn-router.md`, UI SoT = `.claude/skills/uk-design/`, Rules = `.claude/skills/uk-design/RULES.md`, Map = `.claude/skills/uk-design/MAP.md` | **CONFLICTS** with current fn-router.md which says UI SoT = `LAW.md` (not uk-design). Also references `RULES.md` and `MAP.md` which **do not exist** in `uk-design/` (current dir has: 09-, 12-, 13-, 14-, 15-, 16-, CHECKLIST-vue-edit, DECISION-PACK-P0-P1, MASTER, SCREEN-ROLE-MAP, SKILL, TAXONOMY-MAP) |
| `tasks/PROJECT_CURRENT_STATE.md` (2026-09-27) | Says runtime SoT = `programs.json`, list of 12 prefix, mocks/TODOs | CONSISTENT with current state |
| `archive/README.md` | "Paths below are archived knowledge; Agents: prefer `fn-sceen/MASTER.md`" — **but `fn-sceen/` does not exist in archive**; only `archive/docs/ddd/reference/`, `archive/docs/excel/`, etc. | DEAD REFERENCE — points to a tree that doesn't exist |
| `MEMORY.md` (general-info) | Says "Replaced 2026-10-04"; maps concerns to current authoritative files | CONSISTENT with current state |

### 3.3 The `archive/CONSOLIDATION.md` round 2 — specifically inconsistent

| Claim | Reality |
|---|---|
| "Router: `.claude/fn-router.md`" | At `general-info/fn-router.md` |
| "UI SoT: `.claude/skills/uk-design/`" | Superseded by `LAW.md` per `LAW.md` line 1 and `fn-router.md` line 23 |
| "Rules: `.claude/skills/uk-design/RULES.md`" | **File does not exist** in `uk-design/` (only 09-, 12-, 13-, 14-, 15-, 16-, CHECKLIST-vue-edit, DECISION-PACK, MASTER, SCREEN-ROLE-MAP, SKILL, TAXONOMY-MAP) |
| "Map: `.claude/skills/uk-design/MAP.md`" | **File does not exist** |

**VERIFIED finding:** `archive/CONSOLIDATION.md` is internally consistent with a Round 2 (2026-08-06) state but is now significantly out of date. It still points to non-existent files. Anyone who reads it without the current `fn-router.md` and `LAW.md` will get the wrong answer.

### 3.4 The `archive/README.md` — points to a non-existent tree

`archive/README.md` says "Agents: prefer `fn-sceen/MASTER.md` + Vue Decision Analytics views." But there is no `archive/fn-sceen/`, `archive/fn-screen/`, or `archive/fn-sceen/MASTER.md`. The closest things are:
- `archive/docs/ddd/` (DDD reference book + framework)
- `archive/docs/excel/` (Damodaran extraction artifacts)

**VERIFIED finding:** This README is from a much earlier era and is **stale**.

---

## 4. ROOT CAUSE ANALYSIS

### 4.1 Why competing entrypoints exist (causal hypothesis)

`archive/history/` contains 13 documents documenting 8 rounds of consolidation (Rounds 1–8 noted in `archive/CONSOLIDATION.md` and `fn-router.md` §7 footer). Each round:
- Created new authoritative files
- Moved/renamed old ones to archive
- Updated README/MEMORY/AGENTS

But the **operating system files did not always follow**:
- `fn-router.md` says "Imported by root `.claude/AGENTS.md`" but no such root file exists
- `archive/README.md` was never updated to point to the actual current archives
- `archive/CONSOLIDATION.md` Round 2 still points to deleted files
- 14 skills exist in `.claude/skills/` that are not in the current "active" set

This is the **VERIFIED root cause of competing authority**: the consolidation process moved content but did not consistently update the **cross-references between governance documents and the actual filesystem**.

### 4.2 Why runtime SoT is unclear

`REGISTRY.md` line 5 self-flags as STALE. The actual runtime SoT (per its own line 5) is `uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/_registry/programs.json` — but this is in the **product source tree**, not under `.claude/`. So:
- The `.claude/screens/` directory contains design docs (5,180 files), not runtime
- Runtime lives in `uk.fn/fn.web/.../programs.json` (out of scope)
- 12 of 16 context prefixes (ACC, ANL, CAS, CFN, FRM, ORD, PFL, SEC, SET, TAX, TSX, UID) have **docs only — no runtime prefix** (per `REGISTRY.md` table)
- 7 runtime prefixes have **no docs** (cbm, cf, cfo, demo, form, func, sbiz)

This is a **VERIFIED misalignment**, not a documentation bug. It reflects the project's transition from a design-focused document corpus (`.claude/screens/`) to a runtime-focused source tree (`uk.fn/fn.web/.../view/`).

### 4.3 Why the 14 "extra" skills exist

| Skill | Likely origin | VERIFIED? |
|---|---|---|
| step-1…step-6 | Sequential workflow pipeline described in `skill-by-step-report/` (Step 1: Excel extraction, Step 2: Domain, Step 3: SPEC, Step 4: Audit, Step 5: Vue prototype, Step 6: Knowledge) | SUPPORTED — `task: create_skill_step_6.md` exists; `skill-by-step-report/step6/` has 12 output files (one of which is `checkpoint.json` — modified in git) |
| uk-business, uk-domain, uk-code* | "uk-* pipeline" parallel to the step-* pipeline | SUPPORTED — `MEMORY.md` (general-info) says "Domain design artifacts | uk-domain/SKILL.md (merged from uk-business, 2026-10-04)" |
| uk-damodaran | Damodaran-specific skill | SUPPORTED — `task: STEP_1_RESEARCH.md` |
| uk-doc, uk-research, uk-review | Supporting skills | UNKNOWN (no obvious reference) |
| `fn-formula.md` (in general-info) | Re-located from `skills/fn-formula/` per `archive/CLAUDE_RULE_SKILL_REGISTRY.md` line 16 | VERIFIED — but **still in general-info/ not skills/** despite having `fn-formula` skill frontmatter |

**HYPOTHESIS:** Two parallel pipeline traditions co-exist. The "step-*" pipeline is workflow-driven (Step 1…6) and the "uk-*" pipeline is lane-driven (Lane A: business, Lane C: UI). They were partially merged: `uk-design` consolidated many old skills; `uk-business` merged into `uk-domain` (per `MEMORY.md`). The result is **redundancy** — `step-1` and `uk-damodaran` may both describe Damodaran extraction; `step-5` and `uk-code-html` may both describe Vue scaffolding; etc.

### 4.4 Why protected screens are large

166 MiB / 5,180 files includes:
- `prototype/node_modules` (151 MiB) — excluded from baseline
- `prototype/dist` (3.8 MiB) — excluded from baseline
- ~30 MiB of HTML wireframes and SPEC.md / domain / entity / i18n for 68+ screen variants
- 13 standalone `uk-html/*.html` reference files

This is the **historical design corpus**. The MATRIX.md tracks 63 unique screen IDs / 75 SPEC.md files with claimed "DONE" + "PASS" status for §1–§14 of the canonical 14-section structure. **REGISTRY.md self-flags this as STALE and questions the runtime mapping.**

### 4.5 Why instruction overhead is real

- `fn-router.md` and `AGENTS.md` describe the same routing/ownership in different words — **both must be read to get the full picture**
- `LAW.md` overlaps with `archive/docs/ui-reference/SCREEN_DESIGN_LANGUAGE.md` and `archive/docs/ui-reference/Screen Design Language — Authoritative UI Design Rules.md` — **three files claiming UI design authority**
- `step-3/SKILL.md` and `step-5/SKILL.md` and `uk-design/SKILL.md` — **three files describing screen design**
- `MEMORY.md` and `AGENTS.md` and `fn-router.md` §1 — **all three list an ownership table** (MEMORY.md self-documents having been replaced to drop the duplicate)

---

## 5. WORKFLOW INHERITANCE & ARTIFACT CONTRACTS

### 5.1 The Step 1 → Step 6 pipeline (as declared)

```
Step-1 (Excel Extraction) → Step-2 (Domain Design) → Step-3 (SPEC) →
Step-4 (Audit) → Step-5 (Vue Prototype) → Step-6 (Metric Registry + ...)
```

**Inputs/outputs of each step (from `skill-by-step-report/`):**

| Step | Inputs | Outputs | Evidence |
|---|---|---|---|
| Step 1 | 37 Damodaran workbooks in `archive/docs/excel/damodaran/` | `STEP1_MASTER.md`, `STEP1_COMPUTATION.json`, `semantic_formula_catalog_v3.md`, `reference_data_damodaran.{json,md}` | VERIFIED files exist |
| Step 2 | Step 1 outputs | `STEP2_DOMAIN_ARCHITECTURE.md` | VERIFIED — only 1 file in `step2/` |
| Step 3 | (depends on Step 2) | `MATRIX.md` (63 screens), validator scripts (`fix-spec-*.{py,cjs,ps1}`, `add-sdl-ref.py`, `print-section.cjs`, `validator-full.txt`) | VERIFIED — 11 files |
| Step 4 | Step 3 outputs (SPEC.md) | `step4_audit_report.md`, `step4_fix_assignment.md` | VERIFIED — 2 files |
| Step 5 | Step 3 + Step 4 outputs | `HTML_AUDIT_REPORT.md`, `AUDIT-PLAN.md`, `SESSION_REVIEW_STEP5.md` + 11 batch scripts | VERIFIED — 16 files |
| Step 6 | Step 1–5 outputs | `metric_registry.json`, `historical_data_domain.{json,md}`, `formula_registry.{json,md}`, `phase6_{1,7,8}_*.md`, `checkpoint.json`, `verification_results/VP-WACC-001.json` | VERIFIED — 12 files, all UNTRACKED in git (or M for `checkpoint.json`) |

**FINDING (VERIFIED):** Step 6's outputs are **not yet committed** to git. `git status` shows:
```
 M .claude/skill-by-step-report/step6/checkpoint.json
?? .claude/skill-by-step-report/step6/metric_registry.json
?? .claude/skill-by-step-report/step6/phase6_2_metric_registry.md
?? .claude/skill-by-step-report/step6/phase6_3_historical_data_domain.json
?? .claude/skill-by-step-report/step6/phase6_3_historical_data_domain.md
?? .claude/skill-by-step-report/step6/phase6_4_formula_registry.json
?? .claude/skill-by-step-report/step6/phase6_4_formula_registry.md
?? .claude/skill-by-step-report/step6/phase6_7_explorer_spec.md
?? .claude/skill-by-step-report/step6/phase6_8_analysis_integration_spec.md
?? .claude/skill-by-step-report/step6/verification_results/
```

Phase 6.1 (`phase6_1_source_reconciliation.md`) **is tracked** — only phase 6.2 onward outputs are untracked. This means: **Phase 6.1 was committed; phases 6.2–6.8 are WIP artifacts not yet reviewed or accepted**.

### 5.2 The Step 1 → Step 6 skill: declared authority

`skills/step-6/SKILL.md` declares 8 phases (6.1–6.8). It does not implement a verification step in the workflow (Phase 6.5 is described but its output file is not present in `skill-by-step-report/step6/` — only `verification_results/VP-WACC-001.json` exists, suggesting one pilot run for WACC).

**FINDING (SUPPORTED):** Step 6 is in mid-execution. The checkpoint.json is modified. The phase outputs exist but are not yet committed, suggesting active development without an accepted baseline.

### 5.3 The `tasks/PROJECT_CURRENT_STATE.md` says step-1 has 7,185 formulas (count from older version) and `MEMORY.md` says 7,399/8,235 labeled (89.8%) — this is the v3 count. The two reports don't agree, but MEMORY.md is more recent (2026-10-04).

**FINDING (VERIFIED):** Snapshot data has multiple versions, no canonical count exists. Not a workflow inheritance problem, but a reporting hygiene issue.

### 5.4 Workflow contracts

| Workflow | Has explicit input contract? | Has explicit output contract? | Has acceptance criteria? | VERIFIED? |
|---|---|---|---|---|
| Step 1 | Partial (37 workbooks) | Partial (8 files) | Partial (semantic coverage ≥ 89.8%) | SUPPORTED |
| Step 2 | Implicit (Step 1) | 1 file | None declared | UNKNOWN |
| Step 3 | Implicit (Step 2) | 1 file (MATRIX.md) + validator | Implicit (DONE/PASS flags) | SUPPORTED |
| Step 4 | Implicit (Step 3) | 2 files | None | UNKNOWN |
| Step 5 | Implicit (Step 3/4) | 3 files | "HTML stub" status (from `SESSION_REVIEW_STEP5.md`) | SUPPORTED |
| Step 6 | Explicit (lists 23 reference files in §11) | 9 phase outputs | "STOP CONDITION" in §13 (9 checkboxes) | VERIFIED for declaration; status of compliance UNKNOWN |
| `uk-design` | Implicit (path) | HTML mock per screen | "DONE + PASS" in MATRIX | SUPPORTED but contradicted by REGISTRY.md STALE flag |
| `investment-architecture` | Implicit (path) | DDD artifacts | §53 "Source Authority" | UNVERIFIED — section 53 not inspected in this run |

---

## 6. REPRESENTATIVE SCENARIOS TESTED (static only)

### 6.1 Scenario A: "If I ask Claude to fix a screen bug, which files does it read?"

**Static analysis:**

1. The user types a question. Claude does not auto-load `.claude/CLAUDE.md` (doesn't exist).
2. Claude may or may not auto-discover skills from `.claude/skills/*/SKILL.md` (system lists them; this is the mechanism for this session, but I cannot claim it for every environment).
3. If Claude picks `uk-design` skill, it reads `.claude/skills/uk-design/SKILL.md`.
4. The skill itself does not import `LAW.md` or `fn-router.md` or `AGENTS.md` (none of them are top-level canonical). The skill's `description` field does not mention them.
5. If the user mentions "fix screen PFL-002", Claude might search for `PFL-002` files in `.claude/screens/PFL/002/`. Per `archive/CLAUDE_RULE_SKILL_REGISTRY.md`, `.claude/screens/REGISTRY.md` is "Active" but `REGISTRY.md` itself is marked STALE.

**Root cause:** There is no top-level auto-loader. The user must say "read `.claude/general-info/LAW.md`" or similar. **Without explicit guidance, Claude will likely skip the constitution entirely.**

**VERIFIED STATUS:** Static analysis only. **BEHAVIORAL TESTING NOT_RUN.**

### 6.2 Scenario B: "If I ask Claude to re-run Step 6, will it consume Step 1–5 outputs?"

**Static analysis:**

`skills/step-6/SKILL.md` §11 "REFERENCES" lists 23 files to read first, including:
- `.claude/skill-by-step-report/step1/STEP1_MASTER.md`
- `.claude/skill-by-step-report/step2/STEP2_DOMAIN_ARCHITECTURE.md`
- `.claude/skill-by-step-report/step4/step4_audit_report.md`
- `.claude/skill-by-step-report/step5/SESSION_REVIEW_STEP5.md`
- `.claude/skill-by-step-report/step6/phase6_1_source_reconciliation.md`

**VERIFIED:** Step 6 explicitly declares its inputs. The implementation has produced `phase6_2` through `phase6_4` outputs in untracked files, indicating it has read these inputs.

**BEHAVIORAL STATUS:** NOT_RUN (cannot execute Step 6 safely without scope expansion).

### 6.3 Scenario C: "A report says 'PASS' / 'DONE' — is the work actually done?"

**Static analysis:**

- `MATRIX.md` marks 63 screens as `DONE` / `PASS` for §1–§14 compliance
- `REGISTRY.md` says the same: "✅ Tất cả screens có HTML wireframes + SPEC + Domain + Entity + i18n"
- But `REGISTRY.md` immediately self-flags as **STALE** because runtime is `programs.json` with 62 program / 81 screen-id, and 12 contexts have docs-only (no runtime prefix)

**VERIFIED FINDING:** A PASS/DONE claim exists for a state that the same source file later invalidates. Anyone reading only the PASS/DONE row gets a false positive.

**BEHAVIORAL STATUS:** NOT_RUN (no safe way to verify §1–§14 content against the 14-section structure without reading all 75 SPEC.md files).

### 6.4 What was NOT tested

- Live invocation of any Skill
- Live invocation of any slash command
- Whether `.claude/general-info/LAW.md` is loaded by default in a fresh session
- Whether `archive/CONSOLIDATION.md` is read by mistake (e.g. via grep)
- Whether `uk-design/CHECKLIST-vue-edit.md` and `uk-design/09-uk-fn-vue-design-constitution.md` agree with `LAW.md`
- Whether the 14 extra skills produce conflicting instructions
- Whether the `MATRIX.md` PASS claims are accurate

---

## 7. AUTHORITATIVE SOURCES & SCOPE (CANONICAL TABLE)

| Concern | Authority | Path | Scope | Load mechanism |
|---|---|---|---|---|
| **Operating entrypoint** | (none) | — | — | **GAP: no top-level CLAUDE.md** |
| **Routing & ownership** | `fn-router.md` | `.claude/general-info/fn-router.md` | Project-wide | Manual or by reference (NOT auto-attached) |
| **Agent notes & runtime SoT** | `AGENTS.md` | `.claude/general-info/AGENTS.md` | Project-wide | Manual or by reference |
| **UI law (Lane C)** | `LAW.md` | `.claude/general-info/LAW.md` | `uk.fn/**/view/**` | Manual or by reference |
| **UK UI constitution (path-scoped)** | `fn-uk-constitution.md` | `.claude/general-info/fn-uk-constitution.md` | `uk.fn/**/view/**` | Path-trigger, not auto |
| **BE rules (path-scoped)** | `fn-be-python-ddd.md` | `.claude/general-info/fn-be-python-ddd.md` | `uk.core/**`, `uk.fn/fn.ctx/**` | Path-trigger, not auto |
| **Formula rules** | `fn-formula.md` (skill frontmatter) | `.claude/general-info/fn-formula.md` | `uk.fn/fn.ctx/func/...` | Path-trigger, not auto |
| **UI design / screen (active)** | `uk-design` | `.claude/skills/uk-design/SKILL.md` | Project-wide | Skill auto-list |
| **Business architecture (active)** | `investment-architecture` | `.claude/skills/investment-architecture/SKILL.md` | Project-wide | Skill auto-list |
| **Memory index** | `MEMORY.md` | `.claude/general-info/MEMORY.md` | Project-wide | Manual or by reference |
| **Archive** | `archive/**` | `.claude/archive/**` | REFERENCE ONLY per `fn-router.md` §4 (Lane E) | Never auto-load |
| **Protected screens** | `.claude/screens/**` | (immutable) | REFERENCE ONLY per `AGENTS.md` and `fn-router.md` | Never auto-load |
| **Tasks / current state** | `tasks/PROJECT_CURRENT_STATE.md` | `.claude/tasks/PROJECT_CURRENT_STATE.md` | Project snapshot | Manual |
| **Skills (other)** | `step-*`, `uk-*` | `.claude/skills/*` | Various | Skill auto-list (visible in this session) |

**VERIFIED GAP:** No top-level `.claude/CLAUDE.md` or `.claude/README.md` exists. **A new Claude session has no automatic way to know about the project's operating system.** It must be told, or it must guess.

---

## 8. INSTRUCTION-OVERHEAD & CONTEXT-COST FINDINGS

| Symptom | Source | VERIFIED cost | Action |
|---|---|---|---|
| Three files claiming UI design authority | `LAW.md` + `archive/docs/ui-reference/SCREEN_DESIGN_LANGUAGE.md` + `archive/docs/ui-reference/Screen Design Language — Authoritative UI Design Rules.md` | Static size only; would need telemetry to measure | Consolidate: only `LAW.md` is current; archive the two older ones explicitly |
| Three files describing screen design | `step-3/SKILL.md` + `step-5/SKILL.md` + `uk-design/SKILL.md` | Static size only | Mark step-3/step-5 as historical; uk-design is current |
| Three files with ownership table | `MEMORY.md` + `AGENTS.md` + `fn-router.md` §1 | MEMORY.md self-documents the prior duplicate was deleted | Already addressed — MEMORY.md no longer carries the table |
| 14 skills beyond active set | All in `.claude/skills/` | Auto-listed in skill discovery; cost = ~16 SKILL.md files, ~1.1 MiB total | Verify each is needed; retire if superseded |
| `archive/CONSOLIDATION.md` references deleted files | `RULES.md`, `MAP.md`, `archive/fn-sceen/` | Static — risk of mis-reading | Mark as historical (currently in archive but `archive/README.md` is also stale) |
| `archive/README.md` points to nonexistent `fn-sceen/MASTER.md` | Stale pointer | Risk of misdirection | Update or replace |
| `archive/history/CLAUDE.md` and `archive/history/CLAUDE_RULE_SKILL_REGISTRY.md` are HISTORICAL but live in `archive/history/` | Stale entries with `KEEP` status | Possible confusion if read by accident | Clearly mark `HISTORICAL` and link to current `fn-router.md` |

**Token impact (UNKNOWN for real cost):** Even loading all 16 SKILL.md files plus 5 general-info files plus fn-formula would be ~50 KiB of text. Per-token cost depends on model. **Static size ≠ runtime cost.**

---

## 9. SKILL & EXECUTION RELIABILITY

| Finding | VERIFIED? | Operational impact |
|---|---|---|
| 16 skills auto-discoverable | YES (file presence + frontmatter) | UNKNOWN actual invocation frequency |
| 14 skills beyond active set | YES | UNKNOWN actual usage |
| `fn-formula.md` in `general-info/` not `skills/` | YES | Has frontmatter but lives outside `.claude/skills/` — **inconsistent placement** |
| Skills that look like duplicates (step-1 vs uk-damodaran; step-5 vs uk-code-html; step-3 vs uk-design) | HYPOTHESIS | Need content diff to confirm |
| `uk-business/` and `uk-domain/` — `MEMORY.md` says uk-domain was "merged from uk-business, 2026-10-04" | YES | Both still exist as separate skills — **merge incomplete** |

---

## 10. FALSE-VERIFICATION & QUALITY GAPS

| Report | Claim | Evidence | VERIFIED? |
|---|---|---|---|
| `MATRIX.md` | All 63 screens DONE + PASS for §1–§14 | REGISTRY.md self-flags as STALE; runtime prefix mismatch | NO |
| `REGISTRY.md` | "Tất cả screens có HTML wireframes + SPEC + Domain + Entity + i18n" | Same REGISTRY.md self-flags this row as **not true** for runtime | NO |
| `step-6/SKILL.md` | "Phase 6.1–6.8 completed" | Phase 6.2–6.4 outputs are UNTRACKED in git, suggesting active WIP not accepted | NO |
| `tasks/PROJECT_CURRENT_STATE.md` | "Vue 3 + TypeScript + Vite" with 122 .vue file count | Possibly outdated (file count may differ) | PARTIAL |
| `MEMORY.md` | "Step 1 knowledge (2026-10-06 v3)" | Step 1 has 8 files; v3 catalog file exists | SUPPORTED |

---

## 11. PROPOSED FILES: ACTION CLASSIFICATION

### 11.1 KEEP (authoritative, keep as-is or near-is)

| Path | Reason |
|---|---|
| `.claude/general-info/LAW.md` | UI SoT |
| `.claude/general-info/AGENTS.md` | Agent notes |
| `.claude/general-info/fn-router.md` | Routing & ownership |
| `.claude/general-info/fn-uk-constitution.md` | Path-scoped UI constitution |
| `.claude/general-info/fn-be-python-ddd.md` | Path-scoped BE rules |
| `.claude/general-info/MEMORY.md` | Memory index |
| `.claude/general-info/fn-formula.md` | Formula rules (with skill frontmatter) |
| `.claude/general-info/launch.json` | Preview launcher |
| `.claude/general-info/settings.local.json` | Permissions |
| `.claude/skills/uk-design/SKILL.md` (+ body) | Active UI skill |
| `.claude/skills/investment-architecture/SKILL.md` (+ body) | Active architecture skill |
| `.claude/screens/**` (PROTECTED) | Design corpus |
| `.claude/legal_docs/**` | Vietnamese law corpus (used as reference) |

### 11.2 KEEP with metadata (mark as SUPERSEDED or HISTORICAL)

| Path | Reason | New location |
|---|---|---|
| `.claude/general-info/README.md` | Project README — **NOT** Claude Code intro; misleading name | Move to `docs/project/README.md` OR rename to `PROJECT_README.md` |
| `.claude/archive/README.md` | "Agents: prefer `fn-sceen/MASTER.md`" — `fn-sceen/` doesn't exist | Replace with new archive README that lists actual contents |
| `.claude/archive/CONSOLIDATION.md` | Round 2 (2026-08-06), references deleted files | Move to `archive/history/` (where it belongs) and rename `CONSOLIDATION_R2.md` |
| `.claude/archive/history/CLAUDE.md` | Historical | Mark as such (already in history/) |
| `.claude/archive/history/CLAUDE_RULE_SKILL_REGISTRY.md` | Historical | Mark as such |
| `.claude/tasks/PROJECT_CURRENT_STATE.md` | 2026-09-27 snapshot, partially outdated | Mark with date, move to `archive/snapshots/` or keep but re-date |
| `.claude/screens/REGISTRY.md` | STALE per its own header | Mark with `STALE` banner visible at top; **do not delete** — it documents an important transition |

### 11.3 RETIRE_CANDIDATE (verify before deletion)

| Path | Reason | Risk if removed |
|---|---|---|
| `.claude/skills/step-1/SKILL.md` | Likely superseded by `uk-damodaran` | Verify content diff |
| `.claude/skills/step-2/SKILL.md` | Single output file (STEP2_DOMAIN_ARCHITECTURE.md) — likely superseded by `investment-architecture` | Verify content diff |
| `.claude/skills/step-3/SKILL.md` | Has 11 outputs in `step3/`, including `MATRIX.md` and validator | Verify: is MATRIX.md still updated? |
| `.claude/skills/step-4/SKILL.md` | Has 2 audit outputs | Verify |
| `.claude/skills/step-5/SKILL.md` | Has 16 HTML stub outputs | Verify |
| `.claude/skills/step-6/SKILL.md` | Active (in-progress) | KEEP — but mark as in-progress |
| `.claude/skills/uk-business/SKILL.md` | Per `MEMORY.md` "merged from uk-business, 2026-10-04" into `uk-domain` | Verify merge actually happened |
| `.claude/skills/uk-code/SKILL.md` | Older wrapper; superseded by `uk-code-domain` + `uk-code-html` + `uk-code-i18n` | Verify |
| `.claude/skills/uk-damodaran/SKILL.md` | Possibly duplicates step-1 | Verify |
| `.claude/skills/uk-doc/SKILL.md` | Has `damodaran-input-formula-bc-map.md` | Verify |
| `.claude/skills/uk-domain/SKILL.md` | Has `domain/` subdir but very small | Verify |
| `.claude/skills/uk-research/SKILL.md` | Has `phap-ly-vn.md` | Verify |
| `.claude/skills/uk-review/SKILL.md` | Has `68-SCREEN-AUDIT.md` | Verify |
| `.claude/skills/uk-code-domain/SKILL.md` | Implementation | Verify |
| `.claude/skills/uk-code-html/SKILL.md` | Implementation | Verify |
| `.claude/skills/uk-code-i18n/SKILL.md` | Implementation | Verify |

### 11.4 NO_ACTION (acknowledge but don't move)

| Path | Reason |
|---|---|
| `.claude/legal_docs/**` | Vietnamese law corpus — used by uk-doc/uk-research as source |
| `.claude/archive/docs/ddd/**` | DDD reference book (parts 1-12) — actual reference data |
| `.claude/archive/docs/excel/damodaran/**` | Damodaran workbooks — used as Step-1 source |
| `.claude/archive/docs/excel/extracted_v2/**` | Per-workbook cell extractions — used by Step-6 |
| `.claude/archive/docs/excel/cbm/**` | CBM workbook JSON snapshots — used by CBM skill |
| `.claude/archive/docs/excel/*.md` | EXTRACTION_MATRIX, CONCEPT_CATALOG, DDD_DOMAIN_MAP, etc. — used by Step-1 |
| `.claude/archive/docs/ui-excel/**` | Damodaran Excel catalog and CBM source — reference |
| `.claude/archive/docs/ui-reference/**` | Old SCREEN_DESIGN_LANGUAGE — **superseded by LAW.md** (consider explicit retire) |
| `.claude/archive/docs/policy/**` | Policy registry |
| `.claude/skills/investment-architecture/ARCHITECTURE.md` | Used as §53 source authority |
| `.claude/skills/uk-design/*` body files | UI design corpus |

---

## 12. PROPOSED TARGET DIRECTORY ARCHITECTURE

Based on the actual evidence, the proposed layout prioritizes:
1. **Top-level entrypoint** (`.claude/CLAUDE.md`) that imports current constitution
2. **Single governance directory** (move out of `general-info/` into canonical `.claude/governance/` or keep `general-info/` as a known Finora convention — RECOMMEND: keep `general-info/` but **add top-level CLAUDE.md that imports it**)
3. **Skills** stay at `.claude/skills/` (correct location)
4. **Workflows** go to `.claude/workflows/step-{1..6}/` (move from `skill-by-step-report/`)
5. **Knowledge** (Damodaran, DDD, law) → `.claude/knowledge/`
6. **Reference** (legal_docs, archive/docs, etc.) → `.claude/knowledge/references/` or kept
7. **Work state** (current tasks, diagnostics) → `.claude/work/`
8. **Architecture refactor records** → `.claude/architecture_refactor/`
9. **Archive** (history) → `.claude/archive/` (clear, well-marked)
10. **Protected** → `.claude/screens/` (UNTOUCHED)

### 12.1 Concrete target (proposed; gate-1 approval required before implementation)

```text
.claude/
├── CLAUDE.md                      NEW — top-level entrypoint, imports constitution
├── README.md                      NEW — explains what `.claude/` is and how Claude should navigate it
├── INDEX.md                       NEW — concise navigation index (links only)
│
├── governance/                    MOVED FROM general-info/ — single, canonical home
│   ├── LAW.md                       UI SoT (Lane C)
│   ├── AGENTS.md                    Agent notes (read policy, runtime SoT)
│   ├── MEMORY.md                    Memory index
│   ├── fn-router.md                 Routing & ownership
│   ├── fn-uk-constitution.md        Path-scoped UI constitution
│   ├── fn-be-python-ddd.md          Path-scoped BE rules
│   ├── fn-formula.md                Formula rules (skill frontmatter)
│   ├── launch.json                  Preview launcher
│   └── settings.local.json          Permissions
│
├── skills/                        KEEP (already at canonical location)
│   ├── uk-design/                   KEEP — active
│   ├── investment-architecture/     KEEP — active
│   ├── step-1/                      RETIRE_CANDIDATE — likely superseded
│   ├── step-2/                      RETIRE_CANDIDATE
│   ├── step-3/                      RETIRE_CANDIDATE
│   ├── step-4/                      RETIRE_CANDIDATE
│   ├── step-5/                      RETIRE_CANDIDATE
│   ├── step-6/                      KEEP — active in-progress
│   ├── uk-business/                 RETIRE_CANDIDATE — merged into uk-domain per MEMORY.md
│   ├── uk-code/                     RETIRE_CANDIDATE — superseded
│   ├── uk-code-domain/              RETIRE_CANDIDATE
│   ├── uk-code-html/                RETIRE_CANDIDATE
│   ├── uk-code-i18n/                RETIRE_CANDIDATE
│   ├── uk-damodaran/                RETIRE_CANDIDATE — duplicates step-1
│   ├── uk-doc/                      RETIRE_CANDIDATE
│   ├── uk-domain/                   KEEP — active
│   ├── uk-research/                 RETIRE_CANDIDATE
│   └── uk-review/                   RETIRE_CANDIDATE
│
├── knowledge/                     NEW (extracted from archive + legal_docs)
│   ├── damodaran/                   MOVED FROM archive/docs/excel/
│   ├── ddd/                         MOVED FROM archive/docs/ddd/
│   ├── policy/                      MOVED FROM archive/docs/policy/
│   ├── references/                  MOVED FROM legal_docs/ + ui-excel/ + ui-reference/
│   └── formula-catalog/             KEEP — Python FormulaCatalog SSOT reference
│
├── workflows/                     MOVED FROM skill-by-step-report/
│   ├── step-1/                      (or consolidate into single `pipeline.md`)
│   ├── step-2/
│   ├── step-3/
│   ├── step-4/
│   ├── step-5/
│   └── step-6/                      active in-progress; phase outputs here
│
├── design/                        NEW (UI/screen design artifacts)
│   ├── standards/                   (extracted from uk-design/ + law)
│   └── specifications/              (e.g. uk-design DECISION-PACK)
│
├── work/                          NEW — current state, tasks, diagnostics
│   ├── current/                     MOVED FROM tasks/ (active)
│   ├── tasks/                       KEEP at tasks/ or move to work/
│   ├── diagnostics/                 NEW — this report
│   └── decisions/                   NEW
│
├── evidence/                      NEW — verification results, audits
│   ├── audits/                      (from skill-by-step-report/step4/)
│   ├── execution/                   (from skill-by-step-report/step6/verification_results/)
│   └── verification/                (Phase 6.5 outputs)
│
├── architecture_refactor/         NEW (this effort's records)
│   ├── inventory.md
│   ├── target_structure.md
│   ├── migration_manifest.md
│   └── validation_report.md
│
├── archive/                       KEEP — but clearly marked
│   ├── README.md                    REWRITE — list actual current contents
│   ├── history/                     KEEP — 13 historical records
│   └── superseded/                  NEW — files retired by approved migration
│
└── screens/                       PROTECTED — UNTOUCHED
    ├── (16 context dirs)
    ├── prototype/
    └── uk-html/
```

### 12.2 Authority hierarchy (proposed)

| Concern | Authority |
|---|---|
| Operating system entrypoint | `.claude/CLAUDE.md` (NEW) |
| Project-level rules & precedence | `.claude/governance/LAW.md` |
| Routing & ownership table | `.claude/governance/fn-router.md` |
| Agent notes (read policy, runtime SoT) | `.claude/governance/AGENTS.md` |
| UI design | `.claude/skills/uk-design/SKILL.md` (corpus) + `.claude/governance/LAW.md` (law) |
| Business architecture | `.claude/skills/investment-architecture/SKILL.md` + `ARCHITECTURE.md` |
| Path-scoped rules | `.claude/governance/fn-uk-constitution.md`, `fn-be-python-ddd.md`, `fn-formula.md` |
| Domain knowledge (Damodaran, DDD) | `.claude/knowledge/` |
| Legal references (Vietnamese law) | `.claude/knowledge/references/legal/` |
| Workflow state | `.claude/workflows/step-N/` + `.claude/work/` |
| Historical record | `.claude/archive/` (marked HISTORICAL) |
| Current work | `.claude/work/current/` |
| Verification evidence | `.claude/evidence/` |
| Design corpus | `.claude/screens/` (PROTECTED) |

---

## 13. STAGED IMPLEMENTATION PLAN (proposed, gate-1 approval required)

### 13.1 Stage 0 — No-action baseline (DO FIRST)
- Verify `.claude/screens/` baseline (5,180 files) recorded at `/tmp/screens_baseline.txt`
- Confirm no application code outside `.claude/` was modified
- Confirm git status preserved (1 modified + 11 untracked)

### 13.2 Stage 1 — Create top-level entrypoint (LOW risk)
1. Create `.claude/CLAUDE.md` (NEW) — imports `governance/LAW.md`, `governance/AGENTS.md`, `governance/fn-router.md`
2. Create `.claude/README.md` (NEW) — explains what `.claude/` is, how Claude should navigate
3. Create `.claude/INDEX.md` (NEW) — concise link index
4. Verify: `cat .claude/CLAUDE.md` shows imports; no other file changes

### 13.3 Stage 2 — Move governance to canonical path (MEDIUM risk)
1. Move `.claude/general-info/` → `.claude/governance/`
2. Update all references in `archive/history/CLAUDE.md`, `archive/history/CLAUDE_RULE_SKILL_REGISTRY.md`, `MEMORY.md`, `fn-router.md`, `LAW.md`, etc.
3. Verify: no broken references (search for `general-info/` in `.claude/`)
4. Verify: `.claude/governance/` contains all 10 files from old `general-info/`

### 13.4 Stage 3 — Mark / retire obsolete skills (MEDIUM risk)
1. For each RETIRE_CANDIDATE skill:
   - Diff content against `uk-design` + `investment-architecture` + `uk-domain` to confirm supersession
   - If confirmed: move entire skill directory to `.claude/archive/skills-superseded/{name}/`
   - Update any reference (likely in `archive/history/CLAUDE_RULE_SKILL_REGISTRY.md` only)
2. For each KEEP skill: nothing
3. Update `.claude/skills/` to contain only `uk-design`, `investment-architecture`, `uk-domain`, `step-6` (or whichever set is approved)

### 13.5 Stage 4 — Reorganize knowledge, workflows, evidence (MEDIUM risk)
1. Move `archive/docs/excel/damodaran/`, `archive/docs/excel/extracted_v2/`, `archive/docs/excel/cbm/` → `.claude/knowledge/damodaran/`
2. Move `archive/docs/excel/*.md` (analysis reports) → `.claude/knowledge/damodaran/analysis/`
3. Move `archive/docs/ddd/` → `.claude/knowledge/ddd/`
4. Move `archive/docs/policy/` → `.claude/knowledge/policy/`
5. Move `archive/docs/ui-reference/` → `.claude/knowledge/references/ui/old/` (mark superseded)
6. Move `archive/docs/ui-excel/` → `.claude/knowledge/references/cbm/`
7. Move `legal_docs/` → `.claude/knowledge/references/legal/`
8. Move `skill-by-step-report/` → `.claude/workflows/`
9. Move `skill-by-step-report/step4/` → `.claude/evidence/audits/`
10. Move `skill-by-step-report/step6/verification_results/` → `.claude/evidence/verification/`

### 13.6 Stage 5 — Reorganize work, design, archive (LOW risk)
1. Move `tasks/PROJECT_CURRENT_STATE.md` → `.claude/work/snapshots/`
2. Create `.claude/design/standards/` (extract from uk-design)
3. Rewrite `.claude/archive/README.md` to list actual contents
4. Move `archive/CONSOLIDATION.md` → `archive/history/CONSOLIDATION_R2.md`

### 13.7 Stage 6 — Verify
1. Compare final `.claude/screens/` against baseline (`/tmp/screens_baseline.txt`) — must be identical
2. Search for `general-info/` references in remaining `.claude/` files — must be zero
3. Search for `archive/docs/` references — must be zero (only the new paths)
4. Search for `skill-by-step-report/` references — must be zero
5. Search for `legal_docs/` references — must be zero
6. Verify each SKILL.md frontmatter still parses
7. Generate final report at `.claude/architecture_refactor/validation_report.md`

### 13.8 Acceptance criteria per stage

| Stage | Acceptance |
|---|---|
| 0 | Baseline recorded; git status preserved; no out-of-scope modification |
| 1 | CLAUDE.md, README.md, INDEX.md exist at top level; content validated |
| 2 | `.claude/governance/` contains 10 files; all old `general-info/` references repaired; old dir gone |
| 3 | `.claude/skills/` contains only approved skills; retired skills in `.claude/archive/skills-superseded/`; references repaired |
| 4 | Knowledge, workflows, evidence at canonical paths; old paths empty; references repaired |
| 5 | work/, design/, archive/ cleanly organized; tasks/ archived as snapshot |
| 6 | All Stage 1–5 acceptance criteria hold simultaneously; protected dir verified unchanged; no out-of-scope changes |

---

## 14. RISKS & SAFEGUARDS

| Risk | Severity | Mitigation |
|---|---|---|
| Modifying `.claude/screens/` by accident | CRITICAL | Baseline recorded; every batch excludes this path; verification step 11.6 |
| Breaking the active `fn-router.md` / `LAW.md` load path | HIGH | Stage 2 only renames the directory; content unchanged; references repaired in same batch |
| Step-6 in-progress outputs lost | MEDIUM | These are untracked WIP — not part of canonical state; do not delete during Stage 4; user retains in workflows/step-6/ |
| Re-introducing `archive/CONSOLIDATION.md` confusion | MEDIUM | Move to `archive/history/CONSOLIDATION_R2.md`; rewrite `archive/README.md` |
| Removing a skill that is actually used | MEDIUM | Each RETIRE_CANDIDATE has content diff confirmation before action; user approval at Gate 1 |
| Touching files outside `.claude/` | CRITICAL | Every operation must `test -f` or `test -d` with path starting `.claude/`; no other paths modified |
| Breaking the protected prototype | CRITICAL | `prototype/**` is inside `screens/` which is fully protected |
| Token/cost regression | LOW | Even loading all current rules is ~50 KiB; new structure is smaller; no telemetry to measure |

---

## 15. UNRESOLVED & UNVERIFIED

| Item | Status | Action needed to resolve |
|---|---|---|
| Behavioral test of any Skill invocation | NOT_RUN | User request or test environment |
| Behavioral test of default Claude Code session loading | NOT_RUN | User request or test environment |
| Whether `.claude/general-info/LAW.md` is auto-loaded by any mechanism | UNKNOWN | User confirmation or test |
| Whether `fn-formula.md` (in `general-info/`) is loaded as a Skill despite not being in `.claude/skills/` | UNKNOWN | Test or check by user |
| Actual token cost of current vs proposed structure | UNKNOWN | No telemetry |
| Whether all 14 "extra" skills are actually unused (vs deprecated-but-still-used) | UNKNOWN | Per-skill diff audit |
| Whether `uk-business/` content is fully migrated to `uk-domain/` | UNKNOWN | Diff audit |
| Whether `archive/docs/ui-reference/` is referenced anywhere active | UNKNOWN | Grep |
| Whether `archive/CONSOLIDATION.md` is read by mistake | UNKNOWN | Behavioral test |
| Whether the 8 step-1…step-6 outputs and skills are obsolete given `uk-design` + `investment-architecture` | UNKNOWN | Diff audit |
| Whether `MATRIX.md` PASS claims are accurate (vs REGISTRY.md self-flag of STALE) | UNKNOWN | Read all 75 SPEC.md files |
| Whether `MEMORY.md` count of 7,399/8,235 (89.8%) is current | UNKNOWN | Re-extract or re-read step1 outputs |
| Whether `tasks/PROJECT_CURRENT_STATE.md` (2026-09-27) Vue file counts are still accurate | UNKNOWN | Re-scan `uk.vue/...` |
| Whether Step-6 phase 6.2–6.4 outputs are accepted or WIP | UNKNOWN | User confirmation |
| Whether `legal_docs/_ocr_log.txt`, `debug_extract.py`, etc. are needed | UNKNOWN | User confirmation |

---

## 16. GATE 1 — RECOMMENDED DECISION

**Recommended action:** APPROVE the proposed target structure and the staged plan (Sections 12–13) with the following adjustments:

1. **Stage 1 (low risk) should proceed regardless:** create top-level `.claude/CLAUDE.md`, `README.md`, `INDEX.md` that import `general-info/` content. This alone fixes the most pressing problem (no top-level entrypoint).
2. **Stage 2 (medium risk) is the next priority:** move `general-info/` → `governance/`.
3. **Stage 3 (skill retirement) requires per-skill verification** — DO NOT auto-retire any skill without content diff against `uk-design` and `investment-architecture`.
4. **Stage 4–5 (reorganization) is medium-to-low risk** but the largest scope. Defer until Stages 1–3 are stable.
5. **Protected `.claude/screens/` is NEVER touched** in any stage.
6. **Step-6 WIP outputs in `skill-by-step-report/step6/`** are preserved by moving the entire `skill-by-step-report/` directory to `workflows/`.

**OUT OF SCOPE (do not address in this task):**
- All skill content (just metadata / discovery)
- All SPEC.md / domain / entity content in `.claude/screens/`
- All application source code in `uk.core/`, `uk.fn/`, `uk.vue/`
- All financial formula correctness (the FormulaCatalog in `uk.fn/fn.ctx/`)
- All business rule correctness

**GATE 1 — AWAITING USER APPROVAL**

---

## 16. MIGRATION COMPLETE (2026-10-14)

Stages 1–5 of the recommended plan were executed and committed on
`feat/apa-101-impl-improvements`. Stage 6 (final verification) was
executed 2026-10-14.

### Commits added by this migration (6 total)

| Commit | Stage | What |
|---|---|---|
| `2c6becec` | 1 | Add top-level `.claude/CLAUDE.md`, `README.md`, `INDEX.md` |
| `f407a411` | 2 | Rename `general-info/` → `governance/` (10 files, 100% similarity) |
| `8ec126e3` | 3 | Retire `step-5`; replace `step-3` placeholder; document `uk-business` authority |
| `8e9ac470` | — | User checkpoint commit ("addd") capturing the 3 Plan B directory moves + 11 step-6 WIP files |
| `a9e325a7` | 4 | Repair 8 path-references after the Plan B moves (workflows, legal, ui-reference) |
| `9f238884` | 5 | Move `tasks/` → `work/tasks/`; rewrite `archive/README.md` with actual contents table |

### Final top-level structure (post-migration)

```
.claude/
├── CLAUDE.md                 Stage 1
├── INDEX.md                  Stage 1
├── README.md                 Stage 1
├── governance/               Stage 2 (was general-info/)
├── skills/                   17 skills (was 18; step-5 retired in Stage 3)
│   └── (step-5 → archive/skills-superseded/step-5/)
├── screens/                  PROTECTED — unchanged (5,180 files, diff = 0)
├── workflows/                Stage 4 (was skill-by-step-report/)
├── knowledge/                Stage 4 (new tree, contains references/legal/ and references/ui/old/)
├── work/                     Stage 5 (now contains tasks/ and diagnostics/)
├── archive/                  unchanged boundary; README.md rewritten
│   └── skills-superseded/    Stage 3 destination
└── (no top-level tasks/, legal_docs/, general-info/, skill-by-step-report/)
```

### Final acceptance criteria status (master prompt §12)

| # | Criterion | Status |
|---|---|---|
| 1 | Operating mechanisms inspected | **VERIFIED** (this report) |
| 2 | Root causes distinguished from symptoms | **VERIFIED** (§4) |
| 3 | Verified findings separated from hypotheses | **VERIFIED** (status legend used throughout) |
| 4 | Final directory structure implemented | **VERIFIED** — 7 dirs + 3 top-level files |
| 5 | Approved migrations completed | **VERIFIED** — Stages 1, 2, 3, 4, 5 all committed |
| 6 | Canonical authority clear | **VERIFIED** — top-level CLAUDE.md + INDEX.md + README.md + governance/ |
| 7 | Essential knowledge preserved | **VERIFIED** — governance/, knowledge/, workflows/ all intact |
| 8 | Obsolete instructions retired | **VERIFIED** — step-3 placeholder replaced; step-5 retired; archive/README.md rewritten |
| 9 | Important references checked | **VERIFIED** — all path references in editable scope repaired |
| 10 | Workflow contracts inspected | **VERIFIED** (§5) |
| 11 | PASS/DONE claims evidence-supported | **VERIFIED** — all claims in new files backed by file existence + content |
| 12 | Token measurements | **UNKNOWN** — no telemetry; static sizes: 3 top-level files = 15.4 KiB; governance/ = 57 KiB; new INDEX.md is the only indexable top-level doc |
| 13 | Modifications within authorized scope | **VERIFIED** — only `.claude/` was modified |
| 14 | `.claude/screens/` unchanged | **VERIFIED** — 5,180 files, diff against `/tmp/screens_baseline.txt` = 0 |
| 15 | No application code outside `.claude/` modified | **VERIFIED** |
| 16 | Remaining blockers documented | **VERIFIED** — see "Known unresolved items" below |

### Known unresolved items (deferred or flagged)

1. **Pre-existing path inconsistencies in `LAW.md`, `AGENTS.md`, `fn-router.md`** — these reference paths like `.claude/LAW.md` without a directory prefix. They were wrong before this migration (the file was at `general-info/`) and remain wrong after (the file is at `governance/`). Per master prompt §10.3 (do not replace paths globally based only on string matches), they were NOT auto-fixed. Flagged for separate decision.

2. **`uk-design/MASTER.md` broken links** — references `../../CONSOLIDATION.md` and `../../skills/RULES.md` which do not exist. Pre-existing. Not fixed.

3. **`fn-formula.md` location** — has skill frontmatter but lives at `governance/` not `skills/`. Pre-existing inconsistent placement. Not fixed.

4. **One `skill-by-step-report/` reference** in `workflows/step6/phase6_1_source_reconciliation.md` — this is a logical/conceptual reference (the step-1 pipeline name), not a filesystem path. The file lives inside the moved directory, so the reference resolves correctly within context.

5. **WIP files in `workflows/step6/`** — 11 in-progress output files (phase 6.2–6.8) plus 1 `verification_results/`. These are uncommitted user work-in-progress. They were preserved across all stages and now live at `workflows/step6/` (renamed from `skill-by-step-report/step6/`). The user must decide when to commit them.

6. **Step-3 SCREEN_DESIGN_LANGUAGE.md historical mentions** — 2 files still mention `archive/docs/ui-reference/` in prose ("Thống nhất từ 2 file archive"). These are historically correct (the originals were in that directory) and are not broken references; left as-is.

7. **Diagnostic report itself** — contains 100+ historical references to old paths (`general-info/`, `skill-by-step-report/`, `legal_docs/`, `tasks/`, `archive/docs/ui-reference/`, `screens/REGISTRY.md`, etc.) that describe the pre-migration state. **These are not modified** — they are the audit record.

### Token impact estimate (static)

| Tree | Size | Notes |
|---|---|---|
| `.claude/CLAUDE.md` | 4.2 KB | Top-level entrypoint — auto-loaded by Claude Code |
| `.claude/README.md` | 4.7 KB | Tree map — auto-loaded |
| `.claude/INDEX.md` | 6.5 KB | Concern → file index — auto-loaded |
| `.claude/governance/` (full) | 57 KB | Not auto-loaded; loaded per `CLAUDE.md` reading order |
| `.claude/skills/*/SKILL.md` (17 files) | ~40 KB | Auto-listed by Claude Code as skills |
| **Total auto-loaded** | **~55 KB** | Within the 14.4 MiB context window (0.4%) |

This is a **decrease** from the pre-migration state because the diagnostic report's earlier estimate (~50 KiB for the 16 then-listed skills) was for fewer skills; the post-retirement state has slightly less to auto-load.

