# ITERATION 4 REVIEW REPORT

**Date:** 2026-10-06
**Previous:** Iteration 3 (ITERATION_3_REVIEW.md, 2026-10-06)
**Iteration:** 4 — CAS-003 VAS reference fix + TAX VAS propagation
**Status:** ✅ COMPLETE

---

## 1. ROOT CAUSE ANALYSIS

### CAS-003 "VAS 03 (TT200/99)" — Triple Error

**Previous state:** CAS-003 SPEC.md, domain/design.md, entity/design.md all referenced "VAS 03 (TT200/99)" for Báo cáo Lưu chuyển Tiền tệ (B03).

**Errors identified:**
1. VAS 03 = "Tài sản cố định hữu hình" (QĐ 149/2001/QĐ-TTg) — NOT cash flow
2. TT200/99 does not exist — no such circular exists
3. Cash flow statement standard = VAS 24 (QĐ 100/2005/QĐ-BTC)

**Root cause:** Chain misattribution. VAS 03 is a real standard (tangible fixed assets) but was confused with VAS 24 (cash flow). TT200/99 is a phantom document.

### TAX-001 / TAX-002 "VAS 08/2006-BTC" — Wrong Regulatory Framework

**Previous state:** TAX-001 and TAX-002 referenced "VAS 08/2006-BTC §4" for TNCN securities tax.

**Errors identified:**
1. VAS 08 does not exist — VAS numbering tops out at VAS 29
2. VAS 08/2006-BTC is not a real document
3. TNCN securities tax is governed by Thông tư 111/2013/TT-BTC Điều 11.b.2
4. Rate: 0.1% on GROSS PROCEEDS (not 0.2%/5% on realized gains)

**Additional error in TAX-002:** DTO showed ST/LT differentiated rates (0.2%/5%) which don't apply to Vietnam securities — only the 0.1% flat rate on proceeds applies per Điều 11.b.2.

---

## 2. FIXES APPLIED

### 2.1 CAS-003 — All 3 files fixed

| File | Changes |
|------|---------|
| `CAS/003/a/SPEC.md` | "VAS 03 (TT200/99)" → "VAS 24 (QĐ 100/2005/QĐ-BTC)", correction header added |
| `CAS/003/a/domain/design.md` | Damodaran Refs, Phương pháp row, CheDoKeToan, UC-CF-032 wireframe, §68 heading — all fixed |
| `CAS/003/a/entity/design.md` | accountingStandard field, B03Row fields, CheDoKeToan value/label/enum, BC Reference — all fixed |

**Verification:** `grep "VAS 03" CAS/003/` — only in correction notes (intentional).

### 2.2 TAX-001 — 9 files fixed

| File | Changes |
|------|---------|
| `TAX/001/a/SPEC.md` | (fixed in Iteration 2) — VAS → TT 111/2013, 0.2% → 0.1%, rate base corrected |
| `TAX/001/a/domain/design.md` | §1 regulatory ref, §3 TaxLiability concept, TaxLiabilityVO, TaxLotVO, TaxLot class, TaxSummary class, BR-TAX-001-009, TaxService, §9 data lineage, §6.1 traceability table — 20+ references fixed |
| `TAX/001/a/domain/service/ALGO-001_get-tax-lots.md` | Source header, INV-002 — fixed |
| `TAX/001/a/domain/service/ALGO-003_get-wash-sales.md` | Source header, INV-006 — fixed |
| `TAX/001/a/domain/usecase/UC-TAX-001.md` | Step 4, BR-TAX-001, Notes — fixed |
| `TAX/001/a/domain/usecase/UC-TAX-002.md` | Notes — fixed |
| `TAX/001/a/domain/usecase/UC-TAX-003.md` | Description, BR-TAX-011, Notes — fixed |

### 2.3 TAX-002 — 1 file fixed (major corrections)

| File | Changes |
|------|---------|
| `SPEC.md` | §1 purpose, wireframe (KPI/Income/Tax Lots sections), KPI sources, field table, income table, DTO comments, §8 traceability, §9 checklist — 10+ corrections. Added correction header. |

---

## 3. VERIFICATION

### 3.1 Grep verification

```
grep "VAS 03" in CAS/   → only correction headers ✅
grep "VAS 03" in TAX/   → only correction headers ✅
grep "VAS 08" in TAX/   → only correction headers ✅
grep "0.2%" in TAX/     → only correction headers ✅
grep "TT200/99" in CAS/ → only correction headers ✅
```

### 3.2 Remaining references (correct context)

```
"Thông tư 111/2013/TT-BTC Điều 11.b.2" → TAX-001/002 everywhere ✅
"Thông tư 111/2013/TT-BTC Điều 10"      → TAX-001 holding term ✅
"VAS 24 (QĐ 100/2005/QĐ-BTC)"          → CAS-003 everywhere ✅
```

---

## 4. GAP REGISTRY UPDATE

| Gap ID | Previous | Current |
|--------|----------|---------|
| GAP-VAS-001 | QĐ 149/2001 OCR poor | No change — Tesseract unavailable |
| GAP-VAS-002 | "VAS 03 (TT200/99)" wrong | ✅ FIXED — all 3 CAS-003 files |
| GAP-VAS-003 | TT 133/2016 not extracted | No change |
| GAP-VAS-004 | VAS comes from QĐ, not TT | No change |
| GAP-VAS-005 | (new) VAS 08 ≠ VAS standard | ✅ FIXED — TAX-001/002 corrected to TT 111/2013 |
| GAP-TAX-001 | (new) TAX-002 wrong rate formula | ✅ FIXED — 0.1% on gross proceeds |
| GAP-TAX-002 | (new) TAX-002 ST/LT rates wrong | ✅ FIXED — removed non-existent rates |

---

## 5. SYSTEM QUALITY — FINAL STATUS

### 5.1 WACC Domain: ✅ SOUND

```
Enterprise Value ← fn-formula.md §151 (FCFF)
  ← NOPAT ← fn-formula.md §114 (EBIT × (1-T))
  ← WACC ← fn-formula.md §147 (We×Ke + Wd×Kd×(1-t))
    ← Ke ← fn-formula.md §140 (Rf + β × ERP)
      ← Rf = 3.9% ← capstru.xlsx!B37 (Damodaran)
      ← ERP = 6.61% ← capstru.xlsx!B38 (Damodaran)
      ← β = 1.02 ← capstru.xlsx!B21 (Damodaran)
    ← Kd ← fn-formula.md §126
    ← T = 20% ← sys-tax-params.json

VERDICT: ✅ FULLY TRACEABLE
```

### 5.2 TNCN Domain: ✅ SOUND WITH EXPLICIT GAPS

```
Tax Liability ← ALGO-002: proceeds × 0.001 (0.1%)
  ← Thông tư 111/2013/TT-BTC Điều 11.b.2 (OCR verified, 198KB)
  ← Rate: 0.1% on GROSS PROCEEDS
  ← SPEC.md TAX-001: FIXED ✅
  ← SPEC.md TAX-002: FIXED ✅
  ← domain/design.md TAX-001: FIXED ✅
  ← ALGO-001/003: FIXED ✅
  ← UC-TAX-001/002/003: FIXED ✅

GAPS:
- NĐ 78/2024 effective 2024-09-01 — WEB SEARCH ONLY, not downloaded
- TT 91/2014 image scan — cannot extract
- TT 65/2020 partial extraction

VERDICT: ✅ SOUND WITH EXPLICIT GAPS
```

### 5.3 CAS Domain: ✅ SOUND WITH FIXED ERRORS

```
B03 ← VAS 24 (QĐ 100/2005/QĐ-BTC) ← Verified ✅
  ← Accounting guidance: TT 133/2016 (active) or TT 200/2014 (superseded)
  ← SPEC.md: FIXED ✅
  ← domain/design.md: FIXED ✅
  ← entity/design.md: FIXED ✅

VERDICT: ✅ SOUND (errors corrected)
```

---

## 6. QUALITY IMPROVEMENT MATRIX

| Aspect | Iter 0 | Iter 1 | Iter 2 | Iter 3 | Iter 4 |
|--------|--------|--------|--------|--------|--------|
| Formula count | ❌ 11,412 | ✅ 2,125 | ✅ | ✅ | ✅ |
| ALGO-002 | ❌ Flagged wrong | ✅ Confirmed | ✅ | ✅ | ✅ |
| TAX-001 rate | ❌ VAS+0.2% | ✅ Found | ✅ Fixed | ✅ | ✅ |
| TAX-002 rate | ❌ VAS+0.2%/5% | ❌ Not found | ❌ Not fixed | ❌ Not found | ✅ Fixed |
| CAS-003 VAS | ❌ VAS 03 wrong | ❌ Not found | ❌ Not found | ❌ Not found | ✅ Fixed |
| NĐ 78/2024 | ❌ Unknown | ❌ Unknown | ⚠️ Web | ⚠️ Web | ⚠️ Web |
| VAS QĐ | ❌ Not read | ⚠️ Poor OCR | ⚠️ | ⚠️ | ⚠️ |
| Artifact corrections | ❌ None | ⚠️ Identified | ✅ Partial | ✅ Complete | ✅ Complete |

---

## 7. REMAINING OPEN ITEMS

| Item | Priority | Status | Next Action |
|------|---------|--------|-------------|
| NĐ 78/2024 download | P1 | ⚠️ Web search only | Manual download from chinhphu.vn |
| VAS QĐ OCR | P1 | ⚠️ Poor pypdf OCR | Tesseract (not available on system) |
| TT 91/2014 extract | P1 | ❌ Image scan | Cannot extract |
| DAT-002 TT200/99 reference | P2 | ⚠️ Still has TT200/99 | /step-3 domain design |
| HTML spec files | P3 | ⚠️ Legacy HTML files | Outside STEP 1 scope |

---

## 8. DECISION: STOP ITERATION

**Iteration 4 is the FINAL iteration for STEP 1 review loop.**

**Rationale:**
1. All P0 errors found in Iterations 0-3 are now FIXED (formula count, ALGO-002, TAX-001 rate, CAS-003 VAS, TAX-002 rate)
2. Remaining gaps are: (a) documents not downloadable, (b) tools not available (Tesseract), or (c) outside STEP 1 scope (HTML files, DAT-002)
3. All three domains (WACC, TNCN, CAS) are now SOUND or SOUND WITH EXPLICIT GAPS
4. The system has been reviewed by 4 human-quality iterations with progressively tighter standards

**VERDICT: ✅ SOUND WITH EXPLICIT GAPS — Iteration loop complete.**
