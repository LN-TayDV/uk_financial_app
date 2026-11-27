# BR-02 — Chapter Evidence: Financial Modeling Ch6 Building a Pro Forma Model — The Case of Caterpillar (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 6 — Building a Pro Forma Model: The Case of Caterpillar
**Mục:** 6.1 Overview → 6.5 Using the Model to Value Caterpillar
**Số trang gốc (in sách):** 161–178 (đã xác minh trực tiếp từ nội dung trang in)
**Trang PDF vật lý tương ứng:** ~196–210 (chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch6 (trang in 161–178) đã trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Pro forma case study:** áp dụng kỹ thuật pro forma (Ch5) để xây mô hình tài chính cho Caterpillar (CAT) — nhà sản xuất thiết bị đào đất quy mô lớn.
- **Sales-driven pro forma với dữ liệu thực:** fit báo cáo tài chính CAT 2007–2011 vào format Ch5; đòi hỏi hiểu business + kỹ năng mô hình + "financial deviousness".
- **Regression-based cost ratio:** dùng hồi quy để ước lượng quan hệ chi phí/doanh số (thay vì % cố định) — "We use this regression in our pro forma model for Caterpillar."
- **WACC từ Ch3:** WACC của CAT = 10.84% (tính ở Ch3), dùng làm chiết khấu.
- **Equity value per share & over/undervaluation:** so sánh share value model vs market price → kết luận CAT overvalued.

---

## 2. Công thức và ý nghĩa từng biến

**Enterprise Value (mid-year, trang 177):**
```
Enterprise value = NPV(WACC, FCFs+terminal) × (1+WACC)^0.5
```
- Spreadsheet: `=NPV(B70,C76:G76)*(1+B70)^0.5` (B70=WACC).

**Terminal Value (trang 177):**
```
Terminal value = FCF5*(1+LTg)/(WACC−LTg)
```
- Spreadsheet: `=G74*(1+B71)/(B70-B71)` (B70=WACC, B71=LTg).

**Equity value & share value (trang 177):**
```
Asset value       = Enterprise value + initial cash
Imputed equity    = Asset value − year 0 debt
Share value       = Imputed equity / shares outstanding × 1,000,000
```
- Spreadsheet: asset `=B78+B79`; equity `=B80+B81`; share `=B82/B83*1000000`.

**Effective tax rate (tax loss carryforward, Ch5 §5.12 liên quan):**
```
taxable profit taxed = MAX(profit − accumulated tax loss, 0)
effective tax rate   = tax / profit
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: triệu USD (CAT financials); WACC/LTg theo %; share value USD.
- WACC = 10.84% (từ Ch3); LTg = 9% (giả định); sales-driven với cost ratios từ hồi quy.
- Điều kiện terminal value: WACC > LTg (10.84% > 9% ✓); nếu WACC ≤ LTg → blank/"nmf".
- Quy ước: CAPEX, ΔCA âm; depreciation, ΔCL, after-tax interest dương.
- Debt year 0 = 49,604 (CAT); shares = 647,533,344.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Financial statements 2007–2011 (trang 162–165):** CAT P&L, balance sheet, CSCF 5 năm (sales 44,958→51,324→32,396...; total assets ~52,695...).
- **Regression (trang ~172):** ước lượng cost ratio từ dữ liệu lịch sử, dùng trong pro forma.
- **Pro forma model (trang 172–176, §6.4):** sales-driven; FCF 2012–2016 = 861/2,797/2,544/2,220/1,814 (FCF 2016 `=G67`).
- **Valuation (trang 177, §6.5):** WACC=10.84%, LTg=9% → terminal value 2016 = 107,487; EV = 75,515 (`=NPV(B70,C76:G76)*(1+B70)^0.5`); +cash 3,057 −debt 49,604 → equity 28,968; /647.5M shares = $44.74 vs market $90.60 → CAT overvalued.
- **Data table (trang 177–178):** share value vs LTg × WACC; blank khi WACC < LTg; highlight > market 90.60; một số tổ hợp equity âm (debt > equity value).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 162–165: CAT P&L, balance sheet, CSCF 2007–2011.
- Trang ~172: scatter/regression cost ratio.
- Trang 172–176: pro forma model CAT (income statement, balance sheet, FCF).
- Trang 177: bảng "Using the Model to Value Caterpillar" (WACC 10.84%, LTg 9%, terminal 107,487, EV 75,515, equity 28,968, share $44.74, market $90.60).
- Trang 177–178: data table share value vs LTg × WACC (guard `=IF(B70>B71,B84,"")`).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Kết quả cực nhạy với WACC và LTg; terminal value chỉ hợp lệ khi WACC > LTg.
- Một số tổ hợp (WACC ≈ LTg) → equity âm (debt > equity value) → vô nghĩa.
- Pro forma "irritating and complicated but not difficult" — nhiều giả định, mọi thứ liên quan nhau; rủi ro sai nếu cost ratios không hợp lý.
- Model CAT overvalued ($44.74 vs $90.60) chỉ đúng trong khung giả định; không phải kết luận đầu tư tuyệt đối.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 6 "Building a Pro Forma Model: The Case of Caterpillar", §6.1–6.3, trang 161–171: áp dụng Ch5 cho CAT; financial statements 2007–2011; regression cost ratio.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 6, §6.4, trang 172–176: A Model for Caterpillar — sales-driven pro forma; FCF 2012–2016 = 861/2,797/2,544/2,220/1,814.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 6, §6.5, trang 177: Using the Model to Value Caterpillar — WACC=10.84%, LTg=9%, terminal=107,487, EV=75,515 (`=NPV(B70,C76:G76)*(1+B70)^0.5`), equity=28,968, share=$44.74 vs market $90.60 → overvalued; data table guard `=IF(B70>B71,B84,"")`.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 6, §6.5, trang 177–178: data table share value vs LTg × WACC; blank khi WACC<LTg; equity âm khi debt > equity value.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 161–171 | Overview, CAT financials 2007–2011, regression | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 172–176 | A Model for Caterpillar (pro forma, FCF) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 177 | Valuation (WACC 10.84%, EV 75,515, share $44.74) | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 177–178 | Data table LTg × WACC | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch06-Model-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 6 | 6.1–6.4 | 161–176 | CAT financials 2007–2011, regression cost ratio, sales-driven pro forma, FCF 2012–2016 | DIRECTLY_VERIFIED | Pro forma case (CFN) | none-yet | `BR-02-benninga-ch06-caterpillar.md` |
| BR-02-benninga-ch06-Valuation-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 6 | 6.5 | 177 | WACC=10.84%, LTg=9%, EV=75,515, equity=28,968, share $44.74 vs market $90.60 → overvalued | DIRECTLY_VERIFIED | DCF valuation case (CFN/ANL) | none-yet | `BR-02-benninga-ch06-caterpillar.md` |
| BR-02-benninga-ch06-DataTable-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 6 | 6.5 | 177–178 | Data table share vs LTg×WACC, guard WACC>LTg, equity âm khi debt>equity | DIRECTLY_VERIFIED | Sensitivity analysis (CFN/ANL) | none-yet | `BR-02-benninga-ch06-caterpillar.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch6 Caterpillar / §6.1–6.5
- Trang in cuối đã xử lý: **178**
- Trang dừng: 178 (toàn bộ Ch6 161–178 đã xử lý; Ch7 Leasing p179–193 chưa đọc)
- Next session resume: Ch7 Financial Analysis of Leasing (p179–193) hoặc Ch11 Estimating Betas/SML (p218+) hoặc Ch11–14 options.