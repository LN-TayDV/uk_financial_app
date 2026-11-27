# BR-121 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch12: Behavioral Finance & Technical Analysis

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 12 "Tài chính hành vi và phân tích kỹ thuật" (book pp. 448–462)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 436 -l 520`, book pp. 449–462 directly legible)
**Batch:** K2 — priority for SEC, ANL, FRM
**Date:** 2026-11-26

---

## 1. Information-Processing Errors (book pp. 449–451) — VERIFIED
- **Forecasting errors / memory bias** (Kahneman-Tversky): overweight recent vs prior experience; over-precise forecasts (book p. 449).
- **P/E effect via over-optimism** (DeBondt-Thaler): high-forecast-growth firms → too-high forecasts → initial high P/E → subsequent poor performance (book p. 449).
- **Overconfidence**: overrate accuracy of beliefs/ability; 90% of drivers rate self above average (book p. 449). Barber-Odean: men (esp. single) trade more than women; highest portfolio-turnover quintile earns ~7 percentage points lower avg return than lowest quintile → "trading is hazardous to your wealth" (book p. 450).
- **Conservatism**: too slow to update beliefs on new evidence → gradual price adjustment → momentum in stock returns (book p. 450).
- **Sample-size neglect / representativeness**: treat small sample as representative of population → overreaction & correction anomalies; best-recent-earnings stocks reversed around earnings announcements (book pp. 450–451).

## 2. Behavioral Biases (book pp. 451–453) — VERIFIED
- **Framing**: risk-averse in gains, risk-seeking in losses; choices depend on how info is described (book p. 451, Example 12.1).
- **Mental accounting** (Statman): segregate decisions into distinct "mental account layers in a pyramid of assets," each with different risk tolerance (book p. 451). Explains disposition to hold high-dividend stocks (spend income, not principal) and ride losers (book p. 452).
- **House-money effect**: willing to gamble more when ahead / after market gains (book p. 452).
- **Regret avoidance** (DeBondt-Thaler): prefer conventional (blue-chip) to avoid regret; explains value (high B/P) & small-firm effects — out-of-favor firms require more "courage," raising required return (book pp. 452–453).
- **Affect / prospect theory (Fig 12.1)**: prospect-theory value function concave over gains, convex over losses, steeper for losses (loss aversion) vs conventional concave utility (book p. 453).

## 3. Limits to Arbitrage (book pp. 456–459) — VERIFIED
- **Law of One Price** violations persist because arbitrage is risky/costly (book p. 456).
- **Siamese-twin case** (Royal Dutch/Shell, 60/40 cash-flow split): relative price diverged >17% for years; arbitrageur long-Shell/short-Royal lost heavily before convergence (book p. 457, Example 12.2; Froot-Dabora).
- **Spinoff / carve-out** (3Com/Palm 1999): stub value of 3Com negative despite ~$10/share cash — short-sale constraint (Palm shares hard to borrow) let mispricing persist ~2 months (book p. 457; Lamont-Thaler).
- **Closed-end fund puzzle** (Lee-Shleifer-Thaler): discounts/premiums co-move & correlate with small-stock returns → driven by common investor-sentiment swings (book p. 458). Pontiff: mispricing larger where arbitrage is costlier (book p. 458). Ross: premium `(Price−NAV)/NAV = (a−t)/(r+α−a)` can reconcile with rational investors (book p. 458).
- **Bubbles** (dot-com 1995–2002 NASDAQ 6× then collapse; 2000s housing bubble → 75-yr-worst financial crisis): hard to identify ex-ante (book p. 459). Example 12.3: S&P 500 justified price via constant-growth DDM `P = D/(k−g)`; tiny change in g (8%→7.4%) swings value $12.883M→$8.589M (book p. 460).

## 4. Critiques & Technical Analysis link (book pp. 460–462) — VERIFIED
- Behavioral school criticized as ad-hoc (Fama): anomalies inconsistent — some long-term reversals (overreaction), others long-term continuation (underreaction); statistical significance hard to judge (book p. 461).
- Regardless, behavioral finance yields portfolio lessons: awareness of cognitive traps + passive/index strategies avoid most traps (book p. 461).
- **Technical analysis**: exploits recurring, forecastable price patterns; prices adjust gradually toward intrinsic value (book p. 461).
- **Disposition effect** (Grinblatt-Han): investors ride losers → contributes to momentum (book p. 461).
- **Moving averages / momentum**: 50-day MA crossing above price = buy signal (pt A), below = sell (pt B); relative-strength statistics (book pp. 461–462).

---

## 5. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| BehavioralFinance | Domain principle | Shared (SEC/ANL) | BR-121 §1–2, p.448 |
| InformationProcessingError | Concept | ANL | BR-121 §1, p.449 |
| Overconfidence / Conservatism / Representativeness | Bias | ANL | BR-121 §1, p.449–451 |
| Framing / MentalAccounting / HouseMoney / RegretAvoidance | Bias | ANL | BR-121 §2, p.451–453 |
| ProspectTheory (loss aversion) | Model | ANL/FRM | BR-121 §2, Fig12.1 p.453 |
| LimitsToArbitrage | Principle | SEC/ANL | BR-121 §3, p.456 |
| LawOfOnePriceViolation | Anomaly | ANL | BR-121 §3, p.456–457 |
| ClosedEndFundPuzzle / InvestorSentiment | Anomaly | ANL | BR-121 §3, p.458 |
| MarketBubble | Phenomenon | SEC/ANL | BR-121 §3, p.459 |
| TechnicalAnalysis / MovingAverage / RelativeStrength | Method | ANL/FRM | BR-121 §4, p.461–462 |
| DispositionEffect | Anomaly | ANL | BR-121 §4, p.461 |

---

## 6. Cross-Check
- Constant-growth DDM `P=D/(k−g)` in Example 12.3 CONSISTENT with BR-115 Gordon eq18.4.
- Disposition effect / momentum CONSISTENT with BR-118 §3 weak-form momentum.
- Prospect-theory loss aversion COMPLEMENTS BR-110 risk measures (LPSD/VaR/ES behavioral rationale).
- Closed-end fund sentiment CONSISTENT with BR-120 fund NAV pricing.

---

## 7. Quality Gate
- [x] TXT extract readable (book pp.449–462 legible)
- [x] Concepts mapped to bounded context + screen (SEC/ANL/FRM)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — all 11 concept claims spot-checked present in `bodie-ch12.txt` extract; Royal/Shell 60/40, 3Com/Palm, Shleifer, Barber, Statman, Bondt/Thaler, NASDAQ, S&P 500 DDM 12,883, moving-average all FOUND)

---

## 8. Notes / Limitations
- Vietnamese OCR noisy; information-processing errors (p.449–451), behavioral biases (p.451–453), limits to arbitrage w/ Royal-Dutch/3Com/closed-end-fund cases (p.456–459), critiques + technical analysis (p.460–462) legible.
- VN 10th ed. Ch12 = Behavioral Finance & Technical Analysis (matches EN 10th ed. Ch12).