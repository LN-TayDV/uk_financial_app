# BR-02 — Chapter Evidence: Financial Modeling Ch3 WACC (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 3 — Calculating the Weighted Average Cost of Capital (WACC)
**Mục:** 3.5 Computing the Firm's Cost of Debt, rD → 3.14 (all-equity company note)
**Số trang gốc (in sách):** 77–81 (đã xác minh trực tiếp từ nội dung trang in, KHÔNG dùng số trang PDF vật lý)
**Trang PDF vật lý tương ứng:** 108–112 (offset +31 so với trang in, chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch3 (trang in 77–81) đã được trích xuất và xác minh DIRECTLY_VERIFIED. Chương KHÔNG được đánh dấu "đã đọc" nếu mục sau (Ch4 p82) chưa xử lý — nhưng Ch3 nội dung đầy đủ 77–81 đã xong.

---

## 1. Khái niệm và định nghĩa

- **WACC (Weighted Average Cost of Capital)** — chi phí vốn trung bình cộng trọng số của firma. Chương 3 trình bày cách tính WACC theo ba trường hợp và áp dụng cho Merck (MRK), Whole Foods (WFM), Caterpillar (CAT) (xem mục lục sách, Ch3 bắt đầu trang in 64 theo mục錄, nhưng nội dung thực Ch3 bắt đầu trang in 77).
- **Chi phí nợ (rD)** — được tính theo hai phương pháp:
  - **Method 1:** average cost of debt từ báo cáo tài chính (U.S. Steel, Merck).
  - **Method 2:** Rating-Adjusted Yield — ước lượng marginal cost of borrowing từ yield curve cho loại rating tương ứng (Merck: A+ Fitch, BBB+ S&P, BAA2 Moody's), sử dụng dữ liệu >1,000 trái phiếu A-Fitch từ Yahoo, hồi quy đa thức thời hạn đáo hạn vs yield to maturity.
- **Lưu ý quan trọng của tác giả (trang 77, chú thích 2):** "calculating the cost of capital requires a large number of assumptions and does not necessarily give a precise answer. Cost of capital estimation is not a science, it is an art. Users of cost of capital estimates should always do a sensitivity analysis around the numbers calculated." → WACC là ước lượng có nhiều giả định, không chính xác tuyệt đối, cần phân tích nhạy cảm.

---

## 2. Công thức và ý nghĩa từng biến

**Công thức chi phí nợ trung bình (Method 1 — U.S. Steel / Merck):**

```
rD = Current year's net interest paid / Average net debt over this and previous year
```

- `rD`: chi phí nợ của firma (cost of debt), tỷ lệ %
- `Current year's net interest paid`: lãi suất net trả trong năm hiện tại (Interest expense − Interest income)
- `Average net debt over this and previous year`: nợ net trung bình của năm hiện tại và năm trước

**Công thức Method 2 (trang 79):**

```
rD = (Debt × iDebt − Cash × iCash) / (Debt − Cash)
```

- `Debt`: tổng nợ tài chính (short-term + long-term debt)
- `iDebt`: lãi suất trả trên nợ
- `Cash`: tiền mặt và đầu tư ngắn hạn
- `iCash`: lãi suất nhận được trên tiền mặt
- `ε = iDebt − iCash > 0`
- Chuẩn hóa: `rD = iDebt + (Cash / (Debt − Cash)) × ε > iDebt`

**Công thức hồi quy đa thức yield curve (trang 81):**

```
y = 8E-06·x³ − 0.0004·x² + 0.008·x + 0.0005,  R² = 0.4895
```

- `x`: time to maturity (năm)
- `y`: yield to maturity
- R² = 0.4895 → mô tả ~50% biến động của yield theo thời hạn đáo hạn

**Spreadsheet (Merck cost of debt, trang 78):**
- `Net debt = Total financial debt − Total liquid assets` (`=D9-D5`)
- `Implied cost of debt, rD = Net interest / AVERAGE(Net debt)` (`=D14/AVERAGE(C11:D11)`)
- `Interest rate earned = Interest income / AVERAGE(Total liquid assets)`
- `Interest rate paid = Interest expense / AVERAGE(Total financial debt)`

Đơn vị: tỷ lệ phần trăm (%). Quy ước dấu: lãi nhập số dương, nợ số dương, rD ra tỷ lệ dương.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: % / tỷ lệ phần trăm.
- Giả định Method 1: nợ của firma có rủi ro default ("Since there is usually a risk of default, the promised return is generally higher than the expected return").
- Giả định Method 2: chọn yield curve cho rating phù hợp (Merck A+/BBB+/BAA2); mặc định thời hạn đáo hạn trung bình 7 năm cho nợ Merck; dữ liệu từ Yahoo, ngày 17 August 2012.
- Điều kiện áp dụng Method 1: chỉ có ý nghĩa nếu firma có khối lượng nợ rủi ro đáng kể (trang 77).
- Điều kiện áp dụng Method 2: cần dữ liệu trái phiếu đủ nhiều (>1,000 phiếu) và chọn regression phù hợp.
- Giới hạn (tác giả nêu rõ): tính toán chi phí vốn yêu cầu rất nhiều giả định, không nhất thiết cho kết quả chính xác; cần phân tích nhạy cảm (trang 77, chú thích 2).
- Footnote 3 (trang 80): phát biểu bỏ qua giá trị tùy chọn của tài sản thanh khoản (khả năng cung cấp sự linh hoạt tài chính).
- Footnote 4 (trang 80): Merck là công ty gần như toàn bộ bằng vốn chủ sở hữu (all-equity), xem section 3.14 → lựa chọn con số rD không tạo ra khác biệt lớn.

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Method 1 (U.S. Steel):** tính average cost of debt bằng công thức rD trên; áp dụng bảng dữ liệu U.S. Steel (net debt, interest) 2009–2011 (xem trang 78).
- **Method 1 (Merch, trang 78–79):** bảng MERCK, COST OF DEBT rD (2009–2011): Cash, Short-term investments, Total liquid assets, Short-term debt and current portion of long-term debt, Long-term debt, Total financial debt, Net debt, Interest income, Interest expense, Net interest, Implied cost of debt rD.
  - 2011: rD = 13.38% (do nợ net giảm mạnh còn 2,543,000 trong khi lãi net 550,000).
  - Giải thích: rD cao反映 chi phí giữ các khoản réserves thanh khoản mang lợi nhuận tài chính thấp.
- **Method 2 (Merch, trang 80–81):** thu thập >1,000 trái phiếu A-Fitch từ Yahoo; vẽ term structure; hồi quy đa thức bậc 3; giả định thời hạn đáo hạn trung bình 7 năm → chi phí vay Merck = 3.96%.
- Ví dụ số: 2011 Merck chi phí vay 4.23%, nhận 1.46% trên réserves tiền mặt; rD = 13.38% nằm ngoài khoảng [1.46%, 4.23%] do ảnh hưởng nợ net thấp.
- Nếu coi nợ marginal của Merck được vay mà không tăng reservas song song → con số khoảng 4% tốt hơn đại diện cho rD (trang 80).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 78: bảng/spreadsheet "MERCK, COST OF DEBT rD" (2009–2011): Cash, Short-term investments, Total liquid assets, Short-term debt and current portion of long-term debt, Long-term debt, Total financial debt, Net debt, Interest income, Interest expense, Net interest, Implied cost of debt rD. Công thức spreadsheet `=SUM(D6:D7)-SUM(D3:D4)` cho Total liquid assets; `=D9-D5` cho Net debt; `=D14/AVERAGE(C11:D11)` cho rD.
- Trang 79–80: bảng "FITCH-RATED A BONDS, Friday 17 August 2012" (>1,000 phiếu): Price, Coupon, Maturity, Time to maturity, Yield to maturity (ví dụ CITIGROUP 103.88/5.63%/27-Aug-12/0.0274/0.36%; CATERPILLAR 151.00/6.95%/1-May-42/29.7233/4.03%).
- Trang 81: biểu đồ "Term Structure, A Bonds, 17 August 2012" (trục x: Bond maturity 0–35 năm, trục y: yield -2%–10%); đường hồi quy đa thức y = 8E-06x³ − 0.0004x² + 0.008x + 0.0005, R² = 0.4895.
- Trang 81: bảng "COMPUTING MERCK'S rD FROM THE A-YIELD CURVE": Average time to maturity 7 năm; Yield 3.96% (`=0.000008*B2^3 - 0.0004*B2^2 + 0.008*B2 + 0.0005`).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Không áp dụng Method 1 nếu firma không có nợ rủi ro đáng kể (trang 77).
- WACC estimation "không phải là khoa học, là nghệ thuật" → rủi ro diễn giải sai nếu coi kết quả WACC là con số chính xác tuyệt đối mà không làm phân tích nhạy cảm (trang 77, chú thích 2).
- Method 2 (rating-adjusted yield) phức tạp, hoãn đến Ch28 cho các trường hợp phức tạp hơn → không dùng method 2 cho WACC nhanh nếu chưa đọc Ch28.
- Hồi quy đa thức R² = 0.4895 chỉ giải thích ~50% biến động → mức độ tin cậy trung bình, không thể coi kết quả 3.96% là chính xác tuyệt đối.
- Footnote 3: bỏ qua giá trị tùy chọn của réserves thanh khoản (linh hoạt tài chính) → có thể low-bias chi phí vốn thực tế.
- Merck virtually all-equity (footnote 4, section 3.14) → lựa chọn rD 4% hay 13.38% không tạo ra khác biệt lớn đối với WACC của Merck.

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 3 "Calculating the Weighted Average Cost of Capital (WACC)", § cost of debt rD, trang 77: công thức `rD = Current year's net interest paid / Average net debt over this and previous year`; chú thích 2 về cost of capital estimation "is an art", cần sensitivity analysis.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 3, trang 78: bảng MERCK cost of debt rD (2009–2011), công thức spreadsheet `=SUM(D6:D7)-SUM(D3:D4)`, `=D9-D5`, `=D14/AVERAGE(C11:D11)`.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 3, trang 79: công thức Method 2 `rD = (Debt × iDebt − Cash × iCash) / (Debt − Cash)`, chuẩn hóa `rD = iDebt + (Cash/(Debt−Cash)) × ε > iDebt`; dibattito về marginal cost of borrowing trong WACC; footnote 3 (tùy chọn tài sản thanh khoản), footnote 4 (Merck all-equity, section 3.14).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 3, trang 80–81: Method 2 Rating-Adjusted Yield cho Merck (rating A+ Fitch, BBB+ S&P, BAA2 Moody's), dữ liệu >1,000 trái phiếu A-Fitch từ Yahoo (17 Aug 2012), bảng bond yields, biểu đồ Term Structure.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 3, trang 81: hồi quy đa thức `y = 8E-06x³ − 0.0004x² + 0.008x + 0.0005`, R² = 0.4895; thời hạn đáo hạn trung bình 7 năm → chi phí vay Merck 3.96%; công thức spreadsheet `=0.000008*B2^3 - 0.0004*B2^2 + 0.008*B2 + 0.0005`.
- Mục lục sách: Ch. 3 bắt đầu tại trang in 64 (theo mục錄), nhưng nội dung thực tế của Ch.3 WACC bắt đầu tại trang in 77 (đã xác minh trực tiếp). → Nhấn khai: số trang mục錄 đã trích xuất trước đây không khớp nội dung thực tế; phải trích dẫn theo số trang in đã xác minh từ nội dung, KHÔNG tự tạo hay tự tin vào mục錄 jumble.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 77 | Công thức rD (Method 1), chú thích 2, điều kiện áp dụng nợ rủi ro | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 77 |
| 78 | Bảng MERCK cost of debt rD, công thức Net debt / rD spreadsheet | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 78 |
| 79 | Công thức Method 2 rD, marginal cost of borrowing, footnote 3 & 4 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 79 |
| 80 | Method 2 Rating-Adjusted Yield, Merck rating, dữ liệu >1,000 trái phiếu A-Fitch | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 80 |
| 81 | Biểu đồ Term Structure, hồi quy đa thức R²=0.4895, chi phí vay 3.96% (7 năm) | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 81 |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch03-WACC-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 3 | 3.5 | 77–78 | Công thức rD (Method 1), WACC estimation là "art" cần sensitivity analysis, điều kiện áp dụng nợ rủi ro, bảng MERCK cost of debt | DIRECTLY_VERIFIED | WACC live recompute (FIN-016) | none-yet | `BR-02-benninga-ch03-wacc.md` |
| BR-02-benninga-ch03-WACC-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 3 | 3.5–3.14 | 79–81 | Công thức Method 2 rD (rating-adjusted yield), marginal cost of borrowing, dữ liệu trái phiếu A-Fitch Yahoo, hồi quy đa thức Term Structure R²=0.4895, chi phí vay 3.96%, footnote 3 & 4 | DIRECTLY_VERIFIED | WACC live recompute (FIN-016) | none-yet | `BR-02-benninga-ch03-wacc.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch3 WACC / §3.5 cost of debt → §3.14 all-equity note
- Trang in cuối đã xử lý: **81**
- Trang dừng: 81 (toàn bộ Ch3 trang in 77–81 đã xử lý xong)
- Next session resume: chuyển sang Ch8 Portfolio Models (p197) theo kế hoạch ưu tiên BR-02 §6
- Không đánh dấu Ch3 "đã đọc" toàn bộ sách (chỉ Ch3 nội dung 77–81 đã xử lý; Ch4 bắt đầu p82 chưa đọc)
