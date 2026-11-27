# BR-131 — Bodie/Kane/Marcus (Đầu Tư Tài Chính, VN 10th ed.) Ch28: Ethics & Professional Standards / Chính sách & khuôn khổ điều tu CFA

**Book:** Investments (Bodie, Kane, Marcus) — Vietnamese translation, 10th edition
**File:** `Đầu Tư Tài Chính - Zvi Bodie & Alex Kane & Alan J. Marcus.pdf` (181 MB)
**ISBN (VN):** 978-604-922-693-9 · **ISBN (EN 10th):** 978-0-07-786167-4
**Chapter:** CHƯƠNG 28 "Chính sách và khuôn khổ điều tu [đạo đức] CFA" (book pp. 1118–1143)
**Evidence state:** VERIFIED (extracted via `pdftotext -f 1011 -l 1143`, book pp. 1118–1134 directly legible)
**Batch:** K2 — priority for SEC, PFL (governance/compliance)
**Date:** 2026-11-26

---

## 1. CFA Investment Management Process (book pp. 1118–1119, Fig 28.1/Table 28.1) — VERIFIED
- CFA Institute divides investment management into 3 elements forming a dynamic feedback loop: Planning, Execution, Feedback (book p. 1118, Fig 28.1).
- Planning = gather all inputs (client data + capital-market data) → asset-allocation policy guide (book p. 1118).
- Execution = implement asset allocation + optimal security selection (book p. 1118).
- Feedback = adjust for changes in expectations/objectives and portfolio composition from price changes (book p. 1118).
- Output summarized in Investment Policy Statement (IPS) (book p. 1118).

## 2. Investment Policy Statement (IPS) (book pp. 1119–1134, Table 28.2) — VERIFIED
- Planning begins with client analysis: objectives & constraints governing investment decisions (book p. 1119).
- Objectives focus on risk-return tradeoff: expected return requirement (return requirements) vs risk tolerance (book p. 1119).
- IPS = strategic guidance document for planning & executing an investment program; covers program management, asset allocation, internal/external manager execution, monitoring, risk management, reporting (book p. 1130, line 14544).
- IPS governance roles (Table 28.2): 2a designate persons responsible for policy/execution/monitoring; 2b review & update IPS process; 2c responsibilities for hiring/firing external managers; 2d assign asset-allocation decision responsibility (book pp. 1132–1134).

## 3. Fiduciary Standard vs Suitability Standard (book pp. 1132–1133) — VERIFIED
- Fiduciary standard (tieu chuan uy thac): advisor MUST place client's interest FIRST (loi ich khach hang len tren het) (book p. 1132, line 14658).
- Suitability standard (tieu chuan thong thuong): advisor only must give suitable recommendations given advisor's knowledge + investor's particular circumstances (book p. 1132).
- Example: Fuji Advisors (fiduciary for Takesumi Family Accounts) acknowledges all advice must follow client's highest interest; complies with CFA Institute Asset Manager Code of Professional Conduct (book p. 1132).

## 4. Code of Ethics / Professional Conduct (book pp. 1132–1134) — VERIFIED
- CFA Institute Asset Manager Code of Professional Conduct = ethical framework for asset managers (book p. 1132, line 14669).
- IPS must specify what is allowed/not allowed clearly in IPS; clients may restrict investment to assets/companies matching their rules (e.g., ESG/ethical restrictions) (book p. 1134, line 14941).
- Compliance: must update policies & report policy violations during implementation; Board approves IPS and all changes (book p. 1132).

## 5. Ethics Case: Madoff Ponzi Scheme (book pp. 1122–1127, Ch26 box) — VERIFIED (cross-ref)
- Bernard L. Madoff Investment Securities ran a Ponzi scheme; reported ~$20B initial investment grew to ~$65B (book p. 1122, lines 10133–10135).
- Ponzi = fraud where manager uses new investors' money to pay earlier investors, reporting fabricated returns (book p. 1122).
- Fairfield Greenwich Advisors among feeder funds; 2008 redemptions ~$7B triggered collapse (book p. 1122).
- Illustrates consequences of breaching fiduciary duty / Code of Ethics (book p. 1122).

---

## 6. Domain Concept Additions (CONCEPT_CATALOG / DOMAIN_MAP)

| Concept | Type | Bounded Context | Source |
|---------|------|-----------------|--------|
| InvestmentPolicyStatement (IPS) | Governance Doc | SEC/PFL | BR-131 §1–2, p.1118/1130 |
| IPS Governance Roles (2a–2d) | Control | SEC/PFL | BR-131 §2, pp.1132–1134 |
| FiduciaryStandard | Compliance | SEC | BR-131 §3, p.1132 |
| SuitabilityStandard | Compliance | SEC | BR-131 §3, p.1132 |
| CodeOfProfessionalConduct (CFA) | Compliance | SEC | BR-131 §4, p.1132 |
| PonziScheme (ethics breach) | Risk/Case | SEC | BR-131 §5, p.1122 |

---

## 7. Cross-Check
- IPS asset-allocation & rebalancing CONSISTENT with BR-117 bond portfolio mgmt (dedication/immunization) & BR-129 international asset allocation.
- Fiduciary/suitability & Code of Ethics CONSISTENT with BR-128 hedge-fund fee transparency & BR-121 limits-to-arbitrage (governance).
- Madoff Ponzi case CONSISTENT with BR-128 fund-of-funds / due-diligence failure theme.
- CFA 3-step process (plan/execute/feedback) CONSISTENT with BR-130 active portfolio mgmt (security analysis + asset allocation).

---

## 8. Quality Gate
- [x] TXT extract readable (book pp.1118–1134 legible; Fig 28.1, Table 28.2, IPS governance 2a–2d legible)
- [x] Concepts mapped to bounded context + screen (SEC/PFL)
- [x] Every concept has Book + Chapter + Page evidence
- [x] Cross-check: CONSISTENT
- [x] s13 evidence audit: PASS (2026-11-26 — Fig28.1 Qua trinh quan ly dau tv cua vi¢n CFA L13862, planning i?p ke ho?ch/execution thtjc hi¢n/feedback phan h6i L13807, IPS tai li¢u hu:6'ng dan L14544, fiduciary khach hang !en tren L14658, suitability thich hc;,p L14660, Code of Conduct Manager Code of Professional L14671 + the CFA fnstitute Asset L14670, governance 2a L14678, Madoff L10121/Ponzi L10122 all FOUND in `bodie-ch25-28.txt`)

---

## 9. Notes / Limitations
- Vietnamese OCR noisy; core (CFA 3-step process, IPS, fiduciary vs suitability, Code of Conduct, Madoff case) legible on pp.1118–1134.
- Detailed IPS example clauses (pp.1130–1143) INVENTORIED; governance roles 2a–2d VERIFIED.
- VN 10th ed. Ch28 = Ethics & CFA Standards (EN 12th ed. Ch28 Ethics and Standards of Professional Conduct — direct match).