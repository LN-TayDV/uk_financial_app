# BR-02 — Chapter Evidence: Chan Ch8 Risk Management (Algorithmic Trading, 1st Ed.)

**Sách:** `Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf` — Ernie Chan, 1st, Wiley, 2013, ISBN 978-1-118-46014-6, 225 trang.
**Chương:** 8 — Risk Management
**Mục:** 8.1 Optimal Leverage → 8.x Risk Indicators
**Số trang gốc (in sách):** 169–186 (đã xác minh trực tiếp từ nội dung trang in, KHÔNG dùng số trang PDF vật lý)
**Trang PDF vật lý tương ứng:** 187–204 (offset +18 so với trang in, chỉ dùng để mở file, KHÔNG trích dẫn)
**Trạng thái artifact:** COMPLETE — toàn bộ Ch8 (trang in 169–186) đã được trích xuất và xác minh DIRECTLY_VERIFIED.

---

## 1. Khái niệm và định nghĩa

- **Risk management (quản lý rủi ro):** dựa trên mục tiêu tối đa hóa sự tăng trưởng vốn dài hạn (long-term equity growth), tránh rủi ro chỉ khi nó can thiệp vào mục tiêu này (trang 169).
- **Optimal leverage (đòn bẩy tối ưu):** đòn bẩy tối đa hóa net worth hoặc compounded growth rate (trang 169–170).
- **Kelly formula:** công thức tính đòn bẩy tối ưu f = m / s², với m = mean excess return, s² = variance of excess returns (trang 172, công thức 8.1).
- **Half-Kelly leverage:** sử dụng đòn bẩy bằng nửa giá trị Kelly khuyên đầy, trader thường chọn tình huống này (trang 172).
- **Maximum drawdown:** giá trị tuyệt đối của drawdown (return tính từ historic high watermark) không được vượt quá ngưỡng nhất định (trang 178–179).
- **Constant Proportion Portfolio Insurance (CPPI):** separated account — đặt D của tổng equity vào subaccount giao dịch, áp dụng đòn bẩy f vào subaccount, phần 1−D nằm trong cash; khi đạt new high water mark thì reset subaccount equity (trang 180–181).
- **Stop loss:** (1) thoát vị thế khi unrealized P&L xuống dưới ngưỡng; (2) thoát hoàn toàn chiến lược khi drawdown xuống dưới ngưỡng (trang 182).
- **Leading risk indicators (chỉ số rủi ro tiên cần):** VIX, TED spread, HYG, ONN/OFF, MXN, order flow (trang 184–185).

---

## 2. Công thức và ý nghĩa từng biến

**Kelly formula — single strategy (trang 172, công thức 8.1):**

```
f = m / s²
```

- `f`: optimal leverage
- `m`: mean excess return
- `s²`: variance of excess returns

**Kelly formula — multi-portfolio (trang 173, công thức 8.2):**

```
F = C⁻¹·M
```

- `F`: column vector of optimal leverages cho các portfolio
- `C`: covariance matrix của returns của các portfolio
- `M`: mean excess returns của các portfolio

**Maximum leverage constraint (trang 173):**

```
Fmax / ∑ᵢ |Fᵢ|  →  nhân tất cả Fᵢ bằng hệ số này để tổng gross leverage = Fmax
```

**Compounded growth rate g (trang 174, công thức 8.3):**

```
g = Fᵀ·C·F / 2   (khi risk-free rate = 0)
```

**Constrained growth rate (trang 174, công thức 8.4):**

```
g = ∑ᵢ (Fᵢ)²
```

**Expected compounded growth rate as function of leverage (trang 176, công thức 8.5):**

```
g(f) = 〈log(1 + f·R)〉
```

- `R`: unleveled return-per-bar của chiến lược
- `〈…〉`: average over random sampling

**Gaussian case reduction (trang 176):**

```
g(f) = f·m − f²·m²/2
```

**CPPI (trang 180–181):**

```
Subaccount equity = D × total equity
Portfolio market value = f × (D × total equity)
```

**CPPI growth rate computation (Box 8.6, trang 181):**

```
g_cppi = g_cppi + log(1 + ret_sim(t) × D × optimalF × (1 + drawdown))
drawdown = min(0, (1 + drawdown) × (1 + ret_sim(t)) − 1)
```

---

## 3. Đơn vị, quy ước dấu, giả định, điều kiện áp dụng

- Đơn vị: leverage (không đơn vị, tỷ lệ), growth rate (tỷ lệ/%/ngày), drawdown (tỷ lệ âm), VIX (chỉ số), TED spread (basis points).
- Quy ước dấu: drawdown là số âm (ví dụ −0.5), leverage dương, short position có giá trị thị trường âm.
- Giá định Kelly: phân phối lợi nhuaran tương lai giống quá khứ (thường không đúng); phân phối Gaussian (hạn chế nhất); tất cả lợi nhuận được reinvest (trang 170, 172).
- Giá định Monte Carlo: Pearson system dựa trên 4 moment đầu tiên (mean, std dev, skewness, kurtosis) (trang 176).
- Giá định historical optimization: dữ liệu lịch sử đủ để xác định optimal leverage (thường không đủ) (trang 178).
- Điều kiện áp dụng CPPI: chỉ áp dụng cho account có một chiến lược (trang 181).
- Điều kiện áp dụng stop loss: thị trường luôn mở khi giữ vị thế; nếu gap overnight thì stop loss không hoạt động tốt (trang 182).
- Điều kiện áp dụng VIX > 35: ngưỡng phổ biến cho highly risky periods (trang 184).

---

## 4. Phương pháp, thuật toán, quy trình và ví dụ

- **Tính optimal leverage Kelly:** f = m/s² (Gaussian), xem như upper bound (trang 172).
- **Multi-portfolio allocation:** F = C⁻¹M, nếu tổng gross leverage vượt Fmax thì nhân tất cả Fᵢ bằng Fmax/∑|Fᵢ| (trang 173).
- **Ví dụ Example 8.2:** 2 chiến lược, Kelly leverage 4.4 và 4.9 (tổng 9.3), Fmax = 2 → giảm xuống 0.95 và 1.05, g từ 2.1 xuống 0.82; tối ưu khi F2 = Fmax = 2, g = 0.96 (trang 174–175).
- **Monte Carlo optimization:** Pearson system từ 4 moment, sinh 100,000 random returns, dùng pearsrnd, tìm f tối ưu bằng fminbnd (trang 176–177).
- **Ví dụ Monte Carlo:** mean reversion strategy (Example 5.1), Kelly leverage 18.4, Monte Carlo optimal f = 19, f = 31 → ruin (g = −1), max drawdown −0.999 với f = 19.2 (trang 176–178).
- **Historical optimization:** fminbnd trên historical returns, optimal f = 18.4 (trang 178).
- **Maximum drawdown constraint:** f = 19.2 → maxDD −0.999; giảm f bởi 7 → f ≈ 2.7, maxDD ≈ −0.5; f = 13 → maxDD < −0.49 (trang 179).
- **CPPI:** D = 0.5, optimalF, growth rate CPPI 0.002484 vs alternative 0.002525 per ngày (trang 181).
- **Stop loss:** mean-reverting → stop loss thường giảm hiệu suất backtest (survivorship bias), nên đặt stop loss lớn hơn max intra-day drawdown trong backtest; momentum → stop loss là phần tự nhiên (trang 182–183).
- **Risk indicators:** VIX > 35 → FSTX opening gap strategy return giảm từ 13%/Sharpe 1.4 xuống 2.6%/Sharpe 0.16 (trang 184); TED spread wreck 457 bp trong credit crisis 2008 (trang 184–185).

---

## 5. Bảng, biểu đồ hoặc kết quả thực nghiệm có liên quan

- Trang 169: Kahneman (2011) — người trung bình cần tiềm năng lời $2 để bù đắp rủi ro mất $1, Sharpe ratio 2 hấp dẫn về mặt cảm xúc.
- Trang 170–171: Example 8.1 — constant leverage requirement, $100K equity, leverage 5, portfolio $500K; mất $10K → equity $90K → phải thanh lý $40K xuống $450K; thắng $20K → equity $110K → portfolio $550K.
- Trang 172: Kelly formula f = m/s²; half-Kelly; Russell 1000/2000 Kelly leverage ~1.8 vs Direxion triple-leveraged ETFs BGU/TNA leverage 3.
- Trang 173–175: Example 8.2 — F = C⁻¹M, constrained growth rate, Figure 8.1 (Constrained Growth Rate g as Function of F2), g = 2.1 (unconstrained), g = 0.82 (naive scaling), g = 0.96 (optimal F2 = Fmax = 2).
- Trang 176–177: công thức g(f) = 〈log(1 + fR)〉, Pearson system, pearsrnd, 100,000 random returns, fminbnd, Figure 8.2 (Expected Growth Rate g as Function of f), optimal f = 19 vs Kelly 18.4.
- Trang 177–178: f = 31 → ruin (g = −1), max negative return −0.0331, leverage > 30.2 → total loss.
- Trang 178–179: historical optimization, optimal f = 18.4; max drawdown constraint, f = 19.2 → maxDD −0.999, f ≈ 2.7 → maxDD ≈ −0.5, f = 13 → maxDD < −0.49; Box 8.5 calculateMaxDD.
- Trang 180–181: CPPI, D = 0.5, Box 8.6 CPPI code, growth rate CPPI 0.002484 vs alternative 0.002525.
- Trang 182–183: stop loss, mean-reverting vs momentum, flash crash May 6, 2010, Accenture sell stop order tại $0.01.
- Trang 184–185: risk indicators, VIX > 35, FSTX opening gap strategy (13%/Sharpe 1.4 → 2.6%/Sharpe 0.16 khi VIX > 35), TED spread 457 bp (credit crisis 2008), HYG, MXN, ONN/OFF, order flow.

---

## 6. Giới hạn, trường hợp không áp dụng và rủi ro diễn interpreta sai

- Kelly formula dựa trên Gaussian assumption + future distribution = past distribution (thường không đúng) → overestimated mean hoặc underestimated variance dẫn đến overestimated leverage, nếu đủ cao sẽ dẫn đến ruin (equity về 0) (trang 172).
- Underestimated leverage chỉ dẫn đến submaximal growth rate, trader thường chọn half-Kelly (trang 172).
- Kelly leverage từ backtest thường quá cao so với maximum leverage broker cho phép, hoặc đã造成 bankrupt trong backtest do non-Gaussian distribution (trang 172).
- Naive scaling Fmax/∑|Fᵢ| không tối ưu trong trường hợp có maximum leverage constraint (trang 173–175).
- Historical optimization bị data-snooping bias, dữ liệu quá ít để xác định optimal leverage cho nhiều realization (trang 178).
- Simulated returns max drawdown có thể quá hiếm (một lần trong triệu năm) và bỏ qua serial correlations (trang 179–180).
- CPPI không ngăn ngừa drawdown lớn trong overnight gap hoặc khi thị trường ngừng giao dịch (trang 181).
- Stop loss không hiệu quả nếu tất cả liquidity providers rút liquidity cùng lúc (flash crash May 6, 2010) (trang 182).
- Stop loss thường giảm hiệu suất backtest của mean-reverting strategies (survivorship bias) (trang 183).
- Không có risk indicator nào áp dụng cho tất cả chiến kỳ; data-snooping bias khi kiểm định hiệu quả của leading risk indicators (trang 184–185).
- VIX > 35 là rất tốt cho FSTX opening gap nhưng không phải cho buy-on-gap stock strategy (trang 184).
- ONN/OFF chỉ có ~7 tháng lịch sử, chưa đủ bằng chứng xác định giá trị dự báo (trang 185).

---

## 7. Trích dẫn chính xác (tác giả, sách, phiên bản, chapter/mục, số trang)

- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8 "Risk Management", trang 169: risk management dựa trên tối đa hóa long-term equity growth, Kahneman (2011) về loss aversion $2 vs $1, Sharpe ratio 2.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 170–171: optimal leverage, constant leverage requirement, Example 8.1 ($100K, leverage 5, selling into losses).
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 172: Kelly formula f = m/s² (công thức 8.1), Thorp (1997), half-Kelly, Russell 1000/2000 Kelly ~1.8 vs Direxion BGU/TNA leverage 3.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 173: multi-portfolio Kelly F = C⁻¹M (công thức 8.2), maximum leverage constraint Fmax/∑|Fᵢ|.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 174–175: Example 8.2, g = FᵀCF/2 = 2.1 (công thức 8.3), constrained g = 0.82 (công thức 8.4), optimal F2 = Fmax = 2, g = 0.96, Figure 8.1.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 176–177: g(f) = 〈log(1 + fR)〉 (công thức 8.5), Gaussian reduction g(f) = fm − f²m²/2, Pearson system, pearsrnd, 100,000 mẫu, fminbnd, optimal f = 19 vs Kelly 18.4, Figure 8.2.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 177–178: f = 31 → ruin, max negative return −0.0331, leverage > 30.2 → total loss.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 178: historical optimization, optimal f = 18.4, Box 8.4.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 179: maximum drawdown, f = 19.2 → maxDD −0.999, f ≈ 2.7 → maxDD ≈ −0.5, f = 13 → maxDD < −0.49, Box 8.5 calculateMaxDD.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 180–181: CPPI, D × total equity, Box 8.6, growth rate CPPI 0.002484 vs 0.002525, overnight gap limitation.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 182–183: stop loss, mean-reverting vs momentum, flash crash May 6 2010, Accenture $0.01.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 184–185: risk indicators, VIX > 35, FSTX opening gap (13%/Sharpe 1.4 → 2.6%/Sharpe 0.16), TED spread 457 bp, HYG, MXN, ONN/OFF, order flow.
- Chan, Ernie. *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013, Ch. 8, trang 186: Key Points (half-Kelly, Monte Carlo, CPPI, stop loss, risk indicators).

---

## 8. Trạng thái bằng chứng (theo trang)

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 169 | Risk management definition, long-term equity growth, Kahneman loss aversion | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 169 |
| 170–171 | Optimal leverage, constant leverage, Example 8.1 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 170–171 |
| 172 | Kelly formula f = m/s², half-Kelly, Russell/Direxion | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 172 |
| 173 | Multi-portfolio Kelly F = C⁻¹M, max leverage constraint | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 173 |
| 174–175 | Example 8.2, constrained growth rate, Figure 8.1 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 174–175 |
| 176–177 | g(f) = 〈log(1+fR)〉, Pearson system, Monte Carlo, optimal f = 19 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 176–177 |
| 177–178 | f = 31 ruin, max negative return −0.0331 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 177–178 |
| 178 | Historical optimization, optimal f = 18.4 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 178 |
| 179 | Maximum drawdown constraint, f ≈ 2.7, f = 13 | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 179 |
| 180–181 | CPPI, D × equity, Box 8.6, growth rate comparison | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 180–181 |
| 182–183 | Stop loss, mean-reverting vs momentum, flash crash | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 182–183 |
| 184–185 | Risk indicators: VIX, TED spread, HYG, MXN, ONN/OFF | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 184–185 |
| 186 | Key Points summary | DIRECTLY_VERIFIED | Đã đọc trực tiếp trang in 186 |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-02-chan-ch08-Risk-001 | Algorithmic Trading — Ernie Chan, Wiley 2013, 225p | 8 | 8.1 | 169–175 | Optimal leverage, Kelly f = m/s², half-Kelly, multi-portfolio F = C⁻¹M, max leverage constraint, Example 8.2 | DIRECTLY_VERIFIED | Rủi ro / đòn bẩy | none-yet | `BR-02-chan-ch08-risk.md` |
| BR-02-chan-ch08-Risk-002 | Algorithmic Trading — Ernie Chan, Wiley 2013, 225p | 8 | 8.1–8.2 | 176–179 | Monte Carlo g(f), Pearson system, historical optimization, maximum drawdown constraint | DIRECTLY_VERIFIED | Rủi ro / drawdown | none-yet | `BR-02-chan-ch08-risk.md` |
| BR-02-chan-ch08-Risk-003 | Algorithmic Trading — Ernie Chan, Wiley 2013, 225p | 8 | 8.3–8.5 | 180–186 | CPPI, stop loss, risk indicators (VIX, TED spread, etc.) | DIRECTLY_VERIFIED | Rủi ro / CPPI / stop loss | none-yet | `BR-02-chan-ch08-risk.md` |

---

## 10. Checkpoint (BR-02, artifact này)

- Sách / Chương / Mục: Algorithmic Trading (Chan) / Ch8 Risk Management / toàn bộ chương
- Trang in cuối đã xử lý: **186**
- Trang dừng: 186 (toàn bộ Ch8 trang in 169–186 đã xử lý xong; Conclusion bắt đầu p187 chưa đọc)
- Next session resume: tất cả các chương ưu tiên BR-02 §6 đã hoàn thành (Benninga Ch3, Ch8, Ch9, Ch10; Chan Ch1, Ch8)
- Không đánh dấu Ch8 "đã đọc" toàn bộ sách (chỉ Ch8 nội dung 169–186 đã xử lý)
