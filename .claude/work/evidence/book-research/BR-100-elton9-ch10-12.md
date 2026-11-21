# BR-100-elton9-ch10-12 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 10–12

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~23903–30068 (pages ~206–300; Part 2 Portfolio Analysis, Section 1 concludes). Ch10 @23903, Ch11 @24683, Ch12 @27167.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-100-elton9-ch10-001 — Estimating Expected Returns (Asset Classes)

| Field | Value |
|-------|-------|
| evidence_id | BR-100-elton9-ch10-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 10 |
| section | 10.1 Market Timing or Dynamic Asset Allocation; 10.2 Estimating Expected Returns (History/Equity Risk Premium, Bayesian Models, Time Variation); 10.3 The Recovery Theorem |
| page | ~206–212 (lines 23903–24200) |
| content_supported | **Three-step expected-return estimation:** (1) normal return for asset category, (2) expected deviation from normal next period, (3) manager's expected deviation from category average. **Market timing (dynamic asset allocation):** evidence weak that managers can time (Comer 2006; Henriksson & Merton 1981; Treynor & Mazuy 1966); a timing decision is a single forecast with large error → high risk & years to evaluate; most administrators set fixed target weights with small deviations. **Historical approach:** Ibbotson/Sinquefield (1926–present); **equity premium** (large stocks − T-bills) ≈ 8.29% (1926–2011; Table 10.1 spread to 2011 = 8.2%); forward-looking expected return = current T-bill yield + equity premium. **Long history:** Goetzmann, Ibbotson & Peng (2001) 1815–1925 ≈ 3.8% over government bonds; Dimson, Marsh & Staunton (2002) — positive equity premium internationally is the rule. **Bayesian/estimation risk:** Klein & Bawa (1976) — unknown expected return adds risk → more conservative portfolios; James-Stein shrinkage (Jorion 1986); 1/N naive diversification (Brown 1976; DeMiguel, Garlappi & Uppal 2009) performs well out-of-sample. **Black-Litterman (1992):** use CAPM equilibrium (world wealth portfolio weights) as prior, then update with views — reduces estimation risk. **Time variation:** mean reversion & dividend yield as predictors (mixed; Ang & Bekaert 2007 short-horizon only). **Ross Recovery Theorem (2011):** recover market-implied probabilities from option/derivative prices via stochastic discount factors (an eigenvalue problem), yielding forward-looking expected returns. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-069 (3-step expected-return estimation), ELT-070 (market timing/dynamic asset allocation), ELT-071 (equity risk premium), ELT-072 (Bayesian estimation risk/shrinkage), ELT-073 (Black-Litterman prior), ELT-074 (Ross Recovery Theorem) |
| linked_test | none-yet |
| source_file | `BR-100-elton9-ch10-12.md` |

---

## BR-100-elton9-ch10-002 — Forecasting Individual Security Returns & Discrete Data

| Field | Value |
|-------|-------|
| evidence_id | BR-100-elton9-ch10-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 10 |
| section | 10.4 Forecasting Individual Security Returns; 10.5 Portfolio Analysis with Discrete Data |
| page | ~212–215 (lines 24200–24315) |
| content_supported | **Analyst forecasts** tend to be too optimistic and too dispersed (too high mean, too much dispersion) yet have information content — "nuggets of gold in a large pile of rock"; used directly in an optimizer they yield extreme, concentrated, high-risk portfolios. **Diversification serves three purposes:** (1) lower risk vs concentrated portfolios; (2) uncorrelated errors average out; (3) reduces weight on any single extreme estimate. **Adjustment techniques:** (a) simple mean-shrinkage (lower all forecasts by the mean bias e.g. 4%, then move each 50% toward the mean — preserves rank order); (b) if an equilibrium model holds, adjust toward the equilibrium expected return (CAPM security market line): define **alpha (α)** = analyst expected return − CAPM expected return; lower positive α and raise negative α (e.g. halve all alphas) → more diversified portfolio, preserves sign & rank of alphas. **Discrete data (rankings: strong buy / buy / hold / sell / strong sell):** (a) build an **index fund** from the top group matching factor sensitivities with minimal residual risk (behaves like market if rankings uninformative, enhanced-return index if informative); (b) build a **minimum-risk portfolio** from top group (quadratic programming) when all in group assigned equal expected return; (c) if groups formed by expected return only, hold groups with excess return > RF in proportion to their excess return (X1/X2=(R1−RF)/(R2−RF)); (d) if ranked by excess return to beta, hold the first group in entirety with weights inversely related to residual risk. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-075 (analyst forecast adjustment — mean & CAPM/alpha), ELT-076 (diversification for forecast noise), ELT-077 (discrete ranking portfolio construction), ELT-078 (group-proportion allocation) |
| linked_test | none-yet |
| source_file | `BR-100-elton9-ch10-12.md` |

---

## BR-100-elton9-ch11-001 — Choosing Directly, Expected Utility, and Risk Tolerance

| Field | Value |
|-------|-------|
| evidence_id | BR-100-elton9-ch11-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 11 |
| section | 11.1 Choosing Directly; 11.2 An Introduction to Preference Functions; 11.3 Risk Tolerance Functions |
| page | ~220–226 (lines 24579–25450) |
| content_supported | **Choosing directly:** investors think in terms of outcome likelihoods, not E(R)/σ; e.g. compare probability of negative return (portfolio 1: mean 7%, 0.7σ below zero → 31% chance negative; portfolio 2: mean 8.5%, 15% σ → 24% chance negative). **Expected utility theorem:** weight each outcome by a **utility function U(W)** and maximize expected utility E[U]=ΣP(W)·U(W) (hockey standings analogy: wins/ties/losses weights). Example U(W)=4W−0.1W² (utility of 20=40, 18=39.6, 14=36.4); investor picks highest E[U] (investment A, 36.3). Utility functions embody risk aversion (prefer more to less; prefer certain to gamble). **Risk tolerance function:** any mean-variance utility can be written as maximize **R̄ − σ²/T**, where **T = risk tolerance** (higher T = more risk-tolerant, higher-risk portfolio). With riskless lending/borrowing, optimal fraction in the tangency portfolio XT is obtained by maximizing this function (example: T=100 → investment 2; T=150 → investment 3). Risk tolerance is a single number → easier to elicit than a full utility function. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-079 (choosing directly — probability of loss), ELT-080 (expected utility theorem), ELT-081 (risk tolerance function T), ELT-082 (optimal tangency allocation from T) |
| linked_test | none-yet |
| source_file | `BR-100-elton9-ch10-12.md` |

---

## BR-100-elton9-ch11-002 — Safety-First Portfolio Criteria

| Field | Value |
|-------|-------|
| evidence_id | BR-100-elton9-ch11-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 11 |
| section | 11.4 Safety First (Roy, Kataoka, Telser) |
| page | ~226–236 (lines 25527–25803) |
| content_supported | **Safety-first** = alternative to expected utility focusing on the probability of failing to reach a threshold return RL. **Roy's criterion:** maximize K = (R̄ − RL)/σ — the number of standard deviations RL lies below the mean; minimizing P(R < RL). Lines of constant preference K1<K2<K3<K4 in mean-σ space; with normal returns this is the Sharpe-like safety-first ratio (replace RL by RF → Sharpe). **Kataoka's criterion:** maximize RL subject to P(R < RL) ≤ α (maximize the guaranteed floor return for a given disaster probability). **Telser's criterion:** maximize expected return R̄ subject to P(R < RL) ≤ α (maximize return subject to a floor/downside constraint). These criteria were proposed as appealing descriptions of investor behavior and coincide with expected-utility rankings under specific conditions. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-083 (safety-first — Roy criterion), ELT-084 (Kataoka criterion), ELT-085 (Telser criterion), ELT-086 (downside/floor constraint) |
| linked_test | none-yet |
| source_file | `BR-100-elton9-ch10-12.md` |

---

## BR-100-elton9-ch12-001 — International Diversification: Foreign Returns, Risk & Market Integration

| Field | Value |
|-------|-------|
| evidence_id | BR-100-elton9-ch12-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 12 |
| section | 12.1 Historical Background; 12.2 Calculating the Return on Foreign Investments; 12.3 The Risk of Foreign Securities; 12.4 Market Integration |
| page | ~256–268 (lines 27167–27710) |
| content_supported | **International diversification rationale (Lowenfeld 1907):** stocks within a country move together, across countries much less → cross-border diversification lowers risk. **Foreign return calculation:** R_US ≈ R_home + R_x (exchange return), cross-product term small; E(R_US) ≈ R̄_H + R̄_x; σ_US < σ_H + σ_x because exchange & home returns have low/negative correlation and sqrt-of-sum-of-squares < sum (e.g. German shares +12.5% but euro −20% → US investor loses). **Risk of foreign securities (Table 12.2, 2002–2011):** domestic risk, exchange risk, total risk (e.g. Japan 18.13/9.13/17.16; UK 15.74/11.03/18.32; US 16.19/0/16.19) — total risk in USD much less than domestic+exchange sum. **Correlation (Table 12.1):** avg 0.75 in 2002–2011 (elevated by 2007–08 crash; historically <0.50); in crashes correlation rises → international diversification benefit reduced/eliminated. **Market integration vs segmentation:** law of one price — integrated markets price identical claims equally; Royal Dutch/Shell share pairs deviated from parity up to 40% (1980s), ~5% (mid-1990s) → evidence of segmentation & local market factors. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-087 (international diversification rationale), ELT-088 (foreign return with exchange rate), ELT-089 (domestic vs exchange vs total risk), ELT-090 (cross-country correlation), ELT-091 (market integration/law of one price) |
| linked_test | none-yet |
| source_file | `BR-100-elton9-ch10-12.md` |

---

## BR-100-elton9-ch12-002 — Returns & Magnitude of International Diversification Benefits

| Field | Value |
|-------|-------|
| evidence_id | BR-100-elton9-ch12-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 12 |
| section | 12.5 Returns from International Diversification; 12.6 Diversification Benefits (Barriers, Industry vs Country) |
| page | ~268–280 (lines 27710–28200) |
| content_supported | **Returns (Table 12.3, 2002–2011):** in USD every country's return exceeded the U.S. market → internationally diversified portfolios outperformed (advantage of larger average returns). **Risk-reduction magnitude:** an equally-weighted portfolio of 45 country indexes achieved ≈50% risk reduction vs the home country even with high correlations; risk reduction depends on (a) average covariance of markets and (b) number of markets N (recall σp²=(1/N)(σ̄²−σ̄ij)+σ̄ij). **Globalization is two-edged:** falling barriers raise N (more markets) but also raise average covariance (integration) → reduced marginal benefit; greatest benefit is in the least-accessible markets (Quinn & Voth 2008; Bekaert & Harvey 2000). **Industry vs country (Roll 1992; Heston & Rouwenhorst 1994):** decomposing index returns into industry & country effects, diversifying across countries *within* an industry beats diversifying across industries *within* one country — country/institutional effects dominate. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-092 (international returns 2002–2011), ELT-093 (magnitude of risk reduction / 45-country 50%), ELT-094 (integration vs benefit — liberalization trade-off), ELT-095 (industry vs country diversification) |
| linked_test | none-yet |
| source_file | `BR-100-elton9-ch10-12.md` |

---

## Chapter Summary

Section 1 of Part 2 concludes with input estimation, portfolio selection, and international diversification. **Chapter 10 (Estimating Expected Returns):** a three-step procedure (normal return, deviation from normal, manager deviation); market timing has weak support and high risk so most use fixed targets; historical equity premium ≈8.29% (1926–2011), with long-run (1815+) evidence; estimation risk (Bayesian/James-Stein shrinkage, Black-Litterman CAPM prior, 1/N naive diversification) is handled to avoid extreme portfolios; the Ross Recovery Theorem extracts forward-looking probabilities from option prices. Analyst forecasts (optimistic/dispersed) are adjusted toward the mean or toward the CAPM equilibrium (alpha shrinkage), and discrete buy/sell rankings are turned into index-fund or min-risk portfolios. **Chapter 11 (How to Select Among Portfolios):** choosing directly (probability of loss), the expected utility theorem (maximize E[U]), risk-tolerance functions (maximize R̄−σ²/T → optimal tangency weight), and safety-first criteria (Roy's (R̄−RL)/σ, Kataoka's max RL s.t. P(R<RL)≤α, Telser's max R̄ s.t. P(R<RL)≤α). **Chapter 12 (International Diversification):** foreign returns = home return + exchange return (R_US≈R_H+R_x); total risk in USD is well below domestic+exchange because of low correlation; cross-country correlations (avg 0.75 in 2002–2011, historically lower) drive diversification benefits; market integration (law of one price) determines correlation; a 45-country portfolio cuts risk ≈50%, with country effects dominating industry effects, and liberalization raising both the number of markets and their covariance.

**Related evidence:** BR-99-elton9-ch07-09 (Ch7-9 index models & selection — predecessor); BR-98-elton9-ch04-06 (Ch4-6 mean-variance); BR-97-elton9-ch01-03 (Ch1-3 foundations); CON-001 Efficient Frontier, CON-150 Treynor-Black & Black-Litterman, CON-151 IPS/TDRF, CON-178 Diversification, CON-138 Intl div, CON-056 Prospect theory (concept registry); Bodie Ch25 (BR-81 intl diversification); Pike Ch21 (BR-87 currency risk); Ross Ch31 (BR-94 intl corp fin).