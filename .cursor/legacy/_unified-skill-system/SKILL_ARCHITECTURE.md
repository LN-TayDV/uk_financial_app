# SKILL_ARCHITECTURE.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. This document does **not**
> replace `.claude/skills/agents/framework/STRUCTURE.md` — that file remains the SSOT for the
> `agents/` portable-framework layer specifically (folder map, naming conventions, copy-to-new-repo
> steps). This document extends it one level up: how the **four layers** of `.claude/skills/`
> relate to each other as a single system.

---

## 1. The four layers

```
.claude/skills/
│
├── agents/                    LAYER 1 — Governance & Process (HOW to work)
│   ├── framework/             portable, project-agnostic (discovery/process/quality/stack/templates/testing)
│   └── projects/{id}/         project-specific instance (manifest, registry, per-screen docs)
│
├── fn-sceen/                  LAYER 2 — Domain & BA Design (WHAT the product is)
│   ├── MASTER.md / ARCHITECTURE.md / PROCESS-FRAMEWORK.md   project-wide SSOT aggregators
│   ├── ba-prototype/          design method, scope gate, formula/legal catalogs
│   ├── financial-screens/     ~46-screen mock BA catalog (current design generation)
│   ├── legacy-fn-financial-analysis/   domain reference for 32 real-coded screens (older generation)
│   ├── siif-country-risk/     domain research, no screens yet
│   ├── uk-core-refactor/      technical refactor record
│   └── vue-ui-components/     Vue component/layout catalog (see Layer 4)
│
├── screen-{agent,ba,coder,discovery,review,unit-test}/   LAYER 3 — Invokable Skills (the pipeline)
│   each: one SKILL.md, thin orchestrator, phase-scoped
│
└── vue-ui-components/, fn-financial-screens/   LAYER 4 — Discoverability Stubs
    thin SKILL.md redirects that make Layer-2 content reachable via Skill() tool-matching
```

**Why four layers, not one flat list:** each layer answers a different question and is written for
a different moment in an agent's task:

| Layer | Question it answers | Read when |
|---|---|---|
| 1. Governance | "What phase am I in, what's the gate, what's forbidden?" | Every task, first |
| 2. Domain | "What does this screen/module mean, what's the legal/formula basis?" | During BA, before design decisions |
| 3. Pipeline | "What do I literally do right now?" | Invoked by name at each phase |
| 4. Stubs | (invisible — just makes Layer 2 catalogs reachable by the Skill-matching system) | Never read directly by a human |

## 2. Why Layer 4 exists (and must keep existing)

Claude Code's `Skill()` tool only discovers folders containing a `SKILL.md` with `name`/`description`
frontmatter. `fn-sceen/vue-ui-components/` and `fn-sceen/financial-screens/` have real, load-bearing
content but no frontmatter — by design, since they're not "one thing to invoke," they're reference
material consulted mid-task. The stub pattern (`vue-ui-components/SKILL.md`,
`fn-financial-screens/SKILL.md`) is the *only* mechanism that makes that content discoverable by
trigger phrase. **This is not indirection to remove — collapsing the two folders would require
moving frontmatter into a README and would break the one-folder-per-invokable-Skill convention
every other skill in the repo follows.** Confirmed in the Layer-4 audit (see
[SKILL_TAXONOMY.md](SKILL_TAXONOMY.md) §3): keep both, but tighten the stub text so it's a pure
pointer, not a partial re-explanation (current drift risk: the 2-tier model is explained in both
the stub and the target README, no single source).

## 3. The pipeline shape (Layer 3) is correct — don't restructure it

Audit confirmed: the six `screen-*` phase Skills form a real, non-duplicated pipeline
(Discovery → BA → Coder → Review → Test) with genuine handoffs and explicit "does NOT do" boundaries
cross-referencing each other. The one apparent overlap (Coder's self-check vs. Review's full
checklist) is intentional defense-in-depth, not duplication. **No merge/split of Layer 3 is
recommended.** The two REWRITE items in this layer (`screen-agent/SKILL.md`,
`fn-financial-screens/SKILL.md`) are about *internal cohesion* (each has ballooned with a large
secondary payload that isn't orchestration), not about the pipeline shape.

## 4. Layer 1 vs Layer 2 boundary — where "process" ends and "domain" begins

This boundary is basically clean and should stay where it is:

- Layer 1 (`agents/`) never contains business/financial content — it's pure process (gates, phases,
  templates, test rules).
- Layer 2 (`fn-sceen/`) never contains process/gate logic — `fn-sceen/PROCESS-FRAMEWORK.md` is
  explicitly a *cheat-sheet cache* of Layer 1, self-subordinated ("nếu conflict, framework thắng"),
  not a competing source of truth.

The one architectural risk here is **manual-sync drift**: `PROCESS-FRAMEWORK.md` duplicates Layer-1
content by hand with no enforcement that it stays in sync when Layer 1 changes. This is a process
gap (see [SKILL_STANDARD.md](SKILL_STANDARD.md) §4 sync rule), not a structural one — the boundary
itself is right, the discipline needs an S1–S13-style checklist entry added for it.

## 5. Two generations coexisting in Layer 2 (by design, not drift)

`fn-sceen/legacy-fn-financial-analysis/` (32 real-coded `fov/frp/frs/fst/fse` screens) and
`fn-sceen/financial-screens/` (46-screen mock BA catalog) are **not duplicates of each other** —
confirmed by audit. They describe two different, both-still-relevant things: code that exists today,
and a newer design generation not yet wired to real APIs. `fn-sceen/MASTER.md` §0/§13 already states
this relationship correctly. The architecture should keep both, keep the naming that marks one
"legacy" (meaning "older UI generation, still real code" — not "delete me"), and resist the urge to
force them into one folder.

## 6. What's structurally broken (not what's structurally wrong)

The architecture itself — four layers, six-phase pipeline, two-generation domain split — passed
audit with no structural redesign needed. What's broken is **execution debt inside the correct
structure**:

1. A folder reorg (`agents/framework/*.md` flat → `discovery/process/quality/stack/templates/testing/`
   subfolders) happened without a link-fixing pass, breaking nearly all internal navigation in
   `process/` and `testing/`. Mechanical fix, see [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §1.
2. A stale pre-`fn-sceen`-consolidation mirror (`.claude/docs/`, 148 files) was never actually
   deleted despite being documented as deleted. See [SKILL_CLEANUP_PLAN.md](SKILL_CLEANUP_PLAN.md) §3.
3. Several Layer-1 templates/discovery docs still describe a different (older/other-project) stack
   than the one this project actually uses, contradicting Layer-1's own `stack/uk-monorepo/*` docs.
   See [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §1.

None of these require moving files between layers or renaming folders — they require fixing content
*within* the existing, correct architecture.

## 7. Extension points for future growth

When a new product module, screen generation, or process phase is added, it should slot into the
existing four-layer shape rather than create a fifth:

- New project-agnostic process rule → `agents/framework/{process,quality,testing}/`, synced via
  S1–S13 (`agent-sync-and-delivery.md`).
- New domain/BA knowledge → `fn-sceen/` (root doc if project-wide, subfolder if module-scoped),
  cross-linked from `MASTER.md`, never a new sibling of `fn-sceen/` at `.claude/skills/` root.
- New invokable capability → a new `screen-*`-style thin `SKILL.md` **only** after proving (per
  `agent-sync-and-delivery.md` §0) that no existing Skill's prompt/rule/example can be extended —
  this governance gate is unchanged by USS, USS just makes it explicit at the architecture level too.
- New reusable component/pattern catalog → extend `fn-sceen/vue-ui-components/`, not a new catalog
  folder, unless it's a genuinely different domain (the way `siif-country-risk/` is genuinely
  different from `financial-screens/`).
