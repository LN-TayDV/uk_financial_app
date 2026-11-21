# BR-71-bodie12-ch21 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 21: Option Valuation

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 21 spans lines ~41413–44217 (pages ~701–748)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-71-bodie12-ch21-001 — Intrinsic Value, Time Value & Determinants of Option Values

| Field | Value |
|-------|-------|
| evidence_id | BR-71-bodie12-ch21-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 21 |
| section | 21.1 Option Valuation: Introduction |
| page | ~701–704 |
| content_supported | **Intrinsic value** = S0 − X (in-the-money call; 0 if out/at money). **Time value** = option price − intrinsic value (mostly "volatility value" from right not to exercise). As S rises, value approaches **adjusted intrinsic value** S0 − PV(X) [− PV(D) if dividends]. **Six determinants of call value (Table 21.1):** stock price S ↑; exercise price X ↓; volatility σ ↑; time to expiration T ↑; interest rate rf ↑; dividend payouts ↓. Volatility example: high-vol ($10–$50) expected payoff $6 vs low-vol ($20–$40) $3. Higher rf/T lower PV(X) → benefit call. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (option valuation), FRM-002 |
| linked_test | none-yet |
| source_file | `BR-71-bodie12-ch21.md` |

---

## BR-71-bodie12-ch21-002 — Restrictions/Bounds on Call Value & Put-Call Parity

| Field | Value |
|-------|-------|
| evidence_id | BR-71-bodie12-ch21-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 21 |
| section | 21.1 Restrictions on the Value of a Call Option |
| page | ~704–705 |
| content_supported | Call value cannot be negative (payoff ≥0). Lower bound via portfolio comparison: call on 1 share vs leveraged equity (1 share + borrowing (X+D)/(1+rf)^T); leveraged payoff = ST − X at expiration. Establishes lower bound on call value (C ≥ S0 − PV(X) − PV(D) for American; European lower bound S0 − PV(X) − PV(D)). Put-call parity relates call, put, stock & bond values. Restrictions underpin no-arbitrage bounds later used in binomial/Black-Scholes. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (option bounds), FRM-002 |
| linked_test | none-yet |
| source_file | `BR-71-bodie12-ch21.md` |

---

## Chapter Summary

Chapter 21 covers option valuation: intrinsic value (S0−X) vs time value (volatility value); adjusted intrinsic value S0−PV(X); six determinants (S↑, X↓, σ↑, T↑, rf↑, dividends↓); no-arbitrage restrictions/bounds on call value (C ≥ S0−PV(X)−PV(D)) via leveraged-equity portfolio comparison and put-call parity.

**Related evidence:** BR-70-bodie12-ch20 (options intro); BR-73-ross13-ch22 (Black-Scholes); BR-72-bodie12-ch22 (futures)