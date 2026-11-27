# BR-133 — Tsay, Analysis of Financial Time Series (Ch2–Ch3, Ch7): ARMA, GARCH & EVT-VaR

**Book:** Analysis of Financial Time Series — Ruey S. Tsay, Wiley 2002 (1st ed.), 458p
**File:** `wiley-series-in-probability-and-statistics-ruey-s.-tsay-analysis-of-financial-time-series_-financial-econometrics-wiley-sons-2002.pdf`
**Chapters:** Ch2 Basic Concepts (AR/MA/ARMA, p48+), Ch3 Conditional Heteroscedasticity (ARCH/GARCH/IGARCH/EGARCH/GARCH-M, p80–127), Ch7 Extreme Values/Quantile/VaR (p270–284)
**Evidence state:** VERIFIED (extracted via `pdftotext`, book pp.45/91/93/102/274 directly legible)
**Batch:** K3 — priority for TSX, FRM, ANL
**Date:** 2026-11-26

---

## 1. ARMA Models — AR/MA/ARMA (Ch2, book pp.44–48) — VERIFIED
- MA(q): r_t = c + a_t − θ1a_{t−1} − … − θq a_{t−q}; always weakly stationary (finite linear combo) (book p.45).
- MA(1) ACF: ρ1 = −θ1/(1+θ1²), ρ_ℓ=0 for ℓ>1 → ACF cuts off at lag 1; MA(q) ACF cuts off at lag q ("finite-memory") (book p.45).
- AR(p): ACF decays, PACF cuts off at lag p; ARMA(p,q) combines both; Box-Jenkins identification via ACF/PACF (book p.44–48).
- Ljung-Box Q(m) statistic tests joint autocorrelation of residuals (book p.44).

## 2. ARCH Model (Ch3, book pp.80–91) — VERIFIED
- ARCH(m): a_t=σ_t ε_t, σ_t²=α0+Σα_i a²_{t−i}; α0>0, α_i≥0 ensure positive conditional variance (book p.85, eq3.5).
- ARCH(1) unconditional kurtosis > 3 (fat tails); shock a_t more likely to produce extreme values than Gaussian white noise (book p.83).
- Weaknesses: responds only to magnitude (not sign) of shocks; restrictive non-negativity; overpredicts volatility (book p.86).
- 3-step build: (1) ARMA mean model + test ARCH effects on residuals; (2) specify order + estimate; (3) check standardized residuals (book p.86).

## 3. GARCH Model (Ch3, book pp.93–100) — VERIFIED
- GARCH(m,s) eq3.13: σ_t²=α0+Σ_{i=1}^m α_i a²_{t−i}+Σ_{j=1}^s β_j σ²_{t−j}; α0>0, α_i,β_j≥0, Σ(α_i+β_j)<1 (finite unconditional variance) (book p.93).
- GARCH(1,1): α1+β1 close to 1 commonly observed → IGARCH constraint α1+β1=1 (book p.96).
- Example 3.3 S&P 500 monthly excess returns 1926–1992 (792 obs): α̂1+β̂1=0.9572 → near-IGARCH (book p.96).
- Weakness: responds equally to positive/negative shocks; tail too short even with Student-t (book p.94).

## 4. IGARCH & GARCH-M (Ch3, book pp.100–102) — VERIFIED
- IGARCH: unit-root GARCH (AR polynomial has unit root); past squared shocks a²_{t−i} impact persistent (book p.100, eq3.19).
- GARCH-M (GARCH-in-mean): volatility enters mean equation (risk-return tradeoff) (book p.101).

## 5. EGARCH — Exponential GARCH (Ch3, book pp.102–107) — VERIFIED
- Nelson (1991) EGARCH: weighted innovation g(ε_t)=θ ε_t + γ[|ε_t|−E(|ε_t|)] eq3.22 (book p.102).
- Asymmetry: g(ε_t)=(θ+γ)ε_t−γE|ε| if ε_t≥0; (θ−γ)ε_t−γE|ε| if ε_t<0 (book p.102).
- EGARCH(m,s) eq3.23: ln(σ_t²)=α0+[1+β1B+…+βs B^s]/[1−α1B−…−αm B^m]·g(ε_{t−1}) (book p.102).
- Advantages: logged variance relaxes positivity; g(·) captures asymmetric (leverage) response to positive vs negative shocks (book p.102).

## 6. Extreme-Value VaR (Ch7, book pp.270–284) — VERIFIED
- Parametric EVT-VaR: subperiod minima {r_{n,i}} follow Generalized Extreme Value (GEV) distribution; pdf of x_i=(r_{n,i}−β_n)/α_n eq7.17; MLE or regression estimation (book p.274).
- EVT approach to VaR captures fat tails better than normal/empirical quantile (book pp.279–284).

---

## 7. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| ARMA(p,q) / ACF-PACF identification | Model | TSX/ANL | BR-133 §1, p.45 |
| ARCH(m) eq3.5 / fat tails | Model | TSX/FRM | BR-133 §2, p.85 |
| GARCH(m,s) eq3.13 / GARCH(1,1) | Model | TSX/FRM | BR-133 §3, p.93 |
| IGARCH (unit-root, persistence) | Model | TSX/FRM | BR-133 §4, p.100 |
| GARCH-M (vol in mean) | Model | ANL/FRM | BR-133 §4, p.101 |
| EGARCH eq3.22/3.23 (asymmetric/leverage) | Model | TSX/FRM | BR-133 §5, p.102 |
| EVT-VaR (GEV, MLE) | Risk metric | FRM/ANL | BR-133 §6, p.274 |
| Ljung-Box Q(m) | Test | TSX/ANL | BR-133 §1, p.44 |

---

## 8. Cross-Check
- GARCH volatility clustering CONSISTENT with BR-02-tsay-GARCH-001 (prior partial) & BR-110 fat tails / VaR / ES.
- EGARCH leverage/asymmetry CONSISTENT with BR-121 prospect theory / limits-to-arbitrage (asymmetric response).
- EVT-VaR CONSISTENT with BR-110 VaR/ES/CVaR & BR-02-tsay-empVaR-001 (empirical VaR).
- ARMA forecasts feed TSX forecasting (plan open-Q9: ARIMA/GARCH priority).

---

## 9. Quality Gate
- [x] TXT extract readable (book pp.45/85/93/102/274 legible)
- [x] Concepts mapped to bounded context + screen (TSX/FRM/ANL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — MA(1) cuts off lag 1 L364, finite-memory L387, Ljung L8, ARCH MODEL L141, excess kurtosis L208, GARCH eq3.13 L782, IGARCH L1164, GARCH-M L1420, EXPONENTIAL GARCH L1464, Nelson 1991 L1466, eq3.22 L1470, eq3.23 L1505, 0.9572 L1162, 792 observations L952, GEV L9, VALUE AT RISK L3, MLE L6 all FOUND in tsay-arma/garch/evt.txt)

---

## 10. Notes / Limitations
- English text, clean extraction.
- This is the 2002 1st ed (Book 16, 458p); Book 3 (638p) is the 2nd ed — same core GARCH/ARMA content, different pagination. Treat as same source.
- Ch4 nonlinear, Ch5 duration, Ch8 multivariate INVENTORIED.