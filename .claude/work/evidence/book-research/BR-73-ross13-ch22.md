# BR-73-ross13-ch22 — Ross, Westerfield, Jaffe & Jordan: Corporate Finance 13th Ed — Chapter 22: Options and Corporate Finance

**Source:** Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed.
**Extraction:** CF_ROSS13.txt — Chapter 22 spans lines ~58742–62208 (pages ~677–721)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-73-ross13-ch22-001 — Call and Put Option Payoffs at Expiration

| Field | Value |
|-------|-------|
| evidence_id | BR-73-ross13-ch22-001 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 22 |
| section | 22.2–22.4 Call/Put Options; Selling Options |
| page | ~679–682 |
| content_supported | **Call option** = right to buy asset at fixed price (exercise) in period; at expiration value = Stock price − Exercise price (if S>X), else 0; "hockey stick" diagram; limited liability (holder loses only premium). Example 22.1: TIX call exercise $150, S=$200 → $50; S=$100 → 0. **Put option** = right to sell at exercise price; value at expiration = $50 − Stock price (if S<$50), else 0; Example 22.2: BMI put exercise $150, S=$100 → $50; S=$200 → 0. Call valuable when S>exercise; put valuable when S<exercise. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (option payoffs), ORD-010 |
| linked_test | none-yet |
| source_file | `BR-73-ross13-ch22.md` |

---

## BR-73-ross13-ch22-002 — Option Pricing: Two-State & Black-Scholes Models

| Field | Value |
|-------|-------|
| evidence_id | BR-73-ross13-ch22-002 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 22 |
| section | 22.7–22.8 Valuing Options; An Option Pricing Formula |
| page | ~691–699 |
| content_supported | Bounding call value; factors determining call value (S, X, σ, T, rf, dividends). **Two-state option model** (binomial): replicate option payoff with stock + risk-free bond (risk-neutral valuation); no-arbitrage. **Black-Scholes model**: C = S×N(d1) − X×e^(−rf×T)×N(d2); inputs S, X, rf, T, σ; derived from no-arbitrage/dynamic hedging; N() = cumulative normal. Dividend-paying stock call worth less (dividends lower S). Volatility ↑ → call value ↑ (asymmetric payoff). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (Black-Scholes), FRM-002 |
| linked_test | none-yet |
| source_file | `BR-73-ross13-ch22.md` |

---

## BR-73-ross13-ch22-003 — Stocks/Bonds as Options & Real Options

| Field | Value |
|-------|-------|
| evidence_id | BR-73-ross13-ch22-003 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 22 |
| section | 22.9–22.11 Stocks and Bonds as Options; Real Options |
| page | ~699–711 |
| content_supported | **Firm as call options:** equity = call option on firm value (strike = debt face value); limited liability → equity holders control exercise. **Firm as put options:** debt holders own firm minus a put (they are short a put on firm value; default = put to stockholders). Loan guarantees. **Real options:** managerial flexibility (mergers/diversification, capital budgeting, investment in real projects) has option value; conventional NPV ignores flexibility. Option value from ability to expand/abandon/defer. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (real options), CFN-001 (capital budgeting) |
| linked_test | none-yet |
| source_file | `BR-73-ross13-ch22.md` |

---

## Chapter Summary

Chapter 22 covers options & corporate finance: call/put payoffs at expiration (hockey stick; limited liability); option valuation (two-state/binomial, Black-Scholes C=S·N(d1)−X·e^(−rfT)·N(d2)); stocks & bonds as options (equity=call on firm value, debt=firm minus put); real options (managerial flexibility in mergers, capital budgeting, abandonment/deferral) that NPV ignores.

**Related evidence:** BR-71-bodie12-ch21 (option valuation); BR-74-ross13-ch23 (executive options/startup); BR-60-cfinv5-ch12 (Pike options)