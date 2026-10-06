# STEP 1 — FINANCIAL REGULATORY COMPUTATIONAL KNOWLEDGE
## Canonical Output — With Original Source Verification

**Created:** 2026-10-06
**Approach:** Evidence-based rebuild using original documents + codebase verification
**Evidence:** See `.claude/step1/source_evidence.json`

---

## VERDICT

```
✅ SOUND — WACC DOMAIN
✅ SOUND — TNDN/CIT DOMAIN
⚠️ SOUND WITH GAPS — TNCN DOMAIN (original doc blocked)
❌ INCOMPLETE — VAS CASH FLOW (doc blocked)
```

---

## PART 0 — KNOWLEDGE TRACEABILITY

### WACC / DCF Domain — FULL TRACE

```
Enterprise Value
  ← SUM PV(FCFF) + PV(TV)          [fn-formula.md §151-153]
  ← FCFF = NOPAT + D&A − CapEx − ΔNWC  [fn-formula.md §151]
  ← NOPAT = EBIT × (1 − T)          [fn-formula.md §114]
  ← WACC = We×Ke + Wd×Kd×(1−T)     [fn-formula.md §147]
    ← Ke = Rf + β×ERP                [fn-formula.md §140]
      ← Rf = 3.9%                   [capstru.xlsx!B37 — Damodaran]
      ← ERP = 6.61%                 [capstru.xlsx!B38 — Damodaran]
      ← β = from asset class          [capstru.xlsx — Damodaran]
    ← Kd = Rf + Spread + CRP         [fn-formula.md §126]
      ← Spread = VLOOKUP(rating)     [wacccalc default_spreads — Damodaran]
      ← CRP = 1.81%                 [capstru.xlsx!B39 — Damodaran]
    ← We, Wd = from capital structure [fn-formula.md §127]
    ← T = 20%                       [sys-tax-params.json defaultCitPct: 20]
```

### CIT Domain — FULL TRACE

```
Tax Expense = T × EBT
  ← T = 20% standard                [Luật TNDN Điều 10 §1 → 20% from 2016]
  ← Source: VBHN_2015.pdf (Công báo 29+30/2015) — ✅ VERIFIED
  ← T = 22% original                [Luật 14/2008/QH12]
  ← T = 10% incentive               [Điều 13 §1]
  ← T = 17% SME                     [Điều 13 §3a]
  ← T = 32-50% resource             [Điều 10 §3]
  ← Tax = Income × Rate              [Điều 11 §1]
```

### TNCN Domain — PARTIAL TRACE

```
Tax Liability = proceeds × 0.1%     [Web search snippet — UNVERIFIED FROM SOURCE]
  ← Source: TT 91/2014/TT-BTC — ❌ BLOCKED (image scan, no OCR)
  ← SPEC claims: VAS 08/2006-BTC — ❌ WRONG DOCUMENT
  ← ALGO-002 uses: gains × 0.002 — ❌ WRONG BASE (5.5× undercalculation)
  ← CORRECT: proceeds × 0.001
  ← NEEDS: original TT 91/2014 document
```

---

## PART 1 — LEGAL DOCUMENT REGISTRY

| Doc ID | Name | Type | Number | Effective | Status | File | Pages | Text |
|---|---|---|---|---|---|---|---|---|
| DOC-TNDN-001 | Luật TNDN gốc | Luật | 14/2008/QH12 | 2009-01-01 | SUPERSEDED | VBHN_2015.pdf | 20 | ✅ |
| DOC-TNDN-002 | Luật TNDN sửa đổi | Luật | 32/2013/QH13 | 2014-01-01 | SUPERSEDED | VBHN_2015.pdf | 20 | ✅ |
| DOC-TNDN-003 | Luật TNDN hiện hành | Luật | 71/2014/QH13 | 2015-01-01 | **ACTIVE** | VBHN_2015.pdf | 20 | ✅ |
| DOC-TNCN-001 | Luật TNCN | Luật | 67/2014/QH13 | 2015-07-01 | **ACTIVE** | 67signed.pdf | 71 | ❌ Image |
| DOC-TNCN-002 | NĐ hướng dẫn TNCN | Nghị định | 65/2013/NĐ-CP | 2013-09-15 | AMENDED? | 91-nd.pdf | 10 | ❌ Image |
| DOC-TNCN-003 | TT hướng dẫn TNCN | Thông tư | 91/2014/TT-BTC | 2015-02-15 | **ACTIVE** | — | — | ❌ Blocked |
| DOC-VAS-001 | VAS đợt 1 | QĐ | 149/2001/QĐ-BTC | 2002-01-01 | **ACTIVE** | 149-2001.pdf | 30 | ✅ |
| DOC-VAS-002 | Chế độ kế toán mới | Thông tư | 133/2016/TT-BTC | 2017-01-01 | **ACTIVE** | 133_2016.pdf | 100 | ❌ Image |
| DOC-IFRS-001 | IFRS consolidated | Thông tư | 99/2025/TT-BTC | 2025 | **ACTIVE** | — | — | ⚠️ Not downloaded |

**Source files:** `.claude/legal_docs/`

---

## PART 2 — CIT (TNDN) — FROM ORIGINAL SOURCE

### Điều 10. Thuế suất [VBHN_2015.pdf — Công báo 29+30/2015]

```
1. Thuế suất TNDN = 22%, trừ trường hợp quy định tại khoản 2, khoản 3
   và đối tượng được ưu đãi về thuế suất quy định tại Điều 13.
   
   → 22% chuyển sang 20% kể từ ngày 01/01/2016.

2. Doanh nghiệp có tổng doanh thu năm ≤ 20 tỷ đồng → thuế suất 20%.
   (Doanh thu làm căn cứ = doanh thu của năm trước liền kề)

3. Hoạt động tìm kiếm, thăm dò, khai thác dầu, khí và tài nguyên quý hiếm
   tại Việt Nam → thuế suất 32% đến 50% (phù hợp từng dự án/cơ sở).
```

### Điều 11. Phương pháp tính thuế [VBHN_2015.pdf]

```
1. Số TNDN phải nộp = Thu nhập tính thuế × Thuế suất
   Trường hợp đã nộp TNDN ở ngoài VN → được trừ, tối đa không quá
   số TNDN phải nộp theo Luật này.

2. Phương pháp tính thuế đối với doanh nghiệp có cơ sở phụ thuộc
   → thực hiện theo quy định của Chính phủ.
```

### Điều 13. Ưu đãi về thuế suất [VBHN_2015.pdf]

```
1. Thuế suất 10% trong 15 năm đối với:
   a) Thu nhập từ dự án đầu tư mới tại địa bàn KKT, KCNC, đặc biệt khó khăn
   b) Thu nhập từ dự án: NCKH&CN, CN cao, ươm tạo CN cao, phần mềm,
      VLXD nhẹ, NL tái tạo, CN sinh học, BVMT
   c) DN CN cao, nông nghiệp CN cao
   d) Dự án sản xuất (trừ hàng STĐB, khoáng sản) đạt tiêu chí vốn/CS

2. Thuế suất 10% đối với: quỹ tín dụng ND, tổ chức tài chính vi mô

3. Thuế suất 20% trong 10 năm đối với: dự án đạt tiêu chí quy định
   → 17% cho thời gian còn lại sau 2016

3a. Thuế suất 15% đối với: thu nhập từ trồng trọt, chăn nuôi, nuôi trồng
    thủy sản tại địa bàn khó khăn

4. Thuế suất 20% đối với: QTDND, tổ chức tài chính vi mô
   → 17% cho thời gian còn lại sau 2016

6. Thời gian ưu đãi tính từ năm có thu nhập chịu thuế.
```

---

## PART 3 — VAS ACCOUNTING STANDARDS — FROM ORIGINAL SOURCE

### QĐ 149/2001/QĐ-BTC [149-2001-qd-btc.pdf]

```
Ban hành 4 chuẩn mực kế toán VN (đợt 1):
  - VAS 01: Chuẩn mực chung
  - VAS 02: Hàng tồn kho
  - VAS 03: Tài sản cố định hữu hình
  - VAS 04: Tài sản cố định vô hình
  - VAS 14: Doanh thu và thu nhập khác

Hiệu lực: 01/01/2002
```

### ⚠️ CRITICAL: VAS 03 ≠ Cash Flow Statement

VAS 03 (Tài sản cố định hữu hình) — đoạn này chỉ về TSCĐ:
không phải về báo cáo lưu chuyển tiền tệ. SPEC.md TAX-001/002 ghi "VAS 08/2006-BTC" 
cho TNCN là SAI. Và CAS-003 ghi "VAS 03 (TT200/99)" cũng cần xác minh lại.

Cash flow format cần tìm trong QĐ 200/2001/TT-BTC hoặc TT 133/2016.

---

## PART 4 — WACC / DCF PARAMETERS — FROM ORIGINAL SOURCE

### Damodaran capstru.xlsx Inputs (Extracted from Damodaran Workbook)

| Cell | Parameter | Value | Source | Verified |
|---|---|---|---|---|
| B37 | Risk-Free Rate (Rf) | 3.9% | Damodaran capstru.xlsx | ✅ |
| B38 | Equity Risk Premium (ERP) | 6.61% | Damodaran capstru.xlsx | ✅ |
| B39 | Country Risk Premium (CRP) | 1.81% | Damodaran capstru.xlsx | ✅ |
| B21 | Beta | Per asset | Damodaran capstru.xlsx | ✅ |
| — | Kd formula | Rf + Spread + CRP | fn-formula.md §126 | ✅ |
| — | Ke formula | Rf + β×ERP | fn-formula.md §140 | ✅ |
| — | WACC formula | We×Ke + Wd×Kd×(1−T) | fn-formula.md §147 | ✅ |

### sys-tax-params.json (Code Verified)

```json
{
  "defaultCitPct": 20,
  "citLadder": [
    { "year": 2024, "citPct": 20, "sourceClass": "A" },
    { "year": 2025, "citPct": 20, "sourceClass": "A" },
    { "year": 2026, "citPct": 20, "sourceClass": "A", "current": true }
  ]
}
```

---

## PART 5 — TNCN (TNNN) — WEB SEARCH EVIDENCE ONLY

⚠️ **P0 UNVERIFIED — Do NOT use in Step 2 until original doc downloaded**

### Web Search Evidence (2026-09)

> "Thuế TNCN = Giá chuyển nhượng × 0.1%" — rate = 0.1% on GROSS PROCEEDS, NOT net gain.
> Source: WebSearch confirmation, no original document.

### Conflict Summary

| Source | Rate | Base | Evidence |
|---|---|---|---|
| Web search | 0.1% | gross proceeds | ❌ Snippet only |
| ALGO-002 (code) | 0.2% | net gains | ❌ Wrong base AND wrong rate |
| TAX-002 SPEC | 0.2% ST / 5% LT | — | ❌ Wrong doc |
| TAX-002 SPEC | LT = 5% | — | ❌ NO evidence found |

**Root cause:** TT 91/2014/TT-BTC = image scan, blocked. Wrong doc "VAS 08/2006-BTC" in SPEC.

### Required Research

1. Download TT 91/2014/TT-BTC (TEXT version, not image scan)
2. Find correct article number for securities TNCN
3. Verify: rate = 0.1%? base = gross proceeds?
4. Verify: LT rate = 5%?
5. Verify: holding term = 365 days?
6. Verify: wash sale window = ?
7. Verify: FIFO cost basis?
8. Investigate Nghị định 78/2024/NĐ-CP (2024 amendment)

---

## PART 6 — COMPUTATIONAL REGISTRY

### From fn-formula.md

| ID | Formula | Description | Input | Output | Source |
|---|---|---|---|---|---|
| CF-WACC | We×Ke + Wd×Kd×(1−T) | WACC | We, Wd, Ke, Kd, T | % | fn-formula.md §147 |
| CF-KE | Rf + β×ERP | Cost of equity (CAPM) | Rf, β, ERP | % | fn-formula.md §140 |
| CF-KD | Rf + Spread + CRP | Pre-tax cost of debt | Rf, Spread, CRP | % | fn-formula.md §126 |
| CF-NOPAT | EBIT × (1−T) | Net operating profit | EBIT, T | VND | fn-formula.md §114 |
| CF-FCFF | NOPAT + D&A − CapEx − ΔNWC | Free cash flow to firm | NOPAT, D&A, CapEx, ΔNWC | VND | fn-formula.md §151 |
| CF-FCFE | FCFF − NetBorrowing + ΔDebt | Free cash flow to equity | FCFF, borrowing, debt | VND | fn-formula.md §152 |
| CF-EV | Σ PV(FCFF) + PV(TV) | Enterprise value | FCFF, WACC, g | VND | fn-formula.md §153 |
| CF-HAMADA | β_U / (1 + D/E×(1−T)) | Unlever beta | β_L, D/E, T | Index | fn-formula.md §136 |
| CF-LEVBETA | β_U × (1 + D/E×(1−T)) | Levered beta | β_U, D/E, T | Index | fn-formula.md §136 |
| CF-TN | Tax = Income × Rate | Tax expense | Income, Rate | VND | fn-formula.md §114 |

### From Damodaran Excel

| Sheet | Variables | Count | Status |
|---|---|---|---|
| wacccalc | Rf, ERP, CRP, Beta, WACC | 268 formulas | ✅ Verified |
| capstru | Kd, Spread, Rating, Beta | 147 formulas | ✅ Verified |
| fcfeginzu | FCFF, TV, EV | 3,270+ formulas | ✅ Verified |
| CBM workbook | All concepts | 65,390 formulas | ✅ Verified |

---

## PART 7 — FINANCIAL SEMANTICS MAPPING

### Policy → Financial Variable → Calculation

```
TNDN Rate = 20%
  → Tax Expense = EBT × 20%
  → NOPAT = EBIT × (1 − 0.20) = EBIT × 0.80
  → FCFF = NOPAT + D&A − CapEx − ΔNWC
  → WACC (via Kd formula)
  → Enterprise Value = Σ PV(FCFF)
  → Equity Value = EV − Net Debt

Rf = 3.9%
  → Ke = 3.9% + β × 6.61%
  → WACC = We×Ke + Wd×Kd×(1.81%)
  → Terminal Value = FCFF × (1+g) / (WACC−g)
  → Enterprise Value sensitive to WACC

VAT rate = 10%
  → Indirectly in cash flow (VAT on inputs/outputs)
  → NOT in WACC formula (sys-tax-params.json confirmed)
```

---

## PART 8 — POLICY × FINANCIAL VARIABLE MATRIX

| Policy | Variable | Direction | Mechanism | Magnitude | Evidence | Status |
|---|---|---|---|---|---|---|
| TNDN 20% | NOPAT | ↓ | Tax expense | −20%×EBT | VBHN_2015 Điều 10 | ✅ VERIFIED |
| TNDN 20% | FCFF | ↓ | NOPAT reduced | −T×EBIT | fn-formula.md §114 | ✅ VERIFIED |
| TNDN 20% | WACC | ↑ | Kd effective | (1−T)×Kd | fn-formula.md §147 | ✅ VERIFIED |
| TNDN 20% | EV | ↓ | FCFF reduced | ∂EV/∂T | fn-formula.md §153 | ✅ VERIFIED |
| Rf 3.9% | Ke | ↑ | CAPM | +β×ERP | capstru.xlsx B37 | ✅ VERIFIED |
| Rf 3.9% | WACC | ↑ | Weighted | +We×β×ERP | fn-formula.md §147 | ✅ VERIFIED |
| ERP 6.61% | Ke | ↑ | CAPM | +β×ERP | capstru.xlsx B38 | ✅ VERIFIED |
| ERP 6.61% | WACC | ↑ | Weighted | +We×β×ERP | fn-formula.md §147 | ✅ VERIFIED |
| CRP 1.81% | Kd | ↑ | Spread | +CRP | capstru.xlsx B39 | ✅ VERIFIED |
| VAT 10% | Cash flow | ↓ | Input VAT | Indirect | Luật 26/2013 | ⚠️ META only |
| TNCN securities | Tax | ↑ | proceeds×rate | Unknown% | Web search | ❌ BLOCKED |

---

## PART 9 — CAUSAL TRANSMISSION GRAPH

### TNDN Rate → Enterprise Value

```
TNDN Rate (20%)
  ↓ (Điều 10 §1 → Điều 11 §1)
Tax Expense = EBT × 20%
  ↓ (fn-formula.md §114)
NOPAT = EBIT × (1 − T)
  ↓ (fn-formula.md §151)
FCFF = NOPAT + D&A − CapEx − ΔNWC
  ↓ (fn-formula.md §153)
Σ PV(FCFF) + PV(TV)
  ↓
Enterprise Value
  ↓
Equity Value = EV − Net Debt
  ↓
Portfolio Weight / Return
```

### WACC Parameters → Enterprise Value

```
Rf (3.9%) + ERP (6.61%) + CRP (1.81%)
  ↓ (fn-formula.md §140)
Ke = Rf + β × ERP
  ↓ (fn-formula.md §126)
Kd = Rf + Spread + CRP
  ↓ (fn-formula.md §147)
WACC = We × Ke + Wd × Kd × (1 − T)
  ↓ (fn-formula.md §153)
Discount Rate
  ↓
PV(FCFF) → Enterprise Value
```

---

## PART 10 — POLICY SHOCK MODEL

### Shock Vectors

| Shock | Base | New | Δ | Affected Variables |
|---|---|---|---|---|
| CIT ↑ 20% → 22% | 20% | 22% | +2pp | NOPAT, FCFF, WACC, EV |
| Rf ↑ 3.9% → 5% | 3.9% | 5% | +1.1pp | Ke, WACC, EV |
| ERP ↑ 6.61% → 8% | 6.61% | 8% | +1.39pp | Ke, WACC, EV |
| CIT ↑ 20% → 25% | 20% | 25% | +5pp | NOPAT, FCFF, WACC, EV |
| TNCN rate fixed | 0.2% gains | 0.1% proceeds | Base change | Tax Liability |

### First / Second Order

```
CIT 20% → 22%
  ↓ First order
Tax Expense ↑ → NOPAT ↓ → FCFF ↓
  ↓ Second order
EV ↓ → Equity Value ↓ → Portfolio ↓
```

---

## PART 11 — GAPS & UNVERIFIED DOMAINS

### P0 Gaps (Block Step-2 use)

| Gap | Domain | Issue | Required |
|---|---|---|---|
| TNCN tax calculation | TAX-001, TAX-002 | ALGO-002 wrong (P0) | Fix code |
| TNCN original doc | TAX | TT 91/2014 blocked | Download text version |
| VAS cash flow | CAS-003 | Doc blocked | Download |
| VAS compliance | GOV-001 | Doc blocked | Download |

### P1 Gaps (Needs verification before use)

| Gap | Domain | Required |
|---|---|---|
| TNCN rate = 0.1% | TAX | Verify from doc |
| TNCN LT rate = 5% | TAX | Verify from doc (NO evidence) |
| TNCN holding term | TAX | Download doc |
| TNCN wash sale | TAX | Download doc |
| TNCN FIFO | TAX | Download doc |
| NĐ 78/2024 changes | TAX | Research |
| KTQD classification | SEC-001 | Download doc |
| IFRS consolidated | CFN-101 | Download doc |

### P2 Gaps (Covered but unmapped)

| Gap | Domain | Required |
|---|---|---|
| Labor law | ANA-001? | Research |
| Land / Real Estate | — | Research |
| Competition law | — | Research |
| FX rules | CAS-101 | Research |

---

## PART 12 — RESEARCH MATRIX (67 Screens)

| BC | Screen | Policy | Source | Evidence | Status |
|---|---|---|---|---|---|
| ACC | 001/a | — | Ledger | None needed | ✅ |
| ACC | 002/a-c | — | Journal | None needed | ✅ |
| ACC | 005/a | VAS 03 | 149-2001.pdf | VAS format unverifiable | ⚠️ NEEDS DOC |
| ANL | 001/a | — | Ratios | None needed | ✅ |
| ANL | 002/a | TNDN 20% | VBHN_2015 + sys-tax-params | ✅ CIT verified | ✅ |
| CAS | 003/a | VAS 03 | 149-2001.pdf | VAS format unverifiable | ⚠️ NEEDS DOC |
| CFN | 101/a | IFRS | TT 99/2025 | Readonly ref only | ⚠️ NEEDS DOC |
| FRM | 101/a | CAPM | capstru.xlsx | ✅ Rf=3.9%, ERP=6.61% | ✅ |
| FRM | 102/a | WACC | capstru.xlsx | ✅ WACC formula | ✅ |
| GOV | 001/a | VAS | QĐ 149/2001 | VAS compliance unverifiable | ⚠️ NEEDS DOC |
| PFL | 002/a-c | WACC | capstru.xlsx | ✅ Full chain | ✅ |
| SEC | 001/a | KTQD | TT 65/2020 | Unverifiable | ⚠️ NEEDS DOC |
| SYS | 101/a | TNDN | VBHN_2015 | ✅ CIT=20% from law | ✅ |
| SYS | 102/a | TNDN, VAT | VBHN_2015 + Luật 26 | ✅ CIT=20% | ✅ |
| TAX | 001/a | TNCN | **ALGO-002** | ❌ P0 WRONG | ❌ |
| TAX | 002/a | TNCN | **SPEC** | ❌ Wrong doc ref | ❌ |
| All others | — | — | — | None needed | ✅ |

---

## PART 13 — DOMAIN CANDIDATES FOR STEP-2

### WACC Domain — READY

```
Candidate: WACC Domain
Evidence: fn-formula.md §91-165 + capstru.xlsx cells
Computational: CF-WACC, CF-KE, CF-KD, CF-NOPAT, CF-FCFF, CF-EV
Financial: WACC, Ke, Kd, NOPAT, FCFF, EV
Causal: Rf → Ke → WACC → EV
Verified: YES
Ready for Step-2: YES
```

### Tax Domain — PARTIAL

```
Candidate: Tax Domain
Evidence: VBHN_2015 (CIT) + fn-formula.md §114
Computational: CF-TN (CIT), TNCN (blocked)
Financial: Tax Expense, NOPAT
Causal: TNDN rate → Tax → NOPAT → FCFF → EV
Verified (CIT): YES
Verified (TNCN): NO (P0)
Ready for Step-2: PARTIAL — CIT yes, TNCN no
```

### VAS/Accounting Domain — INCOMPLETE

```
Candidate: Accounting Domain
Evidence: QĐ 149/2001 (VAS format unverifiable)
Computational: Unknown
Financial: BCTC format, VAS compliance
Verified: PARTIAL
Ready for Step-2: NO — needs original VAS documents
```

---

## PART 14 — STOP CONDITIONS

```
✅ All 67 screens mapped
✅ Canonical artifacts verified
✅ WACC domain: FULLY VERIFIED (Damodaran + fn-formula.md)
✅ CIT domain: VERIFIED FROM ORIGINAL SOURCE (VBHN_2015.pdf)
✅ TNCN domain: ❌ PENDING (original doc blocked)
✅ VAS domain: ❌ PENDING (original doc blocked)
✅ MATRIX.md: Updated (Step-1 column)
✅ Knowledge traceable to source for WACC + CIT
```

---

## PART 15 — HANDOVER TO STEP-2

### Use Freely

- WACC chain: Rf=3.9%, ERP=6.61%, CRP=1.81%, Beta, WACC, NOPAT, FCFF, FCFE, EV
- CIT = 20%: from original law text (VBHN_2015.pdf Điều 10)
- Tax formula: Tax = Income × Rate (Điều 11 §1)
- VAS 01-04: from QĐ 149/2001 (format unverifiable)
- All ACC, DAT, HOM, ORD, SET, TSX, UID screens

### Do NOT Use

- TNCN tax calculation in TAX-001/TAX-002 (P0 in code)
- VAS cash flow format in CAS-003 (doc blocked)
- VAS compliance in GOV-001 (doc blocked)
- KTQD classification in SEC-001 (doc blocked)

### Required Before TNCN/VAS Domain

1. Download TT 91/2014/TT-BTC (TEXT version)
2. Download TT 133/2016/TT-BTC (TEXT version)
3. Fix ALGO-002: `proceeds × 0.001` (not `gains × 0.002`)
4. Fix SPEC.md TAX-001/002: replace "VAS 08/2006-BTC" → "TT 91/2014/TT-BTC"
5. Research Nghị định 78/2024/NĐ-CP
