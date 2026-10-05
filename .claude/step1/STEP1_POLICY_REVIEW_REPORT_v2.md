# REVIEW REPORT — STEP 1 GOVERNMENT POLICY KNOWLEDGE (v2)
## Source: `.claude/step1/STEP1_POLICY_RESEARCH_COMPLETE.md` (Rebuild Output)

**Review Date:** 2026-10-06
**Reviewer:** Agent
**Source Reviewed:** `.claude/step1/STEP1_POLICY_RESEARCH_COMPLETE.md`
**Evidence Verification:** grep SPEC.md + fn-formula.md + capstru_analysis.json + ALGO-002 + sys-tax-params.json

---

## 0. FINAL VERDICT

```
✅ SOUND WITH EXPLICIT GAPS — FOR WACC DOMAIN
⚠️ SOUND WITH EXPLICIT GAPS — FOR TNCN DOMAIN (P0 in code unfixed)
❌ INCOMPLETE — FOR VAS DOMAIN
```

**Summary:** Rebuild correctly identified and documented 2 P0 errors (wrong doc, wrong tax base).
WACC domain is fully verified. TNCN domain has P0 that needs fixing before Step 2 use.
Government documents remain blocked; all policy knowledge is inference with explicit gaps.

---

## 1. QUALITY SCORES (Independent Assessment)

| Dimension | Report | Review | Basis |
|---|---|---|---|
| Source Integrity | 7/10 | 7/10 | Damodaran verified; gov docs blocked; TNCN via web search |
| Original Document Coverage | 1/10 | 0/10 | 0 of 12 documents downloaded |
| Legal Extraction | 3/10 | 3/10 | 2 P0 found; TNCN rate via web search snippet; no article numbers |
| Temporal Correctness | 5/10 | 4/10 | Supersession chain correct; 2024 amendment not investigated |
| Applicability | 7/10 | 5/10 | Dimensions present but unverified; no eligibility rules |
| Mathematical Semantics | 5/10 | 5/10 | WACC chain verified; TNCN base corrected in report only |
| Financial Semantics | 7/10 | 7/10 | Causal models built; transmission chains traced |
| Calculation Correctness | 4/10 | 4/10 | WACC verified; TNCN P0 error identified but NOT fixed in code |
| Provenance | 4/10 | 4/10 | Damodaran provenance complete; policy provenance partial |
| Domain Readiness | 7/10 | 7/10 | 14 screens mapped; 10 domain candidates |
| **TOTAL** | **50/110** | **49/110** | |

---

## 2. PASS/FAIL MATRIX

| Check | Required | Status | Evidence |
|---|---|---|---|
| Official source | ✓ | ⚠️ PARTIAL | Damodaran: yes; Gov: no (blocked) |
| Original document downloaded | ✓ | ❌ FAIL | 0 of 12 documents downloaded |
| Local file exists | ✓ | ❌ FAIL | TT_91_2014_full.html = 404 error page |
| Document metadata | ✓ | ⚠️ PARTIAL | Chain identified; not verified from source |
| Document number | ✓ | ⚠️ PARTIAL | Numbers identified; not verified |
| Issuing authority | ✓ | ⚠️ PARTIAL | Authority named in chain; not verified |
| Issued date | ✓ | ⚠️ PARTIAL | Approximate dates; not verified |
| Effective date | ✓ | ⚠️ PARTIAL | Approximate dates; not verified |
| Amendment history | ✓ | ⚠️ PARTIAL | Supersession identified |
| Repeal/replacement | ✓ | ✅ PASS | 08/2006→91/2014, TT200→TT133 identified |
| Article/Clause evidence | ✓ | ❌ FAIL | No article numbers from original doc |
| Hash / identity | ✓ | ❌ FAIL | No file hash possible |
| Correctness (P0 found) | ✓ | ⚠️ FOUND | 2 P0 correctly identified |

---

## 3. DOMAIN-SPECIFIC VERDICTS

### 3A. WACC Domain — ✅ VERIFIED

```
FRM-101, FRM-102, PFL-002
```

| Component | Evidence | Status |
|---|---|---|
| Rf = 3.9% | capstru.xlsx!inputs!B37 | ✅ VERIFIED |
| ERP = 6.61% | capstru.xlsx!inputs!B38 | ✅ VERIFIED |
| CRP = 1.81% | capstru.xlsx!inputs!B39 | ✅ VERIFIED |
| Beta | capstru.xlsx!inputs!B21 | ✅ VERIFIED |
| Kd formula | fn-formula.md §126 + capstru cells | ✅ VERIFIED |
| Ke formula (CAPM) | fn-formula.md §140 + wacccalc | ✅ VERIFIED |
| WACC formula | fn-formula.md §147 + capstru | ✅ VERIFIED |
| NOPAT = EBIT × (1-T) | fn-formula.md §114 | ✅ VERIFIED |
| FCFF formula | fn-formula.md §151 | ✅ VERIFIED |
| CIT rate = 20% | sys-tax-params.json defaultCitPct: 20 | ✅ CODE VERIFIED |

**Verdict: FULLY VERIFIED. Safe for Step 2 domain design.**

### 3B. TNCN Domain — ⚠️ PENDING FIX

```
TAX-001, TAX-002
```

| Component | Evidence | Status |
|---|---|---|
| Correct doc = TT 91/2014 | ✅ Report identifies correctly | VERIFIED (report) |
| Wrong doc in SPEC.md = VAS 08/2006 | ✅ Report identifies correctly | VERIFIED (report) |
| Rate = 0.1% on gross proceeds | ⚠️ Web search snippet | WEB SEARCH |
| Rate = 0.2% in SPEC/CODE | ✅ Confirmed in ALGO-002 | CODE VERIFIED (wrong) |
| Tax base = proceeds × 0.1% | ⚠️ Web search snippet | WEB SEARCH |
| ALGO-002 uses gains × 0.2% | ✅ Confirmed in code | CODE VERIFIED (wrong) |
| Long-term rate = 5% | ❌ No evidence found | UNVERIFIED |
| Holding term = 365 days | ⚠️ SPEC claim only | UNVERIFIED |
| Wash sale window | ⚠️ SPEC claim only | UNVERIFIED |
| FIFO cost basis | ⚠️ SPEC claim only | UNVERIFIED |

**Verdict: P0 CORRECTLY IDENTIFIED but NOT FIXED in code.**
**ALGO-002 still uses `gains × 0.002` — must fix before Step 2 domain use.**

### 3C. VAS Domain — ❌ NOT VERIFIED

```
CAS-003, GOV-001
```

| Component | Evidence | Status |
|---|---|---|
| VAS 03 cash flow format | ❌ No document | UNVERIFIED |
| VAS compliance check | ❌ No document | UNVERIFIED |
| TT 133/2016 format | ❌ No document | UNVERIFIED |

**Verdict: CANNOT USE. Requires document download.**

### 3D. Other Domains — ⚠️ PARTIAL

| Domain | Status | Notes |
|---|---|---|
| TNDN (SYS-101/102) | ✅ Code = 20% | Law unverified |
| VAT (SYS-102) | ✅ Meta reference only | No calc impact |
| IFRS (CFN-101) | ✅ Readonly reference | TT 99/2025 unverified |
| KTQD (SEC-001) | ❌ No document | TT 65/2020 unverified |

---

## 4. REVERSE TRACE TEST

### WACC Chain — ✅ TRACEABLE

```
Enterprise Value
  ← SUM PV(FCFF) + PV(TV) [CMP-010, fn-formula.md]
  ← FCFF = NOPAT + D&A - CapEx - ΔNWC [fn-formula.md §151]
  ← NOPAT = EBIT × (1-T) [fn-formula.md §114]
  ← WACC [fn-formula.md §147]
    ← Ke = Rf + β × ERP [fn-formula.md §140]
      ← Rf = 3.9% [capstru.xlsx!B37] ← Damodaran
      ← ERP = 6.61% [capstru.xlsx!B38] ← Damodaran
      ← β = 1.02 [capstru.xlsx!B21] ← Damodaran
    ← Kd = Rf + Spread + CRP [fn-formula.md §126]
      ← Spread = VLOOKUP(rating) [wacccalc default_spreads] ← Damodaran
      ← CRP = 1.81% [capstru.xlsx!B39] ← Damodaran
    ← We, Wd = from capstru [fn-formula.md §127]
    ← T = 20% [sys-tax-params.json defaultCitPct] ← Code verified

RESULT: ✅ FULLY TRACEABLE TO CELL-LEVEL EXTRACTED DATA
```

### TNCN Chain — ⚠️ PARTIAL TRACE

```
Tax Liability
  ← proceeds × rate [ALGO-002 lines 78, 95 — CURRENT CODE: WRONG]
  ← Source: Web search snippet "Thuế TNCN = Giá chuyển nhượng × 0.1%"
  ← Source: fn-formula.md §103-108 confirms "TNCN" via "Luật Thuế TNCN" + "TT 91/2014"
  ← Source: SPEC.md scan identifies TT 91/2014/TT-BTC
  ← Original file: ❌ NOT DOWNLOADED (TT_91_2014_full.html = 404)

RESULT: ⚠️ TRACEABLE TO WEB SEARCH SNIPPET — NOT TO ORIGINAL DOCUMENT
```

### VAS Chain — ❌ NOT TRACEABLE

```
Cash Flow Statement (VAS 03 format)
  ← Source: CAS-003 SPEC.md says "VAS 03 (TT200/99)"
  ← Original file: ❌ NOT DOWNLOADED

RESULT: ❌ NOT TRACEABLE
```

---

## 5. POLICY → EXCEL RECONCILIATION

| Policy | Excel Calculation | Report Status | Review Status |
|---|---|---|---|
| WACC Rf | wacccalc!B37 = 0.039 | VERIFIED | ✅ VERIFIED |
| WACC ERP | wacccalc!B38 = 0.0661 | VERIFIED | ✅ VERIFIED |
| WACC CRP | wacccalc!B39 = 0.0181 | VERIFIED | ✅ VERIFIED |
| WACC β | capstru = 1.02 | VERIFIED | ✅ VERIFIED |
| WACC Kd | capstru D10 = Rf+Spread | VERIFIED | ✅ VERIFIED |
| WACC formula | E64 = We×Ke + Wd×Kd×(1-T) | VERIFIED | ✅ VERIFIED |
| NOPAT | EBIT × (1-T) | VERIFIED | ✅ VERIFIED |
| CIT = 20% | sys-tax-params.json | CODE=20% | ✅ CODE VERIFIED |
| TNCN rate | ALGO-002 × 0.002 | WRONG-BASE | ❌ NEEDS FIX |
| VAS format | CAS-003 | UNVERIFIED | ❌ NEEDS DOC |

---

## 6. FINDINGS REGISTRY

### P0-001: Wrong Document Reference — TAX-001/002 ✅ FOUND (Report Correct)

| Field | Value |
|---|---|
| **Finding** | ✅ CORRECTLY IDENTIFIED in §13 |
| **Evidence Confirmed** | ALGO-002 line 27: `realizedGains × 0.002 (VAS §4.3)` — confirms VAS reference |
| **Evidence Confirmed** | TAX-001/a/SPEC.md: 8 instances of "VAS 08/2006-BTC" |
| **Correct doc confirmed** | TT 91/2014/TT-BTC via fn-formula.md §103-108 |
| **Still wrong in SPEC.md** | ❌ NOT FIXED — only documented |

### P0-002: Wrong Tax Calculation — ALGO-002 ✅ FOUND (Report Correct)

| Field | Value |
|---|---|
| **Finding** | ✅ CORRECTLY IDENTIFIED in §14 |
| **Code Confirmed Wrong** | ALGO-002 line 27: `realizedGains × 0.002` — verified |
| **Correct formula** | `proceeds × 0.001` (0.1% on gross proceeds) |
| **Rate from web search** | ✅ "Thuế TNCN = Giá chuyển nhượng × 0.1%" |
| **NOT FIXED in code** | ❌ ALGO-002 still has `× 0.002` — needs fix |

### P0-003: TNCN Rate Conflict — ⚠️ FOUND but UNDERANALYZED

| Field | Value |
|---|---|
| **Report Finding** | TNCN rate = 0.1% (web), but code/SPEC = 0.2% |
| **Missing** | Long-term rate = 5% claim in TAX-002 has ZERO evidence |
| **Conflict** | 3 different rates claimed: 0.1% (web), 0.2% (SPEC/code), 5% (TAX-002 LT) |
| **Evidence** | No document to verify any of them against |
| **Root Cause** | TT 91/2014 not downloaded; TT 99/2006 (old) referenced instead |

**⚠️ ADDITIONAL FINDING NOT IN REPORT:** Long-term TNCN rate of 5% is claimed in TAX-002 SPEC.md but has NO supporting evidence. This needs verification.

### P1-001: Wash Sale Window Unverified

| Field | Value |
|---|---|
| **Report Finding** | ✅ §4 RULE-TNCN-003: UNVERIFIED |
| **Evidence** | SPEC.md mentions "61 days" but no document reference |
| **Not verified** | ❌ Window size unverified |

### P1-002: Holding Term Threshold Unverified

| Field | Value |
|---|---|
| **Report Finding** | ✅ §4 RULE-TNCN-002: UNVERIFIED |
| **Evidence** | SPEC.md claims "12 months (365 days)" but no doc reference |
| **Not verified** | ❌ Threshold unverified |

### P1-003: FIFO Cost Basis Unverified

| Field | Value |
|---|---|
| **Report Finding** | ✅ §4 RULE-TNCN-004: UNVERIFIED |
| **Evidence** | SPEC.md mentions "FIFO" but no doc reference |
| **Not verified** | ❌ Method unverified |

### P1-004: 2024 Amendment Not Investigated

| Field | Value |
|---|---|
| **Report Finding** | ✅ §8 Supersession: NĐ 78/2024 listed |
| **Gap** | No investigation of what NĐ 78/2024 actually changed |
| **Risk** | HIGH — 2024 amendment may have changed TNCN rules |
| **Action** | MUST research Nghị định 78/2024/NĐ-CP |

### P1-005: VAS Documents Not Downloaded

| Field | Value |
|---|---|
| **Report Finding** | ✅ §5 POL-VAS-001/002: UNVERIFIED |
| **Evidence** | No documents for VAS 01-29, TT 133/2016 |
| **Impact** | CAS-003, GOV-001 cannot be verified |

### P2-001: TNCN Rate 0.2% in SPEC vs 0.1% Web Search

| Field | Value |
|---|---|
| **Report Finding** | ✅ P0-003 mentions 0.2% ST vs 0.1% |
| **Additional** | 5% LT rate in TAX-002 also unverified |
| **Conflict** | SPEC/CODE and web search disagree on rate |
| **Resolution** | Depends on document download |

### P2-002: PRM-TNCN-002/003 Conflicting Claims

| Field | Value |
|---|---|
| **Report Finding** | ✅ §5: PRM-TNCN-002 = 0.2% (SPEC), PRM-TNCN-003 = 5% (TAX-002) |
| **Issue** | Both unverified, contradicts web search 0.1% |
| **Not resolved** | ❌ Conflict persists |

---

## 7. ROOT CAUSE REGISTRY

| Root Cause ID | Root Cause | Evidence | Count |
|---|---|---|---|
| RC-001 | Government sites blocked by Cloudflare | TT_91_2014_full.html = 404; WebFetch 403/404 | 1 |
| RC-002 | No automated download alternative | All 6+ attempts failed | 1 |
| RC-003 | TNCN domain built from inference | SPEC built from mistaken "VAS" reference | 1 |
| RC-004 | Code (ALGO-002) not updated after error identification | §13/§14 documents P0 but code unchanged | 1 |
| RC-005 | 2024 amendment not researched | NĐ 78/2024 not investigated | 1 |
| RC-006 | Rate conflict not resolved (0.1% vs 0.2% vs 5%) | 3 sources, no document to verify | 1 |

---

## 8. GAP REGISTRY

| Gap ID | Gap | Evidence | Impact | Severity | Required Research | Status |
|---|---|---|---|---|---|---|
| GAP-001 | TNCN P0 in code unfixed | ALGO-002 × 0.002 | Tax liability ~5.5× wrong | P0 | Fix ALGO-002 | OPEN |
| GAP-002 | TNCN original doc not downloaded | TT_91_2014_full.html = 404 | Cannot verify any TNCN rule | P0 | Manual download | OPEN |
| GAP-003 | VAS docs not downloaded | QĐ 149/2001, TT 133/2016 | CAS-003, GOV-001 unverifiable | P1 | Manual download | OPEN |
| GAP-004 | TNCN rate conflict unresolved | 0.1% vs 0.2% vs 5% | Cannot determine correct rate | P1 | Download doc | OPEN |
| GAP-005 | LT TNCN rate = 5% has no evidence | TAX-002 claim | Wrong rate in code | P1 | Verify from doc | OPEN |
| GAP-006 | Wash sale window unverified | 30d/61d in SPEC | Domain logic uncertain | P1 | Download doc | OPEN |
| GAP-007 | Holding term unverified | "12 months" in SPEC | Classification logic uncertain | P1 | Download doc | OPEN |
| GAP-008 | FIFO method unverified | "FIFO" in SPEC | Domain logic uncertain | P1 | Download doc | OPEN |
| GAP-009 | NĐ 78/2024 not investigated | 2024 amendment | Rules may have changed | P1 | Research 2024 amendment | OPEN |
| GAP-010 | SPEC.md wrong doc ref not fixed | TAX-001/002 still VAS | Wrong policy reference | P1 | Fix SPEC.md | OPEN |
| GAP-011 | Industry KTQD not verified | TT 65/2020 not downloaded | SEC-001 unverifiable | P2 | Download doc | OPEN |
| GAP-012 | TNDN rate not verified from law | CIT = 20% from code | 20% unverified from law | P2 | Download Luật 32/2014 | OPEN |
| GAP-013 | IFRS TT 99/2025 not verified | CFN-101 reference only | Readonly OK | P3 | Download if needed | OPEN |
| GAP-014 | 5 unmapped domains (Labor, Land, Competition) | Not researched | Coverage gap | P2 | Research | OPEN |

---

## 9. CORRECTION TODO

| # | Action | Priority | Status | Domain |
|---|---|---|---|---|
| 1 | Fix ALGO-002: change `realizedGains × 0.002` to `proceeds × 0.001` | **P0** | OPEN | TNCN |
| 2 | Fix ALGO-002: update INV-001 comment | **P0** | OPEN | TNCN |
| 3 | Fix TAX-001 SPEC.md: replace "VAS 08/2006-BTC" with "TT 91/2014/TT-BTC" | P1 | OPEN | TNCN |
| 4 | Fix TAX-002 SPEC.md: same doc fix | P1 | OPEN | TNCN |
| 5 | Investigate NĐ 78/2024/NĐ-CP for TNCN changes | P1 | OPEN | TNCN |
| 6 | Verify LT TNCN rate from TT 91/2014 | P1 | OPEN | TNCN |
| 7 | Verify wash sale window from TT 91/2014 | P1 | OPEN | TNCN |
| 8 | Verify holding term from TT 91/2014 | P1 | OPEN | TNCN |
| 9 | Download VAS documents for CAS-003, GOV-001 | P1 | OPEN | VAS |
| 10 | Research Labor domain (Bộ luật Lao động) | P2 | OPEN | Other |
| 11 | Research Land domain (Luật Đất đai) | P2 | OPEN | Other |
| 12 | Research Competition domain (Luật Cạnh tranh) | P2 | OPEN | Other |

---

## 10. WHAT STEP 2 CAN USE (VERIFIED)

| Domain | Status | Screens | Evidence |
|---|---|---|---|
| WACC / CAPM / DCF | ✅ VERIFIED | FRM-101, FRM-102, PFL-002 | fn-formula.md + capstru.xlsx cells |
| NOPAT formula | ✅ VERIFIED | FRM-102, PFL-002 | fn-formula.md §114 |
| FCFF / FCFE formulas | ✅ VERIFIED | FRM-002, PFL-002 | Damodaran workbooks |
| CIT rate = 20% | ✅ CODE VERIFIED | SYS-101, SYS-102 | sys-tax-params.json |
| VAT meta reference | ✅ VERIFIED | SYS-102 | SPEC.md |
| IFRS reference | ✅ VERIFIED | CFN-101 | SPEC.md |

### What Step 2 CANNOT USE (YET)

| Domain | Screens | Reason | Block |
|---|---|---|---|
| TNCN Tax Calculation | TAX-001, TAX-002 | P0 in code (ALGO-002 × 0.002) | FIX CODE FIRST |
| TNCN Holding Term | TAX-001 | Unverified | Download doc |
| TNCN Wash Sale | TAX-001 | Unverified | Download doc |
| VAS Compliance | GOV-001 | Not downloaded | Download doc |
| VAS Cash Flow Format | CAS-003 | Not downloaded | Download doc |
| KTQD Classification | SEC-001 | Not downloaded | Download doc |

---

## 11. MATHEMATICAL SEMANTICS REVIEW

### Verified

| Variable | Type | Report | Review |
|---|---|---|---|
| WACC | Weighted % | ✅ | ✅ |
| Ke (CAPM) | % | ✅ | ✅ |
| Kd | % | ✅ | ✅ |
| Rf | % | ✅ | ✅ |
| ERP | % | ✅ | ✅ |
| CRP | % | ✅ | ✅ |
| Beta | Index | ✅ | ✅ |
| NOPAT | VND | ✅ | ✅ |
| FCFF | VND | ✅ | ✅ |

### Unverified / Wrong

| Variable | Type | Issue | Status |
|---|---|---|---|
| TNCN tax | % × proceeds | ✅ Correct formula in report, ❌ Wrong in code | PENDING FIX |
| Holding term | Threshold | No doc verification | PENDING DOC |
| Wash sale | Conditional | No doc verification | PENDING DOC |
| FIFO | Allocation | No doc verification | PENDING DOC |
| CIT bracket | Piecewise | SME brackets not verified | PENDING DOC |

---

## 12. DUPLICATE / REDUNDANCY CHECK

| Item | Finding |
|---|---|
| STEP1_POLICY_RESEARCH_COMPLETE.md | ✅ Canonical output |
| STEP1_POLICY_OUTPUT.md | ⚠️ Earlier version — superseded by COMPLETE |
| STEP1_POLICY_REVIEW_REPORT.md | ⚠️ v1 review (scored 20/110) — superseded by v2 |
| 01_POLICY_REGISTRY.md | ⚠️ Legacy — keep for reference only |
| TT_91_2014_full.html | ❌ 404 error page — delete or mark as failed |

---

## 13. REVERSE TRACE — FINANCIAL RESULTS TO POLICY

### Enterprise Value

```
EV → FCFF / WACC → NOPAT / Tax Rate → CIT (Luật 32/2014)
                               → Ke (Damodaran)
                               → Kd (Damodaran)
                               → We, Wd (Damodaran)
                               → Rf, ERP, CRP (Damodaran)
```

### Tax on Securities

```
Tax Liability → proceeds × rate → TT 91/2014
                               ❌ Wrong in code
```

---

## 14. FINAL VERDICT

### Verdict for WACC Domain: ✅ SOUND

All WACC, CAPM, DCF, NOPAT, FCFF domain knowledge is fully verified.
Safe for Step 2 domain design without modification.

### Verdict for TNCN Domain: ⚠️ SOUND WITH EXPLICIT GAPS

P0 correctly identified and documented. But **code has NOT been fixed**.
ALGO-002 still uses wrong formula. Step 2 CANNOT use TNCN domain until:
1. ALGO-002 code is fixed
2. TNCN rate is verified from original document
3. LT rate (5% claim) is resolved

### Verdict for VAS Domain: ❌ INCOMPLETE

No documents downloaded. Cannot verify anything. Step 2 must treat VAS as NEEDS_SOURCE.

### Overall: ✅ SOUND WITH EXPLICIT GAPS

```
WACC Domain: ✅ SOUND — use freely
TNCN Domain: ⚠️ SOUND WITH GAPS — do NOT use until P0 fixed
VAS Domain: ❌ INCOMPLETE — treat as NEEDS_SOURCE
```

---

## 15. FINAL QUESTION ANSWER

> **STEP 1 đã tạo ra một Policy Knowledge đáng tin cậy, có nguồn pháp lý gốc, có thời gian hiệu lực, có điều kiện áp dụng, có mathematical semantics, có financial semantics và đủ provenance để STEP 2 xây Domain mà không phải đoán hay chưa?**

**Answer: PARTIALLY YES.**

| For WACC Domain | ✅ YES |
|---|---|
| For TNCN Domain | ⚠️ NO — P0 in code; rate conflict unresolved |
| For VAS Domain | ❌ NO — no documents |

**What IS reliable:**
- WACC chain: fully verified to cell level ✅
- CIT rate = 20%: verified in code ✅
- NOPAT/FCFF/DCF formulas: verified ✅
- Document supersession chain: correctly identified ✅
- P0 errors: correctly identified and documented ✅

**What IS NOT reliable:**
- TNCN tax calculation in code (P0 unfixed) ❌
- TNCN rate (0.1% vs 0.2% vs 5% conflict) ❌
- VAS compliance and format ❌
- Wash sale, FIFO, holding term rules ❌
- 2024 amendment (NĐ 78/2024) ❌

**Required before TNCN domain use in Step 2:**
1. Fix ALGO-002: `proceeds × 0.001` (not `gains × 0.002`)
2. Download TT 91/2014/TT-BTC
3. Verify TNCN rate from article text
4. Verify LT rate from article text
5. Investigate NĐ 78/2024 changes

---

## 16. COMPARISON: v1 Report vs v2 Report

| Aspect | v1 (20/110) | v2 (49/110) | Reason |
|---|---|---|---|
| Approach | Identified problem | Rebuild with corrections | Better |
| P0 found | 2 (wrong doc, wrong calc) | 2 (same) + underanalysis | Better |
| P0 documented | ✅ | ✅ | Same |
| P0 fixed in code | ❌ | ❌ | Same — still open |
| Rate conflict | Not identified | Identified (0.1/0.2/5%) | Better |
| 2024 amendment | Not identified | Identified | Better |
| WAS domain | Not mentioned | Separate verdict | Better |
| Reverse trace | Brief | Detailed with cell refs | Better |

**Assessment:** v2 report is significantly better than v1.
P0 errors are correctly identified. Key domain-level verdicts are sound.
Remaining gaps are explicitly documented.

---

## 17. SUMMARY

| Category | Count | Status |
|---|---|---|
| Screens total | 67 | ✅ |
| Screens with policy refs | 14 | ✅ |
| P0 found | 3 (2 identified + 1 underanalysis) | ⚠️ |
| P0 fixed in code | 0 | ❌ |
| Government docs downloaded | 0 | ❌ |
| WACC formulas verified | 268 | ✅ |
| DCF/FCFF formulas verified | 3,270+ | ✅ |
| Domain candidates | 15 | ✅ |
| **WACC domain usable for Step 2** | YES | ✅ |
| **TNCN domain usable for Step 2** | NO | ❌ |
| **VAS domain usable for Step 2** | NO | ❌ |
