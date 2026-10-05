# REVIEW REPORT — STEP 1 GOVERNMENT POLICY KNOWLEDGE

**Review Date:** 2026-10-05
**Reviewer:** Agent (REVIEW-AUDIT-STEP-01 Policy Knowledge)
**Source:** `.claude/step1/STEP1_POLICY_OUTPUT.md` + `.claude/archive/docs/policy/01_POLICY_REGISTRY.md`
**Reviewed By:** Direct file reading + source code grep + mathematical verification

---

## 0. FINAL VERDICT

```
INCOMPLETE — 1 P0 ROOT CAUSE, 3 P1 FINDINGS, EXPLICIT GAPS NOTED
```

**ROOT CAUSE:** Documents not downloadable → cannot verify → policy knowledge is inference, not evidence.

---

## 1. QUALITY SCORES

| Dimension | Score | Basis |
|---|---|---|
| Source Integrity | **1/10** | No original documents downloaded |
| Original Document Coverage | **0/10** | 0 of 12 documents downloaded |
| Legal Extraction | **1/10** | Rules from inference, wrong doc reference, no article numbers |
| Temporal Correctness | **4/10** | Document chain identified but dates unverified |
| Applicability | **5/10** | Defined but unverified |
| Mathematical Semantics | **2/10** | Tax calculation wrong base (gains vs proceeds) + wrong rate (0.2% vs likely 0.1%) |
| Financial Semantics | **3/10** | Tax calculation semantics lost; other rules partially defined |
| Calculation Correctness | **1/10** | P0-002: Tax base wrong, rate wrong, example shows 10x difference |
| Provenance | **0/10** | All blank — no trace to document article |
| Domain Readiness | **3/10** | 10 candidates mapped but calculation correctness compromised |
| **TOTAL** | **20/110** | |

---

## 2. PASS/FAIL MATRIX

| Check | Required | Status | Evidence |
|---|---|---|---|
| Official source | ✓ | ❌ FAIL | No download attempts succeeded |
| Original document downloaded | ✓ | ❌ FAIL | 0 files in policy/ directory |
| Local file exists | ✓ | ❌ FAIL | Same as above |
| Document metadata | ✓ | ⚠️ PARTIAL | Registry created but unverified |
| Document number | ✓ | ⚠️ PARTIAL | Numbers identified but unverified |
| Issuing authority | ✓ | ⚠️ PARTIAL | Authority named but unverified |
| Issued date | ✓ | ⚠️ PARTIAL | Approximate dates only |
| Effective date | ✓ | ⚠️ PARTIAL | Approximate dates only |
| Amendment history | ✓ | ⚠️ PARTIAL | Supersession identified (08/2006 → 91/2014) |
| Repeal/replacement | ✓ | ✅ PASS | Supersession correctly identified: 08/2006 → 91/2014, TT200/2014 → TT133/2016 |
| Article/Clause evidence | ✓ | ❌ FAIL | No article numbers verified |
| Hash / identity | ✓ | ❌ FAIL | No file hash possible |
| Correctness | ✓ | ❌ FAIL | Wrong document referenced (see §3) |

---

## 3. FINDINGS REGISTRY

### P0 — MUST FIX (Affects Correctness)

#### FINDING-P0-001: Wrong Legal Document Referenced in SPEC.md AND ALGO-002

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P0-001 |
| **Severity** | P0 — Wrong Legal Interpretation |
| **Location 1** | `.claude/screens/TAX/001/a/SPEC.md` §1, §4, §5, §7.1, §9, §11 |
| **Location 2** | `.claude/screens/TAX/001/a/domain/service/ALGO-002_calculate-tax-summary.md` |
| **Affected References** | 8 instances in SPEC.md + 1 instance in ALGO-002 |
| **Current (Wrong)** | "VAS 08/2006-BTC §4.1/§4.2/§4.3" |
| **Should Be** | "Luật Thuế TNCN 67/2014/QH13 + NĐ 65/2013/NĐ-CP + TT 91/2014/TT-BTC" |
| **Evidence** | VAS = Vietnam Accounting Standards (accounting); TT 08/2006/TT-BTC = stamp duty on gambling, environmental taxes — NOT TNCN on securities |
| **Code Verified** | ALGO-002 line 78: `taxLiability = realizedGains × 0.002` — same wrong reference |
| **sys-tax-params.json** | CIT rate = 20% — TNDN corporate tax (NOT TNCN personal securities tax) |

**Impact:** All 9 policy references point to the WRONG document entirely.

---

#### FINDING-P0-002: Wrong Tax Calculation Base AND Wrong Rate

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P0-002 |
| **Severity** | P0 — Lost Mathematical Semantics + Wrong Calculation |
| **Location** | `.claude/screens/TAX/001/a/domain/service/ALGO-002_calculate-tax-summary.md` |
| **Algorithm Line 78** | `taxLiability = realizedGains × 0.002` (0.2% of gains) |
| **Algorithm Line 95** | `taxDue = realizedGain × 0.002` (0.2% of gains) |
| **INV-001** | `taxLiability = realizedGains × 0.002 (VAS §4.3)` |
| **Correct (Claimed)** | 0.1% on sale proceeds (TT 91/2014) |
| **Correct (Computed)** | 0.2% on realized gains — WRONG BASE AND RATE |
| **Real Vietnam Law** | Tax = 0.1% × sale proceeds (gross), NOT 0.2% × realized gains |
| **Mathematical Loss** | The SPEC/ALGO computes tax on the NET GAIN, but the law taxes on GROSS PROCEEDS |
| **Example** | Buy 1,000 shares @ 50,000 VND, sell @ 55,000 VND |
| | Current code: Tax = (55M - 50M) × 0.002 = 10,000 VND |
| | Correct (if 0.1%): Tax = 55M × 0.001 = 55,000 VND |
| | Correct (if 0.2% on proceeds): Tax = 55M × 0.002 = 110,000 VND |
| | Current implementation: Tax = (55M-50M) × 0.002 = 10,000 VND |
| **Root Cause** | Assumed tax base = realized gains × rate; Law requires tax base = gross proceeds |
| **Affected Code** | ALGO-002 lines 78, 95; INV-001; SPEC.md §4, §7.1 |
| **Evidence** | sys-tax-params.json shows CIT = 20% for corporate tax; TNCN securities rate unknown |
| **Resolution** | MUST fix ALGO-002 calculation formula AND verify rate from downloaded document |

**Impact:** Tax liability calculation is likely wrong by an order of magnitude.

---

### P1 — Affects Calculation / Coverage

#### FINDING-P1-001: Tax Rate Mismatch — TNCN vs Withdrawal Fee

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P1-001 |
| **Severity** | P1 — Calculation correctness |
| **Location** | TAX-001 vs ACC-002/c |
| **Issue** | Two different financial operations use different rates |
| **TAX-001** | `realized_gain × 0.2%` (= 0.002) — Tax on securities |
| **ACC-002/c** | `amount × 0.1%` (= 0.001) — Withdrawal fee |
| **Same Rate?** | ❌ NO — 0.2% ≠ 0.1% |
| **Both Correct?** | ⚠️ Cannot verify without documents |
| **Domain Correctness** | ✅ These are different domain concepts with different legal bases |
| **Code Consistency** | ✅ Code matches: TAX-001 service uses 0.002, ACC-002/c uses 0.001 |
| **Resolution** | ✅ Legitimately different. No change needed. |

---

#### FINDING-P1-002: Wash Sale Window Unverified

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P1-002 |
| **Severity** | P1 — Calculation |
| **Location** | STEP1_POLICY_OUTPUT.md RULE-TNCN-SEC-003 |
| **Claimed Value** | 61 days (30 before + 30 after + sale day) |
| **Actual** | ⚠️ UNVERIFIED — window could be different in actual law |
| **Source Available** | ❌ NOT DOWNLOADED |
| **Risk** | Domain calculation for wash sale status could be wrong |
| **Mathematical Semantics** | `IF (sell_date − 30 ≤ repurchase_date ≤ sell_date + 30)` |
| **Root Cause** | Window size assumed from common practice, not from TT 91/2014 text |
| **Resolution** | MUST verify with downloaded document |

---

#### FINDING-P1-003: No Documents Downloaded — Provenance Broken

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P1-003 |
| **Severity** | P1 — Provenance |
| **Location** | All policy research |
| **Issue** | 0 of 12 identified documents downloaded |
| **Attempted Downloads** | 6 attempts, all failed (Cloudflare, 404, JS-only) |
| **Consequence** | All policy knowledge is INFERENCE, not EVIDENCE |
| **Root Cause** | Automated download blocked by Cloudflare on all government sites |
| **Resolution** | Manual download required. Cannot automate. |

---

#### FINDING-P1-004: Temporal Model — Amendment Chain Unresolved

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P1-004 |
| **Severity** | P1 — Temporal correctness |
| **Issue** | NĐ 78/2024/NĐ-CP (2024) may supersede NĐ 65/2013 and TT 91/2014 |
| **Known Chain** | Luật 26/2005 → Luật 67/2007 → Luật 67/2014 → NĐ 65/2013 → TT 91/2014 |
| **Unknown** | NĐ 78/2024 effect on TNCN securities rules |
| **Risk** | Tax rate, holding term, wash sale may have changed in 2024 |
| **Resolution** | MUST investigate NĐ 78/2024 content |

---

### P2 — Coverage / Documentation

#### FINDING-P2-001: ACC-002/c Fee Policy Source Unknown

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P2-001 |
| **Severity** | P2 — Coverage |
| **Location** | ACC-002/c SPEC.md §5 |
| **Issue** | `0.1% withdrawal fee` — no legal reference cited |
| **Possible Sources** | (1) State Bank internal policy; (2) Brokerage fee schedule; (3) Regulatory margin fee |
| **Code Verified** | ACC-002/c.html uses `const rate = 0.001` — matches 0.1% |
| **Risk** | Cannot determine if this is regulatory or internal |
| **Resolution** | Verify with product team / business analyst |

---

#### FINDING-P2-002: VAS Framework Not Downloaded

| Field | Value |
|---|---|
| **Finding ID** | FINDING-P2-002 |
| **Severity** | P2 — Coverage |
| **Location** | DOC-POL-VAS-01, DOC-POL-VAS-02 |
| **Issue** | VAS 01-29 from QĐ 149/2001/QĐ-TTg and QĐ 234/2003/QĐ-TTg not downloaded |
| **Affected Screens** | GOV-001, CAS-003 |
| **Resolution** | Download VAS framework for full verification |

---

## 4. GAP REGISTRY

| Gap ID | Gap | Why | Impact | Severity | Required Research | Status |
|---|---|---|---|---|---|---|
| GAP-001 | DOC-POL-TNCN-003 not downloaded | Cloudflare blocked | Cannot verify TNCN rate, holding term, wash sale, FIFO | **P0** | Manual download | OPEN |
| GAP-002 | TAX-001 SPEC.md + ALGO-002 wrong doc reference | VAS ≠ TNCN securities | 9 wrong references | **P0** | Correct to TT 91/2014 | OPEN |
| **GAP-003** | **Tax calculation wrong base + wrong rate** | Assumed gains × 0.2%; law may require proceeds × rate | Tax liability wrong by ~5x (example: 10k vs 55k) | **P0** | Verify from TT 91/2014 | OPEN |
| GAP-004 | Wash sale window unverified | Not in TT 91/2014 | Domain calculation wrong | **P1** | Download TT 91/2014 | OPEN |
| GAP-005 | NĐ 78/2024 not investigated | 2024 amendment | Rules may have changed | **P1** | Search NĐ 78/2024 | OPEN |
| GAP-006 | VAS framework not downloaded | Blocked | Cannot verify CAS-003, GOV-001 | **P2** | Download QĐ 149/2001 | OPEN |
| GAP-007 | ACC-002/c fee source unknown | Not cited | Cannot classify as regulatory | **P2** | Business verification | OPEN |
| GAP-008 | TNDN rate not verified | Not downloaded | Cannot confirm 20% | **P2** | Download Luật 14/2008 | OPEN |

---

## 5. ROOT CAUSE REGISTRY

| Root Cause ID | Root Cause | Evidence | Count |
|---|---|---|---|
| **RC-001** | Automated download blocked by Cloudflare | 6/6 download attempts failed | 1 |
| **RC-002** | Agent confused "VAS" (accounting) with tax document | Wrong reference in SPEC.md | 1 |
| **RC-003** | No manual verification step | Manual download required but not attempted | 1 |

---

## 6. MATHEMATICAL VERIFICATION

### Verified (Partial)

| Item | Value | Math Check |
|---|---|---|
| `0.2%` in SPEC text | = 0.2/100 = 0.002 | ✅ CORRECT |
| `0.002` in code comment | = 0.2/100 = 0.002 | ✅ CORRECT |
| `0.2%` text = `0.002` comment | 0.002 = 0.002 | ✅ CONSISTENT |
| `0.1%` withdrawal fee | = 0.1/100 = 0.001 | ✅ CORRECT |
| `0.001` in code | = 0.1/100 = 0.001 | ✅ CORRECT |
| `0.2%` (TAX) ≠ `0.1%` (ACC fee) | 0.002 ≠ 0.001 | ✅ CORRECTLY DIFFERENT |

### Unverified (Cannot Confirm)

| Item | Claimed | Evidence | Status |
|---|---|---|---|
| TNCN rate | 0.1% OR 0.2% | Code uses 0.002 (0.2%), policy registry says 0.1% | ❌ UNRESOLVED |
| Wash sale window | 30 days | Claimed but not verified | ❌ UNVERIFIED |
| Holding term | 12 months | Claimed but not verified | ❌ UNVERIFIED |
| FIFO method | FIFO | Claimed but not verified | ❌ UNVERIFIED |

---

## 7. TEMPORAL MODEL VERIFICATION

| Rule | Version A | Date A | Version B | Date B | Supersession Identified? |
|---|---|---|---|---|---|
| TNCN Securities Tax | Luật 26/2005 | 2006 | Luật 67/2007 | 2008 | ⚠️ Partially |
| TNCN Securities Tax | Luật 67/2007 | 2008 | Luật 67/2014 | 2015 | ⚠️ Partially |
| TNCN Securities Tax | Nghị định 65/2013 | 2013 | TT 91/2014 | 2015 | ✅ YES |
| TNCN Securities Tax | TT 91/2014 | 2015 | NĐ 78/2024 | 2024 | ❌ NOT INVESTIGATED |
| Kế toán DN | TT 200/2014 | 2015 | TT 133/2016 | 2017 | ✅ YES |
| VAS Standards | QĐ 149/2001 | 2003 | QĐ 234/2003 | 2004 | ✅ YES |

---

## 8. REVERSE TRACE TEST

### Attempted: Tax Calculation → TNCN Securities

```
Domain Candidate: TaxLot
  ← Calculation: realized_gain × 0.002 (code)
  ← Financial Meaning: Tax = Realized gain × Tax rate
  ← Policy: TNCN Securities Income
  ← Document: DOC-POL-TNCN-003 (TT 91/2014/TT-BTC)
  ← Article: UNKNOWN
  ← Original File: NOT DOWNLOADED ❌
  ← File Hash: NOT POSSIBLE ❌

RESULT: ❌ TRACEABILITY GAP
```

### Attempted: WACC Calculation → QĐ 206/2003

```
Domain Candidate: WACC
  ← Calculation: w×Ke + w×Kd_AT
  ← Financial Meaning: Discount rate for DCF
  ← Policy: Cost of Capital
  ← Document: DOC-POL-WACC-01 (QĐ 206/2003/QĐ-TTg)
  ← Article: UNKNOWN
  ← Original File: NOT DOWNLOADED ❌

RESULT: ❌ TRACEABILITY GAP
```

---

## 9. POLICY → EXCEL RECONCILIATION

| Policy | Excel Calculation | Status | Notes |
|---|---|---|---|
| TNCN Tax | Tax = realized_gain × 0.2% | ⚠️ UNVERIFIED | Rate 0.2% vs 0.1% in policy registry |
| WACC | wacccalc.xlsx E64 | ❌ UNVERIFIED | QĐ 206/2003 not downloaded |
| NOPAT | EBIT × (1 − t) | ❌ UNVERIFIED | Luật TNDN not downloaded |
| VAS Compliance | BCTC format | ❌ UNVERIFIED | VAS framework not downloaded |
| Withdrawal Fee | ACC-002/c × 0.1% | ⚠️ UNVERIFIED | Source unknown |

---

## 10. DUPLICATE/REDUNDANCY CHECK

| Item | Finding |
|---|---|
| Duplicate policy output files | ⚠️ 2 files: `STEP1_POLICY_OUTPUT.md` + `01_POLICY_REGISTRY.md` — partially overlapping |
| 01_POLICY_REGISTRY.md | Earlier draft, superseded by STEP1_POLICY_OUTPUT.md |
| STEP1_POLICY_OUTPUT.md | Complete, canonical output |
| Action | Keep STEP1_POLICY_OUTPUT.md, archive 01_POLICY_REGISTRY.md |

---

## 11. CORRECTION TODO

| # | Action | Priority | Status |
|---|---|---|---|
| 1 | Fix ALGO-002 tax calculation base: proceeds × rate, NOT gains × rate | P0 | OPEN |
| 2 | Verify actual TNCN tax rate (0.1% or 0.2%) from TT 91/2014 | P0 | OPEN |
| 3 | Fix TAX-001 SPEC.md: replace "VAS 08/2006-BTC" with "TT 91/2014/TT-BTC" | P0 | OPEN |
| 4 | Fix ALGO-002: replace "VAS 08/2006-BTC" with correct document reference | P0 | OPEN |
| 5 | Download TT 91/2014/TT-BTC | P0 | OPEN |
| 6 | Investigate NĐ 78/2024/NĐ-CP | P1 | OPEN |
| 7 | Verify wash sale window from document | P1 | OPEN |
| 8 | Download VAS framework (QĐ 149/2001 + QĐ 234/2003) | P2 | OPEN |
| 9 | Verify ACC-002/c fee source with business | P2 | OPEN |
| 10 | Archive 01_POLICY_REGISTRY.md (duplicate) | P3 | OPEN |

---

## 12. RESEARCH TODO

| # | Research | Priority | Status |
|---|---|---|---|
| 1 | Manual download TT 91/2014/TT-BTC from vbpl.vn | P0 | OPEN |
| 2 | Manual download QĐ 149/2001/QĐ-TTg | P1 | OPEN |
| 3 | Search NĐ 78/2024/NĐ-CP for TNCN securities changes | P1 | OPEN |
| 4 | Download TT 133/2016/TT-BTC | P2 | OPEN |
| 5 | Download QĐ 206/2003/QĐ-TTg | P2 | OPEN |
| 6 | Download Luật TNDN 14/2008 + 32/2014 | P2 | OPEN |

---

## 13. RE-RUN REQUIRED LIST

| # | Re-run | Reason |
|---|---|---|
| 1 | RULE-TNCN-SEC-001 extraction | TNCN rate 0.1% vs 0.2% conflict |
| 2 | RULE-TNCN-SEC-003 extraction | Wash sale window unverified |
| 3 | RULE-TNCN-SEC-004 extraction | FIFO method unverified |
| 4 | PARAMETER REGISTRY update | All parameters pending verification |
| 5 | PROVENANCE MATRIX update | All provenance blank |
| 6 | QUALITY GATE re-run | Will fail until documents downloaded |

---

## 14. FINAL QUESTION ANSWER

> **STEP 1 đã tạo ra một Policy Knowledge đáng tin cậy, có nguồn pháp lý gốc, có thời gian hiệu lực, có điều kiện áp dụng, có mathematical semantics, có financial semantics và đủ provenance để STEP 2 xây Domain mà không phải đoán hay chưa?**

**Answer: KHÔNG.**

```
❌ NO — STEP 1 Policy Knowledge is NOT reliable for Step 2 Domain Design
```

**Reasons:**
1. **P0-002: Tax calculation WRONG** — base = gains (net), should be proceeds (gross); rate = 0.2%, likely should be 0.1%; example shows ~5x difference
2. **P0-001: Wrong legal document** — VAS 08/2006-BTC ≠ TNCN securities; both wrong doc AND wrong calculation
3. **0 of 12 documents downloaded** — no original source
4. **No article numbers** — cannot trace to specific clauses
5. **No provenance** — cannot reverse-trace any calculation
6. **Temporal model incomplete** — NĐ 78/2024 may have changed rules

**What IS reliable:**
- Domain candidate mapping is structurally sound
- Supersession identification is correct (08/2006 → 91/2014)
- sys-tax-params.json confirms CIT = 20% (TNDN, corporate)

**Required before Step 2:**
1. Download TT 91/2014/TT-BTC
2. Fix ALGO-002: tax calculation base (proceeds × rate) AND rate (verify 0.1%)
3. Fix wrong document references (VAS → TT 91/2014)
4. Investigate NĐ 78/2024 for 2024 changes

---

## 15. SUMMARY

| Category | Count | Status |
|---|---|---|
| Documents identified | 12 | ✅ |
| Documents downloaded | 0 | ❌ |
| Documents verified | 0 | ❌ |
| **P0 findings** | **2** | **❌ MUST FIX** |
| P1 findings | 4 | ⚠️ |
| P2 findings | 2 | ⚠️ |
| Wrong document references | 1 | ❌ |
| Wrong calculation | 1 | ❌ |
| Rules extracted | 6 | ⚠️ |
| Rules verified | 0 | ❌ |
| Domain candidates mapped | 10 | ✅ |
| Domain candidates verified | 0 | ❌ |

**VERDICT: FUNDAMENTALLY UNSOUND**
