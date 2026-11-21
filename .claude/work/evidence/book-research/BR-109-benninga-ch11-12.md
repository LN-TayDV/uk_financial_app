# BR-109-benninga-ch11-12 — Simon Benninga: Financial Modeling 4th Ed — Chapters 11–12

**Source:** BENNINGA.txt — Financial Modeling, Simon Benninga, 4th Ed., MIT Press 2014, 1143p
**Extraction:** Chapter bodies span lines ~16297–18370 (pages ~273–303). Ch11 @16297 (pp273–289), Ch12 @17786 (pp291–303).
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-109-benninga-ch11-001 — CAPM: CML, SML, Beta and the Two Cases

| Field | Value |
|-------|-------|
| evidence_id | BR-109-benninga-ch11-001 |
| book | BENNINGA.txt — Financial Modeling, Simon Benninga, 4th Ed. |
| chapter | 11 |
| section | 11.1 Overview — Case 1 (risk-free asset exists), Case 2 (no risk-free asset), prescriptive vs descriptive |
| page | ~273–275 (lines 16297–16457) |
| content_supported | **Two distinct CAPM implications:** (1) the **capital market line (CML)** defines each investor's *individual optimal portfolio*; (2) given agreement on statistical properties of returns, the **security market line (SML)** defines the *risk-return relation for each individual asset*. **Case 1 — risk-free asset exists (rf):** individual optimization places every optimal portfolio on the line E(rp) = rf + [E(rx) − rf]·σp, where x maximizes the Sharpe ratio [E(ry) − rf]/σy over all feasible portfolios; x can be computed as x = S⁻¹(E(r) − rf)/Σ[S⁻¹(E(r) − rf)] with S the variance-covariance matrix. **General equilibrium** gives the SML: E(ri) = rf + Cov(ri, rM)/σ²M · [E(rM) − rf], with M = value-weighted portfolio of all risky assets; the ratio Cov(ri,rM)/σ²M is asset i's **beta**. **Case 2 — no risk-free asset:** Black's (1972) zero-beta model; optimal portfolios lie on the efficient frontier (upward-sloping portion of combinations of two optimizing portfolios defined by arbitrary constants c1, c2); equilibrium SML becomes E(ri) = E(ry) + [Cov(ri, ry)/σ²y]·[E(ry) − E(rz)], where y is any efficient portfolio and z a portfolio with zero covariance with y ("zero-beta portfolio"). **No-risk-free case is weaker:** in Case 1 all portfolios sit on a single agreed line; in Case 2 all optimal portfolios are on the same frontier but asset betas can differ because many portfolios y satisfy the equation. **Prescriptive vs descriptive:** prescriptively the CAPM tells a mean-variance investor how to choose an optimal portfolio from the data; descriptively it gives conditions under which expected returns lie on the SML — both require homogeneous agreement on S and E(r). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | BEN-001 (CML vs SML distinction and individual optimization), BEN-002 (CAPM equilibrium with and without risk-free asset; Black zero-beta model), BEN-003 (prescriptive vs descriptive CAPM) |
| linked_test | none-yet |
| source_file | `BR-109-benninga-ch11-12.md` |

---

## BR-109-benninga-ch11-002 — Testing the SML: First-Pass and Second-Pass Regressions

| Field | Value |
|-------|-------|
| evidence_id | BR-109-benninga-ch11-002 |
| book | BENNINGA.txt — Financial Modeling, Simon Benninga, 4th Ed. |
| chapter | 11 |
| section | 11.2 Testing the SML; 11.3 Did We Learn Something? |
| page | ~276–282 (lines 16469–16937) |
| content_supported | **Test recipe:** (1) choose a candidate market portfolio M — here the S&P 500, acknowledging the "true" market portfolio (all risky assets in value proportion) is unobservable, so a surrogate must be used; (2) compute each asset's beta βi = Cov(ri, rM)/σ²M — the **first-pass regression**; (3) regress mean asset returns on betas — the **second-pass regression** r̄i = γ0 + γ1·βi, which should equal the SML if the descriptive CAPM holds. **Data:** monthly prices/returns July 2001–July 2006 (60 months) for the 30 Dow-Jones Industrials plus ^GSPC; Excel functions SLOPE/INTERCEPT/RSQ compute β, α, R² per stock (S&P column gives α=0, β=1, R²=1 as a check). **Second-pass results (disappointing):** γ0 = 0.0036, γ1 = −0.0020, R² = 0.0238 — nothing inspires confidence. γ0 should equal the risk-free rate, but the average monthly T-bill rate was **0.18%**, exactly half of γ0; γ1 should approximate E(rM) − rf = −0.10% − 0.18% = **−0.28%**; both t-statistics are insignificant (|t| < 2). **Conclusion at this stage:** the CAPM may have prescriptive validity but does not describe this data. **Why results may be bad:** (a) the CAPM itself may not hold — short-sale restrictions (the derivation assumes none; with restrictions no simple returns-beta relation is expected), heterogeneous probability assessments; (b) the CAPM may hold for portfolios but not single assets; (c) the asset set is too small (CAPM speaks of *all* risky assets, including bonds, real estate, human capital); (d) the market portfolio may be inefficient; (e) the CAPM may only hold when market returns are positive (they were on average negative in the sample). **What was learned (11.3):** the first-pass regressions actually work well — the S&P 500 explains on average **35%** (average R² = 0.3510) of DJ30 stock variability with average beta **1.12**; excluding the seven lowest-R² stocks raises the average R² to **42.7%**; 23 of 30 regressions exceed R² = 0.2; average absolute t-stat for intercept = 0.40 (insignificant) while average t-stat for slope = 5.79 (highly significant). Rule of thumb: any financial regression with R² above 80% is possibly misspecified and misleading (exception: diversified portfolios, where R² rises dramatically). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | BEN-004 (two-pass SML test procedure with Excel functions), BEN-005 (empirical failure of descriptive SML and its candidate explanations), BEN-006 (first-pass regression quality benchmarks: R² 35%/43%, beta 1.12, t-stats) |
| linked_test | none-yet |
| source_file | `BR-109-benninga-ch11-12.md` |

---

## BR-109-benninga-ch11-003 — Non-Efficiency of the Market Proxy, Roll Critique, Excess Returns

| Field | Value |
|-------|-------|
| evidence_id | BR-109-benninga-ch11-003 |
| book | BENNINGA.txt — Financial Modeling, Simon Benninga, 4th Ed. |
| chapter | 11 |
| section | 11.4 The Non-Efficiency of the "Market Portfolio"; 11.5 Roll's critique; 11.6 Using Excess Returns; 11.7 Summary |
| page | ~283–289 (lines 16939–17600) |
| content_supported | **Efficiency propositions (Ch9):** regressing asset returns on a portfolio *efficient with respect to the asset set itself* yields **R² = 100%** (Proposition 3), and R² = 100% implies the regressor portfolio is efficient (Proposition 4). **"Mysterious portfolio" demonstration:** constructing a portfolio efficient with respect to the DJ30 (variance-covariance matrix via `varcovar`, then the formula S⁻¹(E(r) − c)/Σ[S⁻¹(E(r) − c)] with c = 0.0030) yields a second-pass regression with intercept 0.0030, slope 0.0425 and **R² = 1.0000**; using another constant c produces another version of the SML. Critically, **the individual first-pass R² values remain far from notable** — 100% second-pass fit does not imply good single-asset fits. **Roll (1977, 1978) critique:** the only test of the CAPM is whether the *true* market portfolio is mean-variance efficient; the SML experiment is really a test of the market proxy. The mysterious portfolio is implausible as the market portfolio because many stocks enter with **negative weights**, whereas a market portfolio must hold all shares in *positive* proportions. A data table across c = 0.00–0.80 shows every efficient DJ30 portfolio contains large short and long positions (e.g., c = 0.30: largest short −61.19%, largest long 76.26%). Conclusion: if DJ30/S&P 500 data are representative, the CAPM as a descriptive theory appears not to work — pointing forward to the Black-Litterman approach in Ch13. **Excess returns (11.6):** re-running everything on monthly returns minus T-bill returns (T-bill rates varied from ~0.29% down to ~0.08% over the period) changes the second-pass intercept to 0.0007 and slope to −0.0020, R² = 0.0238 — only minor changes, so the excess-return variation does not rescue the model. **Uses retained (11.7):** (1) beta (dependence of asset returns on market returns) remains an important risk measure — mean returns may be approximately described by their regression on a market portfolio; (2) the CAPM can be a good *normative* guide to portfolio choice, since large diversified portfolios are well described by their betas, making average portfolio beta a reasonable risk description. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | BEN-007 (efficient-portfolio R²=100% propositions and the "mysterious portfolio" construction), BEN-008 (Roll critique: SML tests are joint tests of the market proxy; positive-weight requirement and large short positions), BEN-009 (excess-return variation and residual normative uses of beta) |
| linked_test | none-yet |
| source_file | `BR-109-benninga-ch11-12.md` |

---

## BR-109-benninga-ch12-001 — Efficient Portfolios Without Short Sales (Solver Formulation)

| Field | Value |
|-------|-------|
| evidence_id | BR-109-benninga-ch12-001 |
| book | BENNINGA.txt — Financial Modeling, Simon Benninga, 4th Ed. |
| chapter | 12 |
| section | 12.1 Overview; 12.2 A Numerical Example (unconstrained vs constrained) |
| page | ~291–296 (lines 17786–18026) |
| content_supported | **Envelope problem:** maximize Θ = [E(rp) − c]/σp subject to Σxi = 1, where x is the vector of portfolio proportions, E(rp) = xᵀE(r) and σp² = xᵀSx. Solutions in Ch9 allow **negative proportions**: xi < 0 means security i is sold short and the proceeds are immediately available — an academic assumption; in reality brokers escrow some or all proceeds, and most small investors assume short sales are impossible (cf. D'Avolio 2003 on the market for borrowing stock). **Constrained problem:** add xi ≥ 0 to obtain efficient portfolios with no short sales (the associated efficient-set mathematics requires Kuhn-Tucker conditions, not developed here). **Worked example (4 assets, means 8/9/10/11%, S given, c = 3%):** unconstrained solution via the analytical formula gives x = (0.6219, 0.0804, 0.3542, **−0.0565**), portfolio mean 8.62%, σ 19.39%, Θ = 28.99%. **Solver equivalent:** start from an arbitrary feasible portfolio (e.g., all weights 0.25), maximize Θ in the objective cell with the constraint that weights sum to 1 — reproduces the analytical answer. **Adding the no-short-sale constraint (xi ≥ 0):** solution becomes x = (0.5856, 0.0965, 0.3179, 0.0000), mean 8.73%, σ 20.32%, **Θ = 28.21%** — the constraint binds exactly on asset 4 and the Sharpe ratio falls. **Solver mechanics:** constraints added via the Add button (non-negativity plus sum-to-one), or by ticking "Make Unconstrained Variables Non-Negative". **Sensitivity to c:** at c = 8.5% the solution is (0.0000, 0.2515, 0.4885, 0.2601) with mean 10.01%, σ 45.25%, Θ 3.33%; at c = 8.0% the constraint is **not** binding — (0.2004, 0.2587, 0.4219, 0.1190), mean 9.46%, σ 31.91%, Θ 4.57%; at c = 11% only asset 4 is held (x4 = 1), mean 11.00%, σ 94.87%, Θ 0. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | BEN-010 (envelope maximization Θ = (E(rp) − c)/σp with and without xi ≥ 0), BEN-011 (short-sale reality: escrow, prohibitions; Kuhn-Tucker reference), BEN-012 (Solver setup workflow and c-sensitivity of binding constraints) |
| linked_test | none-yet |
| source_file | `BR-109-benninga-ch11-12.md` |

---

## BR-109-benninga-ch12-002 — Efficient Frontier Under Short-Sale Restrictions (VBA + Solver)

| Field | Value |
|-------|-------|
| evidence_id | BR-109-benninga-ch12-002 |
| book | BENNINGA.txt — Financial Modeling, Simon Benninga, 4th Ed. |
| chapter | 12 |
| section | 12.3 The Efficient Frontier with Short-Sale Restrictions; 12.4 A VBA Program |
| page | ~298–302 (lines 18153–18293) |
| content_supported | **Key structural difference:** without short-sale restrictions, two efficient portfolios determine the entire frontier (Proposition 2, Ch9); **with** restrictions that statement is no longer true, so the frontier must be traced by plotting a large number of points — practically by a VBA loop that repeatedly calls Solver and records solutions in a table. **Comparison of frontiers:** the unrestricted frontier **dominates** the restricted one, necessarily, because xi ≥ 0 is an extra constraint on the maximization; for some cases the two frontiers **coincide** (e.g., c = 8% in the worked example, where the constraint is not binding); charting both on one axis shows the short-sale restriction mainly matters for portfolios with **higher returns and sigmas** (low-sigma region: frontiers coincide; higher-sigma region: unrestricted gives higher returns). **VBA structure:** subroutine `Solve` calls `SolverOk` (SetCell = objective cell, MaxMinVal = 1, ByChange = weight range) then `SolverSolve UserFinish:=True`; subroutine `Doit` clears a "Results" range, loops `counter = 1 To 40`, sets the named range "constant" to −0.04 + counter × 0.005 (i.e., −3.5% … +15.5%), calls `Solve`, sends `{Enter}`, and writes the constant, portfolio sigma, mean and the four weights into successive rows of "Results". **Typical output rows:** c = −0.035 → σ 20.24%, mean 8.70%, weights 0.6049/0.0885/0.3066/…; c = 0.03 → σ 20.32%, mean 8.73%, 0.5856/0.0965/0.3179; c = 0.075 → σ 23.27%, mean 9.01%, 0.4267/0.1630/0.3856; beyond a threshold the weights collapse into a single asset. **Troubleshooting:** the routine requires a VBA reference to the Solver add-in (Tools|References), and the Solver add-in itself must be loaded. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | BEN-013 (frontier requires many points under restrictions; dominance and coincidence properties), BEN-014 (VBA + Solver frontier-generation algorithm and its output structure) |
| linked_test | none-yet |
| source_file | `BR-109-benninga-ch11-12.md` |

---

## BR-109-benninga-ch12-003 — Other Position Limits and Practical Summary

| Field | Value |
|-------|-------|
| evidence_id | BR-109-benninga-ch12-003 |
| book | BENNINGA.txt — Financial Modeling, Simon Benninga, 4th Ed. |
| chapter | 12 |
| section | 12.5 Other Position Restrictions; 12.6 Summary |
| page | ~302–303 (lines 18295–18350) |
| content_supported | **Arbitrary position limits are directly expressible in Solver:** e.g., require at least **5%** of the portfolio in every asset and no more than **40%** in any single asset. With c = 5% the constrained solution is x = (**0.4000**, 0.2270, 0.3230, **0.0500**), portfolio mean 9.02%, σ 23.81%, Θ 16.89% — both limits bind exactly, demonstrating that Solver handles lower and upper bounds on the same variables without reformulation. **Summary judgement:** Excel is not a quick way to solve portfolio maximization with or without short-sale constraints, but it illustrates the principles involved, and Solver provides an easy-to-use, intuitive interface for setting these problems up; the chapter's closing exercise asks the reader to compute both frontiers (no short sales / short sales allowed) from a supplied 5-asset matrix, graph them together and compare. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | BEN-015 (lower/upper position bounds 5%/40% in Solver; binding-limit results), BEN-016 (Excel/Solver suitability assessment for portfolio optimization) |
| linked_test | none-yet |
| source_file | `BR-109-benninga-ch11-12.md` |

---

## Chapter Summary — Benninga 4th Ch11 (Estimating Betas and the SML) & Ch12 (Efficient Portfolios Without Short Sales)

**Ch11 (pp273–289)** separates the CAPM's two implications — the CML for individual portfolio choice and the SML for equilibrium asset pricing — and distinguishes the case with a risk-free asset from Black's zero-beta case. It then runs the standard two-pass empirical test on 60 months of DJ30 and S&P 500 data: betas from first-pass regressions, mean returns regressed on betas in the second pass. The result (γ0 = 0.0036, γ1 = −0.0020, R² = 0.0238, insignificant t-statistics) fails descriptively, and the chapter systematically enumerates the candidate explanations — short-sale restrictions, heterogeneous beliefs, single-asset vs portfolio scope, a too-small asset universe, an inefficient market proxy, and a negative-return sample period. It then demonstrates the Roll critique numerically: any portfolio efficient with respect to the asset set produces a second-pass R² of exactly 100%, yet requires large negative weights and therefore cannot be the market portfolio; using excess returns barely changes anything. What survives is beta as a risk measure for diversified portfolios and the CAPM as a normative guide.

**Ch12 (pp291–303)** turns the Ch9 envelope problem into a constrained optimization: maximize Θ = (E(rp) − c)/σp subject to weights summing to one, with optional xi ≥ 0 and arbitrary lower/upper bounds. The worked four-asset example shows the unrestricted optimum shorting asset 4 (weight −5.65%, Θ 28.99%), the constrained optimum setting that weight to zero (Θ 28.21%), and how the binding pattern changes with c — non-binding at c = 8%, single-asset at c = 11%. Because two efficient portfolios no longer span the frontier when constraints bind, the chapter builds a VBA + Solver loop to trace the restricted frontier across c, establishes that the unrestricted frontier dominates (with coincidence at non-binding points, mainly in the low-risk region), and extends the approach to 5%/40% position limits. Its verdict: Solver is pedagogically excellent but not a production optimizer.

**Related evidence:** BR-97…BR-108 (Elton Ch1–28, esp. Ch14–16 nonstandard CAPM/empirical tests/APT and Ch22 bond portfolios), BR-101-elton9-ch15 (BJS, Fama-MacBeth, Roll critique in Elton), BR-02-benninga-ch08/09/10 (Benninga portfolio construction, efficient portfolios, variance-covariance matrix), BR-03-portfolio-varcov (validated portfolio mechanics), BR-49 (Bodie empirical evidence on security returns).
