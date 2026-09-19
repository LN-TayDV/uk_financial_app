# ADR: Financial Econometrics Capability Placement

**Status:** Proposed — awaiting user approval ("APPROVE FINANCIAL ECONOMETRICS ARCHITECTURE").
**Context documents:** [`SYSTEM_SCREEN_AUDIT.md`](SYSTEM_SCREEN_AUDIT.md),
[`FINANCIAL_ECONOMETRICS_INTEGRATION_AUDIT.md`](FINANCIAL_ECONOMETRICS_INTEGRATION_AUDIT.md),
[`FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md`](FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md).

## Decision

Financial Econometrics is implemented as a **new sibling screen, `func/002/a` ("Mô hình Kinh tế
lượng" / Econometric Model Workbench)**, alongside the existing `func/001/a` Financial Formula
Library, within the same `func` module. It is a model-estimation workbench organized around four
model-family tabs (Regression, Time Series, Volatility, Multivariate) plus a terminal
Results-and-Quantification tab, all built on a new Model Registry and Statistical Diagnostic
Registry that are kept separate from, but explicitly cross-referenced with, the existing 510-entry
Formula Registry. No existing screen is renamed, restructured, or repurposed to host this
capability; `func/001/a`'s only change is one additive formula category (`STATISTICAL_DIAGNOSTICS`).

## Why

1. **The workflow shape is genuinely new and shared by nothing in the current fleet.** Every model
   in the 23-model registry needs the same five-stage shape — data selection → pre-diagnostics →
   configure → estimate → post-diagnostics/interpret — which is structurally different from
   `func/001/a`'s Formula Library → Categories → Detail → Evaluate shape, and different again from
   every domain screen's fixed single-purpose calculation (DuPont, Z-Score, DCF). No existing
   screen's tab structure can absorb it without becoming exactly the "everything screen" the task
   brief's development rules forbid.
2. **Direct in-repo precedent for a dedicated workbench screen.** `func/001/a` itself (parameter-
   driven backend evaluation at scale) and `cbm/001/a` (a live dependency-graph recompute engine)
   are both full, independent screens precisely because their workflows didn't fit inside any other
   screen either. Treating "estimate a statistical model from data" as new-screen-worthy has direct
   architectural precedent, not just is a first for the system.
3. **Reuse is real, not superficial.** `func/002/a` reuses `func/001/a`'s data-source taxonomy
   (extended with one new `time_series` kind), its evaluate-API contract shape, its dependency-chain
   visualizer, and its LaTeX/i18n infrastructure. This is why the decision is "new sibling screen,"
   not "new module" — the two screens share real, load-bearing infrastructure.
4. **Separation prevents duplicating or corrupting the 510-formula catalog.** Diagnostics that are
   computationally formula-shaped (DW, JB, AIC/BIC) are implemented once, in a shared Statistical
   Diagnostic Registry, and referenced by both `func/001/a` (as user-invokable standalone formulas)
   and `func/002/a` (as automatic pipeline steps) — never duplicated. Full reasoning in the
   Architecture Spec, Section 7.
5. **The dataset reality supports starting now, without overclaiming capability.** The Data
   Requirement Matrix (Spec Section 6) shows OLS regression and basic AR(1)/diagnostics are
   genuinely runnable today on existing 8-24-observation quarterly series; GARCH, Fama-French,
   cointegration, and Johansen are correctly registry-only pending a future market-price data
   source or longer panels. A dedicated screen lets this be modeled honestly (some tabs live, some
   models greyed-out with a stated reason) rather than forcing every model to look equally usable.

## Alternatives considered

**1. Nhét vào `func/001/a`.** Rejected. Would turn a Formula Library (deterministic, no-sample,
no-standard-errors) into a Model Runner (sample-based, iterative estimation, run history) inside one
screen — the exact transformation the task brief's rules explicitly prohibit ("biến Formula Library
thành Model Runner"). Would also force 23 models' worth of estimation UI (data selectors, lag
grids, diagnostic panels, forecast charts) into a screen whose current UI shape (category → formula
detail → evaluate) has no room for any of it without a structural rebuild that breaks the existing,
production, 510-formula user experience.

**2. Nhét vào một CFO screen hiện có.** Rejected. Every CFO/CF/APAR/CBM screen is scoped to one
specific domain question (DuPont decomposition, Z-Score, cash forecast, live company model). None
has a "pick any series, pick any model, configure and estimate" workflow, and grafting one onto,
say, CFO101 (the closest candidate, since it already has a CAPM/β concept) would still leave 22
other models with no natural home, and would violate the single-purpose-screen convention every
other CFO screen in the audited fleet follows.

**3. Tạo module mới (e.g. a new top-level `econ/` or `stat/` module).** Rejected, but closer than
the first two. A new module would achieve separation, but at the cost of reuse: it would need to
either duplicate `func/001/a`'s data-source taxonomy, evaluate-contract, and dependency visualizer,
or import them across a module boundary that doesn't exist anywhere else in the fleet's navigation
convention (each module is self-contained: `cfo/`, `cf/`, `apar/`, etc. don't cross-reference each
other's infrastructure). It also weakens the Formula↔Model cross-reference story (Spec Section 7)
by putting the two registries in visually/organizationally separate parts of the app, when their
relationship is meant to be tight and discoverable.

**4. Tạo `func/002/a` (chosen).** Sibling placement inside the existing `func` module. Gets the
reuse benefits of option 3's rejection reason without its cost, keeps the Formula↔Model relationship
visually adjacent and discoverable, and matches the numbering convention already established by the
fleet (`cfo/001` through `cfo/104`, `data/001` through `data/006`, etc. — sibling numbered screens
within one module is the system's standing pattern, not a new idea introduced for this decision).

## Decision matrix

| Option | Reuse | Separation | Scalability | UX | Complexity | Score |
|---|---:|---:|---:|---:|---:|---:|
| 1. Inside `func/001/a` | 5 | 1 | 1 | 1 | 2 (deceptively simple short-term, breaks down fast) | **10/25** |
| 2. Inside a CFO screen | 1 | 1 | 1 | 1 | 2 | **6/25** |
| 3. New top-level module | 2 | 5 | 4 | 3 | 2 (extra infra to build/duplicate) | **16/25** |
| 4. New `func/002/a` (chosen) | 5 | 5 | 5 | 5 | 3 (real work, but no duplicated infra) | **23/25** |

*(Scored 1-5 per criterion, higher is better; Complexity scored as "lower burden is better" i.e.
higher score = more manageable complexity, not less work — Option 1's apparent short-term
simplicity is penalized for the structural rebuild it would actually require once more than a
couple of models were added.)*

## Final decision

**Option 4 — `func/002/a`, a new sibling screen within the existing `func` module.** This is the
architecture specified in full in
[`FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md`](FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md), and
no other option is under active consideration.

## Conditions before implementation begins

Per the task brief: implementation (Phase A of the Spec's roadmap, Section 11) does not begin until
the user replies with the literal confirmation **"APPROVE FINANCIAL ECONOMETRICS ARCHITECTURE."**
No component, route, API, database schema, migration, or model implementation has been created as
part of this decision record or its companion specification.

## Review Addendum — Final Architecture Review (2026-08-31)

**Verdict: B — APPROVE WITH CHANGES.** The user requested an adversarial Principal-
Architect-level review before approving. The review re-examined the decision under pressure and
found the **placement decision itself holds** — `func/002/a` remains correct, and no alternative
from the matrix above scores higher on re-examination. However, the review surfaced eight
substantive corrections to the *supporting architecture* (not the placement decision), all applied
directly to `FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md`:

1. Model = Registry (spec/metadata) + Engine (shared numeric procedure), not one conflated concept.
2. Model selection is manual; universal data profiling and family-specific pre-tests are two
   distinct automatic mechanisms, neither of which chooses a model on the user's behalf.
3. `registry_status` added as a first-class Model Registry field (the missing piece that made
   `REGISTERED → NOT ENABLED → …` a real state machine instead of prose).
4. The single-dimension "n < floor" gate is replaced by a 7-dimension eligibility check (frequency,
   sample size, variable shape, missingness, stationarity precondition, data-quality/governance
   cross-reference, transformation validity).
5. Model Run Record gains explicit version fields (model registry version, engine version, formula
   versions) — without these, reproducibility was not actually achievable, only claimed.
6. **Formula/Diagnostic/Model collapses from three registries to two** — Diagnostics are a Formula
   Registry category (`STATISTICAL_DIAGNOSTICS`), referenced by ID from Model Registry entries, not
   a parallel structure. This was the review's most consequential finding: the original three-
   registry design would have created the exact duplicate-metadata risk it was meant to prevent.
7. **Quantification confirmed as a composition layer with no new engine** — and further simplified:
   the common case is literally a `func/001/a` Formula Evaluate call with one input sourced from a
   Model Run Record (`model_run_output`), not a bespoke "composition logic" format. Only the
   multi-step case needs a thin record, and even that sequences the same two primitives
   (Formula Evaluate, Model Estimate) — never a third or fourth engine.
8. A documented (not executed) split trigger: if Volatility + Multivariate later become fully live
   on a future market-data source, re-evaluate splitting them into a `func/003/a` sibling to keep
   `func/002/a` from growing into its own god-screen — deferred, monitored, not acted on now.

None of these change the **Decision** or the **Decision matrix** above — `func/002/a` still scores
highest, for the same reasons. They change *how well-specified* that decision is before code is
written, which is precisely what a pre-implementation gate is for. Full reasoning for each point,
and the complete corrected specification, is in
[`FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md`](FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md).

Implementation still does not begin until the user replies
**"APPROVE FINANCIAL ECONOMETRICS ARCHITECTURE"** — that confirmation now applies to the
*corrected* specification, not the pre-review draft.
