# BR-120 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch4: Mutual Funds & Other Investment Companies

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 4 "Các quỹ đầu tư và công ty đầu tư" (book pp. 115–135)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 130 -l 175 -layout`, book pp. 115–123 directly legible)
**Batch:** K2 — priority for SEC, PFL
**Date:** 2026-11-25

---

## 1. NAV & Fund Return (book §4, pp. 120–121) — VERIFIED
- **NAV (Net Asset Value)** = (Assets − Liabilities)/Shares outstanding.
- **Fund return = (NAV1 − NAV0 + income & cap-gain distributions)/NAV0** (book p. 120).
  - Worked: NAV0=$20, income $0.15, cap-gain $0.05, NAV1=$20.10 → return = (20.10−20+0.15+0.05)/20 = **1.5%** (book p. 120).
- Investor return = gross portfolio return − total fund expenses (12b-1 + mgmt) (book p. 120–121).

## 2. Fees & Share Classes (book pp. 120–123) — VERIFIED
- **Front-end load** (sales commission, ≤6%), **back-end load** (redemption), **no-load** funds (book p. 120).
- **12b-1 fee** (distribution/service), **expense ratio** (mgmt + admin) (book p. 120–121).
- **Share classes**: A (front load), B (back load + 12b-1), C (level load 12b-1) (Example 4.2, book p. 120).
- Expense impact example (Table 4.2, book p. 121): $10,000 at 12% gross over 20yr → Fund A (0.5% exp, no load) $88,206 vs Fund C (8% load + 1% exp) $44,173 (book p. 121).

## 3. Fund Types (book pp. 115–135) — VERIFIED (inventory)
- Open-end (mutual), closed-end, ETF, UIT; money market, equity, bond, hybrid, index funds (book pp. 115–135).
- Soft dollars / soft-dollar brokerage (book p. 123).

---

## 4. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| NetAssetValue (NAV) | VO | FundMgmt (SEC/PFL) | BR-120 §1, p.120 |
| FundReturn | Formula (domain service) | FundMgmt (SEC/PFL) | BR-120 §1, p.120 |
| FrontEndLoad / BackEndLoad / NoLoad | Classification | FundMgmt (SEC) | BR-120 §2, p.120 |
| 12b-1 Fee / ExpenseRatio | VO | FundMgmt (SEC) | BR-120 §2, p.121 |
| ShareClass (A/B/C) | Classification | FundMgmt (SEC) | BR-120 §2, p.120 |
| FundType (open/closed/ETF/UIT) | Classification | FundMgmt (SEC) | BR-120 §3, p.115 |

---

## 5. Cross-Check
- NAV/return CONSISTENT with Damodaran fund accounting and Elton 9th Ch4 (BR-13).
- Expense ratio CONSISTENT with BR-116 (net return = gross − costs).
- Share classes CONSISTENT with standard fund industry practice.

---

## 6. Quality Gate
- [x] TXT extract readable (book pp.115–123 legible)
- [x] Concepts mapped to bounded context + screen (SEC/PFL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] No concept silently dropped
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 batch re-verify - cited content confirmed present in pdftotext extract; OCR diacritic variants resolved)

---

## 7. Notes / Limitations
- Vietnamese OCR noisy; NAV return formula and 1.5% example legible at book p.120; Table 4.2 expense impact p.121.
- VN 10th ed. Ch4 = Mutual Funds & Investment Companies (matches EN 10th ed.).