# Small-Business Microeconomics — Data Provenance (Phase 0)

**Status: RESEARCH — NO CODE.** Maps the brief's provenance taxonomy
(`USER_OBSERVED/SEED_DEMO/DERIVED/ESTIMATED/FORECAST/SCENARIO/ASSUMPTION/CONTRACTUAL`) against what
this codebase already does or would need to adopt. See
`SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` §17 for the primary citation trail; this document
expands it into a full mapping.

## What exists today — real, verified

**CBM's `AssumptionStatus`** (`view/cbm/101/a/cbm101.a.vm.ts:23`): a working three-state enum,
`'live' | 'frozen' | 'excluded'`, attached to every row of the `Assumption` type (`:25-39`), with
aggregate `counts: {total, live, frozen, excluded}` (`:45`) and a UI `FilterMode` that lets a user
view all/live/frozen assumptions (`:49`, `59`). A free-text `sourceNote` field carries a
human-readable provenance explanation: *"SET registry W11: 18 live drivers → topo DAG. Frozen =
defaults (incl. 6 Excel formulas reclass E). Teaching excluded."* (`cbm101.a.vm.ts:62-63`). This is
real, working, currently-shipping code — not aspirational documentation.

**Unlabeled SEED_DEMO data** also exists and is real: `cbm_web_service.py:54-59`'s `_SERIES:
list[dict[str, Any]] = [{"period": "2024-Q1", "revenue": 120.0, ...}, ...]` is a hardcoded Python
literal — unambiguous demo/mock data by this codebase's own terminology — but it carries **no
runtime-inspectable tag** identifying it as such; its provenance is only knowable by reading source.

**The econometrics Model Registry's `RegistryStatus`** (`model_registry.py:17-20`,
`ENABLED | CONDITIONALLY_ENABLED | REGISTRY_ONLY`) is a *different* kind of status tag —
capability-availability, not data-provenance — but structurally similar in spirit: an explicit,
queryable enum plus a mandatory human-readable reason field (`ineligibility_reason_vi`) when the
status isn't the "good" one. Worth citing as a second precedent for "make an honesty-preserving
status explicit and queryable, with a reason," even though it tags models, not data points.

## What does NOT exist — confirmed absence, not inferred

A targeted search (grep, case-insensitive) across `uk.fn/fn.web/.../view/**` and
`uk.fn/fn.ctx/**/*.py` for the literal strings `SEED_DEMO`, `USER_OBSERVED`, `DERIVED`, `ESTIMATED`
(as data-origin tags, not as ordinary English words in comments), and for a general
`sourceType`/`dataSource`/`provenance` enum construct, found **no repo-wide, reusable provenance
taxonomy**. The only real precedent is CBM-local (`live/frozen/excluded`, above), and it encodes a
different concept than the brief's taxonomy: CBM's states describe *whether an assumption is
currently driving the live model vs. parked vs. ignored*, not *where a number originally came from*
(observed vs. seeded vs. derived vs. estimated). The two concepts are related but not identical — a
"live" CBM assumption could itself be either a real observed number or a placeholder demo number; the
`live/frozen/excluded` axis doesn't capture that distinction at all.

**Conclusion: the brief's provenance taxonomy must be introduced net-new for this module.** This is
not a rediscovery of hidden infrastructure — it is confirmed absent, and the CBM/Model-Registry
precedents above should inform its *shape* (a real enum + a mandatory human-readable note field,
queryable by the UI, not hard-coded) rather than be assumed to already provide it.

## Proposed minimal taxonomy for Phase 0/A (design only, not implemented)

| Tag | Meaning | Precedent shape to follow |
|---|---|---|
| `USER_OBSERVED` | Entered by the business owner as a real, current fact (e.g. today's flour price) | New — but tag every domain-entry field the same way CBM tags every assumption row (a `provenance` field alongside `value`, per-row, not per-screen) |
| `SEED_DEMO` | Ships with the module as example/starter data, never presented as the user's real numbers | Directly modeled on `cbm_web_service.py:54-59`'s data, but **tagged this time** — the gap this taxonomy exists to close |
| `DERIVED` | Computed from other tagged values via a registered formula (e.g. contribution margin derived from price + variable cost) | Should carry a reference to *which* formula ID derived it (`FormulaCatalog` #, per Formula Model doc) — richer than CBM's plain string `sourceNote`, closer to `ModelSpec.formula_dependencies` (`model_registry.py:66`) which already does exactly this: a tuple of formula-ID strings a model depends on |
| `ESTIMATED` | A user's best guess, not measured (e.g. "about 200 customers/day") | New; UI should visually distinguish from `USER_OBSERVED` (LAW.md's unit-in-cell convention, architecture doc §19, extends naturally — the provenance tag is a per-cell decoration, not a separate column, mirroring how units live inside the cell) |
| `FORECAST` | Projected forward via a time-series/trend method | Only meaningful once real transactional history exists — see Implementation Plan's Phase H gating |
| `SCENARIO` | Output of the scenario engine (`SMALL_BUSINESS_SCENARIO_RISK_MODEL.md`) — never persisted as if it were observed | Follows `CapitalStructureScenarioResult`'s pattern of being a distinct, labeled, non-persisted result type (`capital_structure_scenario_engine.py:171-196`), never merged back into the baseline entity |
| `ASSUMPTION` | A deliberately chosen modeling input, acknowledged as such (e.g. "we assume 5% price elasticity") | Directly modeled on CBM's `Assumption` type itself (`cbm101.a.vm.ts:25-39`) — reuse the shape, not just the idea |
| `CONTRACTUAL` | Fixed by an agreement (e.g. supplier price locked for 6 months) | New; closest to `USER_OBSERVED` but with an expiry/renewal date field the others don't need |

## Implementation guidance (plan only)

- Attach the provenance tag **per value**, not per screen or per entity — CBM's own pattern already
  does this correctly (`Assumption.status` is per-row, `cbm101.a.vm.ts:35`), and the brief's richer
  taxonomy should follow the same granularity, not regress to a coarser per-screen "this whole screen
  is demo data" flag.
- Every `SEED_DEMO` value shipped with the module must be tagged as such in a way the UI can render
  distinctly (a badge/note, consistent with LAW.md's help/value conventions, architecture doc §19) —
  closing the exact gap that `cbm_web_service.py:54-59`'s untagged literal list leaves open today.
- `DERIVED` values should carry their originating `FormulaCatalog` ID (once the microeconomics
  formulas are registered per `SMALL_BUSINESS_FORMULA_MODEL.md`), giving a stronger, more precise
  provenance record than CBM's free-text `sourceNote` — an improvement on the existing precedent, not
  just a copy of it.
