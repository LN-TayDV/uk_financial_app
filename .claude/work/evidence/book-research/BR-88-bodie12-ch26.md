# BR-88-bodie12-ch26 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 26: Hedge Funds

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 26 spans lines ~51466–52812 (pages ~881–904; `.indd` marker `bod13839_ch26_881-904`)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-88-bodie12-ch26-001 — Hedge Funds versus Mutual Funds; Fee Structure

| Field | Value |
|-------|-------|
| evidence_id | BR-88-bodie12-ch26-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 26 |
| section | 26.1 Hedge Funds versus Mutual Funds; 26.6 Fee Structure in Hedge Funds |
| page | ~881–884; 898–901 |
| content_supported | Hedge funds pool assets like mutual funds but differ on five dimensions: **Transparency** — mutual funds bound by Securities Act 1933 & Investment Company Act 1940 (public portfolio disclosure); hedge funds are LLPs/LLCs giving minimal disclosure to investors only. **Investors** — hedge funds open only to "accredited"/sophisticated investors (min net worth/income), min investment often $500k–$1M, no advertising. **Investment strategies** — mutual funds declare style in prospectus and face "style drift" pressure; hedge funds may pursue any strategy opportunistically (derivatives, distressed, currency, convertible bonds, emerging markets, merger arb), incl. 130/30 funds. **Liquidity** — hedge funds impose lock-up periods (up to several years) and redemption-notice requirements, enabling illiquid-asset investment. **Compensation** — mutual funds charge fixed % of assets (.5%–1.25%); hedge funds charge management fee 1%–2% of assets **plus incentive fee ~20%** of profits beyond a benchmark (often LIBOR). Incentive fee = a call option on the portfolio with strike S₀(1+r_f) (Example 26.4: σ=30%, 20% incentive → fee ≈2.4% of NAV; with 2% mgmt fee total ≈4.4%). **High water mark:** no incentive fee until fund recovers prior peak → incentivizes shutting down poor funds. **Funds of funds / feeder funds** pay incentive fees to each underlying fund even if aggregate return is poor (Example 26.5: −5% gross → −9% net after fees). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | INV-001 (alternative investments), PFL-001 (portfolio), FRM-002 (fee/option payoff) |
| linked_test | none-yet |
| source_file | `BR-88-bodie12-ch26.md` |

---

## BR-88-bodie12-ch26-002 — Hedge Fund Strategies; Statistical Arbitrage; Portable Alpha

| Field | Value |
|-------|-------|
| evidence_id | BR-88-bodie12-ch26-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 26 |
| section | 26.2 Hedge Fund Strategies; 26.3 Portable Alpha |
| page | ~884–889 |
| content_supported | **Directional vs nondirectional:** directional = bets one sector outperforms; nondirectional = exploit temporary misalignments while hedging broad exposure ("market neutral"). **Table 26.1 styles:** convertible arbitrage, dedicated short bias, emerging markets, equity market neutral, event driven, fixed-income arbitrage, global macro, long/short equity, managed futures, multistrategy, fund of funds. **Market-neutral example:** buy 29½-yr T-bond, short 30-yr on-the-run bond to capture liquidity premium as yields converge (Example 26.1); convergence arbitrage must resolve by a date. **Convertible bond arbitrage:** long convertible + short stock (bond = straight bond + call). **Statistical arbitrage:** quantitative/automated systems exploiting many small mispricings (pairs trading, data mining); not true arbitrage (profits depend on model validity). **High-frequency strategies:** electronic news feeds, cross-market/index arbitrage, electronic market making, electronic "front running". **26.3 Portable alpha / alpha transfer:** separate stock-specific alpha from market beta by shorting index futures to drive beta to zero; establish desired exposure via index products. Pure-play example: β=1.20, α=2%/mo, hedge ratio = $2.5M/(2500×$50)×1.20 = 24 E-mini S&P futures contracts sold; hedged return = 3% (1% rf + 2% alpha) + residual. Even hedged bets carry idiosyncratic risk (LTCM 1998 T-bond spread blow-up). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | INV-001 (hedge fund strategies), PFL-001 (market-neutral), ANL-005 (alpha), SEC-010 (derivatives) |
| linked_test | none-yet |
| source_file | `BR-88-bodie12-ch26.md` |

---

## BR-88-bodie12-ch26-003 — Style Analysis and Performance Measurement Difficulties

| Field | Value |
|-------|-------|
| evidence_id | BR-88-bodie12-ch26-003 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 26 |
| section | 26.4 Style Analysis for Hedge Funds; 26.5 Performance Measurement for Hedge Funds |
| page | ~890–898 |
| content_supported | **26.4 Style analysis:** regress fund returns on factors (interest rates = long T-bond return; equity market; credit = Baa−Treasury spread; FX = %Δ USD) via R_it = α_i + Σβ_ik·Factor_kt + e_it (Eq 26.3). Hedge-fund betas unconstrained (can be negative; weights need not sum to 1, reflecting shorting & leverage). Table 26.2: equity-market-neutral funds show insignificant betas; dedicated-short-bias funds large negative market betas; distressed funds load on credit; fixed-income arb load on credit spread → most funds are effectively directional. **26.5 Performance measurement problems:** (1) **Liquidity** — hedge funds hold illiquid assets; Aragon (2007) shows controlling for lock-ups makes average alpha insignificant (liquidity premium ≠ skill); (2) **Serial correlation** (Getmansky/Lo/Makarov 2004) from smoothed/stale marks → downward-biased volatility & upward-biased Sharpe/alpha; Sadka (2010): liquidity-risk exposure explains up to ~6%/yr return spread; (3) **Return manipulation** — December returns elevated near incentive-fee thresholds, marking-up illiquid positions; (4) **Survivorship & backfill bias** — attrition ~2× mutual funds; survivorship bias ~2%–4% (Malkiel & Saha 4.4%); (5) **Changing factor loadings** — opportunistic funds shift risk profile; perfect market timing looks like a free call option (kinked characteristic line); option-writing funds (Taleb) show asymmetric downside sensitivity; (6) **Tail events** — short deep-OTM puts look brilliant until a crash (Oct 1987); LTCM lost $4.6B in one day (Aug 21 1998, ~9× monthly σ), ~$1.3B in August, then bailed out. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | PFL-003 (performance evaluation), ANL-005 (alpha/beta), FRM-002 (liquidity/tail risk), INV-001 (hedge funds) |
| linked_test | none-yet |
| source_file | `BR-88-bodie12-ch26.md` |

---

## Chapter Summary

Chapter 26 covers hedge funds: hedge funds vs mutual funds (transparency, investors, strategies, liquidity, compensation — 26.1); hedge fund strategies (directional vs nondirectional, statistical arbitrage, high-frequency; 26.2); portable alpha / alpha transfer with index-futures hedging (26.3); style analysis via multi-factor regression (26.4); performance-measurement difficulties — liquidity premiums, serial correlation, return manipulation, survivorship/backfill bias, changing factor loadings, and tail events (LTCM) (26.5); fee structure — incentive fee as a call option, high water marks, funds of funds, Madoff Ponzi (26.6). Examples: LTCM, Bernard Madoff.

**Related evidence:** BR-80-bodie12-ch24 (performance evaluation); BR-87-cfinv5-ch21 (currency risk); BR-89-bodie12-ch27 (active PM theory); BR-73-ross13-ch22 (options & corporate finance)