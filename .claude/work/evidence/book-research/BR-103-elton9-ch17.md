# BR-103-elton9-ch17 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapter 17

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter body spans lines ~37483–40415 (pages ~410–442; Part 4 Security Analysis and Portfolio Theory). Ch17 @37483, Ch18 @40415.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text; some OCR passages single-word-per-line, normalized in summary)

---

## BR-103-elton9-ch17-001 — Early Development, Theory, and Definitions of Market Efficiency

| Field | Value |
|-------|-------|
| evidence_id | BR-103-elton9-ch17-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 17 |
| section | 17.1 Early Development; 17.2 The Next Stages of Theory; 17.3 Recent Theory; 17.4 Some Background |
| page | ~410–416 (lines 37483–37647) |
| content_supported | EMH literature spans 150+ years: **Regnault (1863)** — crowd wisdom + first random-walk argument (French/British bond data); **Bachelier (1900)** — rigorous random walk + Brownian motion (pre-Einstein), basis for option pricing; **Cowles (1933)** — forecasters no better than chance; **Mandelbrot (1963)** — random walk with discontinuities; **Samuelson (1965)** — "properly anticipated prices fluctuate randomly," speculation a fair game with zero expected reward (or normal risk premium); **Fama (1965)** — formalized via law of iterated expectations. **Random Walk Hypothesis** (log-price increments i.i.d., fixed finite variance) is *more restrictive* than **EMH** (current prices reflect all available information); 2007–08 crisis shows fixed-finite-variance is unrealistic. **Definition:** an efficient market = security prices fully reflect all available information; because info/trading costs are positive, the realistic definition is prices reflect info up to where marginal cost = marginal benefit. Distinguish **market rationality** (prices reflect *fundamental value*) from **informational efficiency** (speed of incorporation). **Three forms:** weak-form (historical prices reflected), semistrong-form (public info reflected), strong-form (all info public+private reflected, no investor earns excess profit). Fama (1991) renamed weak→**return predictability**, semistrong→**event studies**. **Fair game model:** info set Φt cannot be used to earn above-equilibrium returns; deviations of estimated from equilibrium return carry no info about future returns — does **not** imply expected return = 0 (return is positive and risk-related). **Recent theory:** Grossman–Stiglitz (1976) — costly information paradox (why research if unprofitable, yet prices need informed traders); Ross APT (1976) relies on a rational marginal arbitrageur with unlimited borrowing/shorting; **Shleifer–Vishny (1997) "Limits of Arbitrage"** — short-horizon creditors make arbitrageurs insolvent before convergence → inefficiencies persist (cf. LTCM 1998). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-141 (EMH history & three forms; random walk vs EMH distinction), ELT-142 (fair game model; market rationality vs informational efficiency) |
| linked_test | none-yet |
| source_file | `BR-103-elton9-ch17.md` |

---

## BR-103-elton9-ch17-002 — Tests of Return Predictability: Seasonal Patterns and Short-Term Predictability

| Field | Value |
|-------|-------|
| evidence_id | BR-103-elton9-ch17-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 17 |
| section | 17.5 Testing the EMH; 17.6 Tests of Return Predictability (Seasonal/Monthly/Day-of-week; Short-term: correlation, variance ratio, runs, filter rules) |
| page | ~416–427 (lines 37649–39083) |
| content_supported | **Testing caveat:** all efficiency tests are **joint tests** of efficiency + the risk-adjustment model; a rejection may reflect a misspecified expected-return model. Two test categories: **price studies** (trading rules → "anomalies") and **manager studies** (active managers beating passive). **Seasonal patterns:** **January effect** (Wachtel 1942) — higher returns around turn of year, especially small stocks; Table 17.1 (1926–2012): S&P Jan mean 1.475%/mo (t=1.111, insignificant) vs small-cap Jan 7.495% (t=6.746, highly significant); July–August effect also present; also in corporate bonds (not govt). International: Gultekin–Gultekin (1983) 17 countries, bigger outside US; Kato–Shallheim (1985) Tokyo small firms +8% vs large <3%. **Day-of-week:** Monday returns strongly negative on NYSE (Gibbons–Hess 1981: −33.5% annualized, 1962–78); Harris (1986) — half the weekend effect between Fri close & Mon open, most of the rest in first 45 min Mon. Explanations: data mining, market structure/order flow, genuine inefficiency — but transaction costs usually preclude profitable trading. **Short-term predictability:** **correlation tests** (rt = a + b·rt−1T + et, Eq 17.1; Table 17.2 Fama 1970: mostly tiny, e.g. Goodyear 0.123 → 1.51% of variance; avg |col1|=0.026 → 0.067% explained); Campbell–Grossman–Wang (1993) trading volume explains some serial correlation. **Variance-ratio test** (Lo–MacKinlay 1988): var of T-period return = T·var if serially independent; small stocks violate pure random walk; Deo–Richardson (2003) test weak/biased. **Portfolios:** Conrad–Kaul (1988) weekly correlation 0.3 for smallest vs 0.09 largest portfolio (partly infrequent trading). **Runs tests** (Fama 1965, Table 17.3): actual ≈ expected runs → little dependence. **Filter rules** (buy when up X% from low, sell/short when down Y% from high): Fama–Blume (1966) — small filters (0.5%) profitable *before* costs, not after; Jennergren–Korsvold (1975) Nordic stocks similar. Technical patterns (head-and-shoulders) show no excess-profit evidence. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-143 (EMH as joint hypothesis; price vs manager studies), ELT-144 (return predictability: January/day-of-week seasonality, short-term correlation/variance-ratio/runs/filter-rule tests) |
| linked_test | none-yet |
| source_file | `BR-103-elton9-ch17.md` |

---

## BR-103-elton9-ch17-003 — Long-Horizon Predictability and Firm-Characteristic Anomalies (Size, B/M, E/P)

| Field | Value |
|-------|-------|
| evidence_id | BR-103-elton9-ch17-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 17 |
| section | 17.6 (cont.) Long-run correlation & mean reversion; Returns and Firm Characteristics; Predicting Long-Run Returns |
| page | ~424–431 (lines 38603–39229) |
| content_supported | **Long-horizon:** Fama–French (1988) 3-yr correlation 0.25, 5-yr 0.40 (mean reversion); Poterba–Summers (1988) variance-ratio evidence of mean reversion; caveat: low statistical power (only 12 independent 5-yr obs), insignificant after 1940, could reflect time-varying expected return (Fama 1991). Barberis (2002) long-horizon exploitation; Goetzmann (1993) London 1695+ mean reversion. **Five explanations for characteristic–return relations:** (1) not real (data mining, overstated significance); (2) proxy for an omitted risk variable (e.g. small-firm survival risk); (3) misestimated CAPM (underestimated small-firm beta); (4) transaction costs eliminate profit; (5) genuine inefficiency. **Size effect** (Banz 1981, 1936–77): small-firm alphas ~same significance as beta; smallest-vs-largest spread **19.8%/yr**; concentrated in smallest quintile; ~half in January (Keim 1983). Beta downward bias for small stocks (nonsynchronous trading — Roll/Reinganum; changing risk — Christie–Hertzel). Multifactor explanation (Chan–Chen–Hsieh 1985: APT size spread 1.5% vs CAPM 11.5% → effect disappears); Chan–Chen (1991) "marginal firms"; Amihud–Mendelson (1991) illiquidity/bid-ask premium; transaction-cost explanations (Roll 1983, Blume–Stambaugh 1983 — reformation halves effect). **Market-to-book (value):** Lakonishok–Shleifer–Vishny (1993) high-minus-low B/M **7.8%/yr** (size-controlled); argue not risk compensation (low B/M doesn't pay off in bad markets). **Earnings/price:** Basu (1977) E/P positively related to excess return; largely a proxy for size & B/M (Fama–French, Chan–Hamao–Lakonishok). **Long-run return prediction:** S&P returns regressed on dividend/price, E/P, term premium, risk (default) premium; Fama–French — 25% of 2–4 yr returns explained by D/P; Campbell–Shiller (1988) E/P (30-yr avg) explains >57% of annual returns; Harvey (1991) predicts foreign returns. Qualifications: Richardson (1993) inference problems; Goetzmann–Jorion; **Welch–Goyal (2008)** — no out-of-sample power; Ang–Bekaert (2007) — dividend-yield predictability not robust. Key: return predictability need not violate efficiency (could be time-varying risk premia); joint-hypothesis problem is pervasive. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-145 (long-horizon mean reversion / variance ratios; predictability caveats), ELT-146 (firm-characteristic anomalies — size, B/M value, E/P; 5 explanations; joint-hypothesis problem) |
| linked_test | none-yet |
| source_file | `BR-103-elton9-ch17.md` |

---

## BR-103-elton9-ch17-004 — Announcement and Price Return: Event-Study Methodology and Results

| Field | Value |
|-------|-------|
| evidence_id | BR-103-elton9-ch17-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 17 |
| section | 17.7 Announcement and Price Return; 17.8 Methodology of Event Studies; Results |
| page | ~431–437 (lines 39231–39605) |
| content_supported | Event studies — the largest body of finance research — test how fast info is incorporated (semistrong-form). **Standard 8-step methodology:** (1) sample of surprise announcements (surprise vs analyst consensus; split positive/negative); (2) designate announcement day = 0, use finest feasible interval (daily/intraday); (3) define event window (e.g. −30..+30); (4) compute daily returns; (5) **abnormal return = actual − expected** (expected from CAPM/zero-beta/APT/market model/index); (6) average abnormal return across firms each day (averaging cancels other events); (7) compute **cumulative abnormal return (CAR)**; (8) interpret. Figures: AR spikes on day 0 only (efficiency); pre-announcement AR from (a) pre-release signals, (b) announcement caused by prior abnormal returns (e.g. splits follow price rises), (c) information leakage. **Results:** around announcement day, abnormal returns are several % → choice of expected-return model irrelevant (daily market ~0.04%). **Firth (1975)** — UK 10%-ownership disclosures: bulk of CAR between last pre-announcement trade and first post-announcement trade → no post-announcement profit for uninformed; consistent with efficiency. **Davies–Canes (1978)** — WSJ "Heard on the Street": significant abnormal returns at publication (column conveys/certifies info). Dividend-announcement studies (Pettit 1972, Watts 1973, Charest 1978, Aharony–Swary 1980, Agrawal–Mullins 1983) must model *expected* dividends (stable policy) and separate simultaneous earnings/split effects — market adjusts rapidly. **Postannouncement drift:** long-run abnormal returns after announcements (Agrawal–Jaffe–Mandelker 1990 acquirers; Ritter 1983 IPO underperformance) — but expected-return model choice is decisive and controversial. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-147 (event-study methodology — surprise definition, abnormal/CAR, 8 steps; postannouncement drift) |
| linked_test | none-yet |
| source_file | `BR-103-elton9-ch17.md` |

---

## BR-103-elton9-ch17-005 — Strong-Form Efficiency: Insider Trading, Analysts' Forecasts, Mutual Funds

| Field | Value |
|-------|-------|
| evidence_id | BR-103-elton9-ch17-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 17 |
| section | 17.9 Strong-Form Efficiency (Insider Trading; Analysts' Forecasts; Mutual Fund Performance) |
| page | ~437–440 (lines 39607–39691) |
| content_supported | Strong-form asks whether anyone (insiders, professionals) earns excess returns. **Insider trading:** US insiders (>threshold ownership or senior management) must report to SEC; Jaffe (1974), Lorie–Niederhoffer (1968) — insiders buy before price rises, sell before declines, earn **excess returns** → informational exploitation (illegal). Value Line typesetter case (WSJ 1982) — front-running recommendations. **Analysts' forecasts:** most studies suffer **selection bias** (orgs controlling data access) and **survivorship bias**. Two bias-free studies: **Dimson–Marsh (1984)** — 4,000 forecasts, 200 UK stocks, 35 firms; avg corr(actual, forecast)=0.08 (0.64% variance); firm range 0.19–0.26; past ability not predictive of future; averaging forecasts improves to 0.12; fund beat market 2.2%, >half info in price within 1 month. **Elton–Gruber–Grossman (1986)** — I/B/E/S/S discrete 5-group rankings, 10,000+/mo, 720 analysts, 34 houses; both *change in classification* and *level* contain info; excess returns for ~3 months; acting on *changes* beats acting on levels; no persistent superior forecaster (consensus best). **Value Line** (Stickel 1985): group 3→2 upgrade → 3-day price +2.44% (small stocks +5.18%), not reversed. **Mutual funds:** serious survivorship bias (dead funds excluded → overstated performance; risk overstated too); small-stock tilt inflates CAPM alpha; survivorship-free multi-index studies (Elton–Gruber–Das–Hlavka 1990) find managers **underperform** risk-matched passive blends *after* fees/expenses, with underperformance increasing in fees — managers don't earn their costs (detail in Ch25). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-148 (strong-form: insider trading profitability; limits-of-arbitrage), ELT-149 (analysts' forecasts value — Dimson-Marsh, Elton-Gruber-Grossman I/B/E/S; mutual fund survivorship bias & underperformance) |
| linked_test | none-yet |
| source_file | `BR-103-elton9-ch17.md` |

---

## BR-103-elton9-ch17-006 — Market Rationality: Volatility Tests, Overreaction, Crashes; Conclusion

| Field | Value |
|-------|-------|
| evidence_id | BR-103-elton9-ch17-006 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 17 |
| section | 17.10 Market Rationality (Volatility Tests; Winners–Losers; Crashes of 1987 & 2008); Conclusion |
| page | ~440–442 (lines 39693–39777) |
| content_supported | **Market rationality** = prices equal present value of expected cash flows (distinct from informational efficiency). Firm-characteristic/time-pattern anomalies (size, B/M, January, day-of-week) are evidence against rationality even before proving exploitable profit. **Volatility tests** (LeRoy–Porter 1981; Shiller 1981/1984): assume (1) prices reflect expected future dividends, (2) constant real expected return, (3) stationary dividend process; find actual price volatility >> theoretical (PV of dividends) volatility → reject rationality; but Marsh–Merton (1986) (dividends a function of past prices) get opposite results. **Winners–Losers / overreaction** (DeBondt–Thaler 1985/1987): Dec portfolios of 50 biggest 3–5-yr losers vs winners; losers then earn high abnormal returns (esp. January), winners negative → investor overreaction; contested (Chopra–Lakonishok–Ritter 1992 support vs Ball–Kothari 1990 refute; overlaps with size/tax-loss/survivorship effects). **Crash of Oct 1987** (−23% in a day after Friday decline): hard to attribute to news → panic, trading-mechanism failure, formula trading; a challenge to *rationality* more than informational efficiency (unless predictable). **Crash of 2008:** subprime defaults → −~50% Sep 2008–Feb 2009, then +36% (Mar–Dec 2009) +15% (2010); open questions on rationality vs structural change. **Conclusion:** (1) announcement-day abnormal returns are large → insensitive to expected-return model → info rapidly incorporated, supports efficiency; (2) longer-horizon tests (drift, characteristics) depend on the expected-return model → controversial; (3) calendar patterns are inconsistent with efficiency, but pros' persistent inability to beat indexes questions their usefulness. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-150 (market rationality — volatility tests, winners-losers overreaction, 1987/2008 crashes), ELT-151 (EMH conclusion: rapid incorporation vs model-dependence vs calendar anomalies) |
| linked_test | none-yet |
| source_file | `BR-103-elton9-ch17.md` |

---

## Chapter Summary

**Chapter 17 (Efficient Markets / The Behavior of Security Prices)** — a 150-year literature review. **Origins:** Regnault (1863) crowd wisdom + random walk, Bachelier (1900) Brownian motion, Cowles (1933), Mandelbrot/Samuelson/Fama (1960s). **Distinctions:** Random Walk Hypothesis (i.i.d. log increments) is stronger than the **EMH** (prices reflect all available info); an efficient market = prices reflect info up to marginal cost = marginal benefit; **informational efficiency** (speed) ≠ **market rationality** (prices = PV of cash flows). **Three forms** (weak/return-predictability, semistrong/event-studies, strong-form). **Fair game model** — info set can't earn above-equilibrium returns; does NOT imply zero expected return. **Theory:** Grossman–Stiglitz (costly info paradox), APT's rational arbitrageur, Shleifer–Vishny (limits of arbitrage → persistent inefficiency). **Testing caveat:** every test is a **joint test** of efficiency + the risk-adjustment model. **Return predictability:** January effect (huge for small caps, Table 17.1), day-of-week (negative Mondays), short-term correlations tiny (Fama Table 17.2), variance-ratio/runs tests, filter rules unprofitable after costs; long-horizon mean reversion weak; **firm-characteristic anomalies** — size (Banz 19.8%/yr), B/M value (LSV 7.8%/yr), E/P (Basu), each with 5 candidate explanations; long-run return predictable by D/P, E/P, term & default premia but out-of-sample power doubtful (Welch–Goyal). **Event studies** (8-step methodology, abnormal/CAR): info rapidly incorporated on announcement day (insensitive to model); postannouncement drift is model-dependent/controversial. **Strong-form:** insiders earn excess returns (Jaffe); analysts' forecasts contain modest, short-lived info (Dimson–Marsh corr 0.08→0.12 averaged; Elton–Gruber–Grossman I/B/E/S); mutual funds underperform risk-matched passive blends after fees once survivorship bias removed. **Market rationality:** volatility tests (Shiller rejects, Marsh–Merton opposite), winners–losers overreaction (DeBondt–Thaler), 1987 & 2008 crashes challenge rationality. **Conclusion:** announcement studies support efficiency; longer-horizon tests are model-dependent; calendar anomalies persist but pros can't beat indexes.

**Related evidence:** BR-102-elton9-ch16 (Ch16 APT — immediate predecessor); BR-101-elton9-ch14-15 (CAPM empirical tests — Fama-MacBeth referenced); BR-100-elton9-ch10-12 (index models, market model used in event studies); BR-02-elton9-* (existing records); CON-001 Efficient Frontier, CON-177 Covariance & Correlation. Ch18 (The Valuation Process, DCF & cross-sectional regression) is the successor at line 40415. Cross-refs: Ch25 (mutual fund performance detail), Ch19 (analyst forecasts).