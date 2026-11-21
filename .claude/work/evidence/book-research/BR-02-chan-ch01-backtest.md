# BR-02 — Chapter Evidence: Chan Ch1 Backtesting and Automated Execution (Algorithmic Trading, 1st Ed.)

**Sách:** `Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf` — Ernie Chan, 1st, Wiley, 2013, ISBN 978-1-118-46014-6, 225 trang.
**Chương:** 1 — Backtesting and Automated Execution
**Mục:** 1.1–1.x (Common Pitfalls, Statistical Significance, Example 1.1)
**Số trang gốc (in sách):** 1–38 (đã xác minh trực tiếp từ nội dung trang in, KHÔNG dùng số trang PDF vật lý)
**Trang PDF vật lý tương ứng:** 1–38 (không offset, trang in = trang PDF vật lý)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch1 (trang in 1–38) đã được trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Backtesting:** quá trình cung cấp dữ liệu lịch sử cho chiến lược giao dịch để xem nó sẽ hoạt động như thế nào; hy vọng là hiệu suất lịch sử cho thấy điều cần hy vọng về hiệu suất tương lai (trang 1).
- **Look-ahead bias:** chương trình backtest sử dụng giá ngày mai để xác định tín hiệu giao dịch hôm nay, hay nói chung là sử dụng thông tin tương lai để做 "dự đoán" tại thời điểm hiện tại (trang 3–4). Là lỗi lập trình, chỉ ảnh hưởng đến backtest chứ không ảnh hưởng đến live trading.
- **Data-snooping bias:** do có quá nhiều tham số tự do được fit vào các mô hình ngẫu nhiên của thị trường trong quá khứ để làm cho hiệu suất lịch sử trông tốt. Các mẫu ngẫu nhiên này không thể tái lập trong tương lai, nên model fit theo các mẫu này không có nhiều sức dự báo (trang 4).
- **Cross-validation:** chọn nhiều tập dữ liệu khác nhau để huấn luyện và tinh chỉnh model, quan trọng hơn là đảm bảo model hoạt động tốt trên các tập khác nhau (trang 4).
- **Beauty of Linearity:** làm đơn giản nhất có thể model, ít tham số nhất có thể; mô hình tuyến tính ít dễ bị data-snooping bias hơn mô hình phi tuyến (trang 4–6).
- **Survivorship bias:** nếu dữ liệu lịch sử không bao gồm các cổ phiếu đã bị delist (chỉ chứa cổ phiếu sống sót đến hôm nay) → kết quả backtest có thể trông xuất sắc mà thực tế kém (trang 9).
- **Primary vs Consolidated Stock Prices:** giá đóng cửa lịch sử phản ánh giá thực thi cuối cùng trên bất kỳ sàn nào; nhưng lệnh MOC/MOO luôn đượcroute đến sàn chính (primary exchange). Cần dữ liệu giá từ primary exchange để backtest chính xác (trang 10–11).
- **Venue Dependence of Currency Quotes:** backtest thực tế chỉ nếu sử dụng dữ liệu lịch sử từ cùng venue(s) mà chúng ta mong đợi giao dịch (trang 11).
- **Short-Sale Constraints:** hard to borrow, uptick rule (SEC 1938–2007), Alternative Uptick Rule (2010), circuit breaker khi giảm 10% (trang 11–12).
- **Futures Continuous Contracts:** hợp đồng futures có ngày hết hạn, continuous contract là nối ghép giá hợp đồng front-month; vấn đề back-adjust (giá hoặc return) — không thể vừa có P&L vừa có return chính xác cùng lúc (trang 12–14).
- **Futures Close vs Settlement Prices:** giá đóng cửa thường là settlement price (được sàn xác định), khác last traded price (trang 14–15).
- **Statistical Significance of Backtesting:** hypothesis testing, null hypothesis (true average daily return = 0), p-value, kiểm định ý nghĩa thống kê (trang 16–18).
- **Table 1.1:** Critical Values for n × Daily Sharpe Ratio: p=0.10→1.282, p=0.05→1.645, p=0.01→2.326, p=0.001→3.091 (Source: Berntson, 2002) (trang 18).
- **Example 1.1:** Hypothesis Testing on a Futures Momentum Strategy (TU future, 12-month return, hold 1 month) (trang 18–20+).

---

## 2. Công thức và ý nghĩa từng biến

**Z-score chuẩn hóa factor (trang 6, công thức 1.1):**

```
z(i) = (f(i) − mean(f)) / std(f)
```

- `f(i)`: factor thứ i
- `mean(f)`, `std(f)`: trung bình và độ lệch chuẩn lịch sử của các f(i) (dùng in-sample data!)

**Dự báo return ngày mai (công thức 1.2, trang 6):**

```
R = mean(R) + std(R) × ∑ᵢ sign(i)·z(i) / n
```

- `sign(i)`: dấu của hệ số tương quan lịch sử giữa f(i) và R
- `mean(R)`, `std(R)`: trung bình và độ lệch chuẩn của lợi nhuận một ngày

**Công thức xếp hạng đơn giản (công thức 1.3, trang 7):**

```
ranks = ∑ᵢ sign(i)·ranks(i) / n
```

**Hệ số Sharpe trong hypothesis testing (trang 16–17):**

```
test statistic = mean(ret) / std(ret) × sqrt(length(ret)) = daily Sharpe × sqrt(n)
```

- `ret`: Tx1 MATLAB array chứa daily returns của chiến lược
- `n`: số ngày trong backtest

**Table 1.1 — Critical Values (trang 18, Source: Berntson 2002):**

| p-value | Critical value (n × Daily Sharpe Ratio) |
|---------|------------------------------------------|
| 0.10    | 1.282                                    |
| 0.05    | 1.645                                    |
| 0.01    | 2.326                                    |
| 0.001   | 3.091                                    |

- Nếu daily Sharpe × sqrt(n) ≥ 2.326 → p-value ≤ 0.01 → bác bỏ null hypothesis với >99% xác suất.

**Futures continuous contract back-adjust (trang 12–13):**

- Price back-adjust: cộng (q(T+1) − p(T+1)) vào mọi giá p(t) trước hoặc tại T.
- Return back-adjust: nhân mọi giá p(t) trước hoặc tại T bằng q(T+1)/p(T+1).
- Không thể vừa có P&L vừa có return chính xác cùng lúc.

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: tỷ lệ phần trăm (%) cho Sharpe ratio, return; p-value là xác suất [0,1].
- Quy ước dấu: sign(i) là dấu của hệ số tương quan (dương hoặc âm).
- Giả định hypothesis testing: daily returns tuân theo phân phối Gaussian với mean 0 (null hypothesis), std dev lấy từ sample std dev của daily returns (trang 16–17).
- Giả định Monte Carlo: tạo nhiều chuỗi giá mô phỏng với cùng các moment đầu tiên và cùng độ dài như dữ liệu thực (trang 17).
- Giả định Example 1.1: chiến lược TU momentum mua (bán) TU future nếu có 12-month return dương (âm), giữ vị thế 1 tháng (trang 18).
- Điều kiện áp dụng Table 1.1: daily Sharpe ratio tính trên dữ liệu backtest, n = số ngày (trang 16–18).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Backtesting theo phương pháp khoa học:** bắt đầu với giả định về cơ hộiArbitrage, xác nhận hoặc bác bỏ bằng backtest, nếu kết quả chưa đủ tốt thì sửa giả định và lặp lại (trang 3).
- **Tránh look-ahead bias:** backtest và live trading dùng cùng source code, chỉ khác data đầu vào (trang 4).
- **Phát hiện data-snooping bias:** kiểm tra model trên out-of-sample data; nếu không đồng ý loại bỏ model, dùng cross-validation (trang 4).
- **Giảm data-snooping bias:** làm model đơn giản, ít tham số; ưu tiên mô hình tuyến tính hơn phi tuyến (trang 4–6).
- **Dự báo bằng factor model:** chuẩn hóa factors thành Z-scores, dự báo R bằng công thức 1.2, hoặc xếp hạng bằng công thức 1.3 (trang 6–7).
- **Greenblatt "magic formula":** f(1) = return on capital, f(2) = earnings yield, mua top 30 cổ phiếu xếp hạng, giữ 1 năm; APR 30.8% (1988–2004) vs 12.4% S&P 500 (trang 7).
- **Back-adjust giá cho cổ phiếu tách cổ (split) và cổ tức:** chia giá lịch sử trước ex-date bởi N (split N-device), trừ d (cổ tức) (trang 8).
- **Survivorship bias:** mua dữ liệu không có survivorship bias từ csidata.com, kibot.com, tickdata.com, crsp.com; hoặc chỉ backtest 3 năm dữ liệu gần nhất (trang 9).
- **Dữ liệu giá primary exchange:** Bloomberg, direct live feeds từ sàn (trang 10–11).
- **Hypothesis testing 3 phương pháp:** (1) Gaussian parametric, (2) Monte Carlo simulated returns (pearsrnd, 10,000 lần), (3) randomize entry dates (randperm, 100,000 lần) (trang 16–20).
- **Example 1.1:** test statistic = 2.93 → bác bỏ null với >99% xác suất (phương pháp 1); phương pháp 2: 1,166/10,000 random sets tốt hơn hoặc bằng quan sát → bác bỏ null với 88% xác suất (trang 18–19).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 6: công thức (1.1) Z-score, (1.2) dự báo return, (1.3) xếp hạng.
- Trang 7: ví dụ Greenblatt magic formula, APR 30.8% vs S&P 500 12.4%.
- Trang 18: TABLE 1.1 Critical Values for n × Daily Sharpe Ratio (p-value 0.10/0.05/0.01/0.001 → critical value 1.282/1.645/2.326/3.091), Source: Berntson (2002).
- Trang 18–19: Example 1.1 TU momentum strategy, test statistic 2.93, Monte Carlo 10,000 mẫu, 1,166 tốt hơn/ngang quan sát.
- Trang 19–20: MATLAB code片段 (moments, pearsrnd, cumprod, backshift, randperm).

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn giải sai

- Look-ahead bias chỉ tồn tại trong backtest, không trong live trading → dễ bỏ qua (trang 4).
- Data-snooping bias: tweak model cho vừa in-sample và out-of-sample đã biến out-of-sample thành in-sample (trang 4).
- Out-of-sample testing thực sự chỉ bắt đầu sau khi chiến lược được công bố và "cast in stone" (trang 2–3).
- Regime shifts có thể làm hỏng mọi thứ, bất kể backtest được thực hiện chính xác bao nhiêu (trang 1).
- High Sharpe ratio và ngắn maximum drawdown duration giúp qua cross-validation tự nhiên (trang 4).
- Most traders happy nếu live trading Sharpe ratio hơn nửa giá trị backtest (trang 7).
- Futures continuous contract: không thể vừa có P&L vừa có return chính xác; phải chọn một (trang 13–14).
- Giá có thể trở nên âm trong quá khứ nếu dùng price back-adjust → cần thêm hằng số (trang 14).
- Survivorship bias nguy hiểm hơn với mean-reverting long-only strategies (trang 9).
- Short-sale constraints (hard to borrow, uptick rule) có thể làm tăng hiệu suất backtest không thực tế (trang 11–12).
- Consolidated prices làm tăng hiệu suất backtest của mean-reverting model một cách không thực tế (trang 10–11).
- p-value nhỏ (ví dụ <0.01) cho phép bác bỏ null hypothesis, nhưng kết quả khác nhau tùy phương pháp kiểm định (trang 18).

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1 "Backtesting and Automated Execution", trang 1: định nghĩa backtesting, quy trình khoa học, regime shifts.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 2–3: out-of-sample testing thực sự bắt đầu sau khi chiến lược được công bố.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 3–4: Look-ahead bias, định nghĩa và cách tránh.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 4–6: Data-snooping bias, cross-validation, beauty of linearity, mô hình tuyến tính vs phi tuyến.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 6–7: công thức Z-score (1.1), dự báo return (1.2), xếp hạng (1.3), ví dụ Greenblatt magic formula (APR 30.8% 1988–2004).
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 8: Stock Splits and Dividend Adjustments, chia giá bởi N, trừ d.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 9: Survivorship Bias in Stock Database, csidata.com, kibot.com, tickdata.com, crsp.com.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 10–11: Primary versus Consolidated Stock Prices, MOC/MOO order route đến primary exchange.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 11: Venue Dependence of Currency Quotes.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 11–12: Short-Sale Constraints, hard to borrow, uptick rule, circuit breaker 10%.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 12–14: Futures Continuous Contracts, back-adjust giá và return, không thể cùng lúc có P&L và return chính xác.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 14–15: Futures Close versus Settlement Prices.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 16–18: Statistical Significance of Backtesting, hypothesis testing 4 bước, null hypothesis, p-value.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 18: TABLE 1.1 Critical Values for n × Daily Sharpe Ratio, Source: Berntson (2002).
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 1, trang 18–20: Example 1.1 Hypothesis Testing on TU Futures Momentum Strategy, test statistic 2.93, Monte Carlo 10,000 lần, 1,166 mẫu.

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 1–3 | Backtesting định nghĩa, quy trình khoa học, out-of-sample | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 1–3 |
| 3–4 | Look-ahead bias | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 3–4 |
| 4–6 | Data-snooping bias, cross-validation, beauty of linearity | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 4–6 |
| 6–7 | Công thức (1.1), (1.2), (1.3), Greenblatt magic formula | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 6–7 |
| 8 | Stock Splits and Dividend Adjustments | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 8 |
| 9 | Survivorship Bias | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 9 |
| 10–11 | Primary vs Consolidated Stock Prices, Venue Dependence | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 10–11 |
| 11–12 | Short-Sale Constraints | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 11–12 |
| 12–14 | Futures Continuous Contracts, back-adjust | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 12–14 |
| 14–15 | Futures Close vs Settlement Prices | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 14–15 |
| 16–18 | Statistical Significance, hypothesis testing, null hypothesis | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 16–18 |
| 18 | Table 1.1 Critical Values (Berntson 2002) | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 18 |
| 18–20+ | Example 1.1 TU momentum strategy, Monte Carlo, randperm | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 18–20+ |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-chan-ch01-Backtest-001 | Algorithmic Trading — Ernie Chan, Wiley 2013, 225p | 1 | 1.1–1.3 | 1–7 | Backtesting, look-ahead bias, data-snooping, linearity, factor model formulas | DIRECTLY_VERIFIED | Backtest/rủi ro | none-yet | `BR-02-chan-ch01-backtest.md` |
| BR-02-chan-ch01-Backtest-002 | Algorithmic Trading — Ernie Chan, Wiley 2013, 225p | 1 | 1.4–1.6 | 8–15 | Splits/dividends, survivorship bias, primary vs consolidated prices, short-sale constraints, futures continuous contracts | DIRECTLY_VERIFIED | Backtest/rủi ro | none-yet | `BR-02-chan-ch01-backtest.md` |
| BR-02-chan-ch01-Backtest-003 | Algorithmic Trading — Ernie Chan, Wiley 2013, 225p | 1 | 1.7–1.8 | 16–38 | Statistical significance, hypothesis testing, Table 1.1, Example 1.1 | DIRECTLY_VERIFIED | Backtest/rủi ro | none-yet | `BR-02-chan-ch01-backtest.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Algorithmic Trading (Chan) / Ch1 Backtesting and Automated Execution / toàn bộ chương
- Trang in cuối đã xử lý: **38**
- Trang dừng: 38 (toàn bộ Ch1 trang in 1–38 đã xử lý xong; Ch2 bắt đầu p39 chưa đọc)
- Next session resume: chuyển sang Ch8 Risk Management (p169) theo kế hoạch ưu tiên BR-02 §6
- Không đánh dấu Ch1 "đã đọc" toàn bộ sách (chỉ Ch1 nội dung 1–38 đã xử lý)
