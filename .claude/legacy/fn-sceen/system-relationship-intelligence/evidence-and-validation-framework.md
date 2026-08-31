# Evidence & Validation Framework

> Referenced from [README.md](README.md). This is the epistemic layer sitting under README §5's
> causal-chain template and §9's Confidence property: it defines *how* a claim earns a confidence
> label, not just that it needs one. Like the rest of this package: reference methodology, not
> retroactive, not an implementation, not a standing mandate to re-certify existing content.

---

## 1. Assumption Library / Registry

Every model or causal claim should declare the regime it assumes, not leave it implicit. A claim
true under one regime can be false under another — this is the single most common way a
cross-country/cross-domain claim silently breaks. Illustrative registry entries (not exhaustive —
extend per domain as needed):

| Variable/mechanism | Possible regimes | Why it matters |
|---|---|---|
| Exchange rate | Floating / Managed float / Pegged | SIIF Chain 1's devaluation-pressure logic assumes some flexibility exists to release pressure — a hard peg channels the same pressure into reserve depletion instead, a different chain entirely |
| Interest rate | Market-determined / Policy-controlled | Changes whether a "policy rate" causally leads or is itself constrained by market rates |
| Capital account | Open / Partial control / Closed | Directly gates whether SIIF's capital-flight chains (Chain 1, 3) can even operate — a closed capital account blocks the transmission channel by construction |
| Institutional quality | Strong rule-of-law / Weak/discretionary | This is exactly SIIF Chain 2's moderating variable — the same shock produces different outcomes depending on which regime holds |

**Required declaration for any new causal claim:** state the Assumptions, Scope (which
countries/sectors/time period it's meant to apply to), Preconditions (what must hold for the
mechanism to fire), and Boundary/Failure Conditions (what regime change breaks the claim). SIIF's
existing chains do this partially (e.g. Chain 1 implicitly assumes some exchange-rate flexibility)
— formalizing it as a checklist makes the assumption explicit rather than buried in prose.

## 2. Evidence Framework

No conclusion should be presented without being able to answer, in order:

1. **Why?** — the mechanism, not just the correlation.
2. **Under what conditions?** — the Assumption Library entry (§1) it depends on.
3. **Supported by which theory?** — a citation into
   [theory-library.md](theory-library.md), naming the specific school/concept, not a vague appeal
   to "economics says."
4. **Supported by which evidence?** — case study (as SIIF already uses: Malaysia 1998,
   Argentina/Venezuela), statistical/panel-data study, or direct observation (SIIF's "quan sát trực
   tiếp" category for physical climate losses — no inference required).
5. **When might it fail?** — the boundary conditions from §1, stated explicitly, not left for a
   reader to guess.

SIIF §6 already does most of this in practice (each chain states a mechanism, cites 1-2 case
studies, and labels its own status) — this section names the pattern so it's followed deliberately
in new domain docs, not just replicated by imitation.

## 3. Causal Validation — classification tiers

Every causal claim gets exactly one tier, and the tier is restated whenever the claim is cited
elsewhere (don't let a claim's tier get lost/upgraded by omission when quoted in a different file —
this is the same failure mode as the "banner-only staleness" anti-pattern already logged in
[`_unified-skill-system/SKILL_STANDARD.md`](../../_unified-skill-system/SKILL_STANDARD.md) §5):

| Tier | Meaning | SIIF §6 equivalent |
|---|---|---|
| **Well Established** | Broad panel-data consensus, low remaining controversy | Not yet used anywhere in this repo — the honest state of current work |
| **Strong Evidence** | Multiple independent studies/cases agree, minor context-dependence only | — |
| **Moderate Evidence** | Consistent case-study support, not yet tested against broad/panel data | — |
| **Context Dependent** | Direction is right but magnitude/timing genuinely varies by regime (§1) | Chain 2's institutional-moderation claim, once enough cases accumulate beyond the current 2 |
| **Weak Evidence** | Plausible mechanism, thin/contested empirical support | — |
| **Hypothesis** | Grounded in theory/literature, not yet tested against this project's own data | SIIF's 🔶 label — Chains 1, 2, 3 |
| **Speculative** | Mechanism reasoning only, no literature grounding cited yet | — |

**Correlation is never a substitute tier.** An observed correlation with no stated mechanism does
not get classified here at all — it's a data observation, not a causal claim, until a mechanism
(README §5's Driver→Transmission chain) is proposed for it.

### Tier-transition criteria (what it takes to move up, not judgment calls)

A claim doesn't get promoted a tier because it "feels" more credible — promotion requires a stated
new input:

| Transition | Required new input |
|---|---|
| Speculative → Hypothesis | A named theory citation (from [theory-library.md](theory-library.md)) grounding the mechanism |
| Hypothesis → Weak Evidence | At least one documented case/observation consistent with the mechanism (SIIF's current single-case chains sit here in substance, though still labeled Hypothesis pending a second independent case) |
| Weak Evidence → Moderate Evidence | ≥2 independent cases, or one case plus a directionally-consistent literature panel result, with no contradicting case found |
| Moderate Evidence → Strong Evidence | A dataset-level test (regression, panel, or a Research Method Library method — see §8b below) run specifically against this project's own variables, not just cited from outside literature |
| Strong Evidence → Well Established | Independent replication (a second dataset, or a second analyst/method reaching the same conclusion) — this is the one transition this framework cannot self-award; it requires an external check |
| → Context Dependent (branch, not a step up) | Evidence accumulates but shows the effect's direction/magnitude genuinely depends on a §1 regime variable, rather than converging to one universal estimate |

A tier can also move down (see §12, Knowledge Evolution) if contradicting evidence appears —
tiers are not one-directional ratchets.

**Real calibration data point (added 2026-07):** 30 Hypothesis-tier predictions from an external
Vietnamese economics source were actually tracked against real-world outcomes over a 2-7 year
horizon (`vietnam-blog-hypothesis-registry-2026-07.md` §7) — result: ~⅓ confirmed, ~40% refuted,
the rest partial/unresolved. The clear pattern was not a uniform hit rate but a skill split: claims
that were really just "competent processing of already-public consensus information" (e.g. central-
bank meeting calendars) were reliably right; claims requiring a genuine distinctive causal story
(individual stock picks, "this regime will collapse," conditional political forecasts) were a real
coin-flip-or-worse. **Use this as a reference point when judging how much weight any other
Hypothesis-tier claim in this project deserves** — the tell is whether the claim is decoding public
consensus or asserting a novel causal mechanism; the latter needs far more skepticism than the
"Hypothesis" tier label alone might suggest.

## 4. Knowledge Conflict Framework

When two theories (from [theory-library.md](theory-library.md)) or two evidence sources disagree,
the resolution is **not** to pick a winner. Compare, side by side:

- **Assumptions** — do the theories actually disagree, or are they answering under different
  regimes (§1)? (Often an apparent conflict is really a scope mismatch.)
- **Conditions of applicability** — which one fits the country/sector/time-period in question?
- **Evidence** — which has stronger empirical backing *for this specific context*, not in general?
- **Explanatory power** — which accounts for more of the observed variation, including the parts
  the other theory leaves unexplained (the "variables it doesn't explain" column in
  [theory-library.md](theory-library.md))?

The framework's default state is **multiple models coexisting**, each labeled with its scope —
analogous to how SIIF already keeps its 6 academic schools of country-risk thought (Giai đoạn 1) as
a stated plurality rather than picking one.

## 5. Confidence Scoring — a framework, not a number

Per the source instruction, this defines dimensions, not a formula or specific numeric weights (no
score is being computed or assigned here):

| Dimension | Question it answers |
|---|---|
| Data Confidence | How complete/reliable is the underlying data? |
| Theory Confidence | How well-established is the cited theory itself (within its own field)? |
| Evidence Confidence | How strong is the empirical support *for this specific claim*? |
| Model Confidence | How well does the chosen quantitative approach (see [quantitative-model-selection-framework.md](quantitative-model-selection-framework.md)) fit the question, given its stated assumptions? |
| Conclusion Confidence | The net judgment across the above four — this is what actually gets labeled (§3's tiers), not any single dimension alone |

A future domain doc can use these five dimensions as headings when justifying a Causal Validation
tier (§3), rather than asserting a tier with no visible reasoning.

### 5b. Uncertainty representation — how to *express* a result, not just how confident you are in it

Distinct from the Confidence dimensions above (which assess *how sure* you are) — this is about
*what shape* a result should be reported in once you have one. Never collapse a genuinely uncertain
result to a single number without saying which of these it is:

| Form | When to use | Do not present as this if the underlying method doesn't support it |
|---|---|---|
| Point Estimate | A single best-guess value | Never present a point estimate alone as if it were a Confidence Interval — state the tier (§3) alongside it |
| Range | Known bounds, no distributional shape asserted | Sensitivity Analysis output (`quantitative-model-selection-framework.md` §A) typically produces this, not a full distribution |
| Probability Distribution | The full shape is estimated, not just bounds | Requires a method that actually estimates a distribution (Monte Carlo, Bayesian) — don't imply this from a method that only produces a range |
| Confidence Interval | A specific, named interval around a point estimate with a stated coverage probability | Requires a statistical method that supports it (regression, panel data) — not a qualitative judgment dressed up as a CI |
| Scenario Probability | A probability assigned to a discrete scenario (Base/Bull/Bear/Stress/Tail, §18 of `README.md`) | Only when the scenario set has a real basis for the weights (§9's Probability property) — otherwise the scenarios are unweighted alternatives, not a probability-weighted set |
| Model Uncertainty | Uncertainty about whether the *chosen model* is the right one | Distinct from Parameter Uncertainty below — this is "is Bayesian Network the right tool here at all," not "is this specific prior correct" |
| Parameter Uncertainty | Uncertainty about a specific input's value, given the model is right | — |

**Mandatory labeling rule** (was previously implicit, now explicit): if a variable or relationship's
value is not actually known — not estimated, not modeled, just absent — state that directly as
`UNKNOWN`, `NOT MEASURED`, or `INSUFFICIENT EVIDENCE` (choose whichever is accurate) rather than
substituting a placeholder number, a rough guess presented as precise, or silently omitting the
variable from a table where its presence is expected. This mirrors README §14's non-goals rule
against inventing metrics — the accurate move when data doesn't exist is to say so, not to estimate
past the point of honesty.

## 6. Validation Lifecycle — the process a claim goes through

Distinct from §12 (Knowledge Evolution) below: this is the *process* (steps to do), §12 is the
*state machine* (which status a claim is in at any moment) — two views of the same thing, not two
separate systems.

```
Hypothesis → Conceptual Model → Operational Definition → Observable Variables → Measurement
  → Data Collection → Data Quality Assessment → Research Method (§8b) → Statistical Validation
  → Replication → Peer Validation → Evidence Accumulation → Theory Refinement
  → Knowledge Base Update → Versioning → Archive (if superseded)
```

None of these steps are skippable in principle, but **most of this project's current claims (SIIF's
5 chains) sit at "Conceptual Model" / early "Operational Definition"** — this is stated plainly, not
as a deficiency to rush past. A domain doc doesn't need to complete the full lifecycle before being
useful (SIIF's Hypothesis-tier chains already inform real decisions, labeled honestly) — the
lifecycle exists so a reader can tell *which step* a claim has actually reached, not to gate
usefulness on reaching the end.

## 7. Evidence Quality Framework

Beyond the Evidence Confidence dimension in §5, when assessing a specific evidence source, check:

| Quality dimension | Question |
|---|---|
| Source Reliability | Is the source itself credible/authoritative for this domain? |
| Measurement Quality | Was the underlying variable measured well (not just estimated/proxied)? |
| Internal Validity | Does the study design actually support the causal claim made (vs. just correlation)? |
| External Validity | Does it generalize beyond the specific case/sample it came from? |
| Replication | Has an independent source reached the same conclusion? |
| Selection Bias | Were cases/observations chosen in a way that could bias the conclusion (e.g. SIIF citing 2 illustrative cases — acknowledged, not yet a representative sample)? |
| Publication Bias | Would a contradicting result have been equally likely to surface? |
| Coverage | How much of the relevant population/time range does the evidence span? |
| Sample Size | Large enough to support the claimed precision? |
| Time Horizon | Does the evidence span enough time to capture the claimed dynamics (relevant to Lag Effect, README §5)? |
| Consistency | Do multiple pieces of evidence for the same claim agree? |
| Update Frequency | Is the underlying data/evidence kept current, or is it a one-time snapshot going stale? |
| Data Completeness | Are there structural gaps in what's available? |
| Data Integrity | Is the data pipeline itself trustworthy (no silent corruption/miscoding)? |
| Data Governance | Is there a clear owner/process for maintaining the data source? |

This is a checklist to consult, not a scorecard to fill out for every claim — apply it where a
claim's evidence quality is actually in question, not as mandatory overhead on every citation.

## 8. Model Validation Framework

Every quantitative model (see §8b below) used to support a decision should declare:

Validation Requirement · Data Requirement · Scope · Applicable Context · Failure Condition ·
Sensitivity · Robustness · Limitation.

**No model is valid in all contexts** — this mirrors §1's Assumption Registry principle applied to
models specifically rather than raw variables. A model's Applicable Context and Failure Condition
should be stated at the same time the model is proposed, not discovered later when it breaks.

## 8b. (Note on Research Method Library placement)

The empirical-research-method half of what would otherwise be a separate "Research Method Library"
(cross-sectional/panel/regression/IV/DiD/VAR/case-study/etc.) has been merged into
[quantitative-model-selection-framework.md](quantitative-model-selection-framework.md) rather than
created as a new parallel file — most of the requested method list overlaps directly with what that
file already covers (Bayesian Network, Monte Carlo, ABM, System Dynamics, Time Series, SEM, MCDA,
Sensitivity Analysis, Stress Testing already present); the file now covers both "how to test a
causal claim empirically" and "how to model/simulate the system," in one place, per the no-duplicate
principle.

## 9. Research Governance — workflow for adding new Theory/Evidence/Method/Model

```
Review → Validation → Version → Approval → Integration → Knowledge Graph Update
```

Concretely, for this project: propose the addition (as this whole package has been doing all
session) → check it against the Validation Lifecycle (§6) and Framework-First-Domain-Second
principle (README §15) → get user sign-off (the "Approval" step — per this project's standing
delivery-gate rule, only the user confirms) → integrate into the correct existing file (never a new
parallel doc, per §8b's example) → update any index/pointer (`README.md`'s file list, root
`CLAUDE.md`'s lookup table) that should reflect the addition.

## 10. Knowledge Evolution — state lifecycle (not the process, the status)

```
Draft → Hypothesis → Testing → Validated → Widely Accepted → Deprecated → Archived
```

**Never delete a knowledge claim** — this mirrors the exact same rule this project already applies
to Skill files (`_unified-skill-system/SKILL_CLEANUP_PLAN.md`'s five-point gate: ARCHIVE, not
DELETE, unless dependency-freedom is directly proven). Superseded claims move to Deprecated/Archived
with the supersession reason stated, the same way `financial-screens/TS/README.md` was kept as a
labeled historical record rather than removed when the TS module was dissolved. A claim's tier (§3)
and its lifecycle state here are related but distinct: tier is "how well-supported," state is
"where in its life this claim currently is" — a Hypothesis-tier claim can be in "Testing" state; a
claim can reach "Deprecated" state at any tier if a better-grounded alternative supersedes it.

## 11. Research guidelines (how to add a new theory-grounded claim)

1. State the claim as a README §5 causal chain (Input→Driver→Transmission→...→Decision Impact).
2. Declare assumptions/scope per §1.
3. Cite supporting theory per [theory-library.md](theory-library.md).
4. Cite evidence per §2.
5. Assign a Causal Validation tier per §3, with reasoning visible (not just the label).
6. If a competing theory/evidence source exists, apply §4 rather than silently omitting it.

## 12. Gap analysis (informational inventory, not a scheduled backlog)

Honest state of this framework as of this pass: no claim anywhere in the repo currently reaches the
"Well Established" tier (§3) — all of SIIF's chains are Hypothesis-tier by their own labeling, which
is appropriate given the stated absence of panel-data validation (SIIF's own "Việc còn mở" #1). The
Confidence Scoring dimensions (§5) are defined but not yet applied to any existing claim — doing so
would be a worthwhile next exercise on SIIF's 5 chains specifically, since that's the one domain
mature enough to benefit, but this is **proposed, not scheduled** — same standing rule as the rest
of this package: propose, wait for sign-off, don't self-execute.

**Possible next phase (proposal only):** apply this Evidence & Validation Framework retroactively
to SIIF §6's 5 existing chains as a worked example — assign each a Causal Validation tier with
visible reasoning, using the Confidence Scoring dimensions. This would be small in scope (5 chains,
one existing file) and would demonstrate the framework concretely rather than leaving it abstract.
Not started — awaiting direction.
