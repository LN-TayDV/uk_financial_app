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

> Claude Code auto-lists every `SKILL.md` in `.claude/skills/`. After
> Batch 1 (commit `1c15163c`) all 15 active skills carry `domain:`
> and `status:` frontmatter fields. Run
> [`skills/uk-classify/SKILL.md`](skills/uk-classify/SKILL.md)
> before any domain-sensitive work.

| Skill | Domain | Status | Auto-load? |
|---|---|---|---|
| [`skills/kilo-run/SKILL.md`](skills/kilo-run/SKILL.md) | SHARED | ACTIVE | Yes (**entry point chính**) |
| [`skills/uk-design/SKILL.md`](skills/uk-design/SKILL.md) | SHARED | ACTIVE | Yes |
| [`skills/investment-architecture/SKILL.md`](skills/investment-architecture/SKILL.md) | SHARED | ACTIVE | Yes (Lane A authority — business architecture) |
| [`skills/uk-classify/SKILL.md`](skills/uk-classify/SKILL.md) | SHARED | ACTIVE | Yes (new — Batch 2) |
| [`skills/uk-business/SKILL.md`](skills/uk-business/SKILL.md) | SHARED | ACTIVE | Yes |
| [`skills/uk-review/SKILL.md`](skills/uk-review/SKILL.md) | SHARED | ACTIVE | Yes |
| [`skills/uk-code/SKILL.md`](skills/uk-code/SKILL.md) | SHARED | ACTIVE | Yes (absorbs uk-code-vue-domain + uk-code-vue-screen) |
| [`skills/uk-code-i18n/SKILL.md`](skills/uk-code-i18n/SKILL.md) | SHARED | ACTIVE | Yes |
| [`skills/uk-doc/SKILL.md`](skills/uk-doc/SKILL.md) | SHARED | ACTIVE | Yes |
| [`skills/uk-damodaran/SKILL.md`](skills/uk-damodaran/SKILL.md) | **INVESTMENT** | ACTIVE | Yes |
| `skills/step-1/` … `skills/step-3/` | SHARED | ACTIVE | Yes (legacy Step 1→3 pipeline) |
| ~~`skills/uk-code-vue-domain/`~~ | — | **ARCHIVED 2026-10-15** → `archive/skills/uk-code-vue-domain/` | No (merged into `uk-code`) |
| ~~`skills/uk-code-vue-screen/`~~ | — | **ARCHIVED 2026-10-15** → `archive/skills/uk-code-vue-screen/` | No (merged into `uk-code`) |
| ~~`skills/uk-research/`~~ | — | **ARCHIVED 2026-10-15** → `archive/skills/uk-research/` | No (functionality merged into `step-1`) |
| ~~`skills/step-6/`~~ | — | **ARCHIVED 2026-10-15** → `archive/skills/step-6/` | No (functionality moved to `uk-review`) |
| ~~`skills/step-4/`~~ | — | **ARCHIVED 2026-10-14** → `archive/skills-superseded/step-4/` | No (functionality moved to `uk-review`) |
| ~~`skills/uk-domain/`~~ | — | **SUPERSEDED 2026-10-14** → `archive/skills-superseded/uk-domain/` | No (functionality merged into `uk-business`) |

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
| [`work/tasks/`](workflows/work/tasks/) | Task descriptions, including `PROJECT_CURRENT_STATE.md` (2026-09-27 snapshot) | Active for current tasks |
| [`work/diagnostics/`](workflows/work/diagnostics/) | Claude Code operating-system audits | Active for OS-level audits |

---

## 5. Reference: which file owns what (per `fn-router.md` §1)

| Concern | Authority | Path |
|---|---|---|
| DDD knowledge/reference | `archive/docs/ddd/reference/` | — |
| DDD decisions (HOW-TO-DECIDE) | `archive/docs/ddd/DDD-DECISION-FRAMEWORK.md` | — |
| Investment domain architecture | `investment-architecture` (Lane A authority) | `skills/investment-architecture/SKILL.md` |
| Domain design artifacts | `uk-business` (sole canonical; uk-domain SUPERSEDED 2026-10-14) | `skills/uk-business/SKILL.md` |
| Implementation (code scaffolding) | `uk-code` / `uk-code-i18n` | `skills/uk-code/SKILL.md` (uk-code-vue-* merged 2026-10-15) |
| Screen/UI design & implementation | `uk-design` | `skills/uk-design/SKILL.md` |
| Continuous improvement orchestrator | `kilo-run` | `skills/kilo-run/SKILL.md` |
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
| [`work/diagnostics/claude_code_operational_diagnostic.md`](workflows/work/diagnostics/claude_code_operational_diagnostic.md) | DONE (2026-10-14) | Operating-system migration audit (Stages 1–6 all committed; protected dir verified unchanged) |
| [`work/diagnostics/vuejs_skill_restructuring_diagnostic.md`](workflows/work/diagnostics/vuejs_skill_restructuring_diagnostic.md) | DONE (2026-10-14) — implementation in progress | Skill restructuring diagnostic for Vue.js + Domain A/B separation. Batches 1-2 of 5 done. |

---

## 8. Domain classification (`uk-classify`)

> **Run [`skills/uk-classify/SKILL.md`](skills/uk-classify/SKILL.md)
> before any domain-sensitive execution** (uk-design, uk-code-\*,
> uk-review). The classifier is the front gate that routes work
> to the correct domain.

### 8.1 Investment Portfolio Management (Domain A)

| BC | Screens | Evidence |
|---|---|---|
| `PFL` (Portfolio) | 2 (001–002) | "Danh mục đầu tư" (portfolio) |
| `SEC` (Securities) | 3 (001–003) | "Chứng khoán", "Watchlist" |
| `ORD` (Orders) | 2 (001–002) | "Danh sách lệnh", "Chi tiết lệnh" (trading) |

**Total: 7 screens.** Domain-specific skills: `uk-damodaran` (the
only skill currently marked `domain: INVESTMENT`).

### 8.2 Corporate Financial Management (Domain B)

| BC | Screens | Evidence |
|---|---|---|
| `APA` (Accounts Payable/Receivable) | 5 (001–003, 101, 102) | "Phải thu", "Phải trả", "Đối soát Thu" |
| `TAX` (Tax) | 2 (001–002) | "Quản lý thuế", "Báo cáo thuế" |
| `CFN` (Consolidation/Financial) | 6 (001–006) | "DuPont", "Z-Score", "Sức khỏe Tài chính" |

**Total: 13 screens.** No skill currently marked `domain: CORPORATE`
(gap identified in the diagnostic).

### 8.3 Cross-domain (BCs needing per-screen inspection)

| BC | Screens | Why CHECK |
|---|---|---|
| `TSX` (Transactions) | 5 | Trading (investment) vs cash transactions (corporate) — depends on screen |
| `ACC` (Accounts) | 6 | AR (corporate) vs investment accounts (investment) — depends on screen |
| `CAS` (Cash) | 5 | Portfolio cash (investment) vs corporate cash (corporate) — depends on screen |
| `ANL` (Analytics) | 2 | Domain-agnostic label; check actual metric |

**Total: 18 screens.** `uk-classify` returns `CHECK` for these
BC-level queries; per-screen `SPEC.md` inspection is required.

### 8.4 Shared technical (cross-cutting)

| BC | Screens | Purpose |
|---|---|---|
| `DAT` (Date/Period) | 9 | Period selection, date filters |
| `FRM` (Formula) | 4 | Formula catalog |
| `SYS` (System) | 7 | System admin |
| `UID` (User) | 2 | User ID / auth |
| `GOV` (Governance) | 1 | Governance |
| `HOM` (Home) | 1 | Dashboard home |
| `SET` (Settings) | 1 | Settings |

**Total: 25 screens.** `domain: SHARED` skills (12 of 15 active
skills) cover these.
