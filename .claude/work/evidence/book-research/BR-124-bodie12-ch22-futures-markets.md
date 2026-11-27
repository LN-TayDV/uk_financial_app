# BR-124 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch22: Futures Markets / Thị trường giao sau

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 22 "Thị trường giao sau" (book pp. 889–895+)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 771 -l 900`, book pp. 889–895 directly legible)
**Batch:** K2 — priority for ORD, FRM, SEC
**Date:** 2026-11-26

---

## 1. Market Mechanics & Clearinghouse (book pp. 889–890) — VERIFIED
- Electronic trading (Globex); CBOT+CME merged 2007 → CME Group (book p. 889).
- **Clearinghouse** becomes counterparty to both long and short; its net position = 0; guarantees performance (book p. 889, Fig 22.3).
- **Reversing trade**: close a long position by instructing broker to open a short; exchange nets positions to zero (book p. 890).
- **Open interest** = number of contracts outstanding (longs = shorts) (book p. 890).
- Only ~1–3% of futures contracts result in actual delivery; most closed before expiry (book p. 890).

## 2. Margin & Marking to Market (book pp. 890–892) — VERIFIED
- **Margin account**: cash/collateral (e.g., T-bills) ensuring performance; both sides post margin (book p. 890).
- Initial margin 5–15% of contract value; higher-volatility assets require more (book p. 891).
- **Marking to market**: daily settlement of accumulated profit/loss into margin account (pay-as-you-go) (book p. 891).
- Example: futures 724→726¢/lb × 5,000 lb = $100/contract credited to long, debited short (book p. 891).
- **Maintenance margin**: if account falls below, margin call to restore initial level (book p. 891, Example 22.1: 5% maint, 10% initial $3,620; 37¢ drop triggers call).
- Daily P&L long = F_t − F_0; short = F_0 − F_t (book p. 890).

## 3. Convergence Property & Cash Settlement (book pp. 892–893) — VERIFIED
- **Convergence property**: at expiry futures price = spot price (arbitrage forces equality) (book p. 892).
- Total long profit to expiry = F_r − F_0 = P_r − F_0 (since F_r = P_r) (book p. 892).
- Example 22.2 marking-to-market silver: 5-day futures path, cumulative = F_r − F_0 = $550 (book p. 892).
- **Cash settlement**: stock-index futures (S&P 500, NYSE) settle in cash = $250 × index value at expiry (book p. 893). Example: index 1,200 → $300,000.

## 4. Regulation, Price Limits, Tax (book pp. 893–894) — VERIFIED
- **CFTC** regulates futures markets; exchanges set price limits (e.g., copper $1/oz daily band) (book p. 893).
- Price limits do not prevent equilibrium price changes, only delay trading (book p. 894).
- **Tax**: daily mark-to-market means taxes due year-end on cumulative P&L; 60% long-term / 40% short-term (book p. 894).

## 5. Hedging vs Speculation & Leverage (book pp. 894–895) — VERIFIED
- **Speculator**: profits from futures price changes (long if expect rise, short if expect fall); lower transaction cost + leverage vs spot (book p. 894).
- **Leverage** (Example 22.4): 10% margin on oil $91.86×1,000 = $9,186; $2 (2.18%) oil rise → $2,000 profit ≈ 21.8% on margin = 10× leverage (book p. 895).
- **Hedger**: uses futures to protect against adverse price moves (book p. 894).
- Example 22.5: oil distributor sells 100 Feb contracts to hedge 100,000 barrels; locks total revenue at F_0=$91.86 regardless of spot P_r (book p. 895).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| FuturesContract | Instrument | ORD/FRM | BR-124 §1, p.889 |
| Clearinghouse (counterparty, net 0) | Mechanism | ORD | BR-124 §1, p.889 |
| OpenInterest / ReversingTrade | Concept | ORD | BR-124 §1, p.890 |
| Margin (initial/maintenance) / MarginCall | Mechanism | ORD/FRM | BR-124 §2, p.890–891 |
| MarkingToMarket (pay-as-you-go) | Mechanism | ORD/FRM | BR-124 §2, p.891 |
| ConvergenceProperty (F_r=P_r) | Principle | FRM | BR-124 §3, p.892 |
| CashSettlement (index futures $250×) | Mechanism | ORD | BR-124 §3, p.893 |
| PriceLimit / CFTC | Regulation | SEC/ORD | BR-124 §4, p.893 |
| Hedging / Speculation / Leverage | Strategy | ORD/FRM | BR-124 §5, p.894–895 |

---

## 7. Cross-Check
- Convergence F_r=P_r CONSISTENT with BR-122 put-call parity no-arbitrage.
- Leverage/margin CONSISTENT with BR-121 prospect theory (house-money) & BR-110 risk.
- Cash settlement index futures CONSISTENT with BR-112 index underlying.
- Hedging complements BR-117 bond immunization (risk-management theme).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.889–895 legible)
- [x] Concepts mapped to bounded context + screen (ORD/FRM/SEC)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — clearinghouse/bu tru, open interest, marking-to-market, maintenance margin/duy tri, convergence property (line 12898 "tinh chat hoi tu"), cash settlement $250, CFTC, price limits/copper (line 13005-6), tax 60/40, leverage 21.8% ex22.4, 100,000 barrels ex22.5, Globex/CME 2007 all FOUND in `bodie-ch20.txt`)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; clearinghouse (p.889), margin/marking-to-market (p.890–891), convergence/cash settlement (p.892–893), hedging/leverage examples 22.4/22.5 (p.894–895) legible.
- Extract ends at book p.895; hedging strategies (basis, cross-hedge, index hedging) pp.895+ INVENTORIED for follow-up.
- VN 10th ed. Ch22 = Futures Markets (maps to EN 12th ed. Ch20 Futures/Forwards).