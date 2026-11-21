# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3c: Formula Registry (tổng hợp 16 cuốn sách)

> **Nguồn:** `.claude/knowledge/books/` + `.claude/work/bookresearch/extract/` + `evidence-registry.md`.
> **Phân loại công thức:** Definition (định nghĩa), Derivation (khái quát), Estimation (ước lượng), Optimization (tối ưu hóa), Statistical (thống kê), Approximation (xấp xỉ), Conditional (điều kiện).
> **Quy tắc:** Mỗi công thức phải có ý nghĩa, biến số, đơn vị, điều kiện, nguồn, trang, ví dụ, giới hạn, test cases (nếu phù hợp). KHÔNG bịa công thức/số trang.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_FORMULA_REGISTRY.md`.

---

## 1. Schema của mỗi formula record

| Trường | Ý nghĩa |
|--------|---------|
| `formula_id` | ID ổn định, dạng `FML-<NNN>` |
| `name` | Tên công thức |
| `type` | Definition / Derivation / Estimation / Optimization / Statistical / Approximation / Conditional |
| `formula` | Công thức (MathML/LaTeX text) |
| `meaning` | Ý nghĩa kinh tế–tài chính của công thức |
| `variables` | Danh sách biến số + ý nghĩa + đơn vị |
| `conditions` | Điều kiện áp dụng / điều kiện biên |
| `limitations` | Giới hạn / khi KHÔNG nên dùng |
| `source` | `{book | chapter | section | page}` |
| `evidence_id` | evidence_id từ evidence-registry |
| `example` | Ví dụ tính toán (nếu có trong sách) |
| `test_case` | Test case kiểm chứng (nếu phù hợp) |

---

## 2. Formula Registry

### FML-001 Two-Asset Portfolio Return & Variance
- **name:** Two-Asset Portfolio Expected Return & Variance
- **type:** Definition
- **formula:** E(Rp) = XA·E(RA) + XB·E(RB); Var(Rp) = XA²·σA² + XB²·σB² + 2·XA·XB·σAB; where σAB = ρAB·σA·σB, XA + XB = 1
- **meaning:** Lợi nhuận kỳ vọng và phương sai của danh mục hai tài sản, cơ sở hiểu diversification (khi ρ < +1 thì phương sai danh mục < trung bình trọng số phương sai từng tài sản).
- **variables:** XA, XB (trọng số, không đơn vị, tổng = 1); E(RA), E(RB) (lợi nhuận kỳ vọng, %); σA, σB (độ lệch chuẩn, %); ρAB (hệ số tương quan, [-1,+1]); σAB (đồng phương sai, %²)
- **conditions:** Hai tài sản, tổng trọng số = 1; correlation known.
- **limitations:** Chỉ hai tài sản; mở rộng sang N tài sản cần ma trận covariance; giả định các tham số known & ổn định.
- **source:** Elton/Gruber/Brown/Goetzmann, MPT 9th, Ch.5, pp.78-82 (PDF)
- **evidence_id:** Elton Ch.5 extraction (new)
- **example:** Colonel Motors & Separated Edison (Elton Ch.5), correlation 0.5.
- **test_case:** Kiểm tra Var(Rp) ≥ 0; khi ρ = +1 thì Var(Rp) = (XA·σA + XB·σB)² (không có diversification benefit).

### FML-002 Efficient Frontier (Concavity)
- **name:** Efficient Frontier (concave function in E(R)–σ space)
- **type:** Definition / Optimization
- **formula:** Frontier = {p : không tồn tại p' sao cho E(Rp') ≥ E(Rp) và σp' ≤ σp với ít nhất một bất đẳng thức nghiêm}; hàm concave từ GMVP đến max-return portfolio.
- **meaning:** Tập hợp danh mục không bị chi phối (dominant), ranh giới trên của khả năng lợi nhuận–rủi ro.
- **variables:** E(Rp) (lợi nhuận kỳ vọng danh mục, %); σp (độ lệch chuẩn danh mục, %)
- **conditions:** Danh mục khả thi (trọng số tổng = 1, tùy theo ràng buộc short sale).
- **limitations:** Hình dạng phụ thuộc vào ràng buộc short sale & lãi suất vay/cho khác nhau; input estimation error làm frontier bị sai lệch lớn.
- **source:** Elton … Ch.5, pp.78-82 (PDF); Benninga 4th, Ch.9, pp.221-250
- **evidence_id:** `BR-02-benninga-ch09-Efficient-*`
- **example:** Figure 5.9/5.12 (Elton Ch.5) — efficient frontier concave, không chứa convex region.
- **test_case:** Kiểm tra concavity của frontier; kiểm tra không có interior portfolio trên frontier.

### FML-003 Global Minimum Variance Portfolio (Merton formula)
- **name:** Global Minimum Variance Portfolio (GMVP)
- **type:** Optimization
- **formula:** xGMVP = S⁻¹1 / (1ᵀS⁻¹1), where S = sample variance–covariance matrix, 1 = vector đơn vị
- **meaning:** Trọng số danh mục có phương sai thấp nhất trong tất cả danh mục khả thi (không ràng buộc return mục tiêu).
- **variables:** S (ma trận covariance N×N, %²); 1 (vector có tất cả phần tử = 1); xGMVP (trọng số GMVP, %)
- **conditions:** S nghịch được (positive definite, cần số quan sát > số tài sản hoặc regularization).
- **limitations:** S mẫu ổn định yếu khi N lớn so với T; GMVP có thể short sale mạnh; cần shrinkage/alternative covariance (single-index, constant correlation) khi S ổn định yếu.
- **source:** Benninga 4th, Ch.10 §10.4, pp.259-261
- **evidence_id:** `BR-02-benninga-ch10-VarCov-002`
- **example:** Merton's formula, GMVP statistics (Benninga Ch.10).
- **test_case:** Kiểm tra 1ᵀxGMVP = 1; Kiểm tra Var(xGMVP) = 1/(1ᵀS⁻¹1).

### FML-004 Covariance Matrix (Sample)
- **name:** Sample Variance–Covariance Matrix
- **type:** Estimation / Statistical
- **formula:** S = AᵀA / (M − 1), where A = excess return matrix (M observations × N assets), M = số quan sát
- **meaning:** Ma trận ước lượng covariance giữa các lợi nhuận tài sản từ dữ liệu lịch sử.
- **variables:** A (ma trận lợi nhuận dư, M×N); S (ma trận covariance N×N, %²); M (số quan sát); N (số tài sản)
- **conditions:** M > N (để S positive definite); returns i.i.d. trong khoảng ước lượng.
- **limitations:** ổn định yếu khi N gần M; chứa nhiều sai số ước lượng; cần alternative (single-index, constant correlation, shrinkage).
- **source:** Benninga 4th, Ch.10 §10.2-10.3, pp.251-258
- **evidence_id:** `BR-02-benninga-ch10-VarCov-001`
- **example:** Four-asset example (Benninga Ch.10).
- **test_case:** Kiểm tra S đối xứng, đường chéo = phương sai từng tài sản.

### FML-005 NPV (Net Present Value)
- **name:** Net Present Value
- **type:** Definition
- **formula:** NPV = CF0 + Σ CFt/(1+r)^t, t = 1..n
- **meaning:** Gia trị hiện tại thuần của một dãy dòng tiền; đại diện tăng trưởng sở hữu thuần mua quyền nhận dòng tiền; trong thị trường cạnh tranh NPV ≈ 0.
- **variables:** CFt (dòng tiền tại kỳ t, đơn vị tiền tệ); r (tỷ lệ chiết khấu, %/kỳ); n (số kỳ); CF0 (dòng tiền kỳ 0, thường là chi đầu tư, âm)
- **conditions:** r known & constant (hoặc có cấu trúc kỳ); CFt dated & known.
- **limitations:** Rất nhạy với r; không bắt được sự linh hoạt thực thụ (real options); giả định r không đổi qua thời gian.
- **source:** Benninga 5th, Ch.1 §1.3, PDF pp.18-19
- **evidence_id:** `BR-02-benninga5-IRR-001` (liên kết NPV/IRR)
- **example:** Dãy 5 dòng tiền 100, bán giá 250, r = 4%, NPV = 195.18.
- **test_case:** Kiểm tra NPV = 0 khi r = IRR; Kiểm tra NPV tăng khi r giảm.

### FML-006 IRR (Internal Rate of Return)
- **name:** Internal Rate of Return
- **type:** Definition / Estimation
- **formula:** IRR = giá trị r sao cho NPV(r) = Σ CFt/(1+r)^t = 0
- **meaning:** Lãi suất nội bộ, tỷ suất chính đương chỉnh dòng tiền; so sánh với opportunity cost/WACC để phán quyết đầu tư.
- **variables:** r (IRR, %/kỳ); CFt (dòng tiền, đơn vị tiền tệ)
- **conditions:** Dòng tiền có ít nhất một dấu thay đổi (để IRR duy nhất); multiple IRR có thể xảy ra khi nhiều dấu thay đổi.
- **limitations:** Multiple IRR problem; không tính được khi tất cả CF cùng dấu; giả định reinvest tại IRR (không thực tế); không trực tiếp cho giá trị tiền tệ (khác NPV).
- **source:** Benninga 5th, Ch.1 §1.3, PDF p58
- **evidence_id:** `BR-02-benninga5-IRR-001`
- **example:** IRR = compound rate r làm NPV = 0.
- **test_case:** Kiểm tra NPV(IRR) ≈ 0 (tolerance); Kiểm tra unique IRR khi một dấu thay đổi.

### FML-007 WACC (Weighted Average Cost of Capital)
- **name:** Weighted Average Cost of Capital
- **type:** Definition / Estimation
- **formula:** WACC = (E/V)·rE + (D/V)·rD·(1 − TC), where V = E + D
- **meaning:** Trung bình trọng số của chi phí cổ phần và chi phí nợ (sau thuế), trọng số bằng giá trị thị trường; tỷ lệ chiết khấu rủi ro phù hợp với rủi ro FCF.
- **variables:** E (giá trị thị trường cổ phần, đơn vị tiền tệ); D (giá trị thị trường nợ, đơn vị tiền tệ); V = E + D (giá trị tổng doanh nghiệp); rE (chi phí cổ phần, %); rD (chi phí nợ, %); TC (thuế thu nhập doanh nghiệp, %)
- **conditions:** Target capital structure known; corporate tax rate known; rD sau thuế = rD·(1−TC).
- **limitations:** Giả định cấu trúc mục tiêu ổn định; rD & rEestimation noise; WACC là "art" cần sensitivity analysis (Benninga); Finora dùng Damodaran-based Kd = Rf + Spread (khác Benninga Method 1/2 — ghi variant).
- **source:** Benninga 4th, Ch.3 §3.5-3.14, pp.77-81; Benninga 5th, Ch.3 §3.1, PDF p109
- **evidence_id:** `BR-02-benninga-ch03-WACC-*`, `BR-02-benninga5-WACC-001`
- **example:** Merck cost of debt, rating-adjusted yield, polynomial term structure R² = 0.4895.
- **test_case:** Kiểm tra WACC nằm giữa rD·(1−TC) và rE; Kiểm tra WACC giảm khi T_C tăng (nợ có thue shield).

### FML-008 CAPM (Cost of Equity)
- **name:** Capital Asset Pricing Model (Cost of Equity)
- **type:** Definition / Estimation
- **formula:** rE = rf + β·(E(rM) − rf) = rf + β·MRP
- **meaning:** Chi phí cổ phần = lãi suất không rủi ro + beta × thị phần rủi ro thị trường; beta đo rủi ro hệ thống so với thị trường.
- **variables:** rE (chi phí cổ phần, %); rf (lãi suất không rủi ro, %); β (hệ số beta, không đơn vị); E(rM) (lợi nhuận kỳ vọng thị trường, %); MRP = E(rM) − rf (thị phần rủi ro thị trường, %)
- **conditions:** Beta ổn định ước lượng được; SML hợp lý; nhà đầu tư đa dạng hóa hoàn toàn.
- **limitations:** Beta không ổn định theo thời gian; thực nghiệm CAPM có preserve; không giải thích anomaly (size, value, momentum); Finora & Benninga khớp công thức, nhưng Finora có thể dùng Kd khác (Rf + Spread).
- **source:** Benninga 5th, Ch.3 §3.7-3.8, PDF p111; Elton … Ch.13
- **evidence_id:** `BR-02-benninga5-CAPM-001`
- **example:** Ke = riskFreeRate + betaAdjusted × MRP (Finora ALGO-001 step 6a).
- **test_case:** Kiểm tra β = 1 → rE = E(rM); Kiểm tra β = 0 → rE = rf.

### FML-009 DCF Enterprise Value
- **name:** Discounted Cash Flow (Enterprise Value)
- **type:** Definition / Optimization
- **formula:** EV = PV of future FCFs discounted at WACC = Σ FCFt/(1+WACC)^t + TV/(1+WACC)^n
- **meaning:** Giá trị doanh nghiệp = giá trị hiện tại của các dòng tiền tự do tương lai chiết khấu theo WACC; FCF từ consolidated statement of cash flows hoặc pro forma statements.
- **variables:** FCFt (dòng tiền tự do kỳ t, đơn vị tiền tệ); WACC (tỷ lệ chiết khấu, %); TV (giá trị cuối, đơn vị tiền tệ); n (số kỳ dự báo)
- **conditions:** FCF có thể ước lượng từ CFS hoặc pro forma; WACC known; terminal growth g < WACC.
- **limitations:** Rất nhạy với WACC & g; terminal value chiếm phần lớn tổng giá trị; pro forma cần nhất quán; không bắt thay đổi cấu trúc vốn.
- **source:** Benninga 5th, Ch.2 §2.5-2.6, PDF pp.89-90, 102-103
- **evidence_id:** `BR-02-benninga5-DCF-001`
- **example:** EV từ consolidated statement of cash flows (Benninga Ch.4).
- **test_case:** Kiểm tra EV > 0 khi FCF > 0 & WACC > g; Kiểm tra EV giảm khi WACC tăng.

### FML-010 Gordon Growth Terminal Value
- **name:** Gordon Growth Terminal Value
- **type:** Definition / Approximation
- **formula:** rE = D/P0 + g; TV = FCF×(1+g)/(WACC − g), điều kiện g < WACC
- **meaning:** Mô hình Gordon dùng để ước lượng giá trị cuối (terminal value) với tăng trưởng vĩnh viễn constant g; Benninga áp dụng Gordon trên cổ phiếu (rE), Finora áp dụng cùng dạng công thức trên FCFF/WACC (firm-level EV — variant).
- **variables:** rE (chi phí cổ phần, %); D (lợi stemming, đơn vị tiền tệ); P0 (giá cổ phiếu hiện tại, đơn vị tiền tệ); g (tốc độ tăng trưởng vĩnh viễn, %); TV (giá trị cuối, đơn vị tiền tệ); WACC (tỷ lệ chiết khấu, %)
- **conditions:** g < WACC; tăng trưởng constant vĩnh viễn.
- **limitations:** Rất nhạy với g & WACC; giả định tăng trưởng vĩnh viễn constant (không thực tế); Finora áp dụng firm-level variant (FCFF/WACC) khác sách dividend/rE (equity-level).
- **source:** Benninga 5th, Ch.3 §3.6 + Abnormal Growth, PDF pp.110, 123
- **evidence_id:** `BR-02-benninga5-GordonTV-001`
- **example:** TV = FCFF×(1+g)/(WACC−g) (Finora ALGO-004).
- **test_case:** Kiểm tra TV > 0 khi WACC > g; Kiểm tra TV→∞ khi g → WACC.

### FML-011 CAGR (Compound Annual Growth Rate)
- **name:** Compound Annual Growth Rate
- **type:** Definition / Estimation
- **formula:** CAGR = (end/begin)^(1/n) − 1
- **meaning:** Tỷ lệ tăng trưởng trung bình hàng năm chक्र từ giá trị đầu đến cuối trong n kỳ; chỉ số mẫu nhạy (sample-sensitive).
- **variables:** end (giá trị cuối, đơn vị tiền tệ); begin (giá trị đầu, đơn vị tiền tệ); n (số kỳ); CAGR (%)
- **conditions:** begin > 0; end & begin cùng đơn vị; n ≥ 1.
- **limitations:** Sample-sensitive (suspect unless verified by other time spans); không mô tả độ biến động giữa các kỳ; không phải trung bình cộng của các kỳ tăng trưởng hàng năm.
- **source:** Benninga 5th, Ch.5, PDF p186
- **evidence_id:** `BR-02-benninga5-CAGR-001`
- **example:** CAGR = (B3/B12)^(1/9) − 1 = 4.93% (Merck sales).
- **test_case:** Kiểm tra CAGR = 0 khi end = begin; Kiểm tra CAGR > 0 khi end > begin.

### FML-012 Weak Stationarity Condition
- **name:** Weak Stationarity Condition
- **type:** Definition / Statistical
- **formula:** E(rt) = μ (constant); Cov(rt, rt−l) = γ(l) (chỉ phụ thuộc vào độ trễ l)
- **meaning:** Điều kiện tiên quyết để mô hình chuỗi thời gian (ARMA, GARCH); trung bình và tự covariance không đổi theo thời gian.
- **variables:** rt (lợi nhuận tại kỳ t, %); μ (trung bình, %); γ(l) (tự covariance độ trễ l, %²); l (độ trễ, kỳ)
- **conditions:** Chuỗi thời gian univariate; first two moments finite.
- **limitations:** Weak stationarity ≠ strict stationarity (trừ khi phân phối chuẩn); thực nghiệm cần kiểm tra qua subsample consistency.
- **source:** Tsay, Analysis of Financial Time Series 2nd, Ch.2 §2.1, pp.24-25 (PDF)
- **evidence_id:** Tsay Ch.2 extraction (new)
- **example:** Asset return series weakly stationary (Tsay Ch.2).
- **test_case:** Kiểm tra mean ổn định qua subsample; Kiểm tra autocovariance chỉ phụ thuộc vào lag.

### FML-013 Autocorrelation Function (ACF)
- **name:** Autocorrelation Function (lag-l)
- **type:** Definition / Statistical
- **formula:** ρ(l) = Cov(rt, rt−l) / Var(rt); ρ(0) = 1; ρ(−l) = ρ(l); |ρ(l)| ≤ 1; ước lượng mẫu: ρ̂(l) = Σ(rt−r̄)(rt−l−r̄) / Σ(rt−r̄)²
- **meaning:** Đo phụ thuộc tuyến tính giữa giá trị hiện tại và giá trị quá khứ của một chuỗi thời gian; cơ sở chọn mô hình ARMA.
- **variables:** rt (lợi nhuận kỳ t); r̄ (sample mean); l (độ trễ); ρ(l) (tự tương quan độ trễ l, [-1,+1])
- **conditions:** Weak stationarity; số quan sát đủ lớn.
- **limitations:** Chỉ đo phụ thuộc tuyến tính; không bắt được nonlinear dependence; bị ảnh hưởng bởi outliers.
- **source:** Tsay … Ch.2 §2.2, pp.25-26 (PDF)
- **evidence_id:** Tsay Ch.2 extraction (new)
- **example:** Sample ACF of mark/dollar exchange rate (Tsay Figure 3.3a).
- **test_case:** Kiểm tra ρ(0) = 1; Kiểm tra |ρ(l)| ≤ 1.

### FML-014 ARCH(1) Conditional Variance
- **name:** ARCH(1) Conditional Variance
- **type:** Definition / Statistical
- **formula:** at = σt·εt; σt² = α0 + α1·at−1², where α0 > 0, α1 ≥ 0; unconditional Var(at) = α0/(1 − α1) (nếu α1 < 1)
- **meaning:** Mô hình biến động điều kiện ARCH(1): biến động tại kỳ t phụ thuộc vào shock squared của kỳ trước; bắt được volatility clustering.
- **variables:** at (shock/lợi nhuận dư kỳ t, %); σt² (biến động điều kiện kỳ t, %²); εt (i.i.d. innovation, mean 0, variance 1); α0, α1 (tham số)
- **conditions:** α0 > 0, α1 ≥ 0; α1 < 1 (để unconditional variance hữu hạn).
- **limitations:** Chỉ một độ trễ shock; giả định εt chuẩn (nhân thực tế heavy tails); overfitting khi độ trễ lớn; không bắt leverage effect.
- **source:** Tsay … Ch.3 §3.4.1, pp.104-106 (PDF)
- **evidence_id:** `BR-02-tsay-GARCH-001`
- **example:** ARCH(1) properties, unconditional variance derivation (Tsay pp.104-106).
- **test_case:** Kiểm tra σt² > 0; Kiểm tra unconditional variance = α0/(1−α1) khi α1 < 1.

### FML-015 Empirical Quantile VaR
- **name:** Empirical Quantile VaR
- **type:** Definition / Statistical
- **formula:** VaR = lower-tail order statistic r(np) của phân phối lợi nhuận thực nghiệm; không đặt giả định phân phối cụ thể
- **meaning:** VaR là ngưỡng lỗ xuống dưới mức tin cậy α, ước lượng trực tiếp từ phân phối thực nghiệm (lower-tail order statistic).
- **variables:** r(np) (order statistic, %); p (mức tin cậy, %); n (số quan sát)
- **conditions:** Lịch sử quan sát đại diện cho tương lai; lower tail phù hợp với long position.
- **limitations:** VaR không subadditive (không khuyến khích diversification); không mô tả severity lỗ vượt quá VaR (cần CVaR); phụ thuộc vào khoảng lịch sử.
- **source:** Tsay … Ch.7 §7.4, book pp.298-299 = PDF pp.323-324
- **evidence_id:** `BR-02-tsay-empVaR-001`
- **example:** Empirical quantile VaR (Tsay Ch.7).
- **test_case:** Kiểm tra VaR là giá trị âm (lỗ) cho long position; Kiểm tra VaR_tăng khi p tăng (tin cậy cao hơn → ngưỡng lỗ lớn hơn).

### FML-016 Kelly Formula (Optimal Leverage)
- **name:** Kelly Formula (Optimal Leverage)
- **type:** Definition / Optimization
- **formula:** f = m/s² (Gaussian), where m = mean excess return, s² = variance of excess returns; multi-portfolio: F = C⁻¹M
- **meaning:** Đòn bẩy tối đa để tối đa hóa tỷ lệ tăng trưởng chক্র hợp kép của vốn; best viewed as upper bound; half-Kelly khuyên dùng.
- **variables:** f (đòn bẩy tối đa, không đơn vị); m (mean excess return, %); s² (variance of excess returns, %²); C (covariance matrix, %²); M (mean excess returns vector, %)
- **conditions:** Phân phối Gaussian (cho f = m/s²); mean & variance ổn định ước lượng được.
- **limitations:** Rất nhạy với estimation error; Gaussian assumption thường sai; Kelly là upper bound, không phải mức phải dùng; có thể dẫn đến ruin (max drawdown = −1) nếu đòn bẩy quá cao.
- **source:** Chan, Algorithmic Trading, Ch.8 §Kelly, book p172 = PDF p190
- **evidence_id:** `BR-02-chan-Kelly-001`
- **example:** Russell 1000/2000 Kelly leverage ~1.8; triple leveraged ETFs leverage 3 (nguy hiểm).
- **test_case:** Kiểm tra f > 0 khi m > 0; Kiểm tra f giảm khi s² tăng.

### FML-017 Information Ratio
- **name:** Information Ratio
- **type:** Definition / Statistical
- **formula:** IR = expected annual residual return / annual volatility of residual return (active risk)
- **meaning:** Đo cơ hội quản lý chủ động; ex-ante IR xác định residual frontier của quản lý so với benchmark.
- **variables:** IR (không đơn vị); residual return (lợi nhuận dư so với benchmark, %); active risk (độ lệch chuẩn của active return, %)
- **conditions:** Benchmark known; residual return calculable.
- **limitations:** IR có thể âm (ex-post); Reasonable ex-ante IR từ 0.5 đến 1.0; không model chi phí giao dịch.
- **source:** Grinold & Kahn, Active Portfolio Management (notes Yan), Ch.5, pp.6-8
- **evidence_id:** `BR-02-gt-IR-001`
- **example:** IR increases with √time.
- **test_case:** Kiểm tra IR > 0 khi residual return dương; Kiểm tra IR tăng khi active risk giảm.

### FML-018 Fundamental Law of Active Management
- **name:** Fundamental Law of Active Management
- **type:** Definition / Optimization
- **formula:** IR = IC × BR; IR² = TDC × IC² (additive in square IR)
- **meaning:** Hai nguồn của Information Ratio: Information Coefficient (kỹ năng dự báo) và Breadth (số lần áp dụng kỹ năng trong năm); giá trị cao nhất ∝ IR².
- **variables:** IR (không đơn vị); IC (tương quan dự báo vs thực tế, [-1,+1]); Breadth (số lần, không đơn vị); TDC (transfer coefficient, [-1,+1])
- **conditions:** IC > 0 (kỹ năng dự báo); Breadth ≥ 1.
- **limitations:** IC khó ước lượng chính xác; Breadth thường overestimated; residual uncorrelated với benchmark (có thể sai).
- **source:** Grinold & Kahn … Ch.6, pp.9-10
- **evidence_id:** `BR-02-gt-Fundamental-001`
- **example:** IR = IC × BR.
- **test_case:** Kiểm tra IR² tăng khi IC tăng hoặc BR tăng.

### FML-019 Sharpe Ratio
- **name:** Sharpe Ratio
- **type:** Definition / Statistical
- **formula:** SR = (wᵀμ − rf) / √(wᵀΣw), annualized: SR_annual = SR × √n
- **meaning:** Risk-adjusted expected excess return = excess return của danh mục chia độ lệch chuẩn tổng quát; Sharpe dùng total σ (Treynor dùng β).
- **variables:** w (trọng số danh mục, %); μ (mean returns vector, %); rf (lãi suất không rủi ro, %); Σ (covariance matrix, %²); n (số kỳ trên năm)
- **conditions:** Danh mục known; rf known; Σ positive definite.
- **limitations:** Phụ thuộc vào ước lượng μ & Σ; không phân biệt upside/downside volatility (Sortino/CVaR cải thiện); Sharpe không subadditive.
- **source:** Elton … Ch.26, PDF p682; Palomar … Ch.6 §6.3.4, book p158 = PDF p174
- **evidence_id:** `BR-02-elton9-Sharpe-001`, `BR-02-palomar-SHARPE-001`
- **example:** SR = (wᵀμ − rf)/√(wᵀΣw).
- **test_case:** Kiểm tra SR > 0 khi expected return > rf; Kiểm tra SR tăng khi excess return tăng hoặc volatility giảm.

### FML-020 Treynor Measure
- **name:** Treynor Measure
- **type:** Definition / Statistical
- **formula:** Treynor = (E(Rp) − Rf) / β
- **meaning:** Excess return của danh mục chia beta (rủi ro không thể loại bỏ); Sharpe counterpart khi risk = β thay vì total σ.
- **variables:** E(Rp) (lợi nhuận kỳ vọng danh mục, %); Rf (lãi suất không rủi ro, %); β (beta danh mục, không đơn vị)
- **conditions:** β ≠ 0; benchmark known.
- **limitations:** Chỉ ý nghĩa khi danh mục đa dạng hóa tốt (beta = rủi ro duy nhất quan trọng); không áp dụng cho danh mục có nhiều idiosyncratic risk.
- **source:** Elton … Ch.26, PDF p684
- **evidence_id:** `BR-02-elton9-Treynor-001`
- **example:** Treynor = excess return / β.
- **test_case:** Kiểm tra Treynor > 0 khi excess return dương & β > 0.

### FML-021 Maximum Drawdown
- **name:** Maximum Drawdown
- **type:** Definition / Statistical
- **formula:** D(t) = HWM(t) − NAV(t), HWM(t) = max{NAV(τ), τ∈[0,t]}; Max-DD = max{normalized D(t), t}
- **meaning:** Suy giảm tối đa từ đỉnh lịch sử (high-water mark) của NAV tích lũy; path-dependent measure.
- **variables:** NAV(t) (giá trị danh mục tại t, đơn vị tiền tệ); HWM (high-water mark, đơn vị tiền tệ); D(t) (drawdown tại t, đơn vị tiền tệ); Max-DD (lãi sụt tối đa, %)
- **conditions:** Lịch sử NAV known.
- **limitations:** Path-dependent (thứ tự kết quả quan trọng); không phân biệt thời gian-hồi phục (calmar ratio cần thêm); Max-DD là backward-looking.
- **source:** Chan … Ch.8 §8.2, book pp.197-198; Palomar … Ch.6 §6.3.11, book pp.161-162 = PDF pp.177-178
- **evidence_id:** `BR-02-wp5-chan-Drawdown-001`, `BR-02-palomar-DRAWDOWN-001`
- **example:** CPPI cap DD at −D.
- **test_case:** Kiểm tra D(t) ≥ 0; Kiểm tra Max-DD = max D(t).

### FML-022 Transaction Cost (Fees + Slippage)
- **name:** Transaction Cost Function
- **type:** Definition / Approximation
- **formula:** T = fees + slippage; fees ≈ proportional to turnover, fee factor typically 1–30 bps
- **meaning:** Chi phí giao dịch phân rẽ thành phí (fees) và trượt giá (slippage); fees ∝ turnover; slippage = chênh lệch giá kỳ vọng vs giá thực thi, tài sản thanh khoản cao có slippage nhỏ hơn.
- **variables:** T (tổng chi phí giao dịch, đơn vị tiền tệ); fees (phí giao dịch, đơn vị tiền tệ); slippage (trượt giá, đơn vị tiền tệ); turnover (lãi chu kỳ, %)
- **conditions:** Turnover known; liquidity known.
- **limitations:** Finora dùng flat brokerFee (không model slippage/turnover-proportional — VN assumption, noted-variant); slippage khó ước lượng trước.
- **source:** Palomar … Ch.6 §6.1, book pp.149-150 = PDF pp.165-166
- **evidence_id:** `BR-02-palomar-TXNCOST-001`
- **example:** Fee factor 1–30 bps (Interactive Brokers).
- **test_case:** Kiểm tra T ≥ fees; Kiểm tra fees tăng khi turnover tăng.

### FML-023 CVaR / Expected Shortfall
- **name:** Conditional Value at Risk (CVaR / Expected Shortfall)
- **type:** Definition / Statistical
- **formula:** CVaR = E[lỗ | lỗ > VaR] = giá trị kỳ vọng của đệm lỗ; subadditive
- **meaning:** Giá trị kỳ vọng của lỗ trong đệm tail (dưới VaR); subadditive (thỏa mãn kỳ vọng diversification), khắc phục khuyết điểm VaR không subadditive.
- **variables:** CVaR (giá trị kỳ vọng lỗ tail, %); VaR (ngưỡng lỗ, %); E[· | ·] (giá trị kỳ vọng có điều kiện)
- **conditions:** Phân phối lỗ known hoặc estimated; tail well-defined.
- **limitations:** Khó ước lượng hơn VaR (cần nhiều quan sát tail); không phổ biến bằng VaR trong thực hành.
- **source:** Palomar … Ch.6 §6.3.10, book p161 = PDF p177
- **evidence_id:** `BR-02-palomar-CVAR-001`
- **example:** CVaR = E[ | | VaR].
- **test_case:** Kiểm tra CVaR ≥ VaR (lỗ tail trung bình lớn hơn ngưỡng VaR); Kiểm tra subadditivity: CVaR(A+B) ≤ CVaR(A) + CVaR(B).

### FML-024 Risk Parity (Equal Risk Contribution)
- **name:** Risk Parity Portfolio
- **type:** Optimization
- **formula:** Mỗi tài sản i đóng góp cùng mức rủi ro vào tổng danh mục (risk contribution equal across assets), không nhất thiết trọng số bằng nhau
- **meaning:** Phân bổ theo rủi ro (risk diversification) thay vì theo tiền (dollar diversification); mỗi asset class đóng góp bằng nhau vào total risk.
- **variables:** risk contribution_i (đóng góp rủi ro của tài sản i, %); total risk (rủi ro danh mục, %)
- **conditions:** Covariance matrix known; optimization feasible.
- **limitations:** Finora PFL-002f/001 chưa model risk allocation (value-based, Σ=100% — NOT_APPLICABLE); cần covariance matrix ổn định.
- **source:** Palomar … Ch.11 §11.2, book p292 = PDF p308
- **evidence_id:** `BR-02-palomar-RISKPARITY-001`
- **example:** Equal risk contribution per asset (risk diversification, not dollar).
- **test_case:** Kiểm tra risk contribution_i bằng nhau (hoặc mục tiêu); Kiểm tra Σ weights = 100%.

---

## 3. Thống kê công thức

| Chỉ số | Số lượng |
|--------|----------|
| Tổng công thức đã đăng ký | 24 |
| Definition | 6 (FML-001, 002, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015, 016, 017, 018, 019, 020, 021, 022, 023) |
| Estimation | 4 |
| Optimization | 5 |
| Statistical | 8 |
| Approximation | 2 |
| Conditional | 1 |

> Phân loại trên không liêm tark (một công thức có thể thuộc nhiều type); bảng trên cho phân loại chính.
