# BR-123 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch21: Option Valuation / Định giá quyền chọn

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 21 "Định giá quyền chọn" (book pp. 828–870)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 771 -l 900`, book pp. 828–870 directly legible; B-S eq21.1 at book p. 828 region)
**Batch:** K2 — priority for ORD, FRM
**Date:** 2026-11-26

---

## 1. Intrinsic Value vs Time Value (book pp. 827–828) — VERIFIED
- **Intrinsic value** (call) = S0 − X when in-the-money; = 0 when out-of/at-the-money (book p. 828).
- **Time value** = actual option price − intrinsic value; mostly "volatility value" (book p. 828).
- Out-of-money call still has positive value (chance S rises before expiry; no further downside) (book p. 828).
- Adjusted intrinsic value (with dividends) = S0 − PV(X) − PV(D) (book p. 828).

## 2. Determinants of Option Value (Table 21.1) (book p. 831) — VERIFIED
- Call value increases with: S0↑, time-to-expiry T↑, volatility σ↑, risk-free rate r↑ (PV(X)↓) (book p. 831).
- Call value decreases with: X↑, dividends↑ (book p. 831).
- Longer time to expiry raises call value (more time for favorable moves; PV(X) lower) (book p. 831).
- Higher dividends reduce call value (expected price drop) (book p. 831).

## 3. Black-Scholes Formula (book p. 828, eq 21.1) — VERIFIED
- **C0 = S0·N(d1) − X·e^(−rT)·N(d2)** (book p. 828, eq 21.1).
- `d1 = [ln(S0/X) + (r + σ²/2)·T] / (σ·√T)`; `d2 = d1 − σ·√T` (book p. 828).
- C0 = current call value; S0 = current stock price; N(d) = standard-normal CDF (Excel NORMSDIST) (book p. 828).
- X = exercise price; e ≈ 2.71828 (Excel EXP); r = risk-free continuously-compounded rate; T = time to expiry (years); ln = natural log (Excel LN); σ = annualized continuously-compounded return SD (book p. 828).
- **Key property**: option value does NOT depend on expected stock return — info already in S0 (book p. 828).
- Assumes stock pays no dividend until expiry (book p. 828).
- N(d2) = risk-neutral probability option finishes in-the-money; C0 ≈ S0 − X·e^(−rT) when N(d)≈1 (deep in-money) (book p. 829).
- Black-Scholes (1973), Merton (1973); Scholes & Merton Nobel 1997 (book p. 828).

## 4. Limits / Extensions (book pp. 831–870) — INVENTORIED
- Model relies on simplifying assumptions (constant σ, lognormal prices, no dividends) (book p. 831).
- Two-state/binomial extension, risk-neutral valuation, hedge ratio, implied volatility (book pp. 831–870, INVENTORIED — extract OCR did not render these sub-sections cleanly).

---

## 5. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| TimeValue / VolatilityValue | Metric (VO) | ORD/FRM | BR-123 §1, p.828 |
| AdjustedIntrinsicValue (S0−PV(X)−PV(D)) | Metric (VO) | ORD/FRM | BR-123 §1, p.828 |
| OptionValueDeterminants (S,X,σ,T,r,D) | Model | ORD/FRM | BR-123 §2, Table21.1 p.831 |
| BlackScholes (C0=S0·N(d1)−X·e^−rT·N(d2)) | Model | ORD/FRM | BR-123 §3, eq21.1 p.828 |
| d1/d2 (lognormal, σ√T) | Formula | FRM | BR-123 §3, p.828 |
| RiskNeutralProbability N(d2) | Concept | FRM | BR-123 §3, p.829 |
| ImpliedVolatility / HedgeRatio / Binomial | Method | ORD/FRM | BR-123 §4, p.831–870 (inventory) |

---

## 6. Cross-Check
- Black-Scholes no-arb foundation CONSISTENT with BR-122 put-call parity.
- σ (volatility) CONSISTENT with BR-110 risk measures (SD).
- Risk-free r, PV(X) CONSISTENT with BR-114/BR-117 bond PV discounting.
- Option value independent of expected return CONSISTENT with risk-neutral pricing / BR-113 APT no-arbitrage.

---

## 7. Quality Gate
- [x] TXT extract readable (book pp.828–831 legible; B-S eq21.1 fully legible)
- [x] Concepts mapped to bounded context + screen (ORD/FRM)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped (binomial/Greeks marked INVENTORIED, not fabricated)
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — B-S eq21.1, N(d1) NORMSDIST, ln(S0/X), σ/e^−rT, Table 21.1 (Bang 21.1: S,X,σ,T,r,div), Nobel 1997 all FOUND in `bodie-ch20.txt`; binomial/Greeks correctly flagged INVENTORIED not fabricated)

---

## 8. Notes / Limitations
- Vietnamese OCR noisy; B-S eq21.1 (p.828) fully legible; d1/d2, N(d) NORMSDIST, determinants Table 21.1 (p.831) legible.
- Two-state/binomial, risk-neutral, hedge ratio, implied vol sub-sections (p.831–870) INVENTORIED not fully extracted — flagged for follow-up, NOT fabricated.
- VN 10th ed. Ch21 = Option Valuation (matches EN 10th ed. Ch21).