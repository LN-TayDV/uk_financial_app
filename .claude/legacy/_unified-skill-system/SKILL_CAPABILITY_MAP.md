# SKILL_CAPABILITY_MAP.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. For each top-level unit in
> `.claude/skills/`: what capability it gives an agent, and what capability is **lost** if it were
> removed. This is the Decision-Intelligence / Mission-Alignment check — every unit must justify
> its own existence in terms of a capability the system would otherwise lack.

---

| Unit | Capability it contributes | If removed, the system loses… | Mission-aligned? |
|---|---|---|---|
| `agents/framework/{discovery,process}/` | Turns an unregistered/unclear screen task into a gated, phase-sequenced task | The ability to safely bootstrap work on a screen that isn't `ready` yet — agents would either refuse ambiguous tasks or guess at scope | Yes — this is the mechanism that makes "surgical fix only" enforceable at all |
| `agents/framework/quality/agent-sync-and-delivery.md` | The only enforcement mechanism against skill sprawl (§0) and rule/doc drift (S1–S13) | Nothing would stop exactly the kind of duplication this USS pass just cleaned up (37 shadow files) from recurring | Yes — directly prevents the failure mode both USS proposals were written to fix |
| `agents/framework/quality/code-style-rules.md` | Single place Coder-phase style rules live | Style decisions would be re-litigated per screen instead of inherited | Yes, but currently REWRITE (stale Japanese-only rule) — capability is real, content is wrong |
| `agents/framework/quality/{framework-evaluation,global-standards-gap}.md` | Historical evidence for why the framework has the shape it does | A "why did we add this" record for two 2026-06 decisions | Marginal — ARCHIVE not DELETE: real historical value, zero forward-acting rule content |
| `agents/framework/stack/uk-monorepo/*.md` | Ground truth for what the actual codebase looks like (paths, layers, gradle commands) | Every other doc that assumes "the real stack" (templates, discovery) would have no anchor to check against | Yes — this is the one place the framework's self-description is verified against reality |
| `agents/framework/templates/*.md` | Turns "start a new screen doc" from a blank page into a fill-in-the-blanks scaffold | New screens would each invent their own doc shape, breaking the barem's consistency guarantee | Yes in principle; several are currently REWRITE (legacy paths) — capability is real, content needs a stack-accuracy pass |
| `agents/framework/testing/*.md` | Encodes "don't write Java tests until Phase 4, map every test to a TM-ID, don't patch tests to force-pass" | The single biggest defense against fake-green test suites — an explicit standing project concern | Yes — highest-value rule cluster in Layer 1 |
| `agents/projects/financial-app/{manifest.yaml,overview.md,registry.md}` | The only place "what screens exist and what state are they in" is queried from | Every phase (Discovery through Test) would have no authoritative status lookup | Yes — central lookup, zero redundancy |
| `agents/projects/financial-app/screens/{id}/` | Per-screen memory: what was decided, what's locked, what was tested | Re-discovery cost on every touch of an already-`ready` screen | Yes |
| `fn-sceen/MASTER.md` + `ARCHITECTURE.md` | One-stop project/domain orientation without re-deriving it from 217 files each time | Every task would need to re-explore the domain from scratch — this is exactly the "tránh dò lại từ đầu" (avoid re-discovery) goal CLAUDE.md states explicitly | Yes — directly named in root CLAUDE.md as the reason this file exists |
| `fn-sceen/ba-prototype/` | The mandatory design method (BA+CFO+ERP-designer checklist), scope gate, formula/legal catalogs | No repeatable, auditable way to decide "is this screen in scope, is this KPI legally correct" — decisions would be ad hoc | Yes — this is the actual "Decision Intelligence" layer the USS-FINAL prompt asks each skill to justify itself against |
| `fn-sceen/financial-screens/` | The concrete 46-screen mock catalog + its own bug-fix audit trail (`_GAP-REVIEW.md`) | The only artifact a stakeholder can actually look at; losing it loses the product itself, not just documentation | Yes — this *is* the current deliverable, not meta-documentation about one |
| `fn-sceen/legacy-fn-financial-analysis/` | Domain reference (18+6 legal docs, 510-formula reconciliation) for the 32 screens that are real, shipped code | Anyone maintaining `fov/frp/frs/fst/fse` screens would have no legal/formula grounding for changes | Yes — "legacy" here means "older UI generation, still live code," not dead weight |
| `fn-sceen/siif-country-risk/` | Domain research for a module with no screens yet | Future SIIF work would start from zero instead of an already-rigorous research base | Yes, contingent — value is real but latent until a screen exists; correctly not over-built with process scaffolding it doesn't need yet |
| `fn-sceen/uk-core-refactor/` | Record of *why* the current BE architecture looks the way it does (P1–P10) | `ARCHITECTURE.md` §3's summary table would be unsourced claims instead of a traceable record | Yes, minor — P1-baseline.md specifically contributes nothing (never executed) |
| `fn-sceen/vue-ui-components/` | Component/layout reuse catalog — the single biggest lever against inconsistent, reinvented FE code | Every new screen would risk creating a slightly-different button/dialog/grid instead of reusing the canon | Yes — explicitly enforced ("luôn dùng lại, không tạo mới") from root CLAUDE.md |
| `screen-discovery/SKILL.md` | Gate: don't let BA/Coder start on an unscanned screen | Phase 0 would either be skipped or done inconsistently per-agent | Yes |
| `screen-ba/SKILL.md` | Gate: don't let code start before a user-approved BA doc exists | This is the literal hard rule "cấm code trước khi user xác nhận BA OK" — removing it removes the enforcement, not just the convenience | Yes — highest-stakes Skill in the repo |
| `screen-coder/SKILL.md` | Surgical-diff discipline + risk-matrix/coder-map lookup before touching code | "Sửa surgical" would be a stated rule with no operational checklist behind it | Yes |
| `screen-review/SKILL.md` | Independent-pass verification before Test | The gap between "Coder thinks it's done" and "it's actually ready for Test" | Yes |
| `screen-unit-test/SKILL.md` | TM-ID traceable, minimal, non-gamed test generation | Same fake-green-suite risk as `testing/*.md` above, at the execution layer | Yes |
| `screen-agent/SKILL.md` | Single entry point that routes a raw task into the right phase | An agent would need to know the whole pipeline shape by memory instead of asking one Skill | Yes, though currently overloaded with a dev-ops cheatsheet that dilutes this specific capability (SPLIT candidate) |
| `fn-financial-screens/SKILL.md`, `vue-ui-components/SKILL.md` (stubs) | Makes Layer-2 catalogs reachable by the `Skill()` trigger-matching system at all | Two large, high-value catalogs (component library, financial-screens design) would become effectively invisible to trigger-based discovery | Yes — see [SKILL_ARCHITECTURE.md](SKILL_ARCHITECTURE.md) §2 |

---

## Capability gaps (things no current skill covers)

Two gaps surfaced during the audit that aren't a duplication/drift problem but an absence:

1. **No enforced sync mechanism for `fn-sceen/PROCESS-FRAMEWORK.md`.** It's a manually-copied cache
   of Layer 1 with no S1–S13-style checklist entry ensuring it's updated when Layer 1 changes. Not
   urgent (low change frequency), but it's the one place drift could silently reappear.
2. **No repo-wide "stale reference sweep" step.** The TS-dissolution and Altman-#236→#256 cases show
   the same fixed fact isn't propagated to every file that cites it, and nothing currently catches
   this except a full manual audit like this one. See [SKILL_EVOLUTION_ROADMAP.md](SKILL_EVOLUTION_ROADMAP.md)
   for a proposed lightweight recurring check rather than a new heavyweight process doc.

No skill or folder was found to have **zero** justifying capability — every unit in the table above
maps to something the system would concretely lose. This directly answers the USS-FINAL "Decision
Intelligence" check: nothing in the current library exists "only because of history" with no live
Mission Alignment.
