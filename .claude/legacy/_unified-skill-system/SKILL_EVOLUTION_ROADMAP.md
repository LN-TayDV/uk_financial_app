# SKILL_EVOLUTION_ROADMAP.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. Operationalizes the
> continuous-improvement loop both governing proposals asked for (Audit → Analyze → Propose →
> Validate → Refactor → Re-Audit), scoped down to something that will actually run, rather than a
> permanent audit process that never terminates.

---

## 1. This is not a standing background process

Both source proposals describe an unending recursive loop with an idealized zero-defect stop
condition ("không còn Duplicate Knowledge... không còn Improvement có tác động đáng kể"). Taken
literally, that condition is never fully reachable — there is always some cosmetic improvement
available. The second proposal correctly includes its own correction for this
("Anti Over-Engineering Rule": stop when remaining changes are cosmetic, redirect effort to
product work). **This roadmap adopts the corrected version**: the loop runs on a real trigger, not
continuously, and has a genuine exit condition, not an unreachable one. See
[UNIFIED_SKILL_SYSTEM.md](UNIFIED_SKILL_SYSTEM.md) for this pass's own stop-verdict, reached using
the criteria below.

## 2. Trigger conditions for the next audit round (not a schedule)

Re-run a scoped version of this audit when — not on a timer:

1. A new top-level folder is added under `.claude/skills/` (new module, new Skill).
2. `agent-sync-and-delivery.md` §0/S1–S13 changes (governance rule itself evolved).
3. A domain-fact correction happens in a hub file (`formulas-map.md`, `product/10-*.md`,
   `00-quy-tac-bang-time-series-da-ky.md`) — trigger the S14 propagation check
   ([SKILL_STANDARD.md](SKILL_STANDARD.md) §4) immediately, not deferred to a full audit.
4. A screen/module is dissolved or renamed (the TS-dissolution class of change) — same immediate
   S14 trigger, not deferred.
5. Roughly every ~10 new screens shipped (natural batch size where drift tends to accumulate
   unnoticed, based on this pass finding staleness clustered around the CFO-07/08/09 +
   TS-dissolution + SIIF addition window).

Items 3–4 are **not** "wait for the next full audit" — they're immediate, single-fact greps,
cheap enough to do inline as part of whatever change triggered them. Items 1–2 and 5 warrant a
scoped re-audit (one layer, not all four), using the same parallel-agent method this pass used.

## 3. What "done" looks like for a scoped re-audit

Reuse [SKILL_TAXONOMY.md](SKILL_TAXONOMY.md)'s table format for just the changed layer; don't
regenerate all 10 documents from scratch each time. Update the specific sections of
[SKILL_DEPENDENCY_GRAPH.md](SKILL_DEPENDENCY_GRAPH.md), [SKILL_CAPABILITY_MAP.md](SKILL_CAPABILITY_MAP.md),
and [SKILL_TAXONOMY.md](SKILL_TAXONOMY.md) that the change touched, and append a dated entry to the
changelog below rather than rewriting the whole package.

## 4. Versioning — lightweight, tied to this package only

No repo-wide version field is being added (see [SKILL_STANDARD.md](SKILL_STANDARD.md) §1 — rejected
as premature). This package tracks its own state via the changelog table below. That is sufficient
because the package's job is to be re-run and re-diffed against reality, not to be a version-pinned
artifact other tooling depends on.

| Date | Round | Trigger | Outcome |
|---|---|---|---|
| 2026-07-21 | 1 (this pass) | User-initiated full audit (`PROPOSAL_FN-FUNC.md` "USS" mission, reinforced by CSEE/USS-FINAL follow-ups) | Full 4-way parallel audit of ~217 files + `.claude/docs/` verification. 37 shadow files deleted (user-approved). 2 files cleared for deletion, 1 directory (148 files) gated pending a diff step, 4 files ARCHIVEd, ~45 REWRITE items (mostly 2 mechanical root causes), 5 MERGE, 1 SPLIT. See [UNIFIED_SKILL_SYSTEM.md](UNIFIED_SKILL_SYSTEM.md) for the closing health scorecard and stop-verdict. |

## 5. What would make this loop worth running again vs. not

Worth running (real value, not cosmetic):
- Any of the 5 trigger conditions in §2 actually fires.
- A future contributor reports the framework actively misled them (the legacy-stack-contamination
  class of bug found this round — that's a correctness bug in guidance, not a style issue).

Not worth running (would be over-engineering per the source proposal's own rule):
- Wanting to add a `version:` field, reformat headings, or otherwise polish files that already
  passed KEEP with no functional issue.
- Re-auditing a layer that had zero REWRITE/MERGE/SPLIT/DELETE findings last round, absent a new
  trigger.
- Producing additional summary/report documents beyond this 10-file package "just in case" —
  per [SKILL_STANDARD.md](SKILL_STANDARD.md) §8, new deliverable requests should be folded into
  the existing 10, not spawn new files, unless the existing structure genuinely can't hold the new
  finding.
