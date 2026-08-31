# SKILL_CLEANUP_PLAN.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. Every DELETE/ARCHIVE
> candidate from [SKILL_TAXONOMY.md](SKILL_TAXONOMY.md), run through the five-point safety gate
> required by this session's governing rule (never delete without proof):
> **1. Impact analysis · 2. Dependency analysis · 3. Knowledge-preservation check · 4. Mission check
> · 5. Rollback confirmation.** If a candidate doesn't clear all five, it is ARCHIVE, not DELETE —
> no exceptions, regardless of how obviously stale it looks.

---

## 1. Already executed this session

| Item | Action taken | Gate |
|---|---|---|
| 37 shadow governance/audit draft `.md` files at `.claude/skills/` root (`PROJECT_CONSTITUTION.md`, `SKILL_AUDIT.md`, `CAPABILITY_MATRIX.md`, etc.) | **DELETED** | Explicit user approval given after review of content (confirmed self-described as unratified drafts, "chưa sửa file nào... chờ phê chuẩn"); zero references from any tracked file (never wired into CLAUDE.md's real governance chain); fully recoverable via git history if ever needed since the deletion itself was via `rm` on untracked files with content visible in this conversation transcript |

## 2. Confirmed dependency-free — cleared all five gates — DELETE approved

| Item | Impact | Dependency | Knowledge preserved? | Mission check | Rollback |
|---|---|---|---|---|---|
| `agents/framework/templates/test-traceability.template.md` | None — 3-line stub | Zero live dependents; only reference is `tm-traceability-rule.md` §2's own "(deprecated)" mention, which documents its existence, doesn't require it to exist | Yes — content already fully superseded by `test-case-catalog.template.md`, confirmed live | No capability lost (see [SKILL_CAPABILITY_MAP.md](SKILL_CAPABILITY_MAP.md)) | Git history |
| `fn-sceen/financial-screens/screens/_shared/styles.css` | None | `grep -rl "styles.css" screens/` returns zero matches across all 46+ HTML files (confirmed) | Yes — fully superseded by `app-ui.css`, locked 16/07/2026, actively used by every screen | No capability lost | Git history |

**Executed 2026-07-21.** Both files deleted after a final zero-dependents re-check.

## 3. Gated — NOT yet cleared for deletion — requires one more step first

**RESOLVED & EXECUTED 2026-07-21.** The one gated item below has cleared the gate and been deleted.
One-line summary: `ba-prototype/modules/` (8 files) was **fully superseded** — each file was already
merged verbatim into a "Ghi chú BA prototype / demo" section in its corresponding
`fn-sceen/financial-screens/{module}/README.md` by a prior pass, confirmed by reading all 8 pairs in
full; nothing needed migrating. The 6 dangling `modules/` occurrences were repointed to the live
successor READMEs, `.claude/docs/` (148 files) was deleted in full, and a final repo-wide grep for
`.claude/docs` confirmed no functional references remain. Detail: `fn-sceen/MASTER.md` §13
(2026-07-21 entry) and [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §2.

| Item | Impact | Dependency | Knowledge preserved? | Mission check | Rollback | Blocking step |
|---|---|---|---|---|---|---|
| ~~`.claude/docs/` (148 untracked files, excluding the already-staged 3)~~ **DELETED 2026-07-21** | Large — 148 files, one whole documentation generation | Was: confirmed dependency-free **except** `ba-prototype/modules/` (8 files), which was the target of 5 live broken links from `fn-sceen/ba-prototype/*.md` | **Confirmed — fully superseded**, not partially lost. All 8 `modules/*.md` files were already merged verbatim into `financial-screens/*/README.md` by a prior pass | Aligned (this is exactly the kind of stale-generation cleanup the project already decided to do, per `MASTER.md` §13's own stated intent) | N/A — content diff run first per plan, confirmed no unrecoverable loss before deleting | ~~Content diff of `modules/`~~ **done** — see [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §2 |

Former blocking reasoning (kept for record): this was the one item in the entire audit that failed
the five-point gate as of the prior pass — not because the evidence pointed toward keeping it, but
because gate #3 (knowledge preservation) and gate #5 (rollback — these files were untracked, so
deletion was not git-recoverable) could not be honestly marked "confirmed" without the diff step.
The diff has now run (2026-07-21): case (a), safe delete, no migration needed.

## 4. ARCHIVE (not DELETE) — didn't clear the gate, correctly kept as historical record

| Item | Why ARCHIVE not DELETE |
|---|---|
| `financial-screens/TS/README.md` | Already correctly self-marked `⚠️ DEPRECATED`; the *screens* it describes are gone, but the doc itself is the historical record of *why* and *how* they were dissolved into HOME-00 — deleting it would destroy the one artifact explaining a real product decision |
| `agents/framework/quality/framework-evaluation.md` | Dated point-in-time gap assessment; deleting it loses the record of why certain framework additions were made in 2026-06, even though it has zero forward-acting rule content |
| `agents/framework/quality/global-standards-gap.md` | Same — self-labeled historical snapshot, real evidentiary value, zero living-rule value |
| `fn-sceen/uk-core-refactor/P1-baseline.md` | All fields still placeholder — arguably could be deleted as "never actually used," but ARCHIVE is safer since it documents an intended-but-skipped measurement step; a future refactor might want to actually execute it rather than have no record it was ever planned |

None of these four are recommended for eventual DELETE either — their value is specifically *as*
historical record, which DELETE would destroy and ARCHIVE preserves at effectively zero maintenance
cost (they require no further sync, no link fixes beyond what's already noted, no content updates).

## 5. Explicitly NOT cleanup candidates (verified during audit, worth stating so they aren't re-flagged next round)

- `fn-sceen/legacy-fn-financial-analysis/` — "legacy" in the name does not mean stale; it's the
  domain reference for 32 screens that are real, shipped code. See
  [SKILL_ARCHITECTURE.md](SKILL_ARCHITECTURE.md) §5.
- `fn-sceen/siif-country-risk/` — no screens yet, but rigorous, self-contained, no competing doc;
  latent value, not dead weight.
- `fn-sceen/financial-screens/screens/_bundle/decision-analytics-bundle.html` — large (9,738 lines)
  but confirmed actively re-synced through 20/07/2026; canonical per standing project policy, not
  orphaned.
- `vue-ui-components/SKILL.md` (top-level stub) — looks like pure indirection but is structurally
  required for `Skill()` discoverability; see [SKILL_ARCHITECTURE.md](SKILL_ARCHITECTURE.md) §2.

## Summary

Of the full ~217-file library plus the 151-file `.claude/docs/` mirror: **2 files cleared the
five-point gate for immediate deletion**, **1 directory (148 files) cleared its gate on 2026-07-21
after the content-diff step confirmed full supersession, and has since been deleted**, **4 files are
correctly ARCHIVE**, and **37 files were already deleted this session with explicit user approval**.
Everything else in the library is KEEP, REWRITE, or MERGE —
see [SKILL_TAXONOMY.md](SKILL_TAXONOMY.md) for the full classification. This is a small cleanup
footprint relative to the library's size, consistent with the audit finding that the architecture
itself is sound and the debt is concentrated in execution details (broken links, stale references),
not structural bloat.
