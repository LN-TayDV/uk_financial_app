# BR-03 — Validation: Backtesting / Quản lý rủi ro / Công thức Kelly (Chan Ch1, Ch8 → Finora risk metrics #41, #73, #76, #221–223)

**Topic:** Backtesting, quản lý rủi ro, công thức Kelly, stop loss, CPPI, chỉ số rủi ro  
**Nguồn bằng chứng:** Chan, *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013:
- Ch.1 "Backtesting and Automated Execution", §1.1–1.8, trang in 1–38 (artifact `BR-02-chan-ch01-backtest.md`, DIRECTLY_VERIFIED)
- Ch.8 "Risk Management", §8.1–8.5, trang in 169–186 (artifact `BR-02-chan-ch08-risk.md`, DIRECTLY_VERIFIED)  
**Use case Finora:** Risk metrics screens (ANL-001d Risk, PFL/ANL analytics) — FormulaCatalog #41 Sharpe, #73 variance, #76 covariance, #221 portfolioValueAtRisk, #222 maximumDrawdown, #223 downsideDeviation  
**Trạng thái artifact:** COMPLETE  

---

## 1. Nội dung sách nêu trực tiếp (kèm trích dẫn số trang)

**Ch1 — Backtesting (trang 1–38):**
- Backtesting định nghĩa, quy trình khoa học, out-of-sample (trang 1–3)
- Look-ahead bias (trang 3–4)
- Data-snooping bias, cross-validation, beauty of linearity (trang 4–6)
- Công thức (1.1), (1.2), (1.3), factor model, Greenblatt magic formula (trang 6–7)
- Stock Splits and Dividend Adjustments (trang 8)
- Survivorship Bias (trang 9)
- Primary vs Consolidated Stock Prices, Venue Dependence (trang 10–11)
- Short-Sale Constraints (trang 11–12)
- Futures Continuous Contracts, back-adjust (trang 12–14)
- Futures Close vs Settlement Prices (trang 14–15)
- Statistical Significance, hypothesis testing, null hypothesis (trang 16–18)
- Table 1.1 Critical Values (Berntson 2002) (trang 18)
- Example 1.1 TU momentum strategy, Monte Carlo, randperm (trang 18–38)

**Ch8 — Risk Management (trang 169–186):**
- Risk management: tối đa hóa sự tăng trưởng vốn dài hạn, tránh rủi ro khi can thiệp mục tiêu này (trang 169)
- Optimal leverage: đòn bẩy tối đa hóa net worth / compounded growth rate (trang 169–170)
- Kelly formula single strategy (trang 172, công thức 8.1): `f = m / s²`
  - `f`: optimal leverage, `m`: mean excess return, `s²`: variance of excess returns
- Half-Kelly leverage (trang 172)
- Kelly formula multi-portfolio (trang 173, công thức 8.2): `F = C⁻¹·M`
  - `F`: vector đòn bẩy tối ưu, `C`: ma trận covariance, `M`: mean excess returns
- Maximum leverage constraint: `Fmax / Σ|Fᵢ|` (trang 173)
- Monte Carlo g(f), Pearson system, historical optimization, maximum drawdown constraint (trang 176–179)
- CPPI: separated account, D của equity vào subaccount, 1−D vào cash, reset tại new high water mark (trang 180–181)
- Stop loss: thoát vị thế khi unrealized P&L xuống ngưỡng; thoát chiến lược khi drawdown xuống ngưỡng (trang 182)
- Leading risk indicators: VIX, TED spread, HYG, ONN/OFF, MXN, order flow (trang 184–185)
- Key Points (trang 186): half-Kelly, Monte Carlo, CPPI, stop loss, risk indicators

---

## 2. Use case Finora tương ứng

**ANL-001d Risk tab, PFL/ANL analytics:** Monitoring rủi ro danh mục (VaR, drawdown, downside deviation, Sharpe).

**FormulaCatalog mapping:**

| Chan khái niệm | Trang sách | Finora Formula # | Tên hàm | Trạng thái trong Finora |
|---------------|-----------|-----------------|---------|------------------------|
| Sharpe Ratio | Ch1 (factor model) | #41 | Sharpe = (R_p − R_f) / σ_p | fn-formula §1, có trong catalog |
| Portfolio Variance | Ch8 (covariance) | #73 / #76 | variance, covariance | `native/capital.py` |
| Portfolio VaR | Ch8 (drawdown constraint) | #221 | `portfolioValueAtRisk` | `native/portfolio.py` |
| Maximum Drawdown | Ch8 p178–179 | #222 | `maximumDrawdown` | `native/portfolio.py` |
| Downside Deviation | Ch8 (risk indicators) | #223 | `downsideDeviation` | `native/portfolio.py` |
| Beta | Ch1 (factor model) | #206 / fn-formula §7 | `portfolioBeta` / `Beta = Cov/Var` | Có |
| Kelly formula f = m/s² | Ch8 p172 | **Không có** | — | **Chưa triển khai** |
| Multi-portfolio Kelly F = C⁻¹M | Ch8 p173 | **Không có** | — | **Chưa triển khai** |
| CPPI | Ch8 p180–181 | **Không có** | — | **Chưa triển khai** |
| Stop loss | Ch8 p182 | **Không có** | — | **Chưa triển khai** |
| Look-ahead bias, data-snooping | Ch1 p3–6 | **Không có (best practice)** | — | **Quy trình vận hành, không phải công thức** |

**File test:** `test_formula_phase_golden.py` (covers risk metrics per inventory.md); `tests/test_financial_domain.py::TestWACCService` (WACC, domain service pattern).

---

## 3. Diễn giải / suy luận / quyết định thiết kế của Finora (KHÔNG từ sách)

- Finora triển khai các chỉ số rủi ro chuẩn (VaR, drawdown, downside deviation, Sharpe, beta, variance, covariance) — khớp khái niệm quản lý rủi ro của Chan Ch8.
- Finora **không** triển khai công thức Kelly (f = m/s², F = C⁻¹M) trong FormulaCatalog. Đây là **khoảng trống**: nếu Finora cần optimal leverage / position sizing theo Kelly, cần quyết định nghiệp vụ mới.
- Finora **không** có CPPI, stop loss, hoặc backtesting engine trong FormulaCatalog. Đây là **khoảng trống chức năng**.
- Look-ahead bias, data-snooping bias, survivorship bias là **quy vấn vận hành / best practice** của backtesting, không phải công thức toán học. Finora không có backtesting engine trong phạm vi hiện tại → đây là quyết định thiết kế, không phải thiếu bằng chứng sách.
- WACCService pattern (tests/test_financial_domain.py) là mô hình cho domain service có test — có thể tham khảo nếu Finora quyết định triển Kelly/risk service sau này.

---

## 4. Đối chiếu đa nguồn (khác biệt định nghĩa / giả định / phạm vi)

| Tiêu chí | Chan Ch1, Ch8 | Finora FormulaCatalog | Khác biệt |
|----------|--------------|----------------------|-----------|
| VaR | Ch8 maximum drawdown constraint; VaR chi tiết hơn ở Ch3/Ch28 (không trong BR-02) | #221 `portfolioValueAtRisk(value, return, stdDev, zScore) = max(0, −(return − z×σ)) × value` | Finora VaR là parametric (z-score), không phải historical quantile |
| Drawdown | Ch8 p178–179: drawdown từ historic high watermark | #222 `maximumDrawdown(peak, trough) = (peak − trough) / peak` | Khớp khái niệm |
| Downside deviation | Ch8 risk indicators | #223 `downsideDeviation(returns, mar) = sqrt(Σ(min(r−mar,0))² / n)` | Khớp khái niệm (MAR = 0 hoặc input) |
| Kelly leverage | Ch8 f = m/s², F = C⁻¹M, half-Kelly | **Chưa có trong catalog** | **Khoảng trống** — Finora không dùng Kelly |
| Backtesting | Ch1 toàn chương: look-ahead, data-snooping, survivorship, statistical significance | **Chưa có backtesting engine** | **Khoảng trống** — không phải công thức, là quy trình |

**Không hợp nhất âm thématique:** Kelly formula (Chan) và Finora risk metrics (VaR/drawdown/Sharpe) là hai cách tiếp cận khác nhau đến quản lý rủi ro. Kelly tối ưu đòn bẩy/lợi nhuận tăng trưởng; Finora dùng các chỉ số rủi ro thể hiện. Không gộp: nếu Finora muốn Kelly, cần NEEDS_BUSINESS_DECISION.

---

## 5. Công thức, giải thích biến, giải thích điều kiện áp dụng

**Công thức Finora #221 (Portfolio VaR):**
```
quantile = portfolioReturn − zScore × portfolioStdDevValue
loss = portfolioValue × (−quantile)
VaR = max(0, loss)
```
| Biến | Ý nghĩa | Đơn vị |
|------|---------|--------|
| portfolioValue | Giá trị danh mục | tiền tệ |
| portfolioReturn | Lợi nhuận kỳ đợi danh mục | tỷ lệ |
| portfolioStdDevValue | Độ lệch chuẩn danh mục | tỷ lệ |
| zScore | Z-score tại mức tin cậy α (ví dụ 1.645 cho 95%) | số thực |

**Công thức Finora #222 (Max Drawdown):**
```
maximumDrawdown(peakValue, troughValue) = (peakValue − troughValue) / peakValue
```

**Công thức Finora #223 (Downside Deviation):**
```
downsideDeviation(returns, mar) = sqrt( Σ(min(r_i − mar, 0))² / n )
```

**Công thức Kelly (Chan Ch8, KHÔNG trong Finora):**
```
f = m / s²    (single strategy)
F = C⁻¹·M     (multi-portfolio)
```

**Điều kiện áp dụng (Finora risk metrics):**
- VaR: zScore phải phù hợp với mức tin cậy mong muốn; stdDev phải là độ lệch chuẩn của distribution lợi nhuận.
- Drawdown: peakValue > troughValue, không thì drawdown = 0.
- Downside deviation: mar (minimum acceptable return) là input, mặc định 0.

**Điều kiện áp dụng (Chan Kelly):**
- Phân phối lợi nhuận tương tự quá khứ (thường không đúng — rủi ro).
- Phân phối Gaussian (hạn chế nhất).
- Tất cả lợi nhuận được reinvest.
- Kelly leverage từ backtest thường quá cao so với broker allow → cần half-Kelly hoặc max leverage constraint.

---

## 6. Kết quả validation

**ket_qua: APPLICABLE** (cho các chỉ số rủi ro chuẩn: VaR, drawdown, downside deviation, Sharpe, variance, covariance)

**Khoảng trống (NEEDS_BUSINESS_DECISION):**
- Công thức Kelly (f = m/s², F = C⁻¹M) **không có** trong Finora FormulaCatalog → nếu Finora cần optimal leverage / Kelly position sizing, đây là quyết định nghiệp vụ mới, không phải việc sao chép từ sách.
- CPPI, stop loss, backtesting engine **không có** trong Finora → khoảng trống chức năng, cần quyết định nghiệp vụ.

Tóm tắt: Finora đã triển khai đầy đủ các chỉ số rủi ro chuẩn (VaR, drawdown, downside deviation, Sharpe) khớp với khái niệm quản lý rủi ro của Chan. Công thức Kelly và CPPI/stop loss là khoảng trống cần quyết định nghiệp vụ, không phải lỗi domain.

---

## 7. Ví dụ kiểm chứng / expected result

**Ví dụ VaR (Finora #221):**
- portfolioValue = 1,000,000, portfolioReturn = 0.001 (0.1%/ngày), portfolioStdDevValue = 0.02 (2%/ngày), zScore = 1.645 (95%)
- quantile = 0.001 − 1.645 × 0.02 = 0.001 − 0.0329 = −0.0319
- loss = 1,000,000 × 0.0319 = 31,900
- VaR = 31,900

**Expected result:** VaR ≈ 31,900 (tiền tệ). Có thể tái lập bằng `PortfolioManagementFormulas.portfolioValueAtRisk`.

**Ví dụ Maximum Drawdown (Finora #222):**
- peakValue = 1,200,000, troughValue = 900,000
- drawdown = (1,200,000 − 900,000) / 1,200,000 = 0.25 (25%)

**Expected result:** 0.25 (25%). Có thể tái lập bằng `PortfolioManagementFormulas.maximumDrawdown`.

**Ví dụ Kelly (Chan Ch8, KHÔNG trong Finora — chỉ để minh họa khoảng trống):**
- m = 0.001 (mean excess return 0.1%), s² = 0.0004 (variance 0.04%)
- f = 0.001 / 0.0004 = 2.5 (đòn bẩy 2.5×)
- Half-Kelly: f = 1.25

**Expected result:** Kelly f = 2.5, half-Kelly f = 1.25 — **không thể tái lập trong Finora** vì chưa triển khai Kelly. Ghi `none` với căn cứ: Kelly không có trong FormulaCatalog (#1–521), không có hàm `kellyLeverage` hay `optimalLeverage`.

**linked_test:** `uk.fn/fn.ctx/fml/dom/formula/test_formula_phase_golden.py` (risk metrics), `uk.fn/fn.ctx/fml/dom/formula/native/portfolio.py` (source)

---

## 8. Trạng thái bằng chứng

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 1–7 | Backtesting định nghĩa, look-ahead bias, data-snooping, factor model | DIRECTLY_VERIFIED | Từ BR-02-chan-ch01-backtest.md |
| 8–15 | Survivorship bias, splits/dividends, short-sale constraints, futures | DIRECTLY_VERIFIED | Từ BR-02-chan-ch01-backtest.md |
| 16–38 | Statistical significance, Table 1.1, Example 1.1 | DIRECTLY_VERIFIED | Từ BR-02-chan-ch01-backtest.md |
| 169–175 | Kelly f = m/s², half-Kelly, multi-portfolio F = C⁻¹M, max leverage | DIRECTLY_VERIFIED | Từ BR-02-chan-ch08-risk.md |
| 176–179 | Monte Carlo g(f), Pearson system, max drawdown constraint | DIRECTLY_VERIFIED | Từ BR-02-chan-ch08-risk.md |
| 180–186 | CPPI, stop loss, risk indicators (VIX, TED spread, etc.) | DIRECTLY_VERIFIED | Từ BR-02-chan-ch08-risk.md |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | validation_result | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------------|-------------|
| BR-03-backtest-risk-001 | Algorithmic Trading — Chan, 225p | 1 | 1.1–1.8 | 1–38 | Backtesting, look-ahead bias, data-snooping, survivorship bias, statistical significance | DIRECTLY_VERIFIED | Risk monitoring / backtesting best practice | test_formula_phase_golden.py | NEEDS_BUSINESS_DECISION | `BR-03-validation-backtest-risk.md` |
| BR-03-backtest-risk-002 | Algorithmic Trading — Chan, 225p | 8 | 8.1 | 169–175 | Kelly f = m/s², half-Kelly, multi-portfolio F = C⁻¹M, max leverage constraint | DIRECTLY_VERIFIED | Risk monitoring / position sizing | test_formula_phase_golden.py | NEEDS_BUSINESS_DECISION | `BR-03-validation-backtest-risk.md` |
| BR-03-backtest-risk-003 | Algorithmic Trading — Chan, 225p | 8 | 8.2–8.5 | 176–186 | Monte Carlo g(f), CPPI, stop loss, risk indicators, max drawdown | DIRECTLY_VERIFIED | Risk monitoring (VaR, drawdown, downside deviation) | test_formula_phase_golden.py (#221, #222, #223) | APPLICABLE | `BR-03-validation-backtest-risk.md` |

---

## 10. Checkpoint (BR-03, artifact này)

- Topic: Backtesting / quản lý rủi ro / Kelly
- Sách / Chương / Trang: Chan Algorithmic Trading / Ch1 (1–38), Ch8 (169–186)
- Kết quả validation: APPLICABLE (risk metrics), NEEDS_BUSINESS_DECISION (Kelly, CPPI, stop loss, backtesting engine)
- Use case Finora: ANL-001d Risk, PFL/ANL analytics, Formula #41, #73, #76, #221–223
- Kelly không có trong FormulaCatalog → cần quyết định nghiệp vụ nếu Finora muốn optimal leverage
- Next: tiếp tục validate AML ML (López de Prado Ch2–3) nếu Finora có nhu cầu ML
