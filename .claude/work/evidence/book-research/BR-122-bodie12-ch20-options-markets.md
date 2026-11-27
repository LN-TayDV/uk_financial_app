# BR-122 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch20: Options Markets / Thị trường quyền chọn

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 20 "Thị trường quyền chọn" (book pp. 783–828)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 771 -l 900`, book pp. 783–828 directly legible)
**Batch:** K2 — priority for ORD, FRM, SEC
**Date:** 2026-11-26

---

## 1. Option Contract Basics & OCC (book pp. 783–784) — VERIFIED
- **Call** = right to buy at exercise/strike price X; **Put** = right to sell at X (book p. 783).
- **Options Clearing Corporation (OCC)** guarantees contract performance; writer posts initial margin (book p. 783).
- Margin requirement = part of option value when deep in-the-money; margin call if requirement exceeds initial (book p. 783).
- Holder needs no margin (only exercises if profitable); no further cash risk after purchase (book p. 783).
- Writer of covered call posts stock as collateral; uncovered (naked) writer posts cash + premium (book p. 783).

## 2. Option Types (book pp. 783–785) — VERIFIED
- **Index options**: on S&P 500, NASDAQ 100, S&P 100 (OEX), SPX, NDX, DJX; cash-settled (book p. 784). Example: S&P 1400, X=1390 → payoff (1400−1390)×$100 = $1,000/contract (book p. 784).
- **Futures options**: right to buy/sell a futures contract; payoff = futures price − X (book p. 784).
- **Foreign-currency options**: on currency or currency futures; differ in spot vs futures settlement (book pp. 784–785).
- **Interest-rate options**: on Treasuries, T-bills, LIBOR/Euribor, Eurodollar futures (book p. 785).

## 3. Value at Expiration / Intrinsic Value (book pp. 785–786) — VERIFIED
- **Call intrinsic value at expiry** = max(S_T − X, 0); holder exercises only if S_T > X (book p. 785).
- FinCorp example: X=$100, S=$110 → exercise, pay $100, sell at $110, net $10/share (book p. 785).
- **Put intrinsic value at expiry** = max(X − S_T, 0) (book p. 786).

## 4. Put-Call Parity (book pp. 800–805, eq) — VERIFIED
- **Put-call parity theorem**: `P = C − S0 + PV(X) + PV(dividends)` (book p. 805, eq; also p. 800 region).
- Equivalently `C − P = S0 − PV(X) − PV(dividends)` (book p. 805).
- No-arbitrage linkage between call, put, stock, and PV(strike); violated parity ⇒ arbitrage (book p. 800).
- Example: X=$50, S0=$38 put + stock vs call (book p. 805 problem 10).

## 5. Other Embedded Options / Applications (book pp. 806–828) — INVENTORIED
- Callable bonds, convertible securities, warrants as embedded options (book pp. 806–828).
- Index-linked CDs, SPINs, stub-value situations reference option valuation (book p. 828 region).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| Option (Call/Put) | Instrument | ORD/FRM | BR-122 §1, p.783 |
| StrikePrice (X) / ExercisePrice | VO | ORD | BR-122 §1, p.783 |
| OptionsClearingCorp (OCC) / Margin | Mechanism | ORD | BR-122 §1, p.783 |
| IndexOption / FuturesOption / CurrencyOption / RateOption | Instrument | ORD/FRM | BR-122 §2, p.783–785 |
| IntrinsicValue (call max(S−X,0)) | Metric (VO) | ORD/FRM | BR-122 §3, p.785 |
| PutCallParity (P=C−S0+PV(X)+PV(D)) | Theorem | ORD/FRM | BR-122 §4, p.805 |
| CoveredCall / NakedWriter | Strategy | ORD | BR-122 §1, p.783 |

---

## 7. Cross-Check
- Put-call parity CONSISTENT with BR-123 Black-Scholes (no-arb foundation).
- Intrinsic value max(S−X,0) CONSISTENT with BR-123 time/intrinsic value decomposition.
- Index options on S&P/NASDAQ CONSISTENT with BR-112 index models (underlying = market index).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.783–828 legible)
- [x] Concepts mapped to bounded context + screen (ORD/FRM/SEC)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — OCC, NASDAQ index options, futures/currency/LIBOR options, FinCorp intrinsic value, put-call parity PV(X) all FOUND in `bodie-ch20.txt`)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; option types (p.783–785), intrinsic value (p.785–786), put-call parity P=C−S0+PV(X)+PV(D) (p.805) legible.
- VN 10th ed. Ch20 = Options Markets (matches EN 10th ed. Ch20).