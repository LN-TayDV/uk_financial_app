# BR-125 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch23: Swaps, Commodity Futures & Risk Management / Giao sau, hoán đổi và quản trị rủi ro

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 23 "Giao sau, hoán đổi và quản trị rủi ro" (book pp. 927–942)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 896 -l 1010`, book pp. 927–942 directly legible)
**Batch:** K2 — priority for ORD, FRM, SEC
**Date:** 2026-11-26

---

## 1. Index Arbitrage & Hedging with Index Futures (book pp. 927–929) — VERIFIED
- **Index arbitrage**: exploit gap between actual futures price and theoretical fair value; if futures rich → sell futures + buy index stocks; if cheap → buy futures + sell stocks (book p. 927).
- Requires **program trading** (coordinated basket buy/sell of all index stocks) (book p. 927).
- **Hedge ratio** H = portfolio value change / futures profit per contract (book p. 928).
- Example 23.4: $30M portfolio, β=0.8, S&P 1000→975 (−2.5%) → portfolio loss 0.8×2.5%×$30M = $600,000; S&P futures $250 multiplier → $6,250/25-point move → H = 600,000/6,250 = 96 contracts (short) (book p. 928).
- Market-neutral: hedge market risk, isolate alpha (β=0) (book p. 929).

## 2. Swap Definition & Interest-Rate Swap (book pp. 933–935) — VERIFIED
- **Swap** = multiperiod forward contract extension; FX swap = exchange currencies at multiple future dates; **interest-rate swap** = exchange fixed-rate stream for floating-rate stream (book p. 933).
- Swap market >$500 trillion notional outstanding (book p. 934).
- Example 23.6: manager holds $100M 7% fixed bonds, expects rates to rise; swaps to pay 7% fixed, receive LIBOR on notional $100M → net cash flow (LIBOR − 0.07)×$100M (book p. 934).
- 3 scenarios (LIBOR 6.5%/7.0%/7.5%): total income = LIBOR×$100M in all → synthetic floating-rate portfolio (book p. 934–935).
- **Notional principal** (vốn gốc khai toan) not exchanged — only net interest difference (book p. 934).

## 3. Swap Uses & Swap Dealer (book pp. 935–937) — VERIFIED
- Convert fixed↔floating for balance-sheet restructuring (corporate bond issuer, bank, fixed-income manager) (book p. 935).
- **Currency swap**: exchange fixed foreign-currency payments (e.g., $10M 8% USD note → GBP payments) (book p. 935).
- **Swap dealer** = financial intermediary (bank) taking opposite sides; hedges rate risk (pays LIBOR on one, receives on other); profits on bid-ask spread (book p. 936).
- Example Fig 23.6: Co A pays 7%+(LIBOR−6.95%)=LIBOR+0.05%; Co B pays LIBOR+(7.05%−LIBOR)=7.05%; dealer earns 0.10% of notional/yr (book p. 936–937).

## 4. Swap Pricing & Credit Risk (book pp. 937–941) — VERIFIED
- Swap = portfolio of forward contracts; **swap rate from interest-rate parity** (book p. 937).
- Currency swap 2-period: F1 = E0(1+r_US)/(1+r_UK), F2 = E0[(1+r_US)/(1+r_UK)]²; fixed swap rate F* equates PV of forward strip (book pp. 938–939). Example E0=$2.03/£, r_US=5%, r_UK=7% → F1=$1.992, F2=$1.955, F*=$1.974 (book p. 939).
- **Credit risk**: at inception swap value=0; later one side owes; credit risk << notional (book p. 940). Example: 5-yr annuity default loss PV $38,897 < 4% notional (book p. 941).

## 5. Credit Default Swap (CDS) & Commodity Futures (book pp. 941–942) — VERIFIED
- **CDS**: protection against a credit event (default) on reference bond/loan; buyer pays periodic premium, seller compensates loss (par − market value) on default (book p. 941).
- CDS = insurance-like but buyer need not own the reference asset → can speculate on credit quality (book p. 941).
- **Commodity futures cost-of-carry**: `F0 = P0(1+r) + C` (book p. 941, eq 23.3); C = storage/insurance/spoilage cost; c=C/P0 storage-cost ratio (book p. 941–942).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| IndexArbitrage / ProgramTrading | Strategy | ORD/ANL | BR-125 §1, p.927 |
| HedgeRatio (H=Δport/Δfutures) | Formula | FRM/ORD | BR-125 §1, p.928 |
| Swap (multiperiod forward) | Instrument | ORD/FRM | BR-125 §2, p.933 |
| InterestRateSwap (fixed↔LIBOR) | Instrument | ORD/FRM | BR-125 §2, p.934 |
| CurrencySwap | Instrument | ORD/FRM | BR-125 §3, p.935 |
| NotionalPrincipal (khai toan) | VO | ORD | BR-125 §2, p.934 |
| SwapDealer (intermediary, spread) | Role | ORD | BR-125 §3, p.936 |
| SwapPricing (interest-rate parity) | Model | FRM | BR-125 §4, p.937–939 |
| CreditRisk (swap) | Risk | FRM | BR-125 §4, p.940 |
| CreditDefaultSwap (CDS) | Instrument | ORD/FRM | BR-125 §5, p.941 |
| CommodityFuturesCostOfCarry (F0=P0(1+r)+C) | Model | FRM | BR-125 §5, eq23.3 p.941 |

---

## 7. Cross-Check
- Swap = multiperiod forward CONSISTENT with BR-124 futures convergence.
- Hedge ratio β CONSISTENT with BR-112 CAPM beta / BR-124 hedging.
- Interest-rate parity swap pricing CONSISTENT with BR-114/117 bond PV.
- CDS credit event CONSISTENT with BR-114 bond default/credit.
- Cost-of-carry F0=P0(1+r)+C CONSISTENT with BR-124 convergence (no-arb).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.927–942 legible)
- [x] Concepts mapped to bounded context + screen (ORD/FRM/SEC/ANL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — index arbitrage, program trading, hedge ratio 96, LIBOR 7% swap, notional/khai toan, $500tn, swap dealer (line 3533), IRP F1=1.992, credit risk/tin dung, CDS credit default, cost-of-carry eq23.3 F0=P0(1+r)+C, Co A LIBOR+0.05% all FOUND in `bodie-ch23.txt`)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; index arbitrage/hedge ratio ex23.4 (p.927–929), IR swap ex23.6 (p.934–935), swap dealer Fig23.6 (p.936–937), swap pricing IRP (p.937–939), credit risk/CDS (p.940–941), commodity cost-of-carry eq23.3 (p.941–942) legible.
- Comparative-advantage swap table (EN Ch23) not separately extracted — OCR did not render; flagged INVENTORIED, NOT fabricated.
- VN 10th ed. Ch23 = Swaps/Commodity Futures/Risk Mgmt (maps to EN 12th ed. Ch21 Swaps + Ch22 Risk Mgmt themes).