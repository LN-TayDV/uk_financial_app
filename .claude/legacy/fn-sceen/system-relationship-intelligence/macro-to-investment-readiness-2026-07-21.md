# Macro-to-Investment Analytical Architecture — Readiness Assessment (2026-07-21)

> **Status:** point-in-time snapshot report, same genre as `ba-prototype/99-danh-gia-san-sang.md`
> — not a living reference doc. Answers the "SCI-3" request's Final Deliverable (15 items) and its
> core question: **is the system ready for Mock UI yet?** Produced by auditing existing content
> first (`system-relationship-intelligence/README.md` §16-§20,
> `quantitative-model-selection-framework.md`) rather than building new structures from scratch, per
> §15 "Framework First, Domain Second."

---

## 1. Current Architecture

Four layers (`_unified-skill-system/SKILL_ARCHITECTURE.md`): Governance (`agents/`) · Domain/BA
(`fn-sceen/`) · Invokable pipeline (`screen-*`) · Discoverability stubs. This package
(`system-relationship-intelligence/`) sits in the Domain layer as cross-cutting methodology,
alongside — not replacing — `ba-prototype/`'s screen-design method and `legacy-fn-financial-analysis/`'s
domain reference. No architectural change from this pass.

## 2. Macro-to-Investment Analytical Chain

Defined at `README.md` §16 as an **applied pathway** (a specific ordered walk for one analytical
question), not a new taxonomy — reuses §8's Ontology layers (`Global · Regional · Country ·
Institution · Industry · Enterprise · Project · Financial · Investment · Decision · Knowledge`,
`Project` newly added) plus the `Risk`/`Strategy` entity kinds. 13 pathway steps map to 10 existing
concepts + 1 genuinely new layer (`Project`) + 1 reused-but-newly-sequenced entity kind (`Strategy`).

## 3. Causal Map

Template at §5 (`Input→Driver→Transmission→Intermediate→Lag→Output→Decision Impact`). **5 worked
instances now exist**: Fed Rate→NPV (pre-existing), China slowdown→credit risk (new),
geopolitical tension→margin (new), plus SIIF's 5 real chains (§6 of `siif-country-risk/README.md`,
domain-validated with case studies). All macro/geopolitical instances remain template-shape or
Hypothesis-tier — none are Well-Established (honest, per §12's Causal Validation scale).

## 4. Variable Taxonomy

`README.md` §4 schema (Parent/Child/Leading-Lagging/Feedback/Risk/Decision variables, Confidence,
Time Horizon, Spatial Scope) — populated for SIIF's 29+1 variables, not yet for any
Company/Project-layer variable (those exist as formula catalog entries in `formulas-map.md` instead,
which is a different, already-mature schema — no need to duplicate it, see §9 below).

## 5. Transmission Mechanisms

3 documented instances (§3 above). Genuinely new this pass: none beyond the worked examples — the
*template* already existed.

## 6. Quantitative Model Map

`quantitative-model-selection-framework.md` §A (16 system-modeling methods) + §B (16
empirical/causal-inference methods, now including Real Options) = 32 methods cataloged. **Real
Options was the one confirmed gap** (existing simplified proxy at `MAIN-CFO-03` Tab4 vs. no
documented rigorous binomial/Black-Scholes method) — now documented as a row, not implemented.

## 7. Scenario Architecture

**New this pass** (§18): the chain-wide propagation rule (a scenario must flow through the whole
pathway, not be redefined per screen). No engine built — `MAIN-CFO-04`'s existing single-screen
what-if tab remains the only live scenario mechanism, unchanged.

## 8. Risk Architecture

Risk entity kind (pre-existing, §8) + pathway step 11 (§16). Real screens: `MAIN-CFO-02` (Altman
Z″), `SET-CFO-02` (DSCR/ICR/Debt-EBITDA covenants) — these already implement Company/Project-layer
risk. Global/Country-layer risk = SIIF's 5-layer risk taxonomy (pre-existing, mature). **Gap:** no
single Risk Architecture doc unifies the two — they're correctly separate (different layers,
different maturity) but nothing currently cross-references them. Not fixed this pass (would be a
new cross-reference addition, minor, deferred as a §13 gap-inventory item rather than done
speculatively).

## 9. Decision Traceability

**New this pass** (§20): explicit backward-trace direction (NPV↓ ← WACC↑ ← ... ← root cause), stated
as a documentation discipline for how chains should be written, explicitly **not** a UI/tool build
(per the source request's own "no Mock UI" instruction).

## 10. Knowledge Dependency Map

Already exists for the *skill-library's own files* at `_unified-skill-system/SKILL_DEPENDENCY_GRAPH.md`
— clarified this pass (via the audit) that this is a **different thing** from a financial-variable
causal-dependency map (§2-§3 above) and should not be conflated. No new artifact needed; the
distinction itself was the missing piece, now stated in the audit record.

## 11. SSOT Map

- Domain-stack/taxonomy: `README.md` §1, §8
- Theory: `theory-library.md`
- Evidence/Confidence: `evidence-and-validation-framework.md`
- Quant methods: `quantitative-model-selection-framework.md`
- Company/Project financial formulas: `ba-prototype/catalog/formulas-map.md` (510 entries — **the
  real SSOT for this layer, not this package** — §16/§17 point to it rather than duplicating it)
- Geopolitics/Country: `siif-country-risk/README.md`

No new SSOT created this pass — everything added extends one of the above.

## 12. Duplicate/Archive/Merge Report

None found or created this pass. §17's audit explicitly found **CONNECT, not MERGE**, for all
existing financial modules against the new pathway — they were already correctly non-duplicative.

## 13. Knowledge Gaps

| Gap | Type | Severity |
|---|---|---|
| LLCR absent from formula catalog | Content (BA work needed) | Real gap, project-finance completeness |
| Real Options — rigorous method undocumented (proxy only ships) | Content (methodology now written, implementation not) | Documented, not urgent |
| No screens exist for Global/Geopolitics/Country/Political-Economy/National-Competitiveness layers | **Structural — see §15 verdict** | High, blocks pathway-wide Mock UI |
| Risk Architecture not cross-referenced across layers | Documentation | Minor |
| Scenario Engine, Early Warning, Decision Traceability are design-only, no tooling | By design this pass | N/A — explicitly deferred |

## 14. Remaining Research Questions

- Is a dedicated Project-Finance screen (bundling NPV/IRR/WACC/DSCR/LLCR) worth consolidating, or
  is the current CFO-01/02/03 + 2 Setting-screen distribution fine? (BA/UX decision, not answered
  here.)
- When SIIF gets its next screen (beyond the single `MAIN-SIIF-00` hub), should it use the §16
  pathway's Country/Political-Economy steps as its screen-decomposition guide? (Plausible, not
  decided — a `product/10` scope call.)
- Should the Company/Project-layer Variable Library (§4 schema) actually be populated for the CFO
  module's formulas, or is `formulas-map.md`'s existing schema sufficient? (Leaning: sufficient,
  don't duplicate — but not conclusively settled.)

## 15. Recommended Next Phase — and the core verdict

**Is the system ready for Mock UI yet? Split answer, by pathway segment:**

- **Company / Project / Financial Model / Risk (pathway steps 8-11):** **Substantially ready —
  already built.** These aren't gaps to design, they're live screens (`MAIN-CFO-01` through `05`,
  `SET-CFO-01/02`) that already implement most of what the pathway asks for. No new Mock UI needed
  here; §17's table is the connection record.
- **Global / Geopolitics / Country / Political-Economy / National-Competitiveness (pathway steps
  1-6):** **Not ready.** Real content exists (SIIF's rigorous domain research, `theory-library.md`'s
  10 competitiveness theories) but **zero implemented screens** beyond one exploratory hub
  (`MAIN-SIIF-00`, explicitly P-Explore, not MVP). Building Mock UI for this segment now would be
  premature — the causal chains here are still template-shape/Hypothesis-tier (§3), not yet
  validated enough to justify a decision-facing screen per this project's own standing rule
  (`evidence-and-validation-framework.md` §3: don't present Hypothesis-tier claims as more certain
  than they are).
- **Industry (pathway step 7):** **Partial** — implicit in module context (CFO/CF/APAR module
  scoping) but no explicit Industry-layer analysis screen.

**If a next phase is chosen** (not decided here — this is a report, not a scope commitment): the
natural next step is *not* "build all 11 Mock UI layers" — it's **closing the two concrete content
gaps** (LLCR, and deciding whether Real Options gets a real implementation) since those are small
and bounded, and **separately, as its own scope decision**, considering whether the
Global/Geopolitics/Country segment is worth even one more real screen given it's currently
Hypothesis-tier throughout. This report does not recommend either — it names the fork clearly so
the choice is explicit rather than default.

---

## 16. Re-assessment after the "Analytical System Architecture" round (same day, second pass)

A follow-up request asked to go from Knowledge Framework to Analytical System Architecture — richer
Variable Library metadata (ID/Layer/Unit/Data Source/Role-in-chain), Relationship-Type distinctions
(Correlation vs. Causal vs. Structural vs. Conditional), 3 new KG edge types (Mitigates/Amplifies/
Validates), an explicit Uncertainty-representation taxonomy (Point Estimate/Range/Distribution/CI/
Model vs. Parameter Uncertainty) with a mandatory `UNKNOWN`/`NOT MEASURED` labeling rule, a
Threshold-type taxonomy for Early Warning Indicators, 3 more worked transmission/scenario examples,
and — the one genuinely new domain-content item — `vietnam-dependency-network.md` (Vietnam's own
dependency network across US/China/Japan/EU/Korea/ASEAN/India/Global Financial System).

**Does this change the Mock-UI-readiness verdict above? Honestly: no, not fundamentally, and that's
the correct answer, not a gap in this round's work.** The new content makes the *methodology* richer
and makes the *connection points* to existing screens more concrete (§4 of
`vietnam-dependency-network.md` explicitly cites `MAIN-CFO-02/03/04`, `SET-CFO-02` as where
Country-layer shocks land) — but the Global/Geopolitics/Country segment's core problem is unchanged:
**it is still Hypothesis-tier, still has zero real screens beyond `MAIN-SIIF-00`, and the new
Vietnam Dependency Network explicitly self-labels as needing a real dataset, case studies, and
sector granularity before it could responsibly inform a decision-facing screen** (its own §6). Doing
more methodology work does not substitute for that data/validation work — this is the same honesty
discipline the whole package enforces elsewhere (§3's Causal Validation tiers), applied to its own
progress rather than someone else's claim.

**What this round did change:** if/when the Global/Geopolitics/Country segment eventually does get
prioritized for a real screen, the design work will be faster and lower-risk — the causal chains,
variable schema, and screen-connection points are now written down, tested for internal consistency,
and cross-referenced to real CFO screens. That's real progress toward *readiness-to-build-quickly*,
which is different from *ready-to-build-now*. The verdict from §15 above stands: **Company/Project/
Financial/Risk remains ready (already built); Global/Geopolitics/Country/Political-Economy/
National-Competitiveness remains not ready, for the same reason as before** (evidence maturity, not
documentation completeness) — this round made the documentation more complete without changing the
evidence maturity, which is exactly the distinction §3's tier system exists to preserve.
