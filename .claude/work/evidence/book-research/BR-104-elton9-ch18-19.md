# BR-104-elton9-ch18-19 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 18–19

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~40433–43347 (pages ~455–496; Part 4 Security Analysis and Portfolio Theory). Ch18 @40433 (pp455–480), Ch19 @42323 (pp481–496).
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-104-elton9-ch18-001 — The Valuation Process: Explicit Models & the DCF Framework

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch18-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 18 |
| section | Ch18 intro; 18.1 Discounted Cash Flow Models (Eq 18.1–18.4) |
| page | ~455–458 (lines 40433–40655) |
| content_supported | **Explicit valuation model = a "black box"** converting forecasts of fundamental data (firm and/or economy) into estimates/evaluations of market price; three advantages: (1) forces explicit definition of the relevant inputs, (2) ensures inputs are systematically collected and used consistently over time, (3) enables feedback and control by breaking portfolio analysis into *forecasting inputs → valuing securities → forming portfolios* so performance in each area is measurable and strengths capitalized upon. **DCF model:** value of a share = PV of expected cash flows = PV of all future dividends (Eq 18.1 P0 = [D1 + P1]/(1+k); recursive substitution Eq 18.2–18.4 → P0 = Σ Dt/(1+k)^t). **Earnings do not appear separately:** earnings are either paid out as dividends (term Dt) or retained and reinvested, producing larger future dividends; discounting the earnings stream *and* the dividends = double counting (Miller & Modigliani 1961 — properly defined, dividends / earnings / earnings + noncash expenses are equivalent). **Three uses of any DCF equation:** (1) solve for **P** (theoretical value; large gap from market price signals price will move to value); (2) solve for **k** (expected return the holder will earn; if computed k exceeds the risk-warranted return, price should rise); (3) divide both sides by earnings to obtain the **normal P/E ratio**. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-152 (explicit valuation model / forecasting-valuation-portfolio decomposition), ELT-153 (DCF = PV of all future dividends; earnings vs dividends no double-counting), ELT-154 (DCF three uses: solve P / solve k / P-E ratio) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch18-002 — Constant Growth Model (Gordon)

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch18-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 18 |
| section | 18.1 Constant Growth Model (Eq 18.5a/18.5b, 18.6a/18.6b) |
| page | ~457–460 (lines 40537–40653) |
| content_supported | **Constant growth (one-period) model:** dividends grow at constant rate g forever → **P0 = D1/(k − g)** [Eq 18.5a]; equivalently **k = D1/P0 + g** [Eq 18.5b]. **Growth derivation:** with constant retention b and constant return on new equity r, growth in earnings = growth in dividends = **g = b·r**. Defining **c = r/k** and D1 = (1−b)E1, the earnings-price relation is E/P = (k − br)/(1−b); if the firm has no extraordinary opportunities (r = k, c = 1) then E/P = k (return = inverse of P/E); if investment opportunities earn above the required return (c > 1) the earnings-price ratio is *below* k (stock sells at a higher multiple). Under the model, earnings, dividends, and price all grow at g. **XYZ worked example:** price $65, EPS $3.99, dividend $2.00, g = 12%, payout 50%, k = 13% → theoretical price ≈ **$200**; valuation is highly sensitive to g (g = 9% → price one-fourth, ≈ **$50**) and to k. Usage: (a) compare theoretical P to actual P, or (b) solve for the implied k and compare to the risk-appropriate return. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-155 (constant growth / Gordon model P=D1/(k−g)), ELT-156 (growth = retention × return on new equity; E/P vs c=r/k), ELT-157 (valuation sensitivity to g & k) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch18-003 — Two-Period, Three-Period & Finite-Horizon Models

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch18-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 18 |
| section | 18.1 Two-Period Growth Model; Three-Period Model; Finite Horizon Models |
| page | ~460–467 (lines 40655–41379) |
| content_supported | **Two-period model:** N years at extraordinary growth g1, then constant g2 forever. Terminal-P/E form (Malkiel 1963): at year N the firm resembles the average economy stock → PN = Mg·EN (Mg = expected market P/E at N); P_N = EN·(1+g1)^(N−1) = earnings_N × P/E. **Table 18.1 (xyz):** price grows from 54.58 (year 0) to 185.25 (year 15), total return 13% every year; steady-state g2 = 7.34%; price growth starts between g2 and g1 and declines to g2. **Three-period model** (Molodovsky-May-Chottinger 1965): period 1 constant growth (forecast level + duration), period 2 growth declines (usually linearly; analyst forecasts duration + pattern) to steady state, period 3 steady state (often assumed = average-firm characteristics). **Figure 18.1:** 10% for years 1–4, linear decline to 6% by year 7, 6% forever. **Trade-off:** more complex growth patterns → more and harder-to-forecast inputs → more random noise → diminishing returns; optimal complexity depends on the organization's forecasting skill. **Finite-horizon model:** analysts forecast 5-yr dividends + a terminal price (P/E × earnings); the 5-yr horizon reflects the organization's forecasting pattern, not firm economics; if the terminal P/E is asserted by judgment it implicitly embeds a growth assumption; best used to answer *"what future P/E justifies today's price"* (xyz: a P/E of **16.5** in 5 years is required → implicit constant growth ≈ **13%** thereafter). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-158 (two-period model + terminal P/E form), ELT-159 (three-period linear-decline model; complexity trade-off), ELT-160 (finite-horizon / implied terminal P/E) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch18-004 — Cross-Sectional Regression Analysis of P/E

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch18-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 18 |
| section | 18.2 Cross-Sectional Regression Analysis |
| page | ~467–471 (lines 41383–41589) |
| content_supported | Most analysts still value stocks by **P/E multiples**, not DCF. Cross-sectional (multiple) regression relates P/E to hypothesized determinants (growth, payout, risk). **Whitbeck-Kisor (1963)** (as of June 8, 1962): P/E = 8.2 + 1.50(growth rate) − 0.067(dividend payout) − 0.200(std dev of growth); signs match theory (higher growth/payout → higher P/E; higher risk → lower P/E). **Figure 18.2** (Cohen-Zinbarg-Zeikel 1973): P/E = 4 + 2.3·growth (end-1971, bull market) vs P/E = 3 + 1.8·growth (1970, bear market) — growth weight higher in the bull; for 20% growth the multiple rose from 39 to 50 (>25%). **Gruber (1971):** over 13 consecutive years the weights on dividends, growth, and three risk variables (earnings instability, financial leverage, size) shifted drastically and significantly, with growth more important in up-markets and dividends in down-markets. **Three reasons price need not converge to theoretical price:** (1) market tastes change (weights unstable); (2) input data (growth, dividends) change; (3) firm effects (persistent, uncaptured firm-specific influences, e.g. early-1960s tobacco stocks). Such models explain >80% of cross-sectional price variation at a point in time but are **mixed as stock-selection tools** (Whitbeck-Kisor outperform; Bower-Bower 1970 & Malkiel-Cragg 1970 fail); highly dependent on forecasting ability; spurious-correlation risk from data-snooping. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-161 (P/E multiple models & cross-sectional regression), ELT-162 (Whitbeck-Kisor coefficients), ELT-163 (parameter instability / firm effects → stock-selection caveats) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch18-005 — Ongoing (Wells Fargo) & Evolving (APT) Security-Selection Systems

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch18-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 18 |
| section | 18.3 An Ongoing System (Wells Fargo); An Evolving System of Security Selection (APT/multi-index) |
| page | ~471–477 (lines 41591–42059) |
| content_supported | **Ongoing system (Wells Fargo stock evaluation):** combines DCF with capital-market theory. Step 1 — estimate the return implicit in price via a 3-period-style dividend-growth model; the analyst supplies (1) dividends & EPS for next 5 years, (2) 5th-year normalized EPS/growth/payout, (3) eventual steady-state payout & growth, (4) years to steady state, (5) the transition growth pattern (chosen from a set). Step 2 — estimate beta (historical, analyst-modified). Plot expected return vs expected beta across followed stocks → an **expectational security market line** (a construct of expectations, not historical realizations); a stock above the SML offers superior risk-adjusted return. **Table 18.2** (Company 1 forecasts) & **Table 18.3** (10 companies; e.g. company 1: 10% expected return, beta 1.2, 2.74% below required → sell candidate; company 4: +9.26% excess → buy). An independent study of the Wells Fargo Advisory Service (250 stocks followed by TIAA-CREF) found it provided useful relative-value information over 4 years. **Evolving system (APT/multi-index):** Eq 18.7 R̃i = R̄i + Σ bij·Ĩj + ẽi (macro factors: default premium ID, term spread Iy, inflation Ip, oil IO); Eq 18.8 R̄i = RF + Σ λj·bij — some factors in the return-generating process are **priced** and some not (Roll-Ross 1980 found more influences than priced factors; oil λO = 0 in the worked Eq 18.9). **Uses:** (a) *forecast mode* — analysts forecast returns, estimate bijs by time-series regression, λs by cross-sectional regression; buy stocks above the fitted equilibrium return; or tilt toward forecasted macro innovations (e.g. financials on a positive default innovation); (b) *customized portfolios without forecasting skill* — build index funds from few stocks matching multiple factor loadings (Elton-Gruber 1989), or portfolios matched to client liabilities (pension/inflation-sensitive, oil-consumption hedges). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-164 (Wells Fargo DCF + expectational SML), ELT-165 (APT multi-index return-generating process), ELT-166 (customized factor-matched portfolios) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch19-001 — The Elusive Number Called Earnings & the Importance of Earnings

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch19-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 19 |
| section | 19.1 The Elusive Number Called Earnings; 19.2 The Importance of Earnings |
| page | ~481–487 (lines 42323–42551) |
| content_supported | **Economist's earnings** = cash flow + change in market value (bond: $10 interest − $5 value decline = $5 net; machine: production profits + change in asset value). **Accountant's earnings** = a mixture of within-period income and an *arbitrary* allocation of some change in value (depreciation = allocation of historical cost; ignores general/specific price changes); circularity prevents using actual value change as the estimate. **Table 19.1 (Sondhi):** two essentially identical firms report **$1.98 vs $4.41** per share due to choices in revenue recognition, equity-vs-cost-method affiliates, LIFO-vs-FIFO, accelerated-vs-straight-line depreciation, amortization, exploration expensing, pension assumptions, asset impairments, and stock-option-vs-cash compensation. **LIFO** (higher COGS → lower reported earnings in inflation) vs **FIFO**. No simple cross-firm adjustment rules; earnings management exists but evidence suggests investors can see through it. **Importance of earnings:** Francis-Schipper (1999) — perfect foresight of next-year earnings yields a 15-month hedge return of **13.9%** (sign) / **19.6%** (magnitude, top-40% minus bottom-40%), vs only **6.0%** for a cash-flow hedge (1952–1994). Elton-Gruber-Gultekin (1978): deciles by next-year earnings growth → top-30% earn **7.48%** excess vs bottom-30% **4.93%** (significant at 1%) → reported earnings, despite flaws, affect prices. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-167 (accounting vs economic earnings; LIFO/FIFO), ELT-168 (Table 19.1 accounting-choice ambiguity), ELT-169 (earnings-foreknowledge profitability) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch19-002 — Earnings Response Coefficient, Forecast Errors & Table 19.2

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch19-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 19 |
| section | 19.2 (cont.) Earnings Response Coefficient (Kormendi-Lipe); Table 19.2 |
| page | ~485–487 (lines 42523–42757) |
| content_supported | **Kormendi-Lipe (1987):** 145 firms, 1947–1980; AR(2) regression of Δearnings on the prior two years' changes → residual = unexpected earnings (new information); **earnings persistence** = permanence of an earnings change (higher lagged coefficients → more persistent → greater future impact). **ERC** = coefficient from regressing annual stock return on unexpected earnings change; ERC is **positively correlated with persistence** (market understands time-series properties and prices accordingly). **Extensions:** Easton-Zmijewski (1989) — same relation in the 2-day window around quarterly announcements; Collins-Kothari (1989) — ERC positively correlated with firm growth and negatively with beta and interest rates. **Elton-Gruber-Gultekin:** consensus (average) earnings forecasts produce **no** excess return (efficient; expectations already in prices); ranking by forecast **error** produces large excess returns; ranking by **change in forecast** produces even higher returns → the most profitable act is forecasting *changes in market expectations*. **Table 19.2** (eliminating firms whose earnings were most overestimated): if forecasts were 100% accurate, eliminating the worst 10%/20%/50%/90% yields **1.56% / 2.88% / 5.77% / 10.42%** excess return; even with 50% or 90% forecast error the excess return stays positive (e.g. 10%→0.78%→0.16%) → even low-accuracy information can earn excess returns. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-170 (earnings persistence & ERC), ELT-171 (forecast-error / forecast-change trading; Table 19.2 accuracy sensitivity) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch19-003 — Economy & Industry Influence on Earnings

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch19-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 19 |
| section | 19.3 The Influence of the Economy and Industry |
| page | ~487–489 (lines 42759–43003) |
| content_supported | Earnings, like returns, are strongly affected by aggregate (market) earnings and by industry earnings. **Brealey (1969), Table 19.3:** 217 firms, 1948–1966; S&P 425 as the market index; on average **≈21% of a firm's earnings changes are explained by market-wide earnings changes and an additional ≈21% by industry earnings**. Autos / chemicals / steel earnings are heavily market-influenced (≈48–49%); oil and rubber earnings are strongly industry-influenced (≈27–32%). **Intra-industry information transfer:** Foster (1981) — an earnings announcement affects not only the announcing firm's price but also other firms' prices, with greater transfer to firms sharing more revenue in the same line; Han-Wild-Ramesh (1989) — the same holds for management earnings forecasts. **Caveats:** the correlation is overstated (firms are part of their industry/economy); there is no evidence yet that economy/industry forecasts are easier or improve individual-firm prediction — this must await further research. A forecast of economy-wide and industry-wide changes may be a useful *first step* in estimating firm earnings. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-172 (earnings decomposition: market + industry), ELT-173 (intra-industry information transfer) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch19-004 — Past vs Future Earnings & Normal Earnings

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch19-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 19 |
| section | 19.4 Past Earnings and Future Earnings; normal vs last-period earnings |
| page | ~489–493 (lines 43005–43283) |
| content_supported | **Past growth predicts future growth poorly.** Lintner-Glauber (1969): 323 firms, 1946–1965; <2% of variation in later-period growth explained by earlier-period growth (most periods <10%; ~50% in one period after deflation/grouping). Brealey (1969): 610 industrial firms, 1950–1964; **Table 19.4** persistence of growth — runs of high/low growth barely exceed 50-50 odds (length-1 more common than chance → a good year tends to follow a bad year, the opposite of persistence). Chan-Karceski-Lakonishok (2003): 1951–1999, virtually **no 5–10 year persistence** even for high-tech; analysts' long-term growth forecasts and valuation ratios have little forecasting power. **Mean reversion:** Brooks-Buckmaster (1976) — extreme earnings revert to normal; Freeman-Ohlson-Penman (1982) — book rates (earnings/book equity) are mean-reverting (book value = benchmark for "normal" earnings); Fama-French (2000) — reversion is faster the further earnings are from their mean. **Normal vs last-period (Tables 19.5 & 19.6):** if earnings are mean-reverting (Table 19.5) the forecast starts from "normal" earnings + growth and extremes induce negative autocorrelation; if earnings change from the last level (Table 19.6) there is no mean reversion and the forecast starts from this period's earnings. Elton-Gruber (1972) exponential-smoothing model beats last-period earnings; Ball-Watts (1972) find last-period earnings best; Lieber-Ronen (1975) show that allowing **firm-specific** models improves forecasts → reality includes both processes. Overall, the naive "next year = this year" often does as well as sophisticated extrapolation (exception: abnormally high/low earnings). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-174 (earnings growth persistence evidence), ELT-175 (mean reversion vs last-period / normal earnings) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## BR-104-elton9-ch19-005 — Forecasting Earnings with Additional Data & Analysts' Forecasts

| Field | Value |
|-------|-------|
| evidence_id | BR-104-elton9-ch19-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 19 |
| section | 19.5 Forecasting Earnings with Additional Types of Historical Data; Analysts' Forecasts |
| page | ~493–495 (lines 43283–43347) |
| content_supported | **Other historical data forecast earnings.** Ou-Penman (1989): logit model predicting the *sign* of next-year Δearnings from 16–18 financial-statement variables (from 68); fitted probability **PR**; out-of-sample, a portfolio long Pr ≥ 0.6 and short Pr ≤ 0.4 earns positive risk-adjusted returns over 36 months → the market is not semi-strong efficient with respect to accounting information (but fragile: Holthausen-Larcker 1992 found the strategy fails later; Stober 1992 risk-based; Grice 1992 size). Lev-Thiagarajan (1993): 12 "value drivers" (risk, growth, competitive position), kept regardless of significance; distinguish high vs low growth up to 3 years ahead. Elton-Gruber (1972): group firms by similarity of past growth into 10 **pseudo-industries**, estimate group-specific accounting-variable models → beats a past-earnings-only model. **Analysts' forecasts:** Brown-Rozeff (1978) — analysts beat time-series models; Brown et al. (1987) — superiority remains after controlling for timing; Fried-Givoly (1982) — returns at announcements correlate more with analyst-based surprise. **Drawbacks:** Easterwood-Nutt (1999) — forecasts are optimistic (upward-biased) and inefficient (ignore past prices / own past errors); LaPorta (1996) — long-term growth forecasts are biased (highest-forecast firms fall short, lowest exceed), with a low-minus-high decile spread of **+20%** (1982–1990), analysts revise toward reality, and returns are not explained by risk; Dechow-Sloan (1997) — prices naively incorporate biased long-term growth (actual growth < half the forecast). Conclusion: no magic formula for predicting earnings; research is ongoing (accuracy revisited in Ch26). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-176 (fundamental-analysis forecasting: Ou-Penman PR, Lev-Thiagarajan value drivers), ELT-177 (pseudo-industry group models), ELT-178 (analyst forecast bias & LaPorta growth-forecast anomaly) |
| linked_test | none-yet |
| source_file | `BR-104-elton9-ch18-19.md` |

---

## Chapter Summary

**Chapter 18 (The Valuation Process):** an explicit valuation model is a "black box" that converts fundamental forecasts into price estimates, and it pays off by forcing explicit, consistent inputs and enabling feedback across forecasting, valuation, and portfolio formation. The core tool is the **DCF model** (P = PV of all future dividends; earnings enter only through dividends, otherwise double counting). Growth assumptions yield the **one-period (constant-growth / Gordon) model** P0 = D1/(k−g) (with g = b·r and the E/P-vs-c=r/k relation), the **two-period** model (extraordinary growth then steady state, often written with a terminal P/E), the **three-period** model (linear transition to steady state), and **finite-horizon** models that back out an implied terminal P/E and implicit growth. **Cross-sectional regression** (Whitbeck-Kisor) estimates market weights on growth, payout, and risk, but unstable parameters, changing inputs, and firm effects limit its stock-selection value. **Ongoing systems** (Wells Fargo) combine DCF with an *expectational* SML (expected return vs expected beta); **evolving systems** use APT/multi-index models (Eq 18.7/18.8) both to forecast (buy above equilibrium return, tilt to macro innovations) and to build customized, factor-matched portfolios.

**Chapter 19 (Earnings Estimation):** accounting earnings are an arbitrary mixture of income and allocated historical cost (Table 19.1: identical firms report $1.98 vs $4.41; LIFO/FIFO, pension and depreciation choices), yet earnings still drive returns (Francis-Schipper 13.9%/19.6%; Elton-Gruber-Gultekin top-vs-bottom deciles 7.48% vs 4.93%). The **earnings response coefficient** is positively related to earnings **persistence** (Kormendi-Lipe; Collins-Kothari), and **forecast errors / changes** (not levels) generate excess returns (Table 19.2 shows even low-accuracy forecasts pay). Earnings co-move with the **economy (~21%) and industry (~21%)** (Brealey) and exhibit **intra-industry information transfer** (Foster; Han-Wild-Ramesh). **Past growth predicts future growth poorly** (Lintner-Glauber; Brealey Table 19.4; Chan-Karceski-Lakonishok), with **mean reversion** toward normal earnings (book value as benchmark) coexisting with the last-period model (firm-specific models win). **Other accounting data** (Ou-Penman PR; Lev-Thiagarajan value drivers; Elton-Gruber pseudo-industries) and **analysts' forecasts** (superior to time-series but optimistic/inefficient — LaPorta's biased long-term growth, Dechow-Sloan) round out the forecasting toolkit.

**Related evidence:** BR-103-elton9-ch17 (Ch17 Efficient Markets — announcement/surprise framework used for ERC & event studies); BR-102-elton9-ch16 (Ch16 APT — basis of the "evolving" multi-index system); BR-101-elton9-ch14-15 (Ch14–15 nonstandard/empirical CAPM & expectational SML); BR-100-elton9-ch10-12 (Ch10–12 expected-return estimation); CON-045 CAPM, CON-044 EMH, CON-031 APT, CON-190 Zero-Beta, CON-194 Roll/T², CON-187 Equity Risk Premium, CON-188 Expected Utility; Bodie Ch18 (BR-62 equity valuation models / DCF); Pike Ch4 (BR-35 valuation of shares/companies); Ross Ch19 (BR-64 dividends & payout — links to dividend growth models).

(End of file — 10 records)