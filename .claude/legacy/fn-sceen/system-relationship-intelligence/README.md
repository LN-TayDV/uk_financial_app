# System Relationship Intelligence (SR-1) — Cross-Domain Causal Design Methodology

> **Status: design methodology only, not yet applied to a domain, not retroactive.** This document
> defines *how* to describe a domain and its variables so that future domains connect to each other
> causally instead of sitting as isolated modules. It does **not** rewrite `fn-sceen/financial-screens/`,
> `legacy-fn-financial-analysis/`, or any of the ~217 files audited in
> [`_unified-skill-system/`](../../_unified-skill-system/UNIFIED_SKILL_SYSTEM.md) — that audit's
> classification stands as-is. This applies **going forward**, to new domain work, per explicit
> user decision (2026-07-21).
>
> **Scope boundary:** this is a documentation/design methodology, not a technical Knowledge Graph
> implementation (no graph database, no live data pipeline is proposed here). It gives future domain
> docs a consistent shape so that a *human or agent* reading two domain docs can see how they connect
> — the same way `fn-sceen/ba-prototype/02-khung-thiet-ke-man-hinh-erp.md` gives every screen a
> consistent design shape.

---

## 1. Core reframe

Stop treating `siif-country-risk`, `financial-screens` (corporate finance / financial statements),
a future macro/capital-markets domain, etc. as independent modules that each get analyzed in
isolation. Treat them as **layers of one system**, stacked roughly:

```
Geopolitics → Political Economy → Institutions → National Strategy → Industrial Policy
   → Competitiveness → Macroeconomics → Financial System → Capital Market
   → Corporate Finance → Business Operation → Financial Statement
   → Investment Decision → Portfolio → Risk Management
```

**Where the current repo already sits on this stack** (mapped, not redesigned):

| Layer | Existing doc | Maturity |
|---|---|---|
| Geopolitics / Political Economy / Institutions / National Strategy | `fn-sceen/siif-country-risk/README.md` | Real, rigorous — already has its own causal-chain section (§6, see below) |
| Macroeconomics / Financial System / Capital Market | *(none yet)* | Gap — no domain doc exists at this layer |
| Corporate Finance / Business Operation / Financial Statement | `fn-sceen/financial-screens/`, `fn-sceen/legacy-fn-financial-analysis/` | Real, shipped-or-designed screens |
| Investment Decision / Portfolio / Risk Management | Partially covered inside `financial-screens/CFO`, `GOV` modules; no standalone portfolio layer | Partial |

**This mapping is informational, not a backlog** — it does not mean the macro-layer gap must be
filled next. `ba-prototype/product/10-product-scope-boundary.md` remains the SSOT for what's
actually in scope to build; this document only makes the *shape* consistent for whatever domain
work happens next.

## 2. Prior art already in the repo — generalize this, don't invent from scratch

`fn-sceen/siif-country-risk/README.md` §6 ("Giai đoạn 6 — Relationship Discovery") already does
almost exactly what this methodology asks for, independently, for one domain: 5 named causal chains,
each labeled with an honesty status (🔶 hypothesis / 🔷 definitional / observed-not-inferred),
explicit leverage points, bottlenecks, and the single most important mediator variable. **This is
the reference example** — any new domain doc should look like that section, generalized to the
schema below.

## 3. Knowledge Graph schema (documentation-level, not a database)

**Node types:** Country · Institution · Industry · Enterprise · Indicator · Policy · Risk ·
Strategy · Decision.

**Edge types:** Cause · Effect · Dependency · Influence · Constraint · Feedback · Competition ·
Substitution · Complement · Transmission · **Mitigates · Amplifies · Validates** (3 types added
2026-07-21 — see §9 for definitions).

A domain doc should be explicit about which node types it introduces and which edge types connect
its nodes to nodes in *other* domain docs — not just within itself. SIIF's Chain 3 ("Địa chính trị
là bộ khuếch đại") is an example of a cross-domain edge already implicitly present: it's an
Influence/Constraint edge from the Geopolitics node type into the same domain's own Financial
node type (capital controls). A macro-layer doc, when it exists, would extend this outward — e.g.
a Transmission edge from a Macroeconomics Indicator node (policy rate) to a Capital Market node
(bond yield) to a Corporate Finance node (cost of capital in `financial-screens/CFO`).

## 4. Variable Library entry schema

Every variable in a domain doc that participates in a causal chain should carry, beyond the basics
(Meaning, Formula, Source — already standard practice per `ba-prototype/catalog/formulas-map.md`):

| Field | Purpose |
|---|---|
| Parent Variables | What this variable is derived from / driven by |
| Child Variables | What this variable drives |
| Leading / Lagging | Does it move ahead of or behind the phenomenon it signals? |
| Feedback Variables | Does downstream change loop back and affect this variable? |
| Risk Variables | What risk does this variable's movement represent or trigger? |
| Decision Variables | What decision does this variable directly inform? |
| Confidence | Validated (data-backed) / Hypothesis (literature-backed) / Definitional — **use SIIF's status-label discipline (🔶/🔷/observed), don't present hypothesis as fact** |
| Time Horizon | Over what period does the effect play out? |
| Spatial Scope | Country-level? Sector-level? Firm-level? |

SIIF's 29+1 "Variable Discovery" section (Giai đoạn 5) already has most of these fields implicitly;
formalizing them as a named schema makes the next domain doc consistent with it without having to
reverse-engineer the pattern.

**Added 2026-07-21 ("Analytical System" request):** identifiers, provenance, and role fields that
the original 9-field schema left implicit — added rather than duplicated where an existing field
already covers the concept:

| Field | Purpose | Relation to existing fields above |
|---|---|---|
| Variable ID | Stable short code for cross-referencing (e.g. `FX-RESERVE`, `WACC`) | New |
| Layer | Which §8 Ontology layer this variable belongs to | New — makes §8's layer axis explicit per-variable, not just per-entity |
| Unit / Frequency / Data Type / Data Source | Standard data-provenance fields | New — matches `formulas-map.md`'s existing practice for Company/Project-layer variables; extends the same discipline to Global/Country-layer variables |
| Historical Data Availability | How far back, how complete | New |
| Direction of Impact | Does this variable move the outcome up or down, all else equal? | New — distinct from Leading/Lagging (timing) and Confidence (certainty) |
| Role: Input / Intermediate / Output / Latent / Decision Variable | Where this variable sits in a specific causal chain (§5) | New axis — a variable can be Output in one chain and Input in the next (e.g. WACC is Output of the cost-of-capital chain, Input to the NPV chain); role is chain-relative, not a fixed property of the variable itself |
| Transformation / Aggregation Method | How raw data becomes the analysis-ready value (e.g. YoY %, 4Q moving average) | New |

"Related Variables" (a term used in the original request) is intentionally **not** added as a
separate field — it's already covered by the existing Parent/Child/Feedback Variables trio, and
"Evidence Level" is intentionally not duplicated — it's the existing Confidence field, cross-
referenced to `evidence-and-validation-framework.md` §3's tier scale.

## 5. Causal description template

For any mechanism a domain doc claims exists, state it as:

```
Input → Driver → Transmission → Intermediate Variable(s) → Lag Effect → Output → Decision Impact
```

not just "X correlates with Y." Worked example, using the prompt's own illustration (this is a
**template instance for a domain that doesn't exist in the repo yet** — macroeconomics/capital
markets — included to show the shape, not as a claim that this chain has been validated for this
project):

> **Input:** Fed policy rate change
> **Driver:** Relative yield differential
> **Transmission:** Bond yield ↑ → capital flow reallocation → exchange rate pressure
> **Intermediate variables:** Domestic money supply, bank liquidity
> **Lag effect:** Credit growth response (typically 2–4 quarters, per general macro literature —
> not project-validated)
> **Output:** Corporate profit sensitivity to financing cost
> **Decision impact:** `financial-screens/CFO` WACC/valuation screens — cost-of-capital assumption
>
> **Confidence label required:** this entire chain would need the same 🔶/🔷 honesty labeling SIIF
> uses before being presented as anything other than a template shape — no chain should be added to
> a real domain doc without doing the case-study/literature grounding SIIF §6 did.

Two more template instances (same status: shape-only, not yet validated for this project — added to
show the template applies across different trigger types, not just monetary policy):

> **China slowdown → Vietnam corporate credit risk**
> **Input:** China GDP growth deceleration
> **Driver:** Vietnam's export/commodity exposure to Chinese demand
> **Transmission:** Commodity demand ↓ → export prices ↓ → Vietnam export revenue ↓
> **Intermediate variables:** Sector-level export concentration, FX reserve buffer
> **Lag effect:** Corporate revenue impact typically lags the trade-data signal by 1–2 quarters
> **Output:** Corporate cash flow ↓ → debt service coverage ↓
> **Decision impact:** Credit-risk screening (Altman Z-Score, `MAIN-CFO-02`) and DSCR covenant
> monitoring (`SET-CFO-02`)

> **Geopolitical tension → project margin compression**
> **Input:** A specific geopolitical event (sanctions, trade restriction, regional conflict)
> **Driver:** Supply-chain dependency on the affected route/counterparty
> **Transmission:** Supply-chain disruption → input cost ↑ (or lead-time ↑) → CAPEX/OPEX ↑
> **Intermediate variables:** Substitution elasticity (can the input be resourced?), inventory buffer
> **Lag effect:** Cost pass-through to margin typically shows within 1 quarter for input-cost shocks,
> longer for CAPEX-timing shocks
> **Output:** Operating margin ↓ → free cash flow ↓
> **Decision impact:** Project-level cash-flow/NPV screens (`MAIN-CFO-03`) and the Real-Options-proxy
> decision tree on the same screen (Tab4) — this is exactly the kind of discrete strategic
> branch-point (delay/expand/abandon) that proxy exists to frame

Two more (added 2026-07-21, completing the "macro-to-finance translation layer" examples the
Analytical System request asked for — same status: template-shape, not project-validated):

> **GDP growth → revenue growth**
> **Input:** Domestic GDP growth rate
> **Driver:** Sector-level demand elasticity to GDP
> **Transmission:** Aggregate demand ↑ → market demand for the firm's output ↑ → unit volume ↑
> **Intermediate variables:** Sector cyclicality (is this a cyclical or defensive sector?), market share stability
> **Lag effect:** Revenue typically responds within 1-2 quarters of a sustained GDP trend change; a single-quarter GDP print is a weak signal alone
> **Output:** Revenue growth ↑ → operating leverage effect → EBITDA growth outpaces revenue growth (if fixed-cost base) → free cash flow ↑
> **Decision impact:** `MAIN-CFO-01`'s DuPont revenue/margin decomposition; `MAIN-CFO-04`'s DCF revenue-growth assumption

> **Commodity price → input cost → margin**
> **Input:** A key input commodity's price
> **Driver:** The firm's commodity exposure (unhedged proportion, contract structure)
> **Transmission:** Commodity price ↑ → COGS ↑ → gross margin ↓ (unless pass-through pricing exists)
> **Intermediate variables:** Pricing power (can the cost be passed to customers?), hedge ratio, contract renewal timing
> **Lag effect:** Spot-price shocks hit margin immediately for unhedged exposure; hedged/contracted exposure lags until contract renewal (could be 1-4 quarters depending on contract term)
> **Output:** Gross margin ↓ → EBITDA ↓ → working capital pressure (if input inventory financing is affected) → free cash flow ↓
> **Decision impact:** `MAIN-CFO-01` margin decomposition; working-capital screens in the `CF`/`DATA` modules

## 6. How to apply this when designing a NEW skill or domain doc

Replace "what does this skill analyze?" with:

1. Which node type(s) does this introduce, and which existing domain's node types does it connect to?
2. What's the causal chain (§5 template), with an honest confidence label per link?
3. What are this domain's leverage points, bottlenecks, and most important mediator variable
   (SIIF §6 style)?
4. What decision (per `financial-screens/` or a future portfolio/risk-management layer) does this
   variable ultimately inform?

This is a design checklist for authors of *new* domain content — it is explicitly **not** a gate
that existing content must pass, and not an instruction to retroactively add this metadata to the
217 files already classified in the USS audit.

## 8. Ontology — entity types, layers, lifecycle

A domain doc introduces entities from this shared vocabulary (don't invent parallel terms for the
same concept across domains):

**Entity kinds:** Entity · Object · Actor · Institution · Process · Event · Risk · Decision ·
Strategy · Policy · Indicator · Variable · Scenario · Shock · Feedback · Constraint · State ·
Action · Outcome.

**Layers an entity can belong to:** Global · Regional · Country · Institution · Industry ·
Enterprise · **Project** · Financial · Investment · Decision · Knowledge. (This is a classification
axis orthogonal to the domain-stack in §1 — e.g. "Central Bank" is an Institution-kind entity at the
Country layer; "WACC" is a Variable-kind entity at the Financial layer.) **`Project` added
2026-07-21** (§16) — finer-grained than `Enterprise`, needed once project-level entities (a single
investment's CAPEX/cash-flow/DSCR) are distinguished from firm-level ones (consolidated financial
statements). Note `Strategy` was already an entity *kind* (line above) before this addition — §16's
pathway step 10 reuses that existing kind at the `Decision` layer, it does not need a new layer of
its own.

For any entity introduced in a domain doc, state:

```
Entity → Attributes → Relationships (§9) → States → Lifecycle → Decision Meaning
```

`Decision Meaning` is the part most domain docs skip and shouldn't: *why does this entity's state
matter to a decision-maker*, not just what it is. SIIF's variable entries already do this implicitly
(each of the 29+1 variables ties back to one of its 5 named investor decisions) — make it explicit
for new entities rather than leaving it implied.

## 9. Relationship Model — expanded edge taxonomy and required properties

Beyond the core edge types in §3 (Cause · Effect · Dependency · Influence · Constraint · Feedback ·
Competition · Substitution · Complement · Transmission), a domain doc may need more specific edge
types: Ownership · Control · Cooperation · Trade · Capital Flow · Information Flow · Policy Flow ·
Technology Flow · Energy Flow · Supply Chain · Financial Exposure · Political Influence ·
Institutional Influence · Military Influence · Cultural Influence · Historical Dependency ·
Strategic Dependency. Only introduce the specific ones a domain actually needs — SIIF only needed a
handful of these (Influence, Constraint, Feedback, Transmission), and that's correct; this list is a
vocabulary to draw from, not a checklist every domain must populate.

**Every asserted relationship (edge) should carry, where knowable:**

| Property | SIIF §6 precedent |
|---|---|
| Direction | Every chain in SIIF §6 is written as a directional arrow chain |
| Strength | Implicit in "đòn bẩy cao nhất" (leverage-point ranking) — make explicit when known |
| Probability | Not yet used in SIIF — add when a chain has enough grounding to quantify |
| Confidence | SIIF's 🔶/🔷/observed labels — **this is the one property that's mandatory, not optional**; an edge without a confidence label should not be presented as established |
| Time Lag | SIIF Chain 4 explicitly splits a slow (structural) vs. acute (event-driven) path — this is a time-lag distinction already in practice |
| Persistence | Does the effect fade or compound? Not yet used in SIIF — flag as future refinement, not required today |
| Transmission Channel | SIIF names these explicitly (e.g. "kênh tài trợ bên ngoài" in Chain 3) |
| Evidence Level | SIIF's "giả thuyết, dựa trên literature 25+ năm" vs. "quan sát trực tiếp" distinction |

**Practical rule:** Confidence, Direction, and Transmission Channel are the three properties SIIF
already treats as mandatory in practice. Probability, Strength, Persistence are refinements to add
*only* once a chain has enough grounding to state them honestly — stating a fake-precise probability
on a hypothesis-level chain would violate the same honesty discipline SIIF's status labels exist to
protect.

**Relationship *type* distinction (added 2026-07-21) — separate from the properties table above,
this classifies *what kind* of relationship is being asserted, not its strength/confidence:**

| Type | Meaning | Do not confuse with |
|---|---|---|
| Correlation | Two variables move together; no mechanism asserted | A causal claim — see `evidence-and-validation-framework.md` §3's own rule: correlation isn't classified on the Causal Validation scale at all until a mechanism (§5) is proposed |
| Causal Relationship | A stated mechanism (§5 template) connects cause to effect | — |
| Structural Relationship | Follows from a definitional/accounting identity (e.g. SIIF Chain 5's loss = probability × severity × (1 − legal protection)) | A causal relationship — structural relationships don't need Evidence Confidence, they need the identity to be correctly specified (this is the same distinction already drawn for SIIF Chain 4's acute path and Chain 5 in the SIIF retrofit — see `siif-country-risk/README.md`'s "Definitional/Observed" rows) |
| Feedback Relationship | Downstream change loops back and affects an upstream variable (the existing Feedback edge type, §3) | A simple one-directional causal chain |
| Conditional Relationship | The relationship only holds under a stated regime (this is exactly `evidence-and-validation-framework.md` §1's Assumption Registry — a conditional relationship is a causal relationship whose Assumption Registry entry is non-trivial) | An unconditional/universal claim |
| Non-linear Relationship | Effect size changes qualitatively past a threshold (connects directly to §19's Early Warning Indicator template — a threshold is where a relationship's linear approximation stops holding) | A relationship that's merely "strong" — strength and linearity are independent properties |

**New edge types** (added to §3's Edge-type vocabulary): `Mitigates`, `Amplifies`, `Validates` — the
first two describe an edge that changes another edge's effective strength (e.g. Chain 3's
geopolitical-tension edge *amplifies* Chain 1's macro-instability edge, per SIIF §6's own
"khuếch đại" language); `Validates` describes an Evidence-kind node supporting a Causal-kind edge
(the graph-native way of representing what `evidence-and-validation-framework.md` §2's "supported by
which evidence?" question answers structurally).

## 10. National System Model — a country as a dynamic system, not an indicator table

When a domain doc characterizes a country (as SIIF does), model it as components with state, not a
flat indicator list. Illustrative component list — not a checklist every country-facing doc must
fully populate, and not a claim the repo has data for all of these:

Political System · Institution · Central Bank · Fiscal Authority · Banking System · Capital Market ·
Household · Enterprise · Industry · Trade Network · Energy System · Technology System · Education
System · Military Capability · Demographic Structure · Innovation Capacity · Infrastructure ·
Natural Resources · External Relations · Supply Chain · Knowledge Economy.

Each component, when modeled, should carry: State · Inputs · Outputs · Dependencies · Constraints ·
Risk · Decision Variables — the same shape as an entity (§8), applied at component granularity.
**SIIF today models a subset of this** (Political System, Institution, Central Bank/Fiscal via its
macro-EWS taxonomy, External Relations via geopolitics) — the rest are gaps, not defects; whether to
fill them is a `product/10` scope decision, not something this methodology mandates.
[vietnam-dependency-network.md](vietnam-dependency-network.md) (added 2026-07-21) populates the
`Trade Network`/`External Relations` components specifically, from Vietnam's own perspective as the
modeled country (inverse of SIIF's outbound-FDI framing).
[vietnam-blog-hypothesis-registry-2026-07.md](vietnam-blog-hypothesis-registry-2026-07.md) (added
2026-07) is a second, independent Hypothesis-tier source touching the same components (China
trade-dependency, institutional quality) — corroborating, not proof; see its own §10 Knowledge
Integration Map for exactly how it relates to this file.

## 11. Decision Intelligence Architecture — what a Decision entity must link to

A `Decision`-kind entity (§8) is the terminal node of a causal chain (§5's "Decision Impact" step).
When a domain doc names a decision explicitly (SIIF names 5), it should be traceable to:

Entity · Variable · Relationship · Risk · Scenario · Probability · Evidence · Assumption ·
Confidence · Trade-off · Recommendation · Alternative.

Not every decision needs all twelve populated on day one — SIIF's 5 decisions currently have Entity/
Variable/Relationship/Risk populated and Scenario/Probability/Trade-off partially populated (per its
own "Việc còn mở" section), which is an honest, acceptable maturity state, not a gap to rush-fill.

## 11b. Theory & Evidence — grounding a causal claim, not just asserting it

A causal chain (§5) and its Confidence label (§9) shouldn't be asserted from intuition alone. Two
companion files add the epistemic layer underneath:

- [theory-library.md](theory-library.md) — catalogs economic, political-economy, and
  national-competitiveness schools of thought a claim can cite as its theoretical lens (descriptive
  catalog, not a ranking of which school is "right").
- [evidence-and-validation-framework.md](evidence-and-validation-framework.md) — the Assumption
  Registry, Evidence Framework, Causal Validation tiers (replacing the informal 🔶/🔷 SIIF labels
  with a named 5-tier scale), Knowledge Conflict handling for competing theories, and a Confidence
  Scoring framework (dimensions, not a formula).

Use these when a chain needs to justify *why* it's plausible, not just state that it is.

## 12. Quantitative modeling — a selection framework, not implementation

Which class of model fits which kind of question is documented separately, since it's a reference
table rather than causal-chain content: see
[quantitative-model-selection-framework.md](quantitative-model-selection-framework.md). No model
from that framework has been implemented or is being proposed for implementation now — it exists so
that when a domain doc's causal chain matures enough to quantify (§9's Probability/Strength
properties), there's a considered starting point for *which* method fits, rather than defaulting to
whichever model the author happens to know.

## 13. Known gaps (informational — not a roadmap commitment)

Honest inventory of what this methodology doesn't yet cover, so a future pass doesn't have to
rediscover it: no domain doc exists yet at the Macroeconomics/Financial-System/Capital-Market layer
(§1); Probability/Strength/Persistence edge properties (§9) are defined but unused anywhere in the
repo; the National System Model (§10) is only partially populated by SIIF; Portfolio/Risk-Management
as a standalone layer (§1) has no dedicated doc. **None of these are being proposed for action now**
— per the confirmed scope decision, this methodology stays additive and this section is a reference
inventory, not a self-generated backlog. Whether/when to fill any of these gaps is a `product/10`
scope decision made by the user, not something this document schedules on its own.

**Added 2026-07-21 (§16-§20 audit):** **LLCR** (Loan Life Coverage Ratio) is confirmed absent from
the entire repo (`formulas-map.md`, `financial-screens/`, `legacy-fn-financial-analysis/` — zero
hits) — a genuine content gap in the Project-Finance formula set, not a documentation gap; needs a
BA pass to add the formula/legal basis, not a methodology-package edit. **Real Options as a rigorous
quant method** (binomial tree / Black-Scholes) is absent from
`quantitative-model-selection-framework.md` — only a simplified decision-tree proxy is shipped at
the screen level (`MAIN-CFO-03` Tab4); the gap is between "proxy that ships" and "rigorous method
documented," not a missing product feature. The Global/Geopolitics/Country/Political-Economy/
National-Competitiveness end of §16's pathway has essentially zero real screens (only SIIF's single
`MAIN-SIIF-00` exploratory hub) — see the readiness assessment
([macro-to-investment-readiness-2026-07-21.md](macro-to-investment-readiness-2026-07-21.md)) for the
full verdict on what this means for Mock UI readiness.

## 15. Framework First, Domain Second — the governing rule for adding any new domain

**This is the single most load-bearing rule in this package.** Before adding knowledge for a new
domain (ESG, banking, AI, logistics, geopolitics, or anything else), answer these three questions,
in order, and record the answers in the new content itself — not just think through them silently:

1. **Which existing Framework does this extend or change?** (One of: the Ontology §8, the
   Relationship Model §9, a Variable Library entry §4, the Theory Library, the Evidence & Validation
   Framework, the Research Method Library — or none, if it's genuinely new ground.)
2. **Does it duplicate a Framework that already exists?** Check the file list in this README before
   writing — a new domain almost never needs a new *ontology*, *edge-type taxonomy*, or *evidence-tier
   scale*; it needs new *instances* of the existing ones (new nodes, new theory citations, new
   causal chains).
3. **Can existing ontology, variables, causal-chain template, or evidence framework be reused
   directly?** Default answer should be yes — `siif-country-risk/` and any future domain both draw
   from the same Node/Edge types (§3), the same Variable Library schema (§4), the same causal
   template (§5), the same Theory Library and Evidence & Validation Framework. A new domain
   contributes *content* to shared structures, not a parallel structure of its own.

**Only after answering all three does new domain knowledge get added — and it gets added as new
rows/entries in the existing files this package already has, not as a new top-level document.** This
is the same discipline `_unified-skill-system/SKILL_STANDARD.md` §7 already applies to Skill
creation (`agent-sync-and-delivery.md` §0's extend-before-create ladder), now stated explicitly for
domain-knowledge additions specifically. It's also why this package is 6 files after 3 rounds of
requests naming ~30 nominal deliverables — each round's genuinely new content became new sections or
rows in an existing file (per README §14 below, and `_unified-skill-system/SKILL_STANDARD.md` §8's
deliverable-mapping precedent) rather than a new file per request. **This prevents exactly the
outcome named as the risk: a framework that grows into thousands of disconnected documents instead
of one platform that happens to have documentation.**

## 16. Macro-to-Investment Decision Pathway — an applied walk, not a new taxonomy

A request (2026-07-21, "SCI-3") asked for an 11-layer `Global Environment → Geopolitics → Country →
Macroeconomy → Political Economy → National Competitiveness → Industry → Company → Project →
Financial Model → Risk → Strategy → Investment Decision` chain. **Audited before writing anything**
(per §15's own rule): this is not a new taxonomy to build — it's a specific, ordered *walk* through
layers already defined in §8's Ontology (`Global · Regional · Country · Institution · Industry ·
Enterprise · Financial · Investment · Decision · Knowledge`) plus the `Risk` entity kind, applied to
one specific purpose (tracing a single investment decision from global context down to project cash
flow), rather than §1's general domain-classification stack. The two stacks serve different jobs and
are **not in conflict** — §1 classifies domains for filing/ownership purposes; this pathway is a
directed sequence for one specific analytical question. Mapping:

| Pathway step | Reuses (§8 layer / §1 domain-stack) | Genuinely new? |
|---|---|---|
| Global Environment | §8 `Global` layer | No — existing layer, just not yet walked in sequence |
| Geopolitics | §1 domain-stack position 1; SIIF (`siif-country-risk/README.md`) already populates this | No |
| Country | §8 `Country` layer; §1's `Institutions`+`National Strategy` merged for this walk's purpose | No — a merge of two existing nodes, not a new one |
| Macroeconomy | §8 `Financial` layer (partial) / §1 `Macroeconomics` | No |
| Political Economy | §1 domain-stack position 2; `theory-library.md` §2 | No — this pathway just sequences it *after* Country/Macro rather than before, since a project analysis typically scopes the country/macro numbers first, then asks *why* they look that way |
| National Competitiveness | `theory-library.md` §3 (10 theories already cataloged) | No |
| Industry | §8 `Industry` layer | No |
| Company | §8 `Enterprise` layer; **substantially already implemented as real screens** — see §17 below | No |
| Project | No exact §8/§1 equivalent | **Yes — genuinely new granularity**, sits between Enterprise and Financial/Investment; real implementation already exists at screen level (`MAIN-CFO-03`), just not named as an Ontology layer before |
| Financial Model | §8 `Financial` layer | No |
| Risk | §8 `Risk` entity kind (not previously listed as a *layer*) | Partial — reuses the entity kind, adds it as a pathway step |
| Strategy | No exact equivalent — closest is decision-layer screens (`MAIN-CFO-04`) | **Yes — genuinely new node**, distinct from `Decision` (Strategy is the option-generation step, Decision is the selection step) |
| Investment Decision | §8 `Investment`+`Decision` layers; §11 Decision Intelligence Architecture | No |

**Net new to the Ontology (§8):** two genuinely new layer concepts — `Project` (finer-grained than
Enterprise) and `Strategy` (distinct from Decision) — added to §8's layer list below. Everything else
in the requested 11-layer chain reuses what already exists; the value-add of this pathway is the
**ordering and the explicit instruction to walk it end-to-end for one investment decision**, not new
vocabulary.

**Practical use:** when analyzing a specific investment/project, walk the pathway top-down (Global →
... → Investment Decision) filling in each layer's relevant Variable Library entries (§4) and causal
chains (§5); when a downstream number looks wrong, walk it bottom-up (§18, Decision Traceability).

## 17. Existing financial-analytics integration — mostly already built, not a gap

Audited (2026-07-21) against the real screens under `fn-sceen/financial-screens/` and the 510-entry
`ba-prototype/catalog/formulas-map.md`. The Company/Project/Financial-Model layers of §16's pathway
are **substantially already implemented as live screens**, not a greenfield build:

| Method/analysis | Pathway layer | Where it actually lives |
|---|---|---|
| DuPont (+ Extended DuPont) | Company | `MAIN-CFO-01` (`formulas-map.md` #30, #358) |
| ROIC / EVA | Company | `MAIN-CFO-01` tab "Kinh tế" (#141, #233–234) |
| DCF / APV / M&A valuation | Financial Model | `MAIN-CFO-04` (#439–495), incl. the NĐ132/NĐ20-2025 30%-EBITDA interest-cap correction already applied |
| Financial Health / Credit Analysis (Altman Z″) | Risk | `MAIN-CFO-02` — uses the SME variant #256 (the #236→#256 correction propagated earlier this session, see `_unified-skill-system/SKILL_TAXONOMY.md`) |
| NPV / IRR / MIRR / Payback / PI | Project | `MAIN-CFO-03` (#63–67) |
| WACC | Financial Model | `SET-CFO-01` |
| DSCR / ICR / Debt-EBITDA covenants | Risk | `SET-CFO-02` (#399, #128, #397 — explicitly labeled contractual covenants, not VB-10 legal requirements) |
| Cash Flow (CFO/CFI/CFF, 13-week forecast, Miller-Orr) | Project/Financial Model | `legacy-fn-financial-analysis` `frp002`; `financial-screens/CF/` module |
| Real Options (simplified proxy) | Strategy | `MAIN-CFO-03` Tab4 decision-tree/backward-induction (#240) — **explicitly labeled a simplified proxy, not full binomial/Black-Scholes**, per `legacy-fn-financial-analysis/06-doi-chieu-cong-thuc-catalog.md` and `MASTER.md` §"..." |

**Genuinely missing (confirmed absent, not just unlocated):**
- **LLCR** (Loan Life Coverage Ratio) — zero hits anywhere in `formulas-map.md`, `financial-screens/`, or `legacy-fn-financial-analysis/`. No screen or catalog entry. Flagged as a known gap, not fabricated here — adding the actual formula/legal basis is domain work for a future BA pass, not something this methodology package should invent.
- **Real Options as a rigorous quant method** (binomial tree / Black-Scholes) — see §12's linked
  `quantitative-model-selection-framework.md`, new row added noting the gap between the shipped
  simplified proxy and a full options-pricing implementation.
- **A dedicated "Project Finance" screen bundling NPV/IRR/WACC/DSCR/LLCR in one place** — these
  currently live correctly-but-distributed across `CFO-01/02/03` + 2 Setting screens. Whether that's
  worth consolidating into one screen is a BA/UX decision, not a knowledge-methodology one — noted,
  not decided here.

**Conclusion for Part IX of the SCI-3 request ("CONNECT/MERGE/DEPRECATE/PROPOSE" existing modules):**
verdict is **CONNECT** for nearly everything — the modules already exist, are correctly scoped, and
just needed this explicit cross-reference table added; nothing needs MERGE (no duplication found)
or DEPRECATE (nothing stale); only LLCR needs a genuine PROPOSE, deferred to a future BA pass.

## 18. Scenario Engine — a chain-wide propagation rule

**Genuinely new rule** (confirmed absent from the existing package). A scenario (Base / Bull / Bear /
Stress / Tail) must be defined once and propagate through the **entire** pathway (§16), not be
built independently per screen/module. `MAIN-CFO-04`'s existing "Cơ sở / Mô phỏng / Đã lưu" tab is a
single-screen what-if comparison — a good building block, but not yet a chain-wide propagation
mechanism. **Rule:** when a scenario is defined at any layer (e.g. a Global Environment assumption
like "Fed holds rates through 2027"), its downstream effect should be traceable through every layer
it touches, using the causal-chain template (§5) at each hop — not redefined independently at the
Company/Project layer with an unrelated set of assumptions. This is a design principle for future
scenario tooling, not an instruction to build a scenario engine now (see §14 non-goals — no UI/code
here).

**Worked example — how a Scenario Propagation Map should read** (documentation illustration, same
non-goal caveat as above — not a built engine):

> **Scenario: Global Recession**
> Global GDP ↓ → Vietnam export demand ↓ → industrial production ↓ → company revenue ↓ (§5's
> GDP-growth chain, run in reverse) → EBITDA ↓ → free cash flow ↓ → debt service coverage ↓
> (`SET-CFO-02` DSCR) → credit risk ↑ (`MAIN-CFO-02` Altman Z) → WACC ↑ (`SET-CFO-01`) → NPV ↓
> (`MAIN-CFO-04`) → investment attractiveness ↓
>
> Each `→` above is a hop that should be backed by an existing causal-chain instance (§5) — this
> scenario doesn't introduce new mechanisms, it **chains together mechanisms already documented
> elsewhere in this file**, which is exactly what §18's rule requires: propagate through existing
> chains end-to-end, don't invent a parallel scenario-specific narrative.
>
> **Per-scenario metadata** (per the request's own structure): Initial Shock (Global GDP
> deceleration) · Affected Variables (export demand, industrial production, revenue, EBITDA, FCF,
> DSCR, credit rating, WACC, NPV) · Propagation Path (the chain above) · Time Lag (aggregate of each
> hop's own lag, per §5's Lag Effect field — do not assume a single uniform lag for the whole
> scenario) · Feedback (a severe-enough recession could trigger central-bank easing, partially
> offsetting the WACC↑ effect — an explicit Feedback edge, §9, not automatically netted out) ·
> Financial/Risk/Decision Impact (the terminal steps above).

## 19. Early Warning Indicators — a structured template

**Genuinely new** (the existing §4 Variable Library schema has a `Leading/Lagging` property, but no
structured escalation template). For any variable used as an early-warning signal, state:

```
Indicator → Threshold → Signal → Transmission → Risk → Decision Trigger
```

Example, grounded in SIIF's already-identified bottleneck variable (`siif-country-risk/README.md`
§6 "Nút cổ chai"): **Indicator** = FX reserves / import-cover ratio → **Threshold** = below 3 months
import cover (a commonly-cited EM stress line, not yet project-validated — would need its own
Evidence tier per `evidence-and-validation-framework.md` §3 before being treated as established) →
**Signal** = early-warning flag raised → **Transmission** = SIIF Chain 1 (devaluation pressure →
capital controls) → **Risk** = country-risk escalation for any project in that market →
**Decision Trigger** = re-run the affected project's scenario set (§18) with updated country-risk
inputs. This template is reusable for any domain's leading indicators, not just SIIF's.

**Threshold type (added 2026-07-21)** — every Threshold in the template above should state which
kind it is, since they carry different evidentiary weight:

| Threshold type | Basis | Example |
|---|---|---|
| Historical Threshold | A level that preceded past crises in comparable cases | "Below 3-month import cover" — cited from EM crisis literature, not this project's own data |
| Statistical Threshold | Derived from a fitted distribution (e.g. 2 standard deviations from mean) | Requires a Probability Distribution (§5b) to already exist for the variable |
| Model-based Threshold | Where a structural/simulation model (`quantitative-model-selection-framework.md` §A) shows a qualitative regime change | E.g. a System Dynamics model showing a stock/flow tipping point |
| Expert-defined Threshold | A domain expert's judgment call, not derived from data or a model | Lowest evidentiary weight — must be labeled as such, not presented as if statistically derived |

**Do not state a threshold without naming its type** — an unlabeled threshold invites readers to
assume it's better-grounded than it is, the same honesty failure §3's Causal Validation tiers exist
to prevent.

## 20. Decision Traceability — the backward-trace direction

§11's Decision Intelligence Architecture already states what a Decision entity must link to
(Entity/Variable/Relationship/Risk/Scenario/Probability/Evidence/Assumption/Confidence/Trade-off/
Recommendation/Alternative) — that's the *forward* direction (decision → its supporting graph).
**Genuinely missing:** the explicit *backward* direction — starting from an observed financial
outcome and walking up the causal chain (§5) to its root cause, one hop at a time. Worked example
(a documentation illustration of the reasoning chain — **not a UI feature being built now**, see
§14 non-goals):

```
NPV giảm
← WACC tăng
← Cost of Debt tăng
← Interest Rate tăng
← Inflation tăng
← Commodity Prices tăng
← Global Supply Shock (Layer 1, §16)
```

Each `←` hop should be answerable by an existing causal-chain instance (§5) — if a hop can't be
answered because no chain has been written for it yet, that's exactly the kind of concrete
"Knowledge Gap" §13/§17 exists to name, not something to fill in silently. **This is a documentation
discipline for how causal chains should be written (each one hop, chainable), not a traceability
tool/UI to build** — when a future Mock UI phase does get greenlit, this backward-trace requirement
should inform that screen's design (e.g. a future decision-panel screen letting an analyst click a
KPI and see its chain), but building that is explicitly out of scope for this pass per the source
request's own instruction ("Tuyệt đối không bắt đầu xây thêm Mock UI ở giai đoạn này").

## 14. Explicit non-goals (so this doesn't silently expand scope)

- **§16-§20 additions (2026-07-21) are documentation/methodology only** — no Scenario Engine, Early
  Warning system, or Decision Traceability tool/UI is being built. Per the source request's own
  explicit instruction ("Tuyệt đối không bắt đầu xây thêm Mock UI ở giai đoạn này"), these sections
  describe how such tooling *should* be designed when a future phase greenlights building it, not a
  build task for now.
- Not a mandate to build the macro/capital-markets layer — that's a `product/10` scope-boundary
  decision, unaffected by this document.
- Not a technical graph database, ETL pipeline, or live data integration — pure documentation
  methodology.
- Not retroactive — `financial-screens/`, `legacy-fn-financial-analysis/`, and `siif-country-risk/`
  keep their current classification from the USS audit; this doesn't reopen that work. **This
  includes the Validation/Evidence/Theory layer added in the SCI-1/SCI-2/SCI-2.5 rounds** — applying
  it retroactively to existing domain docs (including SIIF) is a separate, explicitly-scoped
  decision, not automatic just because the methodology now exists.
- Not a standing instruction to autonomously expand this document without being asked — future
  updates to this methodology follow the same "propose, don't self-execute" pattern as everything
  else in this project (per CLAUDE.md's delivery-gate rule: only the user confirms scope changes).
- Not a mandatory heavy process on every future addition. A "Build → Review → Retrofit →
  Consistency Audit → Merge → Version → Knowledge Graph Update → Architecture Review → Gap Analysis
  → Next Phase Proposal" pipeline was proposed as mandatory for every single future change — this
  package instead follows [`_unified-skill-system/SKILL_EVOLUTION_ROADMAP.md`](../../_unified-skill-system/SKILL_EVOLUTION_ROADMAP.md)'s
  already-agreed trigger-based model (re-audit when something real changes, not on every edit,
  scaled to the size of the change) — a small addition (one new causal chain) doesn't need the full
  ten-step pipeline; Framework First, Domain Second (§15) above is the lightweight per-addition
  check that actually matters.
