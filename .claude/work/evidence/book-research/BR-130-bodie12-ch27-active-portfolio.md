# BR-130 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch27: Active Portfolio Management / Quản lý danh mục chủ động

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 27 "Quản lý danh mục chủ động" (book pp. 1089–1117)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 1011 -l 1143`, book pp. 1090–1112 directly legible)
**Batch:** K2 — priority for PFL, ANL, FRM
**Date:** 2026-11-26

---

## 1. Treynor-Black Model — Optimal Risky Portfolio (book pp. 1089–1091, Table 27.1) — VERIFIED
- Treynor-Black (TB) model builds optimal risky portfolio using single-index model; portfolio = passive (market-index) + active (mispriced securities) (book p. 1090).
- Diagonal model: assumes covariance matrix off-diagonal = 0 (residual returns uncorrelated) (book p. 1090).
- Table 27.1 — 8 steps: (1) initial weight w_i = α_i/σ²(e_i); (2) adjust weights; (3) active-portfolio alpha α_A = Σw_iα_i; (4) residual variance σ²(e_A)=Σw_i²σ²(e_i); (5) initial active weight w_A; (6) active beta β_A=Σw_iβ_i; (7) beta-adjust weight; (8) final weight w_A* and w_M=1−w_A* (book pp. 1090–1091).

## 2. Alpha, Information Ratio & Forecast Quality (book pp. 1110–1112) — VERIFIED
- TB portfolio weights very sensitive to large alpha values → buy/sell positions can be extreme/impractical (book p. 1112, note 1).
- Risk of active portfolio = variance of deviation from benchmark return; constraint to keep TB weights reasonable (book p. 1112, note 2).
- Alpha forecasts must be shrunk (toward zero) to reflect imperfect forecast quality; regression of prior forecasts vs actual → adjust future alphas (book p. 1112, note 3).
- Even low-quality forecasts (R²=0.001) have value — improve portfolio performance (book p. 1112, note 6).

## 3. Black-Litterman Model (book pp. 1091–1112) — VERIFIED
- Black-Litterman (BL) combines manager's personal views with market data to optimize portfolio (book p. 1112, note 4).
- TB and BL are complementary: TB leans toward security analysis; BL suits asset-allocation decisions (book p. 1112, note 5).
- BL is a generalization of TB: BL adjusts expected returns from differing views on alpha; can express relative (not just absolute) manager views (book p. 1111).
- Example: TB requires separate macro analysis per market (US vs Europe); BL supplements with independent macro forecasts and allows different portfolio sizes → international finance flexibility (book p. 1091).
- BL representation: R=[E(R_B), E(R_B)=P·E(R_B)]; α_A etc.; σ²(e) = residual variance in SCL regression eq27.6 (book p. 1111, eq27.15).

## 4. Practical Applicability (book pp. 1113–1117) — VERIFIED
- TB & BL models (1973/1992) not widely adopted in practice because alphas often unadjusted → extreme/unrealistic positions (book p. 1113).
- CFA Institute growth narrowed theory-practice gap; CFA charter now prerequisite in the industry (book p. 1113).
- High-quality active management contributes to society by pushing securities toward efficient (accurate) pricing → large economic benefit (book p. 1113).

---

## 5. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| TreynorBlackModel | Model | PFL/ANL | BR-130 §1, p.1090 |
| ActivePortfolio (alpha/residual var) | Construct | PFL/ANL | BR-130 §1, Table 27.1 |
| InformationRatio / ForecastQuality (shrinkage) | Metric | ANL/FRM | BR-130 §2, p.1112 |
| BlackLittermanModel | Model | PFL/ANL | BR-130 §3, p.1111 |
| AssetAllocation (TB vs BL) | Strategy | PFL | BR-130 §3, p.1091 |

---

## 6. Cross-Check
- Single-index model / diagonal model CONSISTENT with BR-112 index models (eq8.8/8.9/8.10).
- Alpha/beta/residual variance CONSISTENT with BR-112 (alpha, beta, firm-specific variance) & BR-116 (Jensen α, IR=α/σ(e)).
- BL combining views with market data CONSISTENT with BR-113 multifactor / Bayesian-style updating.
- Active vs passive management CONSISTENT with BR-121 EMH/limits-to-arbitrage & BR-128 hedge-fund strategies.

---

## 7. Quality Gate
- [x] TXT extract readable (book pp.1090–1112 legible; Table 27.1 steps legible)
- [x] Concepts mapped to bounded context + screen (PFL/ANL/FRM)
- [x] Every concept has Book + Chapter + Page evidence
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — Treynor-Black L10759, Black-Litterman L10727, diagonal du6'ng cheo L10783, Table 27.1 Bu6'c 1 L10797, alpha thu nh6 L13474, R2 0,00I L13499, security analysis phan tich chi1ng khoan L13494, eq27.15 L13101, CFA Vi¢n CFA L11713 all FOUND in `bodie-ch25-28.txt`)

---

## 8. Notes / Limitations
- Vietnamese OCR noisy; core (TB 8 steps, alpha/shrinkage, BL generalization, applicability) legible on pp.1090–1113.
- Full BL math derivation (eq27.1–27.15) partially legible; marked VERIFIED for the representation on p.1111.
- VN 10th ed. Ch27 = Active Portfolio Management (EN 12th ed. Ch27 Active Portfolio Management — direct match).