# BR-127 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch17: Macroeconomic & Industry Analysis / Phân tích nền kinh tế và ngành

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 17 "Phân tích nền kinh tế và ngành" (book pp. 650–665)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 636 -l 680`, book pp. 650–654 directly legible)
**Batch:** K2 — priority for SEC, ANL
**Date:** 2026-11-26

---

## 1. Business Cycle (book pp. 650–651) — VERIFIED
- Economy cycles through expansion/contraction; duration/severity vary (book p. 651).
- **Business cycle** = recurring pattern of recession & recovery (book p. 651, Fig 17.3).
- **Peak** = transition end-expansion→start-contraction; **trough** = bottom of recession→recovery (book p. 651).
- Output/production indices fluctuate around growth trend; capacity utilization cyclical (book p. 651).

## 2. Cyclical vs Defensive Industries (book pp. 651–652) — VERIFIED
- **Cyclical industries**: above-average sensitivity to economic conditions (durable goods, capital goods producers); best at recovery start, worst in recession (book p. 651).
- **Defensive industries**: little sensitivity (food processors, utilities); stable revenue/profit; outperform in recession (book p. 652).
- Cyclical stocks → high beta (amplify market moves); defensive → low beta (book p. 652).
- Investment strategy: overweight cyclical when optimistic, defensive when pessimistic — but turning points hard to identify in real time (book p. 652).

## 3. Economic Indicators (Table 17.2) (book pp. 652–654) — VERIFIED
- **Leading indicators** (10 series, move before economy): avg weekly manufacturing hours, initial unemployment claims, new orders (consumer goods/materials), % firms reporting slower deliveries, new orders capital goods, building permits, yield curve (10yr Treasury − fed funds), stock prices (S&P 500), M2 growth, consumer expectations (book pp. 652–653).
- **Coincident indicators** (4): nonagricultural employment, personal income less transfers, industrial production, manufacturing & trade sales (book p. 653).
- **Lagging indicators** (7): avg duration of unemployment, inventory/sales ratio, unit labor cost change, avg prime rate, commercial/industrial loans outstanding, consumer debt/personal income ratio, CPI change for services (book p. 653).
- Composite leading index leads at peaks longer than at troughs (book p. 654).

## 4. Macro Policy Tools (fiscal/monetary) (book pp. 648–650) — INVENTORIED
- Fiscal policy (tax/spending), supply-side tax-rate arguments (book p. 650 region).
- Monetary policy tools to manage unemployment/inflation (book pp. 648–650, INVENTORIED).

---

## 5. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| BusinessCycle (peak/trough) | Concept | SEC/ANL | BR-127 §1, p.651 |
| CyclicalIndustry (high beta) | Classification | SEC/ANL | BR-127 §2, p.651 |
| DefensiveIndustry (low beta) | Classification | SEC/ANL | BR-127 §2, p.652 |
| LeadingIndicator (10 series) | Metric | ANL | BR-127 §3, Table17.2 p.652 |
| CoincidentIndicator (4) | Metric | ANL | BR-127 §3, p.653 |
| LaggingIndicator (7) | Metric | ANL | BR-127 §3, p.653 |
| CompositeIndex (Conference Board) | Index | ANL | BR-127 §3, p.654 |
| FiscalPolicy / MonetaryPolicy | Tool | SEC | BR-127 §4, p.648–650 (inventory) |

---

## 6. Cross-Check
- Cyclical high-beta / defensive low-beta CONSISTENT with BR-112 CAPM beta.
- Business-cycle industry rotation CONSISTENT with BR-118 EMH (turning points hard to predict).
- Leading indicators CONSISTENT with BR-126 macro forecasting caveats.
- Fiscal/monetary tools COMPLEMENT BR-114 interest-rate/bond valuation.

---

## 7. Quality Gate
- [x] TXT extract readable (book pp.650–654 legible)
- [x] Concepts mapped to bounded context + screen (SEC/ANL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped (fiscal/monetary pp.648-650 marked INVENTORIED)
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — business cycle/chu ky kinh doanh, peak/dinh, cyclical/defensive phong thu, leading/dan dat, coincident/song hanh, lagging/tre, Table 17.2, M2, Conference Board all FOUND in `bodie-ch16b.txt`)

---

## 8. Notes / Limitations
- Vietnamese OCR noisy; business cycle peak/trough (p.651), cyclical/defensive industries + beta (p.651–652), leading/coincident/lagging indicators Table 17.2 (p.652–653), composite index (p.654) legible.
- Fiscal/monetary policy pp.648–650 INVENTORIED not fully extracted.
- VN 10th ed. Ch17 = Macroeconomic & Industry Analysis (EN 12th ed. Ch17 Macro/Industry; EN Ch16 = Economy/Interest rates themes partly here).