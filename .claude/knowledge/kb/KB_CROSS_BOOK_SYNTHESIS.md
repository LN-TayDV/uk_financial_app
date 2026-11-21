# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3f: Cross-book Synthesis (hợp nhất tri thức xuyên 16 cuốn sách)

> **Nguồn:** Concept Registry (KB_CONCEPT_REGISTRY.md), Theory Registry (KB_THEORY_REGISTRY.md), Formula Registry (KB_FORMULA_REGISTRY.md), Method Registry (KB_METHOD_REGISTRY.md), Knowledge Graph (KB_KNOWLEDGE_GRAPH.md).
> **Quy tắc:** Không tạo 16 bản tóm tắt rời rạc. Không đồng nhất hóa quá mức. Hợp nhất kiến thức trùng lặp (Duplicate), kết nối kiến thức bổ sung (Complementary), giữ riêng phương pháp khác biệt (Alternative), phân tích mâu thuẫn (Conflict), bảo toàn đóng góp độc lập (Independent). Mỗi kết luận phải trạch nguồn (cuốn/chapter/trang + evidence_id).
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_CROSS_BOOK_SYNTHESIS.md`.

---

## 1. Bảng đối chiếu các chủ đề lớn xuyên sách

| Chủ đề | Elton (MPT) | Benninga | Tsay | Palomar | Chan | Grinold & Kahn | Kết luận tổng hợp |
|--------|-------------|----------|------|---------|------|----------------|-------------------|
| **Efficient Frontier / Mean-Variance** | Ch.4-9, VERIFIED — efficient frontier concave từ GMVP đến max-return portfolio, correlation ρ ∈ [−1,+1], two-asset portfolio | Ch.8-10, VERIFIED — efficient frontier, CML, market portfolio, GMVP = S⁻¹1/(1ᵀS⁻¹1), covariance matrix alternatives | N/A | Ch.6 — Markowitz mean-variance, maximum Sharpe ratio | N/A | N/A | **Concept chuẩn:** CON-001/002/003. Elton và Benninga đồng nhất về công thức nhưng Benninga đi sâu hơn về covariance matrix estimation (shrinkage, single-index). Palomar bổ sung maximum Sharpe ratio (1966). Không đồng nhất hóa: Elton&Benninga (full covariance), Palomar (Sharpe ratio extension), và Kelly-based (Chan) là 3 phương pháp khác nhau. |
| **CAPM / SML** | Ch.13, TOC_ONLY — Standard CAPM, prices and CAPM | Ch.3 §3.7-3.8, VERIFIED — rE = rf + β·MRP, SML; Ch.9 test SML | N/A | N/A | N/A | Ch.2, TOC_ONLY — Consensus Expected Returns: The CAPM | **Concept chuẩn:** CON-008. Elton (theory foundation) và Benninga (áp dụng vào WACC) bổ sung nhau. Không tạo 2 concept CAPM. Khác biệt: Elton tập trung vào lý thuyết cân bằng thị trường; Benninga tập trung vào ước lượng rE cho WACC. |
| **WACC** | N/A | Ch.3, VERIFIED — WACC = (E/V)·rE + (D/V)·rD·(1−TC), Method 1/2, sensitivity analysis | N/A | N/A | N/A | N/A | **Concept chuẩn:** CON-007. Chỉ Benninga có WACC chi tiết. Finora hiện dùng Damodaran-based Kd = Rf + Spread (variant, khác Benninga Method 1/2 — ghi nhận, không đồng nhất). |
| **DCF / FCF / Gordon TV** | N/A | Ch.2, VERIFIED — EV = PV of FCF @ WACC, FCF từ consolidated CFS, Gordon TV g < WACC | N/A | N/A | N/A | N/A | **Concept chuẩn:** CON-009/010/011. Chỉ Benninga có DCF đầy đủ. Khác biệt: sách dùng equity-level Gordon (rE = D/P0 + g), Finora áp dụng firm-level (FCFF/WACC — variant ghi nhận). |
| **Covariance Matrix** | N/A | Ch.10, VERIFIED — S = AᵀA/(M−1), sample covariance, shrinkage, single-index, constant correlation | N/A | N/A | N/A | N/A | **Concept chuẩn:** CON-029. Chỉ Benninga có chi tiết covariance matrix estimation. Palomar (covariance trong portfolio optimization) bổ sung nhưng không công thức chi tiết trong extraction. |
| **GARCH / Volatility** | N/A | Ch.28 (5th), VERIFIED (TOC) — VaR, GARCH | Ch.3, VERIFIED — ARCH(1): σt² = α0 + α1·at−1²; GARCH pp.113-122; volatility clustering | N/A | N/A | N/A | **Concept chuẩn:** CON-015. Tsay có công thức chi tiết ARCH/GARCH. Benninga 5th nhắc GARCH trong TOC (UNVERIFIED nội dung). Không đồng nhất: Tsay (econometric, conditional variance) vs Benninga (spreadsheet, Excel implementation — khác cấp độ). |
| **VaR** | N/A | N/A | Ch.7, VERIFIED — empirical quantile VaR, lower-tail order statistic, book pp.298-299 = PDF pp.323-324 | N/A | N/A | N/A | **Concept chuẩn:** CON-016. Chỉ Tsay có empirical VaR chi tiết. Palomar nhắc CVaR (ngoài VaR). |
| **CVaR / Expected Shortfall** | N/A | N/A | N/A | Ch.6 §6.3.10, VERIFIED — CVaR = E[lỗ | lỗ > VaR], subadditive | N/A | N/A | **Concept chuẩn:** CON-024. Chỉ Palomar có CVaR. Bổ sung cho VaR (Tsay) — CVaR khắc phục khuyết điểm non-subadditivity của VaR. |
| **Kelly / Optimal Leverage** | N/A | N/A | N/A | N/A | Ch.8, VERIFIED — f = m/s², half-Kelly, F = C⁻¹M, upper bound | N/A | **Concept chuẩn:** CON-017. Chỉ Chan có Kelly. Khác biệt: Kelly (growth-based, upper bound) vs MPT (risk-based, GMVP) — 2 phương pháp khác nhau, không đồng nhất. |
| **Information Ratio / Fundamental Law** | N/A | N/A | N/A | N/A | N/A | Ch.5-6, VERIFIED — IR = IC × BR, IR² = TDC × IC² | **Concept chuẩn:** CON-018/019. Chỉ Grinold & Kahn có. Bổ sung Sharpe/Treynor (Elton) — IR so với benchmark, Sharpe/Treynor so với total risk/rủi ro hệ thống. |
| **Sharpe / Treynor** | Ch.26, VERIFIED — Sharpe = excess return / total σ; Treynor = excess return / β | N/A | N/A | Ch.6 §6.3.4, VERIFIED — SR = (wᵀμ − rf)/√(wᵀΣw), annualized √n | N/A | N/A | **Concept chuẩn:** CON-021/022. Elton và Palomar đồng nhất công thức Sharpe. Khác biệt: Sharpe (total σ) vs Treynor (β) — dùng khác tùy mục đích (rủi ro tổng thể vs rủi ro hệ thống). |
| **Max-DD** | N/A | N/A | N/A | Ch.6 §6.3.11, VERIFIED — D = HWM − NAV, path-dependent | Ch.8 §8.2, VERIFIED — Max-DD ràng buộc Kelly, CPPI cap DD | N/A | **Concept chuẩn:** CON-020. Palomar (định nghĩa) và Chan (ràng buộc đòn bẩy) bổ sung nhau. |
| **Transaction Cost** | N/A | N/A | N/A | Ch.6 §6.1, VERIFIED — T = fees + slippage, fees 1–30 bps | N/A | N/A | **Concept chuẩn:** CON-023. Chỉ Palomar có chi tiết. Finora dùng flat brokerFee (không model slippage — VN variant, ghi nhận). |
| **Risk Parity** | N/A | N/A | N/A | Ch.11 §11.2, VERIFIED — equal risk contribution | N/A | N/A | **Concept chuẩn:** CON-025. Chỉ Palomar. Finora PFL-002f/001 chưa model risk allocation (value-based, Σ=100% → NOT_APPLICABLE, reference only). |
| **Mean Reversion / Momentum** | N/A | N/A | N/A | N/A | Ch.2-7, VERIFIED (TOC + content) — ADF, Hurst, Variance Ratio, half-life; roll returns, news sentiment, order flow, HFT | N/A | **Concept chuẩn:** CON-026. Chỉ Chan có. Independent contribution (algorithmic trading domain, không liên quan trực tiếp đến MPT). |
| **Backtesting** | N/A | N/A | N/A | N/A | Ch.1, VERIFIED — look-ahead, survivorship, data-snooping bias | N/A | **Concept chuẩn:** CON-027. Chỉ Chan có. Independent contribution. |
| **Market Microstructure** | N/A | N/A | Ch.5, TOC_ONLY — nonsynchronous trading, bid-ask spread | N/A | N/A | N/A | **Concept chuẩn:** CON-028. Harris (full) và Tsay Ch.5 (TOC_ONLY) bổ sung nhau. |
| **Systematic vs Unsystematic Risk** | N/A | N/A | N/A | N/A | N/A | N/A | **Concept chuẩn:** CON-034. Chỉ Theory_and_Practice_06_01 p.15 có. Independent contribution. |
| **Stationarity / ACF** | N/A | N/A | Ch.2, VERIFIED — weak stationarity, ACF definition | N/A | N/A | N/A | **Concept chuẩn:** CON-013/014. Chỉ Tsay. Precondition cho ARMA/GARCH. |

---

## 2. Phân loại năm loại quan hệ (theo §6.1)

### 2.1 Duplicate Knowledge (trùng lặp thực sự — hợp nhất thành 1 concept chuẩn)

| Concept | Các tác giả trùng lặp | Điều kiện hợp nhất | Những khác biệt được bảo toàn |
|---------|----------------------|-------------------|------------------------------|
| CON-001 Efficient Frontier | Elton, Benninga | Công thức mean-variance, efficient frontier concave | Elton: full frontier, short sale cases; Benninga: covariance matrix estimation, shrinkage; Palomar: maximum Sharpe ratio extension |
| CON-008 CAPM | Elton, Benninga | rE = rf + β·(E(rM)−rf) | Elton: lý thuyết cân bằng, SML; Benninga: áp dụng vào WACC, test SML regression |
| CON-021 Sharpe Ratio | Elton, Palomar | SR = excess return / total σ | Elton: performance measure vs risk-free; Palomar: optimization objective, annualized √n |
| CON-029 Covariance Matrix | Benninga (chi tiết), Palomar (dùng trong optimization) | Var(rp) = xᵀSx | Benninga: sample + alternatives (shrinkage, single-index); Palomar: dùng S trong optimization, không chi tiết estimation |

### 2.2 Complementary Knowledge (bổ sung — kết nối để hiểu đầy đủ hơn)

| Concept chính | Bổ sung bởi | Nội dung bổ sung | evidence_id |
|---------------|-------------|------------------|-------------|
| CON-001 Efficient Frontier | CON-029 Covariance Matrix | Covariance matrix S là input của frontier optimization | `BR-02-benninga-ch10-VarCov-001` |
| CON-007 WACC | CON-008 CAPM | rE từ CAPM là thành phần của WACC | `BR-02-benninga5-CAPM-001` |
| CON-009 DCF | CON-007 WACC, CON-011 Gordon TV | WACC là tỷ lệ chiết khấu; Gordon TV là terminal value | `BR-02-benninga5-DCF-001` |
| CON-016 VaR | CON-024 CVaR | CVaR khắc phục khuyết điểm non-subadditivity của VaR | `BR-02-palomar-CVAR-001` |
| CON-017 Kelly | CON-020 Max-DD | Max-DD ràng buộc Kelly leverage (ruin nếu quá cao) | `BR-02-chan-Kelly-001` |
| CON-018 IR | CON-019 Fundamental Law | IR² = TDC × IC² mở rộng IR | `BR-02-gt-Fundamental-001` |

### 2.3 Alternative Methodologies (phương pháp thay thế — giữ riêng, bảng so sánh)

| Vấn đề | Phương pháp A | Phương pháp B | Phương pháp C | Điều kiện chọn |
|--------|--------------|--------------|--------------|----------------|
| **Portfolio optimization** | Mean-Variance (Elton/Benninga) — tối ưu return vs σ | Risk Parity (Palomar) — phân bổ theo rủi ro bằng nhau | Kelly (Chan) — tối ưu tăng hợp kép | Mean-Variance khi có μ, Σ ổn định; Risk Parity khi muốn risk-based; Kelly khi xác định đòn bẩy增长 |
| **Cost of equity** | CAPM (Elton/Benninga) — rE = rf + β·MRP | APT (Elton Ch.16, TOC_ONLY) — multifactor | Damodaran (Finora) — Kd = Rf + Spread | CAPM khi beta ổn định; APT khi có nhiều yếu tố rủi ro; Finora Kd khi cần đơn giản hóa |
| **VaR** | Empirical quantile (Tsay) — phi tham số | GARCH/RiskMetrics (Tsay) — tham số, biến động thời gian | CVaR (Palomar) — subadditive | Empirical khi không muốn giả định phân phối; GARCH khi muốn biến động điều kiện; CVaR khi cần subadditivity |
| **Position sizing** | Kelly (Chan) — f = m/s², upper bound | Half-Kelly (Chan) — f/2, an toàn hơn | Drift-based (Finora) — hiện tại | Kelly khi muốn tối ưu tăng hợp kép; Half-Kelly khi sợ estimation error; Drift-based khi Finora đã triển khai |
| **Performance measure** | Sharpe (Elton/Palomar) — total σ | Treynor (Elton) — β | IR (Grinold & Kahn) — vs benchmark | Sharpe khi so với risk-free; Treynor khi đa dạng hóa tốt; IR khi so với benchmark |

### 2.4 Conflicting Knowledge (mâu thuẫn — bảo toàn cả hai, phân tích nguyên nhân)

| Mâu thuẫn | Bên A | Bên B | Nguyên nhân | Điều kiện | Kết luận |
|-----------|-------|-------|-------------|-----------|----------|
| **VaR subadditivity** | VaR (Tsay) — không subadditive | CVaR (Palomar) — subadditive | VaR chỉ đo ngưỡng, CVaR đo severity tail | Khi cần khuyến khích diversification → CVaR; khi chỉ cần ngưỡng cảnh báo → VaR | Bảo toàn cả hai; dùng VaR cho monitoring, CVaR cho optimization |
| **Kelly leverage** | Kelly (Chan) — upper bound, có thể dẫn đến ruin | Half-Kelly (Chan) — khuyên dùng, an toàn | Estimation error khốc liệt (mean overestimated/variance underestimated) | Khi estimation không tin cậy → Half-Kelly; khi tin cậy cao → Kelly làm upper bound | Bảo toàn cả hai; khuyên Half-Kelly cho thực hành |
| **Gordon TV level** | Benninga — equity-level (rE = D/P0 + g) | Finora — firm-level (FCFF/WACC) | Finora dùng enterprise value, không phải equity value | Finora variant (không phải mâu thuẫn nội bộ sách) | Ghi nhận variant, không đổi công thức sách |
| **WACC debt cost** | Benninga — Method 1 (báo cáo) / Method 2 (rating-adjusted yield) | Finora — Damodaran Kd = Rf + Spread | Finora đơn giản hóa, không dùng rating | Khi cần đơn giản hóa → Finora Kd; khi cần chi tiết → Benninga Method 2 | Ghi nhận variant, không đồng nhất |
| **Transaction cost** | Palomar — T = fees + slippage (1–30 bps) | Finora — flat brokerFee (không slippage) | VN assumption, đơn giản hóa | Khi cần thực tế cao → Palomar; khi VN đơn giản → Finora | Ghi nhận variant |

### 2.5 Independent Contributions (đóng góp độc lập — bảo toàn nguyên vẹn)

| Concept | Tác giả | Lý do độc lập | Không ép vào concept tổng quát |
|---------|---------|---------------|-------------------------------|
| CON-026 Mean Reversion / Momentum | Chan | Algorithmic trading, không phải portfolio theory | Không gộp vào MPT/efficient frontier |
| CON-027 Backtesting | Chan | Kỹ thuật xác thực chiến thuật, không phải lý thuyết tài chính | Không gộp vào valuation/optimization |
| CON-028 Market Microstructure | Harris/Tsay | Cấu trúc thị trường, loại lệnh, bid-ask | Không gộp vào portfolio optimization |
| CON-034 Systematic/Unsystematic Risk | Theory_and_Practice_06_01 | Phân loại rủi ro cơ bản, Prudent Investor Rule | Không gộp vào CAPM (beta chỉ đo systematic) |
| CON-015 GARCH | Tsay | Financial econometrics, conditional heteroscedasticity | Không gộp vào portfolio variance (tương teng nhưng khác cấp độ) |

---

## 3. Bảng so sánh phương pháp chi tiết (theo yêu cầu §6.3)

### 3.1 Portfolio Optimization — so sánh 3 phương pháp

| Tiêu chí | Mean-Variance (Elton/Benninga) | Risk Parity (Palomar) | Kelly (Chan) |
|----------|-------------------------------|----------------------|--------------|
| Mục tiêu | Tối ưu return vs σ | Phân bổ theo rủi ro bằng nhau | Tối ưu tăng hợp kép |
| Input | μ, Σ, target return/risk aversion | Σ, target risk contribution | m, s² (hoặc C, M) |
| Output | Trọng số tối ưu, efficient frontier | Trọng số risk parity | Đòn bẩy f, vector F |
| Giả định | Gaussian, Σ ổn định, μ known | Σ ổn định | Gaussian, mean/variance ổn định |
| Giới hạn | Nhạy với estimation error | Cần Σ ổn định; Finora chưa model | Rất nhạy với estimation error; ruin risk |
| Finora status | PFL-002f/001 (core, đã có engine) | Reference only (NOT_APPLICABLE) | DOMAIN_GAP (Finora dùng drift-based) |

### 3.2 Cost of Capital — so sánh

| Tiêu chí | CAPM (Elton/Benninga) | APT (Elton Ch.16) | Finora Damodaran |
|----------|----------------------|-------------------|------------------|
| Công thức | rE = rf + β·MRP | Multifactor (term structure, credit, FX, value, size, momentum, volatility, liquidity, inflation, GDP, ERP) | Kd = Rf + Spread |
| Số yếu tố | 1 (thị trường) | Nhiều (multifactor) | 1 (nợ, Rf + Spread) |
| Giả định | Beta ổn định, cân bằng thị trường | Nhiều yếu tố rủi ro | Đơn giản hóa, không rating |
| Finora status | Tham chiếu cho rE | Tham chiếu (TOC_ONLY) | Đã triển khai (Kd = Rf + Spread) |

### 3.3 Risk Measurement — so sánh

| Tiêu chí | VaR (Tsay) | CVaR (Palomar) | Max-DD (Palomar/Chan) |
|----------|------------|----------------|----------------------|
| Đo gì | Ngưỡng lỗ ở mức tin cậy α | Severity lỗ dưới VaR | Suy giảm tối đa từ đỉnh lịch sử |
| Subadditive | Không | Có | Không (path-dependent) |
| Giá trị âm | Có (lỗ) | Có (lỗ tail) | Có (drawdown) |
| Finora status | Tham chiếu | Tham chiếu | Tham chiếu (Max-DD risk constraint) |

---

## 4. Knowledge Gap Register (kén outliers chưa có trong 16 cuốn)

| Gap ID | Mô tả | Sách đề xuất | Tại sao chưa có | Hành động |
|--------|-------|--------------|-----------------|-----------|
| GAP-001 | Kelly vs Drift-based position sizing | Chan (Kelly) vs Finora (drift-based) | Finora đã triển khai drift-based, không phải Kelly | Ghi nhận DOMAIN_GAP, không ép Kelly vào Finora |
| GAP-002 | Risk Parity allocation | Palomar | Finora PFL-002f/001 value-based, Σ=100% | Reference only, không áp dụng |
| GAP-003 | CVaR optimization | Palomar | Finora chưa có CVaR screen | Tham chiếu, chưa triển khai |
| GAP-004 | Market microstructure execution cost | Harris | Finora flat brokerFee, không slippage | VN variant, ghi nhận |
| GAP-005 | Bodie (VN, 190MB scan) | Bodie/Kane/Marcus | PDF scan, chưa OCR, UNVERIFIED | Cần OCR nếu muốn sử dụng |

---

## 5. Tóm tắt hợp nhất (giảm bớt sự dồn dập)

| Trước | Sau | Hành động |
|-------|-----|-----------|
| CAPM xuất hiện trong Elton (Ch.13) và Benninga (Ch.3) | CON-008 (1 concept chuẩn) | Hợp nhất, bảo toàn khác biệt lý thuyết vs ứng dụng |
| Sharpe trong Elton (Ch.26) và Palomar (Ch.6) | CON-021 (1 concept chuẩn) | Hợp nhất, bảo toàn khác biệt performance vs optimization |
| VaR trong Tsay (Ch.7) và CVaR trong Palomar (Ch.6) | CON-016 + CON-024 (2 concept, liên kết) | Không đồng nhất; CVaR bổ sung VaR |
| Kelly trong Chan (Ch.8) và MPT trong Elton/Benninga | CON-017 + CON-001 (2 concept, khác phương pháp) | Không đồng nhất; Kelly là upper bound, MPT là risk-based |
| WACC trong Benninga và Finora Kd | CON-007 + Finora variant | Ghi nhận variant, không đổi công thức sách |

---

## 6. Thống kê cross-book synthesis

| Chỉ số | Số lượng |
|--------|----------|
| Chủ đề lớn đối chiếu | 20 |
| Concept hợp nhất (duplicate) | 4 (CON-001, CON-008, CON-021, CON-029) |
| Concept bổ sung (complementary) | 6 pares |
| Phương pháp thay thế (alternative) | 5 vấn đề |
| Mâu thuẫn (conflict) | 5 casos |
| Đóng góp độc lập (independent) | 5 concept |
| Knowledge gap | 5 gaps |
