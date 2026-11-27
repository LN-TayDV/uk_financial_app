# BR-126 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch13: Empirical Evidence on Asset Pricing / Bằng chứng thực nghiệm

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 13 "Bằng chứng thực nghiệm về định giá tài sản" (book pp. 481–490)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 463 -l 515`, book pp. 481–484 directly legible)
**Batch:** K2 — priority for ANL, FRM, SEC
**Date:** 2026-11-26

---

## 1. CAPM Testing & Two-Stage Regression Problems (book pp. 481–482) — VERIFIED
- SML "too flat" implication: high-beta vs low-beta stocks relative performance vs CAPM prediction (book p. 481).
- **Two-stage regression**: (1) estimate betas via time-series regression; (2) cross-sectional regression of avg returns on betas to test SML (book p. 482).
- Problems: returns highly volatile (S&P 500 annual return SD ~40%) → low test precision; index ≠ true market portfolio; betas estimated with sampling error; investors can't borrow at risk-free rate (book p. 482).

## 2. Roll's Critique (book pp. 482–483) — VERIFIED
- Market portfolio mean-variance efficiency is the testable implication of CAPM (book p. 482).
- **If and only if** relationship between expected return-beta and market efficiency; cannot test linear relation independently (book p. 482).
- Any sample has ex-post efficient portfolios → always satisfy SML exactly (mathematical artifact) (book p. 482).
- CAPM untestable unless true market portfolio composition known (all individual assets in sample) (book p. 483).
- **Benchmark error**: using a proxy (S&P 500) that is itself inefficient, or true market inefficient — proxy efficiency doesn't imply true market efficiency (book p. 483).
- Roll-Ross, Kandel-Stambaugh: rejection of mean-variance spread may reflect proxy inefficiency, not CAPM failure; even with CAPM true, low-beta portfolios can show no significant spread (book p. 483).

## 3. Zero-Beta CAPM & Errors-in-Variables (book pp. 483–484) — VERIFIED
- Zero-beta CAPM eq13.1: `r_i − r_z = β_i(r_M − r_z)` (book p. 483, eq13.1).
- Can't observe true efficient portfolio E → use proxy M; second-pass GLS regression biased by relative efficiency of proxy (book p. 483).
- **Errors-in-variables bias**: RHS measured with error (beta) → slope biased downward, intercept biased upward (y0 too high, y1 too low vs CAPM) (book p. 484).
- **Miller-Scholes simulation**: random returns matching observed variance; simulated SML holds (y0=0, y1=r_M−r_f, y2=0) but estimated coefficients match puzzling real-data results → tests inconclusive (book p. 484).
- **Portfolio grouping** (Black-Jensen-Scholes): group stocks into portfolios to reduce firm-specific noise, improve beta/expected-return estimate precision (book p. 484). 100 stocks → 5 portfolios of 20 → residual variance ~1/20 of average (book p. 484).

## 4. APT Testing & Implications (book pp. 484–490) — INVENTORIED
- APT testable with well-diversified index; SML applied to chosen index (book p. 483).
- Portfolio grouping reduces observations for second-pass regression (book p. 484).
- No positive results supporting CAPM/APT implications from these tests (book p. 484).

---

## 5. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| TwoStageRegression (CAPM test) | Method | ANL/FRM | BR-126 §1, p.482 |
| ROLLCritique | Principle | ANL | BR-126 §2, p.482 |
| BenchmarkError (proxy inefficiency) | Issue | ANL | BR-126 §2, p.483 |
| ZeroBetaCAPM (r_i−r_z=β(r_M−r_z)) | Model | ANL/FRM | BR-126 §3, eq13.1 p.483 |
| ErrorsInVariablesBias (slope↓ intercept↑) | Issue | ANL/FRM | BR-126 §3, p.484 |
| MillerScholesSimulation | Method | ANL | BR-126 §3, p.484 |
| PortfolioGrouping (Black-Jensen-Scholes) | Method | ANL | BR-126 §3, p.484 |
| APTTestability | Principle | ANL | BR-126 §4, p.483 |

---

## 6. Cross-Check
- Zero-beta CAPM eq13.1 CONSISTENT with BR-112 §9 CAPM / zero-beta companion (eq9.12).
- Roll critique / benchmark error CONSISTENT with BR-118 EMH efficient-market proxy.
- Portfolio grouping reduces firm-specific risk CONSISTENT with BR-111 diversification.
- Errors-in-variables CONSISTENT with BR-112 index model beta estimation.

---

## 7. Quality Gate
- [x] TXT extract readable (book pp.481–484 legible)
- [x] Concepts mapped to bounded context + screen (ANL/FRM/SEC)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped (APT pp.485-490 marked INVENTORIED)
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — Roll critique, benchmark error, zero-beta eq13.1 (13.-l), errors-in-variables/sai so, Miller-Scholes, portfolio grouping/dong hoa, Black-Jensen-Scholes, two-stage/giai doan, S&P 500 SD 40%, Kandel-Stambaugh all FOUND in `bodie-ch13b.txt`)

---

## 8. Notes / Limitations
- Vietnamese OCR noisy; two-stage regression (p.482), Roll critique 5 points (p.482–483), benchmark error (p.483), zero-beta eq13.1 (p.483), errors-in-variables/Miller-Scholes/portfolio grouping (p.484) legible.
- APT empirical results pp.485–490 INVENTORIED not fully extracted — flagged for follow-up.
- VN 10th ed. Ch13 = Empirical Evidence on Asset Pricing (matches EN 12th ed. Ch13).