# Index — Where to find what

> **Resume a session:** read [`CURRENT.md`](CURRENT.md) first (where the project is +
> what's next). Then [`CLAUDE.md`](CLAUDE.md) (entrypoint) and
> [`governance/fn-router.md`](governance/fn-router.md) §1–§7 (routing/ownership).
> This index is a **file map**, not a second state record.

---

## 0. Operating system (constitution / routing / memory)

| File | Purpose | Read when |
|---|---|---|
| [`CURRENT.md`](CURRENT.md) | **Glance + resume entry** (where Finora is now, next gate) | Always first |
| [`CLAUDE.md`](CLAUDE.md) | Top-level entrypoint; scope + operating principles | Always (auto-discovered) |
| [`governance/AGENTS.md`](governance/AGENTS.md) | Read policy, runtime SoT, dev commands, hard screen-edit laws | Every task |
| [`governance/fn-router.md`](governance/fn-router.md) | Ownership table · slash→skill · lanes · conflict/precedence | Every task |
| [`governance/LAW.md`](governance/LAW.md) | UI law (Lane C — `uk.fn/**/view/**`) | Touching UI |
| [`governance/MEMORY.md`](governance/MEMORY.md) | Concerns → authoritative file (facts + evidence status) | Looking up an authority |
| [`governance/fn-uk-constitution.md`](governance/fn-uk-constitution.md) | Path-scoped UK UI constitution | Touching `uk.fn/**/view/**` |
| [`governance/fn-be-python-ddd.md`](governance/fn-be-python-ddd.md) | Path-scoped BE DDD rules | Touching `uk.core/**` or `uk.fn/fn.ctx/**` |
| [`governance/fn-formula.md`](governance/fn-formula.md) | Financial formula catalog rules | Formula / WACC / `FormulaCatalog` work |
| [`launch.json`](launch.json) | Browser preview launcher (reads `.claude/screens/prototype`) | `preview_start` |
| [`settings.local.json`](settings.local.json) | Permissions + additional dirs | Permission decisions |

> NOTE: `settings.local.json` lives at `.claude/settings.local.json` (repo-root level),
> **not** under `governance/`.

---

## 1. Active skills (`.claude/skills/`)

Claude Code auto-discovers every `SKILL.md` in `.claude/skills/`. There are **11 active
skills** (`s1`–`s15` naming; s6, s8, s14, s15 superseded → `archive/skills-superseded/`).

| Skill | Purpose | Lane |
|---|---|---|
| [`s1-documentation-research`](skills/s1-documentation-research/SKILL.md) | Documentation researcher & curator (books, Damodaran, standards) | A (research) |
| [`s2-domain-business-research`](skills/s2-domain-business-research/SKILL.md) | Research & domain-knowledge discovery (STEP-1) — evidence only, no Entity | A |
| [`s3-financial-reference-damodaran`](skills/s3-financial-reference-damodaran/SKILL.md) | Damodaran Excel → DDD domain model | A |
| [`s4-investment-architecture`](skills/s4-investment-architecture/SKILL.md) | **Business & analytics architecture SoT** (Domain→…→API→Screen Mapping) | A (authority) |
| [`s5-domain-design`](skills/s5-domain-design/SKILL.md) | BA SoT: bounded context, Entity/VO/enum, rules, use case, DTO (runs before s7) | A |
| [`s7-screen-design`](skills/s7-screen-design/SKILL.md) | Screen SPEC.md (14 sections) + HTML mock | C |
| [`s9-domain-classification`](skills/s9-domain-classification/SKILL.md) | Domain classifier (routes a screen/task to a domain + evidence) | gate |
| [`s10-implementation`](skills/s10-implementation/SKILL.md) | Code scaffolding (domain layer + UI layer); runs after s12 PASS | E |
| [`s11-i18n`](skills/s11-i18n/SKILL.md) | i18n bundle maintenance (vi.json + en.json) | E |
| [`s12-review-audit`](skills/s12-review-audit/SKILL.md) | Review/audit §36A/§36B/§36D (default read-only) | D |
| [`s13-evidence-audit`](skills/s13-evidence-audit/SKILL.md) | Evidence auditor (anti-fabrication PASS/FAIL) | D |

**Dependency chain (one screen):**
`s4 (business arch) → s5 (domain design) → s7 (SPEC + mock) → s12 (audit) → s10 (code) → s11 (i18n)`.
`s9` classifies first. `s13` verifies any driver's evidence.

> **Stale names to ignore:** `kilo-*` (s14/s15 — Kilo delegation is no longer policy),
> `uk-design` / `uk-business` / `uk-code` / `uk-classify` / `uk-damodaran` / `uk-review` /
> `uk-doc` / `step-1…6` / `investment-architecture` (bare name). They belonged to the
> pre-`s`-system and are **not on disk**. The real skills are the `s1`–`s15` set above.

---

## 2. Knowledge & references

| Directory | Content | When to read |
|---|---|---|
| [`knowledge/books/`](knowledge/books/) | Financial books (AML, Chan, Benninga, DDD, Excel, …) — read-only | Book research |
| [`knowledge/references/legal/`](knowledge/references/legal/) | Vietnamese law corpus (TT 111/2013, NĐ 91/2014, TT 133/2016, TT 65/2020, TT 99/2025, …) | Law questions |
| [`archive/docs/ddd/`](archive/docs/ddd/) | DDD book + `DDD-DECISION-FRAMEWORK.md` + reference 01–12 | DDD methodology |
| [`archive/docs/excel/`](archive/docs/excel/) | Damodaran 37 workbooks + cell-level extractions + analysis outputs | Formula/domain input |
| [`archive/docs/policy/`](archive/docs/policy/) | Policy registry + TT 91/2014 | Policy reference |
| [`screens/`](screens/) (PROTECTED) | Screen design corpus: SPEC, HTML, domain, i18n, UK-HTML patterns | Reference only — **do not modify** |

---

## 3. Workflow state & current work (the P-system)

| Path | Content |
|---|---|
| [`CURRENT.md`](CURRENT.md) | Resume entry (project-level, glance + next gate) |
| [`work/STATUS.md`](work/STATUS.md) | **Task state of record** (P1–P12 + BR-01…BR-07) |
| [`work/CHECKPOINT.md`](work/CHECKPOINT.md) | Gates + dependency-unlock view + maintenance log (defers to STATUS.md) |
| [`work/ROADMAP.md`](work/ROADMAP.md) | Dependency graph + hard gates (Q1–Q9, U1–U17) + legacy mapping |
| [`work/README.md`](work/README.md) | Workflow guide (structure, quick start, run order, boundaries) |
| [`work/tasks/`](work/tasks/) | `P*.md` (P1–P12), `BR-0*.md` (book research), `SCREEN-MASTER-TASK.md` |
| [`work/evidence/`](work/evidence/) | Per-phase evidence: `FIN-P01`, `P02`–`P10`, `PR-REVIEW`, `book-research/` |
| [`work/diagnostics/`](work/diagnostics/) | Operating-system audits + P0/P1/P2 diagnostics |
| [`work/bookresearch/`](work/bookresearch/) | Raw book text extraction (`extract/`) + Damodaran inventory |
| [`work/audit/`](work/audit/) | P2/P3 audit tooling (`domain_reality/`) |
| [`skills/s7-screen-design/scripts/`](skills/s7-screen-design/scripts/) | `validate_spec_structure.py` (§13 i18n/SPEC validator) + `gen_screenmap.py` (sinh `SCREEN_MASTER/review/screens/SCREEN_ID_MAP.md`) |

> `work/evidence/book-research/` holds the BR chain incl. `evidence-registry.md`
> (stable `evidence_id` for every book citation → domain → test link).
>
> **Two different "P4" exist** — check which one before reading evidence:
> - `work/evidence/P04-shared-component-integration.md` → P4 of the P1–P12 production chain (DONE).
> - `work/evidence/P04-screen-architecture.md` → P4 of `SCREEN-MASTER-TASK` (screen re-arch, DONE).

> **Archived pipeline:** the old `workflows/step1…step6` + `workflows/work` tree is
> historical, now at [`archive/pipelines/old-workflows/`](archive/pipelines/old-workflows/).
> Not active state.

---

## 4. What is **not** authoritative

- `archive/**` (incl. `archive/history/MASTER_TODO.md`, `SCREEN_AUDIT_MANIFEST.md`,
  `finora-progress.md`, `finora-fix-numeric.py`) — historical; reference only; never
  overrides `LAW.md` / active skills.
- `archive/pipelines/old-workflows/` (ex-`workflows/`) — superseded by the `work/` P-system.
- `screens/REGISTRY.md` — self-flags STALE; runtime registry = `programs.json` /
  ProgramsManager (see `governance/MEMORY.md`).

---

## 5. Precedence (when files disagree)

```
User message (this session)
  > governance safety + user-set boundaries
  > verified source code / runtime behavior
  > governance/fn-router.md + LAW.md (authoritative domain + UI)
  > s4 / s5 / s7 skills (design artifacts)
  > knowledge & book research (FINANCIAL_REFERENCE)
  > prototype & reference material
  > unverified assumptions
```

Full rules: `governance/fn-router.md` §7. If a conflict can't be resolved by evidence,
record it as a decision/blocker in `work/STATUS.md` — don't silently pick a side.
