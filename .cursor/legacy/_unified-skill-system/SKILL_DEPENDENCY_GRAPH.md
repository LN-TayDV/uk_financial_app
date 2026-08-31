# SKILL_DEPENDENCY_GRAPH.md — Unified Skill System (USS)

> Part of the [Unified Skill System](UNIFIED_SKILL_SYSTEM.md) package. Shows which files depend on
> which, so a future edit or deletion can check impact before acting (feeds the safety gate in
> [SKILL_CLEANUP_PLAN.md](SKILL_CLEANUP_PLAN.md)). No circular dependency was found anywhere in the
> audit — the graph is a DAG rooted at the two entry documents.

---

## 1. Entry points (roots)

```
root CLAUDE.md ──┬─→ agents/framework/README.md   (Layer 1 gate entry)
                 ├─→ fn-sceen/MASTER.md            (Layer 2 domain entry)
                 └─→ screen-agent/SKILL.md          (Layer 3 pipeline entry, invoked by Skill())
root AGENTS.md   ──→ (mirrors CLAUDE.md's three entries, cross-tool variant)
```

Everything else in `.claude/skills/` is reachable from one of these three roots by following
`[link](path)` references — confirmed by the four audit passes, with the specific broken edges
listed in §3.

## 2. Layer 1 dependency chain (governance)

```
agents/framework/README.md
 ├─→ STRUCTURE.md
 ├─→ discovery/README.md ─→ codebase-scan-method.md ─→ stack/uk-monorepo/discovery-patterns.md
 │                                                    ─→ templates/scan-report.template.md
 ├─→ process/standard-fix-process.md  (hub — see broken-edge list, §3)
 │    ├─→ process/bareme.md
 │    ├─→ process/new-screen-bootstrap.md ─→ templates/agent.template.md, workflow*.template.md
 │    ├─→ process/task-intake.md          (candidate MERGE target — see SKILL_REFACTOR_PLAN.md)
 │    ├─→ quality/agent-sync-and-delivery.md   (governance root — S1–S13, §0)
 │    └─→ testing/*.md  (7 files, cross-linked to each other + templates/test-*.template.md)
 └─→ stack/uk-monorepo/{gradle-test-guide,uk-monorepo-api-conventions}.md
```

`quality/agent-sync-and-delivery.md` is a **second root within Layer 1** — it is not reached only
through `standard-fix-process.md`; root `CLAUDE.md`'s "Luật cứng" section links it directly, and
every S-numbered sync rule (S1–S13) points back out to files across all four layers (S2→STRUCTURE.md,
S6→the six `screen-*` Skills, S10/S13→root AGENTS.md). This makes it the closest thing the whole
library has to a single dependency hub — any change to Layer-1 rules should check this file's
S1–S13 list before considering the change complete.

## 3. Broken edges found (Layer 1)

These are edges the source files *claim* to have (via markdown link) that resolve to nothing on
disk — the systemic reorg-without-link-fix problem identified in the audit:

| From (all in `process/`) | Broken target | Root cause |
|---|---|---|
| `bareme.md`, `new-screen-bootstrap.md`, `standard-fix-process.md`, `task-intake.md` | `./README.md`, `./testing/*`, `./quality/*`, `./stack/*`, `./templates/*`, `../registry.md`, `./AGENT.md`, `./skills/*` | Written when framework was flat at `framework/*.md`; never updated after reorg into subfolders. |
| All 7 files in `testing/` | sibling files via self-referential `./testing/...` prefix | Same reorg; resolves to nonexistent `testing/testing/...`. |
| `quality/framework-evaluation.md`, `quality/global-standards-gap.md` | `./stack/`, `./templates/`, `./quality/` | Same disease. |
| `templates/skills/*.template.md` (4 files) | `../../../../../../skills/screen-*/SKILL.md` | Off-by-one — lands one directory short of `.claude/skills/`. |
| `discovery/README.md` | `scripts/scan-screen.sh` linked twice | Leftover duplicate line, not a broken path. |

**Not broken** (correctly use multi-level `../../` after the reorg): `stack/uk-monorepo/*.md`,
`quality/agent-sync-and-delivery.md`. These are the template for the fix — see
[SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §1 for the batch repair.

## 4. Layer 2 dependency chain (domain/BA)

```
fn-sceen/MASTER.md  (aggregator — links out to nearly everything below, doesn't duplicate)
 ├─→ ARCHITECTURE.md
 ├─→ PROCESS-FRAMEWORK.md  (manually-synced cache of Layer 1 — drift risk, not a broken edge)
 ├─→ ba-prototype/
 │    ├─→ 00-research-first-and-collaboration-contract.md
 │    ├─→ 00-quy-tac-danh-gia-lai-ba.md  (reassessment trigger — referenced by nearly every product/*.md)
 │    ├─→ 02-khung-thiet-ke-man-hinh-erp.md ←→ 03-phan-ra-he-sinh-thai-module.md  (mutual)
 │    ├─→ catalog/formulas-map.md  (hub — §12 process invoked from 02 §5c, referenced by legacy 06)
 │    ├─→ product/10-product-scope-boundary.md  (hub — referenced by nearly every product/*.md and ba-prototype/*.md)
 │    └─→ [BROKEN] 5 files → modules/ (see §5)
 ├─→ legacy-fn-financial-analysis/
 │    └─→ 06-doi-chieu-cong-thuc-catalog.md ←→ ba-prototype/catalog/formulas-map.md  (cross-reference, correctly both-directions)
 ├─→ financial-screens/
 │    ├─→ README.md ─→ 8 module README.md (HOME/CF/CFO/APAR/DATA/FORM/GOV/SYS) ─→ screens/{id}/SPEC.md (46 screens)
 │    ├─→ 00-quy-tac-bang-time-series-da-ky.md  (hub — referenced from every module README "Đọc trước" line)
 │    └─→ screens/_shared/app-ui.css  (hub — all 46 screens' index.html depend on it)
 ├─→ siif-country-risk/README.md  (leaf — no competing doc, self-contained)
 └─→ uk-core-refactor/  (leaf — technical record, referenced only by ARCHITECTURE.md §3)
```

## 5. Broken edges found (Layer 2)

| From | Broken target | Detail |
|---|---|---|
| `ba-prototype/README.md`, `00-tong-quan-ba.md`, `01-ross-va-kien-truc.md`, `05-huong-dan-prototype.md` (×2) | `modules/` (5 references total) | Folder does not exist under `fn-sceen/ba-prototype/` — **but does exist** at `.claude/docs/ba-prototype/modules/` (8 files: 00-home, 01-dong-tien, 03-cong-no, 04-nguon-du-lieu, 05-cfo, 06-cong-thuc, 07-cai-dat, 08-gov-explain), the stale pre-consolidation mirror. This is the one piece of that stale mirror that may contain content never actually migrated — see [SKILL_MIGRATION_PLAN.md](SKILL_MIGRATION_PLAN.md) §2 and [SKILL_CLEANUP_PLAN.md](SKILL_CLEANUP_PLAN.md) §3. |
| `financial-screens/screens/UI-PERIOD-BAR/SPEC.md`, `SET-CFO-01/SPEC.md` | `MAIN-TS-01/`, `SET-TS-02/` | Folders deleted 19/07/2026 (TS dissolved into HOME-00); links never updated. |

Additionally, **stale plain-text references** (not broken links, but factually wrong post-dissolution)
to `MAIN-TS-01/02/03`/`SET-TS-01/02` appear in 11 more files across both layers:
`00-nguyen-tac-chung.md`, `catalog/charts-timeseries.md` §3, `catalog/formulas-map.md` §11.5/§12.3,
`product/10-product-scope-boundary.md` §3.1, and 8 per-screen `SPEC.md` files in `financial-screens/`.
Same root cause everywhere: the TS→HOME-00 dissolution updated the folder structure but no
repo-wide grep sweep followed to catch every citation.

## 6. Layer 3 → Layer 2/4 dependency chain (pipeline)

```
screen-agent/SKILL.md  (entry, invoked by name)
 ├─→ agents/projects/financial-app/registry.md  (status lookup)
 ├─→ agents/framework/README.md  (gate check)
 └─→ (routes to) screen-ba → screen-coder → screen-review → screen-unit-test
      each of which links into agents/framework/{process,testing}/* and, for Coder specifically,
      into fn-financial-screens/SKILL.md, vue-ui-components/SKILL.md, and
      fn-sceen/vue-ui-components/06-program-manager-registration.md
```

No broken edges found within Layer 3 itself — all 8 `SKILL.md` files' internal links resolve. This
is the cleanest layer in the graph.

## 7. Cross-layer hub summary (highest blast-radius files)

Files with the most inbound edges — a change here should trigger the widest downstream check:

| File | Inbound refs (approx.) | Why it's a hub |
|---|---|---|
| `agents/framework/quality/agent-sync-and-delivery.md` | Cited from root CLAUDE.md, all Layer-1 process docs, user memory | Governance root — S1–S13 |
| `fn-sceen/MASTER.md` | Root CLAUDE.md, nearly every Layer-2 doc | Domain aggregator |
| `fn-sceen/ba-prototype/product/10-product-scope-boundary.md` | Nearly every `ba-prototype/product/*.md` and several `ba-prototype/*.md` | Scope-gate SSOT |
| `fn-sceen/ba-prototype/catalog/formulas-map.md` | `02-khung-thiet-ke-man-hinh-erp.md` §5c, `legacy-fn-financial-analysis/06-*.md`, multiple `financial-screens/` module docs | Formula SSOT (510 entries) |
| `financial-screens/00-quy-tac-bang-time-series-da-ky.md` | All 8 module READMEs | Time-series golden rule |
| `financial-screens/screens/_shared/app-ui.css` | All 46 screen `index.html` | Design-system lock |
| `agents/framework/STRUCTURE.md` | STRUCTURE-conformance checks across Layer 1 | Naming/folder SSOT |

## 8. No circular dependencies

Confirmed across all four audits: every file's outbound links point either laterally (siblings in
the same folder) or "up" toward a hub/root, never forming a cycle back through itself. The two
apparent bidirectional pairs (`02-khung-thiet-ke-man-hinh-erp.md ←→ 03-phan-ra-he-sinh-thai-module.md`
and `legacy-fn-financial-analysis/06-*.md ←→ ba-prototype/catalog/formulas-map.md`) are legitimate
cross-references between two peer SSOTs on different scopes (design-checklist vs. module-scope-gate;
32-screen reconciliation vs. 510-formula catalog), not a dependency cycle — neither file requires the
other to be read first.
