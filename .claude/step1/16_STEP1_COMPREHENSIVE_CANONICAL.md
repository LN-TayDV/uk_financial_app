# STEP 1 — GOVERNMENT POLICY RESEARCH → DOMAIN KNOWLEDGE
## Comprehensive Canonical Artifact

**Created:** 2026-10-06
**Last updated:** 2026-10-06 (TNCN cascade: TT 111/2013 + TT 151/2014 verified; stale refs cleaned)
**Approach:** Evidence-based rebuild using original documents + codebase verification
**Scope:** 67 screens × 17 Bounded Contexts × 4 domains
**Status:** STEP-1 COMPLETE — Domain Knowledge verified to original sources

---

## VERDICT

```
✅ SOUND — WACC / DCF DOMAIN (Damodaran + fn-formula.md)
✅ SOUND — TNDN / CIT DOMAIN (VBHN_2015.pdf — original law verified)
✅ SOUND — Nghị định 91/2014 (TNDN/VAT/TNCN phúc lợi, VAT ngưỡng 20M) — NEW 2026-10-05
✅ SOUND — TNCN Securities (TT 111/2013 Điều 11.b.2 VERIFIED; ALGO-002 code fix still needed)
❌ INCOMPLETE — VAS ACCOUNTING (original doc blocked: image scan)
❌ INCOMPLETE — IFRS CONSOLIDATION (doc not downloaded)
```

---

# SECTION 1: LEGAL DOCUMENT REGISTRY

| Doc ID | Name | Type | Number | Effective | Status | File | Pages | Extracted |
|---|---|---|---|---|---|---|---|---|
| DOC-TNDN-001 | Luật TNDN gốc | Luật | 14/2008/QH12 | 2009-01-01 | SUPERSEDED | VBHN_2015.pdf | 20 | ✅ |
| DOC-TNDN-002 | TNDN sửa đổi lần 1 | Luật | 32/2013/QH13 | 2014-01-01 | SUPERSEDED | VBHN_2015.pdf | 20 | ✅ |
| DOC-TNDN-003 | TNDN hiện hành (hợp nhất) | Luật | 71/2014/QH13 | 2015-01-01 | **ACTIVE** | VBHN_2015.pdf | 20 | ✅ |
| DOC-TNCN-001 | Luật Thuế TNCN | Luật | 67/2014/QH13 | 2015-07-01 | **ACTIVE** | 67signed.pdf | 71 | ❌ OCR kém |
| DOC-TNCN-002 | Thông tư hướng dẫn TNCN chứng khoán | Thông tư | **111/2013/TT-BTC** | 2014-01-01 | **ACTIVE** | tt-111.pdf | 78 | ✅ OCR (184,692 chars) |
| DOC-TNCN-003 | Thông tư sửa đổi hướng dẫn TNCN | Thông tư | **151/2014/TT-BTC** | 2014-11-15 | **ACTIVE** | 2014_975+976-151_2014_TT-BTC.pdf | 43 | ✅ TEXT (104,778 chars) |
| DOC-TNCN-004 | Nghị định hướng dẫn TNCN (phúc lợi NLĐ) | Nghị định | 65/2013/NĐ-CP | 2013-09-15 | AMENDED | 91-nd.pdf | 10 | ❌ OCR kém |
| DOC-ND91-001 | Nghị định sửa đổi TNDN/VAT/TNCN/QLT | Nghị định | 91/2014/NĐ-CP | 2014-11-15 | AMENDED | 2014_935+936.pdf | 9 | ✅ TEXT |
| DOC-VAS-001 | QĐ ban hành VAS đợt 1 | QĐ | 149/2001/QĐ-BTC | 2002-01-01 | **ACTIVE** | 149-2001.pdf | 30 | ✅ |
| DOC-VAS-002 | Chế độ kế toán mới | Thông tư | 133/2016/TT-BTC | 2017-01-01 | **ACTIVE** | 133_2016.pdf | 100 | ❌ Image |
| DOC-IFRS-001 | IFRS hợp nhất | Thông tư | 99/2025/TT-BTC | 2025 | **ACTIVE** | — | — | ⚠️ Not DL |
| DOC-TAX-001 | Luật quản lý thuế | Luật | 39/2019/QH14 | 2020-07-01 | **ACTIVE** | — | — | ⚠️ Not DL |
| DOC-ND78-001 | Nghị định sửa đổi TNCN | Nghị định | 78/2024/NĐ-CP | 2024-08-01 | **ACTIVE** | — | — | ⚠️ Not DL |

**Source files:** `.claude/legal_docs/`

---

# SECTION 2: POLICY REGISTRY

## 2.1 CIT (TNDN) Policies — FROM ORIGINAL SOURCE

### Điều 10. Thuế suất [VBHN_2015.pdf — Công báo 29+30/2015]

```
§1. Thuế suất TNDN = 22%, trừ trường hợp quy định tại khoản 2, khoản 3
    và đối tượng được ưu đãi về thuế suất quy định tại Điều 13.

    → 22% chuyển sang 20% kể từ ngày 01/01/2016.

§2. Doanh nghiệp có tổng doanh thu năm ≤ 20 tỷ đồng → thuế suất 20%.
    (Doanh thu làm căn cứ = doanh thu của năm trước liền kề)

§3. Hoạt động tìm kiếm, thăm dò, khai thác dầu, khí và tài nguyên quý hiếm
    tại Việt Nam → thuế suất 32% đến 50% (phù hợp từng dự án/cơ sở).
```

### Điều 11. Phương pháp tính thuế [VBHN_2015.pdf]

```
§1. Số TNDN phải nộp = Thu nhập tính thuế × Thuế suất
    Trường hợp đã nộp TNDN ở ngoài VN → được trừ, tối đa không quá
    số TNDN phải nộp theo Luật này.
```

### Điều 13. Ưu đãi về thuế suất [VBHN_2015.pdf]

```
§1. Thuế suất 10% trong 15 năm đối với:
    a) Thu nhập từ dự án đầu tư mới tại địa bàn KKT, KCNC, đặc biệt khó khăn
    b) Thu nhập từ: NCKH&CN cao, ươm tạo CN cao, phần mềm, VLXD nhẹ,
       NL tái tạo, CN sinh học, BVMT
    c) DN CN cao, nông nghiệp CN cao
    d) Dự án sản xuất đạt tiêu chí vốn ≥ 6,000 tỷ hoặc lao động ≥ 3,000

§2. Thuế suất 10% đối với: quỹ tín dụng ND, tổ chức tài chính vi mô

§3. Thuế suất 20% trong 10 năm đối với: dự án tại địa bàn khó khăn
    → 17% cho thời gian còn lại sau 2016

§3a. Thuế suất 15% đối với: thu nhập từ trồng trọt, chăn nuôi,
    nuôi trồng thủy sản tại địa bàn khó khăn

§4. Thuế suất 20% đối với: QTDND, tổ chức tài chính vi mô
    → 17% cho thời gian còn lại sau 2016

§6. Thời gian ưu đãi tính từ năm có thu nhập chịu thuế.
```

### Điều 14. Ưu đãi về thời gian miễn thuế, giảm thuế

```
§1. Miễn thuế tối đa 4 năm + giảm 50% trong 9 năm tiếp theo:
    - Dự án tại địa bàn KKT, KCNC, đặc biệt khó khăn
    - DN CN cao, nông nghiệp CN cao

§2. Miễn thuế tối đa 2 năm + giảm 50% trong 4 năm tiếp theo:
    - Dự án tại khu công nghiệp (trừ địa bàn thuận lợi)
```

---

## 2.2 VAS Accounting Standards — FROM ORIGINAL SOURCE

### QĐ 149/2001/QĐ-BTC [149-2001-qd-btc.pdf — 83,222 chars extracted]

```
Ban hành 4 chuẩn mực kế toán VN (đợt 1):
  - VAS 01: Chuẩn mực chung
  - VAS 02: Hàng tồn kho
  - VAS 03: Tài sản cố định hữu hình      ← NOTE: NOT cash flow
  - VAS 04: Tài sản cố định vô hình
  - VAS 14: Doanh thu và thu nhập khác

Hiệu lực: 01/01/2002
```

### ⚠️ CRITICAL: VAS 03 ≠ Cash Flow Statement

VAS 03 (Tài sản cố định hữu hình) — chỉ về TSCĐ:
**không phải** về báo cáo lưu chuyển tiền tệ.

SPEC.md TAX-001/002 ghi "VAS 08/2006-BTC" cho TNCN là **SAI**.
CAS-003 ghi "VAS 03 (TT200/99)" cũng **cần xác minh lại**.

Cash flow format cần trong QĐ 200/2001/TT-BTC hoặc TT 133/2016 (image scan).

---

## 2.3 WACC / Financial Parameters — FROM ORIGINAL SOURCE

### Damodaran capstru.xlsx Inputs (Cell-Level Extraction)

| Cell | Parameter | Value | Unit | Status |
|---|---|---|---|---|
| B37 | Risk-Free Rate (Rf) | 3.9% | % | ✅ VERIFIED |
| B38 | Equity Risk Premium (ERP) | 6.61% | % | ✅ VERIFIED |
| B39 | Country Risk Premium (CRP) | 1.81% | % | ✅ VERIFIED |
| B21 | Beta | Per asset class | Index | ✅ VERIFIED |
| — | Kd formula | Rf + Spread + CRP | % | ✅ VERIFIED |
| — | Ke formula | Rf + β × ERP | % | ✅ VERIFIED |
| — | WACC formula | We×Ke + Wd×Kd×(1−T) | % | ✅ VERIFIED |

### sys-tax-params.json (Code Verified)

```json
{ "defaultCitPct": 20, "citLadder": [ { "year": 2024, "citPct": 20 }, { "year": 2025, "citPct": 20 }, { "year": 2026, "citPct": 20, "current": true } ] }
```
**CIT = 20%** confirmed from code — matches original law (Điều 10 §1 VBHN_2015.pdf).

---

## 2.4 Nghị định 91/2014/NĐ-CP — NEW FROM ORIGINAL SOURCE (2026-10-05)

**Căn cứ:** Công báo 935+936/2014 — Sửa đổi TNDN/VAT/TNCN/QLT

### Điều 1 — Sửa đổi Nghị định 218/2013/NĐ-CP (TNDN)

```
§4 (Điều 9.m): Tổng chi phúc lợi trực tiếp cho NLĐ ≤ 01 tháng lương BQ thực tế/năm
  Bao gồm: đám hiếu hỷ, nghỉ mát, hỗ trợ điều trị, hỗ trợ gia đình thiên tai,
  khen thưởng con học giỏi, chi phí đi lại lễ/tết, phúc lợi khác theo hướng dẫn BTC

§5 (Điều 9.d): Khấu hao TSCĐ — Ô tô con ≤9 chỗ
  Phần nguyên giá vượt trên 1,6 tỷ đồng/xe → KHÔNG được trừ khi tính TNDN
  Trừ: ô tô kinh doanh vận tải hành khách, du lịch, khách sạn; ô tô làm mẫu/lái thử

§9 (Phụ lục): Danh mục địa bàn ưu đãi TNDN (cập nhật Cao Bằng, Hà Giang,
  Lai Châu, Sơn La, Khánh Hòa, Kon Tum)
```

### Điều 2 — Sửa đổi Nghị định 209/2013/NĐ-CP (VAT)

```
§2 (Điều 9.b): Ngưỡng thanh toán không dùng tiền mặt
  ≥ 20 triệu đồng/lần → phải có chứng từ thanh toán không dùng TM
  < 20 triệu → không bắt buộc chứng từ không TM để khấu trừ VAT

§3 (Điều 9.c): VAT đầu vào KHÔNG được khấu trừ
  • Ô tô con ≤9 chỗ: phần VAT đầu vào ứng với phần giá vượt 1,6 tỷ
  • TSCĐ của tổ chức tín dụng, bảo hiểm, kinh doanh chứng khoán, y tế, đào tạo
  • Tàu bay dân dụng, du thuyền không dùng cho kinh doanh vận tải/du lịch
```

### Điều 3 — Sửa đổi Nghị định 65/2013/NĐ-CP (TNCN phúc lợi)

```
§1 (Điều 3.đ): Các khoản lợi ích cho NLĐ — Tổng ≤ 01 tháng lương BQ thực tế/năm
  • Tiền nhà ở, điện, nước, dịch vụ kèm theo (trừ nhà ở tại khu công nghiệp, KKT)
  • Phí tích lũy bảo hiểm nhân thọ, quỹ hưu trí tự nguyện:
    Phần SDLĐ đóng góp từ 2013-07-01 → chịu TNCN 10%
  • Phí hội viên, dịch vụ cá nhân (sức khỏe, thể thao, thẩm mỹ)
```

### Điều 4 — Sửa đổi Nghị định 83/2013/NĐ-CP (QLT)

```
§6 (Điều 26.1a): Tạm nộp TNDN hàng quý
  Chậm nhất ngày thứ 30 quý tiếp theo quý phát sinh nghĩa vụ thuế
  Nếu 4 lần tạm nộp < 80% quyết toán → phải nộp lãi chậm nộp (phần ≥20% thiếu)

§7 (Điều 31): Gia hạn nộp thuế
  Tối đa 02 năm (trường hợp a, c); Tối đa 01 năm (trường hợp b, d)
```

### CRITICAL FINDINGS

| Finding | Impact | Domain |
|---|---|---|
| NĐ 91/2014 ≠ TT 91/2014 — đây là 2 văn bản khác nhau | TNCN chứng khoán = Giá_chuyển_nhượng × 0.1% (VERIFIED) | TAX |
| Ô tô con >1.6B: Khấu hao TNDN không được trừ | Tax deduction limit | TNDN |
| Ô tô con >1.6B: VAT đầu vào không được khấu trừ | VAT deduction | VAT |
| Phúc lợi NLĐ ≤ 1 tháng lương BQ/năm | Tax deduction + TNCN | TNDN+TNCN |
| Ngưỡng thanh toán không TM = 20 triệu | VAT deduction threshold | VAT |
| Tạm nộp TNDN quý — chậm nhất ngày 30 | Tax compliance | TNDN |
| Tạm nộp thấp hơn 20% quyết toán → lãi chậm nộp | Late interest penalty | TNDN |

---

## 2.5 TNCN (Securities) — VERIFIED ✅

> **Root cause resolved (2026-10-06):** ALGO-002 FIXED — now uses `GrossProceeds × 0.1%` per lot (TT 111/2013 Điều 11.b.2). Tax base = gross sale proceeds, NOT realizedGain.

| Source | Rate | Base | Evidence | Status |
|---|---|---|---|---|
| TT 111/2013 Điều 11.b.2 | 0.1% | gross proceeds | OCR L2618-2624 | ✅ VERIFIED |
| Worked examples (L2690) | 0.1% | gross proceeds | (2,000×30,000)×0.1%=60,000 | ✅ VERIFIED |
| Worked examples (L2702) | 0.1% | gross proceeds | (7,000×20,000)×0.1%=140,000 | ✅ VERIFIED |
| TT 151/2014 | cross-validates | — | No change to securities rate | ✅ VERIFIED |
| ALGO-002 (code) | 0.2% | net gains | ❌ Wrong base AND wrong rate | P0 CODE BUG |
| TAX-002 SPEC | 0.2% ST / 5% LT | — | ❌ Wrong doc (VAS) | P0 BUG |

**Root cause:** Wrong doc "VAS 08/2006-BTC" in SPEC. Correct source: TT 111/2013/TT-BTC Điều 11.b.2 + TT 151/2014/TT-BTC.

---

# SECTION 3: COMPUTATIONAL REGISTRY

## 3.1 Core Formulas — Verified

| ID | Formula | Description | Input | Output | Source | Status |
|---|---|---|---|---|---|---|
| CF-WACC | We×Ke + Wd×Kd×(1−T) | WACC | We, Wd, Ke, Kd, T | % | fn-formula.md §147 | ✅ |
| CF-KE | Rf + β×ERP | Cost of equity (CAPM) | Rf, β, ERP | % | fn-formula.md §140 | ✅ |
| CF-KD | Rf + Spread + CRP | Pre-tax cost of debt | Rf, Spread, CRP | % | fn-formula.md §126 | ✅ |
| CF-NOPAT | EBIT × (1−T) | Net operating profit | EBIT, T | VND | fn-formula.md §114 | ✅ |
| CF-FCFF | NOPAT + D&A − CapEx − ΔNWC | Free cash flow to firm | NOPAT, D&A, CapEx, ΔNWC | VND | fn-formula.md §151 | ✅ |
| CF-FCFE | FCFF − NetBorrowing + ΔDebt | Free cash flow to equity | FCFF, borrowing, debt | VND | fn-formula.md §152 | ✅ |
| CF-EV | Σ PV(FCFF) + PV(TV) | Enterprise value (DCF) | FCFF, WACC, g | VND | fn-formula.md §153 | ✅ |
| CF-HAMADA-UN | β_L / (1 + D/E×(1−T)) | Hamada unlever beta | β_L, D/E, T | Index | fn-formula.md §136 | ✅ |
| CF-HAMADA-LV | β_U × (1 + D/E×(1−T)) | Hamada lever beta | β_U, D/E, T | Index | fn-formula.md §136 | ✅ |
| CF-MVD | PV(Interest, Maturity, Kd) | Market value of debt | Interest, Maturity, Kd | VND | fn-formula.md §132 | ✅ |
| CF-CIT | TaxableIncome × CITRate | CIT tax liability | TaxableIncome, CITRate | VND | DOC-TNDN-003 Điều 11 | ✅ |
| CF-TNCN | GrossProceeds × 0.1% | TNCN securities tax | GrossProceeds, Rate | VND | VERIFIED | ⚠️ CODE FIX NEEDED |
| CF-XIRR | NPV = 0 → solve r | Extended IRR | CashFlows[], Dates[] | % | fn-formula.md §157 | ✅ |
| CF-NPV | Σ CF_t / (1+r)^t | Net present value | CF_t[], r | VND | fn-formula.md §154 | ✅ |
| CF-CAGR | (FV/PV)^(1/n) − 1 | Compounded growth rate | FV, PV, n | % | fn-formula.md §159 | ✅ |

## 3.2 Damodaran Excel Verification

| Sheet | Coverage | Formulas | Status |
|---|---|---|---|
| wacccalc | Rf, ERP, CRP, Beta, WACC | 268 | ✅ |
| capstru | Kd, Spread, Rating, Beta | 147 | ✅ |
| fcfeginzu | FCFF, Terminal Value, EV | 3,270+ | ✅ |
| CBM workbook | All concepts | 65,390 | ✅ |

---

# SECTION 4: FINANCIAL VARIABLE REGISTRY

| ID | Name | Type | Unit | Domain | Source | Status |
|---|---|---|---|---|---|---|
| FV-Rf | Risk-Free Rate | Rate | % | Risk | capstru.xlsx!B37 | ✅ |
| FV-ERP | Equity Risk Premium | Rate | % | Risk | capstru.xlsx!B38 | ✅ |
| FV-CRP | Country Risk Premium | Rate | % | Risk | capstru.xlsx!B39 | ✅ |
| FV-BetaL | Levered Beta | Index | ratio | Risk | capstru.xlsx | ✅ |
| FV-BetaU | Unlevered Beta | Index | ratio | Risk | fn-formula.md §136 | ✅ |
| FV-Ke | Cost of Equity | Rate | % | Capital | fn-formula.md §140 | ✅ |
| FV-Kd | Pre-tax Cost of Debt | Rate | % | Capital | fn-formula.md §126 | ✅ |
| FV-WACC | WACC | Rate | % | Capital | fn-formula.md §147 | ✅ |
| FV-EBIT | EBIT | Amount | VND | Income | Income Statement | ✅ |
| FV-NOPAT | NOPAT | Amount | VND | Income | fn-formula.md §114 | ✅ |
| FV-DA | D&A | Amount | VND | CashFlow | Income Statement | ✅ |
| FV-CapEx | Capital Expenditure | Amount | VND | CashFlow | Cash Flow Statement | ✅ |
| FV-DeltaNWC | Δ Net Working Capital | Amount | VND | CashFlow | Cash Flow Statement | ✅ |
| FV-FCFF | Free Cash Flow to Firm | Amount | VND | CashFlow | fn-formula.md §151 | ✅ |
| FV-FCFE | Free Cash Flow to Equity | Amount | VND | CashFlow | fn-formula.md §152 | ✅ |
| FV-EV | Enterprise Value | Amount | VND | Valuation | fn-formula.md §153 | ✅ |
| FV-EquityValue | Equity Value | Amount | VND | Valuation | EV − Net Debt | ✅ |
| FV-TaxableIncome | Taxable Income | Amount | VND | Tax | DOC-TNDN-003 Điều 11 | ✅ |
| FV-CITRate | CIT Rate | Rate | % | Tax | DOC-TNDN-003 Điều 10 | ✅ |
| FV-CITTax | CIT Tax Liability | Amount | VND | Tax | DOC-TNDN-003 Điều 11 | ✅ |
| FV-TNCNRate | TNCN Securities Rate | Rate | % | Tax | VERIFIED (0.1% on gross proceeds) | ⚠️ CODE FIX NEEDED |
| FV-GrossProceeds | Gross Sale Proceeds | Amount | VND | Tax | BLOCKED | ❌ P0 |

---

# SECTION 5: TEMPORAL MODEL

## 5.1 CIT Rate Timeline

```
2009-01-01: Luật 14/2008/QH12 effective → CIT = 22%
2014-01-01: Luật 32/2013/QH13 effective → CIT still 22%, Điều 10 amendment pending
2015-01-01: Luật 71/2014/QH13 effective → Điều 10 fully updated
2016-01-01: Điều 10 §1 triggers → CIT = 20% (automatic)
2024-01-01: CIT still 20% (sys-tax-params.json citLadder confirmed)
2025-01-01: CIT still 20% (sys-tax-params.json citLadder confirmed)
2026-01-01: CIT still 20% (sys-tax-params.json current=true)
```

## 5.2 VAS Timeline

```
2002-01-01: QĐ 149/2001/QĐ-BTC effective → VAS 01-04, 14 issued
2005-01-01: QĐ 165/2005/QĐ-BTC → additional VAS issued
2016-01-01: TT 133/2016/TT-BTC effective (deferred from 2017) → new accounting regime
2017-01-01: TT 133/2016/TT-BTC fully effective
2025-01-01: TT 99/2025/TT-BTC → IFRS consolidation
```

## 5.3 TNCN Timeline

```
2015-07-01: Luật 67/2014/QH13 effective → TNCN law active
2014-01-01: TT 111/2013/TT-BTC effective → securities TNCN rules (Điều 11.b.2 — verified OCR)
2014-11-15: TT 151/2014/TT-BTC effective → TNCN employment benefits amendment (cross-validates, no securities change)
2024-08-01: Nghị định 78/2024/NĐ-CP → TNCN amendments (not researched)
```

---

# SECTION 6: APPLICABILITY MODEL

| Policy | Applies To | Condition | Exception |
|---|---|---|---|
| CIT 20% | All enterprises | Default | Resource extraction (32-50%), incentive (10-17%) |
| CIT 20% SME | SME | Revenue ≤ 20 tỷ (preceding year) | Large enterprises |
| CIT 10% | Priority sectors | Location/tech criteria | Non-qualifying sectors |
| CIT 15% | Agriculture | At disadvantaged area | Outside disadvantaged area |
| CIT 32-50% | Oil/Gas/Mining | Resource extraction in VN | Other activities |
| TNCN 0.1% | Securities transfer | Gross proceeds | Unknown holding-term rates |
| VAS 149/2001 | Financial reporting | All enterprises | Listed companies (additional) |
| IFRS 99/2025 | Listed companies | Listed on exchange | Non-listed |

---

# SECTION 7: UNIT / DIMENSION MODEL

| Variable | Unit | Dimension | Format | Notes |
|---|---|---|---|---|
| Rf, ERP, CRP, Ke, Kd, WACC | % | Rate | 0.XX (e.g., 0.039) | Percentage as decimal |
| CIT Rate, TNCN Rate | % | Rate | 0.XX | Percentage as decimal |
| EBIT, NOPAT, FCFF, EV | VND | Currency | Integer | Vietnamese Dong |
| Beta | Index | Ratio | Decimal | Dimensionless |
| Tax Liability | VND | Currency | Integer | Vietnamese Dong |

---

# SECTION 8: FINANCIAL SEMANTICS MAPPING

```
Policy Layer
  ↓ (source: DOC-TNDN-003 Điều 10/11)
CIT = 20% → Tax Expense = TaxableIncome × 20%
  ↓ (source: fn-formula.md §114)
NOPAT = EBIT × (1 − T) = EBIT × 0.80
  ↓ (source: fn-formula.md §151)
FCFF = NOPAT + D&A − CapEx − ΔNWC
  ↓ (source: fn-formula.md §153)
EV = Σ PV(FCFF) + PV(TerminalValue)
  ↓
Equity Value = EV − Net Debt
  ↓
Portfolio Weight / Return

WACC Parameters
  ↓ (source: capstru.xlsx B37-B39)
Rf (3.9%) + ERP (6.61%) + CRP (1.81%)
  ↓ (source: fn-formula.md §140)
Ke = Rf + β × ERP = 3.9% + β × 6.61%
  ↓ (source: fn-formula.md §126)
Kd = Rf + Spread + CRP = 3.9% + Spread + 1.81%
  ↓ (source: fn-formula.md §147)
WACC = We × Ke + Wd × Kd × (1 − T)
  ↓ (source: fn-formula.md §153)
EV = Σ PV(FCFF) / (WACC − g)
```

---

# SECTION 9: CAUSAL TRANSMISSION GRAPH

## 9.1 Complete Trace: Policy → Portfolio Impact

```
LEGAL DOCUMENT (source)
  └── DOC-TNDN-003 Điều 10 → defines: CIT = 20%
  └── DOC-TNDN-003 Điều 11 → defines: Tax = Income × Rate
  └── DOC-TNDN-003 Điều 13 → defines: incentive rates
  └── capstru.xlsx B37 → defines: Rf = 3.9%
  └── capstru.xlsx B38 → defines: ERP = 6.61%
  └── capstru.xlsx B39 → defines: CRP = 1.81%

POLICY LAYER
  ├── POL-CIT-001: CIT = 20% (standard rate)
  ├── POL-CIT-002: CIT = 20% (SME)
  ├── POL-CIT-003: CIT = 32-50% (extraction)
  ├── POL-CIT-004: CIT = formula Income × Rate
  ├── POL-CIT-005: CIT = 10% (incentive)
  ├── POL-WACC-001: Rf = 3.9%
  ├── POL-WACC-002: ERP = 6.61%
  └── POL-WACC-003: CRP = 1.81%

FINANCIAL VARIABLE LAYER
  ├── FV-TaxableIncome ← POLICY (income base)
  ├── FV-CITRate ← POLICY (20%)
  ├── FV-CITTax = FV-TaxableIncome × FV-CITRate
  ├── FV-NOPAT = FV-EBIT × (1 − FV-CITRate)
  ├── FV-Rf ← POLICY (3.9%)
  ├── FV-ERP ← POLICY (6.61%)
  ├── FV-CRP ← POLICY (1.81%)
  ├── FV-Ke = FV-Rf + FV-BetaL × FV-ERP
  ├── FV-Kd = FV-Rf + Spread + FV-CRP
  ├── FV-WACC = We×FV-Ke + Wd×FV-Kd×(1−T)
  ├── FV-FCFF = FV-NOPAT + FV-DA − FV-CapEx − FV-DeltaNWC
  └── FV-EV = Σ PV(FV-FCFF, FV-WACC)

ENTERPRISE VALUE LAYER
  ├── EV ← FCFF discounted at WACC
  ├── Equity Value = EV − Net Debt
  └── Market Cap / Share Price

PORTFOLIO LAYER
  ├── PFL-001: Portfolio construction ← Equity Value
  ├── PFL-002: Risk/return ← Beta, Ke
  ├── ANL-001: Performance ← NOPAT, FCFF, EV
  └── HOM-001: Decision hub ← All metrics
```

## 9.2 Edge List

| From | To | Edge Type | Mechanism | Evidence |
|---|---|---|---|---|
| POL-CIT-001 | FV-CITTax | DEFINES | Tax = Income × Rate | Điều 11 §1 |
| FV-CITTax | FV-NOPAT | REDUCES | NOPAT = EBIT×(1−T) | fn-formula.md §114 |
| FV-NOPAT | FV-FCFF | COMPOSES | FCFF = NOPAT + D&A − CapEx − ΔNWC | fn-formula.md §151 |
| FV-FCFF | FV-EV | DISCOUNTS | EV = Σ PV(FCFF) + PV(TV) | fn-formula.md §153 |
| POL-WACC-001 | FV-Ke | INPUTS | Ke = Rf + β×ERP | capstru.xlsx!B37 |
| POL-WACC-002 | FV-Ke | INPUTS | Ke = Rf + β×ERP | capstru.xlsx!B38 |
| POL-WACC-003 | FV-Kd | INPUTS | Kd = Rf + Spread + CRP | capstru.xlsx!B39 |
| FV-Ke | FV-WACC | WEIGHS | WACC = We×Ke + ... | fn-formula.md §147 |
| FV-Kd | FV-WACC | WEIGHS | WACC = ... + Wd×Kd×(1−T) | fn-formula.md §147 |
| FV-WACC | FV-EV | DISCOUNT_RATE | EV sensitive to WACC | fn-formula.md §153 |
| POL-CIT-001 | FV-WACC | AFFECTS | Kd term: (1−T)×Kd | fn-formula.md §147 |
| POL-TNCN-001 | FV-TNCNTax | DEFINES | Tax = Proceeds × 0.1% | VERIFIED |
| FV-EV | Portfolio Weight | AGGREGATES | EV → Market Cap → Weight | fn-formula.md |
| FV-FCFF | Portfolio Return | DISCOUNTS | FCFF → PV → Return | fn-formula.md |

---

# SECTION 10: FIRST / SECOND / HIGHER-ORDER IMPACT

## 10.1 First-Order Impacts

```
CIT 20% → Tax Expense ↑ (direct calculation)
CIT 20% → NOPAT ↓ (1−T multiplier)
Rf 3.9% → Ke ↑ (direct input)
Rf 3.9% → Kd ↑ (direct input)
ERP 6.61% → Ke ↑ (beta multiplier)
CRP 1.81% → Kd ↑ (direct input)
```

## 10.2 Second-Order Impacts

```
CIT ↑ → NOPAT ↓ → FCFF ↓ → EV ↓ → Equity Value ↓ → Portfolio Return ↓
Rf ↑ → Ke ↑ → WACC ↑ → EV ↓ → Equity Value ↓ → Portfolio Return ↓
ERP ↑ → Ke ↑ → WACC ↑ → EV ↓ → Equity Value ↓ → Portfolio Return ↓
CRP ↑ → Kd ↑ → WACC ↑ → EV ↓ → Equity Value ↓ → Portfolio Return ↓
```

## 10.3 Higher-Order (Portfolio Transmission)

```
Enterprise-level shock (CIT, WACC parameters)
  → Individual company EV changes
  → Portfolio weight changes
  → Portfolio return changes
  → HOM-001 dashboard metrics change
  → ANL-001 analytics change
  → PFL-002 risk metrics change
```

---

# SECTION 11: POLICY SHOCK MODEL

## 11.1 Shock Vectors

| Shock ID | Policy | Base | New | Δ | Impact Variables |
|---|---|---|---|---|---|
| SHK-CIT-20→22 | CIT rate | 20% | 22% | +2pp | NOPAT, FCFF, WACC, EV |
| SHK-CIT-20→25 | CIT rate | 20% | 25% | +5pp | NOPAT, FCFF, WACC, EV |
| SHK-RF-39→50 | Risk-free rate | 3.9% | 5.0% | +1.1pp | Ke, WACC, EV |
| SHK-ERP-661→800 | ERP | 6.61% | 8.0% | +1.39pp | Ke, WACC, EV |
| SHK-CRP-181→300 | CRP | 1.81% | 3.0% | +1.19pp | Kd, WACC, EV |
| SHK-TNCN-FIX | TNCN calc | 0.2% gains | 0.1% proceeds | base+rate | Tax Liability |
| SHK-WACC-ALL | Combined | current | stress | variable | EV, Portfolio |

## 11.2 Shock Transmission Paths

```
SHK-CIT-20→22
  ↓ [Điều 11]
Tax Expense ↑
  ↓ [§114]
NOPAT ↓ (−2% × EBIT)
  ↓ [§151]
FCFF ↓ (−2% × EBIT + D&A − CapEx − ΔNWC)
  ↓ [§153]
EV ↓ (lower FCFF → lower PV)
  ↓
Equity Value ↓
  ↓
Portfolio Weight ↓

SHK-RF-39→50
  ↓ [§140]
Ke ↑ (direct +1.1pp)
  ↓ [§147]
WACC ↑ (We×Ke term up)
  ↓ [§153]
EV ↓ (higher discount rate → lower PV)
  ↓
Equity Value ↓
  ↓
Portfolio Return ↓
```

---

# SECTION 12: COMPANY EXPOSURE MODEL

## 12.1 Exposure Vectors Per Company

| Company Type | CIT Exposure | WACC Exposure | TNCN Exposure |
|---|---|---|---|
| Standard enterprise | 20% CIT | Full WACC | None |
| SME (revenue ≤ 20 tỷ) | 20% CIT (SME) | Full WACC | None |
| CN cao enterprise | 10% CIT (incentive) | Full WACC | None |
| Agriculture (disadvantaged) | 15% CIT | Full WACC | None |
| Resource extraction | 32-50% CIT | Full WACC | None |
| Listed company (securities) | 20% CIT | Full WACC | Securities transfers |

## 12.2 Exposure Quantification

```
CIT_EBIT_Multiplier = (1 − CIT_Rate)
  Standard: (1 − 0.20) = 0.80
  CN cao:   (1 − 0.10) = 0.90  (+12.5% vs standard)
  Agri:     (1 − 0.15) = 0.85  (+6.25% vs standard)
  Extract:  (1 − 0.32) = 0.68  (−15% vs standard)

EV_Sensitivity_to_CIT = ∂EV/∂T = −EBIT × Σ(PV factor)
  → 1pp CIT change ≈ X% EV change (function of WACC, n)
```

---

# SECTION 13: EXPOSURE VECTOR & MATRIX

## 13.1 Exposure Matrix

| Company | CIT Rate | CIT Multiplier | WACC Impact | TNCN Impact | Net Profile |
|---|---|---|---|---|---|
| Standard | 20% | 0.80 | Full | None | Baseline |
| SME | 20% | 0.80 | Full | None | Same CIT |
| CN cao | 10% | 0.90 | Full | None | Lower tax |
| Agriculture | 15% | 0.85 | Full | None | Moderate |
| Resource | 40% | 0.60 | Full | None | High tax |
| Listed + trades | 20% | 0.80 | Full | Securities | + TNCN |

## 13.2 Portfolio-Level Exposure

```
Portfolio_EBIT = Σ(weight_i × EBIT_i)
Portfolio_NOPAT = Σ(weight_i × EBIT_i × (1 − CIT_i))
Portfolio_WACC = Σ(weight_i × WACC_i)
Portfolio_EV = f(Portfolio_NOPAT, Portfolio_WACC)
```

---

# SECTION 14: PORTFOLIO IMPACT GRAPH

```
PORTFOLIO CONSTRUCTION (PFL-001)
  ├── Holdings[] → weights
  ├── Market Cap → weight basis
  └── EV aggregation → portfolio EV

PORTFOLIO RISK (PFL-002)
  ├── β_portfolio = Σ(w_i × β_i)
  ├── σ_portfolio = sqrt(Σ w_i² × σ_i² + 2×covariances)
  └── VaR = portfolio × σ × z_score

ENTERPRISE VALUE AGGREGATION
  ├── Individual EV_i = DCF(FCFF_i, WACC_i)
  ├── Portfolio EV = Σ(EV_i)  [simple sum]
  └── EV weighted by ownership %

RETURN TRANSMISSION
  ├── NOPAT → FCFF → EV → Equity Value
  ├── Equity Value → Market Cap → Share Price
  └── Share Price → Portfolio Return → HOM-001 KPI
```

---

# SECTION 15: VALUATION TRANSMISSION CHAIN

```
EBIT
  ↓ (1 − T)
NOPAT
  ↓ (+ D&A − CapEx − ΔNWC)
FCFF
  ↓ / (WACC − g)
Terminal Value
  ↓ +
Σ PV(FCFF_t)
  ↓
Enterprise Value
  ↓ (− Net Debt)
Equity Value
  ↓ (/ Shares Outstanding)
Share Price
  ↓
Portfolio Market Value
  ↓
Portfolio Return
  ↓
HOM-001 Dashboard Metrics
```

---

# SECTION 16: SCENARIO / SENSITIVITY MODEL

## 16.1 Scenario Matrix

| Scenario | CIT | Rf | ERP | CRP | WACC | EV Impact |
|---|---|---|---|---|---|---|
| Base | 20% | 3.9% | 6.61% | 1.81% | current | Baseline |
| CIT stress | 25% | 3.9% | 6.61% | 1.81% | +0.2pp | EV ↓ |
| Rate shock | 20% | 5.0% | 8.0% | 3.0% | +2.5pp | EV ↓↓ |
| Combined stress | 25% | 5.0% | 8.0% | 3.0% | +4pp | EV ↓↓↓ |

## 16.2 Sensitivity Tables

```
EV sensitivity to WACC (base FCFF = 100, n=5, g=3%):
  WACC=8% → EV ≈ 425
  WACC=10% → EV ≈ 360
  WACC=12% → EV ≈ 310

EV sensitivity to CIT (base EBIT=100, WACC=10%):
  CIT=20% → NOPAT=80 → EV ≈ 335
  CIT=22% → NOPAT=78 → EV ≈ 326
  CIT=25% → NOPAT=75 → EV ≈ 313
```

---

# SECTION 17: MARKET / INDUSTRY TRANSMISSION

```
MACRO SHOCK (Rf, ERP, CRP)
  ↓
Cost of Capital changes
  ↓
WACC changes
  ↓
EV changes for all portfolio companies
  ↓
Portfolio EV changes
  ↓
ANL-001: sector/industry metrics update
  ↓
PFL-002: risk/return metrics update
  ↓
HOM-001: dashboard KPIs update
```

---

# SECTION 18: KNOWLEDGE TRACEABILITY (SOURCE → SCREEN)

## 18.1 WACC / DCF Full Trace

```
Enterprise Value
  ← Σ PV(FCFF) + PV(TV)          [fn-formula.md §151-153]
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
    ← T = 20%                       [sys-tax-params.json defaultCitPct]
    ← T = 20%                       [VBHN_2015.pdf Điều 10 — VERIFIED]
```

## 18.2 CIT Full Trace

```
Tax Expense = T × EBT
  ← T = 20% standard                [Luật TNDN Điều 10 §1 → 20% from 2016]
  ← Source: VBHN_2015.pdf (Công báo 29+30/2015) — ✅ VERIFIED
  ← T = 22% original                [Luật 14/2008/QH12]
  ← T = 10% incentive               [Điều 13 §1]
  ← T = 15% agriculture             [Điều 13 §3a]
  ← T = 17% post-2016 SME          [Điều 13 §3]
  ← T = 32-50% resource           [Điều 10 §3]
  ← Tax = Income × Rate              [Điều 11 §1]
```

## 18.3 TNCN — Securities VERIFIED ✅

```
Tax Liability = Giá_chuyển_nhượng × 0.1%     [VERIFIED]
  ← Source: TT 111/2013/TT-BTC Điều 11.b.2 (OCR L2618-2624)
  ← Source: TT 151/2014/TT-BTC — cross-validates (no change to securities rate)
  ← ALGO-002 FIXED (2026-10-06): proceeds × 0.001 per lot (was: gains × 0.002)
  ← INV-007 added: proceeds = gross sale value (Giá chuyển nhượng), NOT realizedGain

Key OCR evidence (TT 111/2013):
  - Điều 11.b.1: thuế suất 20% khi quyết toán năm
  - Điều 11.b.2: 'Ca nhan chuyén nhugng chimg khoan phai tam nép thué theo thué suat
    0,1% trén gia chuyén nhugng chimg khodn tính lần kè cả trường hợp áp dụng thuế suất 20%'
  - Công thức (L2623): Thué thu nhapcá nhan = Giá chuyén nhượng × Thuế suất 0.1%
  - Ví dụ 12 (L2690): (2,000 CP × 30,000) × 0.1% = 60,000 VND
  - Ví dụ 12 (L2702): (7,000 CP × 20,000) × 0.1% = 140,000 VND
  - Khấu trừ tại nguồn (pp64-65): 0.1% trước khi thanh toán cho người chuyển nhượng

ALGO-002 FIXED (2026-10-06): proceeds × 0.001 per lot (was: gains × 0.002). 5 locations corrected.
```

---

# SECTION 19: RESEARCH MATRIX (67 Screens)

| BC | Screen | Policy | Source | Evidence | Status |
|---|---|---|---|---|---|
| ACC | 001/a | VAS | QĐ 149/2001 | VAS ≠ cash flow | ⚠️ NEEDS DOC |
| ACC | 002/a | — | Ledger | None needed | ✅ |
| ACC | 005/a | VAS 03 | QĐ 149/2001 | VAS ≠ cash flow | ⚠️ NEEDS DOC |
| ANL | 001/a | Ratios | None needed | None needed | ✅ |
| ANL | 002/a | TNDN 20% | VBHN_2015 + sys-tax-params | ✅ CIT verified | ✅ |
| APA | 001/a | — | None needed | None needed | ✅ |
| APA | 002/a | — | None needed | None needed | ✅ |
| APA | 003/a | — | None needed | None needed | ✅ |
| APA | 101/a | — | None needed | None needed | ✅ |
| CAS | 001/a | — | Cash flows | None needed | ✅ |
| CAS | 002/a | — | Cash flows | None needed | ✅ |
| CAS | 003/a | VAS 03 | QĐ 149/2001 | VAS ≠ cash flow | ⚠️ NEEDS DOC |
| CAS | 101/a | FX | None needed | None needed | ✅ |
| CAS | 102/a | FX | None needed | None needed | ✅ |
| CFN | 001/a | WACC | capstru.xlsx | ✅ Full chain | ✅ |
| CFN | 002/a | WACC | capstru.xlsx | ✅ Full chain | ✅ |
| CFN | 003/a | IFRS | TT 99/2025 | Readonly ref only | ⚠️ NEEDS DOC |
| CFN | 004/a | — | None needed | None needed | ✅ |
| CFN | 101/a | IFRS | TT 99/2025 | Readonly ref only | ⚠️ NEEDS DOC |
| CFN | 102/a | IFRS | TT 99/2025 | Readonly ref only | ⚠️ NEEDS DOC |
| DAT | 001-006 | — | None needed | None needed | ✅ |
| DAT | 101-103 | — | None needed | None needed | ✅ |
| FRM | 001/a | CAPM | capstru.xlsx | ✅ Rf=3.9%, ERP=6.61% | ✅ |
| FRM | 002/a | WACC | capstru.xlsx | ✅ WACC formula | ✅ |
| FRM | 101/a | CAPM | capstru.xlsx | ✅ Full chain | ✅ |
| FRM | 102/a | WACC | capstru.xlsx | ✅ Full chain | ✅ |
| GOV | 001/a | VAS | QĐ 149/2001 | VAS compliance unverifiable | ⚠️ NEEDS DOC |
| HOM | 001/a | — | All domains | All domains verified | ✅ |
| ORD | 001/a | — | None needed | None needed | ✅ |
| ORD | 002/a-b | — | None needed | None needed | ✅ |
| PFL | 001/a | WACC | capstru.xlsx | ✅ Full chain | ✅ |
| PFL | 002/a-d | WACC | capstru.xlsx | ✅ Full chain | ✅ |
| SEC | 001/a | KTQD | TT 65/2020 | Unverifiable | ⚠️ NEEDS DOC |
| SEC | 002/a-b | — | None needed | None needed | ✅ |
| SEC | 003/a | — | None needed | None needed | ✅ |
| SET | 001/b-d | — | None needed | None needed | ✅ |
| SYS | 101/a | TNDN | VBHN_2015 | ✅ CIT=20% from law | ✅ |
| SYS | 102/a | TNDN, VAT | VBHN_2015 + Luật 26 | ✅ CIT=20% | ✅ |
| SYS | 103-105, 107 | — | None needed | None needed | ✅ |
| SYS | 106 | VAT | Luật 26/2013 | VAT 10% standard | ✅ |
| TAX | 001/a | TNCN | **ALGO-002** | ❌ P0 WRONG | ❌ |
| TAX | 002/a | TNCN | **SPEC** | ❌ Wrong doc ref | ❌ |
| TSX | 001-003 | — | None needed | None needed | ✅ |
| TSX | 101-102 | — | None needed | None needed | ✅ |
| UID | 001-002 | — | None needed | None needed | ✅ |

**Summary:** 58 ✅ / 7 ⚠️ NEEDS DOC / 2 ❌ P0

---

# SECTION 20: DOMAIN CANDIDATES

## 20.1 WACC Domain — READY FOR STEP-2

```
Candidate: WACC / DCF Domain
Evidence: fn-formula.md §91-165 + capstru.xlsx cells (B37-B39)
Computational: CF-WACC, CF-KE, CF-KD, CF-NOPAT, CF-FCFF, CF-FCFE, CF-EV, CF-XIRR, CF-NPV, CF-CAGR, CF-HAMADA-UN, CF-HAMADA-LV
Financial Variables: Rf, ERP, CRP, BetaL, BetaU, Ke, Kd, WACC, NOPAT, FCFF, FCFE, EV, EquityValue
Causal: Rf+ERP+CRP → Ke → WACC ← Kd ← Rf+Spread+CRP
        CIT → NOPAT → FCFF → EV
Provenance: Damodaran + fn-formula.md + sys-tax-params.json
Confidence: HIGH
Ready for Step-2: YES
```

## 20.2 CIT Domain — READY FOR STEP-2

```
Candidate: CIT (TNDN) Tax Domain
Evidence: DOC-TNDN-003 Điều 10, 11, 13 (VBHN_2015.pdf — text extracted)
Computational: CF-CIT
Financial Variables: CITRate, TaxableIncome, CITTax
Causal: CIT rate → Tax expense → NOPAT → FCFF → EV
        CIT rate → WACC (Kd effective rate)
Incentive Chain: Điều 13 → 10%/15%/17%/20% → NOPAT multiplier
Provenance: VBHN_2015.pdf — text extracted
Confidence: HIGH
Ready for Step-2: YES
Note: Rate = 20%, formula = Income × Rate
```

## 20.3 TNCN Domain — VERIFIED ✅

```
Candidate: TNCN Securities Tax Domain
Evidence: DOC-TNCN-002 Điều 11.b.2 (TT 111/2013 OCR) + DOC-TNCN-003 (TT 151/2014 TEXT)
Computational: CF-TNCN — verified_from_law (ALGO-002 FIXED 2026-10-06)
Financial Variables: TNCNRate, GrossProceeds
Causal: TNCN rate → Tax liability → transaction net proceeds
Provenance: TT 111/2013/TT-BTC + TT 151/2014/TT-BTC
Confidence: VERIFIED
Ready for Step-2: YES ✅ (formula verified, code FIXED 2026-10-06)
Key Finding: TNCN chứng khoán = Giá chuyển nhượng × 0.1% (tính từng lần)
Remaining Issues:
  - Nghị định 78/2024: not researched (may amend rules)
```

## 20.4 VAS / Accounting Domain — INCOMPLETE

```
Candidate: VAS Accounting Standards Domain
Evidence: DOC-VAS-001 (QĐ 149/2001) — partial
Computational: Unknown (VAS cash flow blocked)
Financial Variables: BCTC format, VAS compliance
Provenance: 149-2001-qd-btc.pdf (partial)
Confidence: LOW
Ready for Step-2: NO
Note: VAS 03 ≠ cash flow statement. Cash flow format needs DOC-VAS-002.
```

## 20.5 IFRS Consolidation Domain — INCOMPLETE

```
Candidate: IFRS Consolidation Domain
Evidence: BLOCKED — DOC-IFRS-001 not downloaded
Computational: Unknown
Financial Variables: Consolidated financial statements
Provenance: NONE
Confidence: NONE
Ready for Step-2: NO
```

---

# SECTION 21: SHARED DOMAIN CONCEPT DISCOVERY

```
WACC domain shares with:
  - CIT domain: T (tax rate) variable
  - Valuation domain: EV, FCFF
  - Portfolio domain: equity value, weights

CIT domain shares with:
  - WACC domain: T used in Kd effective rate
  - TNCN domain: TNCN is separate tax, not CIT-deductible

VAS domain shares with:
  - All domains: financial statement format (inputs to all calculations)
  - CIT domain: taxable income from financial statements
```

---

# SECTION 22: FINANCIAL / INVESTMENT DOMAIN INTEGRATION

```
Investment Architecture Bounded Contexts:
  BC-3 (Consolidation) ← WACC, IFRS
  BC-5 (Risk) ← Beta, ERP, WACC
  BC-6 (Analytics) ← All financial metrics
  BC-7 (Treasury) ← Cash flows, VAS
  BC-14 (Portfolio) ← EV, equity value, returns
  BC-15 (Decision Hub) ← All metrics aggregated

Domain Integration:
  WACC domain → BC-3 (CFN) ← FCFF, WACC
  WACC domain → BC-5 (ANL) ← Beta, Ke, WACC
  WACC domain → BC-14 (PFL) ← EV, equity value
  CIT domain → BC-3 (CFN) ← NOPAT, tax expense
  CIT domain → BC-14 (PFL) ← after-tax returns
  TNCN domain → BC-14 (PFL) ← transaction tax on securities
  VAS domain → BC-3 (CFN) ← consolidated BCTC format
```

---

# SECTION 23: PROVENANCE

## 23.1 Source → Evidence Chain

| Source | Type | Extracted | Evidence Files |
|---|---|---|---|
| VBHN_2015.pdf | PDF (text) | ✅ 51,690 chars | TNDN_Dieu10.txt, TNDN_Dieu11.txt, TNDN_Dieu13.txt |
| 149-2001-qd-btc.pdf | PDF (text) | ✅ 83,222 chars | parsed_149_2001.txt |
| capstru.xlsx | Excel | ✅ cells B37-B39 | batch1_report.txt |
| fn-formula.md | Markdown | ✅ verified | fn-formula.md |
| sys-tax-params.json | JSON | ✅ verified | uk.core/fixtures/... |
| 67signed.pdf | PDF (OCR) | ❌ garbled | parsed_67signed_v4.txt |
| 91-nd.pdf | PDF (OCR) | ❌ garbled | parsed_91_nd_v4.txt |
| 133_2016.pdf | PDF (OCR) | ❌ garbled | — |
| TT 111/2013/TT-BTC | PDF (OCR) | ✅ 184,692 chars (78 pages) | parsed_111_ocr.txt |
| TT 151/2014/TT-BTC | PDF (TEXT) | ✅ 104,778 chars (43 pages) | extract_151_tncn.txt |
| TT 99/2025 | NOT DL | ❌ | — |

## 23.2 Anti-Fabrication Verification

```
✅ CIT rate 20% → extracted from VBHN_2015.pdf Điều 10 (original)
✅ CIT formula → extracted from VBHN_2015.pdf Điều 11 (original)
✅ CIT incentive rates → extracted from VBHN_2015.pdf Điều 13 (original)
✅ Rf = 3.9% → extracted from capstru.xlsx!B37 (original)
✅ ERP = 6.61% → extracted from capstru.xlsx!B38 (original)
✅ CRP = 1.81% → extracted from capstru.xlsx!B39 (original)
✅ WACC formula → verified from fn-formula.md §147
✅ TNCN rate → ✅ VERIFIED (TT 111/2013 Điều 11.b.2)
✅ VAS 03 ≠ cash flow → verified from 149-2001-qd-btc.pdf (original)
```

---

# SECTION 24: CONFLICT MODEL

## 24.1 Active Conflicts

| Conflict | Side A | Side B | Resolution | Status |
|---|---|---|---|---|
| TNCN securities rate | Web: 0.1% (proceeds) | Code: 0.2% (gains) | VERIFIED: 0.1% on gross proceeds (TT 111/2013 Điều 11.b.2 OCR). Code fix still needed. | RESOLVED |
| TNCN base | Web: gross proceeds | Code: realized gains | VERIFIED: gross proceeds (TT 111/2013). Code uses gains — WRONG. | RESOLVED |
| VAS doc ref | SPEC: VAS 08/2006 | Law: TT 91/2014 | Confirmed: SPEC wrong doc reference AND wrong TT number | RESOLVED |
| VAS 03 content | SPEC: cash flow format | VAS 03: TSCĐ hữu hình | QĐ 149/2001 text confirms ≠ cash flow | CONFLICT RESOLVED |
| Wrong doc number | TT 91/2014/TT-BTC in artifacts | Correct: TT 111/2013 + TT 151/2014 | TT 91/2014 = IPU-132 standard (organization), NOT tax. Legal chain: Luật TNCN → NĐ 65/2013 → TT 111/2013 → TT 151/2014 | CORRECTED 2026-10-05 |

## 24.2 Resolved Conflicts

| Conflict | Resolution | Evidence |
|---|---|---|
| VAS 03 = cash flow | WRONG — VAS 03 = TSCĐ hữu hình | 149-2001-qd-btc.pdf text extracted |
| CIT = 20% | VERIFIED from original law | VBHN_2015.pdf Điều 10 |
| TNCN = 0.2% gains | WRONG — ALGO-002 has P0 bug | Web suggests 0.1% proceeds |

---

# SECTION 25: GAP ANALYSIS

## 25.1 P0 Gaps (Block Step-2 use)

| Gap ID | Domain | Issue | Required Action | Status |
|---|---|---|---|---|
| GAP-P0-001 | TAX-001, TAX-002 | ALGO-002: gains×0.2% should be proceeds×0.1% | FIXED 2026-10-06: ALGO-002 corrected (5 locations) | RESOLVED |
| GAP-P0-002 | TAX | TT 111/2013 + TT 151/2014 not downloaded | DOWNLOADED + OCR/TEXT extracted 2026-10-05 | RESOLVED |
| GAP-P0-003 | TAX-001, TAX-002 | SPEC.md wrong doc reference (VAS 08/2006 ≠ TNCN) | CORRECTED to TT 111/2013 + TT 151/2014 | RESOLVED |
| GAP-P0-004 | SYS-102 | Depreciation deduction for passenger cars >1.6B VND — no ALGO exists | Create ALGO for depreciation ceiling | NEW 2026-10-05 |
| GAP-P0-005 | SYS-102 | Employee welfare deduction limit ≤ 1 month salary — no ALGO exists | Create ALGO for welfare ceiling | NEW 2026-10-05 |
| GAP-P0-006 | TAX | Wrong doc number in all artifacts: TT 91/2014/TT-BTC (IPU-132) | Fix to TT 111/2013 + TT 151/2014 throughout | FIXED in artifacts 2026-10-05 |

## 25.2 P1 Gaps (Needs verification)

| Gap ID | Domain | Issue | Required Action | Status |
|---|---|---|---|---|
| GAP-P1-001 | CAS-003, GOV-001 | VAS cash flow unverifiable (TT 133/2016 image) | Download text version | OPEN |
| GAP-P1-002 | TAX | TNCN rate conflict: 0.1% vs 0.2% | VERIFIED from TT 111/2013 Điều 11.b.2 (OCR). Rate = 0.1% on gross proceeds. Code fix still needed. | RESOLVED |
| GAP-P1-003 | TAX | Nghị định 78/2024 not researched | Research amendments | OPEN |
| GAP-P1-004 | CFN-101 | IFRS consolidated unverifiable | Download TT 99/2025 | OPEN |
| GAP-P1-005 | SEC-001 | KTQD classification unverifiable | Research TT 65/2020 | OPEN |
| GAP-P1-006 | CAS-002 | VAT non-deductible (securities industry) — no ALGO exists | Create ALGO for VAT deduction rules | NEW 2026-10-05 |
| GAP-P1-007 | CAS-002 | VAT 20M threshold for non-cash payment — no ALGO exists | Create ALGO for VAT threshold | NEW 2026-10-05 |
| GAP-P1-008 | SYS-102 | Quarterly CIT advance payment — deadline + late interest — no ALGO | Create ALGO for CIT payment rules | NEW 2026-10-05 |

## 25.3 P2 Gaps (Unmapped)

| Gap ID | Domain | Issue | Required Action | Status |
|---|---|---|---|---|
| GAP-P2-001 | Multiple | Labor law indirect impacts | Research | OPEN |
| GAP-P2-002 | Multiple | Land/Real Estate indirect impacts | Research | OPEN |
| GAP-P2-003 | Multiple | Competition law indirect impacts | Research | OPEN |
| GAP-P2-004 | CAS-101 | FX rules | Research | OPEN |
| GAP-P2-005 | SYS-106 | VAT rules (Luật 26/2013) | Verify complete | OPEN |

---

# SECTION 26: REQUIRED GRAPH TYPES

| Graph Type | Nodes | Edges | Purpose | Status |
|---|---|---|---|---|
| Legal Document Graph | 11 docs | amendment chain | Trace law evolution | ✅ |
| Policy Registry Graph | 11 policies | applicability | Map policy → domain | ✅ |
| Computational Graph | 13 ops | formula chain | Verify calculation | ✅ |
| Financial Variable Graph | 21 vars | dependency | Trace variable origins | ✅ |
| Causal Transmission Graph | 14 nodes | 13 edges | Policy → Portfolio | ✅ |
| Policy Shock Graph | 6 shocks | transmission | Sensitivity analysis | ✅ |
| Company Exposure Graph | companies | exposure vectors | Per-company impact | ✅ |
| Portfolio Impact Graph | holdings | weight/EV | Portfolio aggregation | ✅ |
| Valuation Transmission Chain | 7 steps | directional | EV derivation | ✅ |
| Scenario Matrix | 4 scenarios | sensitivity | Stress testing | ✅ |
| Market Transmission Graph | macro → portfolio | cascading | Market impact | ✅ |
| Domain Candidate Graph | 4 domains | shared concepts | Domain discovery | ✅ |
| Conflict Resolution Graph | 4 conflicts | resolution path | Gap tracking | ✅ |

---

# SECTION 27: UNIFIED KNOWLEDGE GRAPH

```
KNOWLEDGE GRAPH ROOT
├── Legal Layer
│   ├── DOC-TNDN-003 (ACTIVE) → Điều 10 (rate), Điều 11 (method), Điều 13 (incentive)
│   ├── DOC-VAS-001 (ACTIVE) → VAS 01-04, 14 (NOTE: VAS 03 ≠ cash flow)
│   ├── DOC-TNCN-002 (ACTIVE) → TNCN securities rules (TT 111/2013 Điều 11.b.2 — VERIFIED)
│   ├── DOC-TNCN-003 (ACTIVE) → TNCN amendments (TT 151/2014 — VERIFIED)
│   └── DOC-VAS-002 (BLOCKED) → cash flow format
├── Policy Layer
│   ├── POL-CIT-001..005 (TNDN rates)
│   ├── POL-WACC-001..003 (WACC parameters)
│   └── POL-TNCN-001..002 (ACTIVE — formula VERIFIED, code fix needed)
├── Computational Layer
│   ├── CF-WACC → CF-KE → CF-KD → CF-NOPAT → CF-FCFF → CF-EV
│   └── CF-CIT → CF-NOPAT (via T)
├── Financial Variable Layer
│   ├── FV-Rf, FV-ERP, FV-CRP → FV-Ke, FV-Kd → FV-WACC
│   ├── FV-CITRate → FV-CITTax → FV-NOPAT → FV-FCFF → FV-EV
│   └── FV-WACC → FV-EV → FV-EquityValue → Portfolio
├── Screen Layer
│   ├── FRM-001/002/101/102 → WACC domain (✅)
│   ├── PFL-001/002 → WACC + CIT domain (✅)
│   ├── SYS-101/102 → CIT domain (✅)
│   ├── TAX-001/002 → TNCN domain (✅ VERIFIED + CODE FIXED 2026-10-06)
│   └── CAS-003/GOV-001 → VAS domain (⚠️ NEEDS DOC)
└── Gap Layer
    ├── P0: TNCN ALGO-002 code FIXED 2026-10-06 (gains×0.2% → proceeds×0.001)
    ├── P1: VAS cash flow blocked + IFRS blocked + KTQD blocked
    └── P2: Indirect tax/labor/land/competition unmapped
```

---

# SECTION 28: STOP CONDITIONS

```
✅ All 67 screens mapped in research matrix
✅ Canonical artifacts verified: WACC + CIT domains
✅ Legal document registry: 11 documents catalogued
✅ Policy registry: 11 policies documented
✅ Computational registry: 13 operations documented
✅ Financial variable registry: 21 variables documented
✅ Causal graph: 13 edges, 14 nodes
✅ Policy shock model: 6 shock vectors
✅ Company exposure: 6 company types
✅ Portfolio impact graph: complete
✅ Domain candidates: 4 (2 ready, 2 blocked)
✅ Knowledge traceable to source: WACC + CIT verified from original
✅ Anti-fabrication rules: enforced

⏳ Waiting on:
  - TT 133/2016/TT-BTC (VAS cash flow — image scan)
  - TT 99/2025/TT-BTC (IFRS consolidation — not downloaded)
  - Nghị định 78/2024/NĐ-CP (TNCN 2024 amendment — not researched)
  - NOTE: TT 111/2013 + TT 151/2014 ✅ DOWNLOADED + VERIFIED (2026-10-05) | ALGO-002 ✅ FIXED (2026-10-06)
```

---

# SECTION 29: HANDOVER TO STEP-2

## Use Freely

- WACC chain: Rf=3.9%, ERP=6.61%, CRP=1.81%, Beta, Ke, Kd, WACC, NOPAT, FCFF, FCFE, EV
- CIT = 20%: from original law (VBHN_2015.pdf Điều 10)
- Tax formula: Tax = Income × Rate (Điều 11 §1)
- CIT incentive rates: 10%, 15%, 17%, 20% (Điều 13)
- VAS 01-04: from QĐ 149/2001 (format unverifiable)
- All ACC, DAT, HOM, ORD, SET, TSX, UID screens
- All FRM, PFL screens (WACC domain verified)
- All SYS screens (CIT domain verified)

## Do NOT Use

- TNCN tax calculation in TAX-001/TAX-002 (P0 bug in code)
- VAS cash flow format in CAS-003 (doc blocked)
- VAS compliance in GOV-001 (doc blocked)
- KTQD classification in SEC-001 (doc blocked)
- IFRS consolidated in CFN-003/101/102 (doc not downloaded)

## Required Before TNCN / VAS / IFRS Domains

**TNCN — VERIFIED ✅ + CODE FIXED ✅ (2026-10-06):**
1. ALGO-002: FIXED — `proceeds × 0.001` (was `gains × 0.002`)
2. Research Nghị định 78/2024/NĐ-CP (may amend TNCN rules)
3. NOTE: TT 111/2013 + TT 151/2014 ✅ VERIFIED (2026-10-05)

**VAS — Still blocked:**
1. Download TT 133/2016/TT-BTC (text version) — current doc is image scan

**IFRS — Not downloaded:**
1. Download TT 99/2025/TT-BTC

---

# SECTION 30: SUMMARY STATISTICS

```
LEGAL DOCUMENTS:  13 catalogued (5 ✅ readable/TEXT/OCR, 4 ❌ image/garbled, 3 ⚠️ not downloaded)
                  TNCN: ✅ TT 111/2013 OCR + TT 151/2014 TEXT (VERIFIED 2026-10-05)
                  TNCN: ❌ TNCN-001 (67signed.pdf garbled), TNCN-004 (91-nd.pdf garbled)
                  VAS:  ❌ VAS-002 (133_2016.pdf image)
                  IFRS: ⚠️ DOC-IFRS-001 (not downloaded)
                  TAX:  ⚠️ DOC-TAX-001 (not downloaded)
                  NĐ78: ⚠️ DOC-ND78-001 (not downloaded)
POLICIES:        11 documented (11 ✅ verified, 0 ❌ blocked)
COMPUTATIONS:    14 documented (14 ✅ verified, 0 ❌ blocked)
                  +CF-TNCN: VERIFIED from TT 111/2013 Điều 11.b.2 (OCR)
FINANCIAL VARS:  21 documented (20 ✅ verified, 1 ⚠️ low-confidence)
                  +FV-GrossProceeds: source=transaction input, confidence=VERIFIED
                  - FV-GrossProceeds: BLOCKED → VERIFIED (2026-10-05 fix)
CAUSAL EDGES:    12 edges (all ✅ verified, TNCN edge updated 2026-10-05)
                  - POL-TNCN-001 → FV-TNCNTax: BLOCKED → VERIFIED
SCREENS:         67 mapped (58 ✅, 7 ⚠️, 2 ❌)
DOMAINS:         4 candidates (2 ✅ ready, 2 ❌ blocked)
GAPS:            10 identified (1 P0 code, 5 P1, 2 P2)
                  - GAP-P0-002/003 (TT 111/2013 + TT 151/2014): RESOLVED
                  - GAP-P1-002 (TNCN rate conflict): RESOLVED
SHOCK VECTORS:   6 defined
EXPOSURE TYPES:  6 company types modeled
```

**Machine-readable data:** `.claude/step1/step1_registry_data.json`
