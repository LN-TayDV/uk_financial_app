# BR-02 — Chapter Evidence: Financial Modeling Ch4 Valuation Based on the Consolidated Statement of Cash Flows (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 4 — Valuation Based on the Consolidated Statement of Cash Flows
**Mục:** 4.1 Overview → 4.4 Merck: Reverse Engineering the Market Value
**Số trang gốc (in sách):** 117–125 (đã xác minh trực tiếp từ nội dung trang in)
**Trang PDF vật lý tương ứng:** ~148–156 (chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch4 (trang in 117–125) đã trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Valuation template 4 tham số:** định giá DCF chỉ phụ thuộc 4 tham số: current FCF, short-term FCF growth rate (STg, năm 1–5), long-term FCF growth rate (LTg, năm 6+), WACC.
- **Free Cash Flow (FCF):** dòng tiền tạo ra bởi kinh doanh, KHÔNG tính cách tài trợ — "best measure of the cash produced by a business".
- **Terminal Value:** PV tại năm 5 của dòng tiền t > 5 tăng trưởng theo LTg; `= FCF5*(1+LTg)/(WACC−LTg)`, chỉ hợp lệ khi WACC > LTg.
- **Mid-Year Discounting:** giả định dòng tiền năm t xảy ra giữa năm → chiết khấu mũ (t−0.5); Excel: nhân (1+WACC)^0.5.
- **Reverse engineering:** dùng template để trích xuất kỳ vọng tăng trưởng/WACC ngầm định trong giá thị trường hiện hành.

---

## 2. Công thức và ý nghĩa từng biến

**Enterprise Value (hai giai đoạn STg/LTg, trang 120):**
```
EV = Σ_{t=1..5} FCF0(1+STg)^t / (1+WACC)^t  +  [FCF5(1+LTg)/(WACC−LTg)] / (1+WACC)^5
```
- `FCF0`: current free cash flow
- `STg`: short-term growth (năm 1–5)
- `LTg`: long-term growth (năm 6+)
- `WACC`: chiết khấu; terminal value chỉ hợp lệ nếu WACC > LTg

**Terminal Value (trang 120):**
```
Terminal value = FCF5*(1+LTg)/(WACC−LTg),   if WACC > LTg;  undefined otherwise
```

**EV với mid-year (trang 120–121, dạng dùng trong sách):**
```
EV = [ Σ_{t=1..5} FCFt/(1+WACC)^t + FCF5(1+LTg)/((1+WACC)^5 (WACC−LTg)) ] × (1+WACC)^0.5
```
- Excel: `=NPV(B5, C10:G10)*(1+B5)^0.5`

**Equity value & per share (template, trang 118/123):**
```
Equity value = Enterprise value + initial cash − financial liabilities
Per share    = Equity value / shares outstanding
```

**FCF definition (trang 119, nhắc lại từ Ch2):**
```
FCF = Profit after taxes + Depreciation − ΔOperating current assets + ΔOperating current liabilities − ΔFixed assets (CAPEX) + After-tax net interest
```
- Loại trừ financing items (cash, debt) khỏi current assets/liabilities.

**After-tax net interest add-back (trang 122):**
```
After-tax net interest = (1 − tax rate) × Interest paid
```
- Excel: `=(1-F37)*F35`.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: tiền tệ; STg/LTg/WACC theo %.
- Quy ước dấu: CAPEX, tăng current assets là (−); tăng current liabilities, depreciation, after-tax interest là (+).
- Loại trừ mục tài chính (cash, marketable securities, short-term debt, current portion LTD) khỏi FCF.
- Giả định: STg cho năm 1–5, LTg cho năm 6+; dòng tiền giữa năm (mid-year).
- **Điều kiện bắt buộc:** WACC > LTg để terminal value hợp lệ; template dùng `=IF(B5>B4, ..., "nmf")` để guard.
- Cần 3 tham số ước lượng: STg, LTg, WACC (chọn bằng phân tích + trực giác).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Basic template (trang 118):** FCF=1000, STg=8%, LTg=5%, WACC=11% → EV=20,933 (`=NPV(B5,C10:G10)*(1+B5)^0.5`); +cash 2000 −debt 10000 → equity 12,933; /1000 shares = 12.93/share.
- **ABC Corp (trang 121–123):** CSCF 2008–2012 → FCF; loại financing, giữ operating + operational investing, cộng after-tax interest; FCF 2012 = 593,276. Template: STg=8%, LTg=5%, WACC=10.70% → EV=22,209,831; +cash 73,697 −liabilities 1,379,106 → equity 20,904,422; /1M shares = 20.90/share. Data table share value vs LTg × WACC (guard "nmf" khi WACC≤LTg).
- **Merck reverse engineering (trang 124–125):** FCF 2011 = 10,346M, WACC=5.66% (Ch3), STg=3%, LTg=3% → model share $134.59 vs actual $37.70 → thị trường ngầm định LTg ÂM. Data table xác nhận: market imputes negative long-term growth.
- **Adjustment procedure (trang 122):** (1) chấp nhận operating; (2) bỏ financing; (3) xem kỹ investing (loại financial, giữ operational); (4) cộng after-tax interest.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 118: bảng "BASIC CASH FLOW VALUATION TEMPLATE" (EV=20,933, equity=12,933, 12.93/share).
- Trang 119: bảng định nghĩa FCF (6 thành phần).
- Trang 121–122: bảng ABC Corp CSCF → FCF (FCF 2012=593,276; after-tax interest `=(1-F37)*F35`).
- Trang 123: bảng "ABC CORP. VALUATION" (EV=22,209,831, equity=20,904,422, 20.90/share) + data table share vs LT growth × WACC (guard `=IF(B5>B4,B16,"nmf")`).
- Trang 124: bảng "MERCK CASH FLOW VALUATION TEMPLATE" (model $134.59 vs actual $37.70).
- Trang 125: data table Merck share price vs LTg × WACC (STg=6% và 3%) — highlight ±20% market price; kết luận LTg ngầm định âm.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Terminal value chỉ hợp lệ khi WACC > LTg; nếu không → "nmf" (not meaningful).
- Kết quả cực nhạy với STg, LTg, WACC → cần data table/phân tích nhạy cảm.
- FCF phải loại mục tài chính và one-time items; nếu không → sai lệch.
- Reverse engineering cho thấy mô hình DCF nhạy: Merck model $134.59 vs market $37.70 → thị trường ngầm định LTg âm; không nên coi model value là "đúng" tuyệt đối.
- CSCF→FCF đòi hỏi điều chỉnh (financing adjustments, accounting vagaries, non-forward-looking items) — bỏ qua sẽ sai.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 4 "Valuation Based on the Consolidated Statement of Cash Flows", §4.1, trang 117–118: 4 tham số template (FCF, STg, LTg, WACC); basic template EV=20,933, equity=12,933, 12.93/share; `=NPV(B5,C10:G10)*(1+B5)^0.5`.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 4, §4.2, trang 119–121: định nghĩa FCF; terminal value `FCF5*(1+LTg)/(WACC−LTg)` if WACC>LTg; mid-year discounting ×(1+WACC)^0.5.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 4, §4.3, trang 121–123: ABC Corp CSCF→FCF (FCF 2012=593,276); after-tax interest `=(1-F37)*F35`; ABC valuation EV=22,209,831, 20.90/share; data table guard `=IF(B5>B4,B16,"nmf")`.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 4, §4.4, trang 124–125: Merck reverse engineering FCF=10,346M, WACC=5.66%, model $134.59 vs actual $37.70 → market imputes negative LTg; data tables STg=6%/3%.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 4, §4.5, trang 125: summary — kỹ thuật định giá đơn giản 4 tham số, cho phép reverse engineer kỳ vọng thị trường.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 117–118 | Template 4 tham số, basic EV example | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 119–121 | FCF definition, terminal value, mid-year | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 121–123 | ABC Corp CSCF→FCF, valuation, data table | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 124–125 | Merck reverse engineering | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch04-Template-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 4 | 4.1–4.2 | 117–121 | Template 4 tham số, FCF definition, terminal value `FCF5(1+LTg)/(WACC−LTg)` if WACC>LTg, mid-year ×(1+WACC)^0.5 | DIRECTLY_VERIFIED | DCF valuation (CFN), Terminal value (CFN) | none-yet | `BR-02-benninga-ch04-cscf.md` |
| BR-02-benninga-ch04-ABC-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 4 | 4.3 | 121–123 | ABC Corp CSCF→FCF (593,276), after-tax interest `=(1-F37)*F35`, EV=22,209,831, 20.90/share, data table guard "nmf" | DIRECTLY_VERIFIED | CSCF→FCF (CAS/CFN) | none-yet | `BR-02-benninga-ch04-cscf.md` |
| BR-02-benninga-ch04-Merck-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 4 | 4.4 | 124–125 | Merck reverse engineering FCF=10,346M WACC=5.66% model $134.59 vs $37.70 → market LTg âm | DIRECTLY_VERIFIED | Reverse-engineering / sensitivity (CFN/ANL) | none-yet | `BR-02-benninga-ch04-cscf.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch4 Valuation Based on CSCF / §4.1–4.5
- Trang in cuối đã xử lý: **125**
- Trang dừng: 125 (toàn bộ Ch4 nội dung 117–125 đã xử lý; Ch5 Pro Forma bắt đầu p127 đã đọc phần đầu, dành cho batch sau)
- Next session resume: Ch5 Pro Forma Financial Statement Modeling (p127–157) hoặc Ch11–14 (options) theo kế hoạch.