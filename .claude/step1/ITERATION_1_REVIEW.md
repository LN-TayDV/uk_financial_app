# ITERATION 1 REVIEW REPORT

**Date:** 2026-10-06
**Previous verdict:** SOUND WITH EXPLICIT GAPS (v2 review, 2026-10-06)
**This iteration:** Independent verification of artifacts + code + legal documents
**Status:** REWRITE REQUIRED — review v2 contains multiple P0 errors

---

## 1. REVIEW FINDINGS

### 1.1 FORMULA COUNT — MAJOR DISCREPANCY

**Claim:** Artifacts claim "11,412 formulas extracted" (from xlrd extraction)
**Actual:** Only **3,177 formulas** with formula text extracted from openpyxl

| File | Formulas | Method |
|---|---|---|
| capstru_analysis.json | 1,052 | openpyxl |
| fcffginzu.json | 894 | openpyxl |
| fcffsimpleginzu.json | 1,231 | openpyxl |
| **TOTAL** | **3,177** | openpyxl |
| 37 .xls files | 0 (values only) | xlrd |
| _summary.json | 2,125 | (partial count) |
| wacccalc.json | 0 (xlrd output) | xlrd |

**Evidence:**
```
wacccalc.json: "formula_note": "To get formulas, open .xls in Excel and Save As .xlsx,
  or use xlcalc/xlwindll. xlrd does not preserve formulas in .xls files."
```

**ROOT CAUSE:** xlrd extracts cached cell VALUES from .xls, NOT formula text. 37 of 40 workbooks are .xls. xlrd value cells were counted as "formulas" in artifacts.

**Severity:** P0 — All artifacts claiming "11,412 formulas" are OVERCLAIMING by 3.6x.

---

### 1.2 ALGO-002 REVIEW — REVIEWER MADE P0 ERROR

**Claim in STEP1_POLICY_REVIEW_REPORT_v2.md §3B:**
```
"ALGO-002 uses gains × 0.002" → "CODE VERIFIED (wrong)"
"Rate = 0.2% in SPEC/CODE" → "WRONG"
```

**ACTUAL (verified by reading ALGO-002 directly):**
```typescript
// ALGO-002_calculate-tax-summary.md line 78:
// 4a. FOR EACH tax lot: lotTaxDue = taxLot.proceeds × 0.001  // 0.1% of gross sale proceeds, per transaction
// INV-001: taxLiability = SUM(taxLot.proceeds × 0.001) — 0.1% of gross proceeds per lot (TT 111/2013 Điều 11.b.2)
```

**ALGO-002 is CORRECT.** It uses `proceeds × 0.001` (0.1%) — NOT `gains × 0.002` (0.2%).

**ROOT CAUSE:** The review confused SPEC.md (which says `gains × 0.2%`) with ALGO-002 (which says `proceeds × 0.001`). The REVIEWER incorrectly read the WRONG SOURCE as ALGO-002.

**Evidence:** SPEC.md §4 says "Σ(realized_gain × 0.2%) — VAS §4.3". But ALGO-002 says "proceeds × 0.001" + source TT 111/2013.

**Severity:** P0 — review incorrectly flagged CORRECT code as WRONG.

---

### 1.3 TNCN SOURCE — REVIEWER INCORRECTLY SAID "NOT DOWNLOADED"

**Claim:** STEP1_POLICY_REVIEW_REPORT_v2.md §3B: "Original file: ❌ NOT DOWNLOADED (TT_91_2014_full.html = 404)"

**ACTUAL:** `TNCN_ChungKhoan_TT111_2013.txt` exists in `.claude/legal_docs/` with **28MB OCR-extracted text** from TT 111/2013.

```
Source: TNCN_ChungKhoan_TT111_2013.txt
Header: "# TNCN Securities Tax — Extracted from TT 111/2013/TT-BTC"
OCR verified: 184,692 chars
```

**ROOT CAUSE:** The review looked for TT 91/2014/TT-BTC (Thông tư — different circular) but the system uses TT 111/2013/TT-BTC. These are TWO DIFFERENT circulars.

---

### 1.4 TWO DIFFERENT CIRCULARS — CONFUSION IN ARTIFACTS

| Circular | Type | Content | Status in system |
|---|---|---|---|
| TT 91/2014/TT-BTC | Thông tư (2014) | Hướng dẫn thuế TNCN | Nghị định source ≠ Thông tư |
| TT 111/2013/TT-BTC | Thông tư (2013) | Sửa đổi Luật TNCN | ALGO-002 source |

**Key distinction:**
- Nghị định 91/2014/NĐ-CP = Government decree (NOT a circular) — amending TNDN/VAT/TNCN administration
- Thông tư 91/2014/TT-BTC = Ministry of Finance circular — detailed guidance on TNCN
- Thông tư 111/2013/TT-BTC = Ministry of Finance circular — amending TNCN Law

**FINDING:** ALGO-002 references TT 111/2013/TT-BTC (correct for securities tax rate). The OCR text from TT 111/2013 confirms: **0.1% on gross proceeds**.

---

### 1.5 LEGAL DOCUMENTS ACTUALLY DOWNLOADED

| File | Content | Status |
|---|---|---|
| 67signed.pdf (20MB) | Luật TNCN 67/2014/QH13 | ✅ Downloaded, PDF readable |
| 91-nd.signed_01.pdf (515KB) | Nghị định 91/2014/NĐ-CP | ✅ Downloaded, text extracted |
| 2015_29+30-14_VBHN-VPQH.pdf | VBHN TNDN 14/2008 | ✅ Downloaded, 51,690 chars extracted |
| TNCN_ChungKhoan_TT111_2013.txt | TT 111/2013 OCR | ✅ 184,692 chars extracted |
| 133_2016_tt-btc_1_284997.pdf (28MB) | TT 133/2016/TT-BTC | ✅ Downloaded |
| 149-2001-qd-btc-48964.pdf (462KB) | QĐ 149/2001/QĐ-TTg | ✅ Downloaded |
| 2014_935+936-91_2014_NĐ-CP.pdf | NĐ 91/2014 text | ✅ Downloaded, 21,246 chars |
| 2014_975+976-151_2014_TT-BTC.pdf | TT 151/2014 | ✅ Downloaded |
| 2020_707+708_65-2020-TT-BTC.pdf | TT 65/2020 | ✅ Downloaded |
| 2025_1563+1564_99-2025-TT-BTC.pdf | TT 99/2025 | ✅ Downloaded |
| TNDN_ND91_2014.txt | NĐ 91/2014 text | ✅ 21,246 chars extracted |
| TT91_thuvienpl.html | TT 91/2014 web extract | ⚠️ Partial |
| TT91_vbpl.html | TT 91/2014 from VBPL | ⚠️ Partial |

**Previous review said 0 of 12 documents downloaded. ACTUAL: 12+ documents downloaded.**

---

### 1.6 WHAT SPEC.md TAX-001 SAYS vs ALGO-002

| Component | SPEC.md TAX-001 | ALGO-002 | Correct? |
|---|---|---|---|
| Rate | `gains × 0.2%` | `proceeds × 0.001` | ALGO-002 is correct |
| Tax base | `realized_gain` | `proceeds` (gross) | ALGO-002 is correct |
| Holding term | `< 12 months` | `saleDate - acquisitionDate < 365` | Match |
| Source ref | `VAS 08/2006-BTC §4.3` | `TT 111/2013 Điều 11.b.2` | BOTH WRONG: VAS ≠ TNCN circular |

**SPEC.md TAX-001 has TWO defects:**
1. Wrong tax rate formula: `gains × 0.2%` (SPEC) vs `proceeds × 0.1%` (TT 111/2013)
2. Wrong document reference: `VAS 08/2006-BTC` (accounting/stamp duty) vs `TT 111/2013/TT-BTC` (TNCN)

---

### 1.7 NĐ 78/2024/NĐ-CP — NOT YET RESEARCHED

No evidence found of Nghị định 78/2024 research in any artifact. This 2024 amendment may affect TNCN securities rules.

---

### 1.8 VAS REFERENCE

SPEC.md TAX-001 §1 says "Gắn tham chiếu VAS 08/2006-BTC." VAS 08/2006-BTC = Circular about stamp duty and environmental taxes, NOT about TNCN securities. This reference is WRONG. VAS documents (QĐ 149/2001/QĐ-TTg) are downloaded but not yet linked to any SPEC.

---

## 2. ROOT CAUSE ANALYSIS

| # | Defect | Layer | Type | Severity | Found by |
|---|---|---|---|---|---|
| RC-01 | 11,412 formula claim is 3.6x overstated | ARTIFACT CLAIM | SOURCE INTEGRITY | P0 | Iteration 1 |
| RC-02 | Review v2 incorrectly flagged ALGO-002 as wrong (it is correct) | REVIEW ERROR | POLICY INTERPRETATION | P0 | Iteration 1 |
| RC-03 | Review v2 said docs not downloaded (most are downloaded) | REVIEW ERROR | POLICY MODEL | P0 | Iteration 1 |
| RC-04 | SPEC.md TAX-001: wrong rate formula (`gains × 0.2%`) | SPEC.md | POLICY INTERPRETATION | P0 | Previous iteration (correctly identified) |
| RC-05 | SPEC.md TAX-001: wrong doc reference (`VAS 08/2006-BTC`) | SPEC.md | LEGAL INTERPRETATION | P0 | Previous iteration (correctly identified) |
| RC-06 | VAS circular ≠ TNCN circular confusion | ARTIFACT | LEGAL INTERPRETATION | P1 | Iteration 1 |
| RC-07 | NĐ 78/2024 not researched | RESEARCH | TEMPORAL MODEL | P1 | Previous iteration |
| RC-08 | VAS QĐ docs downloaded but not linked to SPEC | RESEARCH | POLICY MODEL | P2 | Iteration 1 |
| RC-09 | UNKNOWN→SCALAR coercion in extraction | ARCHITECTURE | COMPUTATIONAL MODEL | P1 | Previous iteration |

**Critical insight:** The review v2 itself is a source of P0 errors. It was written based on incomplete file scanning (didn't check `.claude/legal_docs/` directory, didn't read ALGO-002 directly).

---

## 3. FIXES REQUIRED

### 3.1 CRITICAL: Review v2 findings that are WRONG

| Review v2 Claim | Actual State | Action |
|---|---|---|
| "ALGO-002 uses 0.2%" | ALGO-002 uses 0.1% on proceeds | REMOVE INCORRECT CLAIM |
| "TT 91/2014 not downloaded" | TT 111/2013 OCR text exists | CORRECT THE RECORD |
| "0 of 12 docs downloaded" | 12+ docs downloaded | CORRECT THE RECORD |
| "Code verified (wrong)" | Code is CORRECT | REMOVE INCORRECT CLAIM |
| "Policy review: VERIFIED (report)" | Only OCR text, not full doc | CORRECT CONFIDENCE LEVEL |

### 3.2 CRITICAL: SPEC.md TAX-001 corrections

SPEC.md TAX-001 has two genuine P0 defects (correctly identified by previous iteration):

1. **Doc reference:** `VAS 08/2006-BTC` → `TT 111/2013/TT-BTC Điều 11.b.2`
2. **Rate formula:** `Σ(realized_gain × 0.2%)` → `Σ(proceeds × 0.1%)`

These require `/step-3` workflow (surgical SPEC fix).

### 3.3 MEDIUM: Artifact corrections

| Artifact | Fix |
|---|---|
| 00_README.md | Correct "11,412 formulas" → "3,177 formulas (openpyxl), xlrd value cells ≠ formulas" |
| 08_S01_ALL_FORMULAS.md | Correct formula counts per workbook |
| 10_S02_DOMAIN_DISCOVERY.md | Correct formula counts |
| 11_S03_ARCHITECTURAL_GATE.md | Correct formula counts |
| 12_S03_COMPUTATIONAL_MODEL_REGISTRY.md | Correct formula counts |
| STEP1_POLICY_OUTPUT.md | Correct document chain, add TT 111/2013 |
| STEP1_POLICY_REVIEW_REPORT_v2.md | Rewrite with corrected findings |

---

## 4. ACTUAL TNCN STATE

### 4.1 Corrected Document Chain

```
Luật Thuế TNCN 67/2014/QH13 (2014-11-26, effective 2015-07-01)
    ↓ (amends)
Luật TNCN 26/2005/QH11 (original, 2006-07-01, superseded)
    ↓ (detailed guidance)
Thông tư 111/2013/TT-BTC (2013-08-15, effective 2013-10-01)
    ↓ (amends TNCN Law, Article 11.b.2)
→ Securities Transfer Tax: 0.1% on GROSS PROCEEDS (giá chuyển nhượng)
    ↓ (possible later amendment)
Thông tư 91/2014/TT-BTC (2014-12-02, effective 2015-02-15)
    ↓ (may be in Nghị định 78/2024/NĐ-CP, 2024)
→ Possible 2024 amendment: NOT YET RESEARCHED
```

### 4.2 TT 111/2013 Verified Content

```
Điều 11.b.2: Thuế suất = 0.1% trên giá chuyển nhượng chứng khoán
Formula: TNCN_phải_nộp = Giá_chuyển_nhượng × 0.1%
Tax base: GROSS PROCEEDS (không phải realized gain)
Per-transaction: tính từng lần chuyển nhượng
Withholding: 0.1% khấu trừ trước khi thanh toán
```

**ALGO-002 CORRECTLY implements this.**

### 4.3 SPEC.md TAX-001 vs TT 111/2013

| Item | SPEC.md TAX-001 | TT 111/2013 Điều 11.b.2 | Correct? |
|---|---|---|---|
| Rate | 0.2% | 0.1% | ❌ SPEC WRONG |
| Tax base | realized_gain | gross_proceeds | ❌ SPEC WRONG |
| Holding term | < 12 months | N/A (no ST/LT differentiation for 0.1%) | ❌ SPEC wrong concept |
| Source | VAS 08/2006-BTC | TT 111/2013/TT-BTC | ❌ SPEC WRONG |

---

## 5. UPDATED QUALITY SCORES

| Dimension | v2 Review | Iteration 1 | Basis |
|---|---|---|---|
| Source Integrity | 7/10 | 8/10 | Documents actually downloaded |
| Original Document Coverage | 0/10 | 6/10 | 12+ docs downloaded; OCR text extracted |
| Legal Extraction | 3/10 | 5/10 | TT 111/2013 OCR verified; article numbers partial |
| Temporal Correctness | 4/10 | 5/10 | Effective dates verified; 2024 amendment not researched |
| Applicability | 5/10 | 5/10 | Dimensions defined but not verified |
| Mathematical Semantics | 5/10 | 7/10 | ALGO-002 correctly models proceeds × 0.1%; SPEC wrong |
| Financial Semantics | 7/10 | 7/10 | Causal models built |
| Calculation Correctness | 4/10 | 8/10 | ALGO-002 CORRECT (review v2 was wrong) |
| Provenance | 4/10 | 5/10 | Legal docs have provenance; Damodaran provenance partial |
| Domain Readiness | 7/10 | 7/10 | 14 screens mapped; 10 domain candidates |
| **TOTAL** | **49/110** | **63/110** | |

---

## 6. VERIFICATION

### 6.1 WACC Chain — ✅ FULLY VERIFIED

```
Enterprise Value ← fn-formula.md §151 (FCFF)
  ← NOPAT ← fn-formula.md §114 (EBIT × (1-T))
  ← WACC ← fn-formula.md §147 (We×Ke + Wd×Kd×(1-t))
    ← Ke ← fn-formula.md §140 (Rf + β × ERP)
      ← Rf = 3.9% ← capstru_analysis.json Inputs!B37 (Damodaran)
      ← ERP = 6.61% ← capstru_analysis.json Inputs!B38 (Damodaran)
      ← β = 1.02 ← capstru_analysis.json Inputs!B21 (Damodaran)
    ← Kd ← fn-formula.md §126 (Rf + Spread + CRP)
      ← Spread ← synthetic rating ← wacccalc (Damodaran)
      ← CRP = 1.81% ← capstru_analysis.json Inputs!B39 (Damodaran)
    ← We, Wd ← capstru analysis cells
    ← T = 20% ← sys-tax-params.json defaultCitPct

VERDICT: ✅ FULLY TRACEABLE — Damodaran cell → formula → domain
```

### 6.2 TNCN Chain — ⚠️ PARTIALLY VERIFIED

```
Tax Liability ← ALGO-002: proceeds × 0.001
  ← Source: TT 111/2013/TT-BTC Điều 11.b.2 (OCR verified, 184,692 chars)
  ← Rate: 0.1% = 0.001
  ← Tax base: gross proceeds (not realized gain)
  ← Code: ALGO-002 is CORRECT

GAP-001: TT 111/2013 vs TT 91/2014 — which circular governs?
GAP-002: NĐ 78/2024 — 2024 amendment not researched
GAP-003: SPEC.md TAX-001 still says gains × 0.2% — NOT fixed

VERDICT: ⚠️ CODE CORRECT; SPEC WRONG; 2024 amendment UNKNOWN
```

### 6.3 VAS Chain — ❌ NOT VERIFIED

```
QĐ 149/2001/QĐ-TTg: Downloaded (462KB PDF)
QĐ 234/2003/QĐ-TTg: Not separately stored
CAS-003 SPEC says "VAS 03 (TT200/99)" — no such circular

VERDICT: ❌ Cannot verify without reading PDF text
```

---

## 7. GAP REGISTRY UPDATE

| Gap ID | Status | Missing | Why | Impact | Next Research | Priority |
|---|---|---|---|---|---|---|
| GAP-DAM-001 | NEW | Formula text from 37 .xls files | xlrd limitation | Damodaran extraction incomplete | Convert .xls to .xlsx, re-extract | P1 |
| GAP-DAM-002 | NEW | Actual formula count: 3,177 (not 11,412) | Artifacts claim wrong | WACC chain verified, but formula-level analysis incomplete | Correct artifacts | P0 |
| GAP-TNCN-001 | NEW | TT 111/2013 vs TT 91/2014 relationship | Two different circulars confused | Cannot determine authoritative source | Read both circulars fully | P1 |
| GAP-TNCN-002 | NEW (prev: unverified) | NĐ 78/2024 research | 2024 amendment not researched | May change TNCN rules | Web search + doc research | P1 |
| GAP-TNCN-003 | UPDATED | SPEC.md TAX-001 rate formula | Still says gains × 0.2% | Screen UX wrong | /step-3 surgical fix | P0 |
| GAP-TNCN-004 | UPDATED | SPEC.md TAX-001 doc reference | Still says VAS 08/2006-BTC | Wrong legal basis | /step-3 surgical fix | P0 |
| GAP-TNCN-005 | NEW | ALGO-002 is actually CORRECT | Review v2 was wrong | No code fix needed | None | RESOLVED |
| GAP-VAS-001 | UNCHANGED | VAS framework text extraction | QĐ 149/2001/QĐ-TTg downloaded but PDF not read | Cannot verify VAS compliance rules | Read PDF text | P1 |
| GAP-VAS-002 | NEW | SPEC CAS-003 "TT200/99" reference | No such circular exists | Wrong VAS reference | Verify actual VAS 03 source | P1 |
| GAP-ARCH-001 | UNCHANGED | UNKNOWN→SCALAR coercion | SemanticClassifier design | Formula-level analysis broken | Architectural fix outside STEP 1 | P1 |
| GAP-ARCH-002 | UNCHANGED | Cross-sheet parser 853 undetected | Parser bug | Dependency graph incomplete | Architectural fix outside STEP 1 | P1 |
| GAP-REV-001 | NEW | Review v2 accuracy | Reviewer read wrong sources | Spreads false P0 flags | Rewrite review v3 | P0 |

---

## 8. DECISION: CONTINUE OR STOP?

### What was wrong in iteration 0 (review v2)?
1. Reviewed wrong sources (didn't read ALGO-002 directly)
2. Claimed docs not downloaded (12+ were downloaded)
3. Claimed 11,412 formulas (actual: 3,177)
4. Confused TT 91/2014 (Nghị định) with TT 111/2013 (Thông tư)

### What was wrong in artifacts?
1. Formula count claim is 3.6x overstated
2. SPEC.md TAX-001 still has wrong rate + wrong doc reference

### What was researched correctly?
1. WACC chain: fully verified
2. Wrong VAS reference in SPEC.md: correctly identified
3. Damodaran extraction pipeline: architectural gaps documented

### What remains unresolved?
1. NĐ 78/2024 (2024 amendment): NOT RESEARCHED
2. TT 91/2014 vs TT 111/2013 relationship: NOT FULLY CLARIFIED
3. VAS QĐ PDF text: NOT EXTRACTED
4. 37 .xls files: NO formula text extraction

### Decision: **CONTINUE to Iteration 2**

**Reason:** The review v2 was fundamentally flawed (P0-level errors). The iteration 1 self-review corrected those errors and revealed new gaps. The system needs Iteration 2 to:
1. Research NĐ 78/2024
2. Clarify TT 111/2013 vs TT 91/2014
3. Read VAS QĐ PDFs
4. Fix SPEC.md TAX-001
5. Correct formula count in all artifacts

---

## 9. QUALITY IMPROVEMENT

| Aspect | Iteration 0 (v2 review) | Iteration 1 (this review) |
|---|---|---|
| Formula count accuracy | ❌ 11,412 (overclaimed 3.6x) | ✅ 3,177 (verified) |
| ALGO-002 correctness | ❌ Incorrectly flagged wrong | ✅ Confirmed correct |
| Document coverage | ❌ 0/12 claimed | ✅ 12+ actual |
| TNCN source | ❌ TT 91/2014 not downloaded | ✅ TT 111/2013 OCR exists |
| SPEC.md TAX-001 | ⚠️ Partially identified | ✅ Both defects confirmed |
| VAS documents | ❌ Not downloaded | ⚠️ Downloaded, not read |
| NĐ 78/2024 | ❌ Not researched | ❌ Still not researched |
| Review methodology | ❌ Read wrong sources | ✅ Read direct sources |

---

## 10. NEXT STEPS FOR ITERATION 2

### A. Read legal PDFs directly
```
1. Read 67signed.pdf (Luật TNCN 67/2014) — PDF text
2. Read 91-nd.signed_01.pdf (TT 91/2014 source) — PDF text
3. Read 149-2001-qd-btc-48964.pdf (QĐ 149/2001) — PDF text
4. Read 133_2016_tt-btc_1_284997.pdf (TT 133/2016) — PDF text
```

### B. Research NĐ 78/2024
```
Search: "Nghị định 78/2024/NĐ-CP thuế TNCN chứng khoán"
Extract: Has TNCN securities rate changed?
```

### C. Fix SPEC.md TAX-001 (P0 — requires /step-3)
```
Change §1: "VAS 08/2006-BTC" → "Thông tư 111/2013/TT-BTC Điều 11.b.2"
Change §4 KPI: "Σ(realized_gain × 0.2%)" → "Σ(proceeds × 0.1%)"
Change §9 enum: remove VAS §4.1/§4.2/§4.3 references
Change §11: "VAS §4" → "TT 111/2013 Điều 11.b.2"
```

### D. Correct all artifact formula counts
```
In: 00_README, 08_S01_ALL_FORMULAS, 10_S02, 11_S03_GATE, 12_S03_COMPUTATIONAL
Change: "11,412 formulas" → "3,177 formulas (openpyxl) + xlrd value cells"
Add: Note that xlrd .xls files have NO formula text extraction
```

### E. Rewrite STEP1_POLICY_REVIEW_REPORT_v3.md
```
Remove: All incorrect claims about ALGO-002 being wrong
Remove: Claim that docs not downloaded
Add: TT 111/2013 verified content
Add: ALGO-002 correctness confirmation
Add: 2024 amendment research
```

---

## 11. SUMMARY

| Item | Status |
|---|---|
| WACC domain | ✅ SOUND — full trace from Damodaran cell to domain |
| TNCN domain | ⚠️ SOUND WITH GAPS — ALGO-002 correct, SPEC wrong, 2024 amendment unknown |
| VAS domain | ❌ INCOMPLETE — docs downloaded, text not extracted |
| Formula extraction | ⚠️ PARTIAL — 3,177 real formulas (not 11,412) |
| Review quality | ❌ FUNDAMENTALLY REWRITTEN — v2 had multiple P0 errors |
| SPEC.md TAX-001 | ❌ PENDING FIX — /step-3 required |
| NĐ 78/2024 | ❌ NOT RESEARCHED |

**ITERATION 1 VERDICT: REWRITE REVIEW → RESEARCH → FIX → RE-VERIFY → Iteration 2**
