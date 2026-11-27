# BR-02 — Chapter Evidence: Financial Modeling Ch1 Basic Financial Calculations (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 1 — Basic Financial Calculations
**Mục:** 1.1 Overview → 1.4 Multiple Internal Rates of Return
**Số trang gốc (in sách):** 13–27 (đã xác minh trực tiếp từ nội dung trang in, KHÔNG dùng số trang PDF vật lý)
**Trang PDF vật lý tương ứng:** 13–27 (offset 0 so với trang in ở đầu sách, chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch1 (trang in 13–27) đã trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Present Value (PV) — Giá trị hiện tại:** giá trị hôm nay của một chuỗi dòng tiền kỳ vọng trong tương lai. PV của dòng tiền CFt tại thời điểm t là `CFt / (1+r)^t`. Tử số là dòng tiền kỳ vọng tại t; mẫu số r là tỷ lệ chiết khấu điều chỉnh theo rủi ro (rủi ro cao → r cao).
- **Opportunity cost — Chi phí cơ hội:** lợi tức yêu cầu của một khoản đầu tư để trở thành lựa chọn thay thế khả thi cho các khoản đầu tư tương tự. Các từ đồng nghĩa: discount rate, cost of capital, interest rate; khi áp dụng cho dòng tiền rủi ro: risk-adjusted discount rate (RADR) hoặc WACC.
- **Net Present Value (NPV) — Giá trị hiện tại ròng:** PV của tương lai + dòng tiền tại thời điểm 0 (thường CF0 < 0 là giá mua tài sản). NPV = gia tăng của cải cho người mua; trong thị trường cạnh tranh NPV của một chuỗi dòng tiền nên = 0.
- **Internal Rate of Return (IRR):** tỷ suất lợi nhuận kép r làm cho NPV = 0. So sánh IRR với chi phí cơ hội để đánh giá giá trị đầu tư.
- **Annuity — dòng niên kim:** chuỗi chi trả cố định mỗi kỳ; hữu hạn hoặc vô hạn; có công thức tăng trưởng (growing annuity).
- **Gordon Growth Model:** định giá cổ phiếu bằng cách chiết khấu cổ tức kỳ vọng với chi phí vốn chủ rE; `P0 = Div0(1+g)/(rE−g)` với g < rE.

---

## 2. Công thức và ý nghĩa từng biến

**Present Value (một dòng tiền):**
```
PV = CFt / (1 + r)^t
```
- `CFt`: dòng tiền kỳ vọng tại thời điểm t
- `r`: tỷ lệ chiết khấu điều chỉnh rủi ro (RADR/WACC)

**Present Value (chuỗi N dòng tiền) — Excel NPV thực chất tính cái này:**
```
Present value = Σ_{t=1..N} CFt / (1 + r)^t
```

**Net Present Value (NPV chuẩn tài chính):**
```
NPV = CF0 + Σ_{t=1..N} CFt / (1 + r)^t
```
- `CF0`: dòng tiền tại thời điểm 0 (thường < 0, giá mua)
- Excel: `=B5 + NPV(B2, B6:B10)` (cộng CF0 ngoài hàm NPV)

**PV của niên kim hữu hạn (finite annuity):**
```
PV = C/(1+r) + C/(1+r)^2 + ... + C/(1+r)^n
```

**PV của niên kim tăng trưởng vô hạn (infinite growing annuity):**
```
PV = C / (r − g),  với điều kiện (1+g)/(1+r) < 1
```

**Niên kim tăng trưởng hữu hạn (finite growing annuity, spreadsheet):**
```
PV = B2*(1-((1+B3)/(1+B5))^B4)/(B5-B3)
```
- `B2`=C (khoản chi đầu), `B3`=g (tăng trưởng), `B4`=n (số kỳ), `B5`=r (chiết khấu)

**Gordon Formula (định giá cổ phiếu):**
```
P0 = Div0(1+g) / (rE − g),  với g < rE
rE = Div0(1+g)/P0 + g   (đảo ngược)
```
- `P0`: giá cổ phiếu hiện tại; `Div0`: cổ tức hiện tại; `g`: tăng trưởng cổ tức; `rE`: chi phí vốn chủ
- Được dùng ở Ch2,4,5,6 để mô hình hóa terminal value và ở Ch3 để mô hình rE.

**IRR (định nghĩa):**
```
CF0 + Σ_{t=1..N} CFt / (1 + r)^t = 0
```
- Excel: `=IRR(B3:B8)` bao gồm cả dòng tiền đầu (âm).

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: tiền tệ cho CF; tỷ lệ % cho r, g, IRR.
- Quy ước dấu: CF0 (khoản chi đầu tư) thường âm; dòng tiền tương lai dương. Hàm Excel PV/PMT/RATE trả về dấu ngược cho dòng tiền dương → phải đổi dấu (ví dụ `PV(B2,5,-100)`, `RATE(B4,B3,-B2)`).
- **Excel NPV bị đặt tên sai:** hàm NPV của Excel thực chất tính present value (PV của dòng tương lai), KHÔNG phải net present value. Để có NPV tài chính phải cộng thêm CF0.
- PV chỉ xử lý dòng tiền **cố định**; NPV xử lý **bất kỳ** chuỗi dòng tiền nào.
- Giả định chiết khấu: r điều chỉnh theo rủi ro của dòng tiền kỳ vọng.
- Điều kiện áp dụng Gordon/infinite growing annuity: g < rE (hoặc (1+g)/(1+r) < 1) để chuỗi hội tụ.
- IRR không có công thức đóng; Excel dùng thử-và-sai (trial and error) / Goal Seek.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Ví dụ PV (trang 14):** 5 dòng tiền 100 USD, r=10% → PV = 379.08. Ba cách: (1) `=B5/(1+$B$2)^A5` từng dòng rồi SUM; (2) `=NPV(B2,B5:B9)`; (3) `=PV(B2,5,-100)`.
- **Ví dụ NPV (trang 16):** mua chuỗi 5×100 với giá 250 → NPV = 129.08 (`=B5+NPV(B2,B6:B10)`).
- **Ví dụ IRR (trang 20–21):** dự án 800 ở năm 0, dòng tiền 200/250/300/350/400 → IRR = 22.16% (`=IRR(B3:B8)`).
- **Loan table (trang 22–26):** minh họa IRR là lãi suất trả hết khoản đầu tư theo kỳ hạn; chia dòng tiền thành income (lãi) và principal (gốc). Ví dụ IRR 24.44% cho dòng tiền -1000/300/200/150/600/900.
- **Excel RATE (trang 26):** trả 1000 hôm nay, nhận 100/năm trong 30 năm → IRR = 9.307% (`=RATE(B4,B3,-B2)`).
- **Multiple IRR (trang 27, §1.4):** dòng tiền -145/100/100/100/100/-275 có HAI IRR vì đồ thị NPV cắt trục x hai lần → IRR không xác định duy nhất; cần cẩn thận khi dùng IRR cho dự án có dòng tiền đổi dấu nhiều lần.

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 14: bảng "COMPUTING THE PRESENT VALUE" (5×100, r=10%, PV=379.08) với công thức `=B5/(1+$B$2)^A5`, `=SUM(C5:C9)`, `=NPV(B2,B5:B9)`, `=PV(B2,5,-100)`.
- Trang 15: bảng PV vs NPV với dòng tiền không bằng nhau (100/200/300/400/500 → 1065.26).
- Trang 16: bảng "COMPUTING THE NET PRESENT VALUE" (CF0=-250, NPV=129.08).
- Trang 19: bảng finite growing annuity (C=1000, g=6%, n=5, r=12% → 4010.91) và infinite growing annuity (C=1000, g=6%, r=12% → 16666.67).
- Trang 21: bảng "INTERNAL RATE OF RETURN" (IRR=22.16%).
- Trang 23–25: bảng "USING THE IRR IN A LOAN TABLE" (phân chia income/principal).
- Trang 27: bảng multiple IRR với đồ thị NPV (trục hoành discount rate 0%–30%, trục tung NPV) cắt trục x hai lần.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- **Excel NPV misnamed:** dùng nhầm Excel NPV cho NPV tài chính (quên cộng CF0) → sai lệch bằng đúng giá trị CF0.
- **PV chỉ cho dòng tiền cố định:** không dùng PV cho dòng tiền biến thiên.
- **Multiple IRR:** dự án có dòng tiền đổi dấu nhiều lần → nhiều IRR, IRR không đáng tin; nên dùng NPV.
- **Quy ước dấu Excel:** PV/PMT/RATE trả dấu ngược → dễ nhầm nếu không đổi dấu.
- **Gordon/niên kim tăng trưởng:** chỉ hội tụ khi g < r (hoặc g < rE); nếu vi phạm → công thức vô nghĩa.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 1 "Basic Financial Calculations", §1.1–1.2, trang 13–17: định nghĩa PV, opportunity cost, NPV; `PV = CFt/(1+r)^t`; `NPV = CF0 + Σ CFt/(1+r)^t`; ví dụ PV=379.08, NPV=129.08; ghi chú Excel NPV misnamed và PV vs NPV.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 1, trang 18–19: PV niên kim hữu hạn; infinite growing annuity `PV = C/(r−g)` với (1+g)/(1+r)<1; finite growing annuity spreadsheet `=B2*(1-((1+B3)/(1+B5))^B4)/(B5-B3)`.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 1, trang 20: Gordon Formula `P0 = Div0(1+g)/(rE−g)`, đảo ngược `rE = Div0(1+g)/P0 + g`; dùng ở Ch2,4,5,6 (terminal value) và Ch3 (rE).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 1, §1.3, trang 20–26: định nghĩa IRR `CF0 + Σ CFt/(1+r)^t = 0`; ví dụ IRR=22.16% và 24.44%; loan table; Excel RATE=9.307%.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 1, §1.4, trang 27: Multiple Internal Rates of Return — ví dụ -145/100/100/100/100/-275 có hai IRR; đồ thị NPV cắt trục x hai lần.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 13–17 | PV, opportunity cost, NPV, Excel NPV misnamed, PV vs NPV | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 18–19 | Niên kim hữu hạn/vô hạn, growing annuity | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 20 | Gordon Formula | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 20–26 | IRR, loan table, Excel RATE | DIRECTLY_VERIFIED | Đọc trực tiếp |
| 27 | Multiple IRR | DIRECTLY_VERIFIED | Đọc trực tiếp |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch01-PVNPV-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 1 | 1.1–1.2 | 13–17 | PV, opportunity cost/RADR/WACC, NPV=CF0+ΣPV, Excel NPV misnamed, PV vs NPV, ví dụ 379.08/129.08 | DIRECTLY_VERIFIED | DCF/NPV valuation (CFN), Time value of money (DAT/FRM) | none-yet | `BR-02-benninga-ch01-pvnpv.md` |
| BR-02-benninga-ch01-Annuity-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 1 | 1.2 | 18–20 | Niên kim hữu hạn/vô hạn, growing annuity `C/(r−g)`, Gordon `P0=Div0(1+g)/(rE−g)` | DIRECTLY_VERIFIED | Terminal value / Gordon growth (CFN) | none-yet | `BR-02-benninga-ch01-pvnpv.md` |
| BR-02-benninga-ch01-IRR-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 1 | 1.3–1.4 | 20–27 | IRR định nghĩa, loan table, Excel RATE, multiple IRR (hai nghiệm) | DIRECTLY_VERIFIED | IRR/NPV investment appraisal (CFN/APA) | none-yet | `BR-02-benninga-ch01-pvnpv.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch1 Basic Financial Calculations / §1.1–1.4
- Trang in cuối đã xử lý: **27**
- Trang dừng: 27 (toàn bộ Ch1 nội dung 13–27 đã xử lý; §1.5 Flat Payment → §1.9 XNPV/XIRR trang 29–42 chưa đọc, dành cho batch sau)
- Next session resume: Ch1 §1.5–1.9 (loan tables, future value, pension, continuous compounding, XNPV/XIRR) hoặc Ch2 Corporate Valuation (đã làm trong BR-02-benninga-ch02).