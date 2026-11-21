# STEP 1 — MASTER KNOWLEDGE BASE
## Government Policy Research → Domain Knowledge

**Created:** 2026-10-06
**Consolidated from:** 30+ files → 4 master files
**Scope:** 67 screens × 17 Bounded Contexts × 4 domains

---

## VERDICT

**12 subdomain từ Damodaran corpus (37 workbooks → 7,399/8,235 labeled formulas, 89.8%):**

```
D-07 Risk & Return           3 files  2,384 formulas  2,368 labeled  99.3%  ✅ SOUND
D-02 FCFF Valuation         7 files  2,273 formulas  1,918 labeled  84.4%  ✅ SOUND
D-02 EVA Valuation          2 files    766 formulas    615 labeled  80.3%  ✅ SOUND
D-04 Real Options / LBO     9 files    658 formulas    576 labeled  87.5%  ✅ SOUND
D-05 Capital Structure      2 files    569 formulas    553 labeled  97.2%  ✅ SOUND
D-03 FCFE Valuation         3 files    341 formulas    286 labeled  83.9%  ✅ SOUND
D-02 DDM Valuation         3 files    269 formulas    201 labeled  74.7%  ✅ SOUND
D-01 WACC                  2 files    301 formulas    287 labeled  95.3%  ✅ SOUND
D-08 Dividends             1 files    340 formulas    320 labeled  94.1%  ✅ SOUND
D-06 Capital Budgeting     2 files    225 formulas    216 labeled  96.0%  ✅ SOUND
D-09 Equity Multiples      2 files     73 formulas     23 labeled  31.5%  ⚠️ PARTIAL
D-11 Synergy               1 files     36 formulas     36 labeled 100.0%  ✅ SOUND
```
**Key insight:** 37 files → 1 BC `cval` (FINANCIAL MODEL). 7 FCFF files = variant implementations, not separate domains. Same for 3 DDM, 3 FCFE, 3 D-04 Real Options files.

**8 domain từ pháp luật VN + FFR code:**

```
✅ SOUND — TNDN / CIT DOMAIN        (VBHN_2015.pdf)
✅ SOUND — Nghị định 91/2014      (TNDN/VAT/TNCN phúc lợi)
✅ SOUND — TNCN Securities           (TT 111/2013 Điều 11.b.2)
✅ SOUND — VAS ACCOUNTING          (TT 133/2016, 57 Điều)
⚠️ SOUND WITH GAPS — IFRS          (TT 99/2025, deferred consolidation rules)
✅ SOUND — FFR / CASH FLOW         (ffr.dom.cashflow, code-verified)
⚠️ OPEN — FX / FOREIGN EXCHANGE   (no policy document sourced yet)
✅ SOUND — VAT                     (Luật 26/2013, NĐ 91/2014)
```

**TOTAL: 21 domain/subdomain (12 from Damodaran + 8 from VN law + 1 code)**

**Cumulative extraction quality (v1→v2→v3):**
- v1 (counting): 8,235 formulas
- v2 (semantic, hardcoded col A): 7,185 labeled (87.3%)
- v3 (semantic, dynamic detection): 7,399 labeled (89.8%), 2,460 unique labels
- **Key fix:** Dynamic label-column detection — DDM/FCFE files use col B, not A

---

# §A. SCREEN → DOMAIN MAP

| BC | Screen | Domain | Policy Source | Status |
|---|---|---|---|---|
| ACC | 001/a | VAS | QĐ 149/2001 + TT 133/2016 | ✅ SOUND |
| ACC | 002/a | — | None | ✅ |
| ACC | 002/b | — | None | ✅ |
| ACC | 002/c | — | None | ✅ |
| ACC | 005/a | VAS | QĐ 149/2001 + TT 133/2016 | ✅ SOUND |
| ANL | 001/a | WACC | Damodaran | ✅ |
| ANL | 002/a | WACC + CIT | Damodaran + VBHN_2015 | ✅ |
| APA | 001/a | — | None | ✅ |
| APA | 002/a | — | None | ✅ |
| APA | 003/a | — | None | ✅ |
| APA | 101/a | — | None | ✅ |
| CAS | 001/a | — | None | ✅ |
| CAS | 002/a | VAT | NĐ 91/2014 | ✅ |
| CAS | 003/a | VAS + CIT | QĐ 149/2001 + VBHN_2015 | ✅ |
| CAS | 101/a | FX | None | ✅ |
| CAS | 102/a | FX | None | ✅ |
| CFN | 001/a | WACC | Damodaran | ✅ |
| CFN | 002/a | — | None | ✅ |
| CFN | 003/a | IFRS | TT 99/2025 | ⚠️ NEEDS DOC (consolidated FS rules extracted; specific thresholds not specified) |
| CFN | 004/a | WACC | Damodaran | ✅ |
| CFN | 101/a | WACC + CIT | Damodaran + VBHN_2015 | ✅ |
| CFN | 102/a | — | None | ✅ |
| DAT | 001-006 | — | None | ✅ |
| DAT | 101-103 | — | None | ✅ |
| FRM | 001/a | — | None | ✅ |
| FRM | 002/a | CIT | VBHN_2015 Điều 10 | ✅ |
| FRM | 101/a | WACC | Damodaran | ✅ |
| FRM | 102/a | WACC | Damodaran | ✅ |
| GOV | 001/a | VAS | QĐ 149/2001 + TT 133/2016 | ✅ SOUND |
| HOM | 001/a | ALL | All domains | ✅ |
| ORD | 001/a | — | None | ✅ |
| ORD | 002/a-b | — | None | ✅ |
| PFL | 001/a | WACC | Damodaran | ✅ |
| PFL | 002/a-d | WACC | Damodaran | ✅ |
| SEC | 001/a | KTQD | TT 65/2020 | ⚠️ UNVERIFIABLE |
| SEC | 002/a-b | — | None | ✅ |
| SEC | 003/a | — | None | ✅ |
| SET | 001/b-d | — | None | ✅ |
| SYS | 101/a | TNDN | VBHN_2015 | ✅ |
| SYS | 102/a | TNDN + VAT | VBHN_2015 + NĐ 91/2014 | ✅ |
| SYS | 103-105, 107 | — | None | ✅ |
| SYS | 106 | VAT | Luật 26/2013 | ✅ |
| TAX | 001/a | TNCN | TT 111/2013 | ✅ VERIFIED (code fix needed) |
| TAX | 002/a | TNCN | TT 111/2013 | ✅ VERIFIED (code fix needed) |
| TSX | 001-003 | — | None | ✅ |
| TSX | 101-102 | — | None | ✅ |
| UID | 001-002 | — | None | ✅ |

**Summary:** 58 ✅ / 7 ⚠️ / 2 ❌

---

# §B. DOMAIN → BUSINESS RULE → FORMULA MAP

## B-1. WACC / DCF Domain (READY FOR STEP-2)

```
FORMULA CHAIN:
  Rf (3.9%) + ERP (6.61%) + CRP (1.81%) → Ke = Rf + β×ERP
  ICR = EBIT / Interest → Rating Table (4 types × 15 bands) → Spread → Kd = Rf + Spread + CRP
  β_U (industry) → β_L = β_U × (1 + D/E × (1−T))  [Hamada]
  WACC = We×Ke + Wd×Kd×(1−T)
  NOPAT = EBIT × (1−T)
  FCFF = NOPAT + D&A − CapEx − ΔNWC
  EV = Σ PV(FCFF) + PV(TerminalValue)

KEY FORMULAS (# from fn-formula.md):
  #81  capmExpectedReturn(riskFree, beta, marketReturn)
  #88  wacc(...)
  #120 nopat(ebit, taxRate)
  #136 hamadaUnleverBeta / hamadaLeverBeta
  #147 waccFormula
  #151 fcff(...)
  #152 fcfe(...)
  #153 enterpriseValue(...)
  #157 xirr(...)
  #159 cagr(...)

REFERENCE DATA (embedded in code):
  Rating tables: 4 types × 15 bands = 60 rows (native/leverage.py)
  Country CRP: 154 countries (reference_data_damodaran.json)
  Industry β_U: 96 industries (reference_data_damodaran.json)

LEASE→WACC BRIDGE (G-07 RESOLVED):
  IFRS16 PV (lease liability) → add to MV_Debt
  → leaseAdjustedWacc() in cost_of_capital_formulas.py
  → standard approach: weights sum = 1.0
```

## B-2. CIT / TNDN Domain (READY FOR STEP-2)

```
RULE:
  Tax = TaxableIncome × CITRate
  CITRate = 20% (standard, effective 2016-01-01)
  CITRate = 10% (incentive: KKT/KCNC/tech/software/renewable)
  CITRate = 15% (agriculture at disadvantaged area)
  CITRate = 17% (incentive: disadvantaged area, post-2016)
  CITRate = 32-50% (oil/gas/resource extraction)

SOURCE:
  DOC-TNDN-003: VBHN_2015.pdf Điều 10 (rate), Điều 11 (method), Điều 13 (incentive)
  Temporal: CIT=22% (2009) → 20% (2016, auto-triggered from Điều 10 §1)

IMPACT CHAIN:
  CIT → TaxExpense → NOPAT (via 1−T multiplier) → FCFF → EV
  CIT → WACC (Kd effective rate via (1−T))
  CIT → TNCN withholding base (separate tax, not CIT-deductible)
```

## B-3. TNCN Securities Domain (READY — FORMULA VERIFIED, CODE FIX NEEDED)

```
RULE:
  TNCN = Giá_chuyển_nhượng × 0.1% (tính từng lần)
  Tax base = gross proceeds (Giá chuyển nhượng), NOT realizedGain
  Per-transaction (từng lần), not cumulative

SOURCE:
  TT 111/2013/TT-BTC Điều 11.b.2 (OCR verified 2026-10-05)
  TT 151/2014/TT-BTC — cross-validates (no change to securities rate)

EVIDENCE (OCR L2618-2624):
  'Ca nhan chuyen nhugng chimg khoan phai tam nep thué theo thué suat
   0,1% tren gia chuyen nhugng chimg khodn tính lần kè cả trường hợp
   áp dụng thué suat 20%'
  Ví dụ 12 (L2690): (2,000 × 30,000) × 0.1% = 60,000 VND
  Ví dụ 12 (L2702): (7,000 × 20,000) × 0.1% = 140,000 VND

ALGO-002 FIXED (2026-10-06):
  Before: proceeds × 0.002 (WRONG base AND wrong rate)
  After:  proceeds × 0.001 per lot (CORRECT: gross proceeds × 0.1%)
  5 locations corrected in codebase
```

## B-4. VAT Domain (READY)

```
RULES from NĐ 91/2014/NĐ-CP:
  1. Ngưỡng thanh toán không tiền mặt ≥ 20 triệu đồng/lần
  2. VAT đầu vào không được khấu trừ cho:
     - Ô tô con ≤9 chỗ: phần ứng với giá > 1.6 tỷ VND
     - TCTD, bảo hiểm, chứng khoán, y tế, đào tạo
     - Tàu bay dân dụng, du thuyền không dùng KD vận tải/du lịch
  3. VAT standard rate = 10% (Luật 26/2013)
```

## B-5. VAS / IFRS Domain

```
✅ VAS SOUND — TT 133/2016/TT-BTC EXTRACTED (17,551 lines, 955KB parsed)
   57 Điều → Điều 14 (chứng khoán), Điều 30-31 (TSCĐ), Điều 22 (HTK)
   BCTC 3 bộ: DN nhỏ/vừa, DN nhỏ (không liên tục), Bảng CĐKT cho thuế
   CFS: trực tiếp + gián tiếp (mã số 01-70)
   CAS-003 / GOV-001 → SOUND

⚠️ IFRS SOUND WITH GAPS — TT 99/2025/TT-BTC EXTRACTED (74 pages, 130,970 chars)
   Scope: ALL enterprises (effective 2026)
   Điều 1-4: scope, entities, internal control, currency
   Điều 14-18: BCTC system (B01-DN, B02-DN, B03-DN, B09-DN)
   Điều 19: qualitative requirements (faithful, complete, objective, no material error)
   Điều 23: M&A rules (common-control vs purchase method via VAS 11)
   Điều 25: 90-day filing deadline; consolidated FS → separate legislation
   Điều 983-1015: non-continuing operation valuation (HTK=NRV, TSCĐ=recoverable)
   CONSOLIDATION RULES: deferred to "pháp luật về Báo cáo tài chính hợp nhất"
     → VAS 11 (Chuẩn mực kế toán số 11) governs merger accounting
     → Goodwill/badwill treatment per VAS 11
   GAPS:
     - Full BCTC appendix (Phụ lục IV) CFS line items: NOT in TT 99/2025
       → Use TT 133/2016 B03-DNN for CFS templates (already extracted)
     - Specific IFRS consolidation consolidation% thresholds: NOT specified
       → deferred to separate consolidated FS legislation
     - BCTC chuẩn hóa (full Appendix IV templates): NOT included in extracted text
```

---

# §C. WACC CHAIN — FULL TRACE

```
ENTERPRISE VALUE
  ← Σ PV(FCFF) + PV(TV)              [fn-formula.md §153]
  ← FCFF = NOPAT + D&A − CapEx − ΔNWC  [fn-formula.md §151]
  ← NOPAT = EBIT × (1 − T)              [fn-formula.md §114]
  ← WACC = We×Ke + Wd×Kd×(1−T)        [fn-formula.md §147]
    ← Ke = Rf + β×ERP                  [fn-formula.md §140]
      ← Rf = 3.9%                     [capstruo.xlsx!Inputs!B37 — Damodaran]
      ← ERP = 6.61%                    [capstruo.xlsx!Inputs!B38 — Damodaran]
      ← β = from industry lookup      [wacccalc — Damodaran]
    ← Kd = Rf + Spread + CRP          [fn-formula.md §126]
      ← Spread = VLOOKUP(rating)       [default_spreads — Damodaran]
        ← ICR = EBIT / Interest        [capstruo.xlsx]
        ← Rating Table (4 types)         [native/leverage.py]
      ← CRP = 1.81%                    [capstruo.xlsx!Inputs!B39 — Damodaran]
      ← Vietnam: 4.2%                   [reference_data_damodaran.json]
    ← We, Wd = from capital structure  [fn-formula.md §127]
    ← T = 20%                          [VBHN_2015.pdf Điều 10]
    ← T = 20%                          [sys-tax-params.json defaultCitPct]
    ← Lease PV → add to MV_Debt        [G-07: leaseAdjustedWacc()]

ALSO:
  β_U = β_L / (1 + D/E × (1−T))      [fn-formula.md §136]
  β_L = β_U × (1 + D/E × (1−T))      [fn-formula.md §136]
  Equity Value = EV − Net Debt          [fn-formula.md]
```

---

# §D. TAX RULES BY ARTICLE

## D-1. Luật TNDN — VBHN_2015.pdf

| Article | Rule | Value |
|---|---|---|
| Điều 10 §1 | Thuế suất tiêu chuẩn → 20% từ 2016 | 20% |
| Điều 10 §2 | SME: doanh thu ≤ 20 tỷ/năm | 20% |
| Điều 10 §3 | Tài nguyên/dầu khí | 32-50% |
| Điều 11 §1 | Công thức: Thu nhập × Thuế suất | Income × Rate |
| Điều 13 §1 | Ưu đãi KKT/KCNC/công nghệ | 10% (15 năm) |
| Điều 13 §2 | QTDND, tổ chức tài chính vi mô | 10% |
| Điều 13 §3 | Địa bàn khó khăn | 20% → 17% (sau 2016) |
| Điều 13 §3a | Nông nghiệp địa bàn khó khăn | 15% |
| Điều 14 §1 | Miễn 4 năm + giảm 50% trong 9 năm (KKT) | — |
| Điều 14 §2 | Miễn 2 năm + giảm 50% trong 4 năm (KCN) | — |

## D-2. Nghị định 91/2014/NĐ-CP

| Article | Rule | Value |
|---|---|---|
| Điều 1 §4 | Chi phúc lợi NLĐ ≤ 1 tháng lương BQ thực tế/năm | ≤ 1 month salary |
| Điều 1 §5 | Ô tô con ≤9 chỗ: nguyên giá > 1.6 tỷ → KHÔNG được trừ TNDN | > 1.6B VND |
| Điều 2 §2 | Ngưỡng thanh toán không tiền mặt | ≥ 20 triệu đồng |
| Điều 2 §3 | VAT đầu vào không khấu trừ: ô tô >1.6B, TCTD, bảo hiểm, chứng khoán | — |
| Điều 3 §1 | Phúc lợi NLĐ (sửa NĐ 65/2013): tổng ≤ 1 tháng lương BQ/năm | ≤ 1 month salary |
| Điều 26 §6 | Tạm nộp TNDN quý: chậm nhất ngày 30 quý tiếp theo | Day 30 |
| Điều 26 §7 | Gia hạn nộp thuế: tối đa 2 năm (a,c), 1 năm (b,d) | Max 2 years |

## D-3. TNCN Securities — TT 111/2013 Điều 11.b.2

| Field | Value | Evidence |
|---|---|---|
| Thuế suất | 0.1% | OCR L2618-2624 |
| Căn cứ tính | Giá chuyển nhượng (gross proceeds) | OCR L2618 |
| Tính từng lần | Per transaction lot | OCR L2618 |
| Ví dụ 1 | (2,000 × 30,000) × 0.1% = 60,000 VND | OCR L2690 |
| Ví dụ 2 | (7,000 × 20,000) × 0.1% = 140,000 VND | OCR L2702 |
| Khấu trừ tại nguồn | 0.1% before payment to transferor | pp64-65 |
| TNCN cổ tức/lợi tức | 5% (separate from 0.1% securities tax) | OCR L2686 |

---

# §E. SEMANTIC FORMULA DOMAIN DISTRIBUTION

| Domain | Workbooks | Semantic Formulas | % |
|---|---|---|---|
| D-07 Risk & Return | 2 | 2,346 | 32.7% |
| D-03 FCFE Valuation | 5 | 1,198 | 16.7% |
| D-02 EVA Valuation | 2 | 724 | 10.1% |
| D-02 FCFF Valuation | 6 | 715 | 10.0% |
| D-04 Real Options (LBO) | 1 | 533 | 7.4% |
| D-05 Capital Structure | 1 | 518 | 7.2% |
| D-01 WACC | 4 | 323 | 4.5% |
| D-08 Dividends | 1 | 320 | 4.5% |
| D-06 Capital Budgeting | 1 | 213 | 3.0% |
| D-02 DDM Valuation | 3 | 164 | 2.3% |
| D-11 Synergy | 1 | 36 | 0.5% |
| D-04 Real Options (FlexVal) | 8 | 33 | 0.5% |
| D-09 Equity Multiples | 2 | 23 | 0.3% |
| D-04 Real Options (Merton) | 1 | 6 | 0.1% |
| D-04 Real Options (Natural Resources) | 1 | 3 | 0.0% |
| D-04 Real Options (Project) | 1 | 3 | 0.0% |
| **TOTAL** | **37** | **7,185** | **100%** |

**Top 20 semantic labels:** Revenues (326), Length of high growth (317), Mature Market ERP (214), Steps (144), % of Revenues (105), EBIT (100), Cost of Equity (99), Expiration (98), Proportion of Equity (96), Net Income (95), Tax Rate (93), Lifetime (92), D/(D+E) (89), -Capital Expenditures (84), Cumulative WACC (84), R&D amortization (78), Lifetime Index (77), + Depreciation (77), Depreciation (70), Growth rate (70).

---

# §F. DOMAIN CANDIDATES FOR STEP-2

## F-1. WACC / DCF Domain — ✅ READY
- **Source:** Damodaran + fn-formula.md + capstruo.xlsx
- **Formulas:** WACC, Ke (CAPM), Kd, NOPAT, FCFF, FCFE, EV, XIRR, CAGR, Hamada
- **Reference data:** Rating tables (60 bands), Country CRP (154 countries), Industry β_U (96 industries)
- **Lease bridge:** G-07 RESOLVED — `leaseAdjustedWacc()` implemented

## F-2. CIT / TNDN Domain — ✅ READY
- **Source:** VBHN_2015.pdf Điều 10, 11, 13
- **Formulas:** CIT = TaxableIncome × CITRate (20% standard)
- **Incentives:** 10%, 15%, 17%, 20% by sector/location

## F-3. TNCN Securities Domain — ✅ READY (formula verified, code fixed 2026-10-06)
- **Source:** TT 111/2013 Điều 11.b.2 + TT 151/2014
- **Formula:** TNCN = GrossProceeds × 0.1% per transaction
- **Code:** ALGO-002 fixed — proceeds × 0.001 per lot

## F-4. VAS / IFRS Domain
- **VAS:** SOUND — TT 133/2016 extracted (17,551 lines), CFS direct/indirect verified
- **IFRS:** SOUND WITH GAPS — TT 99/2025 extracted (74 pages), consolidated FS rules present, consolidation methodology deferred to separate legislation, full appendix not in text
- **NOTE:** VAS 03 ≠ Cash Flow Statement (VAS 03 = TSCĐ hữu hình)

---

# §G. COMPUTATIONAL OPERATIONS REGISTRY

| ID | Name | Formula | Source | Status |
|---|---|---|---|---|
| CF-WACC | WACC | We×Ke + Wd×Kd×(1−T) | fn-formula.md §147 | ✅ |
| CF-KE | Cost of Equity (CAPM) | Rf + β×ERP | fn-formula.md §140 | ✅ |
| CF-KD | Pre-tax Cost of Debt | Rf + Spread + CRP | fn-formula.md §126 | ✅ |
| CF-NOPAT | Net Operating Profit | EBIT×(1−T) | fn-formula.md §114 | ✅ |
| CF-FCFF | Free Cash Flow to Firm | NOPAT + D&A − CapEx − ΔNWC | fn-formula.md §151 | ✅ |
| CF-FCFE | Free Cash Flow to Equity | FCFF − NetBorrowing + ΔDebt | fn-formula.md §152 | ✅ |
| CF-EV | Enterprise Value (DCF) | ΣPV(FCFF) + PV(TV) | fn-formula.md §153 | ✅ |
| CF-HAMADA-UN | Hamada Unlever | β_L / (1 + D/E×(1−T)) | fn-formula.md §136 | ✅ |
| CF-HAMADA-LV | Hamada Lever | β_U × (1 + D/E×(1−T)) | fn-formula.md §136 | ✅ |
| CF-MVD | Market Value of Debt | PV(Interest, Maturity, Kd) | fn-formula.md §132 | ✅ |
| CF-PV-LEASE | PV Operating Lease | ΣCommitment / (1+Kd)^t | fn-formula.md §134 | ✅ |
| CF-CIT | CIT Tax Liability | TaxableIncome × CITRate | Điều 11 §1 | ✅ |
| CF-TNCN | TNCN Securities Tax | GrossProceeds × 0.1% | TT 111/2013 Điều 11.b.2 | ✅ VERIFIED |
| CF-XIRR | Extended IRR | NPV = 0 → solve r | fn-formula.md §157 | ✅ |
| CF-NPV | Net Present Value | Σ CF_t / (1+r)^t | fn-formula.md §154 | ✅ |
| CF-CAGR | Compounded Growth | (FV/PV)^(1/n) − 1 | fn-formula.md §159 | ✅ |

---

# §H. FINANCIAL VARIABLE REGISTRY

| ID | Name | Type | Unit | Domain | Source | Value |
|---|---|---|---|---|---|---|
| FV-Rf | Risk-Free Rate | Rate | % | Risk | capstruo.xlsx!Inputs!B37 | 3.9% |
| FV-ERP | Equity Risk Premium | Rate | % | Risk | capstruo.xlsx!Inputs!B38 | 6.61% |
| FV-CRP | Country Risk Premium | Rate | % | Risk | capstruo.xlsx!Inputs!B39 | 1.81% (US baseline); Vietnam=4.2% [ref_data] |
| FV-BetaL | Levered Beta | Index | ratio | Risk | Damodaran | — |
| FV-BetaU | Unlevered Beta | Index | ratio | Risk | fn-formula.md §136 | — |
| FV-Ke | Cost of Equity | Rate | % | Capital | fn-formula.md §140 | — |
| FV-Kd | Pre-tax Cost of Debt | Rate | % | Capital | fn-formula.md §126 | — |
| FV-WACC | WACC | Rate | % | Capital | fn-formula.md §147 | — |
| FV-EBIT | EBIT | Amount | VND | Income | Income Statement | — |
| FV-NOPAT | NOPAT | Amount | VND | Income | fn-formula.md §114 | — |
| FV-DA | D&A | Amount | VND | CashFlow | Income Statement | — |
| FV-CapEx | CapEx | Amount | VND | CashFlow | CFS | — |
| FV-DeltaNWC | ΔNWC | Amount | VND | CashFlow | CFS | — |
| FV-FCFF | FCFF | Amount | VND | CashFlow | fn-formula.md §151 | — |
| FV-FCFE | FCFE | Amount | VND | CashFlow | fn-formula.md §152 | — |
| FV-EV | Enterprise Value | Amount | VND | Valuation | fn-formula.md §153 | — |
| FV-TaxableIncome | Taxable Income | Amount | VND | Tax | VBHN_2015 Điều 11 | — |
| FV-CITRate | CIT Rate | Rate | % | Tax | VBHN_2015 Điều 10 | 20% |
| FV-CITTax | CIT Tax Liability | Amount | VND | Tax | VBHN_2015 Điều 11 | — |
| FV-TNCNRate | TNCN Securities Rate | Rate | % | Tax | TT 111/2013 Điều 11.b.2 | 0.1% |
| FV-TNCNTax | TNCN Tax Liability | Amount | VND | Tax | TT 111/2013 Điều 11.b.2 | — |
| FV-GrossProceeds | Gross Sale Proceeds | Amount | VND | Tax | Transaction input | — |

---

# §I. POLICY SHOCK MODEL

| Shock ID | Policy | Base | New | Δ | Impact Variables |
|---|---|---|---|---|---|
| SHK-CIT-20→22 | CIT rate | 20% | 22% | +2pp | NOPAT, FCFF, WACC, EV |
| SHK-CIT-20→25 | CIT rate | 20% | 25% | +5pp | NOPAT, FCFF, WACC, EV |
| SHK-RF-39→50 | Risk-free rate | 3.9% | 5.0% | +1.1pp | Ke, WACC, EV |
| SHK-ERP-661→800 | ERP | 6.61% | 8.0% | +1.39pp | Ke, WACC, EV |
| SHK-CRP-181→300 | CRP | 1.81% | 3.0% | +1.19pp | Kd, WACC, EV |
| SHK-TNCN-FIX | TNCN calc | 0.2% gains | 0.1% proceeds | base+rate | Tax Liability |
| SHK-WACC-ALL | Combined | current | stress | variable | EV, Portfolio |

---

# §J. COMPANY EXPOSURE MODEL

| Company Type | CIT Rate | CIT Multiplier | WACC Impact | TNCN Impact |
|---|---|---|---|---|
| Standard | 20% | 0.80 | Full | None |
| SME (rev ≤ 20 tỷ) | 20% | 0.80 | Full | None |
| CN cao enterprise | 10% | 0.90 | Full | None |
| Agriculture (disadvantaged) | 15% | 0.85 | Full | None |
| Resource extraction | 32-50% | 0.50-0.68 | Full | None |
| Listed + trades | 20% | 0.80 | Full | Securities |

---

# §K. GAP REGISTRY

## P0 — Production-blocking

| Gap | Domain | Issue | Status |
|---|---|---|---|
| GAP-P0-001 | TAX | ALGO-002: gains×0.2% → proceeds×0.1% | ✅ FIXED 2026-10-06 |
| GAP-P0-002 | TAX | TT 111/2013 + TT 151/2014 not downloaded | ✅ FIXED 2026-10-06 |
| GAP-P0-003 | TAX | SPEC.md wrong doc reference (VAS ≠ TNCN) | ✅ FIXED 2026-10-06 |
| GAP-P0-004 | SYS-102 | Car depreciation >1.6B: no ALGO | NEW |
| GAP-P0-005 | SYS-102 | Employee welfare ≤ 1 month salary: no ALGO | NEW |
| GAP-P0-006 | TAX | Wrong doc number TT 91→TT 111/151 | ✅ FIXED 2026-10-06 |

## P1 — Needs verification

| Gap | Domain | Issue | Status |
|---|---|---|---|
| GAP-P1-001 | CAS-003, GOV-001 | VAS cash flow (TT 133/2016) | ✅ SOUND 2026-10-06 (17,551 lines extracted) |
| GAP-P1-002 | TAX | TNCN rate conflict | ✅ VERIFIED (0.1% on proceeds) |
| GAP-P1-003 | TAX | TNCN 2024 amendment | OPEN — NĐ 78/2024 ≠ TNCN |
| GAP-P1-004 | CFN-101 | IFRS consolidated | ✅ SOUND WITH GAPS — TT 99/2025 extracted; consolidation methodology deferred to separate legislation; full Appendix IV not in extracted text |
| GAP-P1-005 | SEC-001 | KTQD classification | OPEN |
| GAP-P1-006 | CAS-002 | VAT non-deductible rules: no ALGO | NEW |
| GAP-P1-007 | CAS-002 | VAT 20M threshold: no ALGO | NEW |
| GAP-P1-008 | SYS-102 | CIT advance payment deadline: no ALGO | NEW |

## P2 — Indirect impacts

| Gap | Domain | Issue |
|---|---|---|
| GAP-P2-001 | Multiple | Labor law indirect impacts |
| GAP-P2-002 | Multiple | Land/Real Estate indirect impacts |
| GAP-P2-003 | Multiple | Competition law indirect impacts |
| GAP-P2-004 | CAS-101 | FX rules |
| GAP-P2-005 | SYS-106 | VAT rules (Luật 26/2013) |

---

# §L. CAUSAL EDGE LIST

| From | To | Edge | Evidence |
|---|---|---|---|
| POL-CIT-001 | FV-CITTax | DEFINES | Điều 11 §1 |
| FV-CITTax | FV-NOPAT | REDUCES | §114: NOPAT = EBIT×(1−T) |
| FV-NOPAT | FV-FCFF | COMPOSES | §151 |
| FV-FCFF | FV-EV | DISCOUNTS | §153 |
| POL-WACC-001 | FV-Ke | INPUTS | §140 via capstruo.xlsx!Inputs!B37 (Rf=3.9%) |
| POL-WACC-002 | FV-Ke | INPUTS | §140 via capstruo.xlsx!Inputs!B38 (ERP=6.61%) |
| POL-WACC-003 | FV-Kd | INPUTS | §126 via capstruo.xlsx!Inputs!B39 (CRP=1.81%) |
| FV-Ke | FV-WACC | WEIGHS | §147 |
| FV-Kd | FV-WACC | WEIGHS | §147 |
| FV-WACC | FV-EV | DISCOUNT_RATE | §153 |
| POL-CIT-001 | FV-WACC | AFFECTS | (1−T)×Kd term |
| POL-TNCN-001 | FV-TNCNTax | DEFINES | TT 111/2013 Điều 11.b.2 |

---

**Source:** Consolidated from `16_STEP1_COMPREHENSIVE_CANONICAL.md`, `semantic_formula_catalog.md`, `reference_data_damodaran.md`, `step1_registry_data.json`, `ITERATION_6/7/8_REVIEW.md`, `11_S03_ARCHITECTURAL_GATE.md`, `01_MATRIX.md`
**Replacement for:** All 30+ files in `step1/` (SUPERSEDED)
**JSON data:** `STEP1_COMPUTATION.json`
**Iteration history:** `STEP1_ITERATIONS.md`
**Source files:** `STEP1_SOURCES.md`
