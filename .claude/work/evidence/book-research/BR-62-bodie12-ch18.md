# BR-62-bodie12-ch18 — Bodie, Kane, Marcus: Investments 12th Ed — Chapter 18: Equity Valuation Models

**Source:** Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed.
**Extraction:** BODIE12.txt — Chapter 18 spans lines ~34391–36954 (pages ~569–614)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-62-bodie12-ch18-001 — Intrinsic Value vs Market Price & CAPM Required Return

| Field | Value |
|-------|-------|
| evidence_id | BR-62-bodie12-ch18-001 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 18 |
| section | 18.1–18.2 Intrinsic Value versus Market Price |
| page | ~569–572 |
| content_supported | Book value (historical cost) vs market value vs **liquidation value** (break-up value; takeover target floor) vs **replacement cost**; **Tobin's q** = market price / replacement cost (→1 long run). **Intrinsic value V0** = PV of all cash payments (dividends + sale proceeds) at risk-adjusted rate k. **Expected HPR** E(r) = [E(D1) + (E(P1)−P0)]/P0 = dividend yield + capital gains yield; ABC ($4 div, $48→$52) = 16.7%. **CAPM required return** k = rf + β[E(rM)−rf]; ABC rf=6%, MRP=5%, β=1.2 → k=12%. Undervalued (V0>P0) → positive alpha; overvalued → short. Market cap rate = consensus k. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-030 (equity valuation), ANL-001 (CAPM) |
| linked_test | none-yet |
| source_file | `BR-62-bodie12-ch18.md` |

---

## BR-62-bodie12-ch18-002 — Dividend Discount Model (DDM) & Constant-Growth (Gordon) Model

| Field | Value |
|-------|-------|
| evidence_id | BR-62-bodie12-ch18-002 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 18 |
| section | 18.3 Dividend Discount Models |
| page | ~572–577 |
| content_supported | H-year: V0 = Σ(t=1→H) Dt/(1+k)^t + PH/(1+k)^H (Eq 18.2); perpetuity DDM V0 = Σ Dt/(1+k)^t (Eq 18.3) — price = PV of all future dividends. **Constant-growth DDM / Gordon model:** V0 = D1/(k−g) (Eq 18.4); valid only g<k; Steady State D1=$4.00, k=12%, g=5% → $57.14. Preferred stock V0 = D/k ($2/.08=$25). Price grows at g: P1=P0(1+g). **DCF/cost-of-equity:** E(r) = D1/P0 + g = k (Eq 18.5); used for regulated utilities. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-030 (DDM), CFN-003 (cost of equity) |
| linked_test | none-yet |
| source_file | `BR-62-bodie12-ch18.md` |

---

## BR-62-bodie12-ch18-003 — Present Value of Growth Opportunities (PVGO)

| Field | Value |
|-------|-------|
| evidence_id | BR-62-bodie12-ch18-003 |
| book | Investments-Textbook-12th.pdf — Bodie, Kane, Marcus, 12th Ed. |
| chapter | 18 |
| section | Stock Prices and Investment Opportunities |
| page | ~578–581 |
| content_supported | Growth only adds value if ROE>k. **Sustainable growth rate** g = ROE × b (plowback ratio b). Growth Prospects: E1=$5, k=12.5%, ROE=15%, b=60% → g=9%, P0=D1/(k−g)=$2/.035=$57.14. No-growth value E1/k=$40. **PVGO** = P0 − E1/k; P0 = E1/k + PVGO (Eq 18.6); Growth Prospects PVGO=$17.14. Cash Cow ROE=k=12.5% → PVGO=0, price $40 regardless of plowback. Dividend cuts usually signal bad news (not dividend per se); J.P. Morgan 2009 cut → price +5%. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | SEC-030 (PVGO), CFN-004 (value creation) |
| linked_test | none-yet |
| source_file | `BR-62-bodie12-ch18.md` |

---

## Chapter Summary

Chapter 18 covers equity valuation: book vs market vs liquidation value, Tobin's q; intrinsic value & CAPM required return (HPR = div yield + cap gains); DDM V0=ΣDt/(1+k)^t (Eq 18.3); constant-growth/Gordon V0=D1/(k−g) (Eq 18.4, g<k), preferred D/k; DCF k=D1/P0+g; PVGO (P0=E1/k+PVGO, g=ROE×b, growth adds value only if ROE>k).

**Related evidence:** BR-61-bodie12-ch17 (macro); BR-41-ross13-ch03 (growth rates); BR-07-benninga5-WACC-001 (cost of capital); BR-59-cfinv5-ch11 (CAPM)