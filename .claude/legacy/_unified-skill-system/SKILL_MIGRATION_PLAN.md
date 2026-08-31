# SKILL_MIGRATION_PLAN.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. Covers the two migrations
> that are bigger than a single-file rewrite: the `agents/framework/` folder reorg that broke
> internal links (a migration that already happened but was left half-done), and the
> `.claude/docs/` → `fn-sceen/` consolidation (same situation, at a larger scale).

---

## 1. `agents/framework/` flat → subfoldered (link-fixing pass, retroactive)

**What happened:** at some point, `agents/framework/*.md` was reorganized from a flat layout into
`discovery/`, `process/`, `quality/`, `stack/`, `templates/`, `testing/` subfolders (this structure
is now correctly documented as current in `STRUCTURE.md`). The reorg moved files but never updated
their relative links — confirmed systemic across `process/` (4/4 files) and `testing/` (7/7 files),
plus 2 files in `quality/` and 4 in `templates/skills/`. See
[SKILL_DEPENDENCY_GRAPH.md](SKILL_DEPENDENCY_GRAPH.md) §3 for the exact broken-edge list.

**Migration step:** this is not a new move — it's completing the one that already happened.
Priority 0 in [SKILL_REFACTOR_PLAN.md](SKILL_REFACTOR_PLAN.md) is the fix; no files need to move
again, only their links need correcting to match where they already live. Low risk, mechanical,
verifiable by re-grep afterward.

**Lesson for future reorgs:** any future folder move in `.claude/skills/` should grep both
directions (links *into* the moved file, links *out of* it) before being considered complete — this
is now codified as sync rule S14 in [SKILL_STANDARD.md](SKILL_STANDARD.md) §3–4.

---

## 2. `.claude/docs/` → `fn-sceen/` consolidation (incomplete — this is the real migration)

**What was supposed to happen (per `fn-sceen/MASTER.md` §13, dated 15/07/2026):** the oldest
documentation generation, `.claude/docs/` (~151 files, described as "BẢN FINAL 71 màn"), was
reviewed, confirmed superseded by the newer `fn-sceen/` structure, and deleted.

**What actually happened:** only 3 loose files (`DAC-TA-CHI-TIET-TOAN-HE-THONG.md`,
`HE-THONG-PHAN-TICH-THU-GON.md`, `module-phap-ly-tuan-thu.md`) are staged for deletion in git. The
other **148 files** — `ARCHITECTURE.md`, `financial_screens_design.md`, all of `ba-prototype/`
(including a `modules/` subfolder), all of `financial-screens/`, all of `uk-core-refactor/` — remain
on disk as untracked files. `MASTER.md`'s claim that this directory "đã xoá" is currently false.

**The complication that blocks a simple delete:** `.claude/docs/ba-prototype/modules/` (8 files:
`00-home.md`, `01-dong-tien.md`, `03-cong-no.md`, `04-nguon-du-lieu.md`, `05-cfo.md`,
`06-cong-thuc.md`, `07-cai-dat.md`, `08-gov-explain.md`) has **no equivalent folder anywhere in
`fn-sceen/ba-prototype/`**. It is also the exact target of 5 broken links found in the current
`fn-sceen/ba-prototype/` docs (`README.md`, `00-tong-quan-ba.md`, `01-ross-va-kien-truc.md`,
`05-huong-dan-prototype.md` ×2). Two explanations are consistent with the evidence, and this plan
cannot determine which from documentation alone:

- **(a) Genuinely superseded:** `modules/`'s per-module content (home/cashflow/AR-AP/data/CFO/
  formula/settings/GOV) was intentionally replaced by the newer, more granular
  `fn-sceen/ba-prototype/product/{10-17}*.md` + `fn-sceen/financial-screens/{HOME,CF,APAR,DATA,
  CFO,FORM,SYS,GOV}/README.md` structure, and the 5 links pointing at `modules/` are simply leftover
  references that should be repointed or removed, not a sign of lost content.
- **(b) Partially lost:** some specific detail in `modules/*.md` was never carried into the newer
  docs and the links are pointing at something that should exist but doesn't yet.

**Required migration step (not yet executed by this pass):** a targeted content diff —
`.claude/docs/ba-prototype/modules/{05-cfo,06-cong-thuc,...}.md` against the corresponding
`fn-sceen/ba-prototype/product/*.md` and `fn-sceen/financial-screens/*/README.md` — to determine
(a) vs (b) per file. This is a judgment-requiring content comparison, not a mechanical fix, so it's
scoped here as a required next step rather than performed inline in this audit pass.

**Everything else in `.claude/docs/`** (`ARCHITECTURE.md`, `financial_screens_design.md`,
`financial-screens/`, `uk-core-refactor/`, and the rest of `ba-prototype/` excluding `modules/`) has
a direct, confirmed-current counterpart in `fn-sceen/` with no dangling references pointing at it —
safe to delete once the `modules/` question above is resolved, per the five-point gate in
[SKILL_CLEANUP_PLAN.md](SKILL_CLEANUP_PLAN.md) §3.

**Recommended sequence:**
1. Diff `modules/` (8 files) against their likely successors; for each, either confirm superseded
   (update the 5 broken links to point at the real successor section, or remove the links if the
   content was intentionally cut) or migrate the missing piece into `fn-sceen/ba-prototype/`.
2. Once `modules/` is resolved, delete `.claude/docs/` in full (148 files, one commit, not staged
   file-by-file) with the resolution documented in the commit message.
3. Update `fn-sceen/MASTER.md` §13 to reflect the actual completion date, not the 15/07/2026 date
   that turned out to describe an intention, not a completed action.

**RESOLVED 2026-07-21 — case (a), genuinely superseded.** Read all 8 `modules/*.md` files in full
against their live successors: all 8 already carried an explicit "Ghi chú BA prototype / demo"
section (with a "Nguồn gốc: `ba-prototype/modules/XX.md` (đã gộp vào đây)" byline) in the
corresponding `fn-sceen/financial-screens/{HOME,CF,APAR,DATA,CFO,FORM,SYS,GOV}/README.md` — a prior
pass had already merged the content verbatim; the `modules/` files were pure leftover duplicates.
No content was missing; nothing needed migrating. The 6 dangling `modules/` occurrences (5 real
markdown links + 1 plain-text tree-diagram mention, across `README.md` ×2, `00-tong-quan-ba.md`,
`01-ross-va-kien-truc.md`, `05-huong-dan-prototype.md` ×2) were repointed to the corresponding
`financial-screens/{module}/README.md` files. `.claude/docs/` (148 untracked files) was then deleted
in full; a final repo-wide grep for `.claude/docs` confirmed no functional references remain
(only historical prose in these USS planning docs, describing this same cleanup). See
`fn-sceen/MASTER.md` §13, 2026-07-21 entry, for the detailed record.

---

## 3. No other large-scale migrations identified

The four audit passes found no other case of "a move that was announced/assumed complete but
wasn't." The `TS/` module dissolution (§1 in [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md)
would normally live here too, but it's smaller in scope and already fully tracked as Priority 1 in
[SKILL_REFACTOR_PLAN.md](SKILL_REFACTOR_PLAN.md) — a stale-reference propagation problem, not a
file-migration problem, since the actual screen folders were correctly deleted.
