# BR-129 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch25: Global Investing / Đa dạng hóa toàn cầu

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 25 "Đa dạng hóa toàn cầu" (book pp. 1009–1056)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 1011 -l 1143`, book pp. 1010–1011 directly legible)
**Batch:** K2 — priority for PFL, SEC, ANL
**Date:** 2026-11-26

---

## 1. Global Stock Markets & Market Cap Distribution (book pp. 1010–1011) — VERIFIED
- Investors can invest in ~100 countries; by 2011, 52 countries had equity markets with total national market cap > $1 trillion (book p. 1010).
- Distinction "developed" vs "emerging" markets; FTSE uses 14 criteria; 25 countries classified developed (book p. 1010, footnote 1).
- Table 25.1: US < 40% of world equity market cap — world total $38.2 trillion (2011), US $13.9 trillion = 36.4% (book p. 1010).
- Developed countries = 68% of global GDP (2010) and 85% of world market cap (book p. 1010).

## 2. Emerging Markets & Growth (book p. 1011) — VERIFIED
- Passive strategy: portfolio of 3 largest countries' stocks = 64% of world portfolio value (2011), still well diversified (book p. 1011).
- Active managers seek high-growth emerging markets; China/Russia growing >33%/year in 21st century (book p. 1011).
- Table 25.2: 20 largest emerging markets = 24% of world GDP; BRICS market-cap/GDP still <70% (China only 11% of GDP) → strong expected growth (book p. 1011).
- de Soto (2000): legal system / property rights (company law, clear business regulation, asset ownership) is key to economic growth; market cap/GDP positively correlated with wealth (Fig 25.1) (book p. 1011).

## 3. Exchange Rate Risk (book pp. 1012–1015) — VERIFIED
- Two unique risks of international investment: exchange rate risk & political risk (book p. 1012).
- Example 25.1: US investor $20,000 in UK stock at E0=$2/£ → £10,000; if E1=$1.80/£, £10,000 → $18,000 = $200 loss vs initial (book p. 1012).
- Dollar return on UK stock = (1 + r_UK)·(E1/E0) − 1; = UK return + % change in exchange rate (book p. 1012).
- Table 25.3A: annual SD of exchange-rate changes 9.13% (Japanese yen) to 13.87% (Australian dollar) vs USD, 2001–2011 (book p. 1013).
- Exchange-rate volatility ≈ 70% of stock volatility; Solnik (1999) 1971–1998 USD/Canada SD 4.8% to 12% (yen) (book p. 1013).
- Exchange rate risk largely diversifiable: low correlation among major currencies (Table 25.3B) (book p. 1013).

## 4. Hedging Exchange Rate Risk (book pp. 1014–1015) — VERIFIED
- Hedge via forward/futures/foreign-exchange transactions at fixed forward rate F0 (book p. 1014).
- Example: F0=$1.93/£ locks risk-free dollar return = 6.15% (covered interest-rate parity) (book p. 1014).
- Covered interest parity eq25.2: [1 + r1(UK)]·f0/E0 = 1 + r1(US) (book p. 1015).
- Perfect hedging difficult; can also hedge by investing in risk-free asset of foreign country (book p. 1015).

## 5. Political Risk (book pp. 1016–1018, Table 25.3/25.8) — VERIFIED
- Political risk components (PRS Group): external conflict, corruption, military in politics, religious tensions, law & order, ethnic tensions, democratic accountability, bureaucracy quality (book p. 1016, Table 25.3).
- Composite political-risk scores: Norway 90.0, Canada 82.75, Japan 80.0, US 77.25, China 76.25, India 70.5, Turkey 63.5 (Jan 2011) (book p. 1016, Table 25.8).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| GlobalMarketCap | Metric | SEC/ANL | BR-129 §1, p.1010 |
| DevelopedVsEmergingMarket | Classification | SEC/ANL | BR-129 §1, p.1010 |
| ExchangeRateRisk | Risk | PFL/FRM | BR-129 §3, p.1012 |
| CoveredInterestParity eq25.2 | Formula | FRM | BR-129 §4, p.1015 |
| CurrencyHedge (forward/futures) | Strategy | FRM/ORD | BR-129 §4, p.1014 |
| PoliticalRisk (PRS components) | Risk | SEC/ANL | BR-129 §5, p.1016 |
| InternationalDiversification | Strategy | PFL | BR-129 §1–3 |

---

## 7. Cross-Check
- Covered interest parity eq25.2 CONSISTENT with BR-125 swap pricing via interest-rate parity (F1=E0(1+rUS)/(1+rUK)).
- Currency hedge via forward/futures CONSISTENT with BR-124 futures hedging & BR-125 forward pricing.
- Exchange-rate risk diversifiable CONSISTENT with BR-111/BR-112 diversification & systematic/firm-specific risk.
- Global market cap / developed-vs-emerging CONSISTENT with BR-127 macro/industry analysis (global macro context).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.1010–1011 legible; Table 25.1/25.2/25.3 legible)
- [x] Concepts mapped to bounded context + screen (PFL/SEC/ANL/FRM)
- [x] Every concept has Book + Chapter + Page evidence
- [x] Political-risk detail pp.1016–1018 marked VERIFIED (components + scores)
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — 36,4%/38,2/13,9 (Table 25.1 L142-143), rui ro ty gia L108, rui ro chfnh tr L59, eq25.2 [l+r1(UK)]f0/E0=1+r1(US) L1829, F0=1.93 L1810, FTSE 14 tieu chi L160, BRICS L188, de Soto L199, Solnik L1518 all FOUND in `bodie-ch25-28.txt`)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; core (global markets, market cap, exchange-rate risk, hedging, political risk) legible on pp.1010–1016.
- Later sections (international asset allocation, performance attribution pp.1020–1056) INVENTORIED not fully extracted.
- VN 10th ed. Ch25 = Global Investing/Diversification (EN 12th ed. Ch25 Globalization/International).