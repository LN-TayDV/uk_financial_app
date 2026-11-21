# BR-107-elton9-ch24-25 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 24–25

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~52941–55412 (pages ~630–658; Part 4 Security Analysis and Portfolio Theory / Part 5 Evaluating the Investment Process). Ch24 @52941 (pp630–645), Ch25 @54361 (pp648–658).
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-107-elton9-ch24-001 — Description of Financial Futures & Marking to Market

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch24-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 24 |
| section | Description of Financial Futures; Profits and Losses from Futures Contracts; Marking to Market (Table 24.1, 24.2) |
| page | ~630–633 (lines 52941–53177) |
| content_supported | **Forward contract** = commitment between two parties to exchange money for a good/service at a specified future time; price set now, no cash changes hands now (deposit/margin often required). **Futures contract** = standardized, exchange-traded, marked to market daily (P&L computed and settled day-to-day), unlike forwards settled at maturity. **Financial futures** deliver a financial instrument (stock/bond/currency/index). Organized exchanges specify: (1) amount & type of asset deliverable, (2) delivery/maturity date, (3) place & process of delivery; plus restrictions: (1) margin (good-faith deposit), (2) daily price-change limits & position limits. **Profits/losses:** purchaser = long; seller = short. Futures are zero-sum games (buyer profit = seller loss). **Marking to market example (Table 24.2, $100,000 face gov bond, price per $1,000):** forward gives a single $2,000 cash flow at maturity (day 0, price 66 vs spot 68); futures gives a series of intermediate daily cash flows (day 8: $67 → −$1,000; day 7: $68 → −$1,000; etc.) with contracts rewritten to the day's settlement price. **Aggregate lifetime P&L identical ($2,000) for forward vs futures; only timing differs** — with zero reinvestment rate an investor is indifferent, but daily cash calls make futures different from forwards. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-238 (forward vs futures; standardized exchange terms), ELT-239 (long/short; zero-sum P&L), ELT-240 (marking to market; settlement price; timing of cash flows) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch24-002 — Important Attributes of Futures Contracts (Margin, Limits, Delivery)

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch24-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 24 |
| section | Some Important Attributes of Futures Contracts; Margin; Limits; Delivery |
| page | ~633–634 (lines 53191–53219) |
| content_supported | **Three attributes affecting futures performance: margin, limits, delivery.** **Margin:** futures position involves no initial cash between parties, but an **initial margin** (good-faith deposit) is required with the broker; size related to contract size & daily value variability; futures margins small relative to other markets (e.g., ~$1,000 initial margin on $1 million T-bill future); margin can be posted as earning assets (T-bills, letters of credit). **Maintenance margin** usually 75–80% of initial; if margin falls below due to marking to market, investor must add **variation margin** in cash or the broker liquidates the position (investor liable for shortfall). **Limits:** most markets limit position size and daily price change (e.g., $1,500/day on $1M 90-day T-bill contract); when limit hit, trading essentially stops — a position may be impossible to close out at any price for days (e.g., silver), an added risk imposed despite "orderly market" intent. **Delivery:** short has options on which instrument and sometimes which day to deliver; e.g., Treasury bond futures short may deliver any gov bond with >15-yr and <25-yr maturity; **conversion factors** normalize delivered bonds to a 6% coupon equivalent (same YTM / yield to first call), though bonds are generally not equivalent and a **cheapest-to-deliver** bond exists (adds value to seller, subtracts from buyer; historically stable, prices converge). Some futures (e.g., stock index) are **cash-settled** (final settlement = market price on last trading day); <1% of futures contracts are settled by delivery — almost all closed by offsetting trade. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-241 (margin/maintenance/variation margin; price & position limits; delivery options & cheapest-to-deliver; cash settlement) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch24-003 — Valuation of Financial Futures: T-Bill & T-Bond Futures

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch24-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 24 |
| section | Valuation of Financial Futures; Treasury Bill Futures (Eq 24.1); Treasury Bond Futures (Eq 24.2–24.3) |
| page | ~635–637 (lines 53223–53493) |
| content_supported | **Valuation via law of one price:** if a particular spot–futures relationship fails, an immediate riskless profit is possible; many arbitrageurs enforce it. **T-bill futures:** hold a 151-day T-bill either (a) directly at cost P, or (b) buy a forward on a 91-day T-bill delivered in 60 days at price F plus buy a 60-day T-bill worth F at delivery (cost F/(1+R)); identical cash flows → identical cost: **P = F/(1+R)** (Eq 24.1). **Three forces enforcing equality:** (1) buy the cheapest instrument, (2) swap (sell expensive, buy cheap homemade), (3) pure arbitrage (short expensive, buy cheap; short seller incurs ~½ of 1% cost). **Marking-to-market impact on T-bill futures is trivial** — Elton-Gruber-Rentzler (1984): average $4 effect on a $1M position (75% of time within ±$31) vs ~$15,000 total 60-day cash flow at 9%; T-bill futures can be treated as forwards. **T-bond futures:** deliverable bonds ≥15-yr maturity, noncallable (or not callable 15+ yrs); standard bond = 6% coupon, conversion factors for others; usually one cheapest-to-deliver, stable over time. Two ways to buy a gov bond: (a) direct at spot P, (b) buy a bond future at F and a T-bill worth F at delivery (cost F/(1+R)); if no interim coupon: **P = F/(1+R)** (Eq 24.2); if coupon I paid before delivery, reduce by PV(I): **P − PV(I) = F/(1+R)** (Eq 24.3). Ignores marking to market; assumes known deliverable bond. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-242 (T-bill futures law-of-one-price pricing P=F/(1+R); three arbitrage forces; marking-to-market triviality), ELT-243 (T-bond futures pricing Eq 24.2–24.3; cheapest-to-deliver; conversion factors) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch24-004 — Stock Index Futures & Foreign Currency Futures

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch24-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 24 |
| section | Stock Index Futures (Eq 24.4); Foreign Currency Futures (Eq 24.5, Interest Rate Parity) |
| page | ~637–639 (lines 53497–53701) |
| content_supported | **Stock index futures** (S&P 500/100, NYSE Composite, Value Line; value-weighted); introduction facilitated by **cash settlement** (no deliverable instrument). Two equivalent alternatives: (a) direct purchase of an index fund at P, borrowing PV(D) (PV of expected dividends) so debt repaid by dividend → net outlay P − PV(D); (b) buy futures (representing same index amount) at F plus a T-bill worth F (cost F/(1+R)); equal costs: **P − PV(D) = F/(1+R)** (Eq 24.4). **Arbitrageurs:** index fund managers + brokerage firms monitor basis; when futures cheap, broker buys index part and sells fund T-bills+futures (low transaction costs, ~1/8 of a dollar not unusual); when overpriced, reverse trade (a swap); plus small highly-correlated "tracking" portfolios traded against futures. Caveats: dividend forecast risk and marking-to-market flows may correlate with the market (systematic risk). **Foreign currency futures:** two equivalent riskless instruments = domestic vs foreign riskless debt; hold foreign debt by converting dollars→pounds (1/S per dollar), investing at foreign rate RB, and writing a futures contract to convert pounds→dollars at F. Return = (1+RB)·F/S − 1; law of one price equates to domestic RD → **interest rate parity (covered): (1+RB)·F/S = 1+RD** (Eq 24.5). Holds fairly well empirically; risks: marking to market, exchange controls, and taxation of foreign returns. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-244 (stock index futures pricing Eq 24.4; cash settlement; index arbitrage / program trading), ELT-245 (foreign currency futures; covered interest rate parity Eq 24.5) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch24-005 — Uses of Financial Futures; Commodity Futures & Commodity Funds

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch24-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 24 |
| section | The Uses of Financial Futures (Hedging; Changing Investment Policy; Creating New Products); Nonfinancial Futures and Commodity Funds |
| page | ~640–645 (lines 53705–54130) |
| content_supported | **Why futures are used:** high liquidity, low transaction costs (fraction of underlying trading). **Hedging:** reduce risk by offsetting (e.g., corporation about to issue bonds sells T-bond futures to lock in rate; **basis risk** = spot corporate vs futures gov prices not moving identically; treasurer expecting T-bill investment buys T-bill futures to lock a rate; retiree hedges stock exposure by selling S&P futures). **Changing investment policy:** (a) change stock market exposure — sell/purchase index futures to lower/raise portfolio beta to any level, advantages: far lower transaction costs, preserves stock-selection ability (vs selling stocks for T-bills diluting selection alpha), direct measure of timing ability (separates timing from selection); (b) change interest-rate exposure on bonds — buy/sell futures to lengthen/shorten duration, decouples duration decision from selection (can hold illiquid higher-return corporates), basis risk small vs rate-level impact, direct measure of timing ability; historically (high-rate periods) futures were the only way to immunize liabilities longer than the longest bond; (c) change bond-stock mix in balanced funds (buy stock-index futures / sell bond futures). **Creating new products:** **alpha fund** — sell enough S&P futures so fund beta = 0 (if stock beta = 1, write futures equal to fund value); with matching dividend rate the fund earns T-bill return + alpha; replicate puts/calls via T-bills + futures (portfolio insurance cheaper via futures); products replicating T-bills+calls and bonds/stocks+puts. **Commodity futures:** reflect only *unanticipated* inflation (anticipated already priced); supply/demand/prices heavily affected by producers hedging; Roll (1985) orange-juice futures predict weather; return computation problematic (no initial outlay, margin only). **Commodity funds (Table 24.4, 1980–88, EG&R 1990):** common stocks 14.88% avg return (σ_monthly 4.91%), Shearson bond index 11.40% (σ 2.38%), commodity funds 2.26% (σ 10.4%); commodity funds are 1.22–4× as volatile as bond/stock funds, correlation 0.12 with equities and 0.03 with bonds (EG&R 1987); low returns + high volatility. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-246 (hedging & basis risk), ELT-247 (changing market/rate/bond-stock exposure via futures; timing vs selection; alpha funds; product creation), ELT-248 (commodity futures & commodity funds returns/risk) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch25-001 — Mutual Fund Industry Overview & Fund Types

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch25-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 25 |
| section | Introduction; Fund Types (Open-End, Closed-End, ETFs, UITs); Tables 25.1–25.2 |
| page | ~648–651 (lines 54361–54587) |
| content_supported | **Industry:** first mutual fund Holland 1774; first US 1824; now $24 trillion worldwide / $11.6 trillion US; mutual funds one of the two largest US financial intermediaries; ~50% of American families own funds; >50% of DC pension/IRA assets in funds. Governed by **Investment Company Act of 1940** — funds are legal entities with no employees, board of directors/trustees elected by investors, outsource all activities, must act in investors' best interest; exist as fund complexes/families (16,506 US funds; 8,684 open-end distributed by 713 families; top 10 families 53%, top 25 73%). **Four types (2011, % of assets):** open-end **89.6%**, closed-end **1.8%**, ETFs **8.1%**, UITs **<0.4%**; by number of funds: open-end 53%, closed-end 3.8%, ETFs 7.1%, UITs 36.5% (many UITs but small assets). **Open-end funds:** bought/sold any time during day but priced at **net asset value (NAV)** set at end of trading (usually 4 PM); the fund itself is the counterparty; largest type by assets & number. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-249 (mutual fund industry size, governance/1940 Act, fund complexes), ELT-250 (four fund types & asset/number shares; open-end NAV pricing) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch25-002 — Open-End Funds: Growth, Taxes & Expense Ratios

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch25-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 25 |
| section | Open-End Mutual Funds; Growth; Sector Composition; Expenses & Fees (Table 25.3, 25.4) |
| page | ~651–652 (lines 54917–55084) |
| content_supported | **Tax rules (all fund types):** to avoid taxes, funds must distribute by Dec 31 98% of ordinary income and 98% of realized net capital gains (12 months ending Oct 31); can lower capital-gain distributions by offsetting gains with losses or distributing securities to large investors. **Growth:** open-end assets $2.8T (1995) → $11.6T (2011), >9%/yr; exceeded only by ETFs (base $1B in 1995); fueled by high market returns + new inflows (private pensions = $4.68T, 36% of fund assets); net inflows ~$190B/yr (positive every year except 2008 and 2011), ~3.3%/yr of beginning assets. **Sector composition (2011):** 45% equity, 7% hybrid, 25% bond, 23% money market; historically money-market boom (check-writing) reached 77% by 1981, then bond funds grew, stock funds largest since 1993. **Expenses:** two parts — annual expense ratio + one-time front/back-end load; ICI metric adds annualized load cost, asset-weighted. **Fees fell ~50% since 1990** (Table 25.3: stock funds 2.00%→1.28%→0.93%→0.72% over 1990/2010/2011; bond funds 1.85%→0.95%→0.66%); reasons: rise of passive index funds (>13% of assets), retirement-plan ownership (lower/no loads), investor expense sensitivity (2000–2011: 75% of net new cash to 25% lowest-expense funds), economies of scale. **World:** 2010 worldwide $23.8T / US $11.6T; US largest but rest-of-world growing faster. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-251 (fund tax distribution rules; open-end growth drivers/inflows; sector composition), ELT-252 (expense ratio + sales load; ICI asset-weighted fee; fee decline reasons; economies of scale) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch25-003 — Closed-End Funds: Explaining the Discount

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch25-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 25 |
| section | Closed-End Mutual Funds; Explaining the Discount |
| page | ~653–654 (lines 55085–55150) |
| content_supported | **Closed-end funds:** hold securities, shares traded on exchange at supply/demand price that usually differs from NAV; can trade anytime market open (vs once-daily open-end); think of as company owning securities. Composition differs: **61% bond / 39% stock** (domestic: 69/31), opposite of open-end (equity-heavy). Closed-end stock funds tend to sell at a **discount** to NAV. **Explanations for the discount:** (1) capital-gain **tax overhang** — buyer shares future tax liability; but high turnover → small; Malkiel: small part of discount; LS&T (1991) note discounts should rise with returns if tax-driven but no such correlation; Brennan-Jain (2007) find some effect. (2) **Expenses vs management ability** — Kumar-Noronha (1992): positive expenses–discount relation; Cherkes et al. (2009): discount = capitalized value of services minus their cost; **Berk-Stanton (2007):** entrenched management → discount; free-to-leave management captures performance in higher fees → average fund sells at discount. (3) **Behavioral/sentiment** — Lee-Shleifer-Thaler (1990,1991), DeLong-Shleifer (1992), Chopra et al. (1993): retail investors over-optimistic/pessimistic; irrational sentiment risk is systematic, affecting retail-held assets (e.g., small stocks). (4) **Capital-market/Fama-French risk** — Elton-Gruber-Busse (1996): loadings on market, small-large and value-growth factors higher for closed-end funds than for the securities held; average market cap of held stocks $5,572M vs funds $343M; M/B 3.9 vs 0.9; higher risk → higher expected return → price below NAV. Either sentiment or FF-risk explanation can explain the persistent discount and its time variation. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-253 (closed-end fund structure/composition & discount), ELT-254 (discount explanations: tax overhang, expenses/management, sentiment, Fama-French risk) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch25-004 — Why Closed-End Funds Exist; ETFs (Creation/Deletion, Structures)

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch25-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 25 |
| section | Why Closed-End Funds Exist; Exchange-Traded Funds (ETFs) |
| page | ~654–656 (lines 55153–55211) |
| content_supported | **Why closed-end funds exist:** (1) organizational form allows holding **fewer liquid assets/less cash** — no inflows/outflows from investor purchases/redemptions, so can hold more illiquid assets (Cherkes-Sagi-Stanton 2009; Deli-Varma 2002 empirical support). (2) Ability to use **large leverage** — Elton-Gruber-Blake (2013) matched closed-end vs open-end bond funds (same manager/objectives/family): asset returns nearly identical, difference = leverage (closed-end leverage ratios averaged >50%), borrow short (floating-rate preferred stock) and invest longer-term; advantage over investor leverage from (a) tax law (municipal CEF preferred interest not taxable; nonmunicipal taxed lower than debt), (b) limited liability, (c) lower fund borrowing costs (municipal CEF preferred rate well below fed funds); leverage explains >24% of cross-sectional discount differences; discounts vary with long−short rate spread. **ETFs:** first 1993 (S&P 500); like closed-end funds (trade intraday at supply/demand price) but **shares can be created/redeemed daily** by turning in/out a basket of underlying securities → arbitrage keeps price near NAV (eliminates large-discount problem); low liquidity cost + no big NAV deviation → popularity. **Composition:** 90% of ETF assets passive in 2011 (vs 13% open-end); virtually no active ETFs until 2007. **Three organizational structures:** (1) **trust** (original "spider") — exact replication only, no security lending/futures, dividends held in non-interest-bearing account; (2) **managed fund** (most post-spider) — sampling, futures, security lending, dividend reinvestment allowed; (3) **grantor trust** ("holders") — investors hold shares directly (voting, dividends, spinoffs), can unbundle, custodian fee not management fee. **Creation/deletion mechanics (spider):** one share ≈ 1/10 of S&P 500; minimum 50,000-share orders for $3,000; creations/deletions on ~15% of trading days averaging >$100M (EG-Comer-Li 2002). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-255 (why closed-end funds exist: illiquid-asset capacity & leverage; matched-pair leverage study), ELT-256 (ETF creation/deletion & arbitrage; three organizational structures; spider mechanics) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |

---

## BR-107-elton9-ch25-005 — ETF Issues: Tracking Error, Price-NAV, Leverage & Active ETFs

| Field | Value |
|-------|-------|
| evidence_id | BR-107-elton9-ch25-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 25 |
| section | ETF Issues: Tracking Error; Price vs NAV; Performance; Price Formation; Effect of Leverage (Eq 25.1–25.2); Active ETFs; Conclusion |
| page | ~656–658 (lines 55215–55327) |
| content_supported | **Tracking error** = portfolio vs index performance; for well-diversified S&P 500 index funds R² > 0.9999 (tracking error <0.0001%, EG-Busse 2004); but sampling-based and country/sector ETFs (5% single-security limit) can have serious replication problems. **Price vs NAV:** creation/deletion keeps price near NAV (esp. end of day); Engel-Sarkar (2002): actively traded ETF premium/discount σ ≈ 15bp (< bid-ask); less actively traded (international) funds have larger, persistent deviations (several days). **Performance vs index funds/futures:** depends on index-matching skill, expenses, charter restrictions, tax; most important = handling index changes (large price moves around add/delete); skill factors: security lending, tender offers/mergers, cash policy, trading, dividend reinvestment, transaction costs, futures use; trust ETFs (spiders) hold dividends in non-interest-bearing account (disadvantage when market rises); EG-Busse (1996): expense ratio strongly predicts future performance (slope −1.09%, R² 0.788). **Tax efficiency:** ETFs distribute fewer capital gains; on redemption trustee delivers lowest-cost in-kind shares keeping high cost basis; IRS: deletion is not a taxable exchange; Poterba-Shoven (2002) found spider tax advantage but not enough to beat the index fund on other dimensions. **Price formation:** Hasbrouck (2003): S&P 500 information first incorporated in small-denomination E-mini futures; for S&P 400 mid-cap ETF and futures reflect information equally. **Leveraged ETFs:** hundreds promise multiples (2×, 3×, −2×, −3×) of daily returns, built from derivatives (loses tax efficiency; ordinary-income gains, cash creation/deletion; higher expense ratios); for short-term traders; **multi-day return ≠ m×** because re-levered daily: 2-period levered return = (1+r1·m)(1+r2·m) (Eq 25.2) vs homemade m[(1+r1)(1+r2)−1]+1 (Eq 25.1); difference = −(m²−m)r1r2; if r1r2>0 daily rebalancing higher, if r1r2<0 lower; Cheng-Madhavan (2009): high volatility + little trend → less than m× over time; still chosen for higher available leverage. **Active ETFs:** recently introduced, not yet well studied; daily portfolio posting needed for creation/deletion; daily reporting risks front-running, slowing introduction. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-257 (ETF tracking error & price-NAV deviations), ELT-258 (ETF performance vs index funds; tax efficiency; price formation), ELT-259 (leveraged ETFs daily re-levering path dependence Eq 25.1–25.2; active ETFs) |
| linked_test | none-yet |
| source_file | `BR-107-elton9-ch24-25.md` |
