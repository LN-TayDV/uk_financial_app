# BR-02 — Chapter Evidence: Financial Modeling Ch8 Portfolio Models (Benninga, 4th Ed.)

**Sách:** `Financial-Modeling.pdf` — Simon Benninga (VBA bởi Benjamin Czaczkes), Fourth Edition, MIT Press, 2014, ISBN 978-0-262-02728-1, 1143 trang.
**Chương:** 8 — Portfolio Models—Introduction
**Mục:** 8.1 Overview → 8.6 Summary, Appendix 8.1–8.2
**Số trang gốc (in sách):** 197–220 (đã xác minh trực tiếp từ nội dung trang in, KHÔNG dùng số trang PDF vật lý)
**Trang PDF vật lý tương ứng:** 228–251 (offset +31 so với trang in, chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch8 (trang in 197–220) đã được trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Portfolio model (mô hình danh mục)** — tập hợp các tài sản rủi ro (cổ phiếu, trái phiếu, bất động sản…) với tỷ trọng xi, tổng các tỷ trọng bằng 1 (∑xi = 1), không giới hạn dấu của xi (xi > 0 là mua, xi < 0 là bán khống / short sale) (trang 197, 206).
- **Tùy chọn tài sản:** mỗi tài sản i được mô tả bởi E(ri) (lợi nhuận kỳ vọng), Var(ri) (phương sai lợi nhuận), Cov(ri, rj) (đồng thiên phương sai giữa i và j). Ký hiệu μi cho E(ri), σii = Var(ri), σij = Cov(ri, rj) (trang 197).
- **Lợi nhuận liên tục trỗi tr geliş (continuously compounded return):** rt = ln(Pt / Pt−1), thay thế cho discrete return Pt/Pt−1 − 1 (trang 198). Lý do chọn continuously compounded: phương sai và độ lệch chuẩn tính đơn giản hơn khi tổng hợp từ kỳ này sang kỳ khác (trang 219, Appendix 8.2).
- **Sample vs population statistics:** trong portfolio return statistics gần như luôn làm việc với sample (không phải population). Excel: VAR.S / STDEV.S / COVARIANCE.S / CORREL cho sample; VAR.P / STDEV.P / COVARIANCE.P cho population (trang 199–200).
- **Hệ số tương quan ρAB:** unit-free, luôn nằm trong [−1, +1]; ρ = +1 → quan hệ tuyến tính dốc dương; ρ = −1 → quan hệ tuyến tính dốc âm; ρ = 0 không ngụ ý độc lập (trang 201–202).
- **Envelope portfolio:** danh mục rủi ro cho phương sai thấp nhất trong tất cả các danh mục có cùng lợi nhuận kỳ vọng μ = E(rp) (trang 210).
- **Efficient portfolio:** danh mục cho lợi nhuận kỳ vọng cao nhất trong tất cả các danh mục có cùng phương sai (trang 210).
- **Efficient frontier:** tập hợp tất cả efficient portfolios, là dưới-tập của envelope (trang 210, chú thích 8).

---

## 2. Công thức và ý nghĩa từng biến

**Lợi nhuận liên tục trỗi (trang 198):**

```
rt = ln(Pt / Pt−1)
```

- `Pt`: giá đóng cửa cuối tháng t
- `Pt−1`: giá đóng cửa cuối tháng t−1

**Thống kê Returns AAPL / GOOG (trang 198–199):**

| Chỉ số | AAPL | GOOG | Công thức Excel |
|--------|------|------|-----------------|
| Monthly mean | 2.61% | −0.24% | =AVERAGE(F11:F71) |
| Monthly variance | 0.0125 | 0.0102 | =VAR.S(F11:F71) |
| Monthly standard deviation | 11.17% | 10.09% | =STDEV.S(F11:F71) |
| Annual mean | 31.31% | −2.91% | =12*C2 |
| Annual variance | 0.1497 | 0.1221 | =12*C3 |
| Annual standard deviation | 38.70% | 34.94% | =SQRT(12)*C4 |

**Covariance và Correlation (trang 200–201):**

```
ρAAPL,GOOG = Cov(rAAPL, rGOOG) / (σAAPL × σGOOG) = 0.1765
```

- `Cov(rAAPL, rGOOG)`: covariance của hai dãy lợi nhuận
- `σAAPL`, `σGOOG`: độ lệch chuẩn của mỗi dãy

**Portfolio hai tài sản (trang 203–204):**

```
E(rp) = x·E(rAAPL) + (1−x)·E(rGOOG)
Var(rp) = x²·Var(rAAPL) + (1−x)²·Var(rGOOG) + 2·x·(1−x)·Cov(rAAPL, rGOOG)
σp² = x²·σ²AAPL + (1−x)²·σ²GOOG + 2·x·(1−x)·ρAAPL,GOOG·σAAPL·σGOOG
```

- `x`: tỷ trọng đầu tư vào AAPL, `1−x`: tỷ trọng vào GOOG

**N tài sản, ký hiệu ma trận (trang 206–207):**

```
E(rp) = ∑i xi·E(ri) = xᵀ·E(r)
Var(rp) = ∑∑ xi·xj·σij = xᵀ·S·x
```

- `x = [x1, x2, …, xN]ᵀ`: vector tỷ trọng, ∑xi = 1
- `E(r) = [E(r1), …, E(rN)]ᵀ`: vector lợi nhuận kỳ vọng
- `S = [σij]`: variance-covariance matrix (σii = Var(ri), σij = Cov(ri, rj))
- `Cov(x, y) = x·S·yᵀ = y·S·xᵀ` cho hai danh mục x, y

**Envelope portfolio (trang 210–211):**

```
min ∑∑ xi·xj·σij = Var(rp)
subject to ∑i xi·E(ri) = μ = E(rp),  ∑i xi = 1
```

- Convex combination của hai envelope portfolios cũng là envelope portfolio (Black 1972):
  - `z = a·x + (1−a)·y`
  - `E(rz) = a·E(rx) + (1−a)·E(ry)`
  - `σz² = a²·σx² + (1−a)²·σy² + 2·a·(1−a)·Cov(x,y)`

**Dividend adjustment (Appendix 8.1, trang 216–217):**

```
Discretely compounded return = (Pt + Dt) / Pt−1 − 1
Continuously compounded return = ln((Pt + Dt) / Pt−1)
```

**Annualizing from monthly (Appendix 8.2, trang 219–220):**

```
Mean annual return = 12 × (1/n) ∑ rt
Var(annual) = 12 × σ²monthly
σ(annual) = √12 × σmonthly
```
(chỉ đúng cho continuously compounded returns, giả định i.i.d.)

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: tỷ lệ phần trăm (%) cho lợi nhuận; phương sai và covariance không có đơn vị trực tiếp (phụ thuộc vào đơn vị lợi nhuận).
- Quy ước dấu: xi > 0 là mua (long), xi < 0 là bán khống (short sale), không hạn chế trong Ch8 (trang 206, chú thích 4: Ch12 sẽ bàn về short-sale restrictions).
- Giả định heroico (trang 197–198): 60 tháng dữ liệu quá khứ biểu thị cho phân phối lợi nhuaran tháng tới; trung bình lịch sử = expected return tháng tới; học được variance của future returns từ historic data.
- Giả định sample: làm việc với sample statistics (VAR.S, STDEV.S, COVARIANCE.S), không phải population.
- Giả định Appendix 8.2: monthly returns independent identically distributed (i.i.d.) → Var(annual) = 12·σ²monthly; KHÔNG đúng cho discretely computed returns (trang 219, chú thích 11).
- Điều kiện áp dụng envelope: ∑xi = 1, target return μ, tìm min variance (trang 210).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Tính return từ giá:** rt = ln(Pt/Pt−1) cho mỗi cặp tháng liền nhau, AAPL và GOOG, 60 tháng (Jun-07 → Jun-12) (trang 198).
- **Tính covariance và correlation:** theo định nghĩa (deviation from mean × deviation from mean) hoặc trực tiếp bằng Excel COVARIANCE.S / CORREL (trang 200–201). ρAAPL,GOOG = 0.1765.
- **Regression R² = correlation²:** graph GOOG (y) vs AAPL (x), Trendline: y = 0.1594x − 0.0066, R² = 0.0312 (trang 202).
- **Portfolio hai tài sản 50/50 AAPL/GOOG:** E(rp) = 1.18%, Var(rp) = 0.0067, σp = 8.16% (trang 203).
- **Data table thay tỷ trọng AAPL (−0.5 → 1.5):** minh họa mean và standard deviation của portfolio khi thay x (trang 205).
- **Ma trận variance-covariance N tài sản:** dùng Excel MMult(mmult(transpose(x),S),x) cho Var(rp) = xᵀSx (trang 207).
- **Ví dụ 4 tài sản:** variance-covariance matrix S và mean returns (6%, 8%, 10%, 15%); Portfolio x = (0.20, 0.30, 0.40, 0.10), Portfolio y = (0.20, 0.10, 0.10, 0.60) (trang 207–208).
  - E(rx) = 9.10%, E(ry) = 12.00%, Var σx² = 0.1216, Var σy² = 0.2034, Cov(x,y) = 0.0714, ρxy = 0.4540 (trang 208).
- **Kết hợp hai danh mục x và y:** proportion of x = 0.3 → E(rp) = 11.13%, σp² = 0.1406, σp = 37.50% (trang 209).
- **Envelope portfolio:** tìm min variance cho mỗi target return μ, dựa trên Black (1972) — envelope là tập hợp convex combination của hai envelope portfolios bất kỳ (trang 210–211).
- **Kiểm tra envelope:** x và y KHÔNG phải efficient (Stock 1 và Stock 4 nằm ngoài frontier) (trang 212–213).
- **Dividend adjustment:** discretely compounded vs continuously compounded, ví dụ GM 1986–1996 (trang 216–218).
- **Annualizing:** từ monthly → annual bằng nhân 12 (mean) và 12 (variance), √12 (std dev) (trang 219–220).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 198: bảng PRICES AND RETURNS FOR APPLE AND GOOGLE (June 2007–June 2012): Date, AAPL price, Google price, AAPL return, Google return.
- Trang 199: bảng Population vs Sample statistics (định nghĩa và Excel function cho Mean, Variance, Standard deviation, Covariance, Correlation).
- Trang 200: bảng COMPUTING COVARIANCE AND CORRELATION (Date, AAPL, Google, Return minus average AAPL, Return minus average Google, Product); covariance = 0.001956 (population) / 0.001989 (sample).
- Trang 201: công thức hệ số tương quan, các tính chất (−1 ≤ ρ ≤ 1, ρ = 1 tuyến tính dương, ρ = −1 tuyến tính âm).
- Trang 202: biểu đồ Graphing GOOG (y-axis) against AAPL (x-axis) with Trendline: y = 0.1594x − 0.0066, R² = 0.0312.
- Trang 203: bảng CALCULATING THE MEAN AND STANDARD DEVIATION OF A PORTFOLIO (AAPL return, GOOG return, Portfolio return, 60 tháng); thống kê AAPL/GOOG/Portfolio.
- Trang 204: công thức E(rp), Var(rp), σ²p cho portfolio hai tài sản.
- Trang 205: Data table—varying proportion of AAPL (−0.5 → 1.5): Portfolio standard deviation và Portfolio mean return.
- Trang 206: ký hiệu ma trận x, E(r), variance-covariance matrix S.
- Trang 207: bảng A FOUR-ASSET PORTFOLIO PROBLEM: Variance-covariance S (4×4), Mean returns E(r) (6%, 8%, 10%, 15%).
- Trang 208: bảng Portfolio x (0.20, 0.30, 0.40, 0.10), Portfolio y (0.20, 0.10, 0.10, 0.60); thống kê E(rx)=9.10%, E(ry)=12.00%, Var σx²=0.1216, Var σy²=0.2034, Cov(x,y)=0.0714, ρxy=0.4540.
- Trang 209: bảng kết hợp x và y (proportion of x −0.5 → 1.0): Standard deviation, Mean.
- Trang 210: định nghĩa toán học envelope portfolio (min ∑∑ xi xj σij subject to constraints).
- Trang 212: bảng mở rộng dữ liệu cho individual stocks (Stock1–Stock4): std dev và mean, chứng minh Stock1 và Stock4 nằm ngoài frontier.
- Trang 214–215: bài tập Effect of Correlation on Frontier (chart: corr = +1, 0, −1).
- Trang 216–218: bảng GENERAL MOTORS (GM) STOCK ADJUSTING FOR DIVIDENDS (1986–1996): share price, dividend, discretely compounded return, continuously compounded return.
- Trang 219: bảng COMPARING CONTINUOUS AND DISCRETE RETURNS (AAPL và Google): continuously compounded vs discrete return, monthly/annual average và standard deviation.
- Trang 220: công thức annualizing mean và variance.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Giả định 60 tháng quá khứ biểu thị cho tương lai có thể sai nếu chế độ thị trường thay đổi (trang 197–198).
- Sample vs population: nếu N−1 vs N có ý nghĩa lớn → "you are up to no good" (Numerical Recipes, trang 200, chú thích 1).
- Covariance là con số khó diễn giải (kích thước phụ thuộc vào đơn vị lợi nhuaran), correlation unit-free giúp hơn (trang 201).
- ρ = 0 không ngụ ý 독립 (trang 202).
- Short selling không bị hạn chế ở Ch8 → có thể tạo tỷ trọng âm lớn, độ lệch chuẩn portfolio tăng mạnh (xem data table trang 205, proportion −0.5 → σp = 15.18%).
- Envelope portfolio vs efficient portfolio: envelope chứa tất cả, efficient chỉ là optimal subset; x và y trong ví dụ KHÔNG nằm trên envelope (Stock1, Stock4 ngoài frontier) (trang 212–213).
- Annualizing variance = 12·σ²monthly KHÔNG đúng cho discretely compounded returns (trang 219, chú thích 11).
- Dividend adjustment: free sources trên web thường tự động xử lý, chi tiết trong appendix mang tính hiểu sâu hơn không bắt buộc (trang 216, chú thích 10).

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8 "Portfolio Models—Introduction", §8.1 Overview, trang 197: ký hiệu E(ri), Var(ri), Cov(ri, rj), μi, σii, σij.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, §8.2, trang 198: công thức rt = ln(Pt/Pt−1), bảng PRICES AND RETURNS FOR APPLE AND GOOGLE, continuously compounded return lý do chọn.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, trang 199–200: Population vs Sample statistics, Excel functions VAR.S/STDEV.S/COVARIANCE.S/CORREL vs VAR.P/STDEV.P/COVARIANCE.P, chú thích Numerical Recipes (Press et al., 1986, p. 456).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, trang 201: công thức ρAAPL,GOOG = Cov/(σAAPL·σGOOG) = 0.1765, các tính chất của hệ số tương quan.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, trang 202: regression R² = correlation², Trendline y = 0.1594x − 0.0066, R² = 0.0312.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, §8.3, trang 203–204: E(rp) = x·E(rAAPL) + (1−x)·E(rGOOG), Var(rp) = x²·Var(rAAPL) + (1−x)²·Var(rGOOG) + 2·x·(1−x)·Cov(rAAPL, rGOOG).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, trang 205: Data table thay tỷ trọng AAPL (−0.5 → 1.5), portfolio standard deviation và mean.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, §8.4, trang 206–207: N tài sản, vector x và E(r), E(rp) = xᵀ·E(r), Var(rp) = xᵀ·S·x, variance-covariance matrix S.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, trang 207–208: ví dụ 4 tài sản, variance-covariance matrix S, mean returns; Portfolio x, Portfolio y; E(rx)=9.10%, E(ry)=12.00%, Var σx²=0.1216, Var σy²=0.2034, Cov(x,y)=0.0714, ρxy=0.4540.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, trang 209: kết hợp danh mục x và y, proportion of x = 0.3, E(rp)=11.13%, σp²=0.1406, σp=37.50%.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, §8.5, trang 210–211: envelope portfolio definition, min variance subject to target return, Black (1972) convex combination theorem, E(rz), σz² công thức.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, trang 212–213: portfolios x and y KHÔNG nằm trên envelope (Stock1, Stock4 ngoài frontier).
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, Appendix 8.1, trang 216–218: discretely compounded return = (Pt+Dt)/Pt−1 − 1, continuously compounded = ln((Pt+Dt)/Pt−1), ví dụ GM 1986–1996.
- Benninga, Simon. *Financial Modeling*, 4th ed., MIT Press, 2014, Ch. 8, Appendix 8.2, trang 219–220: annualizing mean = 12×average, Var(annual) = 12×σ²monthly, chỉ đúng cho continuously compounded.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 197 | Ch8 bắt đầu, 8.1 Overview, ký hiệu E(ri), Var(ri), Cov(ri, rj) | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 197 |
| 198 | Công thức rt = ln(Pt/Pt−1), bảng giá/lợi nhuận AAPL/GOOG | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 198 |
| 199 | Sample vs Population statistics, Excel functions | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 199 |
| 200 | Covariance computation, Numerical Recipes chú thích, sample/population | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 200 |
| 201 | Hệ số tương quan ρ, công thức và tính chất | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 201 |
| 202 | Regression R² = correlation², biểu đồ Trendline AAPL/GOOG | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 202 |
| 203 | Portfolio hai tài sản AAPL/GOOG 50/50, thống kê | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 203 |
| 204 | Công thức E(rp), Var(rp), σ²p hai tài sản | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 204 |
| 205 | Data table thay tỷ trọng AAPL (−0.5 → 1.5) | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 205 |
| 206 | N tài sản, ký hiệu ma trận x, E(r), variance-covariance S | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 206 |
| 207 | Var(rp) = xᵀSx, ví dụ 4 tài sản, ma trận S | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 207 |
| 208 | Portfolio x, Portfolio y, E(rx)=9.10%, E(ry)=12.00%, Cov, ρ | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 208 |
| 209 | Kết hợp danh mục x và y, E(rp)=11.13%, σp=37.50% | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 209 |
| 210 | Envelope portfolio định nghĩa, min variance, Black (1972) | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 210 |
| 211 | E(rz), σz² công thức kết hợp hai envelope portfolios | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 211 |
| 212 | Portfolios x và y không nằm trên envelope, dữ liệu individual stocks | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 212 |
| 213 | x và y KHÔNG phải efficient portfolios | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 213 |
| 214–215 | 8.6 Summary, bài tập Effect of Correlation on Frontier | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 214–215 |
| 216–218 | Appendix 8.1 Adjusting for Dividends, ví dụ GM 1986–1996 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 216–218 |
| 219–220 | Appendix 8.2, annualizing mean/variance, continuous vs discrete | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 219–220 |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-benninga-ch08-Portfolio-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 8 | 8.1–8.3 | 197–205 | Portfolio models, continuously compounded return, sample/population stats, correlation ρ, two-asset portfolio E(rp)/Var(rp), data table | DIRECTLY_VERIFIED | Danh mục đầu tư (portfolio) | none-yet | `BR-02-benninga-ch08-portfolio.md` |
| BR-02-benninga-ch08-Portfolio-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 8 | 8.4–8.5 | 206–213 | N assets matrix notation, variance-covariance matrix S, Var(rp)=xᵀSx, four-asset example, envelope portfolio, Black (1972) | DIRECTLY_VERIFIED | Danh mục đầu tư (portfolio) | none-yet | `BR-02-benninga-ch08-portfolio.md` |
| BR-02-benninga-ch08-Portfolio-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 8 | App 8.1–8.2 | 214–220 | Summary, dividend adjustment, continuously vs discrete returns, annualizing mean/variance | DIRECTLY_VERIFIED | Danh mục đầu tư (portfolio) | none-yet | `BR-02-benninga-ch08-portfolio.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Financial-Modeling.pdf / Ch8 Portfolio Models / §8.1 Overview → §8.6 Summary, Appendix 8.1–8.2
- Trang in cuối đã xử lý: **220**
- Trang dừng: 220 (toàn bộ Ch8 trang in 197–220 đã xử lý xong)
- Next session resume: chuyển sang Ch9 Efficient Portfolios (p221) theo kế hoạch ưu tiên BR-02 §6
- Không đánh dấu Ch8 "đã đọc" toàn bộ sách (chỉ Ch8 nội dung 197–220 đã xử lý; Ch9 bắt đầu p221 chưa đọc)
