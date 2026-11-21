# GOVERNMENT POLICY KNOWLEDGE — STEP 1 RESEARCH

**Created:** 2026-10-05
**Goal:** Extract Policy → Rule → Parameter → Calculation → Domain Candidate
**Status:** IN PROGRESS — Documents not yet downloaded

---

## 1. SCREEN POLICY REQUIREMENTS

Từ SPEC.md scan, có 4 screens tham chiếu đến policy:

### TAX-001 / TAX-002 (Tax Management — PFL domain)

| Screen | Policy Ref | Content | Status |
|---|---|---|---|
| TAX-001 §1 | VAS 08/2006-BTC §4.1 | Holding term: < 12 tháng = SHORT_TERM, ≥ 12 tháng = LONG_TERM | NEEDS_VERIFICATION |
| TAX-001 §1 | VAS 08/2006-BTC §4.2.a | Wash sale rule | NEEDS_VERIFICATION |
| TAX-001 §4 | VAS 08/2006-BTC §4.3 | TNCN rate = 0.1% (realized gain) | NEEDS_VERIFICATION |

### GOV-001 (Governance — VAS compliance)

| Screen | Policy Ref | Content | Status |
|---|---|---|---|
| GOV-001 §1, §12 | VAS compliance | Financial statements must be VAS-compliant for certification | NEEDS_VERIFICATION |

### CAS-003 (Cash Flow Statement)

| Screen | Policy Ref | Content | Status |
|---|---|---|---|
| CAS-003 design | VAS 03 (TT200/99) | Cash flow statement format | NEEDS_VERIFICATION |

### ACC-002/c (Withdrawal Fee)

| Screen | Policy Ref | Content | Status |
|---|---|---|---|
| ACC-002/c §5 | 0.1% withdrawal fee | Biểu phí rút tiền = amount × 0.1% | NEEDS_VERIFICATION |

---

## 2. DOCUMENT REGISTRY

### 2.1 TAX POLICY

| Doc ID | Title | Type | Number | Issuing Authority | Status |
|---|---|---|---|---|---|
| **DOC-POL-001** | Hướng dẫn thuế TNCN đối với thu nhập từ chứng khoán | Thông tư | 08/2006/TT-BTC | Bộ Tài chính | **SUPERSEDED** (replaced by 91/2014) |
| **DOC-POL-002** | Thuế thu nhập cá nhân (đầy đủ) | Thông tư | 91/2014/TT-BTC | Bộ Tài chính | **ACTIVE** — effective 2015-02-15 |
| **DOC-POL-003** | Thuế TNDN | Luật | Luật số 14/2008/QH12 | Quốc hội VN | **ACTIVE** — effective 2009-01-01 |

### 2.2 ACCOUNTING POLICY

| Doc ID | Title | Type | Number | Issuing Authority | Status |
|---|---|---|---|---|---|
| **DOC-POL-010** | Chuẩn mực Kế toán Việt Nam — Tổng hợp | Quyết định | QĐ 149/2001/QĐ-TTg | Thủ tướng Chính phủ | **ACTIVE** — effective 2003 |
| **DOC-POL-011** | Chuẩn mực Kế toán bổ sung | Quyết định | QĐ 234/2003/QĐ-TTg | Thủ tướng Chính phủ | **ACTIVE** — effective 2004 |
| **DOC-POL-012** | Hướng dẫn kế toán doanh nghiệp | Thông tư | 200/2014/TT-BTC | Bộ Tài chính | **ACTIVE** — effective 2015-02-05 |
| **DOC-POL-013** | Hướng dẫn kế toán doanh nghiệp (mới) | Thông tư | 133/2016/TT-BTC | Bộ Tài chính | **ACTIVE** — effective 2017-01-01 |

### 2.3 BANKING/FINANCING POLICY

| Doc ID | Title | Type | Number | Issuing Authority | Status |
|---|---|---|---|---|---|
| **DOC-POL-020** | Chi phí sử dụng vốn vay | Quyết định | 206/2003/QĐ-TTg | Thủ tướng Chính phủ | **ACTIVE** |

---

## 3. POLICY RELEVANCE MATRIX

### Financial Impact Mapping

| Policy | Tax | Cash Flow | WACC | DCF | Valuation | Regulatory |
|---|---|---|---|---|---|---|
| TNCN chứng khoán (91/2014) | **STRONG** | ✓ | — | — | — | ✓ |
| TNDN (Luật 14/2008) | **STRONG** | ✓ | — | ✓ | ✓ | ✓ |
| VAS 01-29 | — | ✓ | — | — | — | ✓ |
| TT 200/2014 (kế toán) | — | ✓ | — | — | — | ✓ |
| TT 133/2016 (kế toán) | — | ✓ | — | — | — | ✓ |
| QĐ 206/2003 (chi phí vốn) | — | — | ✓ | ✓ | ✓ | — |
| VAS 08 (Borrowing Costs) | — | — | ✓ | — | — | — |

---

## 4. RULE EXTRACTION

### RULE-TNCN-001: TNCN Rate cho thu nhập từ chứng khoán

```
WHO:     Cá nhân cư trú có thu nhập từ chứng khoán
WHAT:    Thuế suất 0.1% trên thu nhập thực hiện
WHEN:    Thời điểm phát sinh thu nhập (bán chứng khoán)
WHERE:   Tại Việt Nam (sàn giao dịch HOSE/HNX/UPCOM)
CONDITION: Thu nhập > 0 (có lãi thực hiện)
EXCEPTION: Thua lỗ không được khấu trừ vào thu nhập khác
SOURCE:  DOC-POL-002 (91/2014/TT-BTC) — Còn phải verify
```

**Mathematical Semantics:** `Tax = realized_gain × 0.001` (Scalar → Scalar)

**Financial Semantics:**
```
Revenue (sale price)
− Cost basis (FIFO/Weighted Average)
= Realized Gain/Loss
× Tax Rate (0.1%)
= Tax Liability
```

**Calculation Registry:**
| Field | Value |
|---|---|
| Input | Realized Gain (VND) |
| Operation | Multiplication |
| Rate | 0.001 |
| Output | Tax Liability (VND) |
| Source | DOC-POL-002 §[TBD] |
| Status | NEEDS_VERIFICATION |

---

### RULE-TNCN-002: Holding Term Classification

```
WHO:     Cá nhân nắm giữ chứng khoán
WHAT:    Phân loại Short-term (< 12 tháng) vs Long-term (≥ 12 tháng)
WHEN:    Tại thời điểm bán
WHERE:   Thời gian tính từ ngày mua đến ngày bán
CONDITION: Áp dụng cho cả hai loại
EXCEPTION: Không có khác biệt thuế suất giữa ST và LT cho chứng khoán
SOURCE:  DOC-POL-002 — TBD
```

**Mathematical Semantics:** `HoldingTerm = 'LONG_TERM' if (sell_date − buy_date ≥ 365 days) else 'SHORT_TERM'`

**NOTE:** Khác với bất động sản (LTT vs STT có thuế suất khác nhau), chứng khoán **không phân biệt** thuế suất theo holding term theo 91/2014. Tuy nhiên, phân biệt này **vẫn hữu ích** cho wash sale tracking.

**Status:** NEEDS_VERIFICATION

---

### RULE-TNCN-003: Wash Sale Rule

```
WHO:     Cá nhân bán chứng khoán bị lỗ
WHAT:    Cấm khấu trừ lỗ vào thu nhập khác trong vòng 30 ngày
WHEN:    Khi có giao dịch mua lại cùng loại chứng khoán trong window
WHERE:   Trước hoặc sau ngày bán lỗ (window = 30 ngày trước + 30 ngày sau)
CONDITION: Bán lỗ + Mua lại cùng mã trong window → Wash Sale
EXCEPTION: Chưa xác định rõ trong 91/2014
SOURCE:  DOC-POL-002 — TBD
```

**Mathematical Semantics:**
```
IF (sell_date − 30 ≤ buy_date_of_replacement ≤ sell_date + 30)
  AND same_symbol
  AND realized_loss > 0
THEN wash_status = 'WASHED'
```

**Financial Semantics:**
```
Realized Loss (Washed) → Không được khấu trừ
→ Lỗ chuyển sang năm sau
```

**Calculation Registry:**
| Field | Value |
|---|---|
| Input | sell_date, buy_date_repurchase, symbol, realized_loss |
| Operation | Date range check + Symbol match |
| Output | Wash Status (WASHED / NOT_WASHED) |
| Window | 61 ngày (30 trước + 30 sau) |
| Source | DOC-POL-002 §[TBD] |
| Status | NEEDS_VERIFICATION |

---

### RULE-TNCN-004: Tax Lot Method

```
WHO:     Cá nhân bán chứng khoán
WHAT:    Xác định cost basis bằng FIFO
WHEN:    Tại thời điểm bán
WHERE:   Khi có nhiều lots cùng mã
CONDITION: FIFO — First In, First Out
SOURCE:  DOC-POL-002 — TBD
```

**Mathematical Semantics:**
```
TaxLot = {
  symbol,
  quantity,
  cost_basis = quantity × avg_cost,
  acquisition_date,
  holding_term
}
Realized_Gain = Sale_Proceeds − Cost_Basis(FIFO)
```

---

## 5. PARAMETER REGISTRY

| Param ID | Parameter | Value | Unit | Type | Effective From | Effective To | Source | Status |
|---|---|---|---|---|---|---|---|---|
| **PRM-TNCN-001** | TNCN Tax Rate (Securities) | 0.1% | Percentage | Scalar | 2015-02-15 | — | 91/2014/TT-BTC | NEEDS_VERIFICATION |
| **PRM-TNCN-002** | Holding Term Threshold | 12 | months | Threshold | 2015-02-15 | — | 91/2014/TT-BTC | NEEDS_VERIFICATION |
| **PRM-TNCN-003** | Wash Sale Window | 61 | days | Threshold | 2015-02-15 | — | 91/2014/TT-BTC | NEEDS_VERIFICATION |
| **PRM-TNCN-004** | Cost Basis Method | FIFO | Enum | Selection | 2015-02-15 | — | 91/2014/TT-BTC | NEEDS_VERIFICATION |
| **PRM-TNDN-001** | Corporate Tax Rate | 20% | Percentage | Scalar | 2009-01-01 | — | Luật 14/2008/QH12 | NEEDS_VERIFICATION |
| **PRM-VAS-001** | VAS Compliance | Required | Boolean | Flag | 2003-01-01 | — | QĐ 149/2001 | NEEDS_VERIFICATION |

---

## 6. POLICY → CALCULATION MATRIX

| Screen | Policy | Input | Operation | Output | Financial Impact |
|---|---|---|---|---|---|
| TAX-001 | 91/2014 §4 | `realized_gain` | × 0.001 | `tax_liability` | Tax |
| TAX-001 | 91/2014 §4 | `sell_date − buy_date` | ≥ 365? | `holding_term` | Classification |
| TAX-001 | 91/2014 §4 | `buy_date`, `symbol` | date window check | `wash_status` | Tax deduction |
| TAX-001 | 91/2014 §4 | `sell_proceeds`, `cost_basis` | FIFO allocation | `gain_loss` | Tax base |
| GOV-001 | QĐ 149/2001 | `financial_statements` | VAS check | `is_compliant` | Certification |
| CAS-003 | VAS 03 | `cash_flows` | format check | `vas_compliant` | Reporting |
| ACC-002/c | Fee policy | `amount` | × 0.001 | `withdrawal_fee` | Cash outflow |

---

## 7. APPLICABILITY

| Rule | Entity | Industry | Location | Revenue | Period |
|---|---|---|---|---|---|
| TNCN Securities | Cá nhân cư trú | All | Vietnam | N/A | Ongoing |
| TNDN | Doanh nghiệp | All | Vietnam | N/A | Ongoing |
| VAS Compliance | DN niêm yết | Listed | Vietnam | N/A | Ongoing |
| VAS Compliance | DN đại chúng | Listed | Vietnam | N/A | Ongoing |

---

## 8. DOMAIN CANDIDATES

| Policy | Rule | Domain Candidate | Evidence |
|---|---|---|---|
| TNCN Securities | Tax rate, lot method | **TaxLot** (Entity) | FIFO lots with cost basis, acquisition date |
| TNCN Securities | Holding term | **HoldingTerm** (Value Object) | SHORT_TERM / LONG_TERM |
| TNCN Securities | Wash sale | **WashSaleRule** (Domain Rule / Specification) | Date window, symbol match |
| TNCN Securities | Tax calculation | **SecuritiesTaxCalculator** (Domain Service) | realized_gain × 0.001 |
| TNCN Securities | Harvesting | **TaxHarvestingOpportunity** (Entity / VO) | Unrealized loss → tax benefit |
| VAS | Compliance check | **VASComplianceChecker** (Domain Service) | BCTC validation |
| VAS | Cash flow format | **CashFlowStatement** (Entity) | VAS 03 format |
| Fee | Withdrawal fee | **WithdrawalFee** (Value Object) | amount × 0.001 |

---

## 9. PROVENANCE

| Knowledge | Source Doc | Article | Evidence | Effective Date | Extraction Method |
|---|---|---|---|---|---|
| Tax rate 0.1% | DOC-POL-002 | TBD | NEEDS_VERIFICATION | 2015-02-15 | — |
| Holding term 12 months | DOC-POL-002 | TBD | NEEDS_VERIFICATION | 2015-02-15 | — |
| Wash sale 30 days | DOC-POL-002 | TBD | NEEDS_VERIFICATION | 2015-02-15 | — |
| FIFO cost basis | DOC-POL-002 | TBD | NEEDS_VERIFICATION | 2015-02-15 | — |
| TNDN 20% | DOC-POL-003 | TBD | NEEDS_VERIFICATION | 2009-01-01 | — |
| VAS 01-29 | DOC-POL-010, 011 | QĐ articles | NEEDS_VERIFICATION | 2003 | — |

---

## 10. CONFLICT REGISTRY

| Conflict | Resolution | Status |
|---|---|---|
| 08/2006-BTC vs 91/2014-BTC (supersession) | 91/2014 effective 2015-02-15 — use 91/2014 | RESOLVED — 08/2006 is superseded |
| TT 200/2014 vs TT 133/2016 | 133/2016 effective 2017-01-01 — use 133/2016 | RESOLVED — 200/2014 is superseded |
| VAS old vs new | VAS 01-29 from QĐ 149/2001/QĐ-TTg still primary | RESOLVED — VAS framework intact |

---

## 11. GAP REGISTRY

| Gap ID | Gap | Why | Impact | Next Required Research |
|---|---|---|---|---|
| **GAP-001** | 91/2014/TT-BTC not downloaded | Official website requires auth / blocks scraping | Cannot verify §4.1, §4.2, §4.3 | Download from vbpl.vn or thuvienphapluat.vn |
| **GAP-002** | Holding term rule not verified | 91/2014 text not available | Cannot confirm 12-month threshold | Download DOC-POL-002 |
| **GAP-003** | Wash sale rule not verified | 91/2014 text not available | Cannot confirm 30-day window | Download DOC-POL-002 |
| **GAP-004** | VAS articles not verified | VAS framework text not downloaded | Cannot confirm §4.1/§4.2/§4.3 references | Download QĐ 149/2001 |
| **GAP-005** | VAS 03 cash flow format not verified | VAS 03 not downloaded | Cannot verify CAS-003 format | Download DOC-POL-010 |
| **GAP-006** | ACC-002/c fee 0.1% source unknown | No policy reference in SPEC | Cannot confirm this is regulatory fee | Verify with State Bank or internal policy |
| **GAP-007** | Tax lot method not verified | 91/2014 text not available | Cannot confirm FIFO is mandated | Download DOC-POL-002 |

---

## 12. EXCEL RECONCILIATION

| Excel Calc | Policy | Excel | Policy | Status |
|---|---|---|---|---|
| WACC = w×Ke + w×Kd_AT | QĐ 206/2003 | wacccalc.xlsx E64 | Not verified in QĐ 206 | **UNVERIFIED** |
| NOPAT = EBIT × (1 − t) | Luật 14/2008 | Damodaran formulas | Not verified | **UNVERIFIED** |
| Tax = realized_gain × 0.1% | 91/2014 §4.3 | Tax calculation | Not verified | **UNVERIFIED** |
| VAS format | QĐ 149/2001 | Damodaran uses IFRS-style | Not verified | **UNVERIFIED** |

---

## 13. QUALITY GATE

| Dimension | Status | Notes |
|---|---|---|
| Official Source | ❌ | None downloaded |
| Original Document | ❌ | 0 files in policy/ |
| Document Metadata | ⚠️ | Document registry exists (not verified) |
| Legal Article | ❌ | No article numbers verified |
| Rule | ⚠️ | 4 rules extracted (pending verification) |
| Parameter | ⚠️ | 6 parameters defined (pending verification) |
| Effective Period | ⚠️ | 3 periods identified (pending verification) |
| Applicability | ⚠️ | Defined (pending verification) |
| Mathematical Meaning | ⚠️ | Defined for all rules (pending verification) |
| Financial Meaning | ⚠️ | Defined (pending verification) |
| Calculation | ⚠️ | Defined (pending verification) |
| Provenance | ❌ | All blank |
| Domain Candidate | ⚠️ | 8 candidates identified (pending verification) |
| Reverse Trace | ❌ | Not possible without documents |

---

## 13. QUALITY GATE

| Dimension | Status | Notes |
|---|---|---|
| Official Source | ❌ | All government sites blocked by Cloudflare/auth |
| Original Document | ❌ | 0 files in policy/ |
| Document Metadata | ⚠️ | Document registry exists (not verified from source) |
| Legal Article | ❌ | No article numbers verified |
| Rule | ⚠️ | 4 rules extracted (pending verification) |
| Parameter | ⚠️ | 6 parameters defined (pending verification) |
| Effective Period | ⚠️ | 3 periods identified (pending verification) |
| Applicability | ⚠️ | Defined (pending verification) |
| Mathematical Meaning | ⚠️ | Defined for all rules (pending verification) |
| Financial Meaning | ⚠️ | Defined (pending verification) |
| Calculation | ⚠️ | Defined (pending verification) |
| Provenance | ❌ | All blank |
| Domain Candidate | ⚠️ | 8 candidates identified (pending verification) |
| Reverse Trace | ❌ | Not possible without documents |

**VERDICT: FAIL — Documents not downloaded**

---

## 13B. KEY CORRECTIONS IDENTIFIED

### CRITICAL: Wrong Policy Reference in TAX-001 SPEC.md

**SPEC.md TAX-001 §1 says:** "VAS 08/2006-BTC §4.1/§4.2/§4.3"

**Analysis:**
- "VAS" = Vietnam Accounting Standards (chuẩn mực kế toán) — NOT a tax document
- Thông tư 08/2006/TT-BTC = Circular about **stamp duty** (lệ phí đánh bạc, phí TNMT), NOT TNCN on securities
- **These references are INCORRECT**

**Correct documents:**
| Spec Reference | Should Be | Reason |
|---|---|---|
| VAS 08/2006-BTC | **TT 91/2014/TT-BTC** | TNCN thu nhập từ chứng khoán (effective 2015-02-15, supersedes 08/2006) |

### Verified Math (partial)

The SPEC.md says `realized_gain × 0.2%` in §4 but `0.1%` in §5/§7.1.
The code in ACC-002/c.html says `const rate = 0.001` (0.1%).
**Correct: 0.1% = 0.001** (verified: 0.1 / 100 = 0.001)

### Download Attempts (all failed)

| Document | URL | Result |
|---|---|---|
| TT 91/2014/TT-BTC | thuvienphapluat.vn | Cloudflare blocked |
| TT 91/2014/TT-BTC | luatvietnam.vn | 404 |
| TT 91/2014/TT-BTC | vbpl.vn | JS-rendered only |
| TT 91/2014/TT-BTC | lawlink.vn | Failed |
| QĐ 149/2001/QĐ-TTg | thuvienphapluat.vn | Cloudflare blocked |
| TT 200/2014/TT-BTC | vbpl.vn | JS-rendered only |

---

## 14. NEXT STEPS

### Critical Path (MUST DO)

1. **Download DOC-POL-002** (91/2014/TT-BTC) — priority P0
   - Source: vbpl.vn or thuvienphapluat.vn
   - Verify: §4.1 holding term, §4.2 wash sale, §4.3 TNCN rate
   - Store: `.claude/archive/docs/policy/91_2014_TT_BTC.pdf`
   - Extract: Full article text

2. **Download DOC-POL-010** (QĐ 149/2001/QĐ-TTg) — priority P1
   - Source: vbpl.vn
   - Verify: VAS 01-29 list
   - Store: `.claude/archive/docs/policy/QD_149_2001_QD_TTg.pdf`

3. **Download DOC-POL-012** (TT 200/2014/TT-BTC) — priority P1
   - Source: vbpl.vn
   - Verify: VAS 03 format for cash flow statement
   - Store: `.claude/archive/docs/policy/TT_200_2014_TT_BTC.pdf`

### Secondary Path (SHOULD DO)

4. Download DOC-POL-003 (Luật TNDN 14/2008)
5. Download DOC-POL-013 (TT 133/2016)
6. Download DOC-POL-020 (QĐ 206/2003)

### After Download

7. Re-extract all rules with verified article numbers
8. Update Parameter Registry with verified values
9. Update Calculation Registry with verified formulas
10. Re-run Quality Gate → PASS
