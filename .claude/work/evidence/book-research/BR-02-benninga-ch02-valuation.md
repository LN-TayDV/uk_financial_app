# BR-02 — Chapter Evidence: Financial Modeling Ch2 Corporate Valuation Overview (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 2 — Corporate Valuation Overview
**Mục:** 2.1 Overview → 2.8 Free Cash Flows Based on Pro Forma Financial Statements
**Số trang gốc (in sách):** 53–69 (đã xác minh trực tiếp từ nội dung trang in)
**Trang PDF vật lý tương ứng:** 53–69 (chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch2 (trang in 53–69) đã trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Corporate Valuation — Định giá doanh nghiệp:** có thể quy chiếu tới (1) Enterprise value (giá trị hoạt động sản xuất kinh doanh cốt lõi), (2) Equity (giá trị cổ phần), (3) Debt (giá trị nợ — phụ thuộc giá trị công ty khi nợ rủi ro), (4) Other (warrant, options, ESOP).
- **Enterprise Value (EV):** giá trị các hoạt động kinh doanh cốt lõi của firma; là cơ sở của hầu hết mô hình định giá. EV = giá trị tài sản vận hành (working capital, fixed assets, goodwill...).
- **Bốn phương pháp tính EV (§2.2):**
  1. **Accounting approach:** sắp xếp lại balance sheet để mọi mục vận hành ở vế trái, mọi mục tài chính ở vế phải.
  2. **Efficient markets approach:** định giá lại (mark-to-market) các mục trên EV balance sheet theo giá trị thị trường (thay book value equity bằng market value equity...).
  3. **DCF approach:** EV = PV các FCF tương lai chiết khấu theo WACC.
  4. Hai hiện thực của DCF: (a) từ CSCF (Ch4), (b) từ pro forma financial statements (Ch5–6).
- **Free Cash Flow (FCF):** dòng tiền tạo ra bởi hoạt động kinh doanh của firma, KHÔNG tính đến cách tài trợ. Hai định nghĩa tương đương (income statement vs EBIT).
- **Net working capital (ΔNWC):** ΔCA − ΔCL (thay đổi tài sản ngắn hạn vận hành trừ thay đổi nợ ngắn hạn vận hành).
- **Terminal value:** PV tại năm N của các dòng tiền t > N tăng trưởng theo LTg.

---

## 2. Công thức và ý nghĩa từng biến

**Enterprise Value (DCF top-down, §2.5):**
```
EV = Σ_{t=1..∞} FCFt / (1 + WACC)^t
```
- `FCFt`: free cash flow kỳ vọng tại t (dòng tiền tới firm từ tài sản)
- `WACC`: chi phí vốn trung bình (tỷ lệ chiết khấu điều chỉnh rủi ro phù hợp rủi ro FCF)

**EV với hữu hạn kỳ dự báo + mid-year convention (§2.5):**
```
EV = [ Σ_{t=1..N} FCFt/(1+WACC)^t + TerminalValue/(1+WACC)^N ] × (1+WACC)^0.5
```
- Mid-year: giả định dòng tiền xảy ra giữa năm → nhân (1+WACC)^0.5; Excel: `=NPV(...)*(1+WACC)^0.5`.

**Free Cash Flow — Based on Income Statement (§2.5):**
```
FCF = Profit after taxes
    + Depreciation & non-cash expenses
    − Increase in operating current assets
    + Increase in operating current liabilities
    − Increase in fixed assets at cost (CAPEX)
    + After-tax interest payments (net)
```

**Free Cash Flow — Based on EBIT (§2.5):**
```
FCF = EBIT
    + Depreciation & non-cash
    − Increase in Operating Current Assets
    + Increase in Operating Current Liabilities   (= ΔNWC gộp)
    − Increase in fixed assets at cost (CAPEX)
```

**Net financial debt (§2.3):**
```
Net debt = Total financial debt − Liquid assets (cash + marketable securities)
```

**Enterprise value balance sheet (§2.3):**
```
EV (vế trái) = Net working capital + Fixed assets + Goodwill
EV (vế phải) = Net debt + Pension liabilities + Preferred stock + Minority interest + Equity
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: tiền tệ; WACC/growth theo %.
- Quy ước dấu FCF: dòng tiền vào (+), dòng tiền ra (−); CAPEX và tăng current assets là cash drain (−).
- Định nghĩa current assets/liabilities cho FCF **loại trừ** mục tài chính (cash, marketable securities, short-term debt, current portion long-term debt).
- FCF trung hòa ảnh hưởng lãi: cộng lại after-tax cost of interest trên nợ, trừ after-tax interest trên cash.
- Giả định mid-year: dòng tiền doanh nghiệp xảy ra rải đều trong năm → chiết khấu giữa năm.
- DCF cần 2 giả định bổ sung: số kỳ dự báo hữu hạn N, và terminal growth LTg.
- Điều kiện terminal value hội tụ: WACC > LTg (nếu không → "nmf"/undefined).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Accounting EV (XYZ Corp, §2.3, trang 55–56):** tách mục vận hành/tài chính; chuyển current assets vận hành sang trái, gộp nợ; trừ liquid assets khỏi financial debt → net debt; vế trái = EV = 5,750 (Net working capital 1,950 + Fixed assets 1,000 + Goodwill 500... ví dụ XYZ ra EV 5,750).
- **Efficient markets EV (Caterpillar, §2.4, trang 59):** revalue vế phải theo market value (equity = market cap 56,599,878; EV = 102,719,878); revalue vế trái bằng cách điều chỉnh long-term assets.
- **DCF top-down (§2.5, trang 60–62):** EV = PV(FCF) chiết khấu WACC; FCF định nghĩa theo income statement hoặc EBIT; hai cách dự báo FCF (CSCF Ch4, pro forma Ch5–6).
- **CSCF procedure (§2.6, trang 63–64):** (1) chấp nhận operating cash flows; (2) xem kỹ investment cash flows, giữ mục vận hành, loại mục đầu tư tài chính; (3) bỏ qua financing cash flows; (4) loại mục một lần (one-time); (5) cộng lại net interest paid.
- **ABC Corp CSCF (§2.7, trang 64–65):** 5 năm CSCF (2008–2012); operating/investing/financing; ví dụ net cash operating 2012 = 616,505.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 55–56: bảng "XYZ CORP BALANCE SHEET" và "XYZ ENTERPRISE VALUE BALANCE SHEET" (EV = 5,750 hai vế).
- Trang 57–59: bảng "CATERPILLAR CORP., BALANCE SHEET 31 December 2011" và EV balance sheet market-valued (EV = 102,719,878; market cap = 56,599,878; net financial debt = 16,158,000).
- Trang 61–62: bảng định nghĩa FCF (income statement vs EBIT) — 6 thành phần.
- Trang 64–65: bảng "ABC CORPORATION Consolidated Statement of Cash Flows 2008-2012" (operating/investing/financing).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Accounting approach: "most academics sneer at this approach" — chỉ là điểm khởi đầu tư duy, không dùng để định giá thực.
- Efficient markets: giá thị trường thay đổi mạnh theo thời gian; EMH chỉ nói không thể dự đoán giá vượt thông tin hiện có.
- DCF: kết quả nhạy với giả định FCF growth (STg, LTg) và WACC; terminal value chỉ hợp lệ khi WACC > LTg (phải guard bằng IF → "nmf").
- FCF: phải loại mục tài chính khỏi current assets/liabilities; nếu không sẽ double-count financing.
- One-time items phải loại để FCF forward-looking.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 2 "Corporate Valuation Overview", §2.1–2.2, trang 53–54: bốn cách tính EV (accounting, efficient markets, DCF ×2); định nghĩa EV là giá trị hoạt động cốt lõi.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 2, §2.3, trang 54–57: accounting EV; bảng XYZ Corp balance sheet → EV balance sheet (EV=5,750); net debt = financial debt − liquid assets.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 2, §2.4, trang 58–60: efficient markets approach; Caterpillar EV balance sheet revalued (EV=102,719,878, market cap=56,599,878); EMH caveat (footnote 3).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 2, §2.5, trang 60–63: DCF top-down `EV = Σ FCFt/(1+WACC)^t`; mid-year `(1+WACC)^0.5`; định nghĩa FCF (income statement & EBIT).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 2, §2.6–2.8, trang 63–69: FCF từ CSCF (procedure 5 bước); ABC Corp CSCF 2008–2012; giới thiệu pro forma (Ch5–6).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 53–54 | Định giá doanh nghiệp, 4 phương pháp EV | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 54–57 | Accounting EV, XYZ Corp, net debt | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 58–60 | Efficient markets EV, Caterpillar, EMH | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 60–63 | DCF top-down, mid-year, FCF (IS & EBIT) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 63–69 | FCF từ CSCF, ABC Corp, pro forma intro | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch02-EV-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 2 | 2.1–2.2 | 53–54 | Định giá doanh nghiệp (EV/Equity/Debt), 4 phương pháp EV | DIRECTLY_VERIFIED | Corporate valuation (CFN) | none-yet | `BR-02-benninga-ch02-valuation.md` |
| BR-02-benninga-ch02-Accounting-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 2 | 2.3–2.4 | 54–60 | Accounting EV (XYZ), efficient markets EV (Caterpillar), net debt = fin debt − liquid assets | DIRECTLY_VERIFIED | EV balance sheet (CFN/CAS) | none-yet | `BR-02-benninga-ch02-valuation.md` |
| BR-02-benninga-ch02-DCF-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 2 | 2.5 | 60–63 | DCF `EV=ΣFCFt/(1+WACC)^t`, mid-year, FCF (IS & EBIT) 6 thành phần | DIRECTLY_VERIFIED | DCF/FCF (CFN), Cash flow (CAS) | none-yet | `BR-02-benninga-ch02-valuation.md` |
| BR-02-benninga-ch02-CSCF-004 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 2 | 2.6–2.8 | 63–69 | FCF từ CSCF (5 bước), ABC Corp CSCF, pro forma intro | DIRECTLY_VERIFIED | CSCF→FCF (CAS/CFN) | none-yet | `BR-02-benninga-ch02-valuation.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch2 Corporate Valuation Overview / §2.1–2.8
- Trang in cuối đã xử lý: **69**
- Trang dừng: 69 (toàn bộ Ch2 nội dung 53–69 đã xử lý; Ch3 WACC đã làm ở BR-02-benninga-ch03)
- Next session resume: Ch4 Valuation Based on CSCF (đã làm ở BR-02-benninga-ch04) hoặc Ch5 Pro Forma.