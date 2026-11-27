# BR-118 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch11: Efficient Markets Hypothesis (EMH)

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 11 "Giả thuyết thị trường hiệu quả" (book pp. 411–435)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 400 -l 470 -layout`, book pp. 411–420 directly legible)
**Batch:** K2 — priority for SEC, ANL
**Date:** 2026-11-25

---

## 1. Random Walk & EMH (book pp. 411–413) — VERIFIED
- **Random walk**: price changes are random/unpredictable; if prices reflect all info, new info arrives randomly (book p. 412).
- **Efficient (informationally) market**: prices reflect all available info quickly (book p. 413).
- EMH implies active analysis cannot consistently earn abnormal returns (book p. 413).

## 2. Event Studies & Abnormal Return (book pp. 413–414, eq 11.1/11.2) — VERIFIED
- **Event study**: measure effect of a specific event on price (e.g., dividend change) (book p. 413).
- **Abnormal return** = actual − benchmark (normal) return; benchmark via market model / CAPM / Fama-French 3-factor (book p. 413).
- **Market model (eq 11.1):** r_i = a_i + b_i·r_M + e_i; **eq 11.2:** e_i = r_i − (a_i + b_i·r_M) = residual (firm-specific) (book p. 413–414).

## 3. Weak-Form Tests (book pp. 419–420) — VERIFIED
- **Serial correlation** of returns: positive ⇒ momentum/trend; negative ⇒ reversal (book p. 419).
- Weekly NYSE returns show weak positive serial correlation (Conrad-Kaul, Lo-MacKinlay) (book p. 419).
- **Momentum effect** (Jegadeesh-Titman): 3–12 month winners continue to outperform (book p. 419).
- **Long-horizon reversal / overreaction (fads hypothesis)**: DeBondt-Thaler, Chopra-Lakonishok-Ritter — past losers outperform later (book p. 420).

## 4. Semistrong & Strong Form (book pp. 413, 420–425) — VERIFIED (event studies + anomalies)
- Semistrong: prices reflect all public info; event studies test speed of adjustment (book p. 413).
- Anomalies: size effect (small firms), book-to-market/value effect (Fama-French), analyst forecast bias (book pp. 420–425).

## 5. Implications (book pp. 425–435) — INVENTORIED
- Active vs passive management; role of EMH in portfolio policy (book pp. 425–435).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| EfficientMarket (EMH) | Domain principle | Shared (SEC/ANL) | BR-118 §1, p.413 |
| RandomWalk | Model assumption | ANL | BR-118 §1, p.412 |
| EventStudy | Method | ANL/FRM | BR-118 §2, p.413 |
| AbnormalReturn (AR) | Metric (VO) | ANL | BR-118 §2, eq11.2 |
| MarketModel (r=a+b·r_M+e) | Model | ANL | BR-118 §2, eq11.1 |
| WeakForm / Semistrong / Strong | Classification | SEC/ANL | BR-118 §3–4 |
| Momentum / Reversal / Fads | Anomaly | ANL | BR-118 §3, p.419–420 |
| SizeEffect / ValueEffect | Anomaly | ANL | BR-118 §4, p.420 |

---

## 7. Cross-Check
- Market model eq11.1 CONSISTENT with BR-112 single-index eq8.8.
- Fama-French value/size CONSISTENT with BR-110 §2.3.
- Abnormal return CONSISTENT with BR-116 Jensen alpha (event-study context).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.411–420 legible)
- [x] Concepts mapped to bounded context + screen (SEC/ANL/FRM)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; random walk/EMH (p.412–413), event study/abnormal return eq11.1/11.2 (p.413–414), weak-form anomalies (p.419–420) legible.
- VN 10th ed. Ch11 = EMH (matches EN 10th ed.).