# FINANCIAL ECONOMETRICS → SYSTEM INTEGRATION AUDIT

**Status: AUDIT COMPLETE — NO CODE WRITTEN.** Per the task brief's hard stop point, this document
ends the current phase of work. Implementation (Phase 11) does not begin until the user reviews
Sections 6–9 and confirms the architecture.

Source material: full read of `docs/research/Financial-Econometrics.pdf` (Roman Kozhan,
bookboon.com, 6 chapters, EViews companion edition), and a source-code audit of all 72 screens in
the current fleet (three parallel deep-reads of `index.vue` + `*.vm.ts` per screen — not filenames).
Full screen-by-screen detail lives in [`SYSTEM_SCREEN_AUDIT.md`](SYSTEM_SCREEN_AUDIT.md); this
document does not repeat it row-by-row except where a specific screen is the direct target of a
recommendation.

---

## 1. SYSTEM AUDIT (summary)

Full table: [`SYSTEM_SCREEN_AUDIT.md`](SYSTEM_SCREEN_AUDIT.md). Headline findings that drive every
decision below:

- **72 screens, 12 modules.** CFO(15), CF(7), APAR(4), DATA(13), CBM(8), SYS(6), FORM(1), FUNC(1),
  HOME(1), GOV(1), DEMO(15).
- **One screen is the real, production Formula Library: `func/001/a`.** 510 closed-form
  corporate/quant-finance formulas across 23 categories, live-wired to a Java backend evaluate API,
  with LaTeX rendering, i18n, a 9-kind data-source taxonomy, a dependency-chain visualizer, and 18
  named scenario-tool REST endpoints (Gordon growth, NPV, Black-Scholes, VaR, WACC-sweep, APV,
  portfolio rebalancing). Already consumed in production by `home/001/a`.
- **`demo/001/a` is not the canonical formula screen** — it is the root of a 15-screen UI-pattern
  catalog (layout reference implementations, mock data only). One of its sub-pages embeds a smaller,
  independently-maintained *mirror* of the formula calculator, confirmed via diff to be a different,
  non-canonical dataset. This corrects the assumption in the original task brief — see Section 7.
- **Every other screen implements formulas, not models.** DuPont (CFO001), Altman Z″/Merton-KMV
  (CFO002), DCF/Monte-Carlo/real-options (CFO003), CAPM/WACC/Hamada (CFO101/004), EFN (CFO008),
  Gordon Growth (CFO009), DSO/DPO/CCC (APAR001-003), a live spreadsheet-formula DAG engine with
  build-up NPV (CBM001) — all are closed-form, single-point calculations from already-known inputs.
  None of them are *estimated from a data sample*.
- **Time-series data already exists** in several screens without ever being fed to a statistical
  model: APAR001/002 (24-month DSO/DPO), CFO001 (8Q ROE/DuPont), CFO002 (12Q Z-Score), CF002
  (13-week cash forecast), CBM002 (revenue/demand series), DATA002/006 (8–24Q BCTC panel).
- **Zero occurrences anywhere in the 72 screens** of: OLS regression output, residual diagnostics
  (DW, White, Breusch-Godfrey, Jarque-Bera, RESET, CUSUM, Chow), unit-root/stationarity tests
  (ADF/PP/KPSS), ARMA/ARIMA fitting, any GARCH-family model, VAR, Granger causality, impulse
  response, or cointegration/VECM.

**One-sentence conclusion driving the rest of this document:** the system has a mature, production
**point-formula** library (`func/001/a`) but **zero real econometric-model capability** — the book's
content starts almost exactly where the existing system stops.

---

## 2. BOOK KNOWLEDGE EXTRACTION

Full extraction (concepts/formulas/models/methods) preserved in
`scratchpad/book_knowledge.md`; reproduced here in the required 5-level structure.

### LEVEL 1 — Concepts
Stationarity (strict/second-order/trend- vs difference-stationary); white noise/innovation process;
autocorrelation (ACF)/partial autocorrelation (PACF); integration order I(0)/I(1), unit root;
heteroscedasticity vs homoscedasticity; serial correlation of residuals; spurious regression;
cointegration; Granger causality; impulse response/variance decomposition; model selection via
parsimony (information criteria); structural break/parameter stability; fat tails, volatility
clustering, volatility mean reversion; leverage effect (asymmetric volatility).

### LEVEL 2 — Formulas
See full [Formula Registry](#3-formula-registry) below (39 formulas, FE-F-001…039).

### LEVEL 3 — Models
See full [Model Registry](#4-model-registry) below (23 models, FE-M-001…023).

### LEVEL 4 — Methods & Diagnostic Algorithms (cross-cutting)
- Ordinary Least Squares (closed-form) and Generalized Least Squares (known Ω)
- Conditional/exact Maximum Likelihood Estimation (ARMA, GARCH family)
- Rolling-window re-estimation (time-varying coefficients, e.g. rolling beta)
- Model-selection via information criteria (AIC/BIC/HQ) — grid search over (p,q) or lag order
- Residual diagnostic suite: White, Breusch-Pagan-Godfrey, Glejser, Harvey (heteroscedasticity);
  Breusch-Godfrey LM, Durbin-Watson, Ljung-Box Q (autocorrelation); Jarque-Bera (normality);
  Ramsey RESET (functional form); CUSUM/CUSUM-sq, Chow test (structural stability)
- Unit-root/stationarity trio: ADF, Phillips-Perron, KPSS (complementary nulls)
- Cointegration testing: Engle-Granger (pairwise, residual-based) vs Johansen (system, rank-based)
- Forecasting: point forecast + MSE confidence bands, univariate (AR/ARMA/GARCH) and multivariate
  (VAR)

### LEVEL 5 — Candidate Software Functions (bridge to Section 6 mapping)
1. Descriptive/statistical function library (mean, var, stdev, skew, kurtosis, quantile,
   correlation, covariance, moving stats) — pure math, callable from any screen.
2. OLS regression engine — fit + report (coef/SE/t/R²/F) + residual diagnostics bundle.
3. Time-series diagnostic engine — ACF/PACF, unit-root trio, stationarity classification.
4. ARMA modeling engine — order search (AIC/BIC grid) + fit + forecast.
5. Volatility modeling engine — GARCH family fit + forecast + stylized-fact diagnostics.
6. Multivariate/VAR engine — VAR fit + lag selection + Granger causality + IRF/FEVD + forecast.
7. Cointegration engine — Engle-Granger + Johansen tests + VECM fit.
8. Rolling-window re-estimation wrapper — generic time-varying-parameter tracker, applicable to
   any engine above (directly relevant to the existing CAPM/WACC screen, CFO-101).

---

## 3. FORMULA REGISTRY

| ID | Name | Expression | Inputs | Output | Ch. |
|---|---|---|---|---|---|
| FE-F-001 | OLS estimator | β̂ = (X'X)⁻¹X'Y | Y, X | coefficient vector | 2 |
| FE-F-002 | Regression variance estimator | σ̂² = û'û/(n−k) | residuals, n, k | error variance | 2 |
| FE-F-003 | Coefficient variance (OLS) | var(β̂) = σ̂²(X'X)⁻¹ | σ̂², X | var-cov matrix | 2 |
| FE-F-004 | R² | R² = 1 − RSS/TSS | RSS, TSS | goodness of fit | 2 |
| FE-F-005 | Adjusted R² | R̄² = 1 − (1−R²)(n−1)/(n−k) | R², n, k | adj. fit | 2 |
| FE-F-006 | t-statistic | t = (β̂ⱼ−β⁰ⱼ)/se(β̂ⱼ) | coef, SE | test stat | 2 |
| FE-F-007 | Wald statistic | F=(Rβ̂−r)'[R var(β̂) R']⁻¹(Rβ̂−r) | R, r, β̂ | χ²/F stat | 2 |
| FE-F-008 | F-statistic | F=[R²/k]/[(1−R²)/(n−k−1)] | R², n, k | F stat | 2 |
| FE-F-009 | White HC variance | robust sandwich estimator | Xᵢ, ûᵢ² | robust var-cov | 2 |
| FE-F-010 | GLS estimator | β̂=(X'Ω⁻¹X)⁻¹X'Ω⁻¹Y | Ω | efficient coef | 2 |
| FE-F-011 | Durbin-Watson statistic | DW=Σ(ûₜ−ûₜ₋₁)²/Σûₜ² | residuals | serial-corr diag | 2 |
| FE-F-012 | Ljung-Box Q | Q=n(n+2)Σρ̂ⱼ²/(n−j) | ACF ρ̂ⱼ | serial-corr diag | 2 |
| FE-F-013 | Jarque-Bera | JB=n/6·[S²+(K−3)²/4] | skew S, kurt K | normality diag | 2 |
| FE-F-014 | Fama-French 3-factor | Rᵢₜ−rfₜ=α+β₁MKTₜ+β₂SMBₜ+β₃HMLₜ+u | factor returns | expected excess return | 2 |
| FE-F-015 | Variance Ratio statistic | VR(h)=var(rₜ,ₜ₊ₕ)/[h·var(rₜ₊₁)] | returns, h | random-walk test | 3 |
| FE-F-016 | AR(1) | Yₜ=φ₀+φ₁Yₜ₋₁+εₜ | φ, lag | conditional mean | 3 |
| FE-F-017 | MA(1) | Yₜ=θ₀+εₜ+θ₁εₜ₋₁ | θ | conditional mean | 3 |
| FE-F-018 | ARMA(p,q) | A(L)Yₜ=B(L)εₜ | lag polynomials | conditional mean | 3 |
| FE-F-019 | AIC/BIC (ARMA order) | AIC=lnσ̃²+2(p+q)/T; BIC=lnσ̃²+ln(T)(p+q)/T | σ̃², T, p, q | selection score | 3 |
| FE-F-020 | Dickey-Fuller statistic | DF=(φ̂−1)/se(φ̂) | AR(1) coef | unit-root test | 4 |
| FE-F-021 | ADF regression | ΔYₜ=α+βYₜ₋₁+γt+Σφᵢ ΔYₜ₋ᵢ+εₜ | lagged diffs | unit-root test | 4 |
| FE-F-022 | Phillips-Perron Zₜ/Zρ | DF stat corrected for serial-corr/heterosk. | long-run var. est. | unit-root test | 4 |
| FE-F-023 | KPSS statistic | LM=(1/T²)ΣŜₜ²/σ̂² | partial-sum residuals | stationarity test | 4 |
| FE-F-024 | ARCH(p) variance eq. | σₜ²=α₀+α₁uₜ₋₁²+…+αₚuₜ₋ₚ² | past shocks² | conditional variance | 5 |
| FE-F-025 | GARCH(p,q) variance eq. | σₜ²=α₀+Σαᵢuₜ₋ᵢ²+Σβⱼσₜ₋ⱼ² | shocks², past var. | conditional variance | 5 |
| FE-F-026 | GARCH(1,1) unconditional var. | var(u)=α₀/(1−α₁−β₁) | α₀,α₁,β₁ | long-run variance | 5 |
| FE-F-027 | EGARCH variance eq. | lnσₜ²=α₀+Σαᵢ[\|uₜ₋ᵢ\|+γᵢuₜ₋ᵢ]+Σβⱼlnσₜ₋ⱼ² | shocks, leverage γ | log var. (asymmetric) | 5 |
| FE-F-028 | TGARCH variance eq. | σₜ²=α₀+Σαᵢuₜ₋ᵢ²+Σγᵢ Sₜ₋ᵢuₜ₋ᵢ²+Σβⱼσₜ₋ⱼ² | shocks, sign S | var. (asymmetric) | 5 |
| FE-F-029 | GARCH-M mean eq. | Yₜ=c+g(σₜ)+uₜ | conditional vol. | risk-adj. mean | 5 |
| FE-F-030 | GARCH h-step forecast | σ²ₜ₊ₕ\|ₜ closed form | α, β, σₜ² | multi-step vol forecast | 5 |
| FE-F-031 | VAR(p) system | Yₜ=c+Φ₁Yₜ₋₁+…+ΦₚYₜ₋ₚ+uₜ | vector series | multivariate mean | 6 |
| FE-F-032 | VAR lag-selection criteria | AIC/BIC/HQ(p) system analogues | Σ̂(p), T, n | optimal lag order | 6 |
| FE-F-033 | VAR h-step forecast+MSE | Ŷₜ₊ₕ\|ₜ, Σ(h)=ΣΨₛΣΨₛ' | Φ estimates | forecast + uncertainty | 6 |
| FE-F-034 | Impulse response function | Ψₛ from MA(∞) of VAR | Φ matrices | shock-propagation path | 6 |
| FE-F-035 | Cointegrating relation | Zₜ=α'Yₜ ~ I(0) | I(1) vector Yₜ | stationary combination | 6 |
| FE-F-036 | Error Correction Model | ΔY₁ₜ=δ₁(Y₁,ₜ₋₁−βY₂,ₜ₋₁)+Σlags+ε | cointegrating error | short-run dynamics | 6 |
| FE-F-037 | Engle-Granger 2-step test | ADF on OLS residuals of Y₁ₜ=βY₂ₜ+u | static residuals | cointegration test | 6 |
| FE-F-038 | Johansen trace statistic | LR_trace(r₀)=−TΣlog(1−λ̂ᵢ) | VAR eigenvalues | # cointegrating vecs | 6 |
| FE-F-039 | Johansen max-eigenvalue statistic | LR_max(r₀)=−T log(1−λ̂ᵣ₀₊₁) | VAR eigenvalues | # cointegrating vecs | 6 |

---

## 4. MODEL REGISTRY

| ID | Model | Category | Purpose | Estimation | Diagnostics/Tests |
|---|---|---|---|---|---|
| FE-M-001 | Linear (OLS) Regression | Regression | Explain/forecast a variable from others | OLS closed-form | t, F, Wald, R², White, BPG, DW, BG, JB, RESET, CUSUM, Chow |
| FE-M-002 | Nonlinear Least Squares (NLS) | Regression | Fit intrinsically nonlinear forms | Iterative min. Σ(Y−F(X,θ))² | same residual diagnostics as OLS |
| FE-M-003 | Fama-French 3-Factor | Regression (asset pricing) | Explain excess returns via mkt/size/value | OLS | OLS diagnostics + rolling-window stability |
| FE-M-004 | AR(p) | Time series (univariate) | Own-lag dependence | OLS / conditional MLE | ACF/PACF, AIC/BIC |
| FE-M-005 | MA(q) | Time series (univariate) | Shock-memory dependence | Conditional/exact MLE | ACF/PACF, AIC/BIC |
| FE-M-006 | ARMA(p,q) | Time series (univariate) | Combined dynamics, forecasting | Conditional/exact MLE | ACF/PACF, AIC/BIC, stationarity/invertibility |
| FE-M-007 | ADF unit-root test | Time series (stationarity) | Test I(1) vs I(0) | OLS auxiliary regression | vs MacKinnon critical values |
| FE-M-008 | Phillips-Perron unit-root test | Time series (stationarity) | Robust unit-root test | OLS + non-param. correction | vs MacKinnon critical values |
| FE-M-009 | KPSS stationarity test | Time series (stationarity) | Test I(0) directly | LM/score statistic | vs simulated critical values |
| FE-M-010 | ARCH(p) | Volatility | Time-varying variance from past shocks | Conditional MLE | LM test for ARCH effects |
| FE-M-011 | GARCH(p,q) | Volatility | Parsimonious persistent variance | Conditional MLE | ARCH-LM, squared-residual correlogram |
| FE-M-012 | EGARCH | Volatility (asymmetric) | Leverage effect | Conditional MLE | same as GARCH |
| FE-M-013 | TGARCH | Volatility (asymmetric) | Threshold leverage effect | Conditional MLE | same as GARCH |
| FE-M-014 | PGARCH | Volatility (asymmetric, power) | Generalizes GARCH/TGARCH | Conditional MLE | same as GARCH |
| FE-M-015 | Two-Component GARCH | Volatility | Long-run vs transitory components | Conditional MLE | same as GARCH |
| FE-M-016 | GARCH-in-Mean | Volatility + Regression | Risk premium enters mean equation | Joint conditional MLE | same as GARCH |
| FE-M-017 | Vector Autoregression (VAR) | Multivariate | Joint dynamics/forecasting | Equation-by-equation OLS | t/Wald, lag-selection, Granger |
| FE-M-018 | Granger Causality test | Multivariate | Forecasting-ability between series | Wald on VAR restrictions | — |
| FE-M-019 | Impulse Response/Variance Decomp. | Multivariate | Trace shock propagation | Derived from VAR | confidence bands (bootstrap/analytic) |
| FE-M-020 | Cointegration (Engle-Granger) | Multivariate (non-stationary) | Long-run equilibrium (2 vars) | 2-step OLS + ADF | ADF on residuals vs Phillips-Ouliaris |
| FE-M-021 | Vector Error Correction (VECM) | Multivariate (non-stationary) | Short-run + long-run jointly | OLS(known β)/Johansen MLE | — |
| FE-M-022 | Cointegration (Johansen) | Multivariate (non-stationary) | Rank + multiple cointegrating vecs | Reduced-rank MLE | Trace, Max-eigen vs Osterwald-Lenum |
| FE-M-023 | Variance Ratio Test | Time series (predictability) | Random-walk hypothesis | Sample moments | Z-stat vs N(0,1) |

---

## 5. FEATURE GAP ANALYSIS

| Book capability | Existing system capability | Gap |
|---|---|---|
| Descriptive statistics (mean/var/skew/kurt/quantile/corr) | Present piecemeal inside individual screens' `.vm.ts` (e.g. percentile interpolation in CFO007); no shared engine, no general-purpose UI | **Partial** — logic exists scattered, not reusable |
| OLS regression + full diagnostic suite (t/F/Wald/R²/White/BPG/DW/BG/JB/RESET/CUSUM/Chow) | None. `func/001/a` has no regression category; no screen fits a line to data | **Full gap** |
| Fama-French 3-factor / rolling regression | None (CFO101 has static CAPM β input, not an estimated β) | **Full gap** — closest existing neighbor is CFO101's CAPM/beta config |
| Univariate time series (AR/MA/ARMA), ACF/PACF, AIC/BIC order selection | None. Several screens *display* time series (APAR001 DSO, CFO001 ROE) but never fit a model to them | **Full gap** |
| Unit-root/stationarity tests (ADF/PP/KPSS) | None | **Full gap** |
| GARCH family (ARCH/GARCH/EGARCH/TGARCH/PGARCH/2-component/GARCH-M) + volatility forecasting | None. CF004 (FX hedging) and CFO003 (Monte Carlo) reference "risk" but use static/mocked inputs, not fitted conditional variance | **Full gap** |
| VAR, Granger causality, impulse response/variance decomposition | None | **Full gap** |
| Cointegration (Engle-Granger, Johansen), VECM | None | **Full gap** |
| Point-formula corporate/quant finance (TVM, bonds, stocks, capital budgeting, capital structure, CAPM/WACC, options, portfolio, credit risk, ESG) | **510 formulas, productionized**, `func/001/a` | **No gap — this is the system's strength** |
| Live model-recompute / dependency-driven calculation | `cbm/001/a`'s spreadsheet-formula DAG engine (Excel-style, not statistical) | **Partial** — the *engine pattern* (recompute-on-change, dependency graph) is proven and reusable; the *content* (MLE estimation) is new |
| Rolling-window parameter re-estimation | None (CFO101 CAPM beta is a static input field, not rolling-estimated) | **Full gap**, but the highest-leverage single addition — directly upgrades an existing screen |

**Net finding:** of the 8 candidate Level-5 software functions (Section 2), **7 are a full gap**; only
the descriptive-statistics layer is partially present. The system's 510-formula library and its
evaluate-API/dependency-graph/scenario-tool infrastructure are real assets that a new capability
should sit next to and reuse — not duplicate.

---

## 6. SCREEN MAPPING

Per the Phase 6 decision framework (Option A: Reuse → B: Add Tab → C: Add Sub-module → D: New
Screen, in that order, D only when nothing fits AND the workflow is genuinely independent).

| Knowledge | Type | Required Function | Existing Screen Candidate | Reuse Score | Recommendation |
|---|---|---|---|---|---|
| FE-F-004/005/006/008/011/012/013 (R², adj-R², t, F, DW, Ljung-Box, Jarque-Bera) | Formula | Single-value statistical formula, given summary inputs | `func/001/a` | High | **A — Reuse.** Add as a new formula category (e.g. "STATISTICAL_DIAGNOSTICS") inside the existing 510-formula catalog; reuses evaluate API, LaTeX, i18n as-is |
| FE-F-014 (Fama-French 3-factor) | Formula (parametrized) | Given α/β/factor returns → expected excess return | `func/001/a` (ACADEMIC_FINANCE category already exists) | High | **A — Reuse.** Fits the existing ACADEMIC_FINANCE category; the *estimation* of α/β (see FE-M-003 below) is a separate, larger capability |
| FE-M-001 (OLS Regression, full model) | Model | Series-in → fitted coefficients + diagnostics bundle | None existing | None | **D — New**, but see Section 7: proposed as part of a new sibling screen, not standalone |
| FE-M-004/005/006 (AR/MA/ARMA) | Model | Series-in → fitted model + order selection + forecast | None; nearest data source: APAR001 DSO series, CFO001 ROE series | None | **D — New** (same sibling screen); *consumes* existing screens' series as input sources via the data-source taxonomy, does not touch those screens' UI |
| FE-M-007/008/009 (ADF/PP/KPSS) | Model (test) | Series-in → test statistic + verdict | None | None | **D — New** (same sibling screen), packaged as a "pre-flight" diagnostic step before ARMA/VAR fitting |
| FE-M-010…016 (ARCH/GARCH family) | Model | Series-in → fitted conditional-variance model + forecast | CF004 (FX hedge) and CFO003 (Monte Carlo) are the closest *consumers* of a volatility number, but neither fits one | None | **D — New** (same sibling screen) for the fitting engine; **B — Add Tab/output link** from CF004 and CFO003 later once the engine exists, so they can *consume* a fitted GARCH forecast instead of a static input — explicitly a Priority-3+ follow-on, not part of this roadmap |
| FE-M-017…019 (VAR, Granger, IRF/FEVD) | Model | Multi-series-in → joint dynamics | None | None | **D — New** (same sibling screen) |
| FE-M-020…022 (Cointegration/VECM) | Model | Multi-series-in → long-run equilibrium + error-correction | None | None | **D — New** (same sibling screen) |
| FE-M-023 (Variance Ratio) | Model (test) | Series-in → random-walk verdict | None | None | **D — New** (same sibling screen), lightweight |
| Rolling-window re-estimation (Level 4 method) | Method/wrapper | Re-run any model over a rolling window | CFO101 has a *static* CAPM β input field | Medium | **B — Add Tab / extend field.** Upgrade CFO101's β input from manual entry to "estimated (rolling OLS)" as an *optional* toggle, sourcing history from DATA002/DATA006 — the single highest-leverage, lowest-risk integration point in the whole gap list |
| Descriptive-statistics engine (Level 5 #1) | Cross-cutting utility | mean/var/skew/kurt/quantile/corr as a shared JS/TS module | Scattered logic in CFO007 (percentile), CFO003 (Monte Carlo stats) | Medium | **A — Reuse via refactor**, low priority: extract a shared `stats-lib` used internally by the new sibling screen and, opportunistically, by existing screens — not user-facing on its own |
| "Financial Quantification" workspace (user's original framing) | Workflow/tool | Input → select variables → select model → estimate → diagnostics → interpret | See Section 7 | — | See Section 7 — full dedicated analysis below |

---

## 7. FINANCIAL QUANTIFICATION ARCHITECTURE DECISION

**This section is mandatory per the task brief and is answered explicitly, not left open.**

### The four options, evaluated against actual system evidence

**Option 1 — Just a tab of an existing screen.** Rejected. Every model in the registry (Section 4)
needs its own input-selection → estimation → multi-part diagnostic output → forecast flow. No
existing screen's tab structure can host that without becoming exactly the "everything screen"
Phase 12's rules explicitly forbid. `func/001/a` itself is organized as Formula Library →
Categories → Detail, a fundamentally different shape than Model Explorer → Configure → Estimate →
Diagnose → Forecast.

**Option 2 — Sub-module of Financial Analysis.** Rejected as the primary answer, but its
*infrastructure* is exactly right: the new capability should reuse `func/001/a`'s data-source
taxonomy, its "Lộ trình tính toán" dependency-visualization pattern, and its evaluate-API contract
shape. What it needs beyond that (iterative MLE, multi-part structured output, model diagnostics,
forecast horizons) is categorically larger than a sub-module fits.

**Option 3 — Analytics workspace connecting multiple screens.** This is real and valuable, but as a
**second-order feature**, not the entry point. Once a model-fitting engine exists, it *should* let
CFO101 pull a rolling-estimated β, let CF004/CFO003 pull a fitted GARCH volatility forecast, and let
APAR001/CFO001's time series feed the new screen as data sources. That cross-screen connective
tissue is Priority-3+ work (Section 9), built *on top of* a dedicated screen — it is not a
substitute for one.

**Option 4 — A new, independent screen. RECOMMENDED.**

**Evidence for this recommendation, from the actual audit (not assumption):**
1. Every one of the 7 fully-gapped Level-5 functions (Section 5) requires the same five-stage shape
   — *Input data → Select variables → Select model → Estimate → Diagnose → Interpret/Forecast* —
   that Phase 4 of the brief itself identifies as "Quantification Tool," distinct from both Formula
   and Model in isolation. No existing screen implements any part of that shape today.
2. The system already has **two proven precedents for exactly this kind of dedicated workspace**:
   `func/001/a` (parameter-driven backend evaluation, at scale) and `cbm/001/a` (a live
   dependency-graph recompute engine). Both are full, independent screens — not tabs bolted onto
   something else — because their workflows didn't fit anywhere else either. That is direct,
   in-repo precedent for treating "estimate a statistical model" as new-screen-worthy.
3. Cramming this into `func/001/a` would violate Phase 12's explicit prohibitions: it would turn a
   Formula Library into a Model Runner, and it would put unrelated econometrics into one screen
   alongside 510 point-formulas that have nothing to do with iterative estimation.
4. The UK-standard vertical-tab analysis-desk pattern (just finished being rolled out fleet-wide,
   see prior session work) is a ready-made shell for exactly this: Model Category tabs
   (Regression / Time-Series / Volatility / Multivariate) down the side, criteria strip for
   data-source + parameter selection, paired table‖chart result panes — the same pattern already
   proven on CFO001/CFO002/CFO003.

**Recommendation: a new sibling screen, `func/002/a` — "Mô hình Kinh tế lượng" (Econometric Model
Workbench)** — living beside `func/001/a` under the same `func` module, not under `demo`, `cfo`, or
a new top-level module. It:
- Reuses `func/001/a`'s data-source taxonomy (extended with a new `time_series` source kind that
  points at existing screens' series: APAR001 DSO/DPO, CFO001 ROE/DuPont components, CFO002
  Z-Score inputs, DATA002/006 BCTC panel, CBM002 revenue/demand).
- Reuses the evaluate-API contract shape (`ctx/func/model/estimate`) and dependency-visualization
  UI pattern, rather than inventing a new one.
- Is organized Model Category (vertical tabs: Regression, Time Series, Volatility, Multivariate) →
  Model Selector → Configuration (variable/lag/order selection) → Estimate → Diagnostics →
  Forecast/Interpret — matching Phase 4's Quantification Tool shape exactly, and matching the
  vertical-tab analysis-desk convention already standardized fleet-wide.
- Does **not** touch `func/001/a`'s existing formula catalog, categories, or scenario tools.

### Correction to the brief's `demo/001/a` assumption (Phase 8)

The brief assumed `demo/001/a` = "Financial Formula Tab." The audit found this is not accurate:
`demo/001/a` is a 15-screen **UI-pattern reference catalog** (layout guides, mock data, zero domain
logic); the canonical, production Formula Library is `func/001/a`. Answering Phase 8's six
questions against the *correct* screen, `func/001/a`:

1. **Should it stay only a Formula Library?** Yes — this audit's central recommendation is to keep
   `func/001/a` exactly what it is and add the new model capability as a sibling screen instead of
   expanding `func/001/a`'s scope.
2. **Should it have Formula Categories?** It already does (23 categories) — no change needed;
   Section 6 proposes one additive category (statistical diagnostic formulas: R², DW, JB, etc.)
   using the existing category mechanism, not a structural change.
3. **Should it have an Interactive Formula Calculator?** It already does — the live evaluate-API
   parameter form per formula. No change needed.
4. **Should it have a Formula→Related Model link?** Yes, recommended as a Priority-2 addition
   (Section 9): once `func/002/a` exists, formulas whose inputs are themselves model outputs (e.g.
   "β" used inside the CAPM formula) should deep-link to "estimate this in the Model Workbench,"
   using the *existing* dependency-chain visualizer's chain-rendering, just with a new link target.
5. **Should it have Formula→Run Calculation?** It already does (the evaluate button per formula).
   No change.
6. **Should it link to a separate Model Execution screen?** Yes — this is the core recommendation:
   `func/002/a`, reached via the Formula→Related Model links above and via its own module-level
   navigation entry, not folded into `func/001/a` itself.

This preserves the architecture Phase 8 mandates: **FORMULA LIBRARY → RELATED MODEL → ANALYSIS
TOOL → MODEL EXECUTION → RESULT**, with `func/001/a` as the Formula Library end and the new
`func/002/a` as the Related-Model/Analysis-Tool/Model-Execution/Result end.

The independent `demo/001/a` mirror is a separate, low-priority finding: it duplicates a subset of
`func/001/a`'s catalog with different data and should eventually be either deleted or converted to
a pure reference/read-only illustration (since `demo/*` screens are explicitly a UI-pattern catalog,
not a functional area) — flagged here for a future consolidation pass, out of scope for this
roadmap.

---

## 8. PROPOSED INFORMATION ARCHITECTURE

**Before:**
```
func/
  001/a  Máy tính công thức tài chính (510 formulas, 23 categories)
demo/
  001/a  UI pattern hub (+ independent formula-calculator mirror, non-canonical)
  001/b..o  (14 layout reference screens)
cfo/, cf/, apar/, data/, cbm/, sys/, form/, home/, gov/  — 55 domain screens, all point-formula-based
```

**After (additive only — nothing existing is renamed, moved, or removed):**
```
func/
  001/a  Máy tính công thức tài chính (unchanged; +1 additive formula category:
         STATISTICAL_DIAGNOSTICS — R², adj-R², t, F, DW, Ljung-Box, Jarque-Bera, AIC/BIC, VR)
  002/a  Mô hình Kinh tế lượng  [NEW]
         ├─ Tab: Hồi quy (Regression)        — OLS, NLS, Fama-French 3-factor
         ├─ Tab: Chuỗi thời gian (Time Series) — AR/MA/ARMA + ADF/PP/KPSS pre-flight
         ├─ Tab: Biến động (Volatility)        — ARCH/GARCH/EGARCH/TGARCH/PGARCH/2-Comp/GARCH-M
         └─ Tab: Đa biến (Multivariate)         — VAR, Granger, IRF/FEVD, Cointegration, VECM
         Each tab: Data Source Selector (existing taxonomy, +time_series kind) → Model Config →
         Estimate → Diagnostics panel → Forecast/Interpret panel (paired table‖chart)
demo/          — unchanged this phase; formula-calculator mirror flagged for future consolidation
cfo/101/a      — Priority-2: optional "estimated (rolling OLS)" toggle on CAPM β input, sourcing
                 func/002/a's Regression engine — the only existing screen modified in this roadmap
[cf/004/a, cfo/003/a] — Priority-3+ (not in this roadmap): future consumers of func/002/a's
                 GARCH volatility forecasts, once the engine exists and is proven
```

No new top-level module, no renamed routes, no screens deleted. The single existing-screen touch
point (CFO101's β field) is additive and optional (manual entry remains the default/fallback).

---

## 9. IMPLEMENTATION ROADMAP

**(Presented for review only — not started. Awaiting user confirmation before any Phase 11 work.)**

### Priority 1 — High Reuse (extend `func/001/a`, no new screen)
- Add `STATISTICAL_DIAGNOSTICS` formula category to the existing 510-formula catalog: R², adj-R²,
  t-stat, F-stat, DW, Ljung-Box Q, Jarque-Bera, AIC/BIC (generic form), Variance Ratio. All are
  single-value formulas from summary inputs — fits the existing evaluate/LaTeX/i18n contract
  exactly, no backend architecture change beyond adding catalog entries + evaluate handlers.
- Estimated size: ~9-12 formula entries, same shape as the existing 496 evaluate-ready formulas.

### Priority 2 — Extension (small, targeted touches to existing screens)
- CFO101: add rolling-OLS-estimated β as an alternative to the manual β input, sourcing historical
  return series (new `time_series` data-source kind). Optional toggle, default stays manual entry.
- `func/001/a`: add "Related Model" deep-links from formulas whose inputs are model outputs (β,
  volatility, expected return) to `func/002/a`'s corresponding tab, reusing the existing
  dependency-chain visualizer.

### Priority 3 — New Capability (the core of this roadmap)
- Build `func/002/a` "Mô hình Kinh tế lượng" as a new sibling screen under the `func` module,
  vertical-tab analysis-desk shell (Regression / Time Series / Volatility / Multivariate), each tab
  following Data Source → Configure → Estimate → Diagnostics → Forecast/Interpret.
- Build the underlying estimation engine(s) — this is the largest piece of net-new backend work
  (OLS is closed-form and cheap; ARMA/GARCH/VAR require iterative MLE and are the major technical
  investment). Recommend sequencing the engine build in the same order as the tabs: Regression
  (cheapest, reuses existing linear-algebra patterns) → Time Series → Volatility → Multivariate
  (most complex, depends on the other three's estimation infrastructure).
- Extend the data-source taxonomy with a `time_series` kind wired to existing screens' historical
  series (APAR001, CFO001, CFO002, DATA002/006, CBM002) as read-only sources — no changes to those
  screens' own UI or logic.

### Priority 3+ (explicitly deferred, not part of this roadmap's immediate scope)
- Cross-screen consumption: CF004 and CFO003 pulling fitted GARCH volatility forecasts instead of
  static/mocked inputs, once `func/002/a`'s Volatility tab is built and proven.
- `demo/001/a` formula-calculator-mirror consolidation/removal.

---

## Hard stop

Per the task brief: **this audit is complete; no component, screen, route, or backend code has been
created or modified.** Awaiting the user's review of Section 7 (Financial Quantification placement)
and Section 9 (roadmap sequencing) before any Phase 11 implementation planning begins.
