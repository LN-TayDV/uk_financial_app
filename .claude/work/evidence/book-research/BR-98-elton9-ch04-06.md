# BR-98-elton9-ch04-06 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 4–6

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~2205–14638 (pages ~42–160; Part 2 Portfolio Analysis, Section 1 Mean-Variance Portfolio Theory). Ch4 @2205, Ch5 @6373, Ch6 @9669.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-98-elton9-ch04-001 — Expected Value, Variance, and Downside-Risk Measures

| Field | Value |
|-------|-------|
| evidence_id | BR-98-elton9-ch04-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 4 |
| section | 4.1 The Characteristics of the Opportunity Set under Risk (Determining the Average Outcome, A Measure of Dispersion) |
| page | ~42–47 (lines 2205–2855) |
| content_supported | Frequency function = listing of all outcomes + probabilities. **Expected value (mean):** if equally likely E(R)=ΣRij/M; general E(R)=ΣPij·Rij (Table 4.1: 12,9,6 each 1/3 → 9%). Two key properties: E(R1j+R2j)=R1+R2 (sum); E[C·R1j]=C·R1 (constant × return). **Variance** = average squared deviation: equally likely σi²=Σ(Rij−Ri)²/M (Table 4.3 asset 1: deviations 6,0,−6 → 36,0,36 → σ²=24); general σi²=ΣPij(Rij−Ri)²; **standard deviation** σi=√(σi²). Sample estimate uses M vs M−1 (M−1 unbiased but inefficient; book uses M). **Downside-risk measures:** **semivariance** = average of squared deviations *below the mean* (asset 1 example: only return 3 is 6 below mean → 36/3 = 12); **lower partial moments** (generalized, relative to risk-free or zero benchmark); **value at risk (VaR)** = least expected loss at a probability (e.g. if 5% of outcomes below −30%, VaR=−30%). When return distribution is symmetric, ordering in mean-variance space = ordering in mean-semivariance space → variance is an appropriate downside measure (true for well-diversified equity portfolios). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-027 (expected value/mean), ELT-028 (variance & standard deviation), ELT-029 (semivariance & lower partial moments), ELT-030 (value at risk) |
| linked_test | none-yet |
| source_file | `BR-98-elton9-ch04-06.md` |

---

## BR-98-elton9-ch04-002 — Portfolio Mean, Variance, Covariance, and Correlation

| Field | Value |
|-------|-------|
| evidence_id | BR-98-elton9-ch04-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 4 |
| section | 4.2 Characteristics of Portfolios in General |
| page | ~47–53 (lines 2857–4004) |
| content_supported | **Portfolio return** = weighted average: RPj=ΣXi·Rij; **expected portfolio return** RP=ΣXi·Ri. **Variance of two-asset portfolio:** σP² = X1²σ1² + X2²σ2² + 2X1X2σ12, where **covariance** σ12 = E[(R1j−R1)(R2j−R2)] = expected product of the two deviations. Covariance is like variance but is a product of two *different* deviations, can be positive or negative: large positive when good outcomes of both assets occur together and bad outcomes together (large positive deviations × large positive + large negative × large negative); negative when good outcomes of one asset pair with bad outcomes of the other (assets 2 & 3). **Covariance measures how returns move together** (positive = same direction, negative = opposite, ~zero = unrelated). **Correlation coefficient** ρik = σik/(σi·σk) — covariance scaled to range −1..+1. Example (Table 4.5, 2011): Microsoft/Dell ρ=0.24, Microsoft/GE 0.39, Dell/GE 0.30; 50% Dell + 50% GE had higher return than GE but lower risk. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-031 (portfolio return & expected return), ELT-032 (covariance), ELT-033 (correlation coefficient), ELT-034 (two-asset portfolio variance) |
| linked_test | none-yet |
| source_file | `BR-98-elton9-ch04-06.md` |

---

## BR-98-elton9-ch04-003 — N-Asset Portfolio Variance and Diversification

| Field | Value |
|-------|-------|
| evidence_id | BR-98-elton9-ch04-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 4 |
| section | 4.3 The Variance of a Portfolio of Assets; 4.4 Diversification; 4.5 Two Concluding Examples |
| page | ~53–61 (lines 4005–5449) |
| content_supported | **N-asset portfolio variance:** σP² = Σi Σj Xi Xj σij (double sum of all variances & covariances). **Equal-weight case:** σP² = (1/N)σ̄² + ((N−1)/N)σ̄ij, equivalently σP² = (1/N)(σ̄² − σ̄ij) + σ̄ij. As N→∞ the first (individual-variance) term → 0, so **portfolio variance approaches the average covariance σ̄ij**. Therefore **individual/security risk is diversifiable, but the covariance contribution (market risk) cannot be diversified away**. **Table 4.8 (NYSE monthly):** average variance 46.619, average covariance 7.058 → portfolio variance declines toward 7.058 as N grows (1 security 46.619 → ∞ 7.058). **Table 4.9 (1975):** % of individual-security risk eliminable by diversification — US 73%, UK 65.5%, France 67.3%, Germany 56.2%, Italy 60%, Belgium 80%, Switzerland 56%, Netherlands 76.1%, international stocks 89.3% (lower average covariance relative to variance → more diversifiable). **Asset-allocation examples:** stock/bond (Table 4.10: 100% stocks 11.8%/20.3%; 100% bonds 6.4%/8.4%; intermediate 50/50 → 9.1%/10.98%); domestic/international stocks (Table 4.11). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-035 (N-asset portfolio variance), ELT-036 (diversification & market vs diversifiable risk), ELT-037 (asset allocation) |
| linked_test | none-yet |
| source_file | `BR-98-elton9-ch04-06.md` |

---

## BR-98-elton9-ch05-001 — Two-Asset Portfolio Risk Under Alternative Correlations

| Field | Value |
|-------|-------|
| evidence_id | BR-98-elton9-ch05-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 5 |
| section | 5.1–5.2 Delineating Efficient Portfolios (Two-Security Case: Perfect Positive, Perfect Negative, Imperfect Correlation) |
| page | ~67–74 (lines 6373–7092) |
| content_supported | Example: Colonel Motors (E(R)=14%, σ=6%) & Separated Edison (E(R)=8%, σ=3%). **Case ρ=+1 (perfect positive correlation):** σP = Xcσc + (1−Xc)σs; both risk and return are linear combinations → all portfolios lie on a **straight line** connecting the two assets in E(R)–σ space (e.g. R_P = 2 + 2σP); **no risk reduction** from diversification. **Case ρ=−1 (perfect negative correlation):** σP = |Xcσc − (1−Xc)σs| (two straight lines); a **zero-risk portfolio** exists at Xc = σs/(σc+σs) = 3/(3+6) = 1/3 (positive investment in both assets). **General −1<ρ<1:** σP² = Xc²σc² + (1−Xc)²σs² + 2Xc(1−Xc)ρσcσs → **concave curve** in E(R)–σ space; any 0<Xc<1 has σP < σP(ρ=+1) → risk always smaller than perfect-positive case; combinations can have **less risk than either asset alone** (powerful result of diversification). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-038 (two-asset risk vs correlation), ELT-039 (perfect correlation cases), ELT-040 (zero-risk portfolio), ELT-041 (diversification benefit) |
| linked_test | none-yet |
| source_file | `BR-98-elton9-ch04-06.md` |

---

## BR-98-elton9-ch05-002 — Efficient Frontier, Riskless Lending/Borrowing, and the Separation Theorem

| Field | Value |
|-------|-------|
| evidence_id | BR-98-elton9-ch05-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 5 |
| section | 5.3 Efficient Frontier (No Short Sales); 5.4 Short Sales Allowed; 5.5 Riskless Lending and Borrowing (Separation Theorem) |
| page | ~74–85 (lines 8079–8641) |
| content_supported | **Efficient set** = portfolios on/above the **global minimum variance portfolio** (only portfolios offering higher return for same risk are relevant); the efficient frontier is a **concave** function (combinations of two portfolios concave). **No short sales:** efficient frontier is the concave upper portion starting at the minimum-variance portfolio. **Short sales allowed:** efficient set still starts at min-variance portfolio but has **no finite upper bound** (Merton 1972: efficient set = upper half of a hyperbola). **Riskless lending/borrowing at rate RF** (σF=0): combining riskless asset with risky portfolio A → straight line **RC = RF + [(RA−RF)/σA]·σC** (intercept RF, slope (RA−RF)/σA, passes through (σA, RA)). To maximize, rotate the line from RF counter-clockwise until it is **tangent to the efficient frontier at portfolio G** — G has the maximum slope (RA−RF)/σA. **All investors hold the same risky portfolio G** (only differ in how much they lend/borrow at RF: risk-averse hold RF–G segment, risk-tolerant borrow to hold beyond G). **Separation theorem:** the optimal composition of risky assets can be determined without knowing the investor's preferences. **Restricted cases:** lend-only (efficient frontier RF–G–H); different borrowing/lending rates (RF–G–H–I; if rates close, single-rate approximation adequate). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-042 (efficient frontier/minimum variance), ELT-043 (efficient set with short sales), ELT-044 (riskless lending/borrowing & capital market line), ELT-045 (separation theorem), ELT-046 (restricted lending/borrowing) |
| linked_test | none-yet |
| source_file | `BR-98-elton9-ch04-06.md` |

---

## BR-98-elton9-ch06-001 — Calculating the Efficient Frontier: The Z-Matrix Method

| Field | Value |
|-------|-------|
| evidence_id | BR-98-elton9-ch06-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 6 |
| section | 6.1 Techniques for Calculating the Efficient Frontier (Riskless Lending and Borrowing, Short Sales Allowed) |
| page | ~97–101 (lines 9669–10199) |
| content_supported | **Optimization problem:** maximize the slope of the capital market line θ = (RP − RF)/σP² subject to ΣXi = 1 (homogeneous of degree zero, so unconstrained solution works). Write RF = Σ Xi·RF; the objective becomes Σ Xi(Ri−RF) / [ΣXi²σi² + ΣΣ XiXj σij]. First-order conditions ∂θ/∂Xi = 0 → system **Ri − RF = Σk Zk·σik** (Eq 6.1), where **Zk = λ·Xk** (proportional to optimum fractions). Solve the N linear equations (N unknowns Zk); then **Xk = Zk / Σ Zi** (scale to sum to 1). **Worked example (3 securities):** Colonel Motors (14%, σ6%), Separated Edison (8%, σ3%), Unique Oil (20%, σ15%); ρ(C,S)=0.5, ρ(C,O)=0.2, ρ(S,O)=0.4, RF=5% → solution Z1=14/63, Z2=1/63, Z3=3/63 → X1=14/18, X2=1/18, X3=3/18; portfolio E(R)=14⅔%; σP²=33 5/6; efficient set = straight line from RF with slope 1.66 (the optimum risky portfolio). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-047 (efficient-frontier optimization objective), ELT-048 (Z-matrix solution method), ELT-049 (tangency portfolio computation) |
| linked_test | none-yet |
| source_file | `BR-98-elton9-ch04-06.md` |

---

## BR-98-elton9-ch06-002 — Quadratic Programming and Tracing the Efficient Frontier

| Field | Value |
|-------|-------|
| evidence_id | BR-98-elton9-ch06-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 6 |
| section | 6.2 Short Sales Allowed / No Riskless; 6.3 Riskless with Short Sales Not Allowed; 6.4 No Short Selling and No Riskless |
| page | ~100–102 (lines 10200–10288+) |
| content_supported | **No riskless + short sales allowed:** trace the efficient frontier by repeatedly assuming different riskless rates RF, solving for the tangency (optimum) portfolio each time; because optimal Xk is a **linear function of RF**, identifying the optimum for any two arbitrary RF values is sufficient to trace the entire (curved) frontier (combination of two portfolios). **Riskless + short sales NOT allowed:** maximize θ=(RP−RF)/σP subject to ΣXi=1 and **Xi≥0** (inequality) → **quadratic programming** (constraints linear, but objective σP² contains Xi² and XiXj cross-products → quadratic). **No short selling and no riskless:** minimize σP² subject to E(RP)=target, ΣXi=1, Xi≥0 → again quadratic programming (one point on frontier per target return). Standard computer packages solve these QP problems. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-050 (tracing frontier via two portfolios), ELT-051 (quadratic programming with no-short-sale constraint), ELT-052 (min-variance for target return) |
| linked_test | none-yet |
| source_file | `BR-98-elton9-ch04-06.md` |

---

## Chapter Summary

Part 2 Section 1 develops mean-variance portfolio theory. **Chapter 4** formalizes the opportunity set under risk: a frequency function needs a measure of central tendency (**expected value** E(R)=ΣPij·Rij) and dispersion (**variance** σ²=ΣPij(Rij−Ri)², **standard deviation**; downside measures semivariance, lower partial moments, VaR). Portfolio return is the weighted average RP=ΣXi·Rij, E(RP)=ΣXi·Ri; the two-asset portfolio variance σP²=X1²σ1²+X2²σ2²+2X1X2σ12 introduces **covariance** σ12 and **correlation** ρ=σ12/(σ1σ2). For N assets, σP²=ΣΣXiXjσij, and equal-weight σP²=(1/N)(σ̄²−σ̄ij)+σ̄ij → as N→∞ variance approaches the **average covariance**: individual risk is diversifiable, market (covariance) risk is not. **Chapter 5** delineates efficient portfolios: with ρ=+1 the two-asset risk-return set is a straight line (no diversification); with ρ=−1 a zero-risk portfolio exists (Xc=σs/(σc+σs)); with −1<ρ<1 the set is a concave curve with risk below the perfect-positive case. The **efficient frontier** is the upper (concave) portion above the global minimum-variance portfolio; short sales make it unbounded; with a riskless asset, all combinations of RF and a risky portfolio lie on a straight line, and the optimum is the **tangency portfolio G** that maximizes the slope (RA−RF)/σA — all investors hold G (the **separation theorem**). **Chapter 6** gives computational techniques: the **Z-matrix method** (Zk=λXk; solve Ri−RF=ΣZkσik, then Xk=Zk/ΣZi; worked 3-security example), and **quadratic programming** for the no-short-sale cases (maximize slope or minimize variance subject to Xi≥0). The frontier can be traced with two tangency portfolios because optimal weights are linear in RF.

**Related evidence:** BR-97-elton9-ch01-03 (Elton Ch1-3 foundations — predecessor); BR-02-elton9-SemiVar-001 (Elton Ch4 semivariance, existing); BR-02-elton9-Sharpe-001 (Ch26 Sharpe — same ratio concept); CON-001 Efficient Frontier, CON-079 Portfolio Theory, CON-021 Sharpe, CON-014 Covariance (concept registry); Bodie Ch7 (BR-12/concepts) Markowitz portfolio theory; Pike Ch9 (BR-54) portfolio theory.