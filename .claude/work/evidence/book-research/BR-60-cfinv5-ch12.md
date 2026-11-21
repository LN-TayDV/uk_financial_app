# BR-60-cfinv5-ch12 — Pike & Neale: Corporate Finance and Investment 5th Ed — Chapter 12: Identifying and Valuing Options

**Source:** CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed.
**Extraction:** PIKE5.txt — Chapter 12 spans lines ~17176–~17900 (pages ~296–311)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-60-cfinv5-ch12-001 — Options Fundamentals (Calls, Puts, European/American)

| Field | Value |
|-------|-------|
| evidence_id | BR-60-cfinv5-ch12-001 |
| book | CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed. |
| chapter | 12 |
| section | 12.1–12.2 Share Options |
| page | ~297–300 |
| content_supported | Options = right (not obligation) to buy/sell at agreed price in future; derivative assets (value from underlying). **Call option** = right to buy at exercise/strike price; **put option** = right to sell. **European** = exercise only at expiry; **American** = exercise anytime up to expiry (most UK/European traded options are American). **Premium** = price paid for option (3% quiet market to >20% volatile). **In the money** (call exercise < share price), **out of the money** (call exercise > share price). Traditional options (3 months, non-negotiable) vs traded options (standardized, LIFFE). Enigma Drugs example (share 400p): call payoff +50p if 450p, 0 if 350p. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (derivatives), ORD-010 (trading), FRM-002 |
| linked_test | none-yet |
| source_file | `BR-60-cfinv5-ch12.md` |

---

## BR-60-cfinv5-ch12-002 — Option Payoffs and Valuation at Expiry (BP Example)

| Field | Value |
|-------|-------|
| evidence_id | BR-60-cfinv5-ch12-002 |
| book | CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed. |
| chapter | 12 |
| section | 12.2 Option Payoffs |
| page | ~300–303 |
| content_supported | **Call value at expiry:** C1 = S1 − E if S1 > E, else 0 (= max(0, S1−E)); BP example share 397p, exercise 390p → at 460p call=70p, profit 53p after 17p premium; at 380p not exercised, loss = −17p (max loss = premium). **Put value at expiry:** P1 = E − S1 if S1 < E, else 0 (= max(0, E−S1)); BP put 390p, premium 12p → at 350p put=40p, profit 28p; at 370p put=20p. Speculative (Kate Casino: 1,000 calls £170 → +312% if 460p vs −100% if 380p) vs hedging (Rick Aversion: put protects shareholding, offsets loss). Break-even call = E + premium. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (option payoff), FRM-002 (hedging) |
| linked_test | none-yet |
| source_file | `BR-60-cfinv5-ch12.md` |

---

## BR-60-cfinv5-ch12-003 — Option Strategies (Straddles, Protective Put, Covered Call)

| Field | Value |
|-------|-------|
| evidence_id | BR-60-cfinv5-ch12-003 |
| book | CORPORATE-FINANCE-AND-INVESTMENT.pdf — Pike & Neale, 5th Ed. |
| chapter | 12 |
| section | 12.3 Option Strategies |
| page | ~303–305 |
| content_supported | **Straddle/double:** buy (long) or sell (short) call + put at same exercise/expiry; profit if large price move either direction (uncertainty about direction, e.g., pending announcement); loses if price stable. **Protective put:** hold shares + buy put → portfolio insurance, minimum sell price = exercise price, cost = put premium (BA shares 579p, April 550p puts @ 33p). **Covered call:** write call + hold underlying → fee income, risk-averse mildly pessimistic; offsets upside. Options can reduce risk or add value; conventional NPV may not capture flexibility (real options). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-010 (option strategies), FRM-002 (hedging), CFN-001 (real options) |
| linked_test | none-yet |
| source_file | `BR-60-cfinv5-ch12.md` |

---

## Chapter Summary

Chapter 12 covers options: calls (right to buy) and puts (right to sell), European vs American, premium, in/out of the money; payoff at expiry (call max(0,S−E), put max(0,E−S)); BP worked examples (speculation vs hedging); and option strategies (straddles, protective put, covered call) for risk reduction. Options can capture flexibility that conventional NPV ignores (real options).

**Related evidence:** BR-59-cfinv5-ch11 (CAPM/required return); BR-54-cfinv5-ch09 (portfolio); BR-56-bodie12-ch16 (risk)