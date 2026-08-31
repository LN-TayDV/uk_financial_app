# SKILL_STANDARD.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. This document **extends**
> `agents/framework/STRUCTURE.md` (folder/naming) and `agents/framework/quality/agent-sync-and-delivery.md`
> (governance §0, S1–S13) — it does not restate them. Read those two first. This adds the
> library-wide standards that currently exist only as unstated convention (confirmed consistent by
> audit) or that the audit found genuinely missing.

---

## 1. Frontmatter — confirmed convention, no change needed

All 8 `SKILL.md` files use exactly `name` + `description`, no `version` field. This is consistent
across the whole library (verified by grep) — not an inconsistency to fix. A `version:` field was
considered and **rejected as a standalone change**: nothing currently parses or gates on it, the
six `screen-*` files already carry informal "Nhật ký" changelog tables that serve the same purpose,
and adding it in isolation would be exactly the kind of cosmetic-only change the project's own
anti-over-engineering rule says to skip. Revisit only if a future need (e.g. programmatic skill
version checks) actually requires it.

**Standard going forward:** new `SKILL.md` files use `name` + `description` only, matching the
existing 8. Do not add fields speculatively.

## 2. Comment / prose language — one real inconsistency found, now the standard

Root `CLAUDE.md`: *"Comment nghiệp vụ: theo ngôn ngữ file xung quanh (VN/JA/EN)"*. `overview.md`
agrees. **`agents/framework/quality/code-style-rules.md` line 14 says Japanese-only** — this is
stale and was never synced (an S1–S13 violation). **Standard: `code-style-rules.md` is corrected to
match CLAUDE.md's VN/JA/EN-by-surrounding-file rule; CLAUDE.md is the source of truth for this rule
going forward, `code-style-rules.md` inherits it.**

## 3. Relative-link convention — the standard that was violated, now made explicit

The audit found a systemic class of broken links, all traceable to one cause: files were moved
between folders (flat `framework/*.md` → subfoldered `discovery/process/quality/stack/testing/`)
without updating their relative links. `stack/uk-monorepo/*.md` and `agent-sync-and-delivery.md`
never broke, because they were written *after* the subfolder structure existed and used correct
`../` depth from the start. **Standard:**

- Every relative link must be resolved (not just written) before a file is considered done — i.e.
  actually follow the path from the file's real location, not assumed from its logical topic.
- When moving a file between folders, grep the repo for links *to* it and *from* it before
  considering the move complete (this is now S14 in the sync checklist, see
  [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §1 for the one-time batch fix and
  [SKILL_EVOLUTION_ROADMAP.md](SKILL_EVOLUTION_ROADMAP.md) for the recurring check).
- Cross-folder links always use explicit relative depth (`../../x`), never assume "same folder"
  even for files that feel adjacent.

## 4. Sync-on-change — extending S1–S13 with what USS found missing

`agent-sync-and-delivery.md`'s S1–S13 checklist is correct and sufficient for the screen-agent
pipeline (Layer 1 + Layer 3). The audit found one class of change it doesn't cover: **a fact fixed
in one domain SSOT (Layer 2) not propagated to every other file that cites the same fact** —
concretely, the Altman `#236`→`#256` correction (fixed in `formulas-map.md` §11.6, never
propagated to `product/16-data-lineage-and-uat.md`) and the TS-module dissolution (folders deleted,
11 files still cite them). **Addition to the sync checklist, scoped to Layer 2 domain-fact changes:**

> **S14 — Domain-fact propagation:** when a fixed numeric/legal/formula fact or a
> deleted/renamed screen changes, `grep -rn` the old value/name across `fn-sceen/` before
> considering the change done. A disclaimer banner ("this section is stale") is not a substitute
> for the actual fix — three files in this audit (`product/12,13,15`) carried banners for content
> that was never actually corrected.

## 5. "Banner-only staleness" is not an acceptable end state

Found repeatedly enough (3 files) to be worth naming as an anti-pattern: adding a disclaimer that a
section is stale, without following through on the fix, just defers the cost to the next reader
without reducing it. **Standard: a staleness banner must either (a) be resolved in the same edit
that adds it, or (b) link to a tracked follow-up (a specific file + section to fix), not stand alone
indefinitely.**

## 6. Deprecation marking — confirmed good pattern, keep using it

`TS/README.md` and `templates/test-traceability.template.md` both do this well: an explicit
`⚠️ DEPRECATED` banner, a stated reason, and a pointer to the replacement — and both were correctly
left in place (ARCHIVE/DELETE-with-confirmed-zero-dependents) rather than silently removed.
**Standard: this is the required shape for marking anything deprecated** — banner + reason +
replacement pointer, at the top of the file, before any other content.

## 7. Skill-creation governance — unchanged, restated as binding on USS itself

`agent-sync-and-delivery.md` §0's ladder (extend prompt → rule → example → workflow → skill →
merge → rename → *last resort* new skill) applies to this USS package too. The
`.claude/skills/_unified-skill-system/` folder was created as a **document package**, not a new
invokable Skill (no `SKILL.md`, not meant to be triggered) — it's meta-documentation about the
library, analogous to `agents/framework/quality/`, not a tenth Skill. If a future need arises to
make any part of it agent-invokable, §0's proof requirement applies before adding a `SKILL.md`.

## 8. Deliverable-naming discipline — the standard this package itself follows

Two separate proposal documents in this session (`PROPOSAL_FN-FUNC.md`'s "USS" mission and the
later "CSEE"/"USS-FINAL" messages) requested overlapping sets of deliverable files (10 in the first,
6 more in the second, 8 more in the third — 24 nominal file names for what is fundamentally one
audit). **Standard: when multiple deliverable requests describe the same underlying analysis under
different names, fold them into the smallest coherent set rather than creating one file per
requested name.** This package resolves all three requests into 10 files; the mapping is recorded
in [UNIFIED_SKILL_SYSTEM.md](UNIFIED_SKILL_SYSTEM.md) §"Deliverable mapping" so nothing requested is
silently dropped, just consolidated.
