# BR-89-bodie12-ch27 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 27: The Theory of Active Portfolio Management

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 27 spans lines ~52814–54182 (pages ~905–928; `.indd` marker `bod13839_ch27_905-928`)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-89-bodie12-ch27-001 — Treynor-Black Optimal Portfolio; Extreme Weights; Benchmark-Risk Constraint

| Field | Value |
|-------|-------|
| evidence_id | BR-89-bodie12-ch27-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 27 |
| section | 27.1 Optimal Portfolios and Alpha Values |
| page | ~905–912 |
| content_supported | **Treynor-Black (TB) model** constructs the optimal risky portfolio from a passive market-index portfolio M plus an active portfolio A of mispriced securities (Table 27.1, 11 steps): initial position w_i⁰ = α_i/σ²(e_i); scaled to sum to 1; active-portfolio alpha α_A = Σw_iα_i; residual variance σ²(e_A) = Σw_i²σ²(e_i); initial active weight w_A⁰ = [α_A/σ²(e_A)]/[E(R_M)/σ_M²]; beta-adjusted w_A* = w_A⁰/[1+(1−β_A)w_A⁰]; final weights w_M* = 1−w_A*, w_i* = w_A*·w_i. **Extreme-weight problem:** with realistic alpha forecasts the optimal portfolio demands infeasible positions (Table 27.2: w_A = 5.79 = 579%, short S&P 500 −4.79, SD = 52.24%, Sharpe rises .44→2.32, M² = 25.53%) — risk is largely nonsystematic (β of risky portfolio only .73). **Constraints:** requiring w_A ≤ 1 (Table 27.3) gives SD 15.68%, M² 16.42%. **Benchmark risk / tracking error:** TE = R_P − R_M (Eq 27.1); benchmark risk σ(TE) = w_A*·√[(1−β_A)²σ_M² + σ²(e_A)] (Eq 27.2); to hit target σ₀(TE), set w_A(TE) = σ₀(TE)/σ(TE; w_A*=1) (Eq 27.3). Constraining tracking error moves the portfolio down the efficient frontier (Fig 27.1, lower Sharpe/M²). Table 27.4 (benchmark risk constrained to 3.85%, w_A = .43): SD 13.85%, β = .98, Sharpe 1.06, M² 8.35% — moderate yet superior. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | PFL-001 (optimal portfolio), ANL-005 (alpha), PFL-002 (tracking error/benchmark risk) |
| linked_test | none-yet |
| source_file | `BR-89-bodie12-ch27.md` |

---

## BR-89-bodie12-ch27-002 — Forecast Precision (Shrinkage) and the Black-Litterman Model

| Field | Value |
|-------|-------|
| evidence_id | BR-89-bodie12-ch27-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 27 |
| section | 27.2 The Treynor-Black Model and Forecast Precision; 27.3 The Black-Litterman Model |
| page | ~912–921 |
| content_supported | **27.2 Forecast precision:** alpha forecasts must be **shrunk toward zero** to reflect imprecision. Regress realized abnormal return u(t) on forecast α_f(t): u(t) = a₀ + a₁α_f(t) + ε(t) (Eq 27.6); adjusted alpha α(T) = a₀ + a₁α_f(T) (Eq 27.7) is the best linear unbiased estimator, with a₁ = R² (Appendix A). Low R² → shrink more. Kane/Kim/White database: 37 monthly forecast pairs, 646–771 stocks, 23,902 forecasts, policy truncated alphas at +14%/−12%/month; regression R² = .001134 (corr .0337) → a 12% forecast shrinks to 1.2 bps/month (~.14%/yr). Larger analyst force → economies of scale (Fig 27.3 organizational chart). **27.3 Black-Litterman (BL) model** — 5 steps: (1) covariance matrix Σ from historical excess returns (bonds σ = .08, stocks σ = .17, corr = .3); (2) **baseline (equilibrium) forecast** from CAPM with market-value weights (w_B = .25, w_S = .75): Var(R_M) = .018186, risk aversion Ā = 3 → E(R_M) = 5.46%, E(R_B) = 1.40% (β = .26), E(R_S) = 6.81% (β = 1.25); covariance of forecasts = .01·Σ (rule of thumb); (3) **views** as linear combinations P·R = Q + ε (Example 27.1: P = (1, −1), Q = .5% bonds outperform stocks, σ(ε) = 1.73%); (4) **posterior (revised) expectations** blending prior and view — E(R_B\|P) = 1.64%, E(R_S\|P) = 4.24% (difference 5.41%→2.60%); (5) Markowitz optimization with revised inputs (Spreadsheet 27.2). Fig 27.4: M² profile asymmetric — err toward skepticism. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | PFL-001 (portfolio construction), ANL-005 (forecast adjustment), ANL-002 (CAPM equilibrium), PFL-002 (views/confidence) |
| linked_test | none-yet |
| source_file | `BR-89-bodie12-ch27.md` |

---

## BR-89-bodie12-ch27-003 — TB vs BL Complements; Value of Active Management

| Field | Value |
|-------|-------|
| evidence_id | BR-89-bodie12-ch27-003 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 27 |
| section | 27.4 Treynor-Black versus Black-Litterman: Complements, Not Substitutes; 27.5 The Value of Active Management; 27.6 Concluding Remarks |
| page | ~921–926 |
| content_supported | **27.4 TB vs BL are complements:** once inputs are identical the optimization stage is identical; models differ in how inputs are formed. **BL = "icing on the TB cake":** TB is security-analysis oriented (alphas relative to a passive benchmark); BL naturally incorporates views about relative performance across asset classes/countries and FX. A TB alpha can be re-expressed as a BL view (Eq 27.15), so BL generalizes TB; but BL "confidence" (view covariance Ω) is hard to quantify from track records. Practical guidance: use TB for security analysis with proper forecast adjustment; BL for asset allocation. **27.5 Value of active management:** fee investors would pay f = (S_P² − S_M²)/(2Ā) (Eq 27.16), where Ā = risk aversion; equivalently f = (1/2Ā)Σ[α_i/σ(e_i)]² (Eq 27.17). Squared Sharpe of optimized portfolio S_P² = S_M² + Σ[α_i/σ(e_i)]². Kane/Marcus/Trippi: E(IR²) ≈ .845–1.122; a manager covering 100 stocks with R² = .001 could charge ~4.88%/yr above an index fund. Kane/Kim/White: R² = .00108 → M² of 2.67% (no residual correlation) to 3.01% (with correlation). Even tiny forecast ability adds large value; better estimation enhances it. **27.6 Conclusion:** despite TB (1973) and BL (1992) existing for decades, they have failed to materially penetrate industry practice. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | PFL-003 (performance/valuation of active mgmt), ANL-005 (information ratio), PFL-001 (asset allocation) |
| linked_test | none-yet |
| source_file | `BR-89-bodie12-ch27.md` |

---

## Chapter Summary

Chapter 27 covers the theory of active portfolio management: the Treynor-Black model for constructing optimal risky portfolios from alpha forecasts, its extreme-weight problem, and the tracking-error (benchmark-risk) constraint that tames it (27.1); shrinking alpha forecasts toward zero by forecast R² to reflect imprecision (27.2); the Black-Litterman model combining equilibrium baseline forecasts with manager views (27.3); TB and BL as complements — TB for security analysis, BL for asset allocation (27.4); the value of active management via the fee formula f = (S_P²−S_M²)/(2Ā) (27.5); and the observation that these models remain underused in practice (27.6).

**Related evidence:** BR-88-bodie12-ch26 (hedge funds); BR-80-bodie12-ch24 (performance evaluation, M²); BR-43-bodie12-ch11 (EMH); BR-18-bodie12-ch09 (CAPM)