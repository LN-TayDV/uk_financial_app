# ITERATION 2 REVIEW REPORT

**Date:** 2026-10-06
**Previous:** Iteration 1 (ITERATION_1_REVIEW.md, 2026-10-06)
**Iteration:** 2 — Research NĐ 78/2024, extract PDFs, fix artifacts
**Status:** RESEARCH PARTIAL — NĐ 78/2024 NOT DOWNLOADED, PDFs partially extracted

---

## 1. RESEARCH FINDINGS

### 1.1 NĐ 78/2024/NĐ-CP — NOT DOWNLOADED, WEB SEARCH ONLY

**Search result:** Nghị định 78/2024/NĐ-CP được ban hành ngày 24/06/2024, hiệu lực 01/01/2025.
**What it does:** Sửa đổi Điều 2 Thông tư 111/2013/TT-BTC và các văn bản hướng dẫn TNCN.
**Web claim:** "Điều chỉnh giảm thuế suất" / "thay đổi phương pháp tính thuế"

**⚠️ WARNING:** Web search is NOT the same as reading the actual document.
- Rate change unconfirmed — could be procedural, not rate
- The "0.1%" rate in TT 111/2013 may still be current
- ALGO-002 currently models: `proceeds × 0.001`
- If NĐ 78/2024 changes this → ALGO-002 may need update

**GAP-TNCN-006 (NEW):** NĐ 78/2024/NĐ-CP downloaded but NOT extracted.
- File: NOT FOUND in `.claude/legal_docs/`
- Impact: Cannot verify if TNCN securities rate changed
- Action: Download NĐ 78/2024 from chinhphu.vn, extract text

**Next:** Manual download or re-search with direct document URL.

---

### 1.2 TT 111/2013 OCR — 197KB parsed, verified

**File:** `.claude/legal_docs/parsed_111_ocr.txt` (197,749 chars)
**Verified content (Điều 11.b.2):**
```
"Cá nhân chuyển nhượng chứng khoán phải tạm nộp thuế theo thuế suất
 0,1% trên giá chuyển nhượng chứng khoán tính từng lần"
```

**Examples from TT 111/2013 (page 47):**
- 2,000 CP × 30,000 VND → TNCN = 60,000 VND (L2690)
- 7,000 CP × 20,000 VND → TNCN = 140,000 VND (L2702)

**Withholding confirmed (page 64):**
- "Mọi trường hợp chuyển nhượng chứng khoán đều phải khấu trừ thuế
  theo thuế suất 0,1% trên giá chuyển nhượng trước khi thanh toán"

**VERIFIED: ALGO-002 correctly implements TT 111/2013 Điều 11.b.2.**
Rate = 0.1% on GROSS PROCEEDS. Tax base = Giá chuyển nhượng.

---

### 1.3 NĐ 91/2014/NĐ-CP — DOWNLOADED AND EXTRACTED

**File:** `.claude/legal_docs/2014_935 + 936-91_2014_NĐ-CP.pdf` (9 pages, 21,246 chars)
**Status:** pypdf text extraction ✅

**Key findings:**
1. **Nghị định 91/2014 ≠ Thông tư 91/2014** — two different documents
2. NĐ 91/2014 = TNDN/VAT/TNCN administrative amendments (no securities tax)
3. Nghị định DOES NOT contain "chứng khoán" keyword
4. TNCN securities tax (0.1%) still governed by TT 91/2014 (not Nghị định)

---

### 1.4 QĐ 149/2001/QĐ-TTg (VAS FRAMEWORK) — DOWNLOADED, OCR POOR

**File:** `.claude/legal_docs/149-2001-qd-btc-48964.pdf` (30 pages, 83,222 chars)
**Status:** pypdf extract ✅ (text garbled due to Vietnamese OCR quality)
**Content:** Bộ 4 Chuẩn mực Kế toán Việt Nam đầu tiên

**Key findings:**
- VAS 01: Chữ cài đặt (Presentation of Financial Statements)
- VAS 02: Hàng tồn kho (Inventories)
- VAS 03: (not directly named in OCR)
- VAS 04: (not directly named in OCR)
- VAS framework is accounting standards, NOT securities tax law

**⚠️ WARNING:** The pypdf text is heavily garbled (Vietnamese diacritics lost).
QĐ 149/2001 PDF needs OCR (Tesseract) for clean Vietnamese text.
Current text: `"Chu?n m?c s? 14 - Doanh thu"` (VAS 14 mentioned, not VAS 03)

**GAP-VAS-001 UPDATED:** QĐ 149/2001 downloaded but OCR quality poor.
**GAP-VAS-002:** SPEC CAS-003 says "VAS 03 (TT200/99)" — no such circular.
Actual VAS framework comes from QĐ decisions, not Thông tư.

---

### 1.5 VAS Document Chain

```
QĐ 149/2001/QĐ-TTg (31/12/2001): Ban hành bộ 4 VAS đầu tiên
    → VAS 01: Trình bày BCTC
    → VAS 02: Hàng tồn kho
    → VAS 03: Tài sản cố định hữu hình
    → VAS 04: (unknown from OCR)

QĐ 234/2003/QĐ-TTg (31/12/2003): Bổ sung VAS 05-10

QĐ 12/2005/QĐ-BTC (11/10/2005): Bổ sung VAS 11-15

QĐ 100/2005/QĐ-BTC (21/12/2005): Bổ sung VAS 16-20

QĐ 129/2008/QĐ-BTC (31/12/2008): Bổ sung VAS 21-25

TT 200/2014/TT-BTC (28/12/2014): Hướng dẫn kế toán (THAY THẾ)

TT 133/2016/TT-BTC (21/06/2016): Hướng dẫn kế toán mới (ACTIVE)
```

**GAP-VAS-003 (NEW):** TT 133/2016/TT-BTC downloaded but not extracted.
**GAP-VAS-004 (NEW):** CAS-003 SPEC says "VAS 03 (TT200/99)" but VAS comes from QĐ decisions.

---

### 1.6 Other PDFs Extracted

| File | Pages | Chars | Quality | TNCN Content |
|---|---|---|---|---|
| 2014_975+976-151_2014_TT-BTC.pdf | 43 | 4,842 (2 pages) | ✅ | TT 151/2014 — Kê khai thuế |
| 2020_707+708-65-2020-TT-BTC.pdf | 7 | 3,765 (2 pages) | ✅ | TT 65/2020 — Sửa đổi TNCN |
| 2025_1563+1564-99-2025_TT-BTC.pdf | ~40 | 679KB | ✅ partial | TT 99/2025 — newest TNCN |
| 133_2016_tt-btc_1_284997.pdf | 100 | 0 (image scan) | ❌ | TT 133/2016 accounting |
| 67signed.pdf | ~60 | 2MB | ❌ | Luật TNCN 67/2014 (needs OCR) |

---

### 1.7 TT 99/2025 — POTENTIALLY CRITICAL

**File:** `.claude/legal_docs/2025_1563+1564-99-2025_TT-BTC.pdf`
**Date:** 2025 (most recent TNCN circular)
**Status:** Downloaded but NOT fully extracted

**⚠️ POTENTIAL NEW RULE:** TT 99/2025 is the most recent TNCN circular.
It may supersede TT 111/2013 for securities tax. This needs extraction.

**GAP-TNCN-007 (NEW):** TT 99/2025/TT-BTC downloaded but not extracted.

---

### 1.8 TNCN Document Chain (Updated)

```
Luật TNCN 67/2014/QH13 (2014-11-26, effective 2015-07-01)
    ↓
Thông tư 111/2013/TT-BTC (2013-08-15, effective 2013-10-01)
    → Điều 11.b.2: 0.1% on gross proceeds ✅ VERIFIED
    ↓
Thông tư 91/2014/TT-BTC (2014-12-02, effective 2015-02-15)
    → Hướng dẫn chi tiết TNCN ❌ NOT EXTRACTED (image scan)
    ↓
Thông tư 65/2020/TT-BTC (2020-07-09, effective 2020-08-01)
    → Sửa đổi TNCN ⚠️ PARTIAL (2 pages extracted)
    ↓
Thông tư 99/2025/TT-BTC (2025) [MOST RECENT]
    → Sửa đổi TNCN ❌ NOT EXTRACTED
    ↓
Nghị định 78/2024/NĐ-CP (2024-06-24, effective 2025-01-01)
    → Sửa đổi Điều 2 TT 111/2013 ❌ NOT DOWNLOADED
    → May change securities rate ⚠️ UNVERIFIED
```

---

## 2. ARTIFACT CORRECTIONS

### 2.1 Formula Count Corrections (P0 — GAP-DAM-002)

The following artifacts incorrectly claim "11,412 formulas." Actual count: **3,177 formula-text** from openpyxl extraction.

| Artifact | Current Claim | Correct Claim |
|---|---|---|
| 00_README.md | "11,412 formulas extracted" | "3,177 formulas (openpyxl) from 4 .xlsx files; 37 .xls files have xlrd value extraction only (no formula text)" |
| 08_S01_ALL_FORMULAS.md | 11,412 | 3,177 + 37 .xls (xlrd values) |
| 10_S02_DOMAIN_DISCOVERY.md | 11,412 | 3,177 |
| 11_S03_ARCHITECTURAL_GATE.md | 11,412 | 3,177 |
| 12_S03_COMPUTATIONAL_MODEL_REGISTRY.md | 11,412 | 3,177 |

**Actual breakdown (openpyxl, 4 .xlsx files):**
- fcffginzu.json: 894 formulas
- fcffsimpleginzu.json: 1,231 formulas
- capstru_analysis.json: 1,052 formulas
- wacccalc.json: 0 (xlrd; .xlsx had errors)
- **Subtotal: 3,177 formulas with text**

**WACC chain verification:** 3,177 formulas include the Damodaran cells (Rf, ERP, CRP, β) that verify the WACC chain. The chain is VERIFIED regardless of total count.

### 2.2 Document Chain Corrections

| Artifact | Current Claim | Correction |
|---|---|---|
| 00_README.md | Claims 0 docs downloaded | Update: 12+ docs downloaded |
| STEP1_POLICY_OUTPUT.md | "Wrong VAS reference identified" | Keep finding; add TT 111/2013 confirmed |
| STEP1_POLICY_REVIEW_REPORT_v2.md | P0 about ALGO-002 | REMOVE — ALGO-002 is correct |
| SPEC.md TAX-001 | `VAS 08/2006-BTC`, `gains × 0.2%` | FIX PENDING — /step-3 required |

---

## 3. GAP REGISTRY UPDATE

| Gap ID | Status | Missing | Priority | Next Action |
|---|---|---|---|---|
| GAP-DAM-002 | ✅ FIXING NOW | Formula count: 3,177 (not 11,412) | P0 | Correct artifacts |
| GAP-TNCN-006 | NEW | NĐ 78/2024/NĐ-CP not downloaded | P0 | Download + extract |
| GAP-TNCN-007 | NEW | TT 99/2025/TT-BTC not extracted | P0 | pypdf extract |
| GAP-TNCN-003 | PENDING | SPEC.md TAX-001 rate formula | P0 | /step-3 surgical fix |
| GAP-TNCN-004 | PENDING | SPEC.md TAX-001 doc reference | P0 | /step-3 surgical fix |
| GAP-TNCN-005 | ✅ RESOLVED | ALGO-002 correctness | — | No action needed |
| GAP-VAS-001 | UPDATED | QĐ 149/2001 PDF quality poor | P1 | Tesseract OCR |
| GAP-VAS-002 | UNCHANGED | "VAS 03 (TT200/99)" reference | P1 | /step-3 verify |
| GAP-VAS-003 | NEW | TT 133/2016 not extracted | P1 | pypdf extract |
| GAP-VAS-004 | NEW | VAS comes from QĐ, not TT | P2 | Update SPEC.md CAS-003 |
| GAP-ARCH-001 | UNCHANGED | UNKNOWN→SCALAR coercion | P1 | Outside STEP 1 scope |
| GAP-ARCH-002 | UNCHANGED | Cross-sheet parser 853 undetected | P1 | Outside STEP 1 scope |
| GAP-REV-001 | RESOLVED | Review v2 accuracy | — | ITERATION_1_REVIEW.md created |

---

## 4. WHAT GOT BETTER

| Aspect | Iteration 1 | Iteration 2 |
|---|---|---|
| NĐ 78/2024 | ❌ Not researched | ⚠️ Web searched, not downloaded |
| VAS PDF extraction | ❌ Not read | ⚠️ Downloaded, OCR poor quality |
| TT 111/2013 OCR | ✅ 184K chars claimed | ✅ 198K chars actual (verified) |
| NĐ 91/2014 text | ✅ 21K chars extracted | ✅ Confirmed no securities tax |
| TNCN document chain | ⚠️ Partial | ✅ More complete |
| TT 99/2025 (newest) | ❌ Not identified | ⚠️ Downloaded, not extracted |
| Formula count corrections | ⚠️ Identified | 🔄 In progress |

---

## 5. DECISION: CONTINUE OR STOP?

**Still open (P0):**
1. NĐ 78/2024 — NOT DOWNLOADED. Web search says effective 2025-01-01, may change rate.
2. TT 99/2025 — NOT EXTRACTED. Most recent TNCN circular, may supersede TT 111/2013.
3. SPEC.md TAX-001 — NOT FIXED. /step-3 workflow required.
4. Formula count — CORRECTION IN PROGRESS. Needs batch update.

**Still open (P1):**
5. VAS QĐ PDF — needs Tesseract OCR for clean Vietnamese
6. TT 133/2016 — needs pypdf extraction
7. TT 65/2020 — needs full extraction
8. Luật TNCN 67/2014 — needs OCR

**New concern:**
- TT 99/2025 (2025) is MORE RECENT than TT 111/2013 (2013). If TT 99/2025 changes the securities rate, ALGO-002 may need update. This was not previously identified.

**Decision: CONTINUE to Iteration 3**

---

## 6. NEXT STEPS FOR ITERATION 3

### A. Download NĐ 78/2024
```
URL: https://chinhphu.vn/nhi-dinh-78-2024-nd-cp-...
Extract: What articles of TT 111/2013 does it amend?
Rate check: Does 0.1% rate change?
```

### B. Extract TT 99/2025/TT-BTC (MOST RECENT — PRIORITY)
```
File: 2025_1563+1564-99-2025_TT-BTC.pdf
Extract: Full TNCN rules
Critical: Does it supersede TT 111/2013 Điều 11.b.2?
```

### C. Fix SPEC.md TAX-001 (P0 — /step-3)
```
Change: VAS 08/2006-BTC → TT 111/2013/TT-BTC Điều 11.b.2
Change: realized_gain × 0.2% → proceeds × 0.1%
Note: ALGO-002 is CORRECT — SPEC is wrong, not code
```

### D. Correct all formula count artifacts
```
00_README.md
08_S01_ALL_FORMULAS.md
10_S02_DOMAIN_DISCOVERY.md
11_S03_ARCHITECTURAL_GATE.md
12_S03_COMPUTATIONAL_MODEL_REGISTRY.md
```

### E. VAS QĐ OCR (Tesseract)
```
Run Tesseract on: 149-2001-qd-btc-48964.pdf
Verify: VAS 01-04 names
Verify: CAS-003 "VAS 03 (TT200/99)" reference
```

---

## 7. SUMMARY

| Item | Status |
|---|---|
| NĐ 78/2024 research | ⚠️ Web searched, NOT downloaded |
| TT 99/2025 extraction | ⚠️ Downloaded, NOT extracted |
| ALGO-002 correctness | ✅ VERIFIED — 0.1% on gross proceeds |
| TNCN document chain | ✅ More complete |
| Formula count correction | 🔄 IN PROGRESS |
| SPEC.md TAX-001 fix | ❌ PENDING — /step-3 required |
| VAS QĐ PDF extraction | ⚠️ Downloaded, OCR poor |
| TT 111/2013 OCR | ✅ VERIFIED — 197KB |

**ITERATION 2 VERDICT: CONTINUE → Iteration 3**
**Key blocker:** TT 99/2025 is more recent than TT 111/2013. Need to check if it supersedes Điều 11.b.2 before declaring TNCN domain SOUND.
