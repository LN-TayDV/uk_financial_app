# FINANCIAL ECONOMETRICS SYSTEM UPGRADE PLAN

**Status: MASTER SYNTHESIS — AUDIT ONLY, NO CODE.** Synthesizes
[`ECONOMETRIC_SCREEN_AUDIT.md`](ECONOMETRIC_SCREEN_AUDIT.md),
[`TIME_SERIES_CAPABILITY_MATRIX.md`](TIME_SERIES_CAPABILITY_MATRIX.md),
[`FORMULA_INTEGRATION_MATRIX.md`](FORMULA_INTEGRATION_MATRIX.md),
[`MODEL_SCREEN_MAPPING.md`](MODEL_SCREEN_MAPPING.md),
[`DATA_ECONOMETRIC_READINESS.md`](DATA_ECONOMETRIC_READINESS.md),
[`SCREEN_UPGRADE_PRIORITY.md`](SCREEN_UPGRADE_PRIORITY.md), and
[`ECONOMETRIC_PRODUCT_GAP_ANALYSIS.md`](ECONOMETRIC_PRODUCT_GAP_ANALYSIS.md) into the remaining
phases (5, 8, 9, 11, 12, 18, 19, 20) and the 12 required Final Report questions.

**Per the brief's Implementation Gate: this document ends the audit. No code, no components, no
routes, no database changes follow from it without separate explicit direction.**

---

## Phase 5 — Econometric Capability Audit (cross-cutting synthesis)

Checked against the full capability list — Descriptive Statistics, Correlation, Covariance,
Regression, Time Series, Stationarity, Autocorrelation, Lag Analysis, Forecasting, Volatility, Risk
Quantification, Scenario Analysis, Trend Analysis, Seasonality, Growth Decomposition, Sensitivity
Analysis, Cross-sectional Analysis, Panel Analysis — against the *actual* per-screen findings
(not a blanket "add econometrics everywhere"):

| Capability | Naturally fits today | Reasoning |
|---|---|---|
| Descriptive Statistics | `func/002/a`'s Universal Data Profiling (already shipped, Phase A) | Already the correct, single home |
| Regression / Correlation / Covariance | `func/002/a` (OLS shipped), linked from APAR001/002, CFO101, CF002 | Confirmed by Model-Screen Mapping |
| Time Series / Autocorrelation / Stationarity / Lag Analysis | `func/002/a`'s Time Series tab (ADF shipped; AR/MA/ARMA registry-only pending Phase D) | Same pattern |
| Forecasting | CF002_A is the one screen where this is a *natural*, business-relevant extension (13-week horizon already exists) | Confirmed Priority-2 candidate |
| Volatility / Risk Quantification | CF004_A, CFO003_A as future *consumers* — **not natural today**, blocked on missing market data | Correctly deferred, not force-fit |
| Scenario Analysis | Already present (CF002_A's 3 scenarios, CFO003_A's Monte Carlo, CFO004_A's sensitivity heatmap) — these are *existing* capabilities, not gaps | No action needed |
| Trend Analysis / Growth Decomposition | Already present as Δ/CAGR on most TS-2 screens — the *upgrade* is adding significance testing (via `func/002/a`), not adding trend display (already there) | Confirmed in Screen Upgrade Priority |
| Seasonality | **No screen has a natural home for this** — no series in the fleet is long enough (needs ≥2 full cycles, i.e. ≥8 quarters minimum for quarterly seasonality, realistically ≥12-16) to detect seasonality reliably, and none of the audited series show an a priori reason to expect a seasonal pattern (DSO/DPO/ROE are driven by business cycles and policy, not calendar seasonality) | Not recommended anywhere — an honest "no natural home" finding, not an oversight |
| Sensitivity Analysis | Already present (CFO004_A's 3×3 heatmap, CFO008_A's 5-point EFN table) | Existing capability, not a gap |
| Cross-sectional Analysis | CFO007_A (peer benchmarking) is the only real candidate, and it's already doing this | Existing capability |
| Panel Analysis (true multi-entity panel) | **No natural home anywhere** — confirmed in `MODEL_SCREEN_MAPPING.md`, no screen holds multi-entity data | Correctly out of scope; would need a new data source, not a new screen |

## Phase 8 — Natural Home synthesis

Answered exhaustively in `MODEL_SCREEN_MAPPING.md`'s two tables (model→screen and quantity→model-
output). Restated as the general pattern that emerged: **historical financial data upgrades belong
on the statement/ratio screen that already owns that data** (DuPont stays on CFO001, DSO stays on
APAR001) — **model *execution* belongs exclusively in `func/002/a`** — and **the connection between
the two is always a link, never a duplicated UI.** Volatility explicitly belongs conceptually to
Risk/Market screens (CF004, CFO003) as *consumers*, never to the Formula Library, matching the
brief's own example.

## Phase 9 — Settings / Data Configuration Audit

| Setting | Already supported | Missing | Scope |
|---|---|---|---|
| Data frequency | Implicit per-screen only (no shared field) | Explicit frequency metadata on the panel itself | **Global Data Configuration** — belongs in `DATA102_A`'s field-mapping registry, not a new settings screen |
| Period selection | Yes — `SYS105_A` | — | Already correct |
| Date range / observation window | No | Would be useful for `func/002/a`'s series selection, but is **analysis-specific**, not global | **Analysis-specific** — belongs inside `func/002/a`'s own Data Source Selector (already the plan), not Settings |
| Data source | Yes — `DATA101_A` | — | Already correct |
| Data version | Only `CF002_A`'s lock status | A general concept, but only worth adding **if and when** cross-screen `time_series` sourcing is built (Gap Analysis) | Deferred, tied to that future work, not a standalone Settings addition |
| Missing-value policy | No | Needed once cross-screen sourcing exists | **Analysis-specific** (per-model in `func/002/a`, e.g. "reject on gap" vs "warn on gap" — already partly implemented via the eligibility gate's missingness dimension) |
| Transformation policy (log/differencing) | Partially — `func/002/a`'s eligibility gate already has a `transformation_validity` dimension | UI to *choose* a transform is Phase-D+ scope | **Analysis-specific**, already correctly scoped to `func/002/a`, not Settings |
| Return calculation convention | No | Would matter once market data exists | **Analysis-specific**, deferred with the market-data gap |
| Outlier policy | No | Not yet needed — no model in Phase A requires it | **Should NOT be added yet** — no current use case, avoid speculative config |
| Aggregation/Resampling | No | Not yet needed | **Should NOT be added yet** — same reasoning |

**Explicit answer to the brief's warning**: Settings should **not** become a giant econometric
config page. Everything above that's genuinely needed is **already** scoped to live inside
`func/002/a` itself (analysis-specific), not `SYS*`/`DATA10*` (global). The only global-Settings-
layer gap worth naming is frequency metadata on `DATA102_A`'s existing mapping registry — a small,
additive field, not a new screen or a new settings section.

## Phase 11 — Diagnostic Capability Audit

The approved pipeline (`Universal Profiling → user selects model → family-specific pre-estimation
diagnostics → Model Estimate → post-estimation diagnostics → Accept/Reject`) is **already fully
implemented in `func/002/a`** as of Phase A — this phase of the current audit is confirming *no
change is needed*, not proposing one. Specifically:

| Diagnostic moment | Where it lives today | Should it move? |
|---|---|---|
| Universal profiling | Inline, `func/002/a`'s Data Source step | No — correctly inline, not a separate screen |
| Pre-estimation (family-specific) | Inline within the model workspace | No |
| Post-estimation | Inline, `<details>` panel + persistent reliability banner | No |
| Standalone diagnostic formulas (#511-519) | `func/001/a`'s Formula Registry (backend-complete; UI visibility is the one open Deviation-1 item) | No — correctly a Formula Registry category, not a "Diagnostics Screen" |

**No screen in the 72-screen fleet needs its own diagnostics tab/panel/modal** beyond what
`func/002/a` already has — confirmed by the Model-Screen Mapping's finding that no source screen
hosts model execution itself. A generic standalone "Diagnostics Screen" (explicitly warned against
in the brief) is correctly **not** recommended anywhere in this audit.

## Phase 12 — Quantification Audit

| Existing calculated quantity | Screen | Could be enriched by econometric output? | Verdict |
|---|---|---|---|
| ROE / DuPont components | CFO001_A | Marginally — n=8 too thin for a meaningful model-based enrichment | Not yet, revisit after `MaxHistory` increase |
| Z-Score | CFO002_A | Same — n=12 thin | Not yet |
| DSO/DPO | APAR001/002_A | Yes — AR(1) trend-significance is a real enrichment | **Yes, Priority 2** (already captured in Model-Screen Mapping) |
| Cash forecast | CF002_A | Yes — AR/ARMA-estimated driver forecast is a real enrichment over deterministic scaling | **Yes, Priority 2-3** |
| CAPM required return | CFO101_A | Yes — rolling-β makes "required return" a genuinely estimated quantity instead of an assumed one | **Yes, Priority 2** |
| FX hedge compliance | CF004_A | Yes, in principle (volatility-based risk) — blocked on missing market data | Not yet — data gap, not a design gap |
| Monte Carlo VaR/CVaR | CFO003_A | Yes, in principle (real fitted volatility replacing the illustrative static one) | Not yet — same data gap |

**No duplication risk found**: every "yes" above routes through `func/002/a`'s existing
Quantification mechanism (Model Run Output → Formula Evaluate → Result, shipped in Phase A) — none
of them require building a second execution path.

## Phase 18 — Proposed Final Product Architecture

Adapted to the actual 72-screen system (not copied blindly from the brief's example):

```
DATA
├── Data Management         (DATA001-006_A — existing, adequate)
├── Data Quality            (DATA103_A + func/002/a's eligibility gate — partially wired,
│                            the data_quality↔eligibility link is the one open backend gap)
└── Data Configuration      (DATA101_A/DATA102_A — existing; +frequency metadata field, Phase 9)
        ↓
KNOWLEDGE
├── Formula Registry        (func/001/a — 510 + 9 STATISTICAL_DIAGNOSTICS formulas; UI catalog
│                            append for #511-519 is the one open item, Deviation 1)
└── Model Registry          (func/002/a's backing registry — 23 models, shipped Phase A)
        ↓
ANALYSIS  (— NOT a new layer of screens; these are labels for EXISTING screens' existing role —)
├── Financial Analysis      CFO001/002/007/010, APAR001/002/003, CF001/003
├── Capital & Strategy      CFO003/004/006/008/009/011, CFO101
├── Cash & Liquidity        CF002/004, DATA005
└── Governance & Readiness  DATA001, GOV001, SYS105 (deliberately NOT analytical — Phase 16)
        ↓
MODEL EXECUTION
└── func/002/a               (single execution surface for all 23 models — no duplication)
        ↓
RESULT
├── Diagnostics              (inline in func/002/a, per Phase 11 — not a separate screen)
├── Quantification            (Model Run Output → Formula Evaluate, shipped Phase A)
├── Forecast                  (func/002/a's forecast panels, Phase D+ for AR/ARMA)
└── Decision Support          (HOME001_A's existing dashboard role — consumes, doesn't compute,
                               per the "no God Screen" rule already established)
```

The key adaptation from the brief's generic template: **"ANALYSIS" is not new screens** — it is a
*label* applied to the 20-odd existing screens that already do financial/capital/cash analysis.
The only genuinely new architectural layer versus the pre-Phase-A system is **MODEL EXECUTION**
(`func/002/a` itself, already built).

## Phase 19 — Time-Series Maturity Model, mapped to the 72 screens

| Level | Definition | Screens at this level today | Path to next level |
|---|---|---|---|
| LEVEL 0 — Static | No time dimension | 33 screens (all Do-Not-Upgrade list) | N/A — correctly static |
| LEVEL 1 — Time-Aware | Has dates/periods, little analytical function | 14 screens (roadmaps, cached viewers, event-indexed logs) | Case-by-case; several correctly stay here (Phase 16) |
| LEVEL 2 — Descriptive Time Series | Trend/growth/Δ/rolling/historical comparison | 10 screens (CFO001/002/007/010, CF002/003, APAR001/002/003) | **This audit's main lever**: link to `func/002/a` for significance testing, without leaving Level 2 display behind |
| LEVEL 3 — Statistical Time Series | Sufficient freq+N+quality for real modeling | **0 screens natively; 3 reachable via func/002/a link today** (APAR001, APAR002, CF002) | Raise `MaxHistory` (Foundation phase) to bring CFO001/002/007/010 into range |
| LEVEL 4 — Econometric Models | AR/ARMA/VAR/GARCH actually running | `func/002/a` only (by design — Architecture Contract "no duplication across 10 screens") | Phase D-F of the roadmap below |
| LEVEL 5 — Forecasting/Risk/Quantification | Real model output feeding a business decision | `func/002/a`'s Quantification tab (shipped, Phase A) — consumers (CFO101, CF002) partially wired | Phase G |
| LEVEL 6 — Decision Intelligence | HOME001_A-style synthesis across multiple model outputs | Not yet — HOME001_A today only aggregates *formula* output, not *model* output | Long-term, after Phase G proves out at least 2-3 model-linked screens |

## Phase 20 — Implementation Roadmap

*(Presented for review only, per the brief's Implementation Gate — no phase begins without
separate explicit approval, matching how the Financial Econometrics architecture itself was gated.)*

### PHASE A — Foundation / Data Readiness
**Already shipped** (see `PHASE_A_IMPLEMENTATION_AUDIT.md`) — Model Registry, Formula Registry
extension, eligibility gate, OLS/NLS/ADF engines, `func/002/a`. **Two small carry-overs from this
audit belong here**: (1) close Deviation 1 (append #511-519 to `func/001/a`'s frontend catalog),
(2) raise `DATA006_A`'s `MaxHistory` cap — *screens affected*: `func/001/a` (additive), `DATA006_A`
(config change, not a UI redesign) — *dependencies*: none — *data requirements*: none new —
*risks*: low (both additive) — *acceptance*: #511-519 visible in `func/001/a`'s category list;
CFO001/002/007/010's panels grow past their current 8-12Q ceiling on next data load.

### PHASE B — Formula Integration
Wire the 12 `Duplicate Formula` findings from `FORMULA_INTEGRATION_MATRIX.md` to call
`func/001/a`'s existing evaluate API instead of re-deriving locally. *Screens affected*: CFO001/
002/003/004/006/009, CF001/003, HOME001. *Dependencies*: none (infrastructure already exists).
*Data requirements*: none new. *Risks*: low — behavior should be numerically identical, still worth
a before/after regression check per screen. *Acceptance*: each screen's displayed value is now
sourced from a live evaluate call, not local arithmetic, with no visible change to the number shown.

### PHASE C — Time-Series Upgrades (display layer)
Add Δ/growth columns where missing (CFO010_A) and formalize CAGR where partial (CFO007_A) — pure
display upgrades, no new backend. *Screens affected*: CFO007_A, CFO010_A. *Dependencies*: none.
*Risks*: minimal. *Acceptance*: both screens show a consistent Δ/CAGR treatment matching APAR001's
existing pattern.

### PHASE D — Econometric Integration (link buttons)
Add "Phân tích xu hướng →" link buttons from APAR001_A/APAR002_A/CFO101_A/CF002_A into
`func/002/a`, pre-loading the relevant series. Enable AR(1)/AR(2) in the Model Registry (currently
`REGISTRY_ONLY`, engine not yet built). *Screens affected*: APAR001/002, CFO101, CF002 (link only,
no analytical logic added to these screens themselves), `func/002/a` (new AR engine).
*Dependencies*: Phase A. *Data requirements*: benefits from Phase A's `MaxHistory` increase but not
blocked by it. *Risks*: medium (new MLE-adjacent estimation code, though AR(1) closed-form-adjacent
so lower risk than full ARMA). *Acceptance*: APAR001's DSO series can be AR(1)-fit and forecast
from a one-click link, with the same reliability-labeling guarantees as OLS.

### PHASE E — Model Execution (cross-screen data sourcing)
Build the real `time_series` data-source resolver so `func/002/a` can read APAR001/CFO001's series
directly instead of requiring manual paste. *Screens affected*: none visibly (backend + `func/002/a`
only). *Dependencies*: Phase D. *Risks*: medium — must not silently launder mock data as "real";
requires the same honesty discipline Phase A applied to manual entry. *Acceptance*: `func/002/a`'s
Data Source Selector shows APAR001's DSO series as a selectable, versioned reference, not just
free text.

### PHASE F — Quantification / Forecasting
Wire CFO101's rolling-β and CF002's AR-based driver forecast as opt-in enrichments of their
existing displays, using Phase A's already-shipped Quantification mechanism. *Screens affected*:
CFO101_A, CF002_A. *Dependencies*: Phase D, E. *Risks*: medium (must preserve manual-entry as
default/fallback, per the Architecture Contract). *Acceptance*: both screens' enriched values carry
full Model Run Record provenance, reachable by the user, manual entry still works if declined.

### PHASE G — Advanced Models (contingent, not scheduled)
GARCH family, Fama-French, Variance Ratio, cointegration/VECM/Johansen — **all contingent on a
market-data integration project outside this roadmap's scope**, named here only so the sequence is
complete. *Screens affected*: CF004_A, CFO003_A (as consumers). *Dependencies*: a new data source
this audit does not scope. *Risks*: high (new data pipeline). *Acceptance*: not defined until the
data-sourcing decision is made.

---

## Final Report — 12 Questions

**1. What can Financial Econometrics naturally add to the existing 72 screens?**
Statistical rigor behind trends already displayed (significance testing on DSO/DPO/ROE/Z-Score
trends), a real forecast on the one screen that's already forward-looking (CF002), and an estimated
rather than assumed CAPM β (CFO101) — all via links into `func/002/a`, none via new screens.

**2. Which screens should be upgraded?**
Ranked: APAR001_A, APAR002_A, CFO101_A, CF002_A (Priority 1-2, `MODEL LINK`/`MODEL EXECUTION LINK`)
· CFO001_A, CFO002_A, CFO003_A, CFO004_A, CFO006_A, CFO009_A, CF001_A, CF003_A, HOME001_A
(`FORMULA INTEGRATION`, moderate value, low risk) · CFO007_A, CFO010_A, APAR003_A (`MINOR UPGRADE`)
· `DATA006_A` (`MaxHistory`, structural) · `func/001/a` (Deviation-1 close-out).

**3. Which screens should NOT be changed?**
33 screens — full list and reasoning in `SCREEN_UPGRADE_PRIORITY.md`'s Phase 16 table: every pure
settings/CRUD/import-dialog screen, `GOV001_A`, `HOME001_A`, `CBM002-006_A`, the one-shot appraisal/
policy tools (CFO004/006/008/009/011), `SYS105_A`, and all 15 `demo/*` screens.

**4. Which screens can become Time-Series capable?**
Already TS-2: CFO001/002/007/010, CF002/003, APAR001/002/003 (10 screens). Realistically reachable
toward TS-3 today: APAR001, APAR002, CF002 (3 screens) — full detail in
`TIME_SERIES_CAPABILITY_MATRIX.md`.

**5. Which screens can become Econometric-analysis capable?**
Same 3 (APAR001, APAR002, CF002) plus CFO101 as a *consumer* of an econometric output (rolling β) —
these 4 are the audit's concrete near-term target list.

**6. Which screens can consume outputs from `func/002/a`?**
CFO101_A (β), CF002_A (driver forecast), and — once market data exists — CF004_A and CFO003_A
(fitted volatility). Full reasoning in `MODEL_SCREEN_MAPPING.md`'s second table.

**7. Which capabilities belong in `demo/001/a`?**
None from this audit — confirmed unchanged from the prior Integration Audit's finding: `demo/001/a`
is a UI-pattern reference catalog, not a functional-domain screen, and none of the 72 screens' real
capabilities belong there.

**8. Which capabilities belong in `func/002/a`?**
All 23 models' execution (already shipped for 3, registry-only for 20), the Quantification
composer, and — per Phase E of the roadmap — the eventual cross-screen `time_series` resolver's
consuming UI. Nothing else in the fleet should host model execution (Model-Screen Mapping's central
finding: zero `NEW SCREEN` or `ADD SUBMODULE` recommendations).

**9. Which capabilities belong in Settings/Data Configuration?**
Only frequency metadata on `DATA102_A`'s existing mapping registry, and (already existing) the
data-quality staleness flags on `DATA103_A` — both additive to screens that already exist, per
Phase 9. Nothing else; Settings should not grow a statistical-configuration section.

**10. Which capabilities belong in existing Financial Analysis/Risk/Valuation screens?**
Live formula-evaluate wiring (Phase B) and the display-layer Δ/CAGR formalization (Phase C) — both
stay entirely within CFO001-011, CF001-004, APAR001-003's existing UI shape, no new tabs.

**11. Which genuinely require a new screen?**
**None.** This is the audit's headline finding (`ECONOMETRIC_PRODUCT_GAP_ANALYSIS.md`) — every real
gap either fits an existing screen additively or is a backend/data-layer prerequisite (market-data
sourcing, `MaxHistory`, the `time_series` resolver) that no screen, new or existing, can address by
itself.

**12. What is the minimum set of changes required to substantially improve the analytical power of
the existing system?**
In priority order: (a) raise `MaxHistory` — one config change, upgrades 7 screens' data readiness
at once; (b) close Formula-Integration Deviation 1 and the 12 duplicate-formula findings — pure
wiring, no new logic; (c) 3-4 link buttons from APAR001/002, CFO101, CF002 into the already-built
`func/002/a`; (d) enable AR(1) in the Model Registry (the one genuinely new engine this roadmap
calls for before Phase G). Everything else is either already shipped (Phase A) or correctly
deferred pending a market-data decision outside this audit's scope.

**[Superseded by the Architecture Challenge Review below — CFO101 and CF002 turned out, on a
deeper economic-meaning pass, to be blocked/weaker than stated here. See §9 and §11 of the Final
Architecture Decision.]**

---

# FINAL ARCHITECTURE DECISION

> **⚠ SUPERSEDED IN PART — 2026-09-01, same day, later correction.** After this Final Architecture
> Decision was approved, the user identified that its data-readiness claims (§6 MaxHistory target,
> §7 Model Tiering's "data sufficient now" claims, §11's APAR001/002 "ready now" conclusion) were
> drawn from **UI-displayed mock values never verified against real backend data**. A direct
> source-code verification pass (reading every relevant screen's own `.vm.ts`, confirmed "Phase 0 —
> chưa có BE" on every one) found this concern was correct — see
> [`REAL_DATA_READINESS_REASSESSMENT.md`](REAL_DATA_READINESS_REASSESSMENT.md) for the full,
> verified correction, and [`SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md`](SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md)
> / [`OBSERVATION_TYPE_ARCHITECTURE.md`](OBSERVATION_TYPE_ARCHITECTURE.md) for the supporting
> reference architecture. **The architectural conclusions below (§1-5, §8-10, §12) remain valid** —
> none depended on any screen's data being real. **§6, §7, and §11's specific data-availability
> claims are corrected as follows** (read inline notes at each): `MaxHistory` is not a real
> Data-Foundation lever (it gates a mock upload dialog with no backend at all) — real Data
> Foundation means wiring screens to `InsightService`'s already-real `dupontRange`/`zscoreRange`
> endpoints and extending `aparAging()` into a real period-indexed series, not adjusting a config
> constant. APAR001/002 remain the right *semantic* first-use-case target (§11's reasoning holds)
> but are `UNVERIFIED`, not "ready now," pending that real wiring. See the Reassessment document's
> "Final Decision Gate" section for the complete, itemized Still-Valid / Unverified / Invalidated
> breakdown.

**Architecture Challenge Review — 2026-09-01.** Requested by the user specifically to
*re-litigate*, not confirm, the prior audit's conclusions — where this section corrects or
supersedes something written above, that is noted explicitly rather than silently smoothed over.
This is the terminal deliverable for this audit cycle. **No 72-screen re-audit was re-run; no new
scattered documents were created**, per the user's explicit instruction — everything below is
reasoning over data already gathered.

## 1. Core Problem

The system does not lack screens, UI patterns, or execution infrastructure — Phase A proved the
execution layer works end-to-end with real statistics. **The core problem is that the system's
"time series" are, on closer inspection, three structurally different kinds of data wearing the
same label, and only one of them is actually ready for econometric use today:**

1. **Thin-but-real historical panels** (quarterly BCTC-derived: DuPont, Z-Score, CAPEX; monthly:
   DSO/DPO) — genuinely observed history, capped by `DATA006_A`'s `MaxHistory`, currently N≤24.
2. **Forward-looking deterministic projections** (CF002's 13-week cash forecast, CBM001's
   multi-period model, SYS102's tax roadmap) — these are **not historical observations at all**;
   you cannot fit a model to a scenario you generated yourself. This was miscounted as "time-series
   ready" in the original audit (§5 below corrects this).
3. **Data that structurally doesn't exist yet** (daily/weekly market prices, factor returns,
   systematic return series) — not a depth problem, a *source* problem; no `MaxHistory` change
   touches it.

The original audit's framing ("the bottleneck is `MaxHistory`") was **directionally right but
imprecise** — it correctly identified data as the dominant constraint, but understated that data
constraint's structure. Fixing #1 alone (raise `MaxHistory`) does not fix #2 or #3, and the roadmap
below is revised to say so explicitly.

## 2. System Bottleneck Ranking

| Rank | Bottleneck | Severity | Reasoning |
|---|---|---|---|
| **1** | **Data** (in its three distinct forms above) | Critical | The absolute ceiling on everything else — no architecture or UI work changes what a 24-observation panel or a non-existent return series can support |
| **2** | **Integration** (cross-screen `time_series` sourcing, link buttons) | High | Even where data is *already* sufficient (APAR001/002), the value is stranded — nothing auto-flows into `func/002/a` yet (manual paste only, Phase A's disclosed scope limit) |
| **3** | **Econometric engine coverage** (AR/ARMA/VAR engines not yet built) | Medium-High | Blocks the *next* tier of models even where data would technically allow them |
| **4** | **Statistical capability** (diagnostics, eligibility gate) | Low | Already substantially solved — Phase A shipped the 7-dimension gate, pre/post diagnostics, reliability labeling |
| **5** | **Formula duplication** (12 screens re-deriving instead of calling `func/001/a`) | Low | Real but cosmetic/maintenance-only — doesn't block any capability, just adds drift risk |
| **6** | **Architecture** (registries, execution primitives, Model Run Record) | Resolved | Not a current bottleneck — Phase A's contract-compliant build closed this |
| **7** | **UI** | Not a bottleneck | `func/002/a` works, is usable, is not the constraint on anything |

**Ranking rule applied**: severity = how many *currently-buildable* capabilities remain unrealized
because of this factor, not how large the code change would be. Architecture and UI rank last
specifically because they are already *not* blocking anything — spending more effort there would
be optimizing a non-bottleneck (a classic mistake the user's framing was explicitly trying to avoid).

## 3. Revised Architecture

No structural change to the Phase-A-approved architecture (2 execution primitives, 2 registries,
`func/002/a` as sole execution surface) — that part of the review holds. **One addition**: the
dependency chain the user proposed is confirmed correct in shape but needed one missing node,
found by the Q5 economic-meaning review below:

```
DATA HISTORY DEPTH  (quarterly panel, MaxHistory)
        +
DATA HISTORY EXISTENCE  (does a genuine OBSERVED series even exist — not a forward projection)
        +
DATA SOURCE BREADTH  (market/return data — currently absent entirely)
        ↓
TIME SERIES LENGTH & TYPE
        ↓
STATISTICAL POWER  (n vs. each model's hard_floor/recommended)
        ↓
MODEL ELIGIBILITY  (registry_status + eligibility gate — already built, Phase A)
        ↓
ECONOMETRIC CAPABILITY  (engine exists AND data passes the gate)
        ↓
ECONOMIC MEANING CHECK  ← ADDED. "Is this a meaningful question for this specific variable?"
        ↓                  Skipping this step is exactly how CF002 and CFO101 got
        ↓                  over-classified as near-term-ready in the original audit (§9, §11).
FINANCIAL INSIGHT / DECISION VALUE
```

The user's original chain implicitly assumed "statistical power → capability → insight" is a
straight line. It is not: a model can be statistically *runnable* (data clears the gate) and still
be *meaningless* (CF002's forward scenario has no history to fit; CFO101's β needs data that
doesn't exist at all). The Economic Meaning Check is not decorative — it is the exact step that
changes this review's answer to Question 5 from the prior audit's.

## 4. Dependency Graph — Three Bottleneck Categories, Not One

```
┌─────────────────────────────┐   ┌──────────────────────────────┐   ┌───────────────────────────┐
│ QUARTERLY PANEL DEPTH        │   │ HISTORICAL-OBSERVATION        │   │ MARKET-DATA SOURCE         │
│ (MaxHistory, N≤24 today)     │   │ EXISTENCE (weekly cash        │   │ EXISTENCE (daily/weekly    │
│                               │   │ actuals — not currently       │   │ price/return/factor data —  │
│ Blocks: statistical POWER     │   │ captured anywhere)             │   │ absent fleet-wide)          │
│ of OLS/NLS/ADF/AR(1)/VAR-min  │   │                                │   │                             │
│ (models are ELIGIBLE, just    │   │ Blocks: CF002 model-based       │   │ Blocks: FE-M-003, 010-016,  │
│ low-confidence)               │   │ forecasting entirely (no        │   │ 023 (9 of 23 models) AND    │
│                               │   │ history to fit FROM)            │   │ CFO101's rolling-β          │
│                               │   │                                │   │ (needs a return series)     │
│ Fix: raise MaxHistory to a    │   │ Fix: start capturing REALIZED   │   │ Fix: a market-data          │
│ realistic target (§6)         │   │ weekly cash positions as a      │   │ integration project — out   │
│                               │   │ genuine time series (new        │   │ of this roadmap's scope,    │
│                               │   │ capability, not a config change)│   │ a separate decision         │
└─────────────────────────────┘   └──────────────────────────────┘   └───────────────────────────┘
```

These three are **independent** — solving one does not touch the others. This is why "just raise
`MaxHistory`" (the original audit's framing) would have solved only the first, left CF002 broken in
a way no one would have noticed until an AR(1) engine was built and had nothing valid to fit, and
left CFO101/GARCH/Fama-French exactly as blocked as before.

## 5. Three Highest-Leverage Changes

Scored on **system leverage × dependency importance × capability unlock**, not feature appeal —
and revised from the original audit's list once §9/§11's corrections are applied:

1. **Data Foundation clarity + realistic `MaxHistory` target-setting (Phase 0, prerequisite).**
   *Leverage*: touches every quarterly-panel screen's eligibility gate result at once. *Dependency*:
   nothing downstream can be honestly sequenced without knowing the real ceiling. *Unlock*: doesn't
   add a new capability by itself, but converts several `HARD_BLOCK`/thin-sample warnings into
   usable-with-disclosure results. **Elevated to Phase 0** per the user's instruction — every other
   phase's acceptance criteria implicitly assume this number is known and stable.
2. **Formula-integration cleanup** (12 duplicate call-sites → live `func/001/a` evaluate calls).
   *Leverage*: touches 9 screens. *Dependency*: zero — the infrastructure already exists and is
   proven (Phase A). *Unlock*: no new capability, but removes real (if low-severity) drift risk and
   is the only item on this list with **zero technical risk**, making it a legitimate "do it while
   waiting on the data decision" parallel-track item.
3. **APAR001/002 → `func/002/a` link + AR(1) engine.** *Leverage*: the only screen pair in the
   entire fleet with (a) sufficient real historical observations AND (b) a statistically defensible
   AND economically meaningful stochastic process to model (persistence in collection/payment
   behavior). *Dependency*: needs the AR(1) engine built (not yet — currently `REGISTRY_ONLY`) but
   does **not** need item #1 to deliver initial value (N=24 already clears AR(1)'s hard floor of
   10, just below its recommended 30 — a `Low-confidence`-labeled but real result, exactly the
   honesty the reliability-label mechanism exists for). *Unlock*: the fleet's first genuine
   "historical data → statistically estimated → economically meaningful forecast" pipeline outside
   `func/002/a`'s own shipped OLS/NLS/ADF demo capability.

**CFO101's rolling-β and CF002's model-based forecast are explicitly NOT on this list** — see §9
and §11 for why, and for what would need to be true before they could re-enter it.

## 6. Data History Strategy — `DATA006_A` `MaxHistory`

**Answered precisely, not "tăng lên."** `MaxHistory` governs exactly one thing: the **quarterly
BCTC-derived panel** (`DATA002_A`/`DATA006_A`'s source of truth for CFO001/002/007/010,
APAR003_A, CF003_A). It does **not** govern APAR001/002's monthly DSO/DPO series (a separate
tracking mechanism, already at N=24 independent of this cap) and it does **not** and **cannot**
create daily/weekly market data or historical weekly cash actuals — those are separate data
problems (§4) that a `MaxHistory` change does not touch, however large.

| Frequency | Governed by MaxHistory? | Current N | Realistic near-term target | Aspirational target | Models unlocked at realistic target | Models still blocked even at aspirational target |
|---|---|---:|---:|---:|---|---|
| Quarterly (BCTC panel: DuPont, Z-Score, CAPEX, inventory, B03) | **Yes** | ≤12 (varies by screen, capped ≤24) | **N=20-24** (5-6 years — plausible for a live company with digitized history) | N=40 (10 years — possible for mature companies, not guaranteed) | At N=20-24: OLS/NLS clear `recommended`; AR(1) clears `recommended` (30) only at the aspirational end. At N=40: minimal VAR(2,1) clears `recommended` (40) | Cointegration/VECM/Johansen — even N=40 is below Engle-Granger's `recommended` (50) and far below Johansen's (80); **see §8's conceptual-fit objection — data depth is not the only reason these stay Tier D** |
| Monthly (DSO/DPO — APAR001/002, separate from MaxHistory) | No — separately tracked | 24 | 36-48 (3-4 years) | 60 (5 years) | At 36-48: AR(1)/AR(2) clear `recommended`; ADF/PP/KPSS become genuinely valid (not just "small-sample caveat") | ARMA(p,q) higher-order still marginal even at 60 |
| Weekly (cash actuals) | No — **doesn't exist as a tracked series at all today** | 0 (only a forward 13-week scenario is captured, not history) | N/A — this needs a **new capture mechanism**, not a config change | 52+ (1 year, for any meaningful weekly seasonality/AR work) | Nothing today; AR(1) on cash flow becomes meaningful only once weekly actuals are captured going forward | Everything, until the capture mechanism exists — this is a **new, previously-unstated data-layer gap**, not a `MaxHistory` question |
| Daily/Weekly (market prices, returns, factors) | No — doesn't exist | 0 | N/A — external data-sourcing project | 250+ (GARCH's recommended floor) | Nothing without a new source | FE-M-003, 010-016, 023 (9 models) — permanently, until this project is scoped separately |
| Annual (tax roadmap, SYS102) | No | 5 (forward roadmap) | N/A | N/A | Not applicable — forward config, not a modeling target | — |

**Recommendation**: raise `MaxHistory` for the quarterly panel to **20-24** as a Phase-0 action
(realistic, not arbitrary — it's the point where OLS/NLS cross from `hard_floor`-only to
`recommended`-clearing), explicitly do **not** chase 40+ as a near-term target (diminishing returns
against realistic data availability for most companies using this system), and treat weekly-cash-
actuals capture and market-data sourcing as **separate, unscoped projects**, not sub-tasks of "raise
MaxHistory."

## 7. Model Tiering (all 23, revised)

| Tier | Models | Definition applied |
|---|---|---|
| **Tier A — Implement now** | FE-M-001 (OLS) ✅shipped · FE-M-002 (NLS) ✅shipped · FE-M-007 (ADF) ✅shipped · **FE-M-004 (AR(1) only)** — engine not yet built, but data-eligible today on APAR001/002 (N=24 clears hard_floor=10) | Data sufficient now (with disclosed low-confidence banner where below `recommended`) |
| **Tier B — Enable after realistic data upgrade** (Phase-0 target N=20-24 quarterly / 36-48 monthly) | FE-M-005 (MA(1)) · FE-M-008 (PP) · FE-M-009 (KPSS) · FE-M-017 (VAR, 2-var/1-lag only) · FE-M-018 (Granger) · FE-M-019 (IRF/FEVD, point estimate only — bands stay unreliable even here) | Directly depends on the Phase-0 depth increase to move from "technically eligible, heavily caveated" to "genuinely `recommended`-clearing" |
| **Tier C — Architecture ready, disabled, blocked on a missing DATA SOURCE (not depth)** | FE-M-003 (Fama-French) · FE-M-010…016 (entire GARCH family, 7 models) · FE-M-023 (Variance Ratio) | Registry entry complete, `registry_status=REGISTRY_ONLY`, correct reason already surfaced in the UI — no amount of `MaxHistory` tuning changes this; needs a market-data project |
| **Tier D — Not justified for this use case** | FE-M-006 (ARMA p,q>1) · FE-M-020 (Engle-Granger cointegration) · FE-M-021 (VECM) · FE-M-022 (Johansen) | **Reclassified from the original audit's "pending data upgrade."** Two independent reasons, not one: (a) data depth required (10-20 years of quarterly history) is unrealistic for this system's actual operating context (a live corporate monitoring tool, not a macro research panel); (b) **conceptual fit** — cointegration theory targets I(1) processes like asset prices or macro rates that plausibly random-walk; a company's own financial ratios (DSO, leverage, ROE) are typically theorized to be *mean-reverting by construction* (bounded by business logic), making "does this ratio have a unit root" a much weaker economic prior than for FX rates or yields. Even if data depth were solved, the *economic meaning* of a cointegration test between two of this system's own ratios is questionable — this is the Economic Meaning Check (§3/§4) applied at the model-tier level, not just the screen level. |

## 8. Screen Strategy

Unchanged from the prior audit's central finding, restated with the Tier corrections folded in:
**no screen requires new-screen treatment.** The only change from before: APAR001/002 remain the
clear Tier-A/B link targets; **CFO101 moves out of the near-term link list** (§9) and into the same
"contingent on market data" bucket as CF004/CFO003's future GARCH consumption; **CF002 is removed
from the link list entirely** pending a new weekly-cash-actuals capture capability (§11), which is
itself a data-layer prerequisite, not a screen change.

## 9. `func/002/a` Final Role

**One-sentence definition:**

> `func/002/a` is the single, centralized workbench where a genuinely observed (not projected)
> time series drawn from the system's own screens is checked against a model's data-eligibility
> requirements, estimated using a registered econometric method, diagnosed for statistical
> validity, and returned with a reproducible, versioned, plain-language-interpreted result — it
> never itself defines business KPIs and never duplicates a model's estimation logic elsewhere.

**Boundary, precisely:**

| Layer | Owns |
|---|---|
| `func/001/a` | Deterministic **Formula Evaluate**: known inputs → one closed-form output. No sample, no estimation, no uncertainty. |
| Business screens (CFO*, CF*, APAR*, CBM*, etc.) | **Domain context + KPI + operational interpretation.** They own *what the number means for the business*; they do not own *how a model is estimated*. |
| `func/002/a` | **Statistical/econometric experimentation and Model Estimate execution.** Owns the sample-based fitting step and its diagnostics — the *only* place in the fleet that estimates anything from a data sample. |
| Quantification layer | See below — **not a fourth physical layer**, a cross-cutting composition mechanism. |

### II.A/B answered directly (what `func/002/a` actually is today)

```
ALREADY EXISTS (verified live, Phase A)          MISSING (honest, per-item)
├── Screen ✅                                      ├── Statistical engine: PARTIAL
├── Route ✅                                        │   (OLS/NLS/ADF real; AR/MA/ARMA/VAR/GARCH
├── UI shell ✅ (4 model-family tabs + Results)      │    engines not built — registry-only)
├── Data binding: PARTIAL                          ├── Econometric engine: MOSTLY MISSING
│   (manual entry only — real backend compute,     │   (20 of 23 models registry-only, honest
│    NOT a mock — but no automatic cross-screen     │    ineligibility reasons shown, not hidden)
│    read from APAR001 etc. yet)                   ├── Model execution: PARTIAL (3 of 23 real)
├── Formula capability: N/A (not its job —          ├── Diagnostics: DONE for the 3 shipped models,
│   func/001/a's job)                               │   MISSING for everything else (ships with
├── Navigation ✅ (registered, reachable, tested)    │   its model, not built ahead of need)
                                                     ├── Data history: MISSING (this is a DATA
                                                     │   problem, not a func/002/a problem — see §6)
                                                     └── Interpretation layer: DONE (deterministic
                                                         template-based, matches architecture spec)
```

**This is not a mock UI.** Every number shown for OLS/NLS/ADF in `func/002/a` today is a real,
independently-verifiable computation (confirmed via known-answer backend tests and live browser
runs in `PHASE_A_IMPLEMENTATION_AUDIT.md`). What's missing is **breadth** (20 more models' engines)
and **reach** (automatic cross-screen data sourcing) — not depth of what's already there.

## 10. Financial Quantification Boundary

**Not a fourth layer, a cross-cutting composition mechanism** — restating and sharpening the
Architecture Spec's original finding now that the user has flagged it as still unclear:

- **What it is**: a record that says "this specific number came from combining a Formula Evaluate
  call with a Model Run's output" — in the common case, literally *is* a `func/001/a` Formula
  Evaluate call where one input is sourced from a `func/002/a` Model Run instead of typed by hand.
- **Where it physically lives today**: `func/002/a`'s "Kết quả & Định lượng" tab — because that is
  *practically* where Model Runs exist to compose from right now. This is a **contingent fact of
  Phase A's build order, not a permanent architectural assignment.**
- **Where it is DESIGNED to be consumed**: any business screen that has a calculated quantity worth
  enriching — CFO101 (Re/WACC, once β is estimable), CFO003 (VaR, once volatility is estimable),
  CF004 (hedge risk, once volatility is estimable). **None of these are wired yet** — precisely
  because all three are blocked on the market-data gap (§4/§7 Tier C), not because Quantification
  itself is unfinished.
- **The clean mental model**: Quantification is not a place, it's an **operation** —
  `compose(Formula Evaluate, Model Run) → Result`. It surfaces wherever a screen has both a formula
  and a relevant model run available. Today that's only `func/002/a` itself, because it's the only
  screen with model runs to compose from. As Tier B/C models come online and business screens start
  consuming them, Quantification composition UI should appear **on those business screens**, not
  stay centralized in `func/002/a` — this is a concrete, named future UI decision (not yet due,
  since no business screen has an eligible model to consume yet).

## 11. Corrections to the Prior Audit (Question 5, in full)

### APAR001/002 (DSO/DPO, monthly, N=24)
**Genuinely econometrics-worthy.** Trend/CAGR (already shown) has no new value from modeling. What
IS new and meaningful: **ADF stationarity test** (answers "has our collection/payment behavior
structurally shifted" — a real operational question) and **AR(1) forecasting** (this month's DSO
plausibly depends on last month's — collections behavior has genuine persistence — a 1-month-ahead
forecast has real early-warning decision value for AR management). ARIMA beyond AR(1): not
justified by data (N=24) or by any evidence of a richer lag structure worth the extra parameters.
Regression: meaningful only if paired with a second causally-relevant driver (e.g. revenue growth)
— already covered by the shipped OLS capability, not a new finding. **Verdict: real econometrics,
real decision value, ready now (Tier A/B).**

### CFO101 (rolling β) — **CORRECTED, downgraded from the prior audit**
Is a rolling-window regression real econometrics? **Yes, unambiguously** — rolling-window OLS is
explicitly one of the book's Level-4 cross-cutting methods, and CAPM-beta estimation is its
textbook use case. **But** the prior audit understated what data it needs: a rolling β requires an
actual **stock-return series and a market-return series**, at a regular frequency — and this data
does not exist anywhere in the fleet, for the exact same reason Fama-French and GARCH don't work
today. **This was a real gap in the prior audit's reasoning** — CFO101 was listed as a near-term
"Priority 2" link target, but on this review it belongs in the *same tier as GARCH/Fama-French*:
architecturally ready (the OLS engine exists, could compute a rolling β today, mechanically), but
blocked on the identical missing market-data source. **Verdict: real econometrics, real decision
value (a market-based cost of equity is more defensible than a typed-in assumption), but Tier C,
not Tier A — moved out of the near-term roadmap.**

### CF002 (13-week cash forecast) — **CORRECTED, downgraded further than CFO101**
Is the current forecast rule-based, statistical, or time-series? **Rule-based/deterministic** —
confirmed, scenario multipliers applied to a scheduled driver set, no estimation involved. Should
it move to model-based forecasting? **Not yet, and not for a data-depth reason** — the deeper
finding: **CF002's "13 weeks" is a forward-looking generated scenario array, not a historical
observed series.** You cannot fit an AR/ARMA model to data you generated yourself — there is
nothing to estimate parameters *from*. A genuine upgrade path would require the system to start
**capturing realized weekly cash positions going forward** as an actual observed history (a new
data-capture capability, not present today, not a `MaxHistory` config change) — then, after
accumulating enough weeks (realistically 52+ for any seasonality, or a bare-minimum ~10-15 for
AR(1) alone), a real model could be fit. **Additionally**: much of the underlying driver data (loan
repayment schedules, contractual recurring expenses, from `DATA005_A`) is **deterministic/
contractual by nature**, not a stochastic process — modeling a fixed loan schedule with AR(1) would
be statistically inappropriate regardless of sample size, since there's no randomness to estimate.
**Verdict: the prior audit's "Priority 2, second-best candidate" ranking is withdrawn.** CF002 is a
strong candidate for a *future* phase once weekly-actuals capture exists, and even then only for the
genuinely stochastic portion of its cash flow (revenue-driven inflows), not the contractual portion.

### Net effect on the roadmap
Of the original "3 best-data screens," **only APAR001/002 survive this review as genuinely
near-term-ready.** This is exactly the outcome the user's Section V warned needed guarding against
("không được mặc định rằng có dữ liệu → phải econometrics hóa") — and it changes §5's Top-3 list
above accordingly (CFO101/CF002 replaced by the Formula-Integration cleanup as the #2 item).

## 12. Explicit Non-Goals

Restated and sharpened from the original Gap Analysis, now with the corrected tiering folded in:

- **Not building AR(1) for CFO002/CFO001's 8-12Q panels** — even at the Phase-0 target of N=20-24,
  these remain thin; wait for real accumulated history, don't force it.
- **Not building CFO101's rolling-β UI** until a market-data source is scoped and approved
  separately — building the UI first would create a control that's permanently disabled, which is
  worse than not building it (a visible broken promise vs. an honest absence).
- **Not building CF002 model-based forecasting** until weekly-cash-actuals capture exists as its
  own, separately-scoped capability.
- **Not chasing cointegration/VECM/Johansen** regardless of future data depth, without first
  re-litigating whether a "long-run equilibrium between two of this company's own ratios" is even a
  meaningful question to ask (§7's conceptual-fit objection) — this is a standing question for a
  future domain-expert review, not assumed answerable by more data alone.
- **Not building a market-data ingestion pipeline as part of this roadmap** — named as a
  prerequisite for 9+ models and one screen upgrade (CFO101), but explicitly out of scope; a
  separate decision for the user to make, not a roadmap line item.
- **Not adding a generic Diagnostics screen, a generic Time-Series screen, or a generic Statistics
  screen anywhere** — confirmed again on this pass; every diagnostic need is already correctly
  homed inline in `func/002/a`'s pipeline (Phase 11 of the prior audit, unchanged by this review).
- **Not moving Quantification composition UI onto any business screen yet** — no business screen
  has an eligible model to consume today (§10); premature to build the consuming UI before the
  model exists.

---

**Per the Implementation Gate: this concludes the Architecture Challenge Review.** No code, no
`DATA006_A` change, no `MaxHistory` increase, no Formula API edits, no duplicate-call-site wiring,
no link buttons, no `func/002/a` changes, no model implementation follows from this document.
Awaiting explicit approval of this Final Architecture Decision before Phase 0 begins.

---

# FINAL ARCHITECTURE DECISION — v2 (RECONCILED)

**2026-09-01, third and terminal pass.** The six questions above were asked again, verbatim, after
two full audit cycles completed since v1: the mock-data correction
([`REAL_DATA_READINESS_REASSESSMENT.md`](REAL_DATA_READINESS_REASSESSMENT.md)) and the full
Backend↔Frontend Capability & Provenance Audit
([`BACKEND_CAPABILITY_INVENTORY.md`](BACKEND_CAPABILITY_INVENTORY.md),
[`BACKEND_FRONTEND_CONNECTION_MAP.md`](BACKEND_FRONTEND_CONNECTION_MAP.md),
[`DATA_CONTRACT_GAP_ANALYSIS.md`](DATA_CONTRACT_GAP_ANALYSIS.md),
[`DATA_FOUNDATION_OPTIONS_ADR.md`](DATA_FOUNDATION_OPTIONS_ADR.md), and siblings). **This section is
the single settled answer — v1 above is preserved for its reasoning trail, not as a live decision.**
Where nothing changed, it says so plainly rather than re-deriving it.

## 1. Core Problem — sharpened, not changed in kind

v1 said the "time series" label was hiding three structurally different kinds of data. That still
holds. What's new, verified by direct code tracing rather than inference: **the fleet's problem is
not depth of data — it's the near-total absence of any real backend *connection* at all.** Zero of
72 screens complete a path to real persisted data; zero complete a path even to the fleet's real
*seed* data (`InsightService`, fully built, genuinely period-indexed, is called by nothing). The
core problem is now stated more precisely: **the system has real computational infrastructure
(formula engine, econometrics engine, a real period-indexed store) sitting almost entirely
disconnected from the screens that would need it, and zero real observed data anywhere to connect
it to even once wiring exists.**

## 2. System Bottleneck Ranking — Data and Integration re-ordered with evidence, not estimate

| Rank | Bottleneck | v1 severity | v2 verdict | What changed |
|---|---|---|---|---|
| **1** | **Data existence** (not depth) | Critical | **Critical, confirmed** | v1 worried about *depth* (N≤24). Verified reality is starker: **no screen holds real observed data at any depth** — `MaxHistory` itself turned out to be a mock-dialog constant with zero backend behind it (§6). The bottleneck was never "not enough," it was "none." |
| **2** | **Integration** (orphan backend↔frontend connections) | High | **High, now precisely counted**: 10 orphan backend capabilities (PATH-C), 10 duplicate-logic instances (PATH-E/E′), 14 screens with real-compute-on-mock-input and no provenance label (PATH-F/G) | Was a reasonable guess in v1; now a verified, exhaustive count via the Connection Map |
| **3** | **Econometric engine coverage** (AR/ARMA/VAR not yet built) | Medium-High | Unchanged | — |
| **4** | **Statistical capability** | Low | Unchanged — still substantially solved by Phase A | — |
| **5** | **Formula duplication** | Low | **Downgraded in urgency, upgraded in precision**: still cosmetic, but now includes a sharper, free-standing finding — `func/ws/formula`'s 6 stub endpoints fake a computation the backend already does correctly elsewhere, a pure backend-only fix | — |
| **6** | **Architecture** | Resolved | Unchanged | — |
| **7** | **UI** | Not a bottleneck | Unchanged | — |

## 3. Revised Architecture

No change to the Phase-A-approved shape (2 primitives, 2 registries, `func/002/a` as sole execution
surface). One addition to the dependency chain, beyond v1's "Economic Meaning Check" insertion:

```
DATA EXISTENCE  ← the actual first gate, sharper than "depth." Nothing downstream matters
        ↓          until a real capture mechanism exists for at least one domain.
DATA HISTORY DEPTH (once existence is solved, THEN depth becomes the relevant question)
        ↓
CONNECTION  ← NEW. Real backend + real screen still isn't enough without a wired path between
        ↓     them — verified via the Connection Map's Path classification, this is an
        ↓     independent gate a real dataset can still fail.
TIME SERIES LENGTH & TYPE
        ↓
STATISTICAL POWER
        ↓
MODEL ELIGIBILITY  (func/002/a's gate — real, shipped, unchanged)
        ↓
ECONOMETRIC CAPABILITY
        ↓
ECONOMIC MEANING CHECK
        ↓
FINANCIAL INSIGHT / DECISION VALUE
```

## 4. Dependency Graph

v1's three-bottleneck-category diagram (quarterly depth / historical-observation existence /
market-data existence) is **confirmed and extended with a fourth, orthogonal category found by the
Connection Map**: **CONNECTION EXISTENCE** — independent of whether data is deep enough or exists at
all, a screen can be blocked purely because nothing wires it to a backend that would otherwise
serve its need (`gov/001/a`↔`certify()/reopen()` is the cleanest example: the data problem doesn't
even apply here, the backend is real and current, and the screen is still disconnected).

## 5. Three Highest-Leverage Changes — reordered using the verified Priority Opportunity Matrix

Scored on **system leverage × dependency importance × capability unlock**, now grounded in the
Connection Map and Data Contract Gap Analysis rather than estimate:

1. **Begin the APAR/DSO Vertical Slice** (extend `InsightService.aparAging()` into a real
   period-indexed series + start real capture + wire `apar/001,002/a` with provenance labeling).
   *Highest on capability unlock* — the only change on this list that could ever produce real
   econometric readiness, per the `DATA_FOUNDATION_OPTIONS_ADR.md`'s Option E decision. Costlier
   than the other two, but nothing downstream in the econometrics roadmap is reachable without it.
2. **Fix `func/ws/formula`'s 6 stub endpoints** to call the real `FormulaCalculationAppService`
   methods that already exist. *Highest leverage-per-cost* — zero frontend risk (the frontend
   already calls these paths correctly), backend-only change, immediately converts 6 fake results
   into real ones.
3. **Provenance labeling across the 14 MIXED screens.** Cheap, one shared UI pattern, and a
   *prerequisite* for doing any of the rest of this safely — without it, nobody (including future
   reviewers of this same codebase) can tell which displayed numbers are real-on-real,
   real-compute-on-mock, or pure fallback.

**Demoted from v1's list**: wiring `gov/001/a` to `certify()/reopen()` is real and safe but doesn't
unlock new *capability* (§2 of the ADR) — it's a good P1 item, just not top-3 by this specific
formula. CFO101/CF002 remain off this list per v1's §11 reasoning, now reinforced by the Data
Contract Gap Analysis's `MISSING`/`MISMATCH` verdicts for both.

## 6. Data History Strategy — `MaxHistory`, finally and fully settled

**v1's "raise `MaxHistory` to N=20-24" recommendation is withdrawn, not just caveated.**
Confirmed by direct source reading: `MaxHistory` is a client-side constant
(`MAX_HISTORY[grain]` in `data006.a.vm.ts`) that gates a **mock upload-preview dialog which calls no
API at all** — `"OP-05: Upload — parse + preview (mock, không gọi API thật)"`. There is no backend
ingestion pipeline for it to gate. Changing this constant creates zero real historical observations
anywhere in the system, at any frequency.

**What replaces it**: the target-N *reasoning* from v1 remains statistically sound and is preserved
as the goal for whatever real mechanism eventually exists — restated below, now explicitly
decoupled from `MaxHistory`:

| Frequency | Real ingestion mechanism today | Target N (statistical reasoning, unchanged from v1) | Models unlocked |
|---|---|---:|---|
| Monthly (DSO/DPO) | **None yet** — `aparAging()` returns a scalar, not a series (confirmed `MISMATCH`, `DATA_CONTRACT_GAP_ANALYSIS.md`). The Vertical Slice (§5.1) builds this. | 36-48 (3-4 years) realistic near-term, once real capture begins | AR(1)/AR(2), ADF/PP/KPSS become genuinely valid, not just small-sample-caveated |
| Quarterly (BCTC panel) | **None** — `InsightService.dupontRange()`/`zscoreRange()` are real and period-indexed but hold `seedDemo()` content only, and nothing feeds them real BCTC | 20-24 realistic near-term | OLS/NLS cross into `recommended`-tier confidence |
| Weekly (cash actuals) | **None at all** — confirmed, no screen or backend captures this | N/A until a capture mechanism is scoped (separate, unstarted project) | Nothing until it exists |
| Daily/weekly (market data) | **None** | N/A — external sourcing project | GARCH family, Fama-French, Variance Ratio (9 models) |

**The lesson, stated plainly for the record**: v1 treated a config value as a lever because it
displayed a number that looked like a data-depth setting. It wasn't. This is exactly why the
Backend↔Frontend audit round existed, and it did its job.

## 7. Model Tiering — unchanged

The Tier A/B/C/D classification from v1 (OLS/NLS/ADF/AR(1) = Tier A; MA/PP/KPSS/VAR-minimal = Tier
B; GARCH family/Fama-French/Variance Ratio = Tier C, blocked on a market-data source no `MaxHistory`
correction touches anyway; ARMA-higher-order/cointegration/VECM/Johansen = Tier D, both on data
grounds and on the conceptual-fit objection) is **unaffected by this round's findings** and stands
as-is. The backend/frontend audit clarified *how* data doesn't exist yet; it didn't change *what*
each model needs.

## 8. Screen Strategy — unchanged, reinforced

Still: no screen needs new-screen treatment. `APAR001/002` remain the correct semantic and now
*contractual* first target (§11). `CFO101` and `CF002` remain excluded from the near-term list —
confirmed independently by the Data Contract Gap Analysis (`MISSING` and `MISMATCH` respectively),
not just by the earlier economic-meaning argument.

## 9. `func/002/a` Final Role — answering Section II of the request directly

**A. What is it?** Concretely, verified: **a real, working workbench (option 2 in the user's list —
"đã tồn tại nhưng chưa có [đầy đủ] capability")**, not a UI shell and not a route stub. Confirmed
live in the browser this session: real OLS/NLS/ADF execution, real coefficient tables, real
diagnostics, real persisted Model Run Records. It is **not** "a screen that exists but is empty" —
that concern is answered: it is genuinely functional for 3 of 23 models today.

**B. What's ALREADY EXISTS vs. MISSING, per the requested breakdown:**
```
ALREADY EXISTS                          MISSING
├── Screen ✅                            ├── Statistical engine: PARTIAL (OLS/NLS/ADF real;
├── Route ✅                              │   AR/MA/ARMA/VAR/GARCH not built — registry-only)
├── UI shell ✅ (4 tabs + Results)        ├── Econometric engine: MOSTLY MISSING (20/23 models)
├── Data binding: PARTIAL (manual entry   ├── Model execution: PARTIAL (3/23 real)
│   real, not mock — but no automatic     ├── Diagnostics: DONE for shipped models only
│   cross-screen read yet)                ├── Data history: MISSING — confirmed by this round
├── Formula capability: N/A (func/001/a's │   as an EXISTENCE gap, not just a depth gap
│   job, correctly not duplicated)        └── Interpretation layer: DONE (deterministic
├── Navigation ✅                              templates, matches architecture spec)
```
This table is **unchanged from the prior round's answer** — the backend/frontend audit didn't touch
`func/002/a` itself, only the screens that should eventually feed it.

## 10. Financial Quantification Boundary — unchanged, restated for completeness

Not a fourth layer — a composition operation (`compose(Formula Evaluate, Model Run) → Result`),
currently surfaced in `func/002/a`'s Results tab only because that's where Model Runs exist to
compose from today, not as a permanent ownership assignment. Unaffected by this round's findings.
Full detail preserved in v1 §10.

## 11. Final Phase Roadmap — reconciled with the Vertical Slice decision

Supersedes v1's Phase A-G list at the *sequencing* level (the *content* of each phase is unchanged;
what changes is what comes first and why):

```
PHASE 0 — Connection & Honesty (NEW, was implicit before, now explicit and first)
  ├── Fix func/ws/formula's 6 stub endpoints (backend-only)
  ├── Wire gov/001/a to real certify()/reopen()
  └── Add provenance labeling to the 14 MIXED screens
        ↓
PHASE 1 — Vertical Slice: AR/DSO (was "Phase D" in the original roadmap, now promoted to first
  ├── Extend InsightService.aparAging() into a real period-indexed series (scoped backend work)
  ├── Establish a real capture path for realized AR data over time (no shortcut — see §6)
  ├── Wire apar/001/a, apar/002/a to it, with provenance labeling throughout
  └── Accumulate real periods — this is real elapsed time, not a sprint deliverable
        ↓
PHASE 2 — First Real Econometric Result (was "Phase D/F" combined, now honestly sequenced after
           real data exists, not before)
  ├── Once real N clears func/002/a's eligibility gate: enable AR(1) engine (Tier A, Model Registry
  │   entry exists, engine doesn't yet)
  └── Link apar/001/a → func/002/a, run the first genuinely OBSERVED-data model in this system
        ↓
PHASE 3 — Formula Integration Cleanup (was "Phase B", now explicitly parallelizable with Phase 0-2,
           not sequential — zero dependency on data existing)
        ↓
PHASE 4-7 — unchanged from the original roadmap's D→G content (Model Execution breadth, cross-
           screen `time_series` sourcing generalized beyond APAR, Quantification wiring to CFO101/
           CF004/CFO003 once market data is separately sourced, Advanced Models)
```

**The key sequencing change**: v1 (and the even-earlier original roadmap) implicitly assumed data
readiness and connection wiring could happen in either order, or in parallel without dependency.
The Connection Map and Data Contract Gap Analysis make clear **connection work (Phase 0) has zero
dependency on data existing and should run first/parallel**, while **the Vertical Slice (Phase 1)
is the true critical-path item everything econometric depends on**, and — this is the actual
correction — **it was NOT properly identified as the critical path until this round**, because v1
still implicitly treated `MaxHistory` as a viable shortcut around it.

## 12. Explicit Non-Goals — unchanged, one addition

All of v1's non-goals stand (no AR(1) for thin CFO001/002 panels, no CFO101 rolling-β UI before
market data, no CF002 model-based forecasting, no chasing cointegration regardless of depth, no
market-data pipeline in this roadmap, no generic Diagnostics/Time-Series/Statistics screens, no
Quantification UI on business screens yet). **Added**: no building a unified, all-72-screens data
ingestion layer before the Vertical Slice proves the pattern (`DATA_FOUNDATION_OPTIONS_ADR.md`'s
explicit rejection of Option B as premature).

---

**Per the Implementation Gate: this reconciled decision is the terminal output of the audit phase.**
No code, no `DATA006_A` change, no `MaxHistory` increase (settled: it was never the lever), no
Formula API edits, no duplicate-call-site wiring, no `InsightService` extension, no `func/002/a`
changes, no model implementation. Awaiting explicit approval before Phase 0 (§11) begins.
