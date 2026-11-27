# BR-132 — Chan, Algorithmic Trading (Ch2–Ch7): Mean Reversion, Cointegration & Momentum

**Book:** Algorithmic Trading: Winning Strategies and Their Rationale — Ernest P. Chan, Wiley 2013, 225p
**File:** `Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf`
**ISBN:** 978-1-118-46014-6
**Chapters:** Ch2 The Basics of Mean Reversion (p39), Ch3 Implementing Mean Reversion (p63), Ch4 Mean Reversion of Stocks/ETFs (p87), Ch5 Mean Reversion of Currencies/Futures (p107), Ch6 Interday Momentum (p133), Ch7 Intraday Momentum (p155)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 39 -l 168`, book pp.41–134 directly legible)
**Batch:** K3 — priority for TSX, ANL, FRM
**Date:** 2026-11-26

---

## 1. Mean Reversion & Stationarity (Ch2, book pp.39–44) — VERIFIED
- Mean-reverting price: next-period change proportional to (mean − current price); gives ADF test (null: proportionality constant λ=0) (book p.41).
- Stationary price: variance of log-price increases sublinearly (slower than geometric random walk), approximated by τ^2H, H=Hurst exponent (book p.41).
- H<0.5 = stationary/mean-reverting; H=0.5 = geometric random walk; H>0.5 = trending (book p.44).
- Variance Ratio test (Lo 2001) tests null H=0.5 (book p.44).

## 2. Augmented Dickey-Fuller (ADF) Test (Ch2, book pp.41–43) — VERIFIED
- Model eq2.1: Δy(t)=λy(t−1)+μ+βt+α1Δy(t−1)+…+αkΔy(t−k)+ε (book p.42).
- Test statistic = λ/SE(λ); must be negative & more negative than critical value to reject random walk (book p.42).
- Example 2.1 USD.CAD: ADF stat −1.84 vs 90% critical −2.594 → cannot reject λ=0 (not stationary); λ negative = not trending (book pp.42–43).

## 3. Ornstein-Uhlenbeck & Half-Life (Ch2, book p.44) — VERIFIED
- Ignoring drift/lags, eq2.1 → Ornstein-Uhlenbeck mean-reverting process dy(t)=(λy(t−1)+μ)dt+dε (book p.44).
- Half-life of mean reversion = −log(2)/λ (book p.44).
- λ>0 → not mean-reverting (don't trade); λ≈0 → very long half-life (unprofitable); set lookback ≈ small multiple of half-life (book p.44).

## 4. Cointegration: CADF & Johansen Tests (Ch2–3, book pp.46–55) — VERIFIED
- Cointegration: stationary linear combination of nonstationary series; 2-series = pairs trading (long one, short other) (book p.46).
- CADF test: only for a pair; regress y on x, ADF on residuals; hedge ratio depends on which variable is independent → try both orders, pick most-negative t-stat (book pp.46–48).
- Example 2.6 EWA/EWC (Canada/Australia commodity ETFs): CADF rejects λ=0 at 95% (critical −3.359) → cointegrating (book p.48).
- Johansen test: >2 variables; generalize eq2.1 to vector/matrix Λ; rank r = # independent cointegrating portfolios; trace & eigen statistics (eigenvector decomposition of Λ); eigenvectors = hedge ratios (book pp.48–50).

## 5. Cross-Sectional Mean Reversion (Ch4, book pp.87+) — VERIFIED
- Cross-sectional mean reversion: cumulative returns of instruments in a basket revert to basket cumulative return; distinct from time-series mean reversion; statistical tests for TS mean reversion largely irrelevant (book p.~127, line 2767–2771).
- Linear cross-sectional strategy: long losers / short winners relative to basket (book p.~135, line 3325–3351).

## 6. Momentum: Causes & Types (Ch6, book pp.133–134) — VERIFIED
- 4 causes of momentum: (1) futures roll-return persistence (sign); (2) slow diffusion/analysis/acceptance of new info; (3) forced fund sales/purchases; (4) HFT market manipulation (book p.133).
- Time-series momentum: past returns positively correlated with future returns; cross-sectional momentum: relative outperformance persists (Moskowitz, Yao, Pedersen 2010) (book p.133).
- Test time-series momentum via correlation coefficient + p-value of returns at chosen lag; or sign correlation; or Hurst exponent + Variance Ratio test (reject random walk) (book p.134).
- Optimal look-back/holding = pair of past/future periods with highest positive correlation (book p.134).

## 7. Intraday Momentum (Ch7, book pp.155+) — INVENTORIED
- Intraday/higher-frequency momentum less affected by interday weakness; event-driven/breaking-news momentum (book p.133, line 624/2977, INVENTORIED).

---

## 8. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| MeanReversion / Stationarity | Signal | TSX/ANL | BR-132 §1, p.41 |
| HurstExponent / VarianceRatioTest | Metric/Test | TSX/ANL | BR-132 §1, p.44 |
| ADFTest (eq2.1, λ/SE) | Test | TSX/ANL | BR-132 §2, p.42 |
| OrnsteinUhlenbeck / HalfLife=−log2/λ | Model | TSX/FRM | BR-132 §3, p.44 |
| Cointegration (CADF/Johansen) | Test | TSX/ANL | BR-132 §4, pp.46–50 |
| PairsTrading / HedgeRatio (eigenvector) | Strategy | ORD/TSX | BR-132 §4, p.48 |
| CrossSectionalMeanReversion | Strategy | ANL | BR-132 §5 |
| TimeSeries/CrossSectionalMomentum | Signal | TSX/ANL | BR-132 §6, p.133 |

---

## 9. Cross-Check
- Hurst/VR & momentum tests CONSISTENT with BR-118 EMH weak-form anomalies (momentum/reversal) & BR-121 technical analysis.
- Cointegration/pairs trading CONSISTENT with BR-125 index arbitrage & BR-128 long-short market-neutral.
- Mean-reversion signals feed TSX forecasting & ANL risk models (plan open-Q9 recommendation).
- Time-series momentum CONSISTENT with BR-127 macro/industry rotation (momentum across sectors).

---

## 10. Quality Gate
- [x] TXT extract readable (book pp.41–134 legible)
- [x] Concepts mapped to bounded context + screen (TSX/ANL/FRM/ORD)
- [x] Every concept has Book + Chapter + Page evidence
- [x] Intraday momentum Ch7 marked INVENTORIED
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — Hurst exponent L776, H<0.5 L988, Variance Ratio L777, ADF eq2.1 L845, ADF stat -1.840744 L935, Ornstein-Uhlenbeck L1055, half-life −log(2)/λ L1089, cointegrating/CADF/Johansen L792-793, EWA L1219, critical 3.359 L1324, pairs trading L457, 4 causes slow diffusion L4430, Moskowitz L4439, time series momentum L4438, cross-sectional L804 all FOUND in `chan-ch2-7.txt`)

---

## 11. Notes / Limitations
- English text, clean extraction (no OCR issues).
- Ch4/Ch5/Ch7 full strategies INVENTORIED; Ch2–3 (mean reversion/cointegration) + Ch6 (momentum) VERIFIED.
- CORRECTION: coverage doc previously mislabeled Chan Ch2-7 as "Factor Models/Momentum/Mean Reversion/High Frequency/Pairs/ML" — actual titles are Mean Reversion (Ch2–5), Interday Momentum (Ch6), Intraday Momentum (Ch7).