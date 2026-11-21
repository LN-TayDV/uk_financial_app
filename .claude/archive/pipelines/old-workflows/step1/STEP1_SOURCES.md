# STEP 1 — SOURCE REGISTRY
## Legal Documents + Evidence Files + Reference Data

**Created:** 2026-10-06
**Replacement for:** ALL stale research files in `step1/`

---

# §1. LEGAL DOCUMENT REGISTRY

## 1a. Tax Policy Documents

| Doc ID | Title | Type | Number | Effective | Status | Location |
|---|---|---|---|---|---|---|
| DOC-TNDN-001 | Luật TNDN | Luật | 14/2008/QH12 | 2009-01-01 | SUPERSEDED | knowledge/references/legal/ |
| DOC-TNDN-002 | Luật TNDN sửa đổi | Luật | 32/2014/QH13 | 2015-01-01 | ACTIVE | knowledge/references/legal/ |
| DOC-TNDN-003 | VBHN_2015.pdf (văn bản hợp nhất) | VBHN | VBHN_2015 | 2016-01-01 | **SOURCE USED** | knowledge/references/legal/VBHN_2015.pdf |
| DOC-TNCN-001 | Luật Thuế TNCN | Luật | 67/2014/QH13 | 2015-07-01 | ACTIVE | — |
| DOC-TNCN-002 | Nghị định 65/2013/NĐ-CP | NĐ | 65/2013/NĐ-CP | 2013-09-15 | ACTIVE | — |
| DOC-TNCN-003 | Thông tư 111/2013/TT-BTC | TT | 111/2013/TT-BTC | 2014-02-14 | **SOURCE USED** | knowledge/references/legal/tt-111_2013_TT-BTC.pdf |
| DOC-TNCN-004 | Thông tư 151/2014/TT-BTC | TT | 151/2014/TT-BTC | 2014-12-08 | **SOURCE USED** | knowledge/references/legal/tt-151_2014_TT-BTC.pdf |
| DOC-TNCN-005 | Nghị định 78/2024/NĐ-CP | NĐ | 78/2024/NĐ-CP | 2024-07 | ACTIVE | — |
| DOC-VAT-001 | Luật Thuế GTGT | Luật | 26/2013/QH13 | 2014-01-01 | ACTIVE | — |
| DOC-VAT-002 | Nghị định 91/2014/NĐ-CP | NĐ | 91/2014/NĐ-CP | 2014-08-01 | ACTIVE | knowledge/references/legal/ND91_2014.txt |

## 1b. Accounting Policy Documents

| Doc ID | Title | Type | Number | Effective | Status | Location |
|---|---|---|---|---|---|---|
| DOC-VAS-001 | QĐ 149/2001/QĐ-TTg | QĐ | 149/2001 | 2003-01-01 | ACTIVE (VAS 01-20) | knowledge/references/legal/ |
| DOC-VAS-002 | QĐ 234/2003/QĐ-TTg | QĐ | 234/2003 | 2004-01-01 | ACTIVE (VAS 21-29) | — |
| DOC-VAS-003 | Thông tư 133/2016/TT-BTC | TT | 133/2016/TT-BTC | 2017-01-01 | **EXTRACTED** (17,551 lines, 955KB parsed text) | knowledge/references/legal/tt-133_2016_TT-BTC_full.pdf + parsed_tt-133_2016.txt |
| DOC-VAS-004 | Thông tư 200/2014/TT-BTC | TT | 200/2014/TT-BTC | 2015-02-05 | SUPERSEDED | — |
| DOC-IFRS-001 | Thông tư 99/2025/TT-BTC (IFRS) | TT | 99/2025/TT-BTC | 2026-01-01 | **EXTRACTED** (74 pages, 130,970 chars) — Công báo 1563+1564/2025 | knowledge/references/legal/tt-99_2025_TT-BTC.pdf + parsed_tt-99_2025.txt |

---

# §2. POLICY → PARAMETER MAPPING

| Policy Doc | Article | Parameter | Value | Screen | Status |
|---|---|---|---|---|---|
| VBHN_2015 Điều 10 §1 | Standard CIT | CIT_RATE | 20% | FRM-002, CFN-101, SYS-101, HOM | ✅ VERIFIED |
| VBHN_2015 Điều 10 §3 | Resource/oil | CIT_RATE | 32-50% | — | ✅ VERIFIED |
| VBHN_2015 Điều 11 §1 | CIT formula | CIT_TAX | Income × Rate | FRM-002, SYS-101 | ✅ VERIFIED |
| VBHN_2015 Điều 13 §1 | KKT/KCNC | CIT_RATE | 10% | — | ✅ VERIFIED |
| VBHN_2015 Điều 13 §3a | Agriculture disadvantaged | CIT_RATE | 15% | — | ✅ VERIFIED |
| VBHN_2015 Điều 13 §3 | Disadvantaged area | CIT_RATE | 17% | — | ✅ VERIFIED |
| NĐ 91/2014 Điều 1 §4 | Employee welfare | WELFARE_MAX | ≤ 1 month avg salary/yr | SYS-102 | ✅ VERIFIED |
| NĐ 91/2014 Điều 1 §5 | Car depreciation | CAR_MAX | > 1.6B VND → NOT deductible | SYS-102 | ✅ VERIFIED |
| NĐ 91/2014 Điều 2 §2 | Cash payment threshold | VAT_THRESHOLD | ≥ 20M VND/lần | CAS-002, SYS-102 | ✅ VERIFIED |
| NĐ 91/2014 Điều 2 §3 | VAT non-deductible | VAT_EXCLUSIONS | > 1.6B car, TCTD, insurance, securities | CAS-002, SYS-102 | ✅ VERIFIED |
| NĐ 91/2014 Điều 26 §6 | TNDN advance payment | CIT_DUE_DAY | Day 30 of next quarter | SYS-102 | ✅ VERIFIED |
| TT 111/2013 Điều 11.b.2 | Securities TNCN | TNCN_RATE | 0.1% | TAX-001, TAX-002 | ✅ VERIFIED (OCR) |
| TT 111/2013 Điều 11.b.2 | Securities TNCN base | TNCN_BASE | Gross proceeds | TAX-001, TAX-002 | ✅ VERIFIED (OCR) |
| TT 111/2013 Điều 11.b.2 | Securities TNCN timing | TNCN_TIMING | Per transaction lot | TAX-001, TAX-002 | ✅ VERIFIED (OCR) |
| Luật 26/2013 | VAT standard rate | VAT_RATE | 10% | CAS-002, SYS-106 | ✅ VERIFIED |

---

# §3. DAMODARAN WORKBOOK INVENTORY

## Priority 1 — Deep Extraction (14 files, fully extracted)

| File | Path | Sheets | Formulas | Domain |
|---|---|---|---|---|
| wacccalc.xls | damodaran/ | 15 | ~8,199 cells | WACC engine, Country ERP |
| macrodur.xls | damodaran/ | 5 | ~9,255 cells | Duration regression |
| capstruo.xls | damodaran/ | 8 | ~3,000 cells | Optimal CS, Hamada |
| fcffginzu.xls | damodaran/ | 12 | ~3,000 cells | FCFF/FCFE/EVA, BS/Merton |
| fcffsimpleginzu.xls | damodaran/ | 6 | ~1,500 cells | Simplified FCFF |
| defaultspread.xlsx | damodaran/ | 3 | 100+ | Synthetic rating |
| defaultspread_durations.xlsx | damodaran/ | 2 | 100+ | Rating with duration |
| countryERPdata.xlsx | damodaran/ | 3 | 200+ | 154-country CRP |
| inddata.xlsx | damodaran/ | 2 | 200+ | 96-industry beta |
| finfirmcostofcapital.xlsx | damodaran/ | 6 | 300+ | Financial firm WACC |
| lbo.xlsx | damodaran/ | 12 | 500+ | LBO model |
| leaseadjwacc.xls | damodaran/ | 6 | 200+ | IFRS16→WACC bridge |
| optioncmdsheet.xlsx | damodaran/ | 4 | 100+ | Real options |
| flexval.xls | damodaran/ | 8 | 50+ | Flexible value (Real options) |

## Priority 2 — Name Ranges + Metadata Only

| File | Domain |
|---|---|
| fcfffullginzu.xls | FCFF full |
| capm.xls | CAPM |
| capmequityriskpremiums.xlsx | ERP |
| divval.xlsx | DDM |
| evatorade.xlsx | EVA |
| revpain.xlsx | Revenue recognition |
| betaquick.xls | Beta estimation |
| restructure.xlsx | Corporate restructuring |
| fin Leverage/finleverbeta.xlsx | Financial leverage |
| country default spreads/ctrydefault.xlsx | Country default spreads |
| country default spreads/ctrydefaultspread.xlsx | Country spreads |
| mertonmodel.xls | Merton default |
| default probability binomial.xlsx | Binomial default |
| epv.xlsx | EPV method |
| projectfin.xlsx | Project finance |
| buyout.xlsx | Buyout analysis |
| industry comps/indfincost.xlsx | Industry comps |
| riskfree rates/rf.xlsx | Risk-free rates |
| currency risk/currencydata.xlsx | Currency risk |
| natresources.xls | Natural resources |
| binomialtree.xls | Binomial option |
| capstructure.xlsx | Capital structure |
| leveredbeta.xls | Levered beta |
| bondrating.xlsx | Bond rating |
| dividend.xlsx | Dividends |
| multstage.xlsx | Multi-stage |
| growth.xlsx | Growth |
| smeval.xlsx | Small cap eval |

---

# §4. EXTRACTED EVIDENCE FILES

## 4a. TNCN chứng khoán — TT 111/2013 Điều 11.b.2

**File:** `knowledge/references/legal/tt-111_2013_TT-BTC.pdf` + `tt-151_2014_TT-BTC.pdf`
**OCR pages:** pp.64-65 (L2618-2624, L2686, L2690, L2702)

**Key provisions extracted:**
```
b.2) Thu nhập từ chứng khoán:
   - Căn cứ tính thuế: Giá chuyển nhượng chứng khoán
   - Thuế suất: 0,1% (0.001) trên giá chuyển nhượng
   - Tính từng lần chuyển nhượng
   - Trường hợp áp dụng thuế suất 20%: vẫn tính 0,1% trên giá chuyển nhượng

Ví dụ 12 (pp.69-70):
   Giao dịch 1: 2,000 cổ phiếu × 30,000 = 60,000,000
   Thuế TNCN = 60,000,000 × 0.1% = 60,000 VND

   Giao dịch 2: 7,000 cổ phiếu × 20,000 = 140,000,000
   Thuế TNCN = 140,000,000 × 0.1% = 140,000 VND
```

**Formula verified:** `TNCN = GrossProceeds × 0.001`
**Tax base:** Gross sale proceeds (NOT realized gain)
**Note:** Separate 5% rate for dividends/interest income (L2686)

## 4b. TNDN CIT — VBHN_2015.pdf Điều 10, 11, 13

**File:** `knowledge/references/legal/VBHN_2015.pdf`
**Extracted text:** VBHN về Luật TNDN (văn bản hợp nhất đến 2016)

**Điều 10 — Thuế suất:**
- §1: Thuế suất 20% (2009-2015: 22% → 2016+: 20% auto)
- §2: Doanh nghiệp nhỏ và vừa (doanh thu ≤ 20 tỷ/năm): vẫn 20%
- §3: Tài nguyên, dầu khí: 32-50%

**Điều 11 — Căn cứ tính thuế:**
- §1: Thu nhập tính thuế = Doanh thu − Chi phí được trừ + Thu nhập khác

**Điều 13 — Ưu đãi:**
- §1: Khu kinh tế/Khu công nghệ cao/công nghệ cao: 10% (15 năm)
- §3: Địa bàn có điều kiện kinh tế-xã hội khó khăn: 17%
- §3a: Nông nghiệp tại địa bàn khó khăn: 15%

## 4c. Nghị định 91/2014/NĐ-CP — TNDN/VAT/Phúc lợi

**File:** `knowledge/references/legal/ND91_2014.txt`

**Điều 1 — Chi phí được trừ:**
- §4: Chi phúc lợi NLĐ ≤ 1 tháng lương BQ thực tế/năm
- §5: Ô tô con ≤9 chỗ: phần ứng với giá > 1.6 tỷ → KHÔNG được trừ

**Điều 2 — Hóa đơn:**
- §2: Ngưỡng thanh toán không tiền mặt: ≥ 20 triệu đồng
- §3: VAT đầu vào không được khấu trừ cho ô tô >1.6B, TCTD, bảo hiểm, chứng khoán, y tế, đào tạo, tàu bay dân dụng, du thuyền

**Điều 26 — Tạm nộp:**
- §6: Tạm nộp TNDN quý: chậm nhất ngày 30 quý tiếp theo

## 4d. VAS — TT 133/2016/TT-BTC (DN nhỏ và vừa)

**Source:** `parsed_tt-133_2016.txt` (17,551 lines, 955KB)
**Effective:** 2017-01-01 (cho DN nhỏ và vừa; DN lớn dùng TT 200/2014)
**Scope:** 57 Điều, 3 bộ biểu mẫu BCTC

### Báo cáo tài chính (3 bộ)

| Bộ | Mẫu | Áp dụng |
|---|---|---|
| BCTC DN nhỏ và vừa | B01a-DNN, B02a-DNN, B03-DNN | DN quy mô nhỏ/vừa |
| BCTC DN nhỏ (không liên tục) | B01-DNNKLT, B02-DNNKLT | DN không đáp ứng GLĐL |
| Bảng CĐKT cho thuế | F01-DNN | Nộp cơ quan thuế |

### Báo cáo Lưu chuyển tiền tệ (B03-DNN)
Hai phương pháp: **trực tiếp** (dòng 7932) và **gián tiếp** (dòng 7990).

**Trực tiếp (Mã số):**
```
01: Tiền thu từ bán hàng, cung cấp dịch vụ
02: Tiền chi trả cho người cung cấp
03: Tiền chi trả cho người lao động
04: Tiền lãi vay đã trả
05: Thuế TNDN đã nộp
20: Lưu chuyển tiền thuần từ HĐKD
21-25: Dòng tiền từ HĐĐT
31-35: Dòng tiền từ HĐTC
50: Lưu chuyển tiền thuần trong kỳ (50 = 20 + 30 + 40)
60: Tiền và tương đương tiền đầu kỳ
70: Tiền cuối kỳ (70 = 50 + 60 + 61)
```

**Gián tiếp (điều chỉnh):**
```
01: Lợi nhuận trước thuế
02: Điều chỉnh:
    03: Khấu hao TSCĐ và BĐSĐT
    04: Các khoản dự phòng
    05: Lãi/lỗ chênh lệch tỷ giá
    06: Lãi/lỗ từ HĐĐT
    07: Chi phí lãi vay
09: Lợi nhuận từ HĐKD trước thay đổi VLĐ
10-18: Thay đổi VLĐ (trừ 15=lãi vay, 16=thuế)
```

### Tài khoản 121 — Chứng khoán kinh doanh (Điều 14)
```
Nguyên tắc: Giá gốc (FIFO hoặc bình quân gia quyền)
Giá gốc = Giá mua + Chi phí mua (môi giới, thuế, phí NH)
Dự phòng: Cuối năm nếu giá thị trường < giá gốc
Thanh lý: Lãi/lỗ → doanh thu/chi phí tài chính
Định giá: Niêm yết = giá đóng cửa; UPCOM = giá UPCOM; chưa NY = thỏa thuận
```

### Tài sản cố định (Điều 30-31)
```
Tiêu chuẩn ghi nhận TSCĐ:
  (1) Chắc chắn thu được lợi ích kinh tế
  (2) Nguyên giá xác định tin cậy
  (3) Thời gian sử dụng ≥ 1 năm
  (4) Giá trị theo quy định hiện hành
Nguyên giá = Giá mua (trừ CKTM, giảm giá) + Thuế không hoàn lại + Chi phí liên quan
Lưu ý: Chi phí lãi vay cho TSCĐ hoàn thiện → KHÔNG vốn hóa
TSCĐ thuê tài chính: Ghi nhận như tài sản thuộc quyền sở hữu
```
Các loại TSCĐ: Hữu hình (Điều 31), Vô hình, Thuê tài chính (Điều 31.1.2.c)

### Hàng tồn kho (Điều 22)
```
Nguyên tắc: Giá gốc (không vượt giá trị thuần có thể thực hiện)
Phương pháp tính giá: Bình quân gia quyền / Nhập trước xuất trước / Thực tế đích danh
Dự phòng: Giảm giá HTK nếu giá thị trường < giá gốc
```

### Nguồn vốn chủ sở hữu (Điều 50-55)
```
TK 411: Vốn đầu tư của chủ sở hữu
TK 413: Chênh lệch tỷ giá hối đoái
TK 421: Lợi nhuận sau thuế chưa phân phối
```

### VAS ≠ IFRS Gap (cập nhật 2026-10-06)
TT 133/2016 = chế độ kế toán đơn giản hóa cho DN nhỏ/vừa (effective 2017).
TT 99/2025 = chế độ kế toán cho TẤT CẢ doanh nghiệp (effective 2026, thay TT 200/2014).
CFS templates cho B03-DN: dùng TT 133/2016 B03-DNN (đã extract).
IFRS consolidation methodology: deferred to "pháp luật về Báo cáo tài chính hợp nhất" (Điều 16 §3).

---

# §5b. TT 99/2025/TT-BTC — IFRS Consolidation Framework

**Source:** `parsed_tt-99_2025.txt` (74 pages, 130,970 chars)
**Effective:** 2026-01-01 — replaces TT 200/2014/TT-BTC

### Báo cáo tài chính (4 mẫu, Điều 17)
| Mẫu | Tên | Áp dụng |
|---|---|---|
| B01-DN | Báo cáo tình hình tài chính | DN đáp ứng giả định hoạt động liên tục |
| B02-DN | Báo cáo kết quả HĐKD | DN đáp ứng giả định hoạt động liên tục |
| B03-DN | Báo cáo lưu chuyển tiền tệ | DN đáp ứng giả định hoạt động liên tục |
| B09-DN | Bản thuyết minh BCTC | DN đáp ứng giả định hoạt động liên tục |
| B01-DNKLT | Phiên bản không liên tục | DN không đáp ứng giả định hoạt động liên tục |
| B01a/01b-DN | Giữa niên độ | DN lập BCTC giữa niên độ |

### Consolidated FS (Điều 16 §3)
Việc lập, trình bày BCTC hợp nhất năm và giữa niên độ → "theo quy định của pháp luật về Báo cáo tài chính hợp nhất" (NOT in TT 99/2025 itself).

### M&A / Hợp nhất kinh doanh (Điều 23)
- Common control (dưới sự kiểm soát chung): ghi nhận theo **giá trị ghi sổ** (book value method)
- Non-common control: phương pháp **mua** (purchase method) — theo VAS 11 (Chuẩn mực kế toán số 11)
- Goodwill/badwill: theo VAS 11
- Amortization of goodwill: ≤ 10 năm, đường thẳng hoặc phương pháp hợp lý hơn (Điều 23 a4)

### Non-continuing operation valuation (Điều 983-1015)
- HTK = lower of cost / NRV (giá gốc / giá trị thuần có thể thực hiện)
- TSCĐ = lower of carrying amount / recoverable amount
- Trading securities = fair value
- Provisions for receivables = expected credit loss

### Gaps (TT 99/2025 alone cannot fully answer)
1. CFS line item codes: Phụ lục IV không có trong text đã extract → dùng TT 133/2016 B03-DNN
2. Consolidation thresholds (% ownership): NOT in TT 99/2025 → deferred to separate legislation
3. VAS 25 (equivalent to IFRS 10): reference only, deferred to VAS framework

---

# §5. REFERENCE DATA FILES

| Dataset | File | Size | Entries | Used By |
|---|---|---|---|---|
| Synthetic Rating Tables | `reference_data_damodaran.json` | 60 rows | 4 types × 15 bands | `native/leverage.py` |
| Country CRP | `reference_data_damodaran.json` | 154 countries | Vietnam 4.2% | `uk.fn/` |
| Industry Beta (β_U) | `reference_data_damodaran.json` | 96 industries | lookup | `uk.fn/` |
| Damodaran WACC | `capstru.xlsx` | 8 sheets | Rf=3.9%!B37, ERP=6.61%!B38, CRP=1.81%!B39 | ANL, PFL, CFN, FRM |

---

**Replacement for:** `step1_registry_data.json` (data extracted here), all stale policy files
**Next:** `STEP1_COMPUTATION.json` for all numeric parameters
