# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3d: Method Registry (tổng hợp 16 cuốn sách)

> **Nguồn:** `.claude/knowledge/books/` + `.claude/work/bookresearch/extract/` + `evidence-registry.md`.
> **Quy tắc:** Mỗi method cần `method_id`, `name`, `business_problem`, `input`, `validation`, `processing`, `calculation`, `output`, `interpretation`, `limitation`, `alternative`, `source_traceability`. KHÔNG phát minh method chỉ vì sách nhắc.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_METHOD_REGISTRY.md`.

---

## 1. Schema của mỗi method record

| Trường | Ý nghĩa |
|--------|---------|
| `method_id` | ID ổn định, dạng `MTH-<NNN>` |
| `name` | Tên phương pháp |
| `business_problem` | Vấn đề nghiệp vụ cần giải quyết |
| `input` | Dữ liệu đầu vào |
| `validation` | Điều kiện hợp lệ |
| `processing` | Quy trình xử lý |
| `calculation` | Cách tính |
| `output` | Kết quả |
| `interpretation` | Ý nghĩa kết quả |
| `limitation` | Giới hạn |
| `alternative` | Phương pháp thay thế |
| `source_traceability` | `{book | chapter | section | page | evidence_id}` |

---

## 2. Method Registry

### MTH-001 Mean-Variance Portfolio Construction
- **name:** Mean-Variance Portfolio Construction (Markowitz)
- **business_problem:** Xây dựng danh mục đầu tư tối ưu theo trade-off lợi nhuận kỳ vọng vs rủi ro (phương sai).
- **input:** Expected returns vector μ, covariance matrix Σ, target return or risk aversion, weight constraints (sum=1, short sale allowed/not).
- **validation:** Σ positive definite; weight constraints consistent; number of observations > number of assets (for sample Σ).
- **processing:** Xác định efficient frontier qua tối ưu hóa phương sai với ràng buộc return mục tiêu; chọn danh mục tối ưu theo hàm tiện ích/CML.
- **calculation:** Min Var(rp) = xᵀSx subject to xᵀμ = target return, 1ᵀx = 1; GMVP x = S⁻¹1/(1ᵀS⁻¹1); CML tangency portfolio.
- **output:** Trọng số danh mục tối ưu, expected return, volatility, Sharpe ratio, efficient frontier curve.
- **interpretation:** Mỗi điểm trên frontier là danh mục không bị chi phối; CML cho danh mục kết hợp với tài sản không rủi ro.
- **limitation:** Nhạy với estimation error của μ & Σ; Σ mẫu ổn định yếu khi N lớn; Gaussian assumption.
- **alternative:** Single-index/multi-index model, shrinkage covariance, Black-Litterman, Risk Parity.
- **source_traceability:** Elton … Ch.4-9; Benninga 4th, Ch.8-10, pp.197-267.
- **evidence_ids:** `BR-02-benninga-ch08-Portfolio-*`, `BR-02-benninga-ch09-Efficient-*`, `BR-02-benninga-ch10-VarCov-*`

### MTH-002 Covariance Matrix Estimation (Alternatives to Sample)
- **name:** Covariance Matrix Estimation (Sample / Single-Index / Constant Correlation / Shrinkage)
- **business_problem:** Ước lượng ma trận covariance ổn định khi dữ liệu ít (N gần hoặc > T).
- **input:** Excess return matrix A (M×N), sample covariance S.
- **validation:** M > N for sample S; factor model assumptions for single-index.
- **processing:** Tính S = AᵀA/(M−1); nếu ổn định yếu → dùng single-index model (beta + residual variance), constant correlation, hoặc shrinkage methods.
- **calculation:** S_sample = AᵀA/(M−1); SIM: S = ββᵀσM² + D (diagonal residual variances); Constant Correlation: off-diagonal = ρ̄σiσj; Shrinkage: S_shrunk = λ·S_target + (1−λ)·S_sample.
- **output:** Ma trận covariance ổn định S dùng cho portfolio optimization.
- **interpretation:** Sample S là estimator trực tiếp nhưng ổn định yếu; alternatives giảm variance giá bị bias nhỏ.
- **limitation:** Single-index giả định thành phần riêng không tương quan (có thể vi phạm); shrinkage cần chọn λ.
- **alternative:** Factor models (multi-index), PCA, random matrix theory, Bayesian covariance.
- **source_traceability:** Benninga 4th, Ch.10 §10.5-10.8, pp.261-267; Elton … Ch.7-9.
- **evidence_ids:** `BR-02-benninga-ch10-VarCov-001`, `BR-02-benninga-ch10-VarCov-003`

### MTH-003 WACC Estimation
- **name:** Weighted Average Cost of Capital Estimation
- **business_problem:** Ước lượng tỷ lệ chiết khấu rủi ro phù hợp với rủi ro dòng tiền tự do của doanh nghiệp.
- **input:** Giá trị thị trường cổ phần E, giá trị thị trường nợ D, thuế T_C, chi phí nợ rD (Method 1: báo cáo tài chính; Method 2: rating-adjusted yield), chi phí cổ phần rE (CAPM).
- **validation:** E, D known (market value); T_C known; rD estimable; rE via CAPM beta.
- **processing:** Tính rE bằng CAPM (rf + β·MRP); tính rD (Method 1/2); kết hợp theo WACC = (E/V)·rE + (D/V)·rD·(1−T_C); chạy sensitivity analysis (WACC là "art").
- **calculation:** WACC = (E/V)·rE + (D/V)·rD·(1−TC); V = E + D.
- **output:** WACC (%); dùng làm tỷ lệ chiết khấu cho DCF/FCF.
- **interpretation:** WACC là hurdle rate cho đầu tư; giảm khi thuế tăng (thue shield); nhạy với cấu trúc vốn & rD/rE.
- **limitation:** Giả định target capital structure ổn định; rD & rE estimation noise; Benninga Method 1/2 vs Finora Damodaran-based Kd = Rf + Spread (variant, ghi nhận, không đổi logic).
- **alternative:** Damodaran-based cost of debt (Rf + Spread), APV (adjusted present value).
- **source_traceability:** Benninga 4th, Ch.3 §3.5-3.14, pp.77-81; Benninga 5th, Ch.3 §3.1, PDF p109.
- **evidence_ids:** `BR-02-benninga-ch03-WACC-001`, `BR-02-benninga-ch03-WACC-002`, `BR-02-benninga5-WACC-001`

### MTH-004 DCF Valuation (Free Cash Flow to Firm)
- **name:** DCF Valuation (FCFF to Firm)
- **business_problem:** Định giá doanh nghiệp (giá trị EV) bằng giá trị hiện tại của FCF tương lai.
- **input:** Dự báo FCF (từ consolidated statement of cash flows hoặc pro forma statements), WACC, terminal growth g, dự báo n năm.
- **validation:** FCF có thể tính từ CFS/pro forma; WACC known; g < WACC.
- **processing:** Dự báo FCF n năm; tính terminal value (Gordon: TV = FCF×(1+g)/(WACC−g)); chiết khấu FCF và TV về hiện tại tại WACC; tổng = EV; trừ nợ, cộng tiền -> equity value.
- **calculation:** EV = Σ FCFt/(1+WACC)^t + TV/(1+WACC)^n; TV = FCF_n×(1+g)/(WACC−g).
- **output:** Enterprise Value (EV), Equity Value, giá trên mỗi cổ phiếu.
- **interpretation:** EV là giá trị toàn bộ hoạt động kinh doanh; terminal value thường chiếm phần lớn tổng giá trị → nhạy với g & WACC.
- **limitation:** Rất nhạy với WACC & g; pro forma cần nhất quán; không bắt thay đổi cấu trúc vốn; Gordon g < WACC.
- **alternative:** Multiples valuation, book value approach, efficient markets approach, Adjusted Present Value (APV).
- **source_traceability:** Benninga 5th, Ch.2 §2.5-2.6, PDF pp.89-90, 102-103; Benninga 4th, Ch.4, pp.117-126.
- **evidence_ids:** `BR-02-benninga5-DCF-001`

### MTH-005 IRR & NPV Investment Decision
- **name:** Net Present Value & Internal Rate of Return Decision Rule
- **business_problem:** Quyết định chấp nhận/từ chối dự án đầu tư dựa trên dòng tiền và tỷ lệ chiết khấu.
- **input:** Dãy dòng tiền CFt (t=0..n), discount rate r (opportunity cost/WACC).
- **validation:** CFt dated & known; r known; ít nhất một dấu thay đổi trong CF (cho unique IRR).
- **processing:** Tính NPV = CF0 + Σ CFt/(1+r)^t; tìm IRR làm NPV = 0 (solver Newton-Raphson/bisection hoặc Excel IRR()); chấp nhận nếu NPV > 0 (hoặc IRR > r).
- **calculation:** NPV; IRR = rate r where NPV = 0.
- **output:** NPV (đơn vị tiền tệ), IRR (%).
- **interpretation:** NPV > 0 → tạo giá trị sở hữu thuần; IRR > r → dự án sinh lời so với opportunity cost.
- **limitation:** Multiple IRR (nhiều dấu thay đổi); IRR giả định reinvest tại IRR; NPV trực tiếp cho giá trị tiền tệ (Ưu tiên NPV khi mâu thuẫn).
- **alternative:** Payback period, profitability index, discounted payback.
- **source_traceability:** Benninga 5th, Ch.1 §1.3, PDF p58; pp.18-19 (NPV).
- **evidence_ids:** `BR-02-benninga5-IRR-001`

### MTH-006 Gordon Growth Terminal Value
- **name:** Gordon Growth Terminal Value
- **business_problem:** Ước lượng giá trị cuối (terminal value) của doanh nghiệp sau khoảng dự báo với tăng trưởng vĩnh viễn constant.
- **input:** FCF năm cuối dự báo, WACC, tốc độ tăng trưởng vĩnh viễn g.
- **validation:** g < WACC; g合理 (thường <= tăng trưởng GDP dài hạn).
- **processing:** Áp dụng công thức Gordon TV = FCF×(1+g)/(WACC−g); chiết khấu về hiện tại tại WACC.
- **calculation:** TV = FCF_last×(1+g)/(WACC − g); PV(TV) = TV/(1+WACC)^n.
- **output:** Terminal value (đơn vị tiền tệ), PV của terminal value.
- **interpretation:** Terminal value chiếm phần lớn tổng giá trị doanh nghiệp → nhạy cực cao với g & WACC.
- **limitation:** Giả định tăng trưởng vĩnh viễn constant (không thực tế); g < WACC bắt buộc; Finora áp dụng firm-level variant (FCFF/WACC) khác sách dividend/rE (equity-level — ghi variant).
- **alternative:** Exit multiple method, liquidation value, multi-stage growth.
- **source_traceability:** Benninga 5th, Ch.3 §3.6 + Abnormal Growth, PDF pp.110, 123.
- **evidence_ids:** `BR-02-benninga5-GordonTV-001`

### MTH-007 Empirical Quantile VaR
- **name:** Empirical Quantile VaR (Nonparametric)
- **business_problem:** Định lượng rủi ro tối đa khả fi của một vị thế/danh mục trong một khoảng tin cậy, không đặt giả định phân phối.
- **input:** Lịch sử lợi nhuận/lỗ của danh mục (T quan sát), mức tin cậy p (ví dụ 95%, 99%).
- **validation:** Lịch sử đại diện cho tương lai; đủ số quan sát cho lower tail.
- **processing:** Sắp xếp lợi nhuận tăng dần; lấy lower-tail order statistic r(np) làm VaR; CVaR = trung bình các giá trị dưới VaR (tail mean).
- **calculation:** VaR = r(np) (lower-tail order statistic); CVaR = E[lỗ | lỗ > VaR].
- **output:** VaR (% lỗ), CVaR (% lỗ tail).
- **interpretation:** VaR là ngưỡng lỗ không vượt qua với xác suất p; CVaR mô tả severity lỗ vượt quá VaR.
- **limitation:** VaR không subadditive; không mô tả severity (cần CVaR); phụ thuộc vào khoảng lịch sử; Gaussian/không phân phối đều có thể sai.
- **alternative:** Parametric VaR (GARCH/RiskMetrics), Monte Carlo VaR, Historical Simulation, CVaR/Expected Shortfall (subadditive).
- **source_traceability:** Tsay … Ch.7 §7.4, book pp.298-299 = PDF pp.323-324.
- **evidence_ids:** `BR-02-tsay-empVaR-001`

### MTH-008 Kelly Optimal Leverage / Position Sizing
- **name:** Kelly Criterion (Optimal Leverage & Multi-Portfolio Allocation)
- **business_problem:** Xác định đòn bẩy tối đa & phân bổ vốn giữa các chiến lược/danh mục để tối đa hóa tăng trưởng chक्र hợp kép.
- **input:** Mean excess return m, variance s² (single strategy); covariance matrix C & mean excess returns M (multi-portfolio); max leverage constraint Fmax.
- **validation:** Phân phối Gaussian (cho f = m/s²); mean & variance estimable; Fmax known.
- **processing:** Tính f = m/s²; nếu f > Fmax → giới hạn tại Fmax; half-Kelly (f/2) khuyên dùng; multi-portfolio F = C⁻¹M; xem Kelly là upper bound, không phải mức bắt buộc.
- **calculation:** f = m/s²; F = C⁻¹M.
- **output:** Đòn bẩy tối đa f (%), vector đòn bẩy F cho các danh mục.
- **interpretation:** Kelly tạo highest compounded growth rate nhưng rất nhạy với estimation error; overestimated mean hoặc underestimated variance → ruin; nên dùng làm upper bound hoặc half-Kelly.
- **limitation:** Gaussian assumption thường sai (heavy tails, black swans); estimation error khốc liệt; Finora dùng drift-based sizing (không phải Kelly → DOMAIN_GAP, ghi nhận).
- **alternative:** Half-Kelly, drift-based sizing (Finora hiện tại), CPPI, stop loss, volatility targeting.
- **source_traceability:** Chan, Algorithmic Trading, Ch.8 §Kelly, book p172 = PDF p190.
- **evidence_ids:** `BR-02-chan-Kelly-001`

### MTH-009 Backtesting & Automated Execution
- **name:** Backtesting & Automated Execution
- **business_problem:** Xác thực chiến thuật giao dịch trên dữ liệu lịch sử trước khi triển khai thực tế, tránh các sai lầm backtest.
- **input:** Lịch sử giá (tick/bar), quy tắc sinh tín hiệu, chi phí giao dịch, ràng buộc short sale, futures continuous contracts.
- **validation:** Không look-ahead bias; không survivorship bias; không data-snooping; primary vs consolidated prices rõ ràng.
- **processing:** Chạy chiến thuật trên dữ liệu lịch sử; tính các chỉ số hiệu suất (return, Sharpe, drawdown); kiểm định ý nghĩa thống kê; sensitivity với chi phí & slippage.
- **calculation:** Return danh mục, Sharpe, Max-DD, statistical significance (t-stat, p-value).
- **output:** Backtest report, chỉ số hiệu suất, các cảnh báo bias.
- **interpretation:** Backtest tốt không đảm bảo thực tế tốt (overfitting, regime shift); cần out-of-sample & walk-forward validation.
- **limitation:** Look-ahead/survivorship/data-snooping bias có thể làm lợi nhuận ảo; regime shift làm lịch sử không đại diện tương lai.
- **alternative:** Walk-forward analysis, Monte Carlo simulation, out-of-sample testing, paper trading.
- **source_traceability:** Chan, Algorithmic Trading, Ch.1, book pp.1-38.
- **evidence_ids:** `BR-02-chan-ch01-Backtest-001`, `BR-02-chan-ch01-Backtest-002`, `BR-02-chan-ch01-Backtest-003`

### MTH-010 Risk Parity Allocation
- **name:** Risk Parity Allocation
- **business_problem:** Phân bổ vốn sao cho mỗi tài sản/lớp tài sản đóng góp bằng nhau vào tổng rủi ro danh mục (risk diversification, không phải dollar diversification).
- **input:** Covariance matrix Σ, target risk contribution equal across assets.
- **validation:** Σ positive definite; optimization feasible.
- **processing:** Tối ưu hóa sao cho risk contribution_i = total risk / N (hoặc mục tiêu); dùng solver convex/nonconvex.
- **calculation:** Risk contribution_i = x_i · (Σx)_i / σp; đáp ứng risk contribution_i = target.
- **output:** Trọng số danh mục risk parity, risk contribution per asset.
- **interpretation:** Mỗi tài sản chịu cùng mức rủi ro, giảm sự trị đo của tài sản biến động cao trong tổng rủi ro.
- **limitation:** Cần covariance matrix ổn định; Finora PFL-002f/001 chưa model risk allocation (value-based Σ=100% → NOT_APPLICABLE, ghi nhận reference).
- **alternative:** Mean-variance optimization, equal weight, maximum diversification.
- **source_traceability:** Palomar … Ch.11 §11.2, book p292 = PDF p308.
- **evidence_ids:** `BR-02-palomar-RISKPARITY-001`

### MTH-011 Transaction Cost Modeling
- **name:** Transaction Cost Modeling (Fees + Slippage)
- **business_problem:** Ước lượng chi phí thực thi giao dịch (phí + trượt giá) trong backtest & tối ưu danh mục.
- **input:** Turnover, fee factor (bps), liquidity of assets, expected vs executed price.
- **validation:** Turnover known; liquidity known.
- **processing:** Tính T = fees + slippage; fees ≈ turnover × fee factor (1–30 bps); slippage = expected price − executed price (tài sản thanh khoản cao → slippage nhỏ hơn).
- **calculation:** T = fees + slippage.
- **output:** Tổng chi phí giao dịch (đơn vị tiền tệ hoặc % portfolio).
- **interpretation:** Chi phí giao dịch giảm lợi nhuận thực tế; cần mô hình hóa trong backtest thực tế.
- **limitation:** Finora dùng flat brokerFee (không model slippage/turnover-proportional — VN assumption, noted-variant); slippage khó ước lượng trước.
- **alternative:** Fixed fee per transaction, proportional fee, market impact models (Almgren-Chriss).
- **source_traceability:** Palomar … Ch.6 §6.1, book pp.149-150 = PDF pp.165-166.
- **evidence_ids:** `BR-02-palomar-TXNCOST-001`

### MTH-012 Information Ratio & Fundamental Law (Active Management)
- **name:** Information Ratio & Fundamental Law of Active Management
- **business_problem:** Định lượng cơ hội quản lý chủ động (IR = IC × Breadth) và giá trị tăng theo IR².
- **input:** Dự báo residual return, actual residual return (cho IC), benchmark, số lần áp dụng kỹ năng trong năm (Breadth).
- **validation:** IC calculable; Breadth ≥ 1; residual return not correlated with benchmark (assumption).
- **processing:** Tính IC = tương quan dự báo vs thực tế; Breadth = số lần độc lập sử dụng kỹ năng/năm; IR = IC × BR; giá trị cao nhất ∝ IR².
- **calculation:** IR = IC × BR; IR² = TDC × IC².
- **output:** IR, IC, Breadth, residual frontier (alpha vs residual risk).
- **interpretation:** IR lớn hơn → cơ hội quản lý chủ động lớn hơn; giá trị tăng theo bình phương IR.
- **limitation:** IC khó ước lượng chính xác; Breadth thường overestimated; residual uncorrelated với benchmark có thể sai; không model chi phí giao dịch.
- **alternative:** Passive indexing, factor tilting, Sharpe/Treynor (total risk vs benchmark risk).
- **source_traceability:** Grinold & Kahn, Active Portfolio Management (notes Yan), Ch.5-6, pp.6-10.
- **evidence_ids:** `BR-02-gt-IR-001`, `BR-02-gt-Fundamental-001`

### MTH-013 Maximum Drawdown Constraint
- **name:** Maximum Drawdown Constraint (CPPI / Stop Loss)
- **business_problem:** Giới hạn đòn bẩy hoặc vị thế sao Max-DD không vượt quá ngưỡng cho phép (rủi ro tuyệt đối).
- **input:** Lịch sử NAV, high-water mark, ngưỡng Max-DD cho phép (D).
- **validation:** Lịch sử NAV known; ngưỡng D known.
- **processing:** Tính D(t) = HWM − NAV; nếu Max-DD達 đến ngưỡng → giảm đòn bẩy (CPPI cap DD at −D) hoặc dừng (stop loss).
- **calculation:** D(t) = HWM(t) − NAV(t); Max-DD = max{normalized D(t)}.
- **output:** Max-DD (%), cảnh báo/ràng buộc đòn bẩy.
- **interpretation:** Max-DD là rủi ro tuyệt đối (suy giảm từ đỉnh lịch sử), path-dependent.
- **limitation:** Path-dependent (thứ tự kết quả quan trọng); backward-looking; không phân biệt thời gian hồi phục.
- **alternative:** VaR/CVaR, volatility targeting, stop loss, volatility targeting.
- **source_traceability:** Chan … Ch.8 §8.2, book pp.197-198; Palomar … Ch.6 §6.3.11, book pp.161-162 = PDF pp.177-178.
- **evidence_ids:** `BR-02-wp5-chan-Drawdown-001`, `BR-02-palomar-DRAWDOWN-001`

---

## 3. Thống kê method

| Chỉ số | Số lượng |
|--------|----------|
| Tổng method đã đăng ký | 13 |
| Đã map vào Finora domain | 10 (MTH-001..003, 004, 005, 006, 007, 008, 009, 011, 012, 013) |
| Đang tham chiếu (reference, chưa áp dụng) | 3 (MTH-010 Risk Parity, MTH-011 transaction cost variant, MTH-013 có partial) |
