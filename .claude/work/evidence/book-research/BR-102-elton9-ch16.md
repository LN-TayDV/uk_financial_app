# BR-102-elton9-ch16 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapter 16

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter body spans lines ~35187–36791 (pages ~364–407; Part 3 Models of Equilibrium in the Capital Markets). Ch16 @35187, Ch17 @37483.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-102-elton9-ch16-001 — APT Foundations: Law of One Price and the Linear Factor Return-Generating Process

| Field | Value |
|-------|-------|
| evidence_id | BR-102-elton9-ch16-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 16 |
| section | 16.1 APT—What Is It? (Simple Proof; Rigorous Proof) |
| page | ~364–369 (lines 35187–35653) |
| content_supported | Ross (1976, 1977) multifactor asset pricing based on the **law of one price** (identical items cannot sell at different prices); does **not** require CAPM's strong utility assumptions — only **homogeneous expectations** plus an assumed return-generating process. Returns are linearly related to a set of indexes: **R̃i = ai + Σj bij·Ĩj + ẽi** (Eq 16.1), with E(ei)=0, cov(ei,ej)=0 (residuals uncorrelated). This is exactly the **multi-index model of Ch8**; APT's contribution is deriving equilibrium from it. **Simple proof (two-index):** form a well-diversified portfolio so residual risk → 0 and only systematic risk matters → only bp1, bp2 (plus expected return) matter. Three points determine a plane; three portfolios A(15%,b1=1.0,b2=0.6), B(14%,0.5,1.0), C(10%,0.3,0.2) define a plane E(Rp)=7.75+5·bp1+3.75·bp2. Any portfolio off the plane (e.g. E: 15%, b1=0.6,b2=0.6) can be compared to an on-plane portfolio D (equal thirds of A,B,C → b1=0.6,b2=0.6, E(RD)=13%); buying E and shorting equal D yields **$2 riskless profit, zero net investment, zero factor risk** → arbitrage forces all assets onto the plane. **General APT equilibrium (Eq 16.3/16.4):** E(Ri) = λ0 + Σj λj·bij, a **J-dimensional hyperplane**; **λ0 = RF** (return of a zero-bij portfolio; RZ if no riskless asset) and **λj = Rj − RF** (excess return on a portfolio with bj=1 on index j and 0 elsewhere) = the **price of risk** for factor j. **Rigorous proof:** construct an arbitrage portfolio (zero net investment ΞXi=0, zero factor risk ΞXi·bi1=0 and ΞXi·bi2=0, ~zero residual risk); a no-investment, no-risk portfolio must have zero expected return; via the linear-algebra orthogonality theorem (a vector orthogonal to N−1 vectors ⇒ orthogonal to the Nth ⇒ Nth is a linear combination of the others), expected returns are a linear combination of ones, bi1, bi2 → the APT plane holds for all securities. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-123 (APT law of one price & linear factor return-generating process Eq 16.1), ELT-124 (arbitrage forces assets onto the pricing hyperplane — simple & rigorous proof), ELT-125 (APT equilibrium E(Ri)=RF+Σλj·bij; λj = factor price of risk) |
| linked_test | none-yet |
| source_file | `BR-102-elton9-ch16.md` |

---

## BR-102-elton9-ch16-002 — Estimating and Testing APT: Factor Analysis (Roll–Ross) and Alternative Approaches

| Field | Value |
|-------|-------|
| evidence_id | BR-102-elton9-ch16-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 16 |
| section | 16.2 Estimating and Testing APT (Simultaneous Determination; Specifying Attributes; Specifying Influences) |
| page | ~369–377 (lines 35657–36145) |
| content_supported | APT specifies a pricing *structure* but not which economic/firm characteristics matter — testing is hard. Return-generating Eq 16.6 (R̃it=ait+Σ bij·Ĩjt+ẽit) and pricing Eq 16.7 (E(Ri)=RF+Σλj·bij). bij = security's unique sensitivity/attribute; Ĩj = **factor** (affects many securities, source of covariance); λj = extra return for bearing factor j. Eq 16.6 mirrors CAPM first-pass; Eq 16.7 mirrors second-pass — but for CAPM the Ij is defined (market excess return), whereas APT theory leaves the Ijs **undefined**. Three implementation strategies: **(1) Simultaneous factor+attribute estimation (factor analysis)** — chooses Ijs and bijs minimizing residual covariance; factor loadings bij = sensitivity (like beta); repeat for 2,3,…,J factors, stop when the next factor explains a non-significant share of the covariance matrix (subjective threshold, e.g. 50% or 10%); then a Fama-MacBeth-style cross-sectional second pass gives average λj and variances. Problems: errors-in-variables (loadings estimated with error → significance only asymptotic); factor **signs are arbitrary** (bij and λj signs can flip); **scaling arbitrary** (double bij, halve λj); **factor order arbitrary** across samples. **(2) Specify attributes (characteristics)** a priori — bij = firm characteristics (dividend yield, market beta, size, bond beta, lagged alpha, sector dummies); estimate λj by cross-sectional regression (directly analogous to CAPM second pass). **(3) Specify the influences (Ijs)** — either (a) hypothesize **macroeconomic variables** (inflation, interest rate/term structure, risk premium, industrial production) and estimate bijs by regression, or (b) specify a set of **portfolios** as factors. Any method other than factor analysis makes the test a **joint test of APT and the chosen factors/characteristics**. A larger asset class can have a different (more-factor) APT than a smaller subset; APT is appropriate for describing relative prices of a set of interest without needing the whole market. APT generality is both strength (any multi-index model) and weakness (no guidance on the number/sign/size of factors). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-126 (APT estimation via factor analysis — loadings=factor sensitivities, subjective factor count), ELT-127 (specify firm attributes as factors → cross-sectional λj), ELT-128 (specify macro factors or portfolio factors → estimate bijs), ELT-129 (factor-analysis pitfalls: EIV, sign/scaling/order indeterminacy) |
| linked_test | none-yet |
| source_file | `BR-102-elton9-ch16.md` |

---

## BR-102-elton9-ch16-003 — Empirical Evidence: Roll–Ross Factor Analysis, Sharpe Characteristics, Chen–Roll–Ross Macro, Fama–French Portfolios

| Field | Value |
|-------|-------|
| evidence_id | BR-102-elton9-ch16-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 16 |
| section | 16.2 (cont.) Empirical implementations — Roll & Ross (1980); Sharpe (1982); Chen–Roll–Ross (1986); Burmeister–McElroy; Fama–French (1993) |
| page | ~371–380 (lines 35735–36181) |
| content_supported | **Roll–Ross (1980):** maximum-likelihood factor analysis on 42 groups of 30 stocks, daily data 7/3/1962–12/1972; in >38% of groups a 6th factor had <10% chance of explanatory power and in >3/4 a 5-factor model sufficed (50% criterion); second pass finds **≥3 factors significant, 4 unlikely** — more priced factors than a one-factor CAPM implies. (Japan: Elton–Gruber 1982/1988 — 5-factor APT beats CAPM; small stocks have smaller betas yet higher returns, breaking CAPM; APT near-universally used in Japan.) **Sharpe (1982) attributes:** characteristics = S&P beta, dividend yield, firm size (log equity), bond beta, lagged alpha, 8 sector dummies; monthly 2,197 stocks 1931–1979 (Table 16.1); each characteristic significant far more than the 5% chance rate (beta 58.3%, yield 39.5%, size 56.5%, bond beta 28.2%, alpha 43.5%); signs match theory (beta/yield +, size − as liquidity proxy, bond beta per interest sensitivity) → characteristics beyond market beta explain the cross-section. **Chen–Roll–Ross (1986) macro:** four unanticipated influences — (1) inflation, (2) term-structure (long−short rate spread), (3) risk premium (AAA−BAA spread / default premium), (4) industrial production; strong correlation with Roll-Ross statistical factors (fit and holdout); two-pass (estimate bijs by time-series, λj by monthly cross-section) finds macro variables significant; market beta **not** significant once macro sensitivities included. **Burmeister–McElroy:** 5-index model I1 default, I2 term premium, I3 deflation/unexpected inflation, I4 change in expected sales, I5 market residual; first four explain ~24% of S&P variance; bij1 negative, bij2 & bij5 positive; all five λj positive & significant; imposing a constant (zero-arbitrage) intercept causes no significant loss of explanatory power → supports APT. **Fama–French (1993):** portfolio factors — SMB (small−big), HML (high−low book-to-market), term spread (long govt − 1-mo T-bill), default spread (long corporate − long govt); converts size/B-M from characteristics into **return concepts** (bijs = sensitivity to the factor portfolio) so size enters both the return-generating and pricing equations; zero time-series intercepts → explains expected stock returns. FF becomes the **standard multifactor model** (data via Kenneth French library); equity work commonly uses 3 factors (Rm−Rf, SMB, HML), sometimes + momentum UMD (Jegadeesh–Titman; Carhart). Caveats: SMB/HML are built from the same spreads the model explains (near-tautology unless they also explain time series); Nagel (2012), Kogan–Tian (2012, 351 possible 3-factor models) argue FF factors are ad hoc; Lewellen–Nagel–Shanken (2010, Table 16.2) find FF compares favorably vs macro/consumption models on FF25 but all models lose power once industry portfolios are added (low GLS R²). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-130 (Roll-Ross factor-analytic APT — ≥3 priced factors), ELT-131 (Sharpe multi-attribute model — beta/yield/size/bond-beta/alpha/sector), ELT-132 (Chen-Roll-Ross macro factors — inflation/term/risk-premium/production), ELT-133 (Burmeister-McElroy 5-index APT; constant-intercept supports no-arbitrage), ELT-134 (Fama-French portfolio factors SMB/HML/UMD; critique) |
| linked_test | none-yet |
| source_file | `BR-102-elton9-ch16.md` |

---

## BR-102-elton9-ch16-004 — APT and CAPM Consistency

| Field | Value |
|-------|-------|
| evidence_id | BR-102-elton9-ch16-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 16 |
| section | 16.3 APT and CAPM |
| page | ~381–382 (lines 36191–36229) |
| content_supported | A multifactor APT (even with more than one priced factor) is **not necessarily inconsistent** with the Sharpe-Lintner-Mossin CAPM or its nonstandard forms. **Single-index case:** if R̃i=ai+bi·R̃m+ẽi (market index, riskless rate exists), the chapter's APT method yields the CAPM directly. **Multi-index case:** with R̃i=ai+Σ bij·Ĩj+ẽi (indexes span all covariance), the APT equilibrium is E(Ri)=RF+Σ λj·bij (Eq 16.9). Since λj is the excess return on a portfolio with bij=1 on index j and 0 elsewhere, if the CAPM holds then λj = bij·(Rm−RF) for each j. Substituting gives E(Ri) = RF + (Σ bij·bj,m)·(Rm−RF) = RF + bi·(Rm−RF), where **bi = Σj bij·bj,m** — i.e. the ordinary market beta. **So the multifactor APT with appropriately priced factors is fully consistent with the CAPM.** Practical consequence: finding (via Roll-Ross) that more than one λj is significantly non-zero is **not** sufficient to reject the CAPM — if the λj are not significantly different from λj·(Rm−RF), the results can be fully consistent with the SLM CAPM. It is possible for more than one index to explain return covariance while the CAPM still holds; the same logic extends to the nonstandard CAPMs of Ch14. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-135 (APT–CAPM consistency: multifactor APT reduces to CAPM with bi=Σ bij·bj,m; multiple significant λj ≠ CAPM rejection) |
| linked_test | none-yet |
| source_file | `BR-102-elton9-ch16.md` |

---

## BR-102-elton9-ch16-005 — Applications of Multi-Index/APT Models: Passive, Active, Risk-Neutral & Factor Investing

| Field | Value |
|-------|-------|
| evidence_id | BR-102-elton9-ch16-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 16 |
| section | 16.4 Multi-Index Models, APT, and Portfolio Management (passive, active); 16.5 Factor Investing |
| page | ~382–399 (lines 36239–36851) |
| content_supported | With zero-mean indexes, ai = E(Ri); pricing E(Ri)=RF+Σλj·bij (Eq 16.10); combine with the return-generating process to get Ri−RF = Σ bij·(Ij+λj) + ei (Eq 16.11). **Worked example (Burmeister-Roll-Ross-style, simplified):** 4 indexes — inflation (bI=0.37, λI=4.32), sales growth (bS=1.71, λS=1.49), oil (bO=0.00, λO=0 — unpriced), orthogonal S&P market (bM=1.00, λM=3.96). S&P expected excess return = 0.37·4.32 + 1.71·1.49 + 0 + 1.00·3.96 = **8.09%**; sales growth contributes 2.54% = 31.4%. A growth-stock portfolio (bI=.50,bS=2.75,bO=1.00,bM=1.30) → **11.41%** expected excess (higher because more factor risk); sales contribution 35.9%. **Cost of capital** = RF + APT excess return (e.g. growth stocks RF+11.41; Elton-Gruber-Mei 1994). **Passive management:** multi-index models build better-tracking index funds — match all factor betas (not just market beta) with minimum residual risk; fewer stocks ⇒ more benefit; crucial for small arbitrage baskets (25–50 names) for index futures/options; handles restricted universes (exclude tobacco/gambling) and required holdings (Japan business ties; tax/holding constraints). APT adds the **expected cost of deviating factor exposure**: e.g. moving inflation beta from 0.37 to 0 changes expected return by −λI·0.37 = −4.32·0.37 ≈ −1.60%; for an inflation-sensitive pension fund (COLA liabilities), accept lower inflation beta to hedge; for an **unpriced factor** (oil, λ=0), an investor with oil-linked outflows can take positive oil beta at **no expected-return cost** (a near-free lunch). **Active management:** multi-index models allow **factor bets** — raise exposure to an index you expect to beat the market (e.g. raise sales beta from 1.71 to 2.21 if sales forecast is 1% above market); APT gives the fair reward (0.5·1.49=0.745% extra expected return for the extra risk) vs the **excess risk-adjusted return** (0.5%) earned from superior forecasting. Used to find mispriced stocks: compare analyst forecast to APT-required return; in a 2-factor APT, plot in (b1,b2,return) space — above the plane = buy, below = sell (generalizes CAPM's above/below-the-line rule). **Long-short / risk-neutral strategy:** form L (long) and S (short) with matched factor betas (bLj=bSj ∀j) so N has zero factor risk → pure security-selection payoff (α); Burmeister-Roll-Ross (1991–92): S&P 11.57% (σ 18.08%) vs factor-neutral 30.04% (σ 6.26%) — optimistic (perfect foresight) but shows factor neutralization cuts risk and isolates selection. **Factor investing:** APT eq 16.7 as a framework for strategic factor allocation (take risk, not time factors) — scale bij on high-λ factors; require factors with positive premia representing pervasive, recognizable risks; canonical equity factors = market (Rm−Rf), SMB, HML, momentum MOM (Carhart 1997), all significantly positive 1927–2012; momentum fell hardest in 2008 while size/value were steadier → combining factors diversifies in distress. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-136 (APT applications Eq 16.10/16.11 — factor contribution decomposition & cost of capital), ELT-137 (passive management — multi-index index funds, tracking, restricted universes, factor-cost trade-offs), ELT-138 (active management — factor bets, mispricing detection, excess risk-adjusted return), ELT-139 (long-short / risk-neutral factor portfolios), ELT-140 (factor investing — strategic factor allocation, SMB/HML/MOM premia) |
| linked_test | none-yet |
| source_file | `BR-102-elton9-ch16.md` |

---

## Chapter Summary

**Chapter 16 (The Arbitrage Pricing Model / APT)** — the final of four equilibrium-model chapters. APT (Ross 1976, 1977) prices assets from **no-arbitrage** (law of one price) given any linear factor return-generating process R̃i=ai+Σ bij·Ĩj+ẽi (= the Ch8 multi-index model), needing only homogeneous expectations, not CAPM's utility assumptions. Simple and rigorous proofs show all assets must lie on a **pricing hyperplane** E(Ri)=λ0+Σλj·bij, with λ0=RF and λj the factor **price of risk** (Rj−RF); arbitrage profits (buy mispriced, short offsetting factor-matched portfolio) force convergence. **Testing/estimation** has three routes: (1) **factor analysis** (Roll–Ross 1980: maximize-likelihood loadings=factor sensitivities, subjective factor count, then Fama-MacBeth second pass — finds ≥3 priced factors; pitfalls: errors-in-variables, arbitrary sign/scale/order); (2) **specified firm attributes** (Sharpe 1982: beta, yield, size, bond beta, lagged alpha, sectors — all significant); (3) **specified influences** — macro (Chen–Roll–Ross 1986: inflation, term structure, risk premium, industrial production; market beta insignificant once macro included) or **portfolios** (Burmeister–McElroy 5-index; Fama–French 1993 SMB/HML + bond/term factors — the standard model, sometimes + momentum UMD, but criticized as ad hoc / near-tautological). **APT–CAPM consistency:** multifactor APT with λj=bj,m(Rm−RF) collapses to the CAPM (bi=Σ bij·bj,m), so multiple significant λj do **not** reject the CAPM. **Applications:** multi-index/APT models sharpen passive management (better index tracking, restricted universes, factor-cost trade-offs for hedging liabilities, near-free lunch on unpriced factors), active management (factor bets, mispricing screens, excess risk-adjusted return), long-short risk-neutral portfolios (pure selection alpha, factor risk removed — BRR 1991–92: 30.04%/6.26% vs S&P 11.57%/18.08%), and modern **factor investing** (strategic allocation to pervasive priced factors: market, size, value, momentum).

**Related evidence:** BR-101-elton9-ch14-15 (Ch14-15 nonstandard CAPM & empirical tests — immediate predecessor); BR-100-elton9-ch10-12 (estimation/utility/intl); BR-99-elton9-ch07-09 (Ch7-9 index & selection — multi-index models); BR-02-elton9-* (existing Ch13/16 records); CON-001 Efficient Frontier, CON-177 Covariance & Correlation (concept registry); Ross "Return, Risk, and Arbitrage" 1977; Fama-French 1992/1993; Chen-Roll-Ross 1986. Ch17 (Efficient Markets / behavior of security prices) is the successor at line 37483.