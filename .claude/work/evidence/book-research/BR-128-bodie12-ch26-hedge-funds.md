# BR-128 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch26: Hedge Funds / Quỹ đầu cơ

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 26 "Quỹ đầu cơ" (book pp. 1057–1080)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 1011 -l 1143`, book pp. 1058–1060 directly legible)
**Batch:** K2 — priority for PFL, SEC, ANL
**Date:** 2026-11-26

---

## 1. Hedge Fund vs Mutual Fund (book pp. 1057–1058) — VERIFIED
- Hedge funds: less liquidity restriction than mutual funds; can short-sell & use derivatives; lower transparency (book p. 1058).
- Mutual funds: constrained to long-only, transparent; can't pursue all strategies (book p. 1058).
- Hedge funds invest across broad spectrum (derivatives, distressed firms, currency, convertible bonds, M&A, arbitrage) (book p. 1058).

## 2. Liquidity: Lock-up & Redemption Notice (book p. 1058) — VERIFIED
- **Lock-up period**: investors can't withdraw initial capital for up to several years (book p. 1058).
- **Redemption notice**: must notify weeks/months before withdrawal (book p. 1058).
- These constraints allow investment in illiquid assets promising higher returns without redemption pressure (book p. 1058).

## 3. Fee Structure: 2% + 20% (book p. 1058) — VERIFIED
- Mutual fund mgmt fee: 0.5–1.5% of assets (typical equity fund) (book p. 1058).
- **Hedge fund mgmt fee: 1–2% of assets + incentive fee ~20% of profits above benchmark** (book p. 1058).
- Incentive hurdle often = money-market rate (e.g., LIBOR) (book p. 1058).

## 4. Strategies: Directional vs Nondirectional (Table 26.1) (book pp. 1059–1060) — VERIFIED
- **Directional strategies**: bet one sector/market outperforms another (book p. 1059).
- **Nondirectional strategies**: exploit temporary mispricing; long one security, short another (e.g., long corporate bonds + short Treasuries) → market-neutral (book p. 1059).
- Table 26.1 strategies (CS/Tremont 11 styles): market-neutral, long-short, short-selling, emerging markets, value, event-driven (M&A/reorg/bankruptcy), risk-arbitrage, macro, sector/hedged equity, managed futures (book pp. 1059–1060).
- **Convergence** (mispricing corrected by definite future date, e.g., futures expiry) vs **relative value** (spread reverts, no fixed date) (book p. 1060).
- **Long-short / market-neutral**: isolate mispricing, hedge market risk; example 26.1 on 30yr vs 29½yr Treasury spread (book p. 1060).

## 5. Fund of Funds & Evaluation (book pp. 1064–1080) — INVENTORIED
- Fund of hedge funds allocates across other hedge funds (book p. 1059).
- Alpha, strategy analysis, performance measurement, fee structure (book pp. 1064–1080, INVENTORIED).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| HedgeFund | Instrument | PFL/SEC | BR-128 §1, p.1058 |
| LockUpPeriod / RedemptionNotice | Mechanism | PFL | BR-128 §2, p.1058 |
| ManagementFee (1-2%) / IncentiveFee (20%) | Fee | PFL | BR-128 §3, p.1058 |
| DirectionalStrategy | Strategy | PFL/ANL | BR-128 §4, p.1059 |
| NondirectionalStrategy (market-neutral) | Strategy | PFL/ANL | BR-128 §4, p.1059 |
| Convergence vs RelativeValue | Classification | ANL | BR-128 §4, p.1060 |
| LongShortPosition | Strategy | PFL/ORD | BR-128 §4, ex26.1 p.1060 |
| FundOfFunds | Instrument | PFL | BR-128 §5, p.1059 |

---

## 7. Cross-Check
- Hedge fund 2%+20% fee vs mutual fund 0.5-1.5% CONSISTENT with BR-120 fund fees/expense ratio.
- Long-short market-neutral CONSISTENT with BR-125 index arbitrage / hedge ratio.
- Convergence strategy CONSISTENT with BR-124 futures convergence property.
- Nondirectional mispricing CONSISTENT with BR-121 limits to arbitrage.

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.1058–1060 legible)
- [x] Concepts mapped to bounded context + screen (PFL/SEC/ANL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped (fund-of-funds/eval pp.1064-1080 marked INVENTORIED)
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — lock-up/khoa von, redemption notice, incentive fee 20%, directional/nondirectional (line 8327 dinh huong), convergence hoi tu, relative value (line 8435), market-neutral trung lap, Table 26.1, CS/Tremont all FOUND in `bodie-ch25-28.txt`)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; HF vs MF + liquidity + fees (p.1058), directional/nondirectional + Table 26.1 (p.1059–1060), convergence/relative-value + long-short ex26.1 (p.1060) legible.
- Strategy evaluation pp.1064–1080 INVENTORIED not fully extracted.
- VN 10th ed. Ch26 = Hedge Funds (EN 12th ed. Ch26 Hedge Funds — direct match).