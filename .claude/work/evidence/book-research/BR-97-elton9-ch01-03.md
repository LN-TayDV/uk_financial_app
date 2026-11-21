# BR-97-elton9-ch01-03 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 1–3

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~631–2204 (pages ~3–38; Part 1 Introduction). Ch1 @631, Ch2 @1091, Ch3 @1545, Ch4 @2205.
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-97-elton9-ch01-001 — The Economic Theory of Choice: Opportunity Set & Indifference Curves

| Field | Value |
|-------|-------|
| evidence_id | BR-97-elton9-ch01-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 1 |
| section | 1.1 Introduction; 1.2 The Economic Theory of Choice: An Illustration Under Certainty (Opportunity Set, Indifference Curves, The Solution, Equilibrium Interest Rates); 1.3 Multiple Assets and Risk |
| page | ~3–10 (lines 631–1015) |
| content_supported | All decision problems share elements: delineation of alternatives, selection of criteria, solution; individual solutions aggregate to market equilibrium. **Two-period certainty model:** investor receives $10,000 in each of two years; savings account yields 5%; can borrow at 5%. **Opportunity set** = straight line: C2 = $20,500 − (1.05)C1; intercept $20,500 (consume nothing in period 1 → save all → period-2 consumption $10,500 + $10,000), slope = −(1 + interest rate) = −1.05; borrowing constraint X + 0.05X = $10,000 → X = $9,524 → max period-1 consumption $19,524 (point C). Points A, B, C collinear. **Indifference curves** = utility functions representing preference for consumption in two periods; along a curve investor is equally happy; prefer more to less → higher curves dominate; curved shape from diminishing marginal rate of substitution (each extra $1 forgone in period 1 requires ever-larger $ in period 2). **Solution** = tangency of highest attainable indifference curve with opportunity set (point D). **Equilibrium interest rate:** at 5%, investor who wishes to lend $2,000 (income $10,000 − consumption $8,000); summing lender/borrower demands traces supply/demand; equilibrium = market-clearing rate where borrowing = lending; determined by investors' tastes and incomes. **Multiple assets & risk:** with certainty, two assets yielding different certain returns cannot coexist (everyone buys higher-yield); since many interest rates are observed, uncertainty must drive market returns → need more complex opportunity set. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-001 (economic theory of choice), ELT-002 (opportunity set & intertemporal budget line), ELT-003 (indifference/utility curves), ELT-004 (market-clearing equilibrium interest rate) |
| linked_test | none-yet |
| source_file | `BR-97-elton9-ch01-03.md` |

---

## BR-97-elton9-ch02-001 — Financial Securities: Taxonomy of Marketable Instruments

| Field | Value |
|-------|-------|
| evidence_id | BR-97-elton9-ch02-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 2 |
| section | 2.1 Types of Marketable Financial Securities (Money Market; Capital Market: Fixed Income, Not-So-Fixed Income, Common Stock; Derivative Instruments); 2.2 Indirect Investing |
| page | ~11–19 (lines 1091–1291) |
| content_supported | Security = legal contract representing right to receive future benefits under stated conditions; classification: direct investing (money market / capital market / derivatives) vs indirect investing (mutual funds). **Money market instruments** (maturity ≤1 year at issuance, min transaction usually >$100,000): Treasury bills (least risky, most marketable, $10,000 min, sold at discount, 91-/182-day weekly, 52-week monthly; proxy for riskless rate), repurchase agreements (repos — short-term collateralised loan, reverse repo; enable short positions for derivatives pricing), negotiable CDs, bankers' acceptances (FDIC-insured to $10,000), Eurodollars, commercial paper; **LIBOR** (rate large international London banks lend among themselves; base rate for longer-term loans, T-bill or LIBOR + fixed spread). **Capital market securities** (maturity >1 year): **Fixed income** — Treasury notes (1–10 yr) & bonds (>10 yr, some callable), federal agency securities (implicit guarantee, less liquid → slightly higher yield), municipal bonds (tax-exempt, general obligation vs revenue; taxable equivalent yield = tax-exempt yield / (1 − marginal tax rate)), corporate bonds (default risk; rated by S&P/Moody's; secured vs debentures vs subordinated debentures; indenture restrictions; usually callable). **Not-so-fixed income:** preferred stock (infinite-life bond-like, dividends not interest, no bankruptcy on non-payment, cumulative, often callable/convertible), asset-backed securities (CDO/CMO/CBO, tranches; central to 2007–08 crisis), mortgage-backed securities (GNMA pass-through, full faith & credit, interest-rate/prepayment risk; Fannie Mae/Freddie Mac; private-label subprime; SPVs). **Common stock** (residual claim, limited liability, riskiest class). **Derivatives** (contingent claims — value derived from underlying; options = call/put right, futures = obligation/delayed purchase, credit default swaps; corporate-issued = rights, warrants, convertibles). **Indirect investing:** open-end funds ( transact at NAV, front-/back-end loads) vs closed-end funds (fixed shares, trade on exchange, discount/premium to NAV). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-005 (financial securities taxonomy), ELT-006 (money market instruments), ELT-007 (fixed income & bond types), ELT-008 (equity & preferred stock), ELT-009 (derivative instruments), ELT-010 (mutual funds / indirect investing) |
| linked_test | none-yet |
| source_file | `BR-97-elton9-ch01-03.md` |

---

## BR-97-elton9-ch02-002 — Return & Risk Characteristics of Securities and Market Indexes

| Field | Value |
|-------|-------|
| evidence_id | BR-97-elton9-ch02-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 2 |
| section | 2.3 The Return Characteristics of Alternative Security Types; 2.4 Stock Market Indexes; 2.5 Bond Market Indexes |
| page | ~19–23 (lines 1293–1515) |
| content_supported | **Return** = holding period return = (change in market price + income) / beginning price (example: $100 → $105 with $5 dividend = 10%). **Risk factors:** maturity (longer = riskier), creditworthiness of issuer/guarantor, nature/priority of claim on income & assets, liquidity/market type. **Risk measure** = standard deviation of return series (formal treatment in Ch4). **Table 2.2 (Ibbotson, 1926–2011, %/yr):** US T-bills 3.6% avg / 3.1% SD; long-term government bonds 6.1% / 9.8%; large-company stocks 11.8% / 20.3%; inflation 3.1% / 4.2%; long-term corporate bonds 6.4% / 3.4%; small-company stocks 16.5% / 32.5%. Returns consistent with risk over long periods → building-block forecasting (inflation or T-bill base + historical differentials). **Term premium** = long-term Treasury − T-bill (2.5%); corporate default premium (0.3% vs governments); equity premium (large stocks 5.4% > corporate bonds; small stocks 4.7% > large). **Stock market indexes:** DJIA (since 1896; since 1928 price-weighted 30 large-cap; flaw — price weighting ≠ market-value weighting, split distortion), S&P 500 (market-cap weighted, excludes dividends), NYSE/Amex/Wilshire 5000, CRSP (dividend-inclusive), Morgan Stanley international indexes. **Bond indexes:** Barclays, FTSE, MSCI (market-weighted total-return, include interest); Ibbotson (longest history, from 1926; heterogeneous bond populations per series). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-011 (holding period return), ELT-012 (risk & return historical record — Table 2.2), ELT-013 (risk premiums / term & default & equity), ELT-014 (stock market indexes), ELT-015 (bond market indexes) |
| linked_test | none-yet |
| source_file | `BR-97-elton9-ch01-03.md` |

---

## BR-97-elton9-ch03-001 — Trading Mechanics, Order Types, Short Sales, and Margin

| Field | Value |
|-------|-------|
| evidence_id | BR-97-elton9-ch03-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 3 |
| section | 3.1 Trading Mechanics (Market Orders, Limit Orders, Short Sales, Stop Orders, Order Duration); 3.2 Margin (Long Purchase, Initial Margin, Maintenance Margin, Effect on Return, Short Sales) |
| page | ~24–30 (lines 1527–1935) |
| content_supported | **Order specifies:** security, direction (buy/sell), size, market-vs-limit. **Market order** = execute at best available price (bid/ask; spread = ask − bid = trading cost; price improvement possible). **Limit order** = worst acceptable price; execution uncertain; missed-market risk. **Short sale** = sell borrowed (street-name) securities; return to short seller = minus return of purchaser; motive — profit from decline or reduce portfolio market sensitivity. **Stop order** = conditional market order activated at stop price (stop-loss to lock gains; stop-buy to limit short-sale loss). **Order duration:** day, week/month, good-until-canceled, fill-or-kill. **Margin** = purchase with cash + borrowing; securities are collateral; hypothecation agreement. **Margin (long)** = (market value of assets − amount borrowed) / market value of assets (e.g. $5,000 AT&T, $2,000 loan → 60%; at $70 → 71.43%). **Initial margin** (set by Federal Reserve Board; has been as high as 100%; a Fed tool to influence economy). **Maintenance margin** (set by exchanges; margin call if breached; P that triggers call solves 0.25 = (100P − 2000)/100P → P ≈ $26⅔). **Effect of margin on return:** leverage accentuates gains/losses; r_c = (1/margin)·r_s − interest/price (50% margin, 6% annual: +$5 price → +17%; −$5 → −23%). **Short-sale margin** = (value of assets − market value of securities sold short) / market value of securities sold short (short $10,000, 50% initial → put up $5,000; margin = (15,000 − 10,000)/10,000 = 50%). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-016 (order types & trading mechanics), ELT-017 (short sales), ELT-018 (margin — long & short, initial vs maintenance), ELT-019 (leverage effect on return) |
| linked_test | none-yet |
| source_file | `BR-97-elton9-ch01-03.md` |

---

## BR-97-elton9-ch03-002 — Market Structure, Efficiency Characteristics, and Trading Costs

| Field | Value |
|-------|-------|
| evidence_id | BR-97-elton9-ch03-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 3 |
| section | 3.3 Markets (Characteristics of Markets, Major Markets); 3.4 Trade Types and Costs |
| page | ~31–38 (lines 1937–2161) |
| content_supported | **Market classifications:** primary (new issues) vs secondary (resale); call (trading at set intervals; verbal or computer; price limits; first-come-first-served allocation) vs continuous (immediate execution at best price; e.g. NYSE open ≈ call then continuous; Austria/Belgium call, Germany/Israel mixed); broker (agent) vs dealer (own inventory) markets; human vs electronic execution. **Desirable market characteristics:** (1) prompt, accurate information (prices, volume, bids/offers, short interest); (2) low trading costs; (3) liquidity — continuity (trade near recent prices absent news) + depth (many buyers/sellers near current price); (4) speed of information incorporation = **informational efficiency** (Ch17). **Major markets:** stock — exchanges provide listing (sponsorship) + trading; limit order book / order-driven market (orders ranked by price then time); best bid & offer (BBO); resting/passive vs aggressor order; walk-the-book; market order = infinite limit (buy) / zero (sell); flash crash May 6 2010 (Accenture $41.52 → $0.01); algorithmic order-splitting (child orders) for large institutional orders; National Market System / Reg NMS (consolidated quotes, no trade-throughs, no cross-exchange time priority); collocation / low latency; high-frequency trading (controversial). Bond markets — OTC, government bonds very liquid (5 government brokers), corporate/Ginnie Mae illiquid, high bid-ask spreads; dealers profit from (1) spread, (2) inventory value change, (3) carry. **Primary markets:** Treasury auctions (noncompetitive = market orders up to $1M at average price; competitive = limit orders, volume uncertainty); corporate issues via investment banker (firm commitment vs best efforts; IPOs abnormal first-day returns then underperform). **Clearing:** settlement ~5 days; clearing corporations net trades & guarantee (critical for options/futures). **Trade types:** information traders (perceived mispricing) vs liquidity traders (need/surplus cash); dealers gain on spread from liquidity traders, lose to informed. **Trading costs:** (1) direct — commissions + tax; (2) bid-ask spread (roundtrip); (3) price impact of large trades; costs vary with security, exchange, size; large institutions negotiate better. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-020 (market classification & structure), ELT-021 (liquidity/continuity/depth), ELT-022 (informational efficiency), ELT-023 (limit order book & market microstructure), ELT-024 (primary markets & IPOs), ELT-025 (trade types — informed vs liquidity), ELT-026 (trading costs & bid-ask spread) |
| linked_test | none-yet |
| source_file | `BR-97-elton9-ch01-03.md` |

---

## Chapter Summary

Part 1 (Introduction) lays the decision-theoretic and institutional foundation for portfolio analysis. **Chapter 1** presents the economic theory of choice via a two-period certainty model: the opportunity set is a straight intertemporal budget line (C2 = $20,500 − 1.05·C1), indifference (utility) curves capture preferences, and the optimum is their tangency (point D); aggregation across investors yields a market-clearing equilibrium interest rate determined by tastes and incomes. Because two assets with different certain returns cannot coexist, observed multiple interest rates imply uncertainty must govern returns — motivating the risk framework. **Chapter 2** catalogues financial securities — money market (T-bills, repos, CDs, bankers' acceptances, commercial paper, LIBOR), capital market fixed income (Treasury notes/bonds, agencies, municipals with taxable-equivalent yield, corporates with ratings/covenants/calls), not-so-fixed income (preferred stock, asset-backed & mortgage-backed securities), common stock, and derivatives (options, futures, CDS, corporate warrants/convertibles), plus indirect investing via open-/closed-end mutual funds. It defines holding-period return, enumerates risk factors, presents the Ibbotson historical return/risk table (1926–2011) and building-block risk premiums, and reviews stock (DJIA price-weighted, S&P 500 cap-weighted) and bond (Barclays/FTSE/MSCI/Ibbotson total-return) indexes. **Chapter 3** covers trading mechanics (market/limit/stop orders, short sales, order duration), margin (long and short, initial vs maintenance, leverage effect on return), market structure (primary/secondary, call/continuous, dealer/broker, human/electronic; desirable traits — information, low cost, liquidity, informational efficiency), major markets (exchanges, limit order book, Reg NMS, OTC bond markets, IPOs, clearing corporations), and trading costs (commissions, bid-ask spread, price impact) with informed vs liquidity traders.

**Related evidence:** BR-97-elton9-ch01-03 (this file); BR-02-elton9-* (existing Elton Ch4/24/26 records); Bodie 12th Ch2-3 (BR-12 asset classes & trading); Ross 13th Ch26-27 (BR-83/84 working capital — market context); Pike 5th Ch2 (BR-42 financial environment); CON-028 Market Microstructure (concept registry).