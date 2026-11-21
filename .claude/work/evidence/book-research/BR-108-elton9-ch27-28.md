# BR-108-elton9-ch27-28 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 27–28

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~58181–59467 (pages ~700–729; Part 5 Evaluating the Investment Process). Ch27 @58181 (pp701–713), Ch28 @58897 (pp714–729). Index follows at line ~59479.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-108-elton9-ch27-001 — Evaluation of Security Analysis: Mean Squared Forecast Error

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch27-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 27 |
| section | Evaluation of Security Analysis; The Evaluation of Earnings Forecasts; Overall Forecast Accuracy (MSFE) |
| page | ~700–703 (lines 58181–58281) |
| content_supported | **Why evaluate analysts:** evidence is mixed — Elton-Gruber (1972) studied three institutions' 9-month-ahead EPS forecasts: one slightly worse than historical extrapolation, two slightly better, none significant at 10%; Brown-Rozeff (1978) found Value Line estimates beat extrapolation significantly. Conclusion: beating naive extrapolation is hard but possible; some can also beat consensus. Surprising that so few resources go to evaluating forecasts given their impact on stock selection. **Loss function:** ideally an explicit loss function maps error size to loss; most common assumption = quadratic loss → **mean squared forecast error (MSFE)**, MSFE = average of (Fi − Ai)², where Fi = forecast EPS for firm i and Ai = actual EPS. **Reformulation in changes:** with Pi = predicted change, Ri = realized change, Hi = earnings level when forecast made, MSFE is identical whether computed on predicted levels or predicted changes (the cross-term vanishes). Working with changes is convenient for error diagnosis. **Percentage-error alternative:** some researchers use percentage error; the correct choice depends on whether losses are a function of the absolute or percentage misestimate. Percentage errors are dominated by firms with very small earnings (small denominator makes any miss look severe) and are undefined/ambiguous when earnings are zero or negative. **Data used throughout Ch27:** I/B/E/S consensus forecasts, all corporations with a December fiscal year followed by three or more analysts over a three-year period; most tables based on 1,242 consensus forecasts. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-260 (analyst forecast accuracy evidence base: Elton-Gruber 1972, Brown-Rozeff 1978), ELT-261 (MSFE as quadratic loss; level vs change formulation equivalence; percentage-error pitfalls) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch27-002 — Thiel's Inequality Coefficient (TIC) & Its Time Pattern

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch27-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 27 |
| section | Overall Forecast Accuracy: Thiel's Inequality Coefficient; Table 27.1 |
| page | ~702–703 (lines 58241–58281) |
| content_supported | **Scaling problem:** MSFE ranks techniques but has no natural interpretation, so Thiel (1964, 1966) proposed the **inequality coefficient (TIC)**: MSFE divided by the sum of squared realized changes in earnings. **Interpretation:** TIC = 0 ⇔ predicted change always equals realized change (perfect forecasting ability); TIC = 1 ⇔ predicted change always 0 (forecasts exactly as accurate as the naive "no change next period" model). TIC < 1 ⇒ forecaster beats the naive no-change model; TIC > 1 ⇒ worse than the most naive model. Thus TIC gives stand-alone evidence of skill before any cross-forecaster comparison. **Empirical pattern (Table 27.1, consensus forecasts, months before final forecast):** 11 mo = 0.75, 10 = 0.70, 9 = 0.62, 8 = 0.54, 7 = 0.49, 6 = 0.44, 5 = 0.41, 4 = 0.35, 3 = 0.28, 2 = 0.26, 1 = 0.20, 0 = 0.15. Accuracy improves monotonically as the horizon shortens — 11 months out, skill is only marginally better than naive; at the final forecast TIC = 0.15 indicates high accuracy. The decrease is extremely regular: **R² between TIC and time = 0.99**; Elton-Gruber-Gultekin (1981) show the same pattern in every year and on average. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-262 (TIC definition and 0/1 benchmarks), ELT-263 (TIC term structure over forecast horizon; R²=0.99 regularity) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch27-003 — Prediction Realization Diagram (Graphical Error Diagnosis)

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch27-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 27 |
| section | Diagnosis of Forecasting Errors: Graphical Analysis; Prediction Realization Diagram (Figures 27.1–27.3) |
| page | ~703–705 (lines 58283–58387) |
| content_supported | **PRD (Thiel 1964, 1966):** scatter of predicted change in earnings (Pi, vertical) against realized change (Ri, horizontal); the 45° line marks points where forecast = realization. Points **above** the 45° line = overestimate; **below** = underestimate. **Six regions:** **I** = correctly predicted an increase but **overestimated its size**; **II** = correctly predicted a decrease but **underestimated its size** (earnings overestimated); **III** = correctly predicted an increase but **underestimated its size**; **IV** = correctly predicted a decrease but **overestimated its size**; **V** = predicted an increase when earnings actually fell (wrong direction); **VI** = predicted a decrease when earnings actually rose (wrong direction). Regions I–IV = right direction, wrong magnitude (size error); V–VI = direction error. **Diagnostic patterns:** Figure 27.2 = a **consistently optimistic** forecaster — overestimates positive changes (I), underestimates the size of negative changes (II), and sometimes predicts increases when earnings fall (V). Figure 27.3 = the **overreactor** — excellent at direction, but estimates move ever further from the axis as the absolute size of the actual change grows (over-optimistic on large expected increases, over-pessimistic on large expected decreases). The PRD is a flexible framework for identifying systematic behavioral biases in a forecaster's error distribution. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-264 (PRD construction and six-region interpretation), ELT-265 (optimism and overreaction residual patterns) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch27-004 — Decomposing Forecast Error by Level of Aggregation

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch27-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 27 |
| section | Numerical Analysis: Error Decomposed by Level of Aggregation; Table 27.2 |
| page | ~705–707 (lines 58389–58569) |
| content_supported | **Three-way decomposition of MSFE:** (1) **economy component** = (mean predicted change − mean realized change)² — inability of all analysts collectively to forecast average earnings for the economy; (2) **industry component** = averaged squared difference between each firm's industry-mean forecast deviation (P̄a − P̄) and the corresponding realized industry deviation (R̄a − R̄) — failure to anticipate differential industry performance; (3) **company component** = averaged squared difference between each firm's deviation from its industry mean and the realized deviation — failure to differentiate individual companies within an industry. Dividing both sides by MSFE expresses each source as a fraction of total error. **Managerial use:** a large economy term ⇒ invest more in macro forecasting and force analysts to use it; a large industry term ⇒ invest in industry economics; a large company term ⇒ improve firm-specific discrimination after macro/industry errors are removed. The same decomposition can be applied per analyst (average performance of stocks followed vs. differentiation among them). **Empirical results (Table 27.2, consensus forecasts, percentage of MSFE):** economy 1.7% (Jan) rising to 3.0% (Sep) then 1.9% (Dec) — **never exceeds 3%**; industry **36.5% (Jan) declining continuously to 17.6% (Dec)**; company **61.8% → 80.5%**. Interpretation: total error shrinks through the year, but analysts' relative ability to forecast industry influences improves faster than their ability to forecast individual companies, so company-specific error becomes the dominant residual. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-266 (economy/industry/company MSFE decomposition and diagnostics), ELT-267 (Table 27.2 shares: economy ≤3%, industry 36.5→17.6%, company 61.8→80.5%) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch27-005 — Decomposing Error by Forecast Characteristics & the Consensus Benchmark

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch27-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 27 |
| section | Errors Decomposed by Forecast Characteristics; The Evaluation of Earnings Forecasts—Again (Consensus Benchmark) |
| page | ~706–708 (lines 58571–58605) |
| content_supported | **Characteristics decomposition (numeric analogue of the PRD):** MSFE = bias² + inefficiency + random error, where **bias** = (P̄ − R̄)² (average forecast systematically high or low), **inefficiency** = (1 − β)²σ²P with β = slope of regressing realized on predicted change (systematic over- or under-reaction), and the residual = random disturbance. **Beta interpretation:** β > 1 ⇒ forecasts are too high at high realized values and too low at low realized values (forecast spread too wide); β < 1 ⇒ analysts under-forecast high earnings and over-forecast low earnings (too timid / mean-reverting). **Empirical results for consensus estimates:** the overwhelming share of error is **random** — over 91% of MSFE in every month and over 94% in half the months; bias and inefficiency contribute very little; betas cluster near 1 and vary randomly, i.e. no systematic over-excitement or over-caution about firms with good prospects. **Consensus as the required benchmark:** absolute accuracy is unfair because some stocks/industries are inherently easier to forecast (utilities vs electronics). A good benchmark must (a) adjust for forecasting difficulty and (b) represent an absolute hurdle such that beating it can plausibly translate into superior selection. The **consensus forecast (Ch19)** satisfies both: its accuracy embeds the difficulty of the company/industry, and stock prices already incorporate it, so matching consensus cannot earn superior returns while beating it can. **Procedure:** compute the analyst's/institution's MSFE and all diagnostics over the same universe of corporations, then compare directly with the consensus MSFE and diagnostics; alternatively treat the consensus change as the "realization" and score individual forecasts against it. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-268 (bias/inefficiency/random decomposition; β interpretation; >91% random error), ELT-269 (consensus forecast as difficulty-adjusted, price-consistent benchmark) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch27-006 — Evaluating the Valuation Process (Outputs, Alpha, Portfolio Test)

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch27-006 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 27 |
| section | Evaluating the Valuation Process; Full Set of Outputs; Incomplete Information (Buy-Sell-Hold); Conclusion (Figure 27.4) |
| page | ~708–713 (lines 58607–58735) |
| content_supported | **Why evaluate the valuation process:** the output of valuation is the input to portfolio analysis — analysts can realistically deliver expected returns, betas, and possibly variances, but rarely direct correlations; betas may be subjectively adjusted fundamentals. **Three-step evaluation:** (1) does each output predict the future? (2) examined simply, does it correctly identify undervalued/overvalued stocks? (3) used optimally, does it produce good results? **Step 1:** substitute expected return for earnings change in the Ch27 machinery, with the stock's historical average return as the naive benchmark (in place of consensus earnings); beta estimates can be run through the same diagnostics. **Step 2:** plot expected return vs beta, build the *expected* security market line, measure each stock's distance above it = **expected alpha**; at period end compute realized return, realized SML and **actual alpha**; test whether expected alpha predicts actual alpha better than the naive model (all future alphas = 0). If yes, the valuation process carries information. **Step 3:** feed the outputs into the Ch6/Ch9 optimization rules, form the portfolio that would be optimal if inputs were correct, evaluate it with the previous chapter's techniques, and compare with a same-risk index fund. **Final comparison:** compare that "optimal-from-output" portfolio with the portfolio the institution actually holds — underperformance means the manager is not using available information; outperformance means the manager adds information beyond the valuation output. **Incomplete information (buy/sell/hold):** most firms compress a continuous recommendation into a 3-point (sometimes 5-point) scale, which discards information and can excuse its non-development. Best available test: as of a date, record recommendations, then plot next-period returns in return-beta space against the SML estimated from **all** stocks (not just the firm's coverage); compute each stock's vertical distance (alpha) and average within buy, hold, sell groups — the buy average should be positive, hold near zero, sell negative. Caveat: averaging within groups implicitly assumes **equal dollar amounts** in each buy and each sell, which is suboptimal even if ratings are perfect (ignores intra-group ranking); it is used only to detect whether the ratings carry information. **Conclusion:** decompose the investment process into stages — (a) are fundamental forecasts informative? (b) does the valuation output exploit them? (c) what does the portfolio manager add relative to a mechanically optimal portfolio? — because only stage-by-stage diagnosis reveals what a firm does well and poorly. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-270 (three-step valuation-process evaluation; expected vs actual alpha; optimal-portfolio and manager comparison), ELT-271 (buy-hold-sell incomplete-information test; equal-weight caveat) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch28-001 — Passive Management & Index Fund Construction

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch28-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 28 |
| section | Managing Stock Portfolios; Passive Management; Index Fund Construction & Performance |
| page | ~714–717 (lines 58897–59021) |
| content_supported | **Chapter frame:** four sections — stock management styles, bond management styles (bonds have product types stocks lack, plus finite lives and liquidity constraints), portfolios with liability streams, and the bond-stock mix; Figure 28.1 contrasts the "active" chain (analysts/economists → fundamental forecasts → valuation model + risk-forecasting procedure → return forecasts → portfolio optimization → active portfolio) with the "passive" chain (invisible hand → prices are right → equilibrium model → index fund → evaluation). **Definition adopted:** active vs passive is decided by **whether action is predicated on forecast data** — mechanical rules using only past data count as passive. **Scale:** by 2011 passive assets ≈ **13% of investment-company assets**; index funds replicate a well-defined index (S&P 500: buy each stock in index proportion, e.g. 4% IBM). **Justification:** the Sharpe-Lintner-Mossin CAPM if the S&P 500 proxies the market portfolio; more practically, index funds beat more than 50% of active managers, and a 2010 estimate put the S&P index ahead of **>70% of active managers over 20 years**. **Design trade-off:** accuracy of replication (**tracking error**) vs **transaction costs**; decisions include whether to omit the smallest-weight stocks, how to reinvest dividends, and how much cash to hold for withdrawals/inflows (more cash lowers costs but worsens tracking). **Three construction approaches:** (1) hold every stock in index proportion; (2) mathematically choose a limited number of stocks (e.g. 300) that best tracked the index historically (standard mathematical programming); (3) match a smaller set of stocks on prespecified characteristics (sector/industry/quality/size weights). Market-weight matching suits large-cap indexes (S&P 500); broad indexes (Wilshire 5000) match large caps exactly and apply (2) or (3) to the small-cap remainder — intuitively appealing because ~20% of stocks often exceeds half the index's market value. **Performance:** a priori index funds should lag (fees + transaction costs), but two factors help — S&P occasionally omitted small-stock dividends when computing index returns (understating the index), and index funds always tender into above-market merger/repurchase offers while some investors do not; hence some low-cost funds beat their index over long periods. No fund matches month-by-month or year-by-year: flows, dividends and index-composition changes move cash and incur costs; retail funds hold cash → betas slightly **below 1**, doing slightly better in down markets and worse in up markets; many nonetheless finish within **0.05% per quarter** of their index. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-272 (active vs passive definition by forecast dependence; Figure 28.1 process chains), ELT-273 (index fund construction approaches and tracking-error vs cost trade-off), ELT-274 (index fund performance anomalies; cash drag and beta below 1) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch28-002 — Nonstandard Index Funds & the Passive-Active Continuum

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch28-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 28 |
| section | Index Funds Based on Nonstandard Models (yield-tilted, anomaly-based, futures-based); Passive vs Active Demarcation |
| page | ~717–718 (lines 59023–59049) |
| content_supported | **Theory-based variants:** any equilibrium model can justify an index fund. The **Wells Fargo yield-tilted index fund** follows the post-tax equilibrium model (Ch14): attractiveness depends on portfolio dividend yield and the investor's relative tax rate, so high- (or low-) dividend-tilted funds appeal to different tax brackets; they were successful when capital gains and dividends were taxed differently and lost appeal once both are taxed at the same rate. Funds can likewise be built on other nonstandard CAPM/APT models (Ch14, Ch16) — e.g. differing sensitivities to inflation. **Anomaly-based variants:** Wilshire 5000 long-run outperformance vs S&P 500 helped justify broad indexing; the small-stock anomaly (Ch17) spawned low-capitalization funds (Wilshire 4500 = non-S&P 500; Frank Russell 2000 = excluding top 1,000); low-P/E passive portfolios rest on unexplained deviations from theory rather than on theory. **Futures-based variants:** holding T-bills plus index futures replicates direct index ownership (same risk-return position); if futures are systematically underpriced, T-bills + futures beats owning stocks; some funds always hold T-bills + futures, others switch between cash and futures to exploit temporary mispricing. **Continuum:** because such funds actively monitor cash-futures arbitrage, the passive/active line has blurred; the authors draw it at **whether forecasts enter decisions** — mechanical trading on past data = passive; forecasting anything and acting on it = active. Under this definition, technical/relative-strength, low-P/E and low-capitalization rules are all passive (contrary to industry convention), and index replication is only one form of passive management — the definition is not a quality judgment. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-275 (theory-, anomaly- and futures-based passive products), ELT-276 (passive/active continuum and forecast-based classification rule) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch28-003 — Active Stock Management Styles & the Costs of Active Management

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch28-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 28 |
| section | Active Management (market timing, sector selection/rotation, security selection); Passive vs Active Costs; International Diversification |
| page | ~718–720 (lines 59053–59137) |
| content_supported | **Setup:** choose a benchmark (assume S&P 500); the **neutral position** holds each stock at its index weight; any deviation is a bet based on a forecast. **Three style groups:** (1) **market timers** change portfolio **beta** according to market forecasts — via options/futures, swapping securities, or shifting into short-term bonds; far more common in bond than stock management; (2) **security selectors** bet that market weights are not optimal, overweighting undervalued and underweighting overvalued securities (most active stock managers); (3) **sector/industry selectors** (sector rotation) make positive/negative bets on sectors or industries, rotating overweights as forecasts change. **Sector classification is ambiguous**, unlike industry classification; four bases: broad industrial (industrial/financial/utility), major product (consumer/industrial goods/services), perceived characteristics (growth/cyclical/stable; also size, yield, quality), and sensitivity to economic phenomena (interest-sensitive, exchange-rate-sensitive). **Specialized managers** (growth, utility, technology) never rotate but always select within one sector — justified either by a belief the sector is permanently undervalued (hard to justify) or superior staff skill in that sector (defensible under increasing specialization); clients fill uncovered sectors with other active managers or a **completion fund**. **Four costs active management must overcome:** (1) paying forecasters (salaries or higher fees — 2010: Vanguard index expense ratio **0.12%** vs active average **~1.25%**; index turnover **8%** vs typical stock fund **90%**); (2) **diversifiable risk** — active portfolios carry more of it than a near-zero index fund (active stock funds have market R² of 0.90–0.95, so an equal-total-risk index fund would need beta 1.025–1.050; with a 6% risk premium that requires **0.15%–0.30%** extra return); (3) **higher transaction costs** from turnover; (4) for taxable investors, **earlier capital-gains tax** (index funds defer gains until the investor sells; active turnover realizes gains even for investors who want to stay fully invested). Despite index outperformance, investors keep hiring active managers believing they can identify winners — echoed by a survey where **87.5%** of entering students expected to finish in the top 10% of their class. **International extension:** managers must choose (a) passive country weights (e.g. by aggregate market value) vs. selecting undervalued countries, (b) whether to bear or hedge **currency** movements, and (c) active vs passive management **within** each country — every model in the book can be applied country by country. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-277 (market timing / security selection / sector rotation taxonomy; sector classification bases; completion funds), ELT-278 (four costs of active management with fee, R²/beta and turnover figures), ELT-279 (international passive/active, currency-hedging and within-country decisions) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch28-004 — Bond Management: Passive Products, Unit Trusts & Active Strategies

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch28-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 28 |
| section | Bond Management: Passive Strategies (index funds, unit trusts); Active Strategies (market timing, credit risk, sector selection, security selection) |
| page | ~720–723 (lines 59139–59235) |
| content_supported | **Bond index funds:** ~**$67bn** domestic and **$1bn** international institutional assets in 1990; unlike stocks, the justification is **performance evidence** (most active bond managers underperform standard indexes) rather than tested equilibrium theory (bond equilibrium models exist but are essentially untested). **Why bond indexing is harder:** (a) index composition changes far more often as bonds mature and new ones are issued (stock indexes change only on S&P decisions/mergers); (b) many index bonds are **illiquid** and unavailable, so exact duplication is impossible and one of the sampling techniques must be used; hence more trading than a stock index fund. Note also that standard bond indexes are market-weighted, dominated by short-term bonds with **average duration 3–5 years**, while managers hold longer durations — so relative performance is driven by the rate path in the evaluation window. **Bond unit trusts** (municipal): buy a fixed portfolio, never trade, and unwind as bonds are called or mature; the investor knows the cash flows. Duplication is infeasible for most investors because bonds trade in **large denominations** and small-lot transaction costs are high. Benefits vs holding a few bonds: **diversification of default risk** and a **more uniform cash flow** (principal repayments staggered across maturities), valuable to retirees consuming capital. Vs an index fund: similar default (and limited call) diversification but **more predictable and larger early cash flows** because principal is paid out as bonds mature rather than reinvested — an advantage or disadvantage depending on the investor's liquidity preference. **Active bond strategies:** (1) **market timing** — expect rates to rise ⇒ shorten duration, expect rates to fall ⇒ lengthen duration; but this only works with both accurate forecasting **and** beliefs differing from those already in prices; (2) **credit-risk premium** — historically the extra promised return on lower-rated corporate debt more than covered default losses; a large diversified portfolio makes mass default unlikely and earns the positive premium, usually combined with fundamental credit screening; **two risks:** default experience above the long-run average (defaults vary with the economic cycle) and **spread widening** (e.g. AAA–government spread moving from 0.3% to 0.5% produces a capital loss relative to governments); (3) **sector selection** — switch between rating categories based on expected spread changes; the principle generalizes: callable debt = noncallable debt plus a **sold call option**, so buying callable debt is attractive if the market overprices the call; (4) **security selection** — either find bonds whose **default risk is misestimated** (misclassified ratings via credit analysis) or bonds **mispriced given characteristics** (compare actual YTM with "fair" YTM from commercial models such as Barra and Gifford Fong). Bond security selection yields only small excess returns (model–actual yield gaps are small), whereas equity selection can produce spectacular gains by finding unrecognized high-growth stocks. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-280 (bond index fund scale and structural difficulties: composition turnover, illiquidity, duration mismatch), ELT-281 (bond unit trusts: denomination barrier, diversification and cash-flow-shaping benefits), ELT-282 (active bond strategies: duration timing, credit-risk premium and spread risk, sector selection incl. callable optionality, security selection and small edge) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## BR-108-elton9-ch28-005 — Liability-Driven Investing, Stochastic Liabilities & Bond-Stock Mix

| Field | Value |
|-------|-------|
| evidence_id | BR-108-elton9-ch28-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 28 |
| section | Bond and Stock Investment with a Liability Stream (Fixed & Stochastic); Bond-Stock Mix |
| page | ~723–729 (lines 59239–59411) |
| content_supported | **Why liabilities matter now:** pension/insurance accounting changes make asset–liability gaps hit reported earnings and balance sheets; regulators require mark-to-market valuation; and 1980s **cash-flow matching/dedication** created surplus pension assets that became a funding source (including for LBOs, because actuaries discounted liabilities at the matched portfolio's higher return). **Fixed liability stream:** clearest cases are **guaranteed insurance contracts (GICs)** and fixed retiree pensions (aggregate payments predictable via mortality experience; Ch22 low-risk tools = **cash flow matching/dedication** and **immunization**). An exact match with noncallable default-free government debt has **zero risk**. Managers bid on the **initial assets** required, and can lower them two ways: (a) assume a **reinvestment/transfer rate** between periods (if unrealized, liabilities are not matched); (b) add **higher-yielding corporate or callable debt** (raises expected return, lowers initial cash, but a bankruptcy or early call after a rate drop causes a shortfall). **Immunization** is the next-riskiest strategy: with fixed liability amounts/timing, only discount rates are uncertain, so match **asset sensitivity to the term structure** with liability sensitivity (duration). It is riskier than cash-flow matching because it relies on the accuracy of the sensitivity measure. It can carry **active** overlays — sector and security selection subject to the immunization constraint, and modest market timing by setting **net duration** (asset minus liability duration) positive when rates are expected to fall, negative when expected to rise — each addition raises expected return and the probability of a shortfall. Common stocks are poor immunizers because of low correlation with rates. **How immunized to be** depends on the **assets/liabilities ratio** and funding: a levered insurer with $20bn assets, $19.5bn liabilities and $0.5bn net worth is wiped out by a >5% asset decline without a matching liability decline, so cash-flow matching/immunization is the only reasonable policy; a corporate pension may rationally risk assets falling below liabilities for higher expected return. **Contingent immunization:** run an active portfolio until assets just equal liabilities (or liabilities plus a fixed cushion), then liquidate into an immunized portfolio — active management with an immunization guarantee. **Stochastic liabilities:** COLA pensions and casualty insurers (claim size uncertain, driven by medical and living costs) imply liabilities with a fixed plus variable component — a **two-factor model** (term-structure shift + inflation). With liabilities, risk is **net exposure** (asset minus liability exposure); immunization means zero net exposure to a factor. Whether to eliminate factor risk depends on pricing: **unpriced factor** ⇒ exposure adds risk with no expected return, so immunize unless the manager can forecast it period by period; **priced factor** ⇒ exposure is a risk-return trade-off. Assets need not be bonds: for a COLA plan most inflation is impounded in rates, but **stocks** better hedge non-interest factors because stock return-generating models have more components and liability streams depend on many of them; multi-index immunization for liabilities is a new, research-poor area. **Bond-stock mix:** (a) **stable proportions** — assume asset-class means/variances are constant or unpredictable; examine return distributions across mixes, often via **simulation over multiperiod horizons**, then stress-test assumptions; requires also that optimal proportions not depend on wealth (utility-function caveat). (b) **Tactical asset allocation** — forecast relative stock/bond performance, from mechanical rules to forecasted risk-return shifts; supported by Fama-French (1987) showing dividend-price ratios, default premiums and term premiums explain **>30%** of return variation at horizons beyond a year (also Keim-Stambaugh 1986, Poterba-Summers 1988, Campbell-Shiller 1987); or from a utility function whose optimal mix depends on portfolio value. (c) **Portfolio insurance / dynamic asset allocation** — vary the stock-T-bill mix to replicate holding stocks plus a put (Ch23; Leland-O'Brian-Rubinstein). **Futures implementation:** adjust the mix by buying stock futures and selling bond futures — low cost, high liquidity, and it preserves exposure to specific issues; it lets a **multi-manager** pension plan control the aggregate bond-stock decision centrally so each manager runs only its own segment; and it cleanly separates **timing** returns from **selection** returns. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-283 (liability-driven investing: dedication vs immunization, initial-asset bidding, contingent immunization), ELT-284 (asset/liability ratio, leverage and net-worth risk; active overlays via net duration), ELT-285 (stochastic liabilities, two-factor net-exposure immunization, priced vs unpriced factors, equity hedging of non-rate factors), ELT-286 (bond-stock mix: fixed proportions, tactical asset allocation, portfolio insurance, futures implementation and timing/selection separation) |
| linked_test | none-yet |
| source_file | `BR-108-elton9-ch27-28.md` |

---

## Chapter Summary — Elton 9th Ch27 (Evaluation of Security Analysis) & Ch28 (Portfolio Management Revisited)

**Ch27 (pp701–713)** closes Part 5 by asking how to evaluate the *process* rather than just the portfolio. It builds a forecasting-evaluation toolkit — MSFE under quadratic loss (identical in levels or changes), Thiel's inequality coefficient (0 = perfect, 1 = naive no-change; empirically 0.75 eleven months out falling to 0.15 at the final forecast with R² = 0.99 against time), the Prediction Realization Diagram's six diagnostic regions (direction vs magnitude errors, optimism, overreaction), a three-way MSFE decomposition into economy/industry/company (economy ≤ 3%, industry 36.5%→17.6%, company 61.8%→80.5%), and a bias/inefficiency/random decomposition showing >91% of error is random with betas near 1. Consensus forecasts are established as the required benchmark because they embed forecast difficulty and are already in prices. The chapter then extends the same machinery to the valuation process itself: three escalating tests (predictive content, expected-alpha discrimination against a naive zero-alpha model, and portfolio-level comparison against a same-risk index fund and against the manager's actual holdings), plus a reduced-information test of buy/hold/sell ratings with its equal-weight caveat.

**Ch28 (pp714–729)** integrates the book's models into a taxonomy of money management. Active and passive are separated by whether decisions depend on forecasts, not by product label. Passive stock management is analyzed through index-fund construction (three approaches, tracking error vs transaction costs, cash drag and beta below one), nonstandard/theory- and anomaly-based variants, and futures-cash substitution. Active stock management decomposes into market timing (beta), sector rotation, and security selection, with four costs that forecasts must overcome: forecasting expense, diversifiable risk, transaction costs, and accelerated capital-gains taxation. Bond management adds products unique to fixed income (bond index funds and unit trusts with denomination, diversification and cash-flow-shaping rationales) and active strategies rooted in duration timing, credit-risk premia and spread dynamics, sector selection (including optionality in callable debt), and small-margin security selection. The chapter closes by embedding portfolios in a **liability** context: fixed liabilities (dedication vs immunization, initial-asset bidding, contingent immunization), stochastic liabilities (two-factor net-exposure immunization and the case for equities hedging non-rate factors), and the bond-stock mix (fixed proportions, tactical asset allocation supported by return predictability, portfolio insurance, and futures-based implementation that separates timing from selection).

**Related evidence:** BR-97…BR-107 (Elton Ch1–25), BR-103 (EMH Ch17 for anomaly-based indexing), BR-104 (Ch18–19 valuation process and earnings estimation feeding Ch27), BR-105 (Ch20–21 behavioral finance and bond pricing/credit spreads feeding Ch28), BR-106 (Ch22–23 duration/immunization and option replication feeding Ch28), BR-107 (Ch24–25 futures and mutual funds/ETFs feeding Ch28), BR-80/BR-81 (Bodie portfolio performance evaluation and international diversification), BR-89 (Bodie theory of active portfolio management).
