# BR-106-elton9-ch22-23 — Elton, Gruber, Brown, Goetzmann: Modern Portfolio Theory and Investment Analysis 9th Ed — Chapters 22–23

**Source:** ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. (754p)
**Extraction:** Chapter bodies span lines ~48355–52935 (pages ~557–629; Part 4 Security Analysis and Portfolio Theory). Ch22 @48355 (pp557–591), Ch23 @50821 (pp592–629).
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-106-elton9-ch22-001 — Duration & Convexity

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch22-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 22 |
| section | Duration; Convexity (Eq 22.1–22.4) |
| page | ~557–565 (lines 48355–49011) |
| content_supported | **Bond return = interest income + capital gain/loss** (passage of time or yield-curve shift). **Price change from passage of time:** flat 10% curve, 3-yr pure discount pays $1,000 → P3=$751.31; at t1 must yield like a 2-yr bond → P2=$826.45; return = (826.45−751.31)/751.31 = 10%. Coupon bonds have anticipated price changes (4% coupon at discount rises if market rate 10%). **Unanticipated price change** = yield-curve shift (e.g., 10%→14%); best we can do is compute **sensitivity** (duration). **Duration (D):** −D × (Δ(1+i)/(1+i)) = unanticipated return (Eq 22.1); analogous to beta; pure discount bond → **D = T** (maturity); sensitivity proportional to maturity (Table 22.1: 1-yr 1%, 5-yr 5% for 0.1% rate change). **Modified duration Dₐ = D/(1+i)** (Eq 22.1'). **Coupon bond duration = weighted average of maturities**, weights = PV of each payment / price (Eq 22.3). Duration determinants: ↑coupon→↓duration; ↑interest rate→↓duration; ↑maturity→↑duration (deep-discount exception). **Convexity (Eq 22.4):** correction term for large rate shifts (duration assumes linear, but price-yield is convex). Example: 5-yr pure discount, i 10%→12.2% (Δ=2%); duration estimate −10% vs actual −10.8% (6.4% error); convexity corrects to exact. **Positive convexity** (option-free bonds); **negative convexity** (callable bond when yield < coupon — price flattens near call price; positive above). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-209 (duration definition & pure-discount D=T), ELT-210 (modified duration; coupon-bond duration = weighted average), ELT-211 (convexity & positive/negative convexity) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch22-002 — Protecting Against Term Structure Shifts: Exact Matching & Immunization

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch22-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 22 |
| section | Protecting Against Term Structure Shifts; Exact Matching/Dedication; Immunization |
| page | ~565–569 (lines 49015–49237) |
| content_supported | **Term-structure shifts = major source of bond-portfolio risk** (like market shifts for equities). **Exact matching (dedication):** find lowest-cost portfolio whose cash flows exactly match liability outflows (Table 22.3: liabilities $100/$1,000/$2,000 vs Portfolio A exact vs Portfolio B surplus-carry-forward); passive — no changes even if yield curve shifts; two risks: default/call of cash flows, and inadequate reinvestment of carried-forward cash. **Immunization:** eliminate sensitivity by matching asset duration to liability duration; if duration rises/falls symmetrically, assets & liabilities offset (analogy: liability β=1.5 matched by asset β=1.5 → zero-beta combo). **Duration-matching logic:** single liability $100 at yr5 — buy 5-yr bond (uncertain reinvestment) or longer (uncertain price); pick maturity so coupon-reinvestment effect exactly offsets price effect. **Table 22.4:** 5-yr 13.52% coupon, duration 4 yrs; value at period 4 = 165.946 whether i=10%, 11%, or 12% (reinvestment gain offsets price loss). Immunization often matches **convexity** too (trade-off: better protection but fewer matching portfolios → higher cost). **Portfolio duration = weighted average of component durations** (Eq after 49203); **focused** strategy (bonds' duration close to liability, 9–11 for a 10-yr liability) vs **barbell** (very different durations, e.g., 5 & 15) — evidence supports focused (duration-estimation errors differ less). **Immunization is active** (duration drifts as yield curve shifts / time passes → restructuring/rebalancing needed; swaps costly). **Risks:** wrong duration measure (measure accurate for parallel shifts wrong for steepening); major shifts while unimmunized; cash-flow matching is safer (immunization from matched flows not measure accuracy) → immunized portfolio must be less costly to be chosen. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-212 (exact matching / cash-flow dedication), ELT-213 (immunization: asset-liability duration matching; convexity match), ELT-214 (focused vs barbell; immunization is active; risks) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch22-003 — Bond Portfolio Management of Yearly Returns: Indexation & Active Management

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch22-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 22 |
| section | Bond Portfolio Management of Yearly Returns; Indexation; Active Bond Management |
| page | ~569–572 (lines 49241–49543) |
| content_supported | **Year-by-year managers** (bond funds, many pensions) care about annual variability, not a single liability. **Indexation (passive):** few actively managed bond funds beat major bond indexes → many pension managers index; thousands of corporate bonds (many inactive) make proportion-holding infeasible → **cell matching**: define characteristics (category gov/corporate/utility, duration, coupon, rating); compute index % in each cell; build portfolio matching each cell's proportion (highly successful index matching). **Four active-strategy categories:** (1) **aggregate interest-rate forecasting** — shorten duration when rates expected to rise more than market anticipates, lengthen when expected to fall; price = forgone corporate return/illiquidity/under-diversification from restricting to liquid gov bonds; forecaster must be accurate & different from consensus; 60% direction accuracy is "extremely well" (need many periods for confidence); (2) **sector selection** (long-run belief a sector outperforms, e.g., junk bonds' risk premium); (3) **sector rotation** (overweight a sector expected to outperform next period, e.g., AAA corporates when default-premium spread widened and manager believes market overreacted to risk); (4) **individual bond selection / mispriced bonds** — accept ratings as accurate and pick attractive bonds in a class (yield-to-maturity or Barra/Fong theoretical-vs-actual price), or look for **misclassified** bonds (find default probability/expected loss differing from rating). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-215 (bond indexation / cell matching), ELT-216 (aggregate interest-rate forecasting & duration timing), ELT-217 (sector selection/rotation & mispriced/misclassified bonds) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch22-004 — Active Bond Selection Using Modern Portfolio Theory

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch22-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 22 |
| section | Active Bond Selection Using Modern Portfolio Theory; Estimating Expected Return; Index Models; Multi-index Models |
| page | ~572–578 (lines 49545–50045) |
| content_supported | **Expected return estimation (government noncallable):** under expectations theory next-period return = one-period spot rate; with mispricing add a mispricing-correction component (assume price adjusts to equilibrium in one period). Expected return = interest income + expected capital gain from re-pricing to equilibrium + mispricing effect. Example (Table 22.5): 5-yr 8% coupon, P0=$82 vs equilibrium $86.16 → return 15.57% = 9.76% interest + 0.74% equilibrium-value change + 5.07% mispricing. **Liquidity-premium variant (Table 22.6):** add change-in-liquidity-premium component (extra 0.32%). **Callability/default/tax:** approximate by pricing as noncallable then adding average call differential (or option models Ch23); analogous for taxes/default. **Single-index model (bonds):** Rᵢ = R̄ᵢ − Dᵢ·Δ(Δi/(1+i)) + eᵢ (Eq 22.5a); define bond index with duration Dₘ → Rᵢ = R̄ᵢ + βᵢ(Rₘ − R̄ₘ) + eᵢ (Eq 22.6), βᵢ = Dᵢ/Dₘ (measured **directly as ratio of durations**, not historical). **Multi-index models:** 5 reasons single-index inadequate (rate changes, risk-class spread, sector spread, call value, tax importance); two factors typically capture term structure (long rate + long/short spread); sensitivity estimated via constant-maturity pure discount bonds (coupon bond = weighted portfolio of pure discounts). Commercial models (Barra, Fong) are multifactor (2 term-structure + spread + option terms), used for mispricing, sensitivity control, or risk estimation. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-218 (bond expected-return estimation via equilibrium re-pricing), ELT-219 (single-index model for bonds; β = ratio of durations), ELT-220 (multi-index models; factor sensitivity estimation) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch22-005 — Bond Swaps, Interest-Rate Swaps & Duration Measures

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch22-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 22 |
| section | Swaps; Bond Swaps (Substitution, Yield Pickup, Tax); Interest Rate Swaps; Appendix A (Duration Measures) |
| page | ~578–583 (lines 50047–50311) |
| content_supported | **Bond swaps:** (1) **Substitution swap** — swap two identical-characteristic bonds with different prices (sell high/buy low); requires violation of law of one price; rare for single bonds, more likely for complex multi-bond portfolios; (2) **Yield pickup swap** — swap lower-YTM for higher-YTM of like risk/maturity; logic **tenuous** (portfolio YTM ≠ weighted average of component YTMs, so swap can *reduce* portfolio yield; higher-YTM bond may be overpriced on spot rates); (3) **Tax swap** — sell declined bond to realize capital loss, buy near-identical bond (avoid wash-sale by finding a second almost-identical bond); especially advantageous for municipals (no tax on interest, only capital loss). **Interest rate swaps:** exchange interest streams (no principal); **fixed-for-floating** most common (party A pays fixed 6%, receives 6-mo T-bill rate; Table 22.7 notional $10M, flows vary 6%→4%→7%→6%→5%→7%): reasons — cheap (~5bp spread), avoid selling assets (S&Ls keep local mortgages but duration-match), comparative advantage (low-quality firms' fixed-debt premium > variable; swap fixed↔floating with high-grade firm; only interest stream, bankruptcy costs limited). **Appendix A — Duration measures:** at least a dozen; main (flat curve, parallel shift) most used; Macaulay's 2nd (proportional spot-rate shifts); non-proportional (long rates less volatile than short, K<1); numerical estimation (Table 22.8, unprimed vs 1%-higher primed); each measure assumes a single shift pattern (additive/multiplicative/proportional). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-221 (bond swaps: substitution / yield-pickup / tax), ELT-222 (interest-rate swaps: fixed-for-floating; motivations), ELT-223 (alternative duration measures) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch23-001 — Types of Options: Calls, Puts, Warrants & Combinations

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch23-001 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 23 |
| section | Types of Options; Calls; Puts; Warrants; Combinations |
| page | ~592–598 (lines 50823–51115) |
| content_supported | **Option = contract to buy/sell a security at a price within/before a date; value contingent on underlying (contingent claim).** Option trading grew with CBOE (1973). **Call:** right to buy; European (exercise only at expiration) vs American (anytime to expiration); Mobil Nov 20 $70 American call; exercise price, expiration date; **side bet between investors** (writer issues, buyer holds) — corporation has no direct interest. Fig 23.1: call bought at $5, E=$50 — below $50 no exercise, $50–$55 loses, >$55 profits; writer opposite. Calls rarely exercised early (better to sell). **Put:** right to sell; GE $50 Dec 18; Fig 23.2 — above $50 no exercise, $45–$50 loses, below $45 profits; writer opposite; American put more likely early-exercised than call but usually better to sell (except deep in-the-money). **Warrants:** like a call but **issued by the corporation** — issuance gives company money; exercise gives company exercise price, increases shares outstanding, decreases warrants outstanding → affects firm value, valuation more complex than calls. **Combinations:** **straddle** (1 put + 1 call, same E & expiration), **strip** (2 puts + 1 call), **strap** (2 calls + 1 put); straddle buyer believes price moves substantially up/down with underestimated magnitude; writer believes near E. **Stock+option combos:** covered call (own stock + write call) trades low-price return for higher; put+stock guarantees floor. **Convertible bond** = bond + call with time-varying exercise (exercise = give up bond + sometimes cash). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-224 (calls & puts: payoffs, American vs European), ELT-225 (warrants: corporate issuance effects), ELT-226 (combinations: straddle/strip/strap; covered call; convertible) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch23-002 — Basic Characteristics of Option Values

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch23-002 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 23 |
| section | Some Basic Characteristics of Option Values; Minimum Value; Early Exercise; Put-Call Parity (Eq 23.1) |
| page | ~598–603 (lines 51157–51439) |
| content_supported | **Rational relationships (Merton 1973):** American call ≥ European call (same E/expiry); longer life ≥ shorter (all exercise opportunities + more); lower exercise price ≥ higher (holder gets same position with cash left over). **Minimum value of European call** (non-dividend): C ≥ max(0, S0 − E/(1+R)); proof via Portfolio A (call + bond worth E at expiry) vs B (stock) — A at least as desirable as B (Table 23.1) → A cannot cost less than B. **Early exercise of American call never optimal** (non-dividend/protected): American call worth more alive than dead; call price > immediate exercise value (S0 − E) because S0 − E/(1+R) > S0 − E; sell rather than exercise; if dividends/unprotected, early exercise possible (e.g., large dividend before expiry). **Put-call parity:** combine stock + put + borrowing E/(1+R_B) → payoff = call (Table 23.2). Arbitrage bounds: S0 − P − E/(1+R_B) ≤ C ≤ S0 − P − E/(1+R_L); with R_L = R_B → **C = S0 − P − E/(1+R)** (put-call parity). Caveats for American options (early put exercise, dividends) → parity approximate (Klemkosky-Resnick 1979; Gould-Galai 1974 support). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-227 (relative value bounds: American vs European, life, exercise price), ELT-228 (minimum European call value & no-early-exercise proof; put-call parity) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch23-003 — The Binomial Option Pricing Formula

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch23-003 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 23 |
| section | Valuation Models; Binomial Option Pricing Formula (Eq 23.1, Appendix A) |
| page | ~603–609 (lines 51441–51909) |
| content_supported | **Models differ by assumed share-price process** (binomial = % change binomial; lognormal = Black-Scholes). **One-period binomial:** stock $50 → $75 (u=1.5) or $25 (d=0.5); borrowing/lending rate 25% (r=1.25); E=$50; hedge ratio h = (Cu−Cd)/(uS0−dS0) = (25−0)/(75−25) = 0.5 (buy 1 share, write 2 calls → zero payoff either state). Zero-payoff portfolio → cost 0 → C = $15 (Table 23.3–23.5 confirm mispricing arbitrage). **General:** h = (Cu−Cd)/(uS0−dS0); borrow (Cd−dS0)/r; C = [h·S0 − (Cd−dS0)/r] (Eq 23.1); define P = (r−d)/(u−d); **C = [P·Cu + (1−P)·Cd]/r**. **P, 1−P are NOT probabilities** — depend only on u, d, r; call price depends on u, d, E, r, S0 (not the probability of up/down). Second derivation: riskless hedge must earn r → (investment)·r = outcome. **Multi-period:** iterative (value at t1 = one-period formula applied repeatedly); n-period formula (Appendix A): C = [S0·B(a,n,P) − E·B(a,n,P′)]/rⁿ where a = min up-moves for call to be in-the-money, B = binomial tail; inputs u, d from user-specified σ and n (u=e^{σ√(t/n)}, d=1/u). As periods → ∞ and step → 0, binomial → normal (Black-Scholes). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-229 (binomial one-period model & hedge ratio), ELT-230 (risk-neutral valuation; P not a probability), ELT-231 (multi-period binomial formula; u/d from volatility) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch23-004 — The Black-Scholes Option Valuation Formula

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch23-004 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 23 |
| section | Black-Scholes Option Valuation Formula; Using the Model; Implied Variance; Homemade Options (Eq 23.1a–c) |
| page | ~609–615 (lines 51915–52171) |
| content_supported | **Black-Scholes (as binomial periods→∞, continuous lognormal returns):** C = S0·N(d1) − E·e^{−rt}·N(d2) (Eq 23.1a), d1 = [ln(S0/E) + (r + σ²/2)t]/(σ√t), d2 = d1 − σ√t. **Key: expected return μ does NOT appear** — stock price is the numeraire; μ enters only via S0, given S0 it doesn't affect call value. Comparative statics: ↑S0/E→↑C; ↑time→↑C (asymmetric payoff); ↑r→↑C (lower PV of exercise). **Using model:** all inputs observable except σ; estimate σ from historical continuously-compounded returns (weekly → annual ×√52); convert discrete rate to continuous (r_cont = ln(1+r)); example S0=$90, E=$100, t=0.5, σ=0.5, r=0.10 → d1=0.02 (N=0.5080), d2=−0.33 (N=0.3707), C=$10.46; if market price $9.50 → buy call (or buy call + short N(d1)=0.5080 shares = **delta hedge**). **Greeks:** delta=N(d1); gamma (Δδ/ΔS), theta (Δoption/Δtime), vega (Δoption/Δσ). **Dividends:** value call as max of (call expiring before ex-date) and (call at maturity with S0 reduced by PV of dividend); example → $1.68. **Implied variance:** substitute market C, solve for σ (iterative); average/weight multiple calls (Latane-Rendleman 1976 — more weight to near-the-money; BS implied σ forecasts better than historical; Figlewski 1997). **Homemade/artificial options:** Treasury bills + dynamic stock mix replicates a put (Table 23.8: short ½ share + buy T-bills = homemade put); portfolio insurance; requires frequent rebalancing (low transaction costs & futures aid replication). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-232 (Black-Scholes formula & determinants; μ absent), ELT-233 (delta hedging; gamma/theta/vega; dividend handling), ELT-234 (implied variance; homemade options / portfolio insurance) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |

---

## BR-106-elton9-ch23-005 — Uses of Options & Conclusion

| Field | Value |
|-------|-------|
| evidence_id | BR-106-elton9-ch23-005 |
| book | ELTON9.txt — Elton, Gruber, Brown, Goetzmann, MPT 9th Ed. |
| chapter | 23 |
| section | Uses of Options; Modifying the Return Pattern; Betting on Information; Advanced Uses; Conclusion; Appendix A (Binomial Derivation) |
| page | ~615–629 (lines 52173–52935) |
| content_supported | **Uses of options:** (1) **Modifying the return pattern** — efficient frontier shifts mean/variance but not shape; options change shape. Index fund ($1,500, E[ret]=10%, σ=15%) + S&P put (E=$1,550, cost $60) → return distribution truncated: if S&P>1,550 put worthless, return = (1500−60)/1500−1 = −4%; if <1,550 return = 1500/1500−1 = 0%... worse floor ~−0.67% regardless of market (Fig 23.9). **Covered-call writing** gives income but forgoes high payoffs. (2) **Betting on information** — options let investors exploit **variance/volatility** information (option value ↑ with σ) not usable via stock alone. (3) **Advanced uses** — combine options + stock/T-bills dynamically to replicate a third security (T-bill, short stock), circumvent short-sale limits, possibly cheaper than direct purchase. **Conclusion:** contingent-claim pricing is a recent, important contribution; models value options and back out stock variance (useful portfolio input). **Appendix A:** formal multi-period binomial derivation (2-period C = [P²Cu2 + 2P(1−P)Cud + (1−P)²Cd2]/r², generalizable to n periods). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ELT-235 (options modify return distribution: protective put, covered call), ELT-236 (betting on volatility information), ELT-237 (advanced uses: dynamic replication, T-bill/short-stock synthesis, conclusion) |
| linked_test | none-yet |
| source_file | `BR-106-elton9-ch22-23.md` |