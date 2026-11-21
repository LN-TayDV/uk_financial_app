# BR-101-elton9-ch14-15 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 14–15

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~31661–35177 (pages ~311–363; Part 3 Models of Equilibrium in the Capital Markets). Ch14 @31661, Ch15 @33411.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-101-elton9-ch14-001 — No Riskless Lending or Borrowing (Zero-Beta CAPM)

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch14-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 14 |
| section | 14.1 No Riskless Lending/Borrowing (zero-beta CAPM) |
| page | ~311–318 (lines 31661–31941) |
| content_supported | **Zero-beta / two-factor CAPM:** with no riskless asset, all securities still plot on a straight line in expected-return–beta space; SML is pinned by the market portfolio (β=1) and the zero-beta portfolio → **E(Ri) = RZ + βi(RM − RZ)** (Eq 14.1). Rigorous derivation defines RF as the rate that would make investors hold the market portfolio; the minimum-variance zero-beta portfolio **Z** has RZ < RM and cannot be efficient (the min-variance combination of Z and M has higher return and lower variance). **Two mutual fund theorem** (Z and M); no investor holds only Z, and the aggregate holding of Z is exactly zero. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-096 (zero-beta CAPM), ELT-097 (two-factor SML), ELT-098 (min-variance zero-beta portfolio Z) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch14-002 — Riskless Lending Only; Differential Rates (Brennan 1971)

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch14-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 14 |
| section | 14.2 Riskless Lending Only; Differential Rates (Brennan 1971) |
| page | ~318–322 (lines 31943–32310) |
| content_supported | **Riskless lending but no borrowing:** efficient frontier = segment RFT + curve TMC; because M lies to the right of tangency T, **RZ > RF**; **three mutual fund theorem** (market portfolio M, minimum-variance zero-beta portfolio Z, and the riskless asset); T is a corner portfolio. Eq 14.5 describes only risky assets/portfolios (not combos with the riskless asset). **Brennan (1971) differential lending/borrowing rates:** lenders hold portfolio L, borrowers hold portfolio B, and the market portfolio must lie on the efficient frontier between L and B; the same SML (Eq 14.1 form) holds for all risky assets and portfolios of risky assets. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-099 (three mutual fund theorem), ELT-100 (differential borrowing/lending rates), ELT-101 (riskless-lending-only frontier) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch14-003 — Personal Taxes (Eq 14.6)

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch14-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 14 |
| section | 14.3 Personal Taxes (Eq 14.6) |
| page | ~322–324 (lines 32311–32359) |
| content_supported | **Posttax CAPM:** after-tax equilibrium return **E(Ri) = RF + βi(RM − RF) + θ·(di − dM)·(RF − RM)** (Eq 14.6), where θ is a positive tax factor (complex weighted average of investors' tax rates), di is the dividend yield of stock i, dM the market dividend yield. Because dividends are taxed more heavily than capital gains in the U.S., **expected return is an increasing function of dividend yield**. Equilibrium must be described in **three-dimensional (Ri, βi, di) space — a plane**, not a line. Optimal portfolios tilt toward stocks where the investor has a tax comparative advantage (tax-clientele effect; Elton-Gruber 1978). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-102 (posttax CAPM), ELT-103 (tax factor θ), ELT-104 (tax clientele effect) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch14-004 — Nonmarketable Assets; Heterogeneous Expectations; Non-Price-Taking

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch14-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 14 |
| section | 14.4–14.6 Nonmarketable Assets; Heterogeneous Exp.; Non-Price-Taking |
| page | ~324–328 (lines 32363–32649) |
| content_supported | **Nonmarketable assets (Mayers 1972):** human capital, social security, home; equilibrium retains the same linear form but with a lower market risk-return trade-off and a risk measure that depends on covariance with the total nonmarketable stock PH as well as the marketable stock PM; assets positively correlated with nonmarketable wealth carry higher risk; Mayers shows investors tilt away from stocks correlated with their nonmarketable assets; Brito (1977,78) derives a **three-mutual-fund** optimum; framework also addresses the **missing asset problem**. **Heterogeneous expectations:** equilibrium returns/covariances are complex wealth- and utility-weighted averages; Lintner (1969) with negative-exponential (CARA) utility preserves the Sharpe-Lintner CAPM (price of risk ∝ harmonic mean of risk-avoidance coefficients); Gonedes (1976) shows beta remains a sufficient risk measure with a linear relation. **Non-price-taking (Lindenberg 1976,79):** a price-affector holds less of the riskless asset (less risk-averse) → simple CAPM still holds but with a **lower market price of risk**; collective portfolio selection explains large institutions. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-105 (nonmarketable assets / human capital), ELT-106 (missing asset problem), ELT-107 (heterogeneous expectations), ELT-108 (non-price-taking / price affector) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch14-005 — Multiperiod / Multi-Beta / Consumption CAPM

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch14-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 14 |
| section | 14.7–14.9 Multiperiod / Multi-Beta / Consumption CAPM |
| page | ~327–330 (lines 32653–33035) |
| content_supported | **Multiperiod CAPM (Fama 1970; Elton-Gruber 1974,75):** three conditions reduce the multiperiod consumption/investment problem to single-period utility maximization — (1) tastes independent of future events, (2) consumption opportunities (goods/prices) known at the start, (3) one-period return distribution known & not state-dependent; the single-period CAPM (or zero-beta form) then applies to multiperiod investors. **Multi-beta / ICAPM (Merton 1973):** investors hedge multiple uncertainty sources (future labor income, consumption-good prices, investment opportunities); equilibrium prices a beta on each hedge portfolio → **E(Ri) = RF + Σj βi,j·λj**; the simplest form is the inflation model (market + inflation-hedge betas); the theory does not specify the influences or how to form the hedge portfolios (bridge to APT, Ch16). **Consumption CAPM (Breeden 1979; Rubinstein 1976; Cochrane 2001):** intertemporal allocation yields **1 = Et[(1 + Ri,t+j)·mt,j]** with **stochastic discount factor (pricing kernel)** mt,j = δ·U'(ct+j)/U'(ct); Et[m] = 1/(1+RF); beta pricing E(Ri) = RF + βi,m·λm; power utility gives the consumption-beta model; the SDF m is unobservable (measurement problems; Hansen-Singleton). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-109 (multiperiod CAPM), ELT-110 (multi-beta / Merton ICAPM), ELT-111 (consumption CAPM & stochastic discount factor) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch15-001 — Ex-Ante vs Ex-Post; Hypotheses; Black-Jensen-Scholes

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch15-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 15 |
| section | 15.1–15.2 Ex-Ante vs Ex-Post; Hypotheses; BJS |
| page | ~340–346 (lines 33441–33929) |
| content_supported | **Ex-ante vs ex-post:** CAPM is expectational (future β, E(RM), E(RZ)); tests substitute realized values via the market model Ri = αi + βiRm + ei with stable β; testing Eq 15.2/15.3 is a **simultaneous test of three hypotheses** (market model holds each period; CAPM holds each period; β stable). **CAPM hypotheses:** higher β → higher return; linear in β; no added return for nonmarket (residual) risk; fair game (deviations random, no exploitable profit); standard SML (intercept RF, slope RM−RF) vs two-factor (intercept RZ, slope RM−RZ). **Lintner/Douglas** early tests appear to violate the CAPM (significant positive residual-risk coefficient, too-high intercept). **Miller-Scholes (1972):** this is an **errors-in-variables** artifact — estimated β in the second pass biases the residual-variance coefficient. **Black-Jensen-Scholes (1972):** form 10 beta-sorted portfolios to reduce EIV; intercept αi = (RZ − RF)(1 − βi) is positive for β<1 and negative for β>1, supporting the **zero-beta** model. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-112 (CAPM test framework), ELT-113 (ex-ante vs ex-post / market model), ELT-114 (errors-in-variables / Black-Jensen-Scholes) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch15-002 — Fama-MacBeth & Extensions

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch15-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 15 |
| section | 15.2 (cont.) Fama-MacBeth & Extensions |
| page | ~346–352 (lines 33933–34293) |
| content_supported | **Fama-MacBeth (1973):** form 20 portfolios; monthly second-pass cross-sectional regressions (Eq 15.4) of γ0 + γ1β + γ2β² + γ3S²e over 1935–68; tests E(γ3)=0 (residual risk), E(γ2)=0 (non-linearity), E(γ1)=0 (price of risk); γ3 and γ2 are small and insignificant → residual risk & non-linearity not priced; **γ0 > RF and γ1 < (RM − RF)** → the zero-beta model is more consistent; residuals show no serial correlation (fair game). **Extensions:** Gibbons (1982) likelihood-ratio (SUR) test rejects both standard and zero-beta forms; Stambaugh (1982) Lagrange-multiplier test with an extended market supports zero-beta and rejects the standard form; Shanken (1982) derives an errors-in-variables adjustment (small: ≤0.035%/month); GMM (Hansen-Singleton 1982) is robust to non-normality; Jagannathan-Wang (1996) conditional CAPM (human capital, size/BM) — allowing γ to vary with the BAA−AAA spread makes market γ significant and the size effect drop out. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-115 (Fama-MacBeth two-pass regression), ELT-116 (Gibbons/Stambaugh tests), ELT-117 (conditional CAPM / Jagannathan-Wang) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch15-003 — Testing Alternative Forms (Posttax; Consumption)

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch15-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 15 |
| section | 15.3 Testing Alternative Forms (Posttax; Consumption) |
| page | ~352–356 (lines 34297–34433) |
| content_supported | **Posttax CAPM tests:** Black-Scholes (1974) find dividends do NOT affect the equilibrium relationship (pretax model more descriptive); Litzenberger-Ramaswamy (1979) find a **positive and statistically significant dividend term** (each $1 of dividends requires 23.6¢ extra return; 1936–77, ML, dividend-timing), and document a **clientele effect** (high-tax-bracket investors hold low-yield stocks; Elton-Gruber 1970). **Consumption CAPM tests (Breeden-Gibbons-Litzenberger 1989):** consumption-beta is analogous to the zero-beta model with consumption growth replacing RM; they construct the **MCP (matching/consumption) portfolio** with maximum correlation to consumption (13 industries + bonds, 1929–82, correlation 0.67 with the CRSP value-weighted index) and address four measurement problems (sampling, expenditures≠consumption, intervaling, pre-1958 quarterly). Hansen-Singleton (1982,83) convincingly **reject** the consumption CAPM; Lettau-Ludvigson (2001) condition on the consumption-wealth ratio to improve fit. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-118 (posttax dividend test), ELT-119 (consumption CAPM / MCP portfolio) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## BR-101-elton9-ch15-004 — Roll's Critique; Mean-Variance Efficiency Tests (T²); Conditional Alphas

| Field | Value |
|-------|-------|
| evidence_id | BR-101-elton9-ch15-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 15 |
| section | 15.4 Roll's Critique; MV-Efficiency Tests (T²); Conditional Alphas |
| page | ~356–359 (lines 34435–34939) |
| content_supported | **Roll (1977) critique:** if ANY ex-post mean-variance-efficient portfolio is used as the market proxy, the SML holds as a **tautology** — so such tests have **no power** as tests of mean-variance efficiency; the converse (finding linearity) is silent on efficiency. Shanken (1986) shows proxy fit depends on how close the proxy is to the true market. **Mean-variance efficiency tests:** MacBeth (1975) **T²** statistic (Hotelling's T² of the alphas) is proportional to the squared distance of the market from the efficiency frontier; Gibbons-Ross-Shanken (1989) express **T² = (SR²p − SR²m)** (difference of squared Sharpe ratios); GRS replicate Black-Jensen-Scholes and find no significant inefficiency for beta-sorted portfolios (SRp=0.227 vs CRSP-EW SRm=0.166), though size-sorted portfolios fail once January is included. **Conditional alphas:** Lewellen-Nagel (2006) show conditional CAPM alphas are large and significant, rejecting the conditional CAPM. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-120 (Roll critique / testability), ELT-121 (T² / GRS mean-variance efficiency test), ELT-122 (conditional alphas) |
| linked_test | none-yet |
| source_file | `BR-101-elton9-ch14-15.md` |

---

## Chapter Summary

**Chapter 14 (Nonstandard Forms of the CAPM):** The simple CAPM is remarkably robust. Removing the riskless asset yields the **zero-beta CAPM** (E(Ri)=RZ+βi(RM−RZ), two-factor, two mutual funds Z and M). Allowing riskless lending only raises the zero-beta return (RZ > RF) and yields a **three mutual fund theorem** (M, Z, riskless). Brennan (1971) differential borrowing/lending rates keep the same SML for risky assets. **Personal taxes** add a dividend-yield term → equilibrium is a plane in (Ri, βi, di) with a tax clientele effect. **Nonmarketable assets** (human capital, home) change the trade-off and the risk measure and frame the missing-asset problem. **Heterogeneous expectations** (Lintner CARA; Gonedes) and **non-price-taking** investors (Lindenberg) still yield a linear CAPM (with a lower price of risk). The **multiperiod CAPM** (Fama) reduces to single-period under three conditions; **Merton's multi-beta ICAPM** prices multiple uncertainty sources; the **consumption CAPM** (Breeden/Rubinstein/Cochrane) expresses pricing through the **stochastic discount factor** (1 = Et[(1+Ri)m]). **Chapter 15 (Empirical Tests):** Tests confront an expectational model with realized data. Sharpe-Cooper and others show higher β → higher return; Lintner/Douglas anomalies are an **errors-in-variables** artifact (Miller-Scholes); Black-Jensen-Scholes and Fama-MacBeth (using portfolios) show residual risk and non-linearity are not priced and the intercept exceeds RF (favoring the zero-beta model). Later work (Gibbons; Stambaugh; Shanken; GMM; Jagannathan-Wang conditional CAPM) refines the tests; posttax tests are mixed (Litzenberger-Ramaswamy find a significant dividend term) and the CCAPM is generally rejected. **Roll (1977)** shows any ex-post efficient proxy makes the SML a tautology; the **MacBeth T² / Gibbons-Ross-Shanken** statistic provides a direct mean-variance efficiency test.

**Related evidence:** BR-100-elton9-ch10-12 (expected returns, selection, intl); BR-102-elton9-ch16 (APT — next chapter); CON-001 Efficient Frontier, CON-045 CAPM beta, CON-150 Treynor-Black & Black-Litterman, CON-187 Equity Risk Premium (concept registry); Bodie Ch9 CAPM (BR-43), Ross Ch13 (BR-45), Pike Ch11 (BR-59).