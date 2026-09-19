# FINANCIAL ECONOMETRICS — ARCHITECTURE DESIGN & CAPABILITY SPECIFICATION

**Status: SPECIFICATION ONLY — NO CODE WRITTEN.** This document is Phase "Architecture Design &
Capability Specification," requested after the user reviewed and confirmed the direction in
[`FINANCIAL_ECONOMETRICS_INTEGRATION_AUDIT.md`](FINANCIAL_ECONOMETRICS_INTEGRATION_AUDIT.md).
Per explicit instruction: no component, route, API, database, migration, or model implementation
is created here. This document ends with a hard stop; implementation (Phase A onward, Section 11)
begins only after the user replies **"APPROVE FINANCIAL ECONOMETRICS ARCHITECTURE."**

Companion document: [`FINANCIAL_ECONOMETRICS_ARCHITECTURE_DECISION.md`](FINANCIAL_ECONOMETRICS_ARCHITECTURE_DECISION.md)
(the formal ADR, Section 13 of the brief).

---

## 1. BOUNDARIES: Formula vs Statistical Diagnostic vs Econometric Model vs Financial Quantification

### Definitions (precise, not just labels)

| Term | Definition | Defining test |
|---|---|---|
| **Formula** | A deterministic, closed-form calculation: known inputs → one calculation → one output. No estimation, no uncertainty, no sample. | Given the same inputs, always produces the same output with zero estimation error. Example: `WACC = E/V·Re + D/V·Rd·(1−T)`. |
| **Statistical Diagnostic** | A calculation *about* a dataset or a fitted model's residuals — describes distributional/dependence properties, doesn't estimate a relationship. Produces a test statistic + a verdict (pass/fail vs. a critical value or threshold). | Answers a yes/no or classification question about data/residuals ("is this stationary?", "is this normal?", "is there autocorrelation?"), not "what is the relationship?" |
| **Econometric Model** | A structure estimated *from a data sample* via a fitting procedure (OLS, MLE, etc.), producing coefficients/parameters with uncertainty (standard errors), which in turn can be used to forecast or explain. | Requires a sample (n>1 observations), produces coefficients + standard errors, is falsifiable/re-estimable as new data arrives. |
| **Financial Quantification** | The end-to-end *use* of one or more formulas + diagnostics + models against real firm/market data to produce a specific, decision-relevant financial number or judgment (a risk measure, a forecast, a valuation estimate) — with the estimation lineage preserved for audit. | Always has a named financial *question* behind it ("what is our 1-year default probability?"), and its answer traces back through the specific formulas/diagnostics/models that produced it. It is a *composition*, not a new computation primitive. |

**[Review correction]** "Econometric Model" as a registry concept must itself be split into two
layers, not treated as one monolithic thing — this was under-specified in the original spec and is
corrected system-wide in this revision:
- **Model Registry entry = specification/metadata only.** Data requirements, assumptions, the
  *name* of the estimation method, diagnostics list, failure conditions — pure governance data, no
  executable code.
- **Engine = the actual numeric procedure** the pipeline invokes when a Registry entry's
  `estimation_method` names it. Engines are shared across multiple Registry entries: one
  closed-form least-squares Engine serves FE-M-001 (OLS), the linearized core of FE-M-002 (NLS),
  and Engle-Granger's first-step regression (FE-M-020); one conditional-MLE variance Engine serves
  FE-M-010 through FE-M-016 (the entire ARCH/GARCH family), parametrized by which variance equation
  is plugged in.

This split is why Section 13 (extensibility) can honestly claim that adding a new GARCH variant
later is a Registry-entry addition, not a new subsystem — it reuses an existing Engine. Conflating
Registry and Engine into one concept (as the original spec implicitly did) would have made every
new model *look* like new-subsystem work, undermining the "no redesign needed later" claim before
it was ever tested against a concrete example.

### Where a Statistical Diagnostic actually sits (the hierarchy correction)

The brief's proposed hierarchy —

```
DATA → FORMULA → STATISTICAL DIAGNOSTIC → ECONOMETRIC MODEL → FINANCIAL QUANTIFICATION → DECISION
```

— is **not accurate as a strict linear chain**, and treating it as one would misroute half the
diagnostics in the Formula Registry. The audit of the book's own content (Section 4 of
`FINANCIAL_ECONOMETRICS_INTEGRATION_AUDIT.md`) shows diagnostics split into two kinds that sit on
**opposite sides** of model estimation:

- **Pre-estimation diagnostics** run directly on raw data, *before* any model is fit, and their
  output feeds model *selection*: stationarity (ADF/PP/KPSS), ACF/PACF, Variance Ratio. You cannot
  run these on "residuals" because no model exists yet.
- **Post-estimation diagnostics** run on a fitted model's *residuals*, and their output feeds model
  *validation/acceptance*: Durbin-Watson, Breusch-Godfrey, White, Breusch-Pagan-Godfrey,
  Jarque-Bera, Ramsey RESET, CUSUM/CUSUM-sq, Chow. These structurally *depend on* a model already
  being estimated — they cannot precede it.

**Corrected architecture (not a line, a graph with two diagnostic checkpoints):**

```
                    ┌────────────────────────┐
                    │          DATA           │  (raw series / cross-section)
                    └────────────┬────────────┘
                                 │
                 ┌───────────────┴───────────────┐
                 ▼                                 ▼
     PRE-ESTIMATION DIAGNOSTIC          FINANCIAL FORMULA
   (stationarity, ACF/PACF, VR)      (direct calc from raw data,
     → feeds MODEL SELECTION           e.g. ratios, TVM, CAPM inputs)
                 │                                 │
                 ▼                                 │
        ECONOMETRIC MODEL  ◄───────────────────────┘  (formula outputs can be model inputs,
       (estimation: OLS/MLE)                            e.g. a computed return series feeds OLS)
                 │
                 ▼
     POST-ESTIMATION DIAGNOSTIC
   (DW, BG, White, JB, RESET, CUSUM)
     → feeds MODEL ACCEPT/REJECT
                 │
        accept ──┴── reject → back to MODEL SELECTION (different spec/order/model family)
                 ▼
        MODEL OUTPUT (coefficients, forecast, fitted variance, …)
                 │
                 ▼
     FINANCIAL QUANTIFICATION
   (combines formula + model output + firm context into a decision-relevant number,
    e.g. "estimated 1Y volatility → VaR95 dollar figure")
                 │
                 ▼
          DECISION / INSIGHT
```

Two further corrections to the naive linear model:
1. **Formula and Model are not strictly sequential either.** Some formulas *consume* model output
   (e.g., CAPM's `Re = Rf + β(Rm−Rf)` needs β from an OLS/rolling regression — formula-after-model),
   while others are pure inputs to a model (a computed excess-return series feeds Fama-French
   OLS — formula-before-model). The relationship is bidirectional depending on the specific pair,
   not a fixed layer order. This directly shapes Section 7's registry design (formulas and models
   must be able to reference each other's outputs as inputs, in either direction).
2. **A model can reject and loop back**, which a one-way pipeline diagram would hide — this is
   made explicit in Section 4's pipeline design (the "MODEL SELECTION ↔ MODEL DIAGNOSTICS" loop).

This corrected hierarchy is the one used for every design decision below.

---

## 2. `func/002/a` — PRODUCT ARCHITECTURE

### Purpose
`func/002/a` is a **model-estimation workbench**: given a data series (or a small set of series)
already present in the system, fit a named econometric model to it, validate the fit, and produce
coefficients/diagnostics/forecasts that other screens or a Financial Quantification workflow can
consume. It answers "what does the data say the relationship/dynamics actually are?" — a question
`func/001/a` (which only *evaluates* known formulas from known inputs) cannot answer.

### What the user comes here to do
Pick a data series already tracked by the system (e.g., APAR001's 24-month DSO history, CFO001's
8Q ROE series, CFO101's historical asset-return series once available) → pick a model family
appropriate to that series and their goal (explain a relationship, forecast the next periods, test
a hypothesis about the data, estimate a risk parameter) → configure it → run the estimation → read
the diagnostics to judge whether the fit is trustworthy → read the interpreted result → optionally
export/link it into a formula input or a Financial Quantification workflow (Section 8).

### Input
- One or more **existing time series** sourced from other screens via the extended data-source
  taxonomy (a new `time_series` kind — Section 7), never re-entered by hand.
- **Model configuration**: lag order / variable selection / significance level, scoped per model
  family, defaulted to sensible values with an "advanced" expansion for power users.
- Optionally, **exogenous series** for multivariate models (a second/third data series for VAR,
  factor returns for Fama-French).

### Output
- **Coefficient/parameter table** with standard errors, t-stats, p-values (regression/time-series
  families) or a **fitted conditional-variance path** (volatility family) or a **cointegrating
  vector + adjustment speeds** (multivariate family).
- **Diagnostics panel**: pass/fail badges for the specific pre- and post-estimation tests that
  apply to the model family that ran (Section 3's `pre_tests`/`diagnostics` fields).
- **Forecast panel** (where applicable): point forecast + confidence band, paired table‖chart, for
  the model's natural forecast horizon.
- **Interpretation note**: one short, template-generated plain-language statement per model family
  (e.g., "β is not statistically different from 1 at 5% — series moves roughly 1:1 with the
  benchmark"), not free-text AI narrative — deterministic, derived from the coefficient/test
  results, matching the system's existing non-AI-generated-copy convention.
- A **persisted run record** (Section 2's "audit/reproduce" requirement, detailed below).

### Model selection: manual or system-suggested?
**Manual selection, system-assisted.** The user always explicitly picks the model family and
specific model (this matches Phase 12's prohibition on the screen making unreviewable decisions for
the user). The system *assists* through two genuinely different mechanisms that **[review
correction]** must not be conflated, because conflating them is exactly how a "manual selection"
screen quietly turns into an automatic model-selection engine:

1. **Universal data profiling — runs on ANY selected series, before any model family is chosen.**
   The moment a series is picked, the system runs a family-agnostic health check: stationarity
   classification (ADF/KPSS), descriptive stats, gap/missingness scan. This is pure data
   description — it recommends nothing and selects nothing. It exists because even choosing a
   model *family* benefits from knowing whether a series is stationary (e.g. it informs the user
   before they walk into the Time Series tab), and because OLS's own spurious-regression check
   (Section 3) needs this same ADF read on both variables regardless of family.
2. **Family-specific pre-tests — run only after the user has entered a specific model family/model,
   and gate that specific model, never a different one.** E.g. ARCH-LM only runs once the user is
   configuring a GARCH-family model; its result gates whether *that* run is allowed, not a
   recommendation to switch families.
3. **Eligibility filtering (Section 3's expanded gate)** greys out models the data cannot support,
   with the specific reason shown — never hidden silently, never auto-selected as a replacement.

**Explicit rule, added by this review: the system never silently chooses a model family, never
silently applies a data transformation (e.g. auto-differencing a non-stationary series), and never
silently promotes a system-suggested default (e.g. an AIC/BIC-optimal lag order) into the active
configuration without the user seeing and confirming it.** Every suggested default is shown
pre-filled and editable, never auto-submitted. This is the concrete mechanism that keeps "system-
assisted" from drifting into "system-decided."

### Data source
The existing 9-kind data-source taxonomy (`formula-data-source-taxonomy.ts`) is extended with one
new kind, `time_series` — a reference to a named historical series already computed/stored by
another screen (DSO/DPO from APAR001/002, ROE/DuPont components from CFO001, Z-Score components
from CFO002, BCTC panel fields from DATA002/006, revenue/demand from CBM002). `func/002/a` never
owns or re-enters this data; it reads it read-only, the same way `func/001/a` already reads `bctc`/
`market` sourced values without owning them.

### Relationship to the Formula Registry
Two directions, matching the corrected hierarchy in Section 1:
- **Formula → Model input**: a formula's computed output (e.g., a period return series computed
  from price data) can be selected as a `time_series` data source for a model.
- **Model → Formula input**: a model's coefficient output (e.g., an estimated β) can be published
  back as a named value that a formula (e.g., CAPM in `func/001/a`) can consume instead of a
  manually-typed number — this is the CFO101 rolling-beta upgrade named in the prior audit's
  Priority 2.
Full registry-separation decision in Section 7.

### Where results are stored
Each estimation run is persisted as an immutable **Model Run Record**. **[Review correction]** the
original field list was reproducibility-incomplete — it captured *what* was run but not *which
version* of the model/engine/formula logic ran, which breaks reproducibility the moment any of
those definitions changes later (a fixed bug in an MLE optimizer's starting values, a corrected
formula, a revised registry entry). Full corrected field list:

```
{ run_id, model_id, model_registry_version, engine_id, engine_version, timestamp,
  data_source_refs[] (versioned/timestamped pointers, not copied values),
  config (lags/vars/significance level/etc.), estimation_method (captured literally at run time,
  not just implied by looking up the current registry state),
  referenced_formula_ids[] (with formula_version per reference, for any pre_tests/diagnostics
  or input formulas invoked during the run),
  estimated_by (user), coefficients, standard_errors, diagnostic_results[], warnings[]
  (explicit array, not merely inferred from diagnostic_results), forecast (if any),
  reliability_label (Reliable | Low-confidence | Unreliable — see Section 4's corrected
  Accept/Reject semantics), status }
```

Runs are append-only (re-running with the same config creates a new run record, never overwrites).
**Every run is persisted regardless of its reliability label** — an Unreliable run is still kept,
not discarded, because a record of "this was attempted and rejected" is itself audit-relevant
(prevents silent retries hiding a prior failed attempt). Where a run record lives physically (new
backend table vs. extending an existing results store) is an implementation-phase decision, out of
scope for this document per the "no database/migration" constraint — noted here only as a
requirement the eventual schema must satisfy.

### End-to-end UX flow **[added by the Final Architecture Review round]**

The brief's example flow is corrected here to reflect the pipeline fixes above (universal profiling
vs. family-specific pre-test, manual model selection, 3-way reliability labeling, two-primitive
Quantification):

```
User
 ↓
Entry point: either (A) from a func/001/a formula's "Related Model" link (Section 7's
              related_models field), or (B) direct navigation to func/002/a
 ↓
[func/002/a] Pick a Model Family tab — MANUAL (Regression / Time Series / Volatility* / Multivariate*)
 ↓
Pick Data Source(s) from the time_series taxonomy
 ↓
Universal Data Profiling runs automatically (stationarity classification, descriptive stats,
gap scan) — informational, shown regardless of family, recommends nothing
 ↓
Model list for the chosen family shown, annotated by the 7-dimension eligibility gate
(ENABLED plainly selectable / CONDITIONALLY-ENABLED with a persistent banner /
REGISTRY_ONLY greyed out with the specific unmet dimension named)
 ↓
User picks ONE model — MANUAL, never system-chosen
 ↓
Family-specific pre-test runs if the model declares one (e.g. ARCH-LM) — hard block routes back
to Model Selection with the specific reason; pass/soft-warn proceeds
 ↓
Specification/Configuration — system pre-fills a suggested default (e.g. AIC/BIC-optimal lag),
user reviews and explicitly confirms (never auto-submitted) — MANUAL confirmation required
 ↓
Estimation executes (shared Engine) — non-convergence/singularity routes back to Configuration
 ↓
Post-Estimation Diagnostics run automatically → Reliability Label attached
(Reliable / Low-confidence / Unreliable) — result is ALWAYS shown, never hidden
 ↓
Deterministic Interpretation note shown alongside
 ↓
Model Run Record persisted (always, regardless of label, full version metadata — Section 2)
 ↓
[optional, explicit separate action] "Use this result" →
   simple case: jump to a func/001/a formula's evaluate form with this run's output
   pre-filled via the new model_run_output input source (Section 8) — no new screen
   complex case: open the step-sequence composer in func/002/a's "Kết quả & Định lượng" tab
 ↓
Quantification result produced, carrying the constituent run's reliability label forward,
fully traceable back to its Model Run Record(s) and Formula call(s)
```

*Volatility/Multivariate tabs are present but mostly show `REGISTRY_ONLY` entries at launch
(Section 6) — the flow above still applies to whatever is enabled within them.

**How this satisfies the brief's stated goal** ("người dùng không bị buộc phải hiểu toàn bộ
econometrics để sử dụng hệ thống, nhưng hệ thống vẫn phải giữ đúng statistical validity"): the user
never has to know *why* a model is greyed out beyond reading the one-line reason; defaults are
pre-computed for them (AIC/BIC-optimal lag, suggested transformations); plain-language
interpretation notes replace needing to read a coefficient table unassisted. Statistical validity is
preserved because every hard block reflects a real statistical requirement (not UX friction for its
own sake), no default is silently applied without being shown, and every result's reliability label
is permanent and visible — a user who ignores the caveats still sees them, they are never hidden
for a smoother-looking screen.

### Audit / reproducibility
A result is reproducible if, and only if, its Model Run Record fully determines its output: same
`model_id` + same `data_source_refs` (which are versioned/timestamped pointers, not copied values)
+ same `config` re-run through the same estimation method must regenerate bit-identical
coefficients (deterministic estimation methods only — OLS is exactly reproducible; iterative MLE
must record and reuse the same starting values/convergence tolerance for reproducibility). The run
record's `data_source_refs` pointing at versioned source data (not inline copies) is what lets a
reviewer trace a result back to the exact BCTC period/version that produced it — directly reusing
the existing `gov/001/a` period-certification/versioning concept rather than inventing a new one.

---

## 3. MODEL REGISTRY (full schema)

Each of the 23 models from the book audit gets a record with the following schema. Full field
definitions below, followed by two fully-worked examples (one simple, one complex) and the run/
reject rule that answers "when is a model *allowed* to run."

### Schema

| Field | Meaning |
|---|---|
| `model_id` | Stable ID, reused from the audit (`FE-M-001`…`023`) |
| `model_name` | Display name (Vietnamese + English) |
| `model_family` | One of: Regression, Time Series (Univariate), Volatility, Multivariate |
| `purpose` | One-sentence statement of what question this model answers |
| `required_data` | Data shape needed: single series / paired series / panel / return series, and whether stationarity is a precondition |
| `dependent_variable` | What is being explained/forecast (n/a for pure diagnostic tests) |
| `independent_variables` | What explains it (n/a for univariate time series) |
| `minimum_observations` | A hard floor below which the model **must not run** (system-enforced, not a suggestion) |
| `assumptions` | The statistical assumptions the model relies on (linearity, no perfect multicollinearity, homoscedastic/i.i.d. errors, etc.) |
| `pre_tests` | Diagnostics that must be run *before* estimation and whose failure blocks/warns (e.g., stationarity for AR/ARMA/VAR/cointegration) |
| `estimation_method` | OLS / GLS / conditional MLE / exact MLE / reduced-rank MLE, etc. |
| `diagnostics` | Post-estimation tests run automatically after fit |
| `outputs` | What the run produces (coefficients, forecast, variance path, cointegrating vector, etc.) |
| `interpretation_rules` | Deterministic templates mapping diagnostic/coefficient results to the plain-language interpretation note |
| `failure_conditions` | Conditions under which the run is rejected outright or flagged unreliable |
| `confidence_metrics` | What the UI shows as the model's reliability signal (R², AIC/BIC, log-likelihood, information-criterion rank among alternatives) |
| `references` | Book chapter + section |
| `registry_status` **[added by this review]** | `ENABLED` \| `CONDITIONALLY_ENABLED` (runs, but always carries a persistent low-confidence banner) \| `REGISTRY_ONLY` (run action disabled; UI shows the specific unmet requirement from `required_data`/`minimum_observations`) |
| `estimation_engine_id` **[added by this review]** | Which shared Engine (Section 1's Registry/Engine split) this model's `estimation_method` resolves to — makes Engine reuse explicit and queryable, not just a documentation claim |
| `formula_dependencies` **[added by this review]** | Formula IDs this model calls during `pre_tests`/`diagnostics` (Section 7's registry-collapse: these now resolve into the Formula Registry's `STATISTICAL_DIAGNOSTICS` category, not a separate registry) |

**[Review correction — the missing field was the single most consequential gap found in this
review.]** The original schema had no field distinguishing "documented but not runnable" from
"runnable." `registry_status` makes the state machine
`REGISTERED → NOT ENABLED → DATA REQUIREMENT NOT SATISFIED → USER CANNOT RUN` (Section 5 of the
brief) a literal, queryable field instead of prose describing intended UI behavior — the UI's
disabled-state-with-reason rendering now reads this field plus the live eligibility check below,
rather than encoding a hardcoded launch-time model list that would need a code change every time a
model's status changes (e.g., once a market-price data source arrives and the GARCH family should
flip from `REGISTRY_ONLY` to `ENABLED` — that becomes a data change, not a UI redeploy).

### Worked example 1 — FE-M-001 Linear (OLS) Regression

```
model_id: FE-M-001
model_name: Hồi quy tuyến tính (OLS) / Linear Regression (OLS)
model_family: Regression
purpose: Estimate a linear relationship between one dependent variable and one or more
         independent variables from a data sample.
required_data: One dependent series + ≥1 independent series, same periodicity, no stationarity
               precondition (OLS on levels is valid when variables aren't both trending
               non-stationary — see failure_conditions).
dependent_variable: user-selected series (e.g. ROE)
independent_variables: user-selected series (e.g. leverage, revenue growth) — 1 to k, k < n/10 (rule
               of thumb enforced, see minimum_observations)
minimum_observations: n ≥ 10·(k+1) recommended, hard floor n ≥ 3·(k+1) (below this, standard errors
               are not meaningfully estimable) — enforced as a hard block below the floor, a warning
               between floor and recommended.
assumptions: linearity in parameters, no perfect multicollinearity, E[u|X]=0, errors i.i.d. or at
               least uncorrelated with X (relaxed via HC/robust SE if violated)
pre_tests: none strictly required to attempt OLS itself, but a spurious-regression warning is
               triggered if both dependent and an independent series individually fail the
               stationarity pre-test (ADF) AND are not shown to be cointegrated — this is the
               single most important failure mode the book flags (Ch. 6) and must be surfaced.
estimation_method: OLS closed-form (X'X)⁻¹X'Y
diagnostics: t-stat/F-stat (FE-F-006/008), R²/adj-R² (FE-F-004/005), White or Breusch-Pagan-Godfrey
               (heteroscedasticity), Durbin-Watson + Breusch-Godfrey (autocorrelation), Jarque-Bera
               (residual normality), Ramsey RESET (functional form), CUSUM/CUSUM-sq (parameter
               stability)
outputs: coefficient vector + SE + t + p, R²/adj-R², full diagnostic bundle, fitted vs actual chart
interpretation_rules: e.g. IF |t| > 1.96 AND p < 0.05 THEN "hệ số có ý nghĩa thống kê ở mức 5%"; IF
               DW < 1.5 OR DW > 2.5 THEN flag possible autocorrelation and recommend
               Breusch-Godfrey confirmation; IF White/BPG p < 0.05 THEN recommend robust SE
failure_conditions: n below hard floor → BLOCK; independent variables perfectly collinear (X'X
               singular) → BLOCK with explicit message, not a silent NaN; dependent+independent
               both I(1) and not cointegrated → WARN "spurious regression risk," do not block (the
               user may still want the number, but must see the warning)
confidence_metrics: adj-R², F-stat p-value, AIC/BIC (for comparing alternative specifications)
references: Chapter 2
```

### Worked example 2 — FE-M-011 GARCH(p,q)

```
model_id: FE-M-011
model_name: GARCH(p,q)
model_family: Volatility
purpose: Estimate time-varying conditional variance capturing volatility clustering in a return
               series.
required_data: single return series (not price levels), stationary in mean, high-frequency
               preferred (daily/weekly) — the book's own worked examples all use daily FX/equity
               returns.
dependent_variable: conditional variance of the return series
independent_variables: n/a (own lagged shocks² and lagged variance)
minimum_observations: hard floor n ≥ 100, recommended n ≥ 250 (roughly one trading year of daily
               data) — GARCH's MLE is asymptotic and known to be unreliable/non-convergent on short
               samples; this is a materially higher floor than regression.
assumptions: returns are conditionally normal/Student-t/GED with zero-mean innovations; variance
               process is covariance-stationary (α₁+β₁ < 1 for GARCH(1,1))
pre_tests: ARCH-LM test for the presence of ARCH effects in the mean-equation residuals — if this
               test does NOT reject "no ARCH effects," fitting GARCH is not justified and the UI
               must say so rather than fitting anyway.
estimation_method: conditional Maximum Likelihood (numerical optimization, e.g. BHHH/BFGS)
diagnostics: ARCH-LM on standardized residuals (should now show no remaining ARCH effect),
               correlogram of squared standardized residuals, α₁+β₁ persistence check against 1
outputs: fitted {α₀,α₁,β₁,…}, conditional variance path (chart), h-step variance forecast (FE-F-030)
interpretation_rules: IF α₁+β₁ close to 1 THEN "biến động có tính bền vững cao (highly persistent
               volatility)"; IF estimation fails to converge THEN surface the specific non-
               convergence reason, never a bare error
failure_conditions: n below hard floor → BLOCK; pre-test shows no ARCH effect → BLOCK with message
               ("dữ liệu không thể hiện ARCH effect — GARCH không phù hợp"); non-stationary variance
               process (α₁+β₁ ≥ 1 estimated) → run completes but flagged UNRELIABLE, not silently
               accepted
confidence_metrics: log-likelihood, AIC/BIC vs simpler ARCH(1) alternative
references: Chapter 5
```

### The eligibility gate (system-enforced, multi-dimensional)

**[Review correction]** The original gate checked only observation count and pre-test pass/fail.
That is not sufficient — "dataset exists" and "n is large enough" are two of at least six
independent dimensions a real eligibility check must cover, per this review's Section 4 finding.
A model is only offered as selectable (`registry_status` permitting) once **all** of the following
pass; any failing dimension is surfaced with its specific name, not a generic "not eligible":

| Dimension | What it checks | Example failure |
|---|---|---|
| 1. Frequency compatibility | Does the source's actual frequency match `required_data.frequency`, or is it fundamentally incompatible (not just suboptimal)? | GARCH `required_data` says daily/weekly; a quarterly BCTC series is a **hard** frequency mismatch, not a low-n issue — this is the *primary* reason the GARCH family is `REGISTRY_ONLY` today, independent of observation count |
| 2. Sample size | `n` vs `minimum_observations.hard_floor` / `.recommended` | Below hard floor → block; between floor and recommended → allow with persistent banner |
| 3. Variable shape | Is the source the *right kind* of series (e.g. a return series, not a price level; a single series, not something that is actually a ratio bounded in [-1,1] misread as a level)? | Feeding price levels to a model whose `required_data` specifies returns |
| 4. Missingness | Gaps/discontinuities in the series at the frequency the model needs unbroken | A quarterly series with a skipped quarter offered to an AR/VAR model, which cannot tolerate a silent gap (Section 4's Data Validation stage) |
| 5. Stationarity precondition | Only knowable *after* Universal Data Profiling has run on the selected series — provisionally eligible at selection time, confirmed/revised once profiling completes | A series profiled as I(1) offered directly to a model whose assumptions require covariance-stationarity without differencing |
| 6. Data quality / governance status | **[Added by this review — not present in the original spec.]** Cross-references the *existing* staleness/certification signals `DATA001_A`/`DATA103_A`/`GOV001_A` already compute for this data, rather than inventing a parallel quality concept | A series whose underlying BCTC period is flagged stale/uncertified by DATA001's readiness matrix is surfaced with that same flag here, not silently treated as clean |
| 7. Required transformation validity | If a transformation is needed (e.g. log-returns), is it *economically* valid for this specific series (e.g. a spread series that can go negative cannot be logged) | Requesting a log transform on a series containing zero/negative values |

**Reject-destination rule [clarified by this review]:** a failure at dimensions 1/3/4/6/7 sends the
user back to **Data Source selection** (the data itself is the problem). A failure at dimension 2
either blocks (below hard floor, back to Data Source selection — no configuration fixes a data
shortage) or warns (between floor and recommended — proceeds, banner attached). A failure at
dimension 5, discovered mid-flow, routes to a **transformation prompt** (differencing) that the
user must explicitly accept — never silently applied (per the "suggested-but-not-applied" rule
above). Numerical failures *during* Estimation itself (non-convergence, singular matrix) are a
separate, later failure mode (Section 4's pipeline) that routes back to **Configuration**, not to
Data Source selection, since the data was already deemed eligible — the fix is a config change
(different lag order, drop a collinear regressor), not a different dataset.

This gate is what makes the registry more than a documentation list — it is the literal
enable/disable logic referenced in Section 6's data-availability audit, and it is what prevents
`func/002/a` from ever silently producing a number the underlying sample cannot support.

*(The remaining 21 models follow the same schema; full field values for all 23 are populated in
Section 6's Data Requirement Matrix condensed form and are expanded to this same level of detail
during Phase C/D/E/F of the roadmap, per-model, as each family is implemented — reproducing all 23
at full worked-example length here would duplicate Section 6 without adding new information.)*

---

## 4. MODEL PIPELINE

**[Review correction]** The originally-proposed linear chain conflated two structurally different
diagnostic moments (as corrected in Section 1) and did not separate mandatory-for-everyone stages
from family-specific ones, or state a general hard-block-vs-soft-warn rule. Corrected pipeline:

```
DATA INGESTION → DATA VALIDATION → DATA TRANSFORMATION (only if user accepts) →
UNIVERSAL DATA PROFILING (all series, family-agnostic) → MODEL FAMILY + MODEL SELECTION (manual) →
FAMILY-SPECIFIC PRE-TEST (only for models that declare one) → SPECIFICATION/CONFIGURATION (manual) →
ESTIMATION → POST-ESTIMATION DIAGNOSTICS → RELIABILITY LABELING → ECONOMIC INTERPRETATION →
MODEL RUN RECORD (always persisted) → [optional, explicit] FINANCIAL QUANTIFICATION
```

| Stage | Mandatory or conditional | Input | Process | Output | Failure condition | Hard block vs soft warn | Reject destination |
|---|---|---|---|---|---|---|---|
| **Data Ingestion** | Mandatory, all | A `time_series` data-source reference | Read the referenced series (read-only, versioned pointer) | In-memory series + period labels | Source deleted/renamed since reference created, or <2 observations | Hard block | Data Source selection |
| **Data Validation** | Mandatory, all | Raw series | Check gaps, duplicate periods, non-numeric values, sign/scale sanity | Validated series or a specific rejection | Gap in a frequency the model needs unbroken (Eligibility dimension 4, Section 3) | Hard block (time series/volatility/multivariate); soft warn (regression, if gap doesn't break alignment) | Data Source selection |
| **Data Transformation** | Conditional — only if Universal Profiling flags a need AND the user explicitly accepts | Validated series + profiling verdict | Log-returns (volatility), differencing (time-series/multivariate, **never automatic** — presented as a suggestion the user must confirm), demeaning/standardizing | Transformed series, transformation recorded verbatim in the Run Record | Economically invalid transform requested (e.g. log of a series with negative values) | Hard block | Data Source selection (pick a different/additional series) |
| **Universal Data Profiling** | Mandatory, all, family-agnostic | Transformed (or raw, if no transform) series | Descriptive stats, ADF/KPSS stationarity classification, gap/missingness scan — **informational only, recommends nothing** | Profile panel shown before model family is even chosen | None — always completes | N/A (never blocks) | N/A |
| **Model Family + Model Selection** | Mandatory, manual, user-driven | Profile + user choice | User picks family and specific model from the list filtered by `registry_status` + the Section 3 eligibility gate | A chosen model, or an explicit "not eligible" state with the specific unmet dimension shown | Eligibility gate fails on any of the 7 dimensions (Section 3) | Hard block (dimensions 1/2-below-floor/3/4/6/7) or allowed-with-banner (dimension 2 between floor/recommended) | Data Source selection (see Section 3's reject-destination rule) |
| **Family-Specific Pre-Test** | Conditional — only for models whose registry entry declares a `pre_tests` value | Chosen model + profiled series | Run the declared test (e.g. ARCH-LM before GARCH) | Test statistic + verdict | Declared **blocking** in that model's `failure_conditions` (e.g. GARCH's "no ARCH effect present") | Hard block | Model Selection (try a different model family/model — the chosen one specifically doesn't fit) |
| **Specification/Configuration** | Mandatory, manual | Chosen + pre-tested model | User sets lag/variables/significance level; system pre-fills a suggested default (e.g. AIC/BIC-optimal lag) but never auto-submits it | A validated, user-confirmed configuration | User submits an invalid configuration (e.g. more regressors than the eligibility gate's implied `n/(k+1)` ratio allows) | Hard block | Specification/Configuration (same stage, corrected input) |
| **Estimation** | Mandatory, all | Confirmed configuration | Run the model's Engine (Section 1's Registry/Engine split) | Coefficients + SE (or fitted variance path) | Non-convergence (iterative Engines); singular design matrix (regression) | Hard block | Specification/Configuration (not Data Source or Model Selection — the data was already deemed eligible) |
| **Post-Estimation Diagnostics** | Mandatory for models with a non-empty `diagnostics` list | Estimated model's residuals | Run each declared diagnostic (resolves to a Formula Registry `STATISTICAL_DIAGNOSTICS` entry, Section 7) | Pass/fail badge per test | A diagnostic fails | **Never blocks** — the run already completed; failure instead sets the Reliability Label below | N/A |
| **Reliability Labeling** | Mandatory, all | Post-estimation diagnostic results | Classify the completed run | One of `Reliable` \| `Low-confidence` \| `Unreliable` (**[review correction] a 3-way label, not a binary Accept/Reject** — the original brief's "Accept/Reject" language was corrected here because a rejected/unreliable run is still shown, never hidden, only flagged) | A "critical" diagnostic fails (e.g. GARCH's α+β≥1 non-stationary variance) | The result is **always displayed**; the label determines whether it may feed a Quantification without an inherited warning (Section 8) | N/A — no destination, the run stands, labeled |
| **Economic Interpretation** | Mandatory, all | All of the above | Apply the model's deterministic `interpretation_rules` templates | Plain-language interpretation note | None | N/A | N/A |
| **Model Run Record** | Mandatory, all, **including Unreliable runs** | Everything above | Persist immutably (Section 2's corrected, versioned schema) | A queryable, reproducible record | None — persistence itself cannot fail the business logic | N/A | N/A |
| **Financial Quantification** | Conditional, explicit separate user action | One or more Run Records (+ optionally a Formula call, Section 8) | Compose (Section 8's corrected, Formula-evaluate-native design) | A Quantification Record | A constituent run's `reliability_label` is not `Reliable` → composition still proceeds but **inherits and permanently displays** the weaker label, never silently upgraded | Soft warn (always allowed, always labeled) | N/A |

**Contradiction check requested by the review — confirmed clean.** Does anything above amount to
the system auto-selecting a model? No: Universal Profiling (family-agnostic, always runs, never
picks a family) and the eligibility gate (filters/greys, never substitutes a different model for
the one the user picked) are the only automatic steps before Model Selection, and neither chooses
on the user's behalf — this was the specific risk flagged for review and the corrected pipeline
above is designed so the two automatic mechanisms cannot be read as recommendation engines.

---

## 5. BOOK KNOWLEDGE → SYSTEM CAPABILITY MAPPING

Evaluated against the current system's actual dataset shape (see Section 6 for the full
observation-count analysis) — **not every book topic is judged system-appropriate**, per the
brief's explicit instruction not to force-fit content just because the book covers it.

| Kiến thức trong sách | Econometric concept | Model/Method | System capability | UI cần thiết | Phù hợp hiện tại? |
|---|---|---|---|---|---|
| Ch.2 §1-3 | OLS / simple & multiple regression | FE-M-001 | Fit linear relationship among existing quarterly series (ROE, leverage, DSO, revenue growth, …) | Regression tab: variable picker, coefficient table, fitted-vs-actual chart | **Yes** — quarterly panels (8-24 obs) support small-k regression |
| Ch.2 §4 | Dummy variables | Extension of FE-M-001 (not a separate FE-M ID; a regression *feature*) | Include a 0/1 regressor (e.g. "post-COVID period", "certified vs uncertified period" from GOV001) | Variable picker allows marking a series as categorical/dummy | **Yes**, as a regression feature, not a standalone model |
| Ch.2 §5-9 | Residual analysis (het., autocorr., normality, functional form, structural break) | Diagnostics bundle under FE-M-001 (White/BPG, DW/BG, JB, RESET, CUSUM/Chow) | Automatic post-estimation diagnostics on any regression run | Diagnostics panel with pass/fail badges | **Yes** — required companion to regression, not optional |
| Ch.2 §10 | Fama-French 3-factor | FE-M-003 | Estimate α/β against market/size/value factor returns | Regression tab, pre-set "asset pricing" template | **No, not yet** — requires a market/factor-return data source (SMB/HML) the system does not currently ingest anywhere; registry-only until that data source exists |
| Ch.3 §1-2 | Stationarity, ACF/PACF | Pre-estimation diagnostic (FE-F-011-style ACF, not a separate model) | Classify a series as stationary/non-stationary before modeling it | Diagnostics tab: ACF/PACF plot, stationarity verdict badge | **Yes** — cheap to compute on any existing series, valuable even standalone |
| Ch.3 §3 | Variance Ratio (random-walk test) | FE-M-023 | Test whether a return series follows a random walk | Diagnostics tab, optional test | **Marginal** — needs a genuine *return* series (not yet systematically available outside CF002's short 13-week cash forecast); registry-only until a suitable return series exists |
| Ch.3 §4-6 | AR / MA / ARMA, AIC/BIC order selection | FE-M-004/005/006 | Fit own-lag/shock dynamics to a series, forecast next periods | Time Series tab: order selector (auto-grid via AIC/BIC), forecast chart | **Partially** — AR(1)/AR(2) marginally supportable on 8-24Q series with wide confidence bands and a mandatory low-n banner; higher-order ARMA registry-only until longer panels accumulate |
| Ch.4 (all) | Unit root: DF/ADF, Phillips-Perron, KPSS | FE-M-007/008/009 | Formal stationarity tests (vs. the eyeball ACF check above) | Diagnostics tab, alongside ACF/PACF | **Marginal** — asymptotic critical values assume much larger n than 8-24; enabled with an explicit "small-sample, interpret cautiously" flag rather than disabled outright, since it is cheap to compute and still informationally useful even if not textbook-valid |
| Ch.5 (all) | ARCH/GARCH/EGARCH/TGARCH/PGARCH/2-Component/GARCH-M | FE-M-010…016 | Fit conditional variance to a return series | Volatility tab | **No, not with current data** — needs ≥100-250 high-frequency (daily/weekly) return observations; nothing in the current 72-screen fleet holds that; registry-only, explicitly the first capability gated on a future new data source, not on engine-building alone |
| Ch.6 §1-2 | VAR, lag selection | FE-M-017 | Joint dynamics of 2+ existing series | Multivariate tab | **Marginal** — a minimal 2-variable, 1-lag VAR is arithmetically possible on 8-24Q panels but statistically thin; enabled with a strict "small-sample" gate, not the general case |
| Ch.6 §3 | Granger causality | FE-M-018 | Test forecasting-ability between two existing series | Multivariate tab, sub-result of a fitted VAR | **Marginal**, same caveat as VAR (depends on it) |
| Ch.6 §4 | Impulse response / FEVD | FE-M-019 | Trace a shock's propagation through a fitted VAR | Multivariate tab, chart | **Marginal**, same caveat, and the bootstrap confidence bands the book recommends need even more data than the point VAR estimate |
| Ch.6 §5-6 | Spurious regression, cointegration (Engle-Granger), VECM | FE-M-020/021 | Test/estimate long-run equilibrium between two non-stationary series | Multivariate tab | **No, not yet** — Engle-Granger's own residual-ADF step compounds the small-sample unreliability already flagged for ADF alone; registry-only until panels are materially longer |
| Ch.6 §7 | Johansen cointegration | FE-M-022 | System-level rank + multiple cointegrating vectors | Multivariate tab | **No** — reduced-rank MLE on a k-variable VAR needs the most data of anything in the registry; registry-only |

**Explicit non-inclusions** (mentioned in the book, deliberately not mapped to any UI capability at
this stage): the book's EViews-specific procedural walkthroughs (menu paths, software syntax) are
pedagogical scaffolding for the textbook's own software, not system-relevant; general probability
theory preliminaries (assumed prerequisite, not itself a model). Neither belongs in a Model
Registry or a UI.

---

## 6. DATA REQUIREMENT MATRIX

Grounded in the *actual* series lengths found in the screen audit (not assumed): APAR001/002
24-month (24 obs) DSO/DPO; CFO001 8-quarter (8 obs) ROE/DuPont; CFO002 12-quarter (12 obs) Z-Score
inputs; CF002 13-week (13 obs) cash forecast; DATA002/006 8-24-quarter BCTC panel (variable, capped
by `MaxHistory`); CBM002 revenue/demand (cached, length not audited in detail — treat as short,
same order of magnitude). **No screen in the fleet currently holds a daily or weekly return series
of meaningful length**, which is the single data-availability fact driving most "not yet enabled"
verdicts below.

| Model | Data required | Frequency | Min. obs (hard floor) | Variables | Transformation | Current data available? | Gap |
|---|---|---|---|---|---|---|---|
| FE-M-001 OLS Regression | 1 dependent + 1-3 independent series | Quarterly (existing) | 3·(k+1) | e.g. ROE ~ leverage, revenue growth | none required, optional demean | **Yes** — CFO001/CFO002/APAR series, 8-24 obs | None — small-k regression is runnable now |
| FE-M-002 NLS | 1 dependent + independent series, nonlinear form | Quarterly | similar to OLS, higher due to nonlinearity | user-specified nonlinear form | none | Yes, same series | Engine complexity (iterative solver), not data |
| FE-M-003 Fama-French 3-Factor | asset return + market/SMB/HML factor returns | Daily/monthly | ≥60 (book's own convention) | stock return, 3 factor returns | log-returns | **No** — no factor-return data source exists anywhere in the fleet | **Full gap — new external data source required** |
| FE-M-004/005/006 AR/MA/ARMA | 1 series | Quarterly (existing) or better | AR(1): ~20 recommended, hard floor 10; ARMA(p,q) higher | own series | differencing only if pre-test says non-stationary | Partial — 8-24Q series exist but at/below the recommended floor | **Statistical-power gap**, not an infrastructure gap — improves automatically as more quarters accumulate |
| FE-M-007/008/009 ADF/PP/KPSS | 1 series | Any | asymptotic validity assumes ≥30-50 | own series | none (test operates on levels/diffs both) | Yes, but below recommended n | **Small-sample reliability gap** — enable with mandatory caveat, not blocked |
| FE-M-010…016 ARCH/GARCH family | 1 return series | Daily/weekly preferred | 100 hard floor, 250 recommended | own return series | log-returns from price levels | **No** — no price-level series at daily/weekly frequency exists in the fleet | **Full gap — new data source required (market price feed)** |
| FE-M-017 VAR | 2+ series, same frequency | Quarterly (existing) | rule-of-thumb ≥10 per parameter per equation → explodes with more variables/lags; minimal 2-var/1-lag floor ~15-20 | 2-3 existing series | differencing per pre-test | Marginal — CFO001+CFO002 or APAR001+APAR002 pairs sit right at the floor | **Marginal — enable only the smallest configuration (2 var, 1 lag), block larger** |
| FE-M-018 Granger Causality | same as VAR (derived from it) | same | same as VAR | same | same | Marginal, same as VAR | same as VAR |
| FE-M-019 IRF/FEVD | same as VAR | same | same as VAR, bootstrap bands want more | same | same | Marginal, weaker than VAR alone | **Gap** — confidence bands unreliable at this n; show point estimate only, flag bands as unreliable rather than omitting |
| FE-M-020 Cointegration (Engle-Granger) | 2 non-stationary series | Quarterly | ADF-on-residuals wants ≥30-50 (compounds FE-M-007's floor) | 2 existing series | none (test on levels + residuals) | No — below floor even at DATA006's 24Q cap | **Full gap at current panel length** |
| FE-M-021 VECM | same as cointegration | same | same, plus estimation of the ECM itself | same | differencing + cointegrating residual | No | **Full gap** |
| FE-M-022 Cointegration (Johansen) | k≥2 non-stationary series, system | Quarterly | reduced-rank MLE wants the most data of any model here | k existing series | none (levels-VAR based) | No | **Full gap — largest data requirement in the registry** |
| FE-M-023 Variance Ratio | 1 return series | Any, more obs = tighter test | ~50+ recommended for the asymptotic Z-test to be meaningful | own return series | log-returns | No systematic return series exists | **Gap**, same root cause as GARCH family |

### Direct answers to the two questions the brief requires

> **Với dataset hiện tại, model nào có thể chạy thật?**

Runs now, on real data, without a new data source: **FE-M-001 (OLS Regression)** and
**FE-M-002 (NLS)** on any pair/triplet of the existing 8-24-observation quarterly series, with the
Section 3 gate enforcing the observation-count floor per configuration. **FE-M-004 (AR(1))** and
**FE-M-007/008/009 (ADF/PP/KPSS)** are runnable but must display a mandatory small-sample caveat.
**FE-M-017/018 (VAR/Granger)** are runnable only in the smallest possible configuration (2
variables, 1 lag) and should be gated tighter than the general VAR case.

> **Model nào chỉ nên tồn tại trong registry nhưng chưa được enable?**

**Registry-only (present in Model Registry, run button disabled with an explicit reason) at launch:**
FE-M-003 (Fama-French — no factor data), FE-M-010 through FE-M-016 (the entire GARCH family — no
high-frequency return data), FE-M-019 (IRF/FEVD bootstrap bands — data too thin for the bands even
though the point VAR can run), FE-M-020/021/022 (all cointegration/VECM — panels too short),
FE-M-023 (Variance Ratio — no systematic return series), and higher-order FE-M-005/006 (MA/ARMA
beyond AR(1) — same statistical-power gap as AR(1) but worse). This list should shrink over time in
two ways: (a) organically, as more quarters of BCTC history accumulate in DATA002/006 past the
`MaxHistory` cap being raised — no engine change needed, just re-run the Section 3 gate; (b) by
integrating a genuine daily/weekly market-price data source, which is the single change that
unlocks the entire GARCH family + Fama-French + Variance Ratio at once, and is explicitly flagged
here as a *data-sourcing* project, not a `func/002/a` engine-building task.

---

## 7. FORMULA LIBRARY ↔ ECONOMETRICS — REGISTRY RELATIONSHIP

### Should Formula / Statistical Method / Econometric Model be three separate registries?

**[Review correction — the original spec's answer here does not survive adversarial review and is
reversed.]** The original design proposed **three** registries (Formula / Diagnostic / Model) with
a dedicated "Statistical Diagnostic Registry" as a standalone structure. Re-examining it against
this review's own Section-B question ("nguy cơ duplicate metadata/UI") surfaces a direct
self-contradiction: the original spec's own Phase B roadmap step *also* exposes every diagnostic as
a **Formula Registry entry** (the `STATISTICAL_DIAGNOSTICS` category) so a user can invoke DW/JB/
ADF standalone from `func/001/a`. Once that's true, a diagnostic is *simultaneously* a Formula
Registry entry **and** a member of a separate "Diagnostic Registry" — two catalog entries, two
metadata records, for the same computation. That is exactly the duplicate-metadata risk being
audited for, self-inflicted by the original three-registry design.

**Corrected answer: two registries, not three.** Diagnostics are not a third registry — they are a
**category inside the Formula Registry** (`STATISTICAL_DIAGNOSTICS`, ~15 entries), and a Model
Registry entry's `pre_tests`/`diagnostics`/`formula_dependencies` fields (Section 3) hold **Formula
ID references** into that category, not a parallel registry lookup.

```
Formula Registry (func/001/a)
├── 510 existing categories (unchanged)
└── STATISTICAL_DIAGNOSTICS category (~15 entries: ADF, PP, KPSS, ACF/PACF, DW, BG, White, BPG,
    JB, RESET, CUSUM, Chow, AIC/BIC, VR) — standalone user-invokable AND referenced by ID
             ▲                                                        │
             │ referenced by formula_id                               │ formula output can be a
             │ (Model Registry's pre_tests/                            │ model's time_series input
             │  diagnostics/formula_dependencies                       │ (e.g. computed return series)
             │  fields — Section 3)                                    ▼
             │                                          Model Registry (func/002/a) — 23 entries
             └──────────────────────────────────────────  each entry's estimation_engine_id points
                model coefficient output published as       at a shared Engine (Section 1);
                a formula input value (e.g. rolling β        each entry's formula_dependencies
                → CAPM's β in func/001/a)                    points at Formula Registry IDs
```

This removes an entire parallel structure (no separate Diagnostic Registry UI, no separate
Diagnostic detail schema) rather than just documenting good intentions about sharing — the sharing
is now structural (an ID reference), not a convention two teams have to remember to honor.

### Does the Formula Registry need a new category?

Yes — `STATISTICAL_DIAGNOSTICS`, unchanged from the original recommendation, now confirmed as the
**only** home for diagnostics (not one of two).

### Bidirectional Formula ↔ Model reference — [gap found and closed by this review]

The original spec described a Formula→Model deep-link (Priority 2 roadmap item) only in prose, with
no registry field to back it. Closed here: the Formula Registry schema gains an optional field,
`related_models: [model_id, …]`, populated only on formulas whose inputs are commonly
model-estimated (e.g. CAPM's β formula lists `FE-M-001`/`FE-M-003`). Combined with the Model
Registry's `formula_dependencies` (forward direction) and the `time_series`/`model_run_output`
data-source kinds (Section 8), the relationship is now supported in both directions as data, not
just as a one-way UI link:
- **Formula → Related Models**: `related_models` field, surfaced as the "Related Model" deep-link.
- **Model → Required Formulas/Diagnostics**: `formula_dependencies` field (pre_tests/diagnostics).
- **Model → Required Data**: `required_data` field (Section 3), unchanged.

### Concretely, what does NOT get duplicated
- OLS matrix algebra: implemented once (one Engine, Section 1), used by FE-M-001 and internally by
  FE-M-002 (NLS's linearized iterations) and by Engle-Granger's first-step regression (FE-M-020).
- Every diagnostic formula (DW, JB, White, BG, RESET, CUSUM, ADF/PP/KPSS test statistics, AIC/BIC):
  implemented once as a Formula Registry entry, referenced by ID from every model that lists it —
  not reimplemented, and now not double-catalogued either.
- The evaluate-API contract shape, LaTeX rendering, i18n, and dependency-chain visualizer:
  `func/002/a` reuses `func/001/a`'s existing infrastructure rather than building parallel versions.

---

## 8. FINANCIAL QUANTIFICATION — DEFINITION AND ARCHITECTURE

### Differentiation (answering each contrast explicitly)

- **Quantification vs. Econometrics**: Econometrics (the Model Registry) answers "what is the
  estimated relationship/dynamic in the data?" Quantification answers "given that relationship (and
  possibly several formulas), what specific number should inform *this* financial decision?" A
  fitted GARCH model is econometrics; "our estimated 1-day 95% VaR in VND is X" — built from that
  fitted model's forecast plus a formula (VaR = z·σ·portfolio value) plus firm-specific position
  size — is quantification.
- **Quantification vs. Formula Calculation**: A formula calculation is a single closed-form
  evaluate call (Section 1). Quantification is a *named, multi-part composition* of one or more
  formula calls and/or model runs, with its own persisted result and its own decision framing — not
  a bigger formula, a different *kind* of artifact (see below).
- **Quantification vs. Dashboard**: A dashboard (e.g. `home/001/a`) aggregates and displays
  *already-computed* numbers from many sources for situational awareness — it does not itself
  perform new estimation or composition, and it has no concept of a "run" or reproducibility trail.
  Quantification produces a new, traceable result on demand for a specific question.
- **Quantification vs. Forecasting**: Forecasting is a possible *output* of a model run (Section 3's
  `outputs` field) or an ingredient inside a quantification (e.g. a GARCH volatility forecast feeds
  a forward-looking VaR quantification), not a separate category of screen. Not every quantification
  involves a forecast (e.g. a static credit-risk score does not), and not every forecast is packaged
  as a quantification (a raw ARMA forecast chart, viewed on its own inside `func/002/a`, is just a
  model output).

### Self-critique of the brief's proposed architecture

The brief's sketch —
```
Formula Engine + Statistics Engine + Econometrics Engine + Financial Data → Quantification Engine
→ Financial Metric/Estimate/Forecast/Risk Measure → Decision Intelligence
```
— is directionally right but implies a **fourth engine** ("Quantification Engine") as new
infrastructure sitting on top of the other three. That would be over-building: there is no new
*computational* primitive a Quantification needs beyond what Formula/Diagnostic/Model registries
already produce. What Quantification actually needs is not an engine, but a **composition &
provenance layer** — a way to name a specific financial question, declare which formula
calls/model runs answer it, and persist that composition with its lineage intact. Calling this an
"engine" invites building unnecessary new computation logic; calling it a **composition record**
keeps it correctly scoped as thin, reused where possible.

**Corrected architecture — [review finding: the "Quantification Engine" concept is not just
over-scoped, it is unnecessary even as a thin composition layer with its own logic format].**
Re-examining what a Quantification's "composition logic" (e.g. `VaR = z·σ·exposure`) actually is:
it is itself formula-shaped — a deterministic function of named inputs. The **only** thing that
makes it different from an ordinary `func/001/a` formula evaluate call is that one or more of its
inputs is *sourced from a Model Run Record's output* instead of being typed in by hand or read from
`bctc`/`market`. That is not a new computation primitive; it is the **same** data-source-reference
mechanism already designed for Model inputs (Section 2's `time_series` kind), applied to Formula
inputs instead — a tenth data-source kind, `model_run_output`, alongside the existing nine plus
`time_series`.

**This means there are exactly two execution primitives in the entire architecture, not four:**
1. **Formula Evaluate** (existing, unchanged) — deterministic function of named inputs, where an
   input can now be sourced from `bctc`/`market`/…/`time_series`/**`model_run_output`**.
2. **Model Estimate** (new, Section 1-3) — sample-based fitting via a shared Engine.

Diagnostics are Formula Evaluate calls (Section 7). **Quantification, in its simple and by far most
common case, is also just a Formula Evaluate call** — no third or fourth engine:

```
Formula Registry entry (e.g. VaR = z·σ·exposure)
       │  one input ("σ") sourced via model_run_output
       ▼
References a specific Model Run Record's output field
       │
       ▼
Evaluate executes exactly as it already does for any other formula — same infrastructure,
one new input-source kind — producing a result with the Model Run's provenance carried through
(inherits its reliability_label, never silently upgraded, per Section 4)
```

**Complex case, acknowledged, not hidden:** not every quantification reduces to one formula call —
a genuinely multi-step synthesis (e.g. "compare fitted GARCH volatility under 3 specifications,
take the median, then compute VaR") needs an explicit **ordered sequence** of steps. For this case
only, a thin **Quantification Record** is still needed:
```
{ question, steps: [ {type: formula_evaluate, formula_id, inputs[]} |
                     {type: model_estimate, model_id, config} , … ],
  result, reliability_label (= the weakest label among all steps), timestamp, certifying user }
```
Even here, note the `steps` array contains only the **same two primitives** (formula_evaluate,
model_estimate) in sequence — never a third kind of step. This directly forecloses the exact
failure mode the review flagged ("Formula Engine / Model Engine / Diagnostic Engine / Quantification
Engine … four engines chồng chéo nhau"): there are two engines, and Quantification is a *sequencing
and provenance record over calls to them*, not a third.

This remains **not a new screen** (matching the "no God Screen" criterion): the simple case needs
no new UI beyond `func/001/a`'s existing evaluate form gaining one more input-source option; the
complex case's step-sequence composer lives inside `func/002/a`'s terminal tab (Section 9), not as
its own screen. Where the *user-facing surface* for the complex case should live long-term, once
cross-screen composition (e.g. CFO003 citing a `func/002/a` GARCH run) is actually built, is an
explicit re-evaluation trigger flagged in Section 9, not assumed settled here.

---

## 9. UI ARCHITECTURE (Information Architecture)

The brief's example structure (`Overview / Dataset / Diagnostics / Models / Estimation /
Diagnostics / Forecast / Quantification` as 8 flat tabs) is evaluated and **not adopted as-is**: it
lists "Diagnostics" twice (pre- and post-, which Section 1's corrected hierarchy shows are genuinely
different stages and should not share one tab — conflating them would hide exactly the pre/post
distinction this document just established as load-bearing), and it puts "Quantification" as a
sibling tab of "Models," which contradicts Section 8's finding that Quantification is a composition
*over* model runs, not a parallel activity to running them.

### Adopted structure

```
func/
├── 001/a
│   └── Financial Formula Library          (unchanged — 510 formulas, 23 categories,
│                                            +1 new category: Statistical Diagnostics)
│
└── 002/a  Mô hình Kinh tế lượng (Econometric Model Workbench)
    │
    ├── Tab: Hồi quy (Regression)           — vertical tab, per Section 8's model families
    │   └── within: Data Source Selector → Pre-check (spurious-regression warn) →
    │       Configure → Estimate → Post-Diagnostics → Interpretation
    │
    ├── Tab: Chuỗi thời gian (Time Series)
    │   └── within: Data Source Selector → Pre-Diagnostics (ADF/PP/KPSS, ACF/PACF) →
    │       Configure (order/AIC-BIC grid) → Estimate → Post-Diagnostics → Forecast
    │
    ├── Tab: Biến động (Volatility)          — registry-only at launch (Section 6),
    │   │                                       tab still present, entries greyed with reason
    │   └── within: same shape as Time Series, ARCH-LM pre-check gates entry
    │
    ├── Tab: Đa biến (Multivariate)          — VAR/Granger enabled (small config only),
    │   │                                       Cointegration/VECM/Johansen registry-only
    │   └── within: Multi-series selector → Pre-Diagnostics → Estimate → Post-Diagnostics
    │       → IRF/FEVD/Granger sub-results
    │
    └── Tab: Kết quả & Định lượng (Results & Quantification)
        └── Lists this screen's past Model Run Records (the audit trail, Section 2). The simple
            Quantification case (Section 8) doesn't need this tab at all — it happens directly in
            `func/001/a`'s own evaluate form via the new `model_run_output` input source. This tab
            hosts only the complex, multi-step case: a small step-sequence composer over
            {formula_evaluate, model_estimate} steps, terminal because it consumes prior tabs'
            outputs, never a parallel activity to running them.
```

**[Review addition — god-screen risk on `func/002/a` itself, flagged but not acted on now.]**
Section 14's risk table names this explicitly: four model-family tabs plus a results tab is
tolerable *today* because only Regression and (partially) Time Series are live in the Phase A-D
roadmap — Volatility and Multivariate stay `REGISTRY_ONLY`/disabled for the foreseeable future
(Section 6), so their tabs are thin placeholders, not full workbenches, at launch. **Split trigger,
recorded here for future reference, not executed now:** if/when a market-price data source is
integrated and the Volatility + Multivariate tabs become fully live (their own configuration
complexity, their own result panels, their own registry-status transitions), re-evaluate splitting
`func/002/a` into `func/002/a` (Regression + Time Series — the univariate, always-available half)
and a new `func/003/a` (Volatility + Multivariate — the half gated on future data availability,
naturally the "second wave" screen). This is deliberately **not decided now**: the two-screen split
should be driven by actual tab weight once built, not speculated in advance, and today's spec
should not carry unused screen scaffolding for a split that may never be needed if, say, Volatility
alone turns out light enough to stay a `func/002/a` tab indefinitely.

No "Overview" or standalone "Dataset" tab: Overview is redundant with the module-level navigation
entry already standard across the fleet (every screen opens directly into its primary content, per
LAW.md); "Dataset" is folded into each model-family tab's own Data Source Selector step (matching
how `func/001/a` doesn't have a separate "Dataset" tab either — data source is chosen per-formula,
in-context).

### Is there an existing screen that should host this instead?

No. Checked against all 72 screens (full audit in `SYSTEM_SCREEN_AUDIT.md`):
- `func/001/a` — ruled out in the prior audit (Section 7 of the integration audit): different
  workflow shape, would become the "everything screen" Phase 12 forbids.
- `cbm/001/a` — closest *engine-pattern* precedent (live dependency-graph recompute) but is
  scoped specifically to the CBM live-modeling assumption set (18 named assumptions feeding one
  company's financial model) — repurposing it for general-purpose econometric estimation would
  break its own single-purpose contract and confuse CBM's existing user base.
- `home/001/a` — a dashboard by definition (Section 8), structurally wrong host for a workbench
  with configuration/estimation steps.
- Any CFO/CF/APAR screen — each is scoped to one specific domain question (DuPont, Z-Score, cash
  forecast); none has a "pick any series, pick any model" workflow, and forcing one to host it
  would be the single clearest violation of "không nên nhét vào màn hình cũ."

`func/002/a`, as a new sibling to the one existing screen (`func/001/a`) that already shares its
underlying infrastructure (data-source taxonomy, dependency visualizer, evaluate contract), remains
the only option that satisfies both reuse and separation simultaneously.

---

## 10. SCREEN MAPPING

| Capability | Existing screen | New screen | Reason |
|---|---|---|---|
| 510 corporate/quant-finance point formulas | `func/001/a` (keep as-is) | — | Already correct, high-maturity, zero reason to touch |
| New `STATISTICAL_DIAGNOSTICS` formula category (R², DW, JB, AIC/BIC, VR as standalone evaluate-able formulas) | `func/001/a` (**extend** — additive category only) | — | Fits existing category mechanism exactly; these are genuinely formulas (closed-form given summary inputs), not models |
| CFO101 CAPM β input | `cfo/101/a` (**extend** — add optional rolling-estimated toggle) | — | Smallest, lowest-risk integration point; consumes `func/002/a`'s Regression tab output once it exists; manual entry stays the default |
| Regression (OLS/NLS/Fama-French) estimation | — | `func/002/a`, Tab "Hồi quy" | No existing screen has an estimate-from-sample workflow; new capability, correctly scoped as a sibling to the formula library |
| Time-series (AR/MA/ARMA) + stationarity diagnostics | — | `func/002/a`, Tab "Chuỗi thời gian" | Same — genuinely new workflow shape |
| Volatility (ARCH/GARCH family) | — | `func/002/a`, Tab "Biến động" (registry-only until data source exists) | New workflow; explicitly gated on future data-sourcing work, not blocked on screen design |
| Multivariate (VAR/Granger/IRF/Cointegration/VECM) | — | `func/002/a`, Tab "Đa biến" | Same — new workflow, most of it registry-only pending longer panels |
| Quantification composition (VaR, risk measures, composed estimates) | — | `func/002/a`, Tab "Kết quả & Định lượng" (terminal tab, not a separate screen) | Section 8: a composition layer over existing run/formula outputs, not a new computational engine — correctly scoped as a tab, not its own screen, to avoid becoming a second "everything screen" |
| Future: CF004 (FX hedge) consuming a fitted GARCH volatility forecast | `cf/004/a` (**future extend**, Priority 3+, not this roadmap) | — | Legitimate future consumer once Volatility tab is enabled by a real data source; explicitly deferred |
| Future: CFO003 (Monte Carlo VaR) consuming a real fitted volatility instead of a mocked input | `cfo/003/a` (**future extend**, Priority 3+, not this roadmap) | — | Same pattern as CF004 |
| Formula-calculator UI-pattern reference (mock data, non-canonical) | `demo/001/a` (**keep as-is**, out of this roadmap) | — | **[Confirmed by this review, restated for clarity]** `demo/001/a` is not a functional-domain screen — it is one of 15 layout-pattern references (`demo/*`) with mock data and zero domain logic. Its embedded formula-calculator mirror should stay exactly what it is: a UI-pattern illustration, never grown toward Model/Diagnostic/Quantification concepts, and never treated as a second entry point to real capability. If confusion with `func/001/a` becomes a real problem in practice, the fix is a "this is a UI reference only — see `func/001/a`" label on that mock page, not a capability extension — flagged as a possible future housekeeping item, explicitly out of scope for this roadmap |

**What must absolutely not happen** (the "God Screen" guardrail, restated concretely): no model
estimation logic is added to `func/001/a`; no econometric UI is added to any CFO/CF/APAR/CBM domain
screen in this phase; `func/002/a` does not grow an "Overview/Dataset" catch-all tab; the
Quantification capability does not become a standalone screen competing with `func/002/a`'s own
model tabs for the user's attention.

---

## 11. IMPLEMENTATION ROADMAP

Presented for review only — no phase begins until the user's explicit
**"APPROVE FINANCIAL ECONOMETRICS ARCHITECTURE."**

### PHASE A — Foundation
- **Capability**: Data-source taxonomy extension (`time_series` kind) + Model Run Record schema +
  the Section 3 run/reject gate, with no models attached yet (a scaffold, testable against a stub
  model).
- **Models**: none yet.
- **Registry changes**: create the Model Registry and Statistical Diagnostic Registry structures
  (empty/stub entries), formalize the shared-implementation link pattern described in Section 7.
- **Data requirements**: none new — wires up read-only references to APAR001/002, CFO001/002,
  DATA002/006 series that already exist.
- **UI changes**: `func/002/a` shell only (screen scaffold, vertical-tab shell, no working tab
  content) — reuses the standard UK analysis-desk pattern already proven fleet-wide.
- **API changes**: new (additive) backend endpoints for `time_series` source resolution and Model
  Run Record CRUD — no change to any existing `func/001/a` endpoint.
- **Dependencies**: none.
- **Risk**: Low — purely additive scaffolding.
- **Acceptance criteria**: `func/002/a` renders empty tab shells; a stub "always-runs" test model
  can be configured, gated, and produces a persisted, re-fetchable Run Record.

### PHASE B — Statistical Diagnostics
- **Capability**: pre- and post-estimation diagnostics as shared, callable implementations (Section
  7), plus the new `STATISTICAL_DIAGNOSTICS` category in `func/001/a`.
- **Models**: none (diagnostics are building blocks, not models themselves).
- **Registry changes**: populate the Diagnostic Registry (~15 entries: ADF/PP/KPSS, ACF/PACF, DW,
  BG, White, BPG, JB, RESET, CUSUM/Chow, AIC/BIC, VR); add ~9-12 entries to `func/001/a`'s formula
  catalog referencing the same shared implementations.
- **Data requirements**: none new.
- **UI changes**: `func/001/a` gets the new category (existing formula-detail pattern, no new
  screen chrome); `func/002/a`'s tabs can now show a working Pre-Diagnostics step, still with no
  models to feed it end-to-end.
- **API changes**: additive evaluate-style endpoints for each diagnostic.
- **Dependencies**: Phase A's Model Run Record scaffold (diagnostics attach to it even before real
  models exist, for testing).
- **Risk**: Low — closed-form calculations, same risk profile as existing formula work.
- **Acceptance criteria**: every diagnostic formula is independently evaluate-able from
  `func/001/a`'s new category; `func/002/a`'s Pre-Diagnostics step runs ADF/ACF-PACF against a real
  selected series and displays a verdict.

### PHASE C — Regression
- **Capability**: FE-M-001 (OLS) end-to-end, FE-M-002 (NLS) if time allows.
- **Models**: FE-M-001, optionally FE-M-002.
- **Registry changes**: populate these Model Registry entries at full Section 3 schema detail.
- **Data requirements**: none new — runs against existing 8-24-observation quarterly series
  (Section 6 confirms this is sufficient for small-k regression).
- **UI changes**: "Hồi quy" tab fully working (variable picker → estimate → diagnostics →
  interpretation).
- **API changes**: OLS estimation endpoint.
- **Dependencies**: Phase A (scaffold) + Phase B (diagnostics).
- **Risk**: Low — OLS is closed-form, well-understood, cheapest model in the registry to implement
  correctly.
- **Acceptance criteria**: a user can regress, e.g., CFO001's ROE series on a leverage series,
  see coefficients + full diagnostic bundle, and the Section 3 gate correctly blocks configurations
  below the observation floor.

### PHASE D — Time Series
- **Capability**: FE-M-004 (AR), extend to FE-M-005/006 (MA/ARMA) if the data-availability caveat
  (Section 6) is acceptable to the user at that point.
- **Models**: FE-M-004, FE-M-005, FE-M-006 (all registry-enabled with mandatory small-sample
  banners per Section 6).
- **Registry changes**: populate at full schema detail.
- **Data requirements**: none new; explicitly benefits from any panel-length increase in the
  interim (Section 6).
- **UI changes**: "Chuỗi thời gian" tab fully working, including AIC/BIC order-selection grid and
  forecast chart.
- **API changes**: ARMA estimation + forecast endpoint (conditional MLE).
- **Dependencies**: Phase A, B; reuses Phase C's estimation-endpoint patterns where possible (both
  ultimately fit via least-squares/MLE machinery).
- **Risk**: Medium — MLE convergence handling and order-selection UX are more involved than OLS.
- **Acceptance criteria**: a user can fit AR(1) to APAR001's DSO series, see the mandatory
  small-sample banner, and get a forecast with confidence band.

### PHASE E — Volatility
- **Capability**: FE-M-010/011 (ARCH/GARCH) at minimum, contingent on a market-price data source.
- **Models**: FE-M-010, FE-M-011 first; EGARCH/TGARCH/PGARCH/2-Component/GARCH-M as stretch,
  registry-only until then.
- **Registry changes**: populate registry entries now (documentation-complete), but leave run
  buttons disabled per Section 6 until the data-requirement is met.
- **Data requirements**: **blocking** — needs a new daily/weekly market-price data source; this is
  the single explicit prerequisite flagged throughout this document. This phase's *engine* work
  (conditional MLE for GARCH) can proceed in parallel/ahead of the data-sourcing project, but the
  *enabled* capability cannot ship without it.
- **UI changes**: "Biến động" tab, initially showing registry entries as disabled with the exact
  reason (Section 3's failure_conditions surfaced directly in the UI).
- **API changes**: GARCH conditional-MLE estimation + forecast endpoint.
- **Dependencies**: Phase A, B; separately, a not-yet-scoped data-sourcing project (out of this
  roadmap's boundary — flagged, not planned here).
- **Risk**: Medium-High — MLE for GARCH is numerically the most delicate estimation in the
  registry (non-convergence handling, parameter constraints for stationarity).
- **Acceptance criteria**: engine-side, GARCH(1,1) fits correctly against a synthetic/test dataset
  with known parameters; UI-side, the disabled-state messaging is correct and specific before any
  real data source exists.

### PHASE F — Multivariate
- **Capability**: FE-M-017/018 (VAR/Granger) in the minimal 2-variable/1-lag configuration; IRF/
  FEVD as a lower-confidence add-on; Cointegration/VECM/Johansen registry-only (Section 6).
- **Models**: FE-M-017, FE-M-018 enabled (gated tight); FE-M-019 enabled with bands flagged
  unreliable; FE-M-020/021/022 registry-only.
- **Registry changes**: populate all six at full schema detail.
- **Data requirements**: none new for the minimal VAR case; the same panel-length caveat as Phase D,
  compounded (Section 6).
- **UI changes**: "Đa biến" tab, multi-series selector, VAR/Granger working, cointegration entries
  shown disabled with reason.
- **API changes**: VAR estimation + Granger Wald-test + IRF endpoint.
- **Dependencies**: Phase A, B, C (VAR estimation reuses OLS-per-equation machinery from Phase C).
- **Risk**: Medium — combinatorial UI complexity (multi-series selection, lag-order grid across
  equations) more than estimation-math risk at the minimal-VAR scope chosen.
- **Acceptance criteria**: a 2-variable VAR (e.g. ROE + leverage) fits, Granger causality test
  runs, IRF chart renders with an explicit "indicative only, small sample" label.

### PHASE G — Financial Quantification
- **Capability**: the Quantification Composition Record (Section 8) and its terminal-tab UI.
- **Models**: none new — this phase composes over Phases C-F's outputs plus `func/001/a` formulas.
- **Registry changes**: none — this is explicitly not a fourth registry (Section 8).
- **Data requirements**: whatever the specific composed question needs (inherits from its
  constituent formula/model requirements).
- **UI changes**: "Kết quả & Định lượng" tab: list past Run Records, compose a named Quantification
  from selected runs + a linked formula, view/export the result with its full lineage.
- **API changes**: Quantification Composition Record CRUD (references existing run/formula records,
  stores no duplicated computation).
- **Dependencies**: at least Phase C (needs some model runs to compose from); ideally after D/F for
  richer composition options.
- **Risk**: Low-Medium — mostly a UI/data-modeling composition layer, not new numerical methods.
- **Acceptance criteria**: a user can compose "estimated β (from a Phase-C regression run) → CAPM
  Re (via a `func/001/a` formula call)" into one named Quantification result with full provenance
  back to both constituent records, satisfying Section 2's audit/reproduce requirement end-to-end.

---

## 12. EXTENSIBILITY CHECK AND ARCHITECTURE RISK REGISTER

**[Added by the Final Architecture Review round — 2026-08-31.]**

### Extensibility — can new models be added without redesigning the UI?

Checked against the specific list the review requested: AR, MA, ARMA, ARIMA, VAR, VECM, ARCH,
GARCH, EGARCH, GJR-GARCH, Fama-French, CAPM, Panel Models, Cointegration, Volatility Models, Risk
Models, Forecasting Models.

- **All of AR/MA/ARMA/VAR/VECM/ARCH/GARCH/EGARCH/Fama-French/Cointegration** are already in the
  23-model registry (Section 3/4 of the integration audit) — no extension needed, only enablement
  (`registry_status` flips as data becomes available, Section 6).
- **ARIMA**: not separately registered, but is structurally ARMA-on-differenced-data — representable
  as an FE-M-006 (ARMA) run whose input passed through the Data Transformation stage (Section 4)
  with a `d`-order differencing step recorded. No schema change needed; worth adding as an explicit
  registry alias/entry when Phase D is implemented, for discoverability, not because the
  architecture can't already express it.
- **GJR-GARCH**: in most textbook conventions (including this book's) this is the *same* model as
  **TGARCH (FE-M-013)**, just a different name for the identical threshold-variance specification.
  This is a useful validation, not just a checklist item: it confirms the Registry/Engine split
  (Section 1) is doing real work — "adding" GJR-GARCH is a documentation/naming decision (alias an
  existing entry, or add a thinly distinct entry that points at the *same* `estimation_engine_id`
  as FE-M-013), not new Engine work.
- **CAPM**: already a formula in `func/001/a` (uses a manually- or now optionally rolling-estimated
  β, Section 6/Priority 2) — not a Model Registry entry at all, correctly, since CAPM itself has no
  estimation step; only the β *inside* it does (that's FE-M-001/003).
- **Panel Models**: **[a genuine, honest limitation, not a gap this architecture can close by
  itself]** — the schema (Section 3) is panel-compatible in principle (`model_family` is an open
  enum, `required_data` can describe a panel shape), but the `time_series` data-source kind
  (Section 2) is currently scoped to **one entity's own series** because the entire 72-screen fleet
  tracks exactly one company — there is no cross-firm data anywhere in the system. Panel Models
  therefore have zero feasible implementation path until a multi-firm data source is ingested; this
  is a data-availability boundary identical in spirit to the GARCH/Fama-French gaps (Section 6), not
  an architectural flaw, and is recorded here as a known limitation rather than glossed over.
- **Risk Models / Forecasting Models**: not distinct registry categories — every model's `outputs`
  can include a forecast (Section 3), and Financial Quantification (Section 8) is exactly the
  mechanism that turns a model output into a named risk measure (e.g. VaR). No new architecture
  required; these are compositions over what already exists.

**Verdict: the architecture accommodates the full requested list without a UI redesign**, with one
disclosed, non-closable-by-architecture-alone limitation (Panel Models — needs new data sourcing,
not new screens/registries).

### Risk register

| Risk | Severity | Current mitigation | Remaining risk after this review |
|---|---|---|---|
| Over-engineering (building UI/registry ceremony for capability that isn't runnable yet) | Medium | Phased roadmap (Phase A-G); `registry_status` keeps unrunnable models visibly inert rather than fake-interactive | **Medium** — recommend Phase A-C ship with visibly minimal tab content; resist building full Volatility/Multivariate chrome before Phase E/F actually needs it |
| Duplicate screens | Was Medium, now Low | Section 10's final screen mapping; no screen created for Model Registry browsing (embedded in `func/002/a` tabs instead) | **Low** |
| Duplicate formulas/implementations | Was Medium (3-registry design), now Low | Section 7's registry collapse (2 registries) + Section 1's Engine-sharing design | **Medium until Phase C ships** — the collapse is a correct *design*; remaining risk is purely execution (a developer under time pressure re-implementing instead of referencing by ID) |
| Model misuse (running a model the data can't support) | Was Medium-High, now Low-Medium | Section 3's 7-dimension eligibility gate + hard-block rules (Section 4) | **Low-Medium** — architecture risk is closed; remaining risk is UI execution (warnings must be visually prominent, not a small badge easy to miss) — flag as a Phase C acceptance criterion |
| Insufficient data for advanced models | Medium-High, largely irreducible | `registry_status = REGISTRY_ONLY` + honest Section 6 labeling instead of forcing a fit | **High for Volatility/Fama-French/Cointegration specifically** — correctly scoped as outside this architecture's power to fix; needs a separate data-sourcing decision from the user, not a `func/002/a` engineering fix |
| False statistical confidence (a shaky result presented as authoritative) | High if mishandled | Mandatory `reliability_label`, carried forward into Quantification, never silently upgraded (Section 4/8) | **Low if implementation honors the label; High if a future simplification pass drops the banner** — recommend this specific property be a named, tested acceptance criterion in every phase, not an implicit assumption |
| Reproducibility | Was Medium (missing version fields), now Low | Section 2's corrected Run Record schema (model/engine/formula versions captured at run time) | **Low** |
| Registry inconsistency (Formula ↔ Model ID references drifting/broken) | Medium | ID-reference design (Section 7) instead of copied data | **Medium** — requires referential-integrity enforcement at the implementation-phase schema level; flagged as an explicit Phase A requirement, not yet closed by design alone |
| UI complexity / God Screen | Medium | Section 9's `func/002/a`/`func/003/a` split trigger, defined but not executed | **Medium, monitored** — explicitly deferred rather than resolved; re-check at Phase E |
| Future extensibility | Low overall; Medium for Panel Models specifically | This section's checklist against 17 named models/families | **Low, except Panel Models (data-sourcing dependency, not architectural)** |

## Hard stop

Per the user's explicit instruction: this document is **specification only**. No component, route,
API, database schema, migration, or model implementation has been created. Implementation planning
for Phase A does not begin until the user replies **"APPROVE FINANCIAL ECONOMETRICS ARCHITECTURE."**
